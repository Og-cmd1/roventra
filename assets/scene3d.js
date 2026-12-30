/* real 3D with Three.js */
let T;try{T=await import('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js')}catch(e){T=null}
if(T){try{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function env(r){const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');const l=g.createLinearGradient(0,0,512,0);['#0357ee','#8cc8ff','#ffffff','#1f7bff','#c9e2ff','#0357ee'].forEach((k,i)=>l.addColorStop(i/5,k));g.fillStyle=l;g.fillRect(0,0,512,256);g.fillStyle='#fff';g.fillRect(60,30,90,60);g.fillRect(330,20,50,100);
const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.colorSpace=T.SRGBColorSpace;const p=new T.PMREMGenerator(r);const out=p.fromEquirectangular(t).texture;p.dispose();return out}
function world(canvas,z){const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true});r.setPixelRatio(Math.min(2,devicePixelRatio));
const s=new T.Scene(),c=new T.PerspectiveCamera(40,1,.1,100);c.position.z=z;s.environment=env(r);s.add(new T.AmbientLight(0xffffff,.6));const d=new T.DirectionalLight(0xffffff,2);d.position.set(3,4,5);s.add(d);
const fit=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()};new ResizeObserver(fit).observe(canvas);fit();return{r,s,c}}
function run(el,fn){let on=false;const loop=t=>{if(!on)return;fn(still?0:t/1000);requestAnimationFrame(loop)};new IntersectionObserver(([x])=>{if(x.isIntersecting&&!on){on=true;requestAnimationFrame(loop)}else if(!x.isIntersecting)on=false}).observe(el)}
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});

