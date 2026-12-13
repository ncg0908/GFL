/* ===================== AI roster management ===================== */
function bestFA(pos,room){
  const pool=G.players.filter(p=>p.tid===null&&(!pos||p.pos===pos)&&p.ask<=room).sort((a,b)=>b.ovr-a.ovr);
  return pool[0]||null;
}
function sign(p,tid){p.tid=tid;p.salary=p.ask;p.yrs=p.askY+(G.phase==='done'?1:0);}   /* signed after the Gridiron Bowl: the coming offseason doesn't eat a year */
/* free agents lower their price when no team can afford them, and CPU teams cut weaker starters to land clear upgrades */
function faMarket(weekly){
  const rooms=G.teams.filter(t=>t.id!==G.user).map(t=>capRoom(t.id)).sort((a,b)=>b-a),top=rooms[2]||0;
  G.players.forEach(p=>{if(p.tid!==null)return;
    if(weekly)p.ask=r2(Math.max(.75,p.ask*.9));
    const fl=askSalary(p)*(p.pos==='QB'&&G.phase!=='fa'?.3:.45);   /* an unsigned quarterback takes a backup's pay once the market has closed */
    if(p.ovr>=68&&p.ask>top)p.ask=r2(Math.max(.75,Math.max(top*.95,fl)));
    if(p.ask<fl)p.ask=r2(Math.max(.75,fl));});
}
function aiUpgrade(tid,maxN){
  let done=0,rt=teamRatings(tid);const fa=G.players.filter(p=>p.tid===null&&p.ovr>=68&&p.age<=32).sort((a,b)=>b.ovr-a.ovr);
  for(const f of fa){if(done>=maxN)break;if(f.tid!==null)continue;if(done)rt=teamRatings(tid);
    const st=rt.st1[f.pos];if(!st||!st.length)continue;
    const w=st.reduce((m,p)=>p.ovr<m.ovr?p:m),fs=gsk(tid,'fa');if(f.ovr<w.ovr+4-2*fs)continue;
    const room=capRoom(tid)-(G.phase==='regular'?3:0),full=roster(tid).length>=RMAX;   /* keep a small cushion in season for deadline deals */
    if(room>=f.ask&&!full){sign(f,tid);logTx({k:'sign',tid,pid:f.id,txt:`${cn(T(tid))} signed ${f.pos} ${fname(f)} (${f.ovr}) for ${money(f.salary)} × ${f.yrs-(G.phase==='done'?1:0)} yr.`});done++;}
    else if(room+cutFree(w)>=f.ask&&!w.req&&deadLaterOf(w)<=2&&deadNowOf(w)<=3){toFA(w,.9);logTx({k:'release',tid,pid:w.id,txt:`${cn(T(tid))} released ${w.pos} ${fname(w)} (${w.ovr}) to make room.`});
      sign(f,tid);logTx({k:'sign',tid,pid:f.id,txt:`${cn(T(tid))} signed ${f.pos} ${fname(f)} (${f.ovr}) for ${money(f.salary)} × ${f.yrs-(G.phase==='done'?1:0)} yr.`});done++;
      if(f.ovr>=80)addNews(`${cn(T(tid))} cut ${w.pos} ${fname(w)} to sign ${f.pos} ${fname(f)} (${f.ovr}).`);}
  }
  return done;
}
function marketTick(weekly,n){faMarket(weekly);G.teams.forEach(t=>{if(t.id!==G.user)aiUpgrade(t.id,n);});}
/* every position filled to its starting requirement: cut surplus elsewhere if the cap demands it, then sign the best affordable free agent (or a minimum-salary one) */
function fillReq(tid){const cutScore=p=>cutFree(p)-.6*deadLaterOf(p);
  POS_ORDER.forEach(pos=>{
    const need=REQ[pos];let have=healthyAt(tid,pos),g2=0;
    while(have<need&&g2++<6){
      if(capRoom(tid)<.75||roster(tid).length>=RMAX){const cnt=p=>healthyAt(tid,p.pos)>REQ[p.pos],st=new Set(starterIds(tid));
        const c=roster(tid).filter(p=>p.pos!==pos&&!st.has(p.id)&&cnt(p)).sort((a,b)=>cutScore(b)-cutScore(a))[0];if(!c)break;toFA(c,.9);}
      let fa=bestFA(pos,capRoom(tid));if(!fa&&capRoom(tid)>=.75){fa=genFA(pos,48);fa.ask=.75;fa.askY=1;}if(!fa)break;sign(fa,tid);have++;}
  });}
