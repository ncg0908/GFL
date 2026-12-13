/* ===================== your GM legacy: the career ledger, retirement and the wrap-up =====================
   The league only keeps so much history (the transaction log holds the last 400 moves, and most retired players are forgotten), so what a
   career wrap-up needs is written down on your GM as it happens: every game you play (biggest win, toughest loss, streaks, record against
   each team), every pick you make, every trade and free-agent signing, and at each season's end every player on your roster with his
   numbers for you. You can retire from the front-office menu at any time; every GM, you included, retires at 80 (GM_RET_AGE). Then the
   wrap-up is built once (wrapBuild) from the ledger and the league's own records and kept with the save, and the league stops there.
   Old saves start the ledger when they load and fill in what the league still remembers. */
const GM_RET_AGE=80;
const LED_ST=['gp','pY','pT','rY','rT','c','cY','cT','sk','dI','tk','fg'];
function ledOf(g){if(!g)return null;const nw=!g.lg,L=g.lg||(g.lg={});
  if(!L.g)L.g={n:0,w:0,l:0,pf:0,pa:0,st:0,bs:null,bw:null,bl:null,hb:null,otw:0,otl:0,so:0,vs:{}};
  if(!L.dr)L.dr=[];if(!L.tr)L.tr=[];if(!L.fa)L.fa=[];if(!L.p)L.p={};
  if(nw&&g.user&&g.yrs&&g.yrs.length)try{ledBackfill(g,L);}catch(e){softErr('ledBackfill',e);}
  return L;}
/* a save from before the ledger: fill in what the league still remembers (players still around, the last 400 moves) */
function ledBackfill(g,L){const ten={};g.yrs.forEach(y=>ten[y.y]=y.tid);if(g.tid!=null)for(let y=g.y0||G.year;y<=G.year;y++)if(ten[y]==null)ten[y]=g.tid;
  const ab=y=>ten[y]!=null&&G.teams[ten[y]]?T(ten[y]).abbr:null;
  (G.players||[]).forEach(p=>(p.hist||[]).forEach(h=>{if(!ab(h.y)||h.t!==ab(h.y)||!g.yrs.some(y=>y.y===h.y))return;const r=L.p[p.id]||(L.p[p.id]={n:fname(p),pos:p.pos,pk:0,ys:0});
    r.ys++;r.y0=Math.min(r.y0||h.y,h.y);r.y1=Math.max(r.y1||h.y,h.y);r.a=p.age;if((h.o||0)>(r.bo||0)){r.bo=h.o;r.by=h.y;}r.pk=Math.max(r.pk,h.o||0,p.ovr||0);const s=r.s||(r.s={});LED_ST.forEach(k=>{if(h.s&&h.s[k])s[k]=(s[k]||0)+h.s[k];});}));
  const pm=new Map((G.players||[]).map(p=>[p.id,p]));
  (G.tx||[]).slice().reverse().forEach(o=>{if(ten[o.y]==null)return;const u=ten[o.y];
    if(o.k==='trade'&&(o.a===u||o.b===u)){const mine=o.a===u,out=mine?o.ga:o.gb,inn=mine?o.gb:o.ga,pl=S=>((S&&S.pl)||[]).map(q=>({id:q.id,n:q.n,pos:q.pos,o:q.ovr,a:q.age}));
      L.tr.push({y:o.y,ph:o.ph,o:mine?o.b:o.a,in:pl(inn),out:pl(out),pin:((inn&&inn.pk)||[]).map(k=>k.lbl),pout:((out&&out.pk)||[]).map(k=>k.lbl)});}
    else if(o.k==='sign'&&o.tid===u&&/ signed /.test(o.txt||'')&&!/re-signed|extended|option/.test(o.txt||'')){const p=pm.get(o.pid);if(!p)return;const m=/for \$([\d.]+)M × (\d+) yr/.exec(o.txt||'');
      L.fa.push({y:o.y,pid:p.id,n:fname(p),pos:p.pos,o:p.ovr,a:p.age,amt:m?+m[1]:p.salary||0,yrs:m?+m[2]:p.yrs||1});}});}
/* a player the wrap-up follows: his best rating while you knew him, kept after he retires and is forgotten */
function ledTrack(p){const g=userGM();if(!g||!p)return null;const L=ledOf(g),e=L.p[p.id]||(L.p[p.id]={n:fname(p),pos:p.pos,pk:0,ys:0});
  e.n=fname(p);e.pos=p.pos;e.pk=Math.max(e.pk||0,p.ovr||0);return e;}
