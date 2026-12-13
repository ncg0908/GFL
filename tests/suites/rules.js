/* Game rules that once went wrong, checked on purpose. Starts games from set moments in overtime and checks:
   - a score on the last snap of an overtime period: the next period opens with a real kickoff (not the leftover spot of one never played)
   - a touchdown that wins overtime by itself (a pick-six or fumble return on the first possession, or a go-ahead touchdown
     after both sides have had the ball) has no try after it, and the final score is the last play's score
   Also checks that starting a new league or loading a save clears the live field's memory of players, colors and play
   lengths, and that the sportsbook's touchdown count (used for games that keep no play-by-play) counts defensive and
   return touchdowns, and that players never get grey hair (only GMs grey as they age).
   And pay by position: a new league opens at the game's own $200M cap with every team under it, each position's price cap is in step with
   real NFL pay for the position, a full lineup of 85-rated starters asks over twice the cap (the old squeeze), and a league saved in the
   short-lived tighter-cap economy loads with its cap back at $200M at least. */
'use strict';
const path=require('path');const {loadGame}=require('../lib/vmgame.js');
async function run(ctx){
  const c=loadGame(ctx.file,ctx.seed||7),E=c.E,problems=[];E('generateLeague()');
  const N1=ctx.quick?150:300,N2=ctx.quick?300:600;
  /* 1. the home side trails by 3 with 4 seconds left in overtime, fourth and 3 at the 7, after both sides have had the ball */
  let reached=0,kicked=0;
  for(let i=0;i<N1;i++){
    const r=E(`(()=>{const w=G.sched[${i%15}][${i%16}];const g={...w,id:200000+${i},played:false,neutral:1};
      simGame(g,false,{ot:1,had:[1,1],clk:4,pos:1,yl:93,down:4,togo:3,sc:[20,17]});
      const P=g.plays,k=P.findIndex(p=>/Second overtime/.test(p.txt||''));if(k<0)return null;
      let j=k-1;while(j>0&&P[j].type==='note')j--;const scored=j>0&&(P[j].sc[0]!==P[j-1].sc[0]||P[j].sc[1]!==P[j-1].sc[1]);
      const nx=P[k+1],sn=P.slice(k+1).find(p=>p.type!=='note');
      return {scored,next:nx?nx.txt:'',sn:sn?[sn.pos,sn.yl]:null,fin:[g.as,g.hs],last:P[P.length-1].sc};})()`);
    if(!r||!r.scored)continue;reached++;
    if(/receives? the kickoff/.test(r.next))kicked++;else problems.push(`game ${i}: a score ended overtime period 1 but period 2 began without a kickoff ("${r.next}")`);
    if(r.sn&&r.sn[1]>=99)problems.push(`game ${i}: the second overtime's first snap was at the 1-yard line`);
    if(r.fin[0]!==r.last[0]||r.fin[1]!==r.last[1])problems.push(`game ${i}: final score ${r.fin} but the last play shows ${r.last}`);}
  if(reached<N1/4)problems.push(`only ${reached} of ${N1} games reached a second overtime after a last-snap score: the test setup no longer works`);
  /* 2. a tie game going into overtime: any touchdown that ends it has no try after it */
  let ends=0,defEnds=0;
  for(let i=0;i<N2;i++){
    const r=E(`(()=>{const w=G.sched[${i%15}][${i%16}];const g={...w,id:300000+${i},played:false,neutral:1};
      simGame(g,false,{ot:1,had:[0,0],clk:600,pos:0,yl:25,sc:[20,20]});
      const P=g.plays,L=P.filter(p=>p.type!=='note'&&!p.nul),last=L[L.length-1],sc=P[P.length-1].sc,E2=P.filter(p=>(p.type!=='note'||p.ret)&&!p.nul),end=E2[E2.length-1];
      const pi=P.indexOf(end),pv=pi>0?P[pi-1].sc:[0,0],d=end?[end.sc[0]-pv[0],end.sc[1]-pv[1]]:[0,0],sd=d[0]>=6?0:d[1]>=6?1:-1,ahead=sd>=0&&pv[sd]+6>pv[1-sd];
      return {ahead,txt:end?end.txt:'',def:!!last&&/returned for a TOUCHDOWN/.test(last.txt||'')&&last.sc[last.pos]<last.sc[1-last.pos],fin:[g.as,g.hs],sc};})()`);
    if(r.fin[0]!==r.sc[0]||r.fin[1]!==r.sc[1])problems.push(`game ${i}: final score ${r.fin} but the last play shows ${r.sc}`);
    if(!/TOUCHDOWN/.test(r.txt)||!r.ahead)continue;ends++;if(r.def)defEnds++;
    if(/extra point|Two-point/.test(r.txt))problems.push(`game ${i}: overtime ended on a touchdown that already won it, but a try was still kicked ("${r.txt.slice(0,140)}")`);}
  if(defEnds<3)problems.push(`only ${defEnds} defensive touchdowns ended overtime in ${N2} games: the test setup no longer works`);
  /* 3. the live field's caches: a new league or a loaded save must not show players, colors or timings from the one before */
  const cache=E(`(()=>{const out=[];const id=G.players[50].id;fvPl(id);FV.colG=1;FV.col={x:1};FV.estG=1;FV.est=new Map([['0:0',5]]);
    const save=JSON.stringify(G);generateLeague();const p=fvPl(id),q=G.players.find(x=>x.id===id);
    if(p!==q)out.push('after a new league the field still showed the old league\\'s player for id '+id);
    if(FV.col||FV.colG!==-1||FV.estG!==-1)out.push('after a new league the field kept the old colors or play lengths');
    fvPl(id);G=JSON.parse(save);resetCaches();const p2=fvPl(id),q2=G.players.find(x=>x.id===id);
    if(p2!==q2)out.push('after loading a save the field still showed the other league\\'s player for id '+id);
    return out;})()`);
  problems.push(...cache);
  /* 4. the sportsbook's touchdown count without the play-by-play: equal to the play-by-play's own count, defensive ones included */
  let tdGames=0,defTD=0;
  for(let i=0;i<120&&tdGames<60;i++){
    const r=E(`(()=>{const w=G.sched[${i%15}][${i%16}];const g={...w,id:400000+${i},played:false,neutral:1};simGame(g);
      const box=new Map((g.box||[]).map(e=>[e[0],e[2]])),full=gameTDs(g,box),ps=g.plays;delete g.plays;const noPlays=gameTDs(g,box);g.plays=ps;
      return {full,noPlays,def:ps.some(p=>!p.nul&&/(returned|returns the) .*TOUCHDOWN|returned for a TOUCHDOWN|scooped up by .* TOUCHDOWN/.test(p.txt||''))};})()`);
    tdGames++;if(r.def)defTD++;
    if(r.full!==r.noPlays)problems.push(`game ${i}: ${r.full} touchdowns in the play-by-play but the sportsbook counted ${r.noPlays} without it`);}
  /* 5. players never go grey: a player's face (portrait, head shot, magazine cover and the champions card) is the same at any age,
     and no player's hair is drawn grey; GMs still grey as they age (checked so the grey test below keeps meaning something) */
  const hair=E(`(()=>{const grey=sv=>/stroke="#6E6E6E"/.test(sv),out={n:0,bad:[],gm:0};
    const draw=(p,age)=>{faceCache.clear();const a0=p.age;p.age=age;jerseyNum(p);const t=T(p.tid!=null&&G.teams[p.tid]?p.tid:0);
      const sv=[faceSVG(p),faceSVG(p,true),coverBust(p,t,'raise','hx'),mvpHoist(p,t)].join('|');p.age=a0;return sv;};
    for(const p of G.players.slice(0,${ctx.quick?400:1200})){out.n++;const a=draw(p,22),b=draw(p,44);
      if(grey(a)||grey(b))out.bad.push(p.pos+' '+p.l+' (id '+p.id+') has grey hair');
      else if(a!==b)out.bad.push(p.pos+' '+p.l+' (id '+p.id+') looks different at 22 and 44');
      if(out.bad.length>=10)break;}
    for(let i=0;i<200;i++){faceCache.clear();if(grey(faceSVG({id:5000+i,tid:null,pos:'GM',age:72})))out.gm++;}
    faceCache.clear();return out;})()`);
  problems.push(...hair.bad.map(b=>'player hair: '+b));
  if(!hair.gm)problems.push('player hair: no 72-year-old GM had grey hair either, so the grey hair check no longer sees grey');
  /* 6. pay by position follows real NFL pay, inside the game's own cap */
  const cap=E(`(()=>{const o={open:money(capNow()),over:G.teams.filter(t=>payroll(t.id)>capNow()).map(t=>t.abbr)};
    o.lineup=POS_ORDER.reduce((a,pos)=>a+POS[pos].start*askSalary({pos,ovr:85,age:27}),0)/capNow();
    const r=POS_ORDER.map(p=>POS[p].max/NFL_PAY[p]);o.spread=Math.max(...r)/Math.min(...r);
    o.total=POS_ORDER.reduce((a,p)=>a+POS[p].max*POS[p].start,0);return o;})()`);
  if(cap.open!=='$200.0M')problems.push(`pay: a new league opens at ${cap.open}, not $200.0M`);
  if(cap.over.length)problems.push(`pay: ${cap.over.join(', ')} start over the cap`);
  if(!(cap.spread<1.02))problems.push(`pay: position price caps are not in step with real NFL pay (ratios differ by ${((cap.spread-1)*100).toFixed(1)}%)`);
  if(Math.abs(cap.total-490)>1.5)problems.push(`pay: a full lineup's price caps add to ${cap.total.toFixed(1)}, not the old 490`);
  if(!(cap.lineup>2))problems.push(`pay: a lineup of 85-rated starters asks only ${(cap.lineup*100).toFixed(0)}% of the cap (should be over 200%)`);
  const old=E(`(()=>{const keep=JSON.stringify(G);const g=JSON.parse(keep);g.cap=146;g.cap0=146;g.capV=3;delete g.payV;G=g;resetCaches();migrateSave();
    const o={cap:capNow(),shown:money(capNow()),v:G.capV};G=JSON.parse(keep);resetCaches();return o;})()`);
  if(old.cap<200||old.v!==2)problems.push(`pay: a league saved with the tighter cap loaded with cap ${old.shown} (capV ${old.v}), not $200M or more`);
  return {pass:!problems.length,summary:`${reached} second overtimes after a last-snap score (${kicked} kicked off), ${ends} overtime-ending touchdowns (${defEnds} by the defense), cache reset checked, ${hair.n} player faces checked for grey hair (${hair.gm} of 200 old GMs grey), ${tdGames} sportsbook touchdown counts (${defTD} games with a return or defensive score), cap opens at ${cap.open} with a lineup of 85-rated starters asking ${(cap.lineup*100).toFixed(0)}% of it`,
    problems:problems.slice(0,30),details:{reached,kicked,ends,defEnds,tdGames,defTD,hairChecked:hair.n,greyGMs:hair.gm}};
}
module.exports={name:'rules',title:'Overtime rules, field caches, sportsbook counts, player hair and pay by position',run};
if(require.main===module)run({file:process.argv[2]||path.join(__dirname,'../../index.html')}).then(r=>console.log(JSON.stringify(r,null,1)));
