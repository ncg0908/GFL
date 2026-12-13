/* How much each position decides games, measured the way the team rating should weight it.
   For random pairs of teams, one game is played as is and then again, from the same random numbers, with the home team's starters
   at one position raised by D rating points. The change in the home team's scoring margin, per point, is that position's effect;
   its share of the sum is its share of winning. The team rating (TRW) weights each position by that same share, so a team's OVR is
   what the games reward.
   usage: node tests/balance/position-share.js index.html SEED TRIALS [D] [out.json]
          python3 - prints nothing; the script prints each position's effect, share and the target share (TRW). */
const {loadGame}=require('../lib/vmgame.js');
const [file,seed,n,D,out]=[process.argv[2],+process.argv[3]||1,+process.argv[4]||300,+process.argv[5]||6,process.argv[6]];
function seeded(s){s|=0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const c=loadGame(file,seed),E=c.E;E('generateLeague()');E('G.user=-1');if(process.env.SET)E(process.env.SET);
E('gdCentre()');
const POS=JSON.parse(E('JSON.stringify(POS_ORDER)'));
E(`globalThis.__trial=(h,a,pos,d)=>{const L=G.players.filter(p=>p.tid===h||p.tid===a),keep=L.map(p=>[p,p.inj,p.pot,p.sus,p.bOvr]);
  const up=pos?teamRatings(h).st1[pos].filter(p=>p.id>=0):[];up.forEach(p=>{p.ovr+=d;if(p.bOvr!=null)p.bOvr+=d;});
  const g={h,a,id:9e6+Math.floor(Math.random()*1e6),played:false};
  try{simGame(g,false);}finally{up.forEach(p=>{p.ovr-=d;if(p.bOvr!=null)p.bOvr-=d;});keep.forEach(([p,i,pt,s,b])=>{if(i===undefined)delete p.inj;else p.inj=i;p.pot=pt;if(s===undefined)delete p.sus;else p.sus=s;if(b!==undefined)p.bOvr=b;});}
  return g.hs-g.as;}`);
const nT=+E('G.teams.length'),pick=seeded(seed*7919+1),sum={},sq={};POS.forEach(p=>{sum[p]=0;sq[p]=0;});let base=0,b2=0;
for(let i=0;i<n;i++){const h=Math.floor(pick()*nT);let a=Math.floor(pick()*(nT-1));if(a>=h)a++;const k=seed*1e6+i;
  c.Math.random=seeded(k);const m0=E(`__trial(${h},${a},null,0)`);base+=m0;b2+=m0*m0;
  for(const pos of POS){c.Math.random=seeded(k);const m=E(`__trial(${h},${a},'${pos}',${D})`),x=(m-m0)/D;sum[pos]+=x;sq[pos]+=x*x;}}
const eff={},se={};POS.forEach(p=>{eff[p]=sum[p]/n;se[p]=Math.sqrt(Math.max(0,sq[p]/n-eff[p]*eff[p])/n);});
const tot=POS.reduce((t,p)=>t+eff[p],0),target=JSON.parse(E('JSON.stringify(Object.fromEntries(POS_ORDER.map(p=>[p,posImp(p)*POS[p].start])))'));
console.log(`${n} games, +${D} points; margin per point of the whole lineup ${tot.toFixed(3)}`);
POS.forEach(p=>console.log(`${p.padEnd(3)} effect ${eff[p].toFixed(4)} ±${se[p].toFixed(4)}  share ${(eff[p]/tot*100).toFixed(1).padStart(5)}%  target ${(target[p]*100).toFixed(1).padStart(5)}%`));
if(out)require('fs').writeFileSync(out,JSON.stringify({seed,n,D,eff,se,target}));