/* every game you play, regular season and playoffs */
function ledGame(x){const g=userGM();if(!g||!x||x.hs==null||x.w==null||(x.h!==G.user&&x.a!==G.user)||x.asg)return;
  const L=ledOf(g).g,home=x.h===G.user,us=home?x.hs:x.as,th=home?x.as:x.hs,opp=home?x.a:x.h,won=x.w===G.user,po=G.phase==='playoffs';
  const rd=po&&G.po?G.po.round:-1,e={y:G.year,o:opp,us,th,po:po?1:0,rd,ot:x.ot?1:0,h:home?1:0};
  L.n++;if(won)L.w++;else L.l++;L.pf+=us;L.pa+=th;if(x.ot){if(won)L.otw++;else L.otl++;}if(won&&!th)L.so++;
  const v=L.vs[opp]||(L.vs[opp]=[0,0]);v[won?0:1]++;
  const m=us-th;
  if(won){if(!L.bw||m>L.bw.us-L.bw.th||(m===L.bw.us-L.bw.th&&rd>L.bw.rd))L.bw=e;if(!L.st)L.sy=G.year;L.st++;if(!L.bs||L.st>L.bs.n)L.bs={n:L.st,y0:L.sy,y1:G.year};}
  else{if(!L.bl||-m>L.bl.th-L.bl.us)L.bl=e;L.st=0;
    /* the one that hurt most: the deepest playoff loss, then the closest, with overtime as the twist of the knife */
    const pain=z=>(z.po?20+10*Math.max(0,z.rd):0)+Math.max(0,8+z.us-z.th)+(z.ot?3:0);
    if(!L.hb||pain(e)>pain(L.hb))L.hb=e;}}
/* the picks you make */
function ledDraft(p){const g=userGM();if(!g||!p||!p.org)return;const L=ledOf(g);if(L.dr.some(d=>d.pid===p.id))return;
  L.dr.push({y:p.org.y,rd:p.org.rd,pk:p.org.pk,pid:p.id,n:fname(p),pos:p.pos,o:p.ovr});ledTrack(p);}
/* trades you make, and free agents you sign (from the transaction log as each move is written) */
function ledTx(o){const g=userGM();if(!g||!o||G.user==null||G.user<0)return;const L=ledOf(g);
  if(o.k==='trade'&&(o.a===G.user||o.b===G.user)){const mine=o.a===G.user,out=mine?o.ga:o.gb,inn=mine?o.gb:o.ga,pl=S=>((S&&S.pl)||[]).map(q=>({id:q.id,n:q.n,pos:q.pos,o:q.ovr,a:q.age}));
    L.tr.push({y:o.y,ph:o.ph,o:mine?o.b:o.a,in:pl(inn),out:pl(out),pin:((inn&&inn.pk)||[]).map(k=>k.lbl),pout:((out&&out.pk)||[]).map(k=>k.lbl)});if(L.tr.length>300)L.tr.shift();
    [...pl(inn),...pl(out)].forEach(q=>{const p=G.players.find(z=>z.id===q.id);if(p)ledTrack(p);});}
  else if(o.k==='sign'&&o.tid===G.user&&/ signed /.test(o.txt||'')&&!/re-signed|extended|option/.test(o.txt||'')){const p=G.players.find(z=>z.id===o.pid);if(!p||L.fa.some(f=>f.pid===p.id&&f.y===o.y))return;
    const m=/for \$([\d.]+)M × (\d+) yr/.exec(o.txt||'');L.fa.push({y:o.y,pid:p.id,n:fname(p),pos:p.pos,o:p.ovr,a:p.age,amt:m?+m[1]:p.salary||0,yrs:m?+m[2]:p.yrs||1});if(L.fa.length>300)L.fa.shift();ledTrack(p);}}
/* each season's end: every player who finished the season on your roster, his rating and his numbers for you; and how far the players
   you traded away, let go or drafted for someone else went */
function ledSeason(g,Y,tid){if(!g||!G.teams[tid])return;const L=ledOf(g),ab=T(tid).abbr;
  G.players.forEach(p=>{const h=(p.hist||[]).find(z=>z.y===Y),e=L.p[p.id];
    if(h&&h.t===ab){const r=e||(L.p[p.id]={n:fname(p),pos:p.pos,pk:0,ys:0});r.n=fname(p);r.pos=p.pos;r.ys=(r.ys||0)+1;if(!r.y0)r.y0=Y;r.y1=Y;r.a=p.age;
      if((h.o||0)>(r.bo||0)){r.bo=h.o;r.by=Y;}r.pk=Math.max(r.pk||0,h.o||0,p.ovr||0);const s=r.s||(r.s={});LED_ST.forEach(k=>{if(h.s&&h.s[k])s[k]=(s[k]||0)+h.s[k];});}
    else if(e)e.pk=Math.max(e.pk||0,p.ovr||0,h?h.o||0:0);});}
