/* The Gridiron Bowl prize wheel. Win the title and, after Continue on the champions screen, a wheel of skill points
   comes up: tap Spin and it lands on 1 to 5. The amount is drawn, saved and paid into your skill point bank the moment
   the wheel is first offered (G.spin), so closing the app or reloading shows the same wheel landing on the same number
   and can never spin again. The wheel holds each amount twice; the pointer sits at the top. */
const WHEEL=[1,4,2,5,3,1,4,2,5,3];
/* offered once per title, only to a GM in charge of the champion */
function bowlSpinStart(){
  const g=userGM();if(!g||g.tid!==G.user||G.champ!==G.user)return null;
  if(G.spin&&G.spin.y===G.year)return G.spin;
  const r=seeded(G.year*977+G.user*131+((G.history||[]).length)*17+(g.id||0));
  const n=1+Math.floor(r()*5),at=WHEEL.map((v,i)=>v===n?i:-1).filter(i=>i>=0),seg=at[Math.floor(r()*at.length)];
  const S=skState(g);S.bank.push({y:G.year,n});S.earn+=n;
  G.spin={y:G.year,n,seg,jit:Math.round((r()-.5)*20),st:0};
  addNews(`The ${G.year} Gridiron Bowl prize wheel paid ${plz(n,'skill point')}.`);
  return G.spin;}
const spinOpen=()=>!!(G&&G.spin&&G.spin.y===G.year&&!G.spin.st&&G.champ===G.user&&!champCeleb()&&!UI.live&&!G.retired);
const spinCalm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.webdriver||/jsdom/i.test(navigator.userAgent);}catch(e){return true;}};
function wheelSVG(t){
  const R=150,C=160,pt=(a,r)=>[C+r*Math.sin(a*Math.PI/180),C-r*Math.cos(a*Math.PI/180)].map(v=>v.toFixed(2)).join(' ');
  const fill=v=>v===5?'url(#wgld)':v%2?t.color:'#141A24',ink=v=>v===5?'#2A1C00':v%2?(lumOf(t.color)>.55?'#10141B':'#FFFFFF'):'#FFE27A';
  const segs=WHEEL.map((v,i)=>{const a0=i*36,a1=a0+36,m=a0+18;
    return `<path d="M${C} ${C}L${pt(a0,R)}A${R} ${R} 0 0 1 ${pt(a1,R)}Z" fill="${fill(v)}" stroke="rgba(255,226,122,.55)" stroke-width="1.5"/>
      <g transform="rotate(${m} ${C} ${C})"><text x="${C}" y="${C-R+52}" text-anchor="middle" font-size="44" fill="${ink(v)}" style="font-family:var(--display),Impact,sans-serif;font-weight:900">${v}</text>
      <text x="${C}" y="${C-R+70}" text-anchor="middle" font-size="11" fill="${ink(v)}" opacity=".75" style="font-family:var(--display),Impact,sans-serif;font-weight:800;letter-spacing:2px">PTS</text></g>`;}).join('');
  const studs=Array.from({length:20},(_,i)=>`<circle cx="${pt(i*18,R+7).split(' ')[0]}" cy="${pt(i*18,R+7).split(' ')[1]}" r="3.2" fill="${i%2?'#FFF6CF':'#E3A91C'}"/>`).join('');
  return `<svg viewBox="0 0 320 320" class="sp-w" aria-hidden="true"><defs>
      <linearGradient id="wgld" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0B0"/><stop offset=".5" stop-color="#F2C230"/><stop offset="1" stop-color="#B07A12"/></linearGradient>
      <radialGradient id="wsh" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
    <circle cx="${C}" cy="${C}" r="${R+14}" fill="#0B0F15" stroke="url(#wgld)" stroke-width="6"/>${studs}
    <g class="sp-rot">${segs}<circle cx="${C}" cy="${C}" r="${R}" fill="url(#wsh)"/></g>
    <circle cx="${C}" cy="${C}" r="38" fill="#0B0F15" stroke="url(#wgld)" stroke-width="4"/>
    <svg x="${C-17}" y="${C-30}" width="34" height="60" viewBox="40 8 80 210">${champTrophy().replace(/^<svg[^>]*>/,'').replace(/<g clip-path="url\(#chcl\)">.*?<\/g><\/svg>$/s,'')}</svg></svg>`;}
function renderSpin(){let el=$('spin');
  if(!spinOpen()){if(el)el.remove();return;}
  if(el)return;
  const S=G.spin,t=T(G.user),c2=t.c2&&gwDist(t.c2,t.color)>=80?t.c2:'#F2C230',land=-(S.seg*36+18)+(S.jit||0);
  el=document.createElement('div');el.id='spin';el.className='ch sp';el.style.setProperty('--tc',gwCol(t));el.style.setProperty('--tc2',c2);
  el.innerHTML=`<div class="ch-bg"></div><div class="ch-rays"></div>
    <div class="ch-c sp-c">
      <div class="ch-eb">Gridiron Bowl ${G.year} · Champions bonus</div>
      <h1 class="ch-h sp-h">Spin the wheel</h1>
      <p class="sp-sub">Your title is worth 1 to 5 skill points. Where it stops is yours to keep.</p>
      <div class="sp-ww"><div class="sp-wi"><div class="sp-ptr"></div>${uniqSVG(wheelSVG(t))}</div></div>
      <div class="sp-res" aria-live="polite"><b>+${S.n}</b><span>${S.n===1?'skill point':'skill points'}</span><small>In your bank now. Spend ${S.n===1?'it':'them'} on your general manager page.</small></div>
      <div class="ch-btns sp-btns"><button class="btn ch-raise sp-go" data-act="spinGo">Spin</button><button class="btn ch-go sp-done" data-act="spinClose">Continue</button></div>
    </div>`;
  el.__land=land;document.body.appendChild(el);
  /* a reload after the spin shows where it stopped, already paid */
  if(S.spun)spinLand(el,true);}
function spinGo(){const el=$('spin');if(!el||el.__go)return;el.__go=true;const S=G.spin;if(!S)return;
  const go=el.querySelector('.sp-go');if(go){go.disabled=true;go.classList.add('gone');}
  S.spun=1;save();
  const rot=el.querySelector('.sp-rot'),end=360*6+el.__land;
  if(spinCalm()||!rot||!rot.animate){spinLand(el,true);return;}
  el.classList.add('going');
  try{const a=rot.animate([{transform:'rotate(0deg)'},{transform:`rotate(${end}deg)`}],{duration:4800,easing:'cubic-bezier(.1,.72,.12,1)',fill:'forwards'});
    a.onfinish=()=>spinLand(el,false);}catch(e){spinLand(el,true);}}
function spinLand(el,now){const rot=el.querySelector('.sp-rot');if(rot)rot.style.transform=`rotate(${360*6+el.__land}deg)`;
  el.classList.remove('going');el.classList.add('landed');if(now)el.classList.add('now');
  const go=el.querySelector('.sp-go');if(go){go.disabled=true;go.classList.add('gone');}
  try{navigator.vibrate&&navigator.vibrate([60,40,120]);}catch(e){/* harmless: vibration is not in every browser */}}
/* will Continue on the champions screen lead to the wheel? (the same test bowlSpinStart makes, and not once it has been closed) */
const wheelNext=()=>{const g=userGM();return !!(g&&g.tid===G.user&&G.champ===G.user&&!G.retired&&!(G.spin&&G.spin.y===G.year&&G.spin.st));};
