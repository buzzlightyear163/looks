import {T,stage,coin,belt,press,COIN,GAP,H,REST,FLAT} from './world.js';

const $=i=>document.getElementById(i), canvas=$('scene'), hero=canvas.parentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const {R,S,cam}=stage(canvas), B=belt(S), P=press(S), M=new T.Matrix4(); let beltX=0;
const COUNT=9, FIRST=-5, coins=Array.from({length:COUNT},(_,i)=>({...coin(S),slot:FIRST+i,flat:i+FIRST>0?1:0}));
let name='FLAT';
const rename=v=>{name=v||'FLAT';P.setName(name);coins.forEach(c=>{if(!c.flat)c.engrave(name)})};

// crumbs that jump out on impact
const CR=calm?0:26, crumbs=new T.InstancedMesh(new T.IcosahedronGeometry(.1,0),COIN,CR||1); crumbs.castShadow=true; crumbs.frustumCulled=false; S.add(crumbs);
const cr=Array.from({length:CR||1},()=>({p:new T.Vector3(0,-9,0),v:new T.Vector3(),s:0})), Q=new T.Quaternion(), V=new T.Vector3(), E=new T.Euler();
const burst=()=>{if(CR)cr.forEach((c,i)=>{const a=i/CR*6.283+Math.random()*.2,v=2.6+Math.random()*3.2;c.p.set(Math.cos(a)*1.35,.2,Math.sin(a)*1.35);c.v.set(Math.cos(a)*v,2.5+Math.random()*3.6,Math.sin(a)*v);c.s=.5+Math.random()})};

// one cycle: wait > slam > hold > lift > belt moves one step
const look=new T.Vector3(), eye=new T.Vector3();
let phase=calm?'idle':'wait', t=0, die=REST, shake=0, word=0, wordV=0, total=0, queued=false, mine=false, step=0;
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const place=()=>coins.forEach(c=>{c.g.position.x=(c.slot+step)*GAP});
const go=p=>{phase=p;t=0};
function tick(dt){
 t+=dt; const now=coins.find(c=>c.slot===0);
 if(phase==='wait'&&(queued||t>1.15)){queued=false;go('slam')}
 else if(phase==='idle'&&queued){queued=false;go('slam')}
 if(phase==='slam'){const k=Math.min(t/.2,1);die=T.MathUtils.lerp(REST,FLAT,k*k*k);
  if(die<H&&now){now.squash(Math.max(die,FLAT))}
  if(k===1){now.flat=1;total++;$('n').textContent=total;$('nw').textContent=total===1?'coin flattened':'coins flattened';if(!calm){shake=1;wordV=-15}burst();if(mine){mine=false;dispatchEvent(new CustomEvent('pressed',{detail:name}))}go('hold')}}
 else if(phase==='hold'&&t>.3)go('lift');
 else if(phase==='lift'){const k=Math.min(t/.55,1);die=T.MathUtils.lerp(FLAT,REST,io(k));if(k===1)go('move')}
 else if(phase==='move'){const k=Math.min(t/.85,1),n=io(k);beltX+=(n-step)*GAP;step=n;
  if(k===1){step=0;coins.forEach(c=>{if(++c.slot>=FIRST+COUNT){c.slot=FIRST;c.flat=0;c.squash(H);c.engrave(name)}});go(calm?'idle':'wait')}B.move(beltX)}
 place(); P.setDie(die);
 cr.forEach((c,i)=>{if(c.p.y>-1.45){c.v.y-=17*dt;c.p.addScaledVector(c.v,dt)}else c.s=Math.max(0,c.s-dt*1.5);
  crumbs.setMatrixAt(i,M.compose(c.p,Q.setFromEuler(E.set(c.p.x*3,c.p.y*4,c.p.z*3)),V.setScalar(c.s)))}); crumbs.instanceMatrix.needsUpdate=true;
 // the word in the headline takes the hit too
 wordV+=(-word*210-wordV*15)*dt; word+=wordV*dt; const w=Math.max(-.62,word); $('flat').style.transform=calm?'':`scale(${1-w*.16},${1+w})`;
 shake*=Math.exp(-9*dt); cam.position.copy(eye); cam.position.y+=Math.sin(t*70)*shake*.12;
 cam.lookAt(look); R.render(S,cam);
}
function size(){
 const w=hero.clientWidth,h=hero.clientHeight,phone=w<=820; R.setSize(w,h,false); cam.aspect=w/h;
 look.set(0,2.5,0); const yaw=-.42, el=.4, mid=phone&&w>520, d=mid?41:phone?46:Math.max(29,29*1.5/Math.max(w/h,.01)*.92);
 eye.set(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el)).multiplyScalar(d).add(look);
 cam.setViewOffset(w,h,mid?-w*.215:phone?0:-w*.21,mid?-h*.275:phone?-h*.245:-h*.035,w,h); cam.updateProjectionMatrix();
}
new ResizeObserver(()=>{size();tick(0)}).observe(hero);
$('tick').addEventListener('input',e=>{const v=e.target.value.replace(/[^a-z0-9]/gi,'').toUpperCase();e.target.value=v;rename(v)});
$('f').addEventListener('submit',()=>{queued=mine=true});
document.fonts.load('800 100px Archivo').catch(()=>{}).finally(()=>{coins.forEach(c=>c.engrave(c.flat?'FLAT':name,true));P.setName(name)});
coins.forEach(c=>{c.engrave(name);c.squash(c.flat?FLAT:H)}); P.setName(name); size();
if($('tick').value)rename($('tick').value.toUpperCase());
let seen=true,last=0; new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(hero);
R.setAnimationLoop(n=>{const dt=Math.min((n-last)/1000,.04);last=n;if(seen)tick(dt)});
window.look11={tick,stop:()=>R.setAnimationLoop(null),get phase(){return phase}};
hero.classList.remove('still');