/* every team keeps a real backup quarterback. A free agent quarterback clearly better than the team's No. 2 is signed, in the offseason and week by week (asks fall as the
   season goes on), so a startable quarterback rarely sits unsigned. Most teams spend to the cap, so the team pays for him by letting its weakest backup quarterback go (his
   salary, less any dead money, counts toward the price); with no backup to spare it needs the room, and a full roster also cuts its weakest cheap backup elsewhere. Good roster
   builders settle for a smaller gain and pay a little more. Starters are never touched.
   Before this, only GMs with a roster-building edge signed backups, and only cheap ones below 58 + 10 x their edge, so 70 to 85 quarterbacks piled up in free agency. */
const BQB={gain:3,min:62,pay:8};
function aiBackupQB(tid){
  if(tid===G.user||G.phase==='fa'||G.phase==='draft')return;   /* the free-agent market and the draft run their own bidding */
  const rw=Math.max(0,gsk(tid,'rb')),qbs=roster(tid).filter(p=>p.pos==='QB').sort((a,b)=>b.ovr-a.ovr),q2=qbs[1]?qbs[1].ovr:0,st=new Set(starterIds(tid));
  const spare=qbs.slice(1).filter(p=>!st.has(p.id)&&!p.req&&deadLaterOf(p)<=2).sort((a,b)=>a.ovr-b.ovr||b.salary-a.salary)[0]||null;   /* the backup he would replace */
  const swap=spare&&qbs.length>=2,room=swap?capRoom(tid)-2+cutFree(spare):capRoom(tid)-reserve(tid,roster(tid).length+1)-1;   /* a like-for-like swap keeps a small cushion; adding a player keeps the usual one */
  const fq=G.players.filter(p=>p.tid===null&&p.pos==='QB'&&!out(p)&&p.ovr>=Math.max(BQB.min,q2+BQB.gain-2*rw)&&p.ask<=Math.min(BQB.pay*(1+.5*rw),room)).sort((a,b)=>b.ovr-a.ovr)[0];
  if(!fq)return;
  let cut=null;
  if(swap&&(qbs.length>=3||fq.ask>capRoom(tid)-reserve(tid,roster(tid).length+1)-1))cut=spare;   /* three quarterbacks, or no room without him: the weakest backup goes */
  else if(roster(tid).length>=RMAX){cut=roster(tid).filter(p=>!st.has(p.id)&&p.salary<=1.2&&p.pos!=='QB'&&p.pos!=='K'&&p.pos!=='P'&&healthyAt(tid,p.pos)>REQ[p.pos]).sort((a,b)=>a.ovr-b.ovr)[0];if(!cut)return;}
  if(fq.ask>capRoom(tid)+(cut&&cut.yrs>0?cutFree(cut):0))return;   /* checked before anyone is released: the room after the cut, dead money counted */
  if(cut){logTx({k:'release',tid,pid:cut.id,txt:`${cn(T(tid))} released ${cut.pos} ${fname(cut)} (${cut.ovr}) to make room for a better backup quarterback.`});toFA(cut,.9);}
  sign(fq,tid);logTx({k:'sign',tid,pid:fq.id,txt:`${cn(T(tid))} signed QB ${fname(fq)} (${fq.ovr}) as a backup.`});}
