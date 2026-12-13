/* ===================== Retire from league: the career wrap-up =====================
   When you retire (from the front-office menu, or at 80) the league stops and your career plays back as a run of full-screen cards, one
   idea each, like a year-end recap: the numbers, the teams, the best season, the trophies, the streaks, the games you remember, the
   rivals, your reputation over time, the draft room, the deals, the players, the honors, the front office, the kind of GM you were, where
   you rank among every GM the league has had, and last, the Hall of Fame verdict. Tap the right of the screen for the next card, the left to
   go back. The numbers come from wrapBuild (gm-legacy.js), worked out once when you retired and kept with the save. */
const WRAP_ACTS=new Set(['wrapNav','wrapAgain','wrapSkip','toMenu','menuContinue','exportSave','importSave','startGo','freshYes','freshNo','gmLook','gmDone','gmRand','gmSet','randTeam','slotSel','pickTeam']);
const WR_ARCH={dynasty:['The Dynasty Builder','Trophies were the standard, not the dream. You built something that lasted.'],
  miracle:['The Miracle Worker','Year after year your teams won more than anyone thought they had any right to.'],
  dealer:['The Wheeler-Dealer','No roster was ever finished. If a deal could be made, you made it.'],
  scout:['The Talent Whisperer','You saw stars before anyone else did, and you drafted them.'],
  journey:['The Journeyman','Franchise after franchise called, and you answered every time.'],
  lifer:['The Franchise Lifer','One team, one city, one long run. You never needed anywhere else.'],
  contender:['The Perennial Contender','January football was a given. Your teams were always in the hunt.'],
  champ:['The Champion','However long it took, you reached the top of the mountain.'],
  iron:['The Iron GM','Decades in the chair. The league changed around you; you outlasted it.'],
  grinder:['The Grinder','Not every season was pretty, but you showed up and did the work.']};
const wrT=tid=>tid!=null&&G.teams&&G.teams[tid]?T(tid):null;
const wrRec=(w,l)=>`${w}–${l}`;
const wrPct=(w,l)=>w+l?(w/(w+l)).toFixed(3).replace(/^0/,''):'.000';
const wrOrd=n=>{const s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0]);};
const wrNum=n=>Math.round(n).toLocaleString('en-US');
function wrFace(id,pos,age,tid,look){try{return faceSVG({id,pos:pos||'QB',age:age||27,tid:tid??null,look:look||null});}catch(e){return '';}}
const wrLogo=tid=>{const t=wrT(tid);return t?`<span class="wr-lg">${logoSVG(t)}</span>`:'';};
const wrFin=r=>r==='Won Cup'?`Won the ${CUP}`:r==='Lost title game'?`Lost the ${CUP}`:r==='Lost conf. final'?'Lost the conference final':r==='Lost divisional'?'Lost in the divisional round':r==='Lost wild card'?'Lost in the wild-card round':r==='Missed playoffs'?'Missed the playoffs':r==='In progress'?'Season in progress':r||'';
const wrRound=rd=>['wild-card round','divisional round','conference final',CUP][rd]||'playoffs';
/* the career's numbers: built when you retired; a save that retired without them builds them now */
function wrapData(){const R0=G.retired;if(!R0)return null;if(R0.w&&R0.w.v)return R0.w;
  const g=gmById(R0.gid);if(!g)return null;try{R0.w=wrapBuild(g,R0.why||'vol',true);}catch(e){softErr('wrapBuild',e);return null;}return R0.w;}

