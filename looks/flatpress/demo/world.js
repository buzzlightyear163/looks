// Shared 3D parts for the Flatpress look: materials, coin, belt, press and stage.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {T};
export const GAP=3.7, H=.92, FLAT=.17, REST=2.75;

export function stage(canvas,{ratio=Math.min(devicePixelRatio,2),shadow='#8c1500',depth=.42}={}){
 const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true});
 R.setPixelRatio(ratio); R.shadowMap.enabled=true; R.shadowMap.type=T.PCFShadowMap;
 const S=new T.Scene();
 S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture; S.environmentIntensity=.42;
 const sun=new T.DirectionalLight('#fff3e0',2.1); sun.position.set(-7,13,9); sun.castShadow=true;
 sun.shadow.mapSize.set(2048,2048); sun.shadow.radius=5; sun.shadow.bias=-.0004; sun.shadow.normalBias=.03;
 Object.assign(sun.shadow.camera,{left:-17,right:13,top:13,bottom:-12,near:1,far:42});
 S.add(sun,new T.HemisphereLight('#ffe3d6','#ff4a22',1.05));
 // a floor that only catches shadow, so the page colour runs through
 const floor=new T.Mesh(new T.PlaneGeometry(120,120),new T.ShadowMaterial({color:shadow,opacity:depth}));
 floor.rotation.x=-Math.PI/2; floor.position.y=-1.5; floor.receiveShadow=true; S.add(floor);
 return {R,S,floor,cam:new T.PerspectiveCamera(20,1,1,120)};
}

export const mat=(color,o={})=>new T.MeshPhysicalMaterial({color,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,...o});
export const RED=mat('#f8431d'), DEEP=mat('#c92c0c'), STEEL=mat('#fff0e2',{roughness:.22,metalness:.25}), DARK=mat('#3a0d04',{roughness:.6}), COIN=mat('#ffc52e',{roughness:.34});
export const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
export const box=(w,h,d,r=.22)=>new RoundedBoxGeometry(w,h,d,5,r);
export const cyl=(r,h,b=.08)=>{ // cylinder with soft edges
 const p=[new T.Vector2(0,-h/2)];
 for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;p.push(new T.Vector2(r-b+Math.sin(a)*b,-h/2+b-Math.cos(a)*b))}
 for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;p.push(new T.Vector2(r-b+Math.cos(a)*b,h/2-b+Math.sin(a)*b))}
 p.push(new T.Vector2(0,h/2)); return new T.LatheGeometry(p,72)};
const tex=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return{g:c.getContext('2d'),t}};
const write=(g,s,max,x,y,maxW)=>{g.textAlign='center';g.textBaseline='alphabetic';let z=max;do{g.font=`800 ${z}px Archivo, Arial, sans-serif`;z-=4}while(g.measureText(s).width>maxW&&z>20);
 const m=g.measureText(s);g.fillText(s,x,y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)};