/* hero: floating finance objects */
{const cv=document.getElementById('scene3d'),{r,s,c}=world(cv,12);
const mat=(col,o={})=>new T.MeshPhysicalMaterial({color:col,metalness:.45,roughness:.16,clearcoat:1,...o});
const blue=mat(0x0b63ff),sky=mat(0x6db8ff),silver=mat(0xe8f1ff,{metalness:.85}),navy=mat(0x08235e);
const mesh=(g,m,x=0,y=0,z=0,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p&&p.add(o);return o};
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=48)=>new T.CylinderGeometry(a,b,h,n);
const tex=(w,h,draw)=>{const k=document.createElement('canvas');k.width=w;k.height=h;draw(k.getContext('2d'));const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t};
function coin(){const g=new T.Group();const face=mat(0xffffff,{metalness:.2,map:tex(256,256,x=>{x.fillStyle='#1f7bff';x.fillRect(0,0,256,256);x.strokeStyle='#fff';x.lineWidth=10;x.beginPath();x.arc(128,128,100,0,7);x.stroke();x.fillStyle='#fff';x.font='bold 160px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('$',128,138)})});
const m=mesh(cyl(.7,.7,.18),[silver,face,face],0,0,0,g);m.rotation.x=Math.PI/2;m.rotation.y=Math.PI/2;mesh(new T.TorusGeometry(.7,.06,12,64),silver,0,0,0,g);return g}
function card(){const g=new T.Group();const front=mat(0xffffff,{metalness:.2,map:tex(512,322,x=>{const l=x.createLinearGradient(0,0,512,322);l.addColorStop(0,'#022a80');l.addColorStop(1,'#2f8bff');x.fillStyle=l;x.fillRect(0,0,512,322);x.fillStyle='#e9c46a';x.fillRect(44,92,76,56);x.fillStyle='#fff';x.font='bold 34px sans-serif';x.fillText('ROVENTRA FIN',40,58);x.font='38px sans-serif';x.fillText('••••  ••••  ••••  4821',40,218);x.font='26px sans-serif';x.fillText('ALEX MORGAN',40,282)})});
mesh(box(1.7,1.07,.07),[navy,navy,navy,navy,front,front],0,0,0,g);return g}
function bank(){const g=new T.Group();mesh(box(1.5,.16,.8),silver,0,-.6,0,g);mesh(box(1.32,.12,.68),silver,0,-.47,0,g);[-.48,-.16,.16,.48].forEach(x=>mesh(cyl(.085,.085,.72,20),sky,x,-.05,.18,g));mesh(box(1.2,.72,.2),blue,0,-.05,-.18,g);mesh(box(1.42,.15,.74),silver,0,.39,0,g);
const roof=mesh(cyl(.001,1,.48,4),blue,0,.7,0,g);roof.rotation.y=Math.PI/4;roof.scale.z=.55;return g}
function chart(){const g=new T.Group();[[-.45,.5,sky],[0,.85,blue],[.45,1.25,navy]].forEach(([x,h,m])=>mesh(box(.3,h,.3),m,x,h/2-.65,0,g));
const a=mesh(cyl(.05,.05,1.35,16),silver,-.02,.45,.1,g);a.rotation.z=-.9;const tip=mesh(new T.ConeGeometry(.16,.3,20),silver,.57,.92,.1,g);tip.rotation.z=-.9;return g}
function piggy(){const g=new T.Group();const body=mesh(new T.SphereGeometry(.68,48,32),sky,0,0,0,g);body.scale.set(1.2,1,1);const n=mesh(cyl(.25,.25,.26,32),blue,.84,.02,0,g);n.rotation.z=Math.PI/2;
[.08,-.08].forEach(z=>mesh(new T.SphereGeometry(.04,12,12),navy,.98,.02,z,g));[-.34,.34].forEach(z=>{mesh(new T.SphereGeometry(.07,16,16),navy,.64,.24,z*.9,g);const e=mesh(new T.ConeGeometry(.15,.3,20),blue,.34,.68,z,g);e.rotation.x=z});
[[-.38,-.34],[-.38,.34],[.38,-.34],[.38,.34]].forEach(([x,z])=>mesh(cyl(.13,.11,.3,20),blue,x,-.68,z,g));mesh(box(.42,.04,.09),navy,-.05,.69,0,g);const tail=mesh(new T.TorusGeometry(.12,.035,10,24,4.8),blue,-.86,.1,0,g);return g}
const items=[[card(),-.8,.58],[bank(),.8,.62],[coin(),-.86,.06],[chart(),.84,.02],[piggy(),-.7,-.66],[coin(),.72,-.64]];
items.forEach(([o])=>s.add(o));
run(cv,t=>{const hh=Math.tan(20*Math.PI/180)*12,hw=hh*c.aspect,sc=c.aspect<.8?.52:1;items.forEach(([o,x,y],i)=>{o.scale.setScalar(sc);const py=c.aspect<.8&&y<-.5?-.85:y;o.position.set(x*hw+mx*(i%3+1)*.4,py*hh+Math.sin(t*.9+i*1.7)*.26-my*(i%3+1)*.3,0);
o.rotation.set(Math.sin(t*.6+i)*.22+.12,Math.sin(t*.5+i*2)*.65,Math.sin(t*.4+i)*.08)});r.render(s,c)})}

/* crypto coins with their logos */
{const cv=document.getElementById('coins'),{r,s,c}=world(cv,11);
const info=[['btc','#f7931a'],['eth','#627eea'],['usdt','#26a17b'],['usdc','#2775ca'],['sol','#111111']];
const img=src=>new Promise((res,rej)=>{const i=new Image;i.onload=()=>res(i);i.onerror=rej;i.src=src});
const coins=await Promise.all(info.map(async([k,col])=>{const i=await img(DATA.coins[k].replace(/^data:image\/svg\+xml;base64,(.*)$/,(_,b)=>'data:image/svg+xml;base64,'+btoa(atob(b).replace(/<svg[^>]*>/,t=>t.replace(/ (width|height)="[^"]*"/g,'').replace('<svg','<svg width="512" height="512"')))));
const cn=document.createElement('canvas');cn.width=cn.height=512;const g=cn.getContext('2d');g.fillStyle=col;g.fillRect(0,0,512,512);g.drawImage(i,0,0,512,512);
const tx=new T.CanvasTexture(cn);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
const face=new T.MeshPhysicalMaterial({map:tx,metalness:.15,roughness:.28,clearcoat:1,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.22});
const rim=new T.MeshPhysicalMaterial({color:col==='#111111'?'#9945ff':col,metalness:.85,roughness:.18,clearcoat:1});
const grp=new T.Group(),geo=new T.CylinderGeometry(1,1,.24,72,1,true),disc=new T.CircleGeometry(1,72);
const side=new T.Mesh(geo,rim);side.rotation.x=Math.PI/2;const a=new T.Mesh(disc,face);a.position.z=.121;const b=new T.Mesh(disc,face);b.position.z=-.121;b.rotation.y=Math.PI;
const ring=new T.Mesh(new T.TorusGeometry(1,.07,16,80),rim),ring2=ring.clone();ring.position.z=.12;ring2.position.z=-.12;grp.add(side,a,b,ring,ring2);grp.userData.k=k;s.add(grp);return grp}));
document.getElementById('coinFallback').hidden=true;
const spots=[[-1.55,1.7],[1.6,1.9],[1.75,-1.3],[-1.6,-1.5]];
run(cv,t=>{const p=document.querySelector('#coinChips .on').dataset.c;let n=0;
coins.forEach((m,i)=>{const main=m.userData.k===p,sp=main?[0,0]:spots[n++];const sc=main?1.55:.72;
m.position.x+=(sp[0]-m.position.x)*.08;m.position.y+=(sp[1]+Math.sin(t*1.3+i)*.16-m.position.y)*.08;m.position.z=main?1:0;m.scale.setScalar(m.scale.x+(sc-m.scale.x)*.08);
m.rotation.y=main?Math.sin(t*.9)*.6+mx*1.2:t*.9+i;m.rotation.x=my*.6});r.render(s,c)})}
}catch(e){console.warn('3D unavailable',e);document.getElementById('coinFallback').hidden=false}}
