// "Put any coin under the press": live volume and value from DexScreener.
const $=i=>document.getElementById(i), N=(n,o)=>n.toLocaleString('en-US',o);
const COINS=[['FLAT','sample'],['BONK','DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263'],['WIF','EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm'],['POPCAT','7GCihgDB8fe6KNjn2MYtkzZcRjQy3t9GHdC8uHYmW2hr']];
const SAMPLE={sym:'FLAT',vol:2.4e6,fdv:9.6e6,price:.0096,live:false};
const PERIOD=[[1,'1 day'],[30,'30 days'],[365,'1 year']];
let cur=COINS[0][1], data=null, days=365, run=0;

const usd=n=>'$'+N(n,n<1?{maximumSignificantDigits:4}:{notation:'compact',maximumFractionDigits:1});
const pct=n=>n<.01?'under 0.01%':N(n,{maximumFractionDigits:n<1?2:1})+'%';
async function get(ca){
 const u='https://api.dexscreener.com/tokens/v1/solana/'+ca; let j;
 try{const r=await fetch(u);if(!r.ok)throw 0;j=await r.json()}catch{const r=await fetch('/api/proxy?u='+encodeURIComponent(u));if(!r.ok)throw new Error('offline');j=await r.json()}
 const p=j.filter(x=>x.baseToken?.address===ca&&x.fdv>0); if(!p.length)return null;
 const top=p.reduce((a,b)=>(b.liquidity?.usd||0)>(a.liquidity?.usd||0)?b:a);
 return {sym:String(top.baseToken.symbol).replace(/^\$/,'').toUpperCase().slice(0,10),vol:p.reduce((s,x)=>s+(x.volume?.h24||0),0),fdv:top.fdv,price:+top.priceUsd,live:true};
}

// 3D: the coin at the thickness that is left, inside a clear shell of the full supply
// (the numbers work without it, for browsers that have no WebGL)
const cv=$('jar'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches; let c=null, left=1, redraw=()=>{};
import('./world.js').then(({stage,coin,T,H,add,cyl,RED,mat})=>{
 const {R,S,cam,floor}=stage(cv); floor.position.y=-.5; c=coin(S);
 add(S,cyl(1.75,.5,.12),RED,0,-.25,0);
 const shell=new T.Mesh(new T.CylinderGeometry(1.03,1.03,H,72,1),new T.MeshPhysicalMaterial({color:'#fff6e9',transparent:true,opacity:.2,roughness:.1,depthWrite:false})); shell.position.y=H/2; S.add(shell);
 const rim=new T.Mesh(new T.TorusGeometry(1.03,.012,8,96),mat('#fff6e9')); rim.rotation.x=Math.PI/2; rim.position.y=H; S.add(rim);
 let k=1, raf=0;
 const draw=()=>{raf=0; k=calm||Math.abs(left-k)<.002?left:k+(left-k)*.14; c.squash(Math.max(k*H,.02),false); R.render(S,cam); if(k!==left)raf=requestAnimationFrame(draw)};
 redraw=()=>{raf||=requestAnimationFrame(draw)};
 new ResizeObserver(()=>{const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.position.set(-3.6,5,9.6);cam.lookAt(0,.28,0);cam.updateProjectionMatrix();redraw()}).observe(cv);
 document.fonts.load('800 100px Archivo').catch(()=>{}).finally(()=>{if(data)c.engrave(data.sym,true);redraw()});
 window.lab={draw:()=>{k=left;draw()}};
}).catch(()=>{cv.classList.add('still')});

function show(){
 $('feeV').textContent=N(+$('fee').value,{minimumFractionDigits:2})+'%';
 document.querySelectorAll('#days button').forEach((b,i)=>b.setAttribute('aria-pressed',PERIOD[i][0]===days));
 document.querySelectorAll('#chips button').forEach((b,i)=>b.setAttribute('aria-pressed',COINS[i][1]===cur));
 if(!data)return;
 const day=data.vol*$('fee').value/100, gone=Math.min(100,day*days/data.fdv*100), b=document.createElement('b');
 b.textContent=pct(gone); $('say').replaceChildren(b,` of $${data.sym} flat in ${PERIOD.find(p=>p[0]===days)[1]}.`);
 $('facts').replaceChildren(...[['24h volume',usd(data.vol)],['Full value',usd(data.fdv)],['Fees a day',usd(day)],['Price',usd(data.price)]].map(([k,v])=>{const d=document.createElement('div'),t=document.createElement('dt'),e=document.createElement('dd');t.textContent=k;e.textContent=v;d.append(t,e);return d}));
 $('src').textContent=data.live?'Live from DexScreener. Assumes volume and price stay where they are now, and that every fee goes to the press.':cur==='sample'?'Sample numbers for the demo coin. Pick another coin for live ones.':'Live prices can’t load here, so these are the sample numbers for $FLAT.';
 left=1-gone/100; c?.engrave(data.sym); redraw();
}
async function load(ca,quiet){
 const me=++run; cur=ca; if(!quiet){$('say').textContent='Loading the coin.';show0()}
 if(ca==='sample'){data=SAMPLE;show();return}
 try{const d=await get(ca); if(me!==run)return; if(d)data=d; else{data=null;$('facts').replaceChildren();$('src').textContent='';$('say').textContent='No trades found for that address.';return}}
 catch{if(me!==run)return; if(quiet&&data?.live)return; data=SAMPLE}
 show();
}
const show0=()=>document.querySelectorAll('#chips button').forEach((b,i)=>b.setAttribute('aria-pressed',COINS[i][1]===cur));
const button=(t,f)=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;return b};
$('chips').append(...COINS.map(([s,a])=>button('$'+s,()=>{$('addr').value='';load(a)})));
$('days').append(...PERIOD.map(([n,t])=>button(t,()=>{days=n;show()})));
$('fee').addEventListener('input',show);
$('cf').addEventListener('submit',e=>{e.preventDefault();const v=$('addr').value.trim();if(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(v))load(v);else{run++;data=null;$('facts').replaceChildren();$('src').textContent='';$('say').textContent='That doesn’t look like a Solana address.'}});
load(cur); let vis=false; new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
setInterval(()=>{if(vis&&!document.hidden&&data?.live)load(cur,true)},30000);