// a coin with a milled edge. squash(h) sets its thickness, H is untouched
const shape=new T.Shape(), K=56;
for(let i=0;i<=K*4;i++){const a=i/(K*4)*Math.PI*2,r=.95+([0,1,1,0][i%4]?.045:0);shape[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
const coinG=new T.ExtrudeGeometry(shape,{depth:H-.12,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3,curveSegments:1});
coinG.rotateX(-Math.PI/2); coinG.translate(0,.06,0);
const faceG=new T.CircleGeometry(.95,64); faceG.rotateX(-Math.PI/2);
export function coin(S){
 const g=new T.Group(), f=tex(512,512); S.add(g); add(g,coinG,COIN);
 const m=new T.Mesh(faceG,new T.MeshPhysicalMaterial({map:f.t,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2})); m.position.y=H+.004; m.receiveShadow=true; g.add(m);
 let was=null;
 const engrave=(name,force)=>{if(was===name&&!force)return;was=name;const g=f.g;g.clearRect(0,0,512,512);g.strokeStyle='#d88400';g.lineWidth=13;g.beginPath();g.arc(256,256,226,0,7);g.stroke();
  g.fillStyle='#fff0b0';write(g,name,190,256,262,384);g.fillStyle='#b95a00';write(g,name,190,256,256,384);f.t.needsUpdate=true};
 const squash=(h,wide=true)=>{const s=wide?1+.46*(1-h/H):1;g.scale.set(s,h/H,s)};
 return {g,engrave,squash};
}

export function belt(S){
 const SL=.46, N=Math.ceil(64/SL), M=new T.Matrix4();
 add(S,box(64,.8,3.5,.3),DEEP,0,-.62,0);
 for(let x=-30;x<=30;x+=5) if(Math.abs(x)>3) for(const z of[-1.2,1.2]) add(S,cyl(.2,.7,.04),DEEP,x,-1.2,z);
 const slats=new T.InstancedMesh(box(SL-.05,.16,3.1,.05),mat('#e8391a',{roughness:.6}),N); slats.receiveShadow=true; S.add(slats);
 const move=x=>{const o=x%SL;for(let i=0;i<N;i++)slats.setMatrixAt(i,M.makeTranslation(-32+i*SL+o,-.09,0));slats.instanceMatrix.needsUpdate=true};
 move(0); return {move};
}

// pressure gauge, also used alone on the banner
export function gauge(p,x,y,z,r){
 const s=r/.52, g=new T.Group(); g.position.set(x,y,z); g.scale.setScalar(s); p.add(g);
 add(g,cyl(.52,.2,.06),STEEL).rotation.x=Math.PI/2;
 const b=new T.MeshBasicMaterial({color:'#2a0802'}), hot=new T.MeshBasicMaterial({color:'#ff4a22'}), needle=new T.Group(); needle.position.z=.135; g.add(needle);
 const n=new T.Mesh(new T.PlaneGeometry(.065,.36),b); n.position.y=.14; needle.add(n,new T.Mesh(new T.CircleGeometry(.09,32),b));
 for(let i=0;i<9;i++){const a=(135-i*33.75)*Math.PI/180,k=new T.Mesh(new T.PlaneGeometry(.045,.11),i>6?hot:b);k.position.set(-Math.sin(a)*.39,Math.cos(a)*.39,.115);k.rotation.z=a;g.add(k)}
 return {g,set:k=>{needle.rotation.z=(135-270*k)*Math.PI/180}};
}

// a C-frame press, so the coin is never hidden
export function press(S){
 const p=new T.Group(); S.add(p);
 add(p,box(4.5,1.3,7.2,.35),RED,0,-.86,-1.1);
 add(p,box(3.7,7.4,2,.45),RED,0,2.9,-3.1);
 add(p,box(4.5,2.5,6.1,.5),RED,0,5.25,-1.1);
 add(p,cyl(.98,.5,.1),DEEP,0,3.85,0);
 const ram=new T.Group(); p.add(ram);
 add(ram,cyl(.6,4,.05),STEEL,0,2.4,0); add(ram,cyl(1.62,.62,.12),RED,0,.31,0); add(ram,cyl(1.5,.14,.05),STEEL);
 for(const x of[-1.2,1.2]) add(p,cyl(.17,.12,.04),DEEP,x,6.55,1.2);
 const plate=tex(1024,480);
 add(p,box(2.5,1.24,.12,.06),DARK,-.62,5.25,1.98);
 const m=new T.Mesh(new T.PlaneGeometry(2.38,1.12),new T.MeshBasicMaterial({map:plate.t})); m.position.set(-.62,5.25,2.046); p.add(m);
 const dial=gauge(p,1.24,5.25,2,.52);
 const setName=name=>{const g=plate.g;g.fillStyle='#3a0d04';g.fillRect(0,0,1024,480);g.fillStyle='#ffd550';write(g,'$'+name,330,512,240,900);plate.t.needsUpdate=true};
 const setDie=y=>{ram.position.y=y+.07;dial.set(Math.min(1,Math.max(0,(REST-y)/(REST-FLAT))**2)*.96)};
 setDie(REST); return {group:p,ram,setName,setDie};
}