/* ---- retiring: from the menu, or at 80 ---- */
function retireUser(why){const g=userGM();if(!g||G.retired)return false;
  let W=null;try{W=wrapBuild(g,why,why==='age');}catch(e){softErr('wrapBuild',e);}
  g.ret=G.year;g.retWhy=why;if(g.tid!=null){g.tidOld=g.tid;g.tid=null;}
  G.retired={y:G.year,why,gid:g.id,w:W};addNews(why==='age'?`${gmName(g)} retires at ${g.age}, as every general manager must.`:`${gmName(g)} retires from the league.`);
  return true;}
/* the user's GM turns 80 at a season's end: that season was his last */
function retireDue(g){return !!(g&&g.user&&!g.ret&&(g.age||0)>=GM_RET_AGE);}

/* ---------------- the wrap-up's numbers ---------------- */
function wrapBuild(g,why,noLive){const L=ledOf(g),abOf=tid=>G.teams[tid]?T(tid).abbr:'';
  /* every season, the one in progress included (it is marked as partial) */
  const S=g.yrs.map(y=>({...y}));const lv=!noLive&&typeof gmLive==='function'?gmLive(g):null;
  if(lv&&g.tid!=null)S.push({y:G.year,tid:g.tid,w:lv.w,l:lv.l,pw:lv.pw,pl:lv.pl,seed:lv.po?1:0,cf:lv.cf,gb:lv.gb,ex:null,res:'In progress',part:1});
  const ten={};S.forEach(y=>ten[y.y]=y.tid);
  const sum=k=>S.reduce((a,y)=>a+(y[k]||0),0),w=sum('w'),l=sum('l'),pw=sum('pw'),pl=sum('pl'),gb=S.filter(y=>y.gb).length,cf=S.filter(y=>y.cf).length,po=S.filter(y=>y.seed>0).length,dv=S.filter(y=>y.seed>0&&y.seed<=4).length;
  const first=S.length?S[0].y:(g.car0?g.car0.y:G.year),age0=g.car0?g.car0.a:Math.max(18,(g.age||40)-Math.max(0,G.year-first));
  const wp=w+l?w/(w+l):0,full=S.filter(y=>!y.part);
  /* stints: one per run with a team */
  const stints=[];S.forEach(y=>{const c=stints[stints.length-1];if(c&&c.tid===y.tid&&y.y===c.y1+1){c.y1=y.y;c.S.push(y);}else stints.push({tid:y.tid,y0:y.y,y1:y.y,S:[y]});});
  const stintOut=stints.map(c=>{const t=G.teams[c.tid],h=(t&&t.hist)||[],pre=h.filter(z=>z.y<c.y0&&z.y>=c.y0-3),won=h.some(z=>z.y<c.y0&&z.res==='Won Cup'),r=k=>c.S.reduce((a,y)=>a+(y[k]||0),0);
    const ex=c.S.filter(y=>y.ex!=null&&!y.part);
    return {tid:c.tid,y0:c.y0,y1:c.y1,n:c.S.length,w:r('w'),l:r('l'),pw:r('pw'),pl:r('pl'),gb:c.S.filter(y=>y.gb).length,cf:c.S.filter(y=>y.cf).length,po:c.S.filter(y=>y.seed>0).length,
      pre:pre.length?{w:pre.reduce((a,z)=>a+z.w,0),l:pre.reduce((a,z)=>a+z.l,0),n:pre.length}:null,first:!won&&c.S.some(y=>y.gb),ex0:ex.length?ex[0].ex:null,ex1:ex.length?ex[ex.length-1].ex:null};});
  /* seasons ranked */
  const gp=y=>(y.w+y.l)||1,over=y=>y.ex!=null?y.w-y.ex*gp(y):null;
  const sc=y=>y.w/gp(y)+(y.gb?1:0)+(y.cf?.4:0)+(y.pw||0)*.08+(y.seed?.1:0);
  const best=full.length?full.slice().sort((a,b)=>sc(b)-sc(a))[0]:null,worst=full.length>=3?full.slice().sort((a,b)=>sc(a)-sc(b))[0]:null;
  const ov=full.filter(y=>over(y)!=null),most=ov.length?ov.slice().sort((a,b)=>over(b)-over(a))[0]:null;
  const avgOver=ov.length?ov.reduce((a,y)=>a+over(y),0)/ov.length:null;
  /* streaks across seasons */
  const run=f=>{let b={n:0},c=0,y0=null;full.forEach((y,i)=>{const prev=full[i-1];if(!f(y)){c=0;return;}if(!c||!prev||y.y!==prev.y+1){c=0;y0=y.y;}c++;if(c>b.n)b={n:c,y0,y1:y.y};});return b;};
  const poRun=run(y=>y.seed>0),winRun=run(y=>y.w>y.l),gbRun=run(y=>y.gb);
  /* reputation */
  const H=(g.repH||[]).slice(),hi=H.length?H.reduce((a,b)=>b.v>a.v?b:a):null,lo=H.length?H.reduce((a,b)=>b.v<a.v?b:a):null;
  const jump=H.length?H.reduce((a,b)=>b.d>a.d?b:a):null,drop=H.length?H.reduce((a,b)=>b.d<a.d?b:a):null,out=H.filter(h=>(h.why||[]).includes('sat out the season')).length;
  /* players */
  const pm=new Map(G.players.map(p=>[p.id,p])),hofP=new Map((G.hof||[]).filter(h=>h.p).map(h=>[h.p.id,h]));
  const peakOf=pid=>{const p=pm.get(pid),h=hofP.get(pid),e=L.p[pid];let v=e?e.pk||0:0;if(p)v=Math.max(v,p.ovr||0,...(p.hist||[]).map(z=>z.o||0));if(h)v=Math.max(v,h.peak||0);return v;};
  const yrsWith=pid=>{const e=L.p[pid];return e?e.ys||0:0;};
  const face=(pid,pos,a)=>({id:pid,pos,age:a||27});
  /* the draft: the ledger, plus anything older the league still remembers */
  const dr=L.dr.slice(),seenD=new Set(dr.map(d=>d.pid));
  [...G.players,...(G.hof||[]).map(h=>h.p).filter(Boolean)].forEach(p=>{const o=p.org;if(!o||o.t!=='d'||seenD.has(p.id)||ten[o.y]!==o.tid)return;seenD.add(p.id);dr.push({y:o.y,rd:o.rd,pk:o.pk,pid:p.id,n:fname(p),pos:p.pos,o:null});});
  dr.forEach(d=>{d.peak=peakOf(d.pid);d.ys=yrsWith(d.pid);});
  const drOld=dr.filter(d=>G.year-d.y>=3),byPeak=a=>a.slice().sort((x,y)=>y.peak-x.peak||x.pk-y.pk);
  const drBest=byPeak(dr)[0]||null,steal=byPeak(dr.filter(d=>d.rd>=3)).filter(d=>!drBest||d.pid!==drBest.pid)[0]||null;
  const bust=drOld.filter(d=>d.rd===1).sort((x,y)=>x.peak-y.peak)[0]||null;
  const drN={n:dr.length,r1:dr.filter(d=>d.rd===1).length,p80:dr.filter(d=>d.peak>=80).length,p85:dr.filter(d=>d.peak>=85).length,p90:dr.filter(d=>d.peak>=90).length};
  /* trades: what came in, and how much it gave you; what went out, and how far it went */
  const val=(o,ys)=>Math.pow(Math.max(0,o-62),1.4)*Math.max(.5,ys);
  const trs=L.tr.map(t=>{const gin=t.in.reduce((a,q)=>a+val(Math.max(q.o||0,(L.p[q.id]||{}).bo||0),yrsWith(q.id)),0),gout=t.out.reduce((a,q)=>a+val(peakOf(q.id)||q.o||0,1.5),0);
    return {...t,gin,gout,net:gin-gout+(t.pin.length-t.pout.length)*4};});
  const trBest=trs.filter(t=>t.in.length).sort((a,b)=>b.net-a.net)[0]||null,trWorst=trs.filter(t=>t.out.length).sort((a,b)=>a.net-b.net)[0]||null;
  const trOut=q=>({n:q.n,pos:q.pos,id:q.id,o:q.o,pk:peakOf(q.id),ys:yrsWith(q.id),bo:(L.p[q.id]||{}).bo||null});
  const trv=t=>t?{y:t.y,o:t.o,in:t.in.map(trOut),out:t.out.map(trOut),pin:t.pin,pout:t.pout,net:Math.round(t.net)}:null;
  /* free agents */
  const fas=L.fa.map(f=>({...f,ys:yrsWith(f.pid),bo:(L.p[f.pid]||{}).bo||f.o,pk:peakOf(f.pid)}));
  const faBest=fas.slice().sort((a,b)=>val(b.bo,b.ys)-val(a.bo,a.ys))[0]||null,faBig=fas.slice().sort((a,b)=>b.amt*b.yrs-a.amt*a.yrs)[0]||null;
  /* the players who made your teams */
  const P=Object.entries(L.p).map(([id,e])=>({id:+id,...e})).filter(e=>e.ys>0);
  const core=P.slice().sort((a,b)=>val(b.bo||0,b.ys)-val(a.bo||0,a.ys)).slice(0,5).map(e=>({id:e.id,n:e.n,pos:e.pos,ys:e.ys,bo:e.bo||0,by:e.by||null,y0:e.y0,y1:e.y1,a:e.a}));
  const LEAD=[['pY','Passing yards'],['pT','Passing TDs'],['rY','Rushing yards'],['cY','Receiving yards'],['sk','Sacks'],['dI','Interceptions']];
  const leaders=LEAD.map(([k,lab])=>{const e=P.filter(x=>x.s&&x.s[k]).sort((a,b)=>b.s[k]-a.s[k])[0];return e?{k,lab,n:e.n,pos:e.pos,id:e.id,v:Math.round(e.s[k])}:null;}).filter(Boolean);
  /* honors your players won while you ran their team */
  const aw={};const awN=[];Object.keys(G.awards||{}).forEach(y=>{const A=G.awards[y];if(!A||!A.revealed||ten[+y]==null)return;(A.list||[]).forEach(a=>{const c=(a.c||[]).find(z=>z.pid===a.win);if(c&&c.tid===ten[+y]){aw[a.k]=(aw[a.k]||0)+1;awN.push({y:+y,k:a.k,n:c.n,pos:c.pos,id:c.pid});}});});
  const hof=(G.hof||[]).filter(h=>h.p&&(h.p.hist||[]).some(z=>ten[z.y]!=null&&z.t===abOf(ten[z.y]))).map(h=>({id:h.p.id,n:fname(h.p),pos:h.p.pos,y:h.y}));
  const recs=[];Object.entries((G.rec&&G.rec.season)||{}).forEach(([k,list])=>{const e=(list||[])[0];if(e&&ten[e.y]!=null&&e.t===abOf(ten[e.y]))recs.push({k,n:e.n,pos:e.pos,v:e.v,y:e.y});});
  /* rivals: the GMs you faced most */
  const riv=(G.gms||[]).filter(o=>o!==g&&o.vu&&(o.vu[0]+o.vu[1])>=2).map(o=>({id:o.id,n:gmName(o),look:o.look||null,tid:o.tid!=null?o.tid:(o.tidOld??o.lastTid??null),age:o.age,them:o.vu[0],us:o.vu[1]}));
  const nem=riv.filter(r=>r.them>r.us).sort((a,b)=>(b.them-b.us)-(a.them-a.us)||b.them-a.them)[0]||null;
  const fav=riv.filter(r=>r.us>r.them).sort((a,b)=>(b.us-b.them)-(a.us-a.them)||b.us-a.us)[0]||null;
  const vsT=Object.entries(L.g.vs||{}).map(([tid,v])=>({tid:+tid,w:v[0],l:v[1]})).filter(x=>G.teams[x.tid]);
  const favT=vsT.filter(x=>x.w+x.l>=3).sort((a,b)=>(b.w-b.l)-(a.w-a.l)||b.w-a.w)[0]||null,toughT=vsT.filter(x=>x.w+x.l>=3).sort((a,b)=>(b.l-b.w)-(a.l-a.w)||b.l-a.l)[0]||null;
  /* where you stand among every GM the league has had */
  const all=(G.gms||[]).filter(o=>o===g||(o.yrs&&o.yrs.length)).map(o=>{if(o===g)return {me:1,w,gb,po,n:S.length,wp};const r=gmRecord(o);return {w:r.w,gb:r.gb,po:r.po,n:r.n,wp:r.w+r.l?r.w/(r.w+r.l):0};});
  const rank=(k,min)=>{const L2=all.filter(x=>x.me||x.n>=(min||0));const me=L2.find(x=>x.me);return {r:1+L2.filter(x=>!x.me&&x[k]>me[k]).length,of:L2.length,tie:L2.filter(x=>!x.me&&x[k]===me[k]).length};};
  const ranks={w:rank('w'),gb:rank('gb'),po:rank('po'),n:rank('n'),wp:S.length>=5?rank('wp',5):null};
  /* the Hall of Fame: the same score computer GMs are judged on */
  const pr=w+l?w/(w+l):0,hs=gb*14+cf*5+po*1.6+Math.max(0,pr-.5)*60*Math.min(1,S.length/8)+S.length*.4,line=GM_HOF_LINE;
  const hofGM=(G.gmHof||[]).map(h=>h.sc||0),hofRank=1+hofGM.filter(v=>v>hs).length;
  const verdict=hs>=line*2?'first':hs>=line?'in':hs>=line*.8?'close':'out',need=Math.max(0,line-hs);
  /* the kind of GM you were, as four bars of 0-100 */
  const nS=Math.max(1,S.length),trRate=L.tr.length/nS,poR=po/nS,pwR=pw+pl?pw/(pw+pl):0;
  const bars=[['Winner',clamp(Math.round((pr-.3)/.4*100),0,100)],['Dealmaker',clamp(Math.round(trRate/2*100),0,100)],['Talent eye',clamp(Math.round((dr.length?(drN.p80+drN.p85*1.5)/dr.length:0)*140),0,100)],['Clutch',clamp(Math.round(pw+pl?pwR*100:0),0,100)],['Overachiever',clamp(Math.round(50+(avgOver||0)*18),0,100)],['Loyalty',clamp(Math.round((S.length/Math.max(1,stints.length))/12*100),0,100)]];
  const arch=gb>=3?'dynasty':avgOver!=null&&avgOver>=1.5&&S.length>=5?'miracle':trRate>=1.5?'dealer':drN.p85>=3&&drN.p85/Math.max(1,dr.length)>=.08?'scout':stints.length>=4?'journey':stints.length===1&&S.length>=12?'lifer':S.length>=5&&poR>=.6?'contender':gb>=1?'champ':S.length>=20?'iron':'grinder';
  return {v:1,why,y:G.year,age:g.age,age0,first,last:S.length?S[S.length-1].y:G.year,gm:{id:g.id,f:g.f,l:g.l,look:g.look||null,tid:stints.length?stints[stints.length-1].tid:null},
    n:S.length,part:S.some(y=>y.part)?1:0,w,l,pw,pl,gb,cf,po,dv,wp,games:L.g,
    seasons:S.map(y=>({y:y.y,tid:y.tid,w:y.w,l:y.l,pw:y.pw||0,pl:y.pl||0,seed:y.seed||0,cf:y.cf||0,gb:y.gb||0,ex:y.ex??null,res:y.res||'',part:y.part||0})),
    gbY:S.filter(y=>y.gb).map(y=>({y:y.y,tid:y.tid})),stints:stintOut,best:best?{...best}:null,worst:worst?{...worst}:null,most:most?{...most,over:Math.round(over(most)*10)/10}:null,avgOver,
    runs:{po:poRun,win:winRun,gb:gbRun},rep:{H:H.map(h=>({y:h.y,v:h.v,d:h.d})),hi,lo,jump,drop,end:repOf(g),out},
    draft:{...drN,best:drBest,steal,bust,first:dr.slice().sort((a,b)=>a.y-b.y||a.pk-b.pk)[0]||null,top:byPeak(dr).slice(0,3)},
    trades:{n:L.tr.length,best:trv(trBest),worst:trWorst&&trWorst!==trBest&&trWorst.net<-20?trv(trWorst):null,players:L.tr.reduce((a,t)=>a+t.in.length+t.out.length,0)},
    fa:{n:L.fa.length,best:faBest,big:faBig&&faBig!==faBest?faBig:null,spend:Math.round(L.fa.reduce((a,f)=>a+f.amt*f.yrs,0))},
    players:{n:P.length,core,leaders,aw,awN:awN.slice(-6),hof,recs},riv:{nem,fav,favT,toughT},sk:(()=>{const s=g.sk||{};return {earn:s.earn||0,sp:s.sp||0,lv:{...(s.lv||{})}};})(),
    ranks,hof:{sc:Math.round(hs),line,verdict,need:Math.round(need),rank:hofRank,of:hofGM.length},arch,bars};}