/* ---------------- the cards ---------------- */
function wrapSlides(W){const S=[],gm=W.gm,name=`${gm.f} ${gm.l}`,face=wrFace(gm.id,'GM',W.age,gm.tid,gm.look),last=wrT(gm.tid);
  const add=(k,bg,html)=>S.push({k,bg,html});
  const nG=W.w+W.l+W.pw+W.pl,G0=W.games||{};
  /* 1. the opening */
  add('intro','tc',`<div class="wr-eb a1">${W.why==='age'?'The final whistle':'The last day at the office'}</div>
    <div class="wr-face a2">${face}</div>
    <h1 class="wr-name a3">${name}</h1>
    <div class="wr-sub a4">General manager · ${W.n?`${W.first}–${W.last}`:W.y}</div>
    <p class="wr-lead a5">${W.why==='age'?`Every general manager retires at ${GM_RET_AGE}. At ${W.age}, your time has come.`:`At ${W.age}, you walked away on your own terms.`} ${W.n?`It started at age ${W.age0}, ${plz(Math.max(1,W.age-W.age0),'year')} ago.`:'It was a short stay.'}</p>
    <p class="wr-big a6">This is your career, wrapped.</p>
    <div class="wr-hint a7">Tap to continue</div>`);
  if(!W.n){add('none','ink',`<div class="wr-eb a1">The record book</div><h2 class="wr-h a2">No full seasons</h2><p class="wr-lead a3">You retired before your first season was in the books, so there is not much to look back on. The league will remember you as the GM who knew when to leave.</p>`);
    return wrapClose(S,W,name,face);}
  /* 2. by the numbers */
  add('nums','violet',`<div class="wr-eb a1">By the numbers</div>
    <div class="wr-hero a2"><b class="wr-cnt" data-n="${W.n}">${W.n}</b><span>${W.n===1?'season':'seasons'} in charge</span></div>
    <div class="wr-grid a3">
      <div><b class="wr-cnt" data-n="${nG}">${nG}</b><span>Games</span></div>
      <div><b>${wrRec(W.w,W.l)}</b><span>Regular season</span></div>
      <div><b>${wrPct(W.w,W.l)}</b><span>Win rate</span></div>
      <div><b>${wrRec(W.pw,W.pl)}</b><span>Playoffs</span></div></div>
    ${G0.n?`<div class="wr-grid two a4"><div><b class="wr-cnt" data-n="${G0.pf}">${wrNum(G0.pf)}</b><span>Points scored</span></div><div><b class="wr-cnt" data-n="${G0.pa}">${wrNum(G0.pa)}</b><span>Points allowed</span></div></div>`:''}
    <p class="wr-fun a5">${W.w>W.l?`You won ${plz(W.w-W.l,'more game')} than you lost.`:W.w===W.l?'Exactly as many wins as losses. Perfectly balanced.':`The losses outnumbered the wins by ${W.l-W.w}, ${W.stints.length>1?'but teams kept calling':'but the job stayed yours'}.`}${W.part?' Your last season was still going when you left; it counts here.':''}</p>`);
  /* 3. the franchises */
  {const st=W.stints,one=st.length===1,rows=st.map((c,i)=>{const t=wrT(c.tid);if(!t)return '';
      const turn=c.pre&&c.n>=2?(c.w/(c.w+c.l||1))-(c.pre.w/(c.pre.w+c.pre.l||1)):null;
      return `<div class="wr-row a${Math.min(7,3+i)}" style="--rc:${teamPop(t)}">${wrLogo(c.tid)}<span class="wr-rt"><b>${t.city} ${t.name}</b><small>${c.y0===c.y1?c.y0:`${c.y0}–${c.y1}`} · ${plz(c.n,'season')}${c.gb?` · ${plz(c.gb,'title')}`:c.po?` · ${c.po} playoff ${c.po===1?'trip':'trips'}`:''}</small></span><span class="wr-rr"><b>${wrRec(c.w,c.l)}</b>${turn!=null&&Math.abs(turn)>=.08?`<small class="${turn>0?'up':'dn'}">${turn>0?'+':'−'}${Math.round(Math.abs(turn)*100)}% wins</small>`:''}</span></div>`;}).slice(0,6).join('');
    add('teams','tc',`<div class="wr-eb a1">${one?'One team':`${nWord(st.length)} franchises`}</div>
      <h2 class="wr-h a2">${one?'You never left':st.length>=4?'Have briefcase, will travel':'Where you made your name'}</h2>
      <div class="wr-list">${rows}</div>
      ${(()=>{const f=st.filter(c=>c.first);return f.length?`<p class="wr-fun a7">You brought ${f.map(c=>wrT(c.tid)?wrT(c.tid).city:'').filter(Boolean).join(' and ')} ${f.length===1?'its':'their'} first ever ${CUP}.</p>`:st.length>6?`<p class="wr-fun a7">…and ${st.length-6} more stops.</p>`:'';})()}`);}
  /* 4. the best season */
  if(W.best){const b=W.best,t=wrT(b.tid);
    add('best','gold',`<div class="wr-eb a1">Your best season</div>
      <div class="wr-year a2">${b.y}</div>
      <div class="wr-tm a3">${wrLogo(b.tid)}<b>${t?`${t.city} ${t.name}`:''}</b></div>
      <div class="wr-grid a4"><div><b>${wrRec(b.w,b.l)}</b><span>Record</span></div><div><b>${b.seed?`#${b.seed}`:'—'}</b><span>Seed</span></div><div><b>${wrRec(b.pw,b.pl)}</b><span>Playoffs</span></div></div>
      <p class="wr-lead a5">${wrFin(b.res)}.${b.ex!=null?` The roster was built to win about ${Math.round(b.ex*(b.w+b.l))}; your team won ${b.w}.`:''}</p>
      ${W.most&&W.most.y!==b.y&&W.most.over>=2?`<p class="wr-fun a6">Biggest surprise: ${W.most.y}, when your team won ${W.most.w}, about ${Math.round(W.most.over)} more than anyone expected.</p>`:''}
      ${W.worst&&W.worst.y!==b.y?`<p class="wr-fun dim a7">And the one to forget: ${W.worst.y}, ${wrRec(W.worst.w,W.worst.l)}.</p>`:''}`);}
  /* 5. the hardware */
  {const gb=W.gbY,cups=gb.length?`<div class="wr-cups a3">${gb.slice(0,8).map(x=>`<span class="wr-cup">${TROPHY}<small>${x.y}</small></span>`).join('')}${gb.length>8?`<span class="wr-cup more">+${gb.length-8}</span>`:''}</div>`:'';
    add('hw',gb.length?'gold':'steel',`<div class="wr-eb a1">The trophy case</div>
      <div class="wr-hero a2"><b class="wr-cnt" data-n="${W.gb}">${W.gb}</b><span>${W.gb===1?CUP:`${CUP}s`}</span></div>${cups}
      <div class="wr-grid a4"><div><b>${W.cf}</b><span>Conference titles</span></div><div><b>${W.dv}</b><span>Division titles</span></div><div><b>${W.po}</b><span>Playoff trips</span></div></div>
      <p class="wr-fun a5">${W.gb>=3?`${nWord(W.gb).replace(/^./,c=>c.toUpperCase())} rings. That's a dynasty by any definition.`:W.gb?`${W.gb===1?'One ring':'Two rings'}, and nobody can take ${W.gb===1?'it':'them'} away.`:W.cf?`You reached the ${CUP} ${plz(W.cf,'time')} but never won it. So close.`:W.po?`${plz(W.po,'playoff trip')}, but the big one never came.`:'No trophies this time. Not every career is about the hardware.'}</p>`);}
  /* 6. streaks */
  {const R=W.runs,bs=G0.bs,items=[];
    if(bs&&bs.n>=4)items.push([`${bs.n}`,`straight wins`,bs.y0===bs.y1?`in ${bs.y1}`:`from ${bs.y0} to ${bs.y1}`]);
    if(R.po.n>=2)items.push([`${R.po.n}`,`seasons in a row in the playoffs`,`${R.po.y0}–${R.po.y1}`]);
    if(R.win.n>=2)items.push([`${R.win.n}`,`winning seasons in a row`,`${R.win.y0}–${R.win.y1}`]);
    if(R.gb.n>=2)items.push([`${R.gb.n}`,`straight titles`,`${R.gb.y0}–${R.gb.y1}`]);
    if(items.length)add('runs','teal',`<div class="wr-eb a1">On a roll</div><h2 class="wr-h a2">Your longest streaks</h2>
      <div class="wr-stk">${items.map((x,i)=>`<div class="a${3+i}"><b class="wr-cnt" data-n="${x[0]}">${x[0]}</b><span>${x[1]}<small>${x[2]}</small></span></div>`).join('')}</div>`);}
  /* 7. the games you remember */
  if(G0.n){const gl=(e,lab,cls)=>{if(!e)return '';const t=wrT(e.o);return `<div class="wr-gm ${cls||''}"><span class="eyebrow">${lab}</span><div class="wr-gm-r">${wrLogo(e.o)}<span><b>${e.us}–${e.th}</b><small>${e.h?'vs':'at'} ${t?t.name:'—'} · ${e.y}${e.po?` · ${wrRound(e.rd)}`:''}${e.ot?' · OT':''}</small></span></div></div>`;};
    add('games','crimson',`<div class="wr-eb a1">The games you remember</div><h2 class="wr-h a2">Highs and lows</h2>
      <div class="wr-gms a3">${gl(G0.bw,'Biggest win','hi')}${gl(G0.bl,'Worst loss','lo')}${G0.hb&&(!G0.bl||G0.hb!==G0.bl)?gl(G0.hb,'The one that hurt most','lo'):''}</div>
      <div class="wr-grid a5"><div><b>${wrRec(G0.otw,G0.otl)}</b><span>In overtime</span></div><div><b>${G0.so}</b><span>Shutouts</span></div><div><b>${(G0.pf/Math.max(1,G0.n)).toFixed(1)}</b><span>Points a game</span></div></div>`);}
  /* 8. rivals */
  {const R=W.riv||{},row=(o,lab,mine)=>{if(!o)return '';const t=wrT(o.tid);return `<div class="wr-rv a${mine?4:3}"><span class="wr-rf">${wrFace(o.id,'GM',o.age,o.tid,o.look)}</span><span class="wr-rt"><span class="eyebrow">${lab}</span><b>${o.n}</b><small>${t?t.name:'Out of the league'}</small></span><span class="wr-rr"><b>${wrRec(o.us,o.them)}</b><small>your record</small></span></div>`;};
    const tm=(x,lab)=>{if(!x)return '';const t=wrT(x.tid);return `<div class="wr-row a5">${wrLogo(x.tid)}<span class="wr-rt"><span class="eyebrow">${lab}</span><b>${t?`${t.city} ${t.name}`:''}</b></span><span class="wr-rr"><b>${wrRec(x.w,x.l)}</b></span></div>`;};
    if(R.nem||R.fav||R.favT||R.toughT)add('riv','ink',`<div class="wr-eb a1">Rivals</div><h2 class="wr-h a2">${R.nem?'Your nemesis':'The other side of the field'}</h2>
      <div class="wr-list">${row(R.nem,'Had your number')}${row(R.fav,'Your favorite opponent',1)}${tm(R.favT,'The team you beat most')}${R.toughT&&(!R.favT||R.toughT.tid!==R.favT.tid)?tm(R.toughT,'Your toughest opponent'):''}</div>`);}
  /* 9. reputation */
  if(W.rep&&W.rep.H&&W.rep.H.length>=2){const H=W.rep.H,w=300,h=120,x=i=>8+i*(w-16)/Math.max(1,H.length-1),y=v=>h-8-(v/100)*(h-16);
    const pts=H.map((p,i)=>`${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' '),hiI=H.findIndex(p=>p===H.reduce((a,b)=>b.v>a.v?b:a)),loI=H.findIndex(p=>p===H.reduce((a,b)=>b.v<a.v?b:a));
    const svg=`<svg class="wr-chart" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="${w}" y1="${y(50)}" y2="${y(50)}" class="mid"/><polygon points="8,${h-8} ${pts} ${x(H.length-1).toFixed(1)},${h-8}" class="fill"/><polyline points="${pts}" class="ln"/><circle cx="${x(hiI)}" cy="${y(H[hiI].v)}" r="4.5" class="hi"/><circle cx="${x(loI)}" cy="${y(H[loI].v)}" r="4" class="lo"/></svg>`;
    add('rep','blue',`<div class="wr-eb a1">Your reputation</div><h2 class="wr-h a2">How the league saw you</h2>
      <div class="wr-chartw a3">${svg}<div class="wr-axis"><span>${H[0].y}</span><span>${H[H.length-1].y}</span></div></div>
      <div class="wr-grid a4"><div><b class="${repCls(W.rep.hi.v)}">${W.rep.hi.v}</b><span>Peak · ${W.rep.hi.y}</span></div><div><b class="${repCls(W.rep.lo.v)}">${W.rep.lo.v}</b><span>Low · ${W.rep.lo.y}</span></div><div><b class="${repCls(W.rep.end)}">${W.rep.end}</b><span>At the end</span></div></div>
      <p class="wr-fun a5">You left ${({Elite:'as one of the most respected executives in the game',Respected:'well respected around the league',Solid:'with a solid name',Neutral:'with the league still making up its mind',Doubted:'with doubters around the league',Damaged:'with a reputation that needed repair'})[repWord(W.rep.end)]}.${W.rep.jump&&W.rep.jump.d>=6?` Your best year for it was ${W.rep.jump.y} (+${W.rep.jump.d}).`:''}${W.rep.out?` You spent ${plz(W.rep.out,'season')} out of work along the way.`:''}</p>`);}
  /* 10. the draft room */
  if(W.draft&&W.draft.n){const D=W.draft,pk=(d,lab,cls)=>d?`<div class="wr-pl ${cls||''}"><span class="wr-pf">${wrFace(d.pid,d.pos,24)}</span><span class="wr-rt"><span class="eyebrow">${lab}</span><b>${d.pos} ${d.n}</b><small>${d.y} · round ${d.rd}, pick ${d.pk}</small></span><span class="wr-rr"><b class="${ovrCls(d.peak||0)}">${d.peak||'—'}</b><small>best</small></span></div>`:'';
    add('draft','green',`<div class="wr-eb a1">The draft room</div>
      <div class="wr-hero a2"><b class="wr-cnt" data-n="${D.n}">${D.n}</b><span>${D.n===1?'player drafted':'players drafted'}</span></div>
      <div class="wr-grid a3"><div><b>${D.r1}</b><span>First-rounders</span></div><div><b>${D.p85}</b><span>Became 85+</span></div><div><b>${D.p90}</b><span>Became 90+</span></div></div>
      <div class="wr-list a4">${pk(D.best,'Your best pick','hi')}${D.steal?pk(D.steal,'The steal','hi'):''}${D.bust&&D.bust.peak<72?pk(D.bust,'The one that got away','lo'):''}</div>`);}
  /* 11. the deals */
  if((W.trades&&W.trades.n)||(W.fa&&W.fa.n)){const T0=W.trades,F=W.fa,b=T0.best,pl=a=>a.map(q=>`${q.pos} ${q.n}`).join(', ');
    add('deals','coral',`<div class="wr-eb a1">Wheeling and dealing</div>
      <div class="wr-grid a2"><div><b class="wr-cnt" data-n="${T0.n}">${T0.n}</b><span>Trades</span></div><div><b class="wr-cnt" data-n="${T0.players}">${T0.players}</b><span>Players moved</span></div><div><b class="wr-cnt" data-n="${F.n}">${F.n}</b><span>Free agents signed</span></div></div>
      ${b&&b.in.length?`<div class="wr-deal a3"><span class="eyebrow">Your best trade · ${b.y}</span><b>Got ${pl(b.in.slice(0,2))}${b.in.length>2?' and more':''}</b><small>${wrT(b.o)?`from ${wrT(b.o).name} `:''}for ${[pl(b.out.slice(0,2)),b.pout.length?plz(b.pout.length,'pick'):''].filter(Boolean).join(' and ')||'almost nothing'}${b.in[0].bo?` · ${b.in[0].n.split(' ').pop()} reached ${b.in[0].bo} with you`:''}</small></div>`:''}
      ${T0.worst?`<div class="wr-deal lo a4"><span class="eyebrow">The one you'd take back · ${T0.worst.y}</span><b>Sent away ${pl(T0.worst.out.slice(0,2))}</b><small>${T0.worst.out[0]&&T0.worst.out[0].pk?`${T0.worst.out[0].n.split(' ').pop()} went on to reach ${T0.worst.out[0].pk}`:''}</small></div>`:''}
      ${F.best?`<div class="wr-deal a5"><span class="eyebrow">Best signing · ${F.best.y}</span><b>${F.best.pos} ${F.best.n}</b><small>${money(F.best.amt)} × ${F.best.yrs} yr${F.best.ys?` · ${plz(F.best.ys,'season')} with you, best ${F.best.bo}`:''}</small></div>`:''}
      ${F.spend?`<p class="wr-fun a6">You handed out ${money(F.spend)} in free-agent contracts${F.big?`, the biggest to ${F.big.pos} ${F.big.n} (${money(F.big.amt*F.big.yrs)})`:''}.</p>`:''}`);}
  /* 12. your guys */
  if(W.players&&W.players.core.length){const C=W.players.core;
    add('core','tc',`<div class="wr-eb a1">Your guys</div><h2 class="wr-h a2">The players who defined your teams</h2>
      <div class="wr-list">${C.map((p,i)=>`<div class="wr-pl a${Math.min(7,3+i)}"><span class="wr-rank">${i+1}</span><span class="wr-pf">${wrFace(p.id,p.pos,p.a)}</span><span class="wr-rt"><b>${p.pos} ${p.n}</b><small>${plz(p.ys,'season')} with you${p.y0?` · ${p.y0===p.y1?p.y0:`${p.y0}–${p.y1}`}`:''}</small></span><span class="wr-rr"><b class="${ovrCls(p.bo)}">${p.bo}</b><small>best</small></span></div>`).join('')}</div>
      <p class="wr-fun a7">${plz(W.players.n,'player')} suited up for you in all.</p>`);}
  /* 13. leaders, honors, Hall of Famers, records */
  {const P=W.players||{},L=P.leaders||[],aw=Object.entries(P.aw||{}),hof=P.hof||[],rec=P.recs||[];
    if(L.length||aw.length||hof.length||rec.length)add('honors','purple',`<div class="wr-eb a1">Hall of honors</div><h2 class="wr-h a2">What your players did for you</h2>
      ${L.length?`<div class="wr-ldr a3">${L.slice(0,6).map(x=>`<div><span>${x.lab}</span><b>${x.n}</b><em>${wrNum(x.v)}</em></div>`).join('')}</div>`:''}
      ${aw.length?`<div class="wr-aws a4">${aw.map(([k,n])=>`<span><b>${n}×</b>${AWARD_SHORT[k]||k}</span>`).join('')}</div>`:''}
      ${hof.length?`<p class="wr-fun a5">${plz(hof.length,'Hall of Famer')} played for you: ${hof.slice(0,4).map(h=>h.n).join(', ')}${hof.length>4?' and more':''}.</p>`:''}
      ${rec.length?`<p class="wr-fun a6">League records set on your watch: ${rec.slice(0,3).map(r=>`${(RCATS.find(c=>c[0]===r.k)||[0,r.k])[1].toLowerCase()} (${r.n}, ${r.y})`).join('; ')}.</p>`:''}`);}
  /* 14. the front office */
  {const K=W.sk||{},lv=K.lv||{},any=K.earn||K.sp;
    if(any)add('fo','steel',`<div class="wr-eb a1">The front office</div><h2 class="wr-h a2">How you built your operation</h2>
      <div class="wr-grid a3"><div><b class="wr-cnt" data-n="${K.earn}">${K.earn}</b><span>Skill points earned</span></div><div><b class="wr-cnt" data-n="${K.sp}">${K.sp}</b><span>Spent</span></div></div>
      <div class="wr-bars a4">${SK_AREAS.map(([k,l])=>{const r=SKX.base+SKX.step*(lv[k]||0);return `<div><span>${l}</span><i><em style="width:${Math.round((r-60)/30*100)}%"></em></i><b>${r}</b></div>`;}).join('')}</div>
      <p class="wr-fun a5">${(()=>{const top=SK_AREAS.slice().sort((a,b)=>(lv[b[0]]||0)-(lv[a[0]]||0))[0];return (lv[top[0]]||0)?`Your specialty: ${top[1].toLowerCase()}.`:'You kept your skill points in your pocket.';})()}</p>`);}
  /* 15. the kind of GM you were */
  {const A=WR_ARCH[W.arch]||WR_ARCH.grinder;
    add('arch','magenta',`<div class="wr-eb a1">Your front-office personality</div><h2 class="wr-arch a2">${A[0]}</h2><p class="wr-lead a3">${A[1]}</p>
      <div class="wr-bars a4">${W.bars.map(([l,v])=>`<div><span>${l}</span><i><em style="width:${v}%"></em></i><b>${v}</b></div>`).join('')}</div>`);}
  /* 16. where you rank */
  {const R=W.ranks,rk=(r,lab,v)=>r&&v?`<div class="wr-rk"><b>${r.r===1?'1st':wrOrd(r.r)}${r.tie?'<sup>T</sup>':''}</b><span>${lab}<small>of ${r.of} GMs</small></span></div>`:'';
    add('ranks','ink',`<div class="wr-eb a1">League history</div><h2 class="wr-h a2">Among every GM the league has had</h2>
      <div class="wr-rks a3">${rk(R.w,'Most wins',W.w)}${rk(R.gb,`Most ${CUP}s`,W.gb)}${rk(R.po,'Most playoff trips',W.po)}${rk(R.n,'Most seasons',W.n)}${rk(R.wp,'Best win rate (5+ seasons)',W.wp)}</div>`);}
  /* 17. the verdict */
  {const H=W.hof,v=H.verdict,lab={first:'First-ballot Hall of Famer',in:'Hall of Famer',close:'On the doorstep',out:'Not a Hall of Famer'}[v];
    const lead={first:'They will not even wait. Your bust goes up the first year you are eligible.',in:'The voters agree: your name belongs with the greats of the front office.',close:`Close, but not quite. About ${plz(Math.max(1,H.need),'more point')} on the scorecard would have done it; one more deep playoff run might have been enough.`,out:W.gb?'A ring, but not enough of a body of work for the voters.':`The Hall wants titles and long runs of winning. It needed ${H.need} more points on the scorecard.`}[v];
    const pc=Math.min(100,Math.round(H.sc/(H.line*2)*100)),lp=50;
    add('hof',v==='first'||v==='in'?'hof':'ink',`<div class="wr-eb a1">The Hall of Fame</div><div class="wr-hofq a2">The voters have decided…</div>
      <h2 class="wr-verdict ${v} a3">${lab}</h2>
      <div class="wr-meter a4"><i style="width:${pc}%"></i><b style="left:${lp}%"></b><span style="left:${lp}%">The line</span></div>
      <div class="wr-grid two a5"><div><b>${H.sc}</b><span>Your score</span></div><div><b>${H.line}</b><span>Needed</span></div></div>
      <p class="wr-lead a6">${lead}${(v==='first'||v==='in')&&H.of?` You'd rank ${wrOrd(H.rank)} of the ${H.of+1} GMs in the Hall.`:''}</p>`);}
  return wrapClose(S,W,name,face);}
/* the last card: everything at a glance, and the way out */
function wrapClose(S,W,name,face){const A=WR_ARCH[W.arch]||WR_ARCH.grinder,v=W.hof?W.hof.verdict:'out',t=wrT(W.gm.tid);
  S.push({k:'sum',bg:'tc',html:`<div class="wr-card a1">
      <div class="wr-ch"><span class="wr-cf">${face}</span><span class="wr-rt"><b>${name}</b><small>General manager · ${W.n?`${W.first}–${W.last}`:W.y}</small></span>${t?wrLogo(t.id):''}</div>
      <div class="wr-cg"><div><b>${W.n}</b><span>Seasons</span></div><div><b>${wrRec(W.w,W.l)}</b><span>Record</span></div><div><b>${W.gb}</b><span>Titles</span></div><div><b>${W.po}</b><span>Playoffs</span></div><div><b>${(W.stints||[]).length}</b><span>Teams</span></div><div><b>${W.draft?W.draft.n:0}</b><span>Picks</span></div></div>
      <div class="wr-ct"><span>${A[0]}</span><b class="${v==='first'||v==='in'?'gold':''}">${v==='first'?'First-ballot Hall of Famer':v==='in'?'Hall of Famer':v==='close'?'Just missed the Hall':'Not in the Hall'}</b></div></div>
    <p class="wr-fun a2">Thanks for running the show.</p>
    <div class="wr-btns a3"><button class="btn primary" data-act="toMenu">Main menu</button><button class="btn" data-act="wrapAgain">Watch again</button></div>`});
  return S;}

/* ---------------- the screen ---------------- */
const WR_BG={tc:null,violet:['#6A3FD6','#1B0F3F'],gold:['#C79A2A','#2A1C05'],steel:['#3C5A73','#0B141C'],teal:['#0E9C8E','#03211E'],crimson:['#C23A3A','#2A0808'],ink:['#2B3542','#07090C'],blue:['#2D6FD6','#071936'],green:['#22A35A','#04200F'],coral:['#E26A3E','#2E0E04'],purple:['#8E3FC2','#1E0830'],magenta:['#C93F95','#2C0820'],hof:['#5A4214','#0B0803']};
function renderWrap(){const W=wrapData();$('top').hidden=true;$('tabs').hidden=true;document.body.classList.remove("hastop");UI.sheet=null;UI.sheetStack=[];renderSheet();
  if(!W){$('main').innerHTML=`<div class="wrap"><div class="card" style="margin-top:40px;text-align:center"><h2>You have retired</h2><p class="muted">Your career is over.</p><div class="btns"><button class="btn primary" data-act="toMenu">Main menu</button></div></div></div>`;return;}
  const S=wrapSlides(W),i=clamp(UI.wrapI||0,0,S.length-1);UI.wrapI=i;UI.wrapN=S.length;const s=S[i],t=wrT(W.gm.tid);
  const bg=WR_BG[s.bg],c1=bg?bg[0]:(t?t.color:'#1D6B45'),c2=bg?bg[1]:'#05070B',last=i===S.length-1;
  $('main').innerHTML=`<div class="wr" style="--tc:${c1};--tc2:${c2}"><div class="wr-bg"></div><div class="wr-glow"></div>
    <div class="wr-prog" aria-hidden="true">${S.map((x,j)=>`<i class="${j<i?'done':j===i?'on':''}"></i>`).join('')}</div>
    ${last?'':`<button class="wr-skip" data-act="wrapSkip" aria-label="Skip to the summary">Skip</button>`}
    ${last?'':`<button class="wr-tap l" data-act="wrapNav" data-v="-1" aria-label="Previous"></button><button class="wr-tap r" data-act="wrapNav" data-v="1" aria-label="Next"></button>`}
    <div class="wr-c" id="wrC" data-k="${s.k}"><div class="wr-in" id="wrIn">${s.html}</div></div></div>`;
  wrapFit();wrapCount();}
/* every card fits the screen it is on: if a card would run past the bottom, it shrinks to fit rather than scroll */
function wrapFit(){const c=$('wrC'),n=$('wrIn');if(!c||!n)return;n.style.transform='';n.style.width='';
  const go=()=>{const av=c.clientHeight,h=n.offsetHeight;if(h>av&&av>0){const s=Math.max(.6,av/h);n.style.transform=`scale(${s})`;n.style.width=`min(${Math.round(430/s)}px,${(100/s).toFixed(2)}%)`;}};
  go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(n.isConnected){n.style.transform='';n.style.width='';go();}});}
/* the big numbers count up as each card arrives (not under reduced motion, or for automated screenshots) */
function wrapCount(){if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||navigator.webdriver||/jsdom/i.test(navigator.userAgent||''))return;
  document.querySelectorAll('#wrIn .wr-cnt').forEach(el=>{const n=+el.dataset.n;if(!(n>1))return;const t0=performance.now(),d=Math.min(1400,500+n*8),fmt=n>=1000?wrNum:x=>String(Math.round(x));
    const step=now=>{if(!el.isConnected)return;const p=Math.min(1,(now-t0)/d),e=1-Math.pow(1-p,3);el.textContent=fmt(n*e);if(p<1)requestAnimationFrame(step);};el.textContent='0';requestAnimationFrame(step);});}