function aiManage(tid,splurge){
  let r=roster(tid);
  while(r.length>RMAX){const p=r.slice().sort((a,b)=>(out(a)&&a.inj&&a.inj.wks>=99?-1:0)-(out(b)&&b.inj&&b.inj.wks>=99?-1:0)||a.ovr-b.ovr||b.salary-a.salary)[0];toFA(p,.9);r=roster(tid);}
  let guard=0;
  /* cut whoever frees the most room this season for the least dead money later */
  const cutScore=p=>cutFree(p)-.6*deadLaterOf(p);
  while(payroll(tid)>capNow()&&guard++<25){const st=new Set(starterIds(tid)),xs=payroll(tid)-capNow();let c=roster(tid).filter(p=>!st.has(p.id)&&p.salary>.8&&(p.salary>=xs*.6||xs<3)).sort((a,b)=>cutScore(b)-cutScore(a))[0];   /* a big overage can't be fixed by trimming the bench */
    if(!c){if(tid!==G.user&&guard===1)try{if(salaryDump(tid))continue;}catch(e){softErr('salaryDump',e);}c=roster(tid).sort((a,b)=>cutScore(b)-cutScore(a))[0];if(!c)break;if(tid!==G.user&&c.ovr>=72){logTx({k:'release',tid,pid:c.id,txt:`Over the cap, ${cn(T(tid))} had to release ${c.pos} ${fname(c)} (${c.ovr}).`});G.capCut=G.capCut||{};G.capCut[tid]=(G.capCut[tid]||0)+1;G.ctY=G.ctY||{};if(G.ctY[tid]!==G.year){G.ctY[tid]=G.year;(G.wkEv=G.wkEv||[]).push({k:'captrouble',tid,room:capRoom(tid),pid:c.id,pn:fname(c),pos:c.pos,ovr:c.ovr});}}}
    toFA(c,.9);}
  fillReq(tid);
  if(splurge){
    const rt=teamRatings(tid);
    POS_ORDER.forEach(pos=>{const st=rt.st1[pos];if(!st||!st.length)return;const weak=st.reduce((m,p)=>p.ovr<m.ovr?p:m);const fa=bestFA(pos,capRoom(tid)-reserve(tid,roster(tid).length+1)-3);   /* keep a cushion for in-season moves */
      if(fa&&fa.ovr>weak.ovr+2&&roster(tid).length<RMAX)sign(fa,tid);});
    {const fw=Math.max(0,gsk(tid,'fa'));if(fw>.1||gsk(tid,'cap')>.1){let g=0;while(g++<5){
      /* a full roster of filler shouldn't stop a real upgrade: cut the weakest cheap backup */
      if(roster(tid).length>=RMAX){const st=new Set(starterIds(tid)),f=roster(tid).filter(p=>!st.has(p.id)&&p.salary<=1.2&&p.pos!=='QB'&&p.pos!=='K'&&p.pos!=='P'&&healthyAt(tid,p.pos)>REQ[p.pos]).sort((a,b)=>a.ovr-b.ovr)[0];if(!f||capRoom(tid)-reserve(tid,RMAX)-6<4)break;toFA(f,.9);}const rt2=teamRatings(tid),room=capRoom(tid)-reserve(tid,roster(tid).length+1)-6;
      const c=G.players.filter(p=>p.tid===null&&p.ask<=room&&p.ovr>=62).map(p=>{const st=rt2.st1[p.pos],wk=st&&st.length?st.reduce((m,x)=>x.ovr<m.ovr?x:m):{ovr:40};return {p,g:(p.ovr-wk.ovr)*POS_W[p.pos]/Math.max(1,p.ask)};}).filter(x=>x.g>.08).sort((a,b)=>b.g-a.g)[0];
      if(!c)break;sign(c.p,tid);logTx({k:'sign',tid,pid:c.p.id,txt:`${cn(T(tid))} signed ${c.p.pos} ${fname(c.p)} (${c.p.ovr}) for ${money(c.p.salary)} × ${c.p.yrs-(G.phase==='done'?1:0)} yr.`});}}}
    /* good roster builders keep a real backup QB and depth everywhere; weak ones leave holes */
    const rw=Math.max(0,gsk(tid,'rb'));
    if(rw>.1){
      POS_ORDER.forEach(pos=>{if(pos==='K'||pos==='P')return;let g=0;while(healthyAt(tid,pos)<POS[pos].n&&roster(tid).length<RMAX&&g++<2){const fa=G.players.filter(p=>p.tid===null&&p.pos===pos&&p.ask<=1.6&&p.ask<=capRoom(tid)-reserve(tid,roster(tid).length+1)).sort((a,b)=>b.ovr-a.ovr)[0];if(!fa)break;sign(fa,tid);}});}
  }
  try{aiBackupQB(tid);}catch(e){softErr('aiBackupQB',e);}
  guard=0;
  while(roster(tid).length<42&&capRoom(tid)<.75&&guard++<10){const top=new Set(roster(tid).slice().sort((a,b)=>b.ovr-a.ovr).slice(0,12).map(p=>p.id));
    const c=roster(tid).filter(p=>!top.has(p.id)).sort((a,b)=>(b.salary-askSalary(b)*.5)-(a.salary-askSalary(a)*.5))[0];if(!c)break;toFA(c,.9);
    for(let i=0;i<3&&capRoom(tid)>=.75;i++){let fa=bestFA(c.pos,.75)||genFA(c.pos,48);fa.ask=.75;fa.askY=1;sign(fa,tid);}}
  while(roster(tid).length<46){let fa=bestFA(null,capRoom(tid));if(!fa&&capRoom(tid)>=.75){fa=genFA(null,48);fa.ask=.75;fa.askY=1;}if(!fa)break;sign(fa,tid);}
  r=roster(tid);while(r.length>RMAX){const st=new Set(starterIds(tid));const p=r.filter(x=>!st.has(x.id)&&(out(x)||healthyAt(tid,x.pos)>REQ[x.pos])).sort((a,b)=>a.ovr-b.ovr)[0]||r.slice().sort((a,b)=>a.ovr-b.ovr)[0];toFA(p,.9);r=roster(tid);}
}

