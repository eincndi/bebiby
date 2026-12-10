// bebiby 3D: soft matte "clay" renders + live tracking scenes
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const BRN='#733A1F', RED='#B0322A';
const MATS=new Map();
function clay(hex,o={}){const k=hex+JSON.stringify(o);o=Object.assign({},o);if(MATS.has(k))return MATS.get(k);
  const col=new THREE.Color(hex);const hsl={};col.getHSL(hsl);if(!o.flat&&hsl.l>.7&&hsl.l<.93&&hsl.s>.08)col.setHSL(hsl.h,Math.min(1,hsl.s*1.15),hsl.l-.02);delete o.flat;const m=new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.82,metalness:0},o));MATS.set(k,m);return m}
const rbox=(w,h,d,r=.06,s=4)=>new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2-.001,h/2-.001,d/2-.001));
function mesh(g,m,cast=true){const x=new THREE.Mesh(g,m);x.castShadow=cast;x.receiveShadow=true;return x}
function canvasTex(w,h,draw,repeat){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  if(repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat,repeat)}t.userData.canvas=c;return t}
/* fabric textures (white base, multiplied by material colour) */
const TEX={};
function fabric(kind){if(TEX[kind])return TEX[kind];
  TEX[kind]=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);
    if(kind==='muslin'){g.strokeStyle='rgba(90,50,30,.07)';g.lineWidth=1;for(let i=0;i<w;i+=6){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}}
    if(kind==='bamboo'){g.strokeStyle='rgba(60,80,40,.05)';g.lineWidth=2;for(let i=-h;i<w;i+=14){g.beginPath();g.moveTo(i,h);g.lineTo(i+h*.5,0);g.stroke()}}
    if(kind==='dots'){g.fillStyle='rgba(120,60,40,.13)';for(let y=8;y<h;y+=24)for(let x=(y/24%2)*12+8;x<w;x+=24){g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}}
    if(kind==='stars'){g.fillStyle='rgba(70,90,120,.16)';for(let y=14;y<h;y+=40)for(let x=(y/40%2)*20+14;x<w;x+=40){star(g,x,y,5)}}},3);return TEX[kind]}
function star(g,x,y,r){g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()}
let LOGO_IMG=null;
function logoTex(color=BRN,bg=null,w=512,h=192,pad=.12){return canvasTex(w,h,(g)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}if(LOGO_IMG){const iw=w*(1-pad*2),ih=iw*228/620;const x=w*pad,y=(h-ih)/2;
  const c2=document.createElement('canvas');c2.width=iw;c2.height=ih;const g2=c2.getContext('2d');g2.drawImage(LOGO_IMG,0,0,iw,ih);g2.globalCompositeOperation='source-in';g2.fillStyle=color;g2.fillRect(0,0,iw,ih);g.drawImage(c2,x,y)}})}
function textTex(lines,w=512,h=360,bg='#FFFCF7'){return canvasTex(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#EAD8C6';g.lineWidth=Math.max(3,w/120);g.strokeRect(w*.04,h*.06,w*.92,h*.88);
  lines.forEach(([t,size,color,y,font])=>{if(!t)return;let sz=size;const f=z=>`600 ${z}px ${font||"Caveat, cursive"}`;g.font=f(sz);while(sz>12&&g.measureText(t).width>w*.8){sz-=2;g.font=f(sz)}g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,y)})})}

/* ---------- models ---------- */
const RIB='#B4564B',ROSE='#E2837D';
let SHTEX=null;
function contact(rx,rz,op=.32){if(!SHTEX)SHTEX=canvasTex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(70,40,25,1)');gr.addColorStop(.55,'rgba(70,40,25,.45)');gr.addColorStop(1,'rgba(70,40,25,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(rx*2,rz*2),new THREE.MeshBasicMaterial({map:SHTEX,transparent:true,opacity:op,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=.004;m.renderOrder=-1;m.userData.nofit=true;return m}
const PROF=[[0,.0],[.6,0],[.93,.02],[1.0,.11],[.99,.23],[.94,.32],[.82,.37],[.66,.36],[.48,.28],[.3,.18],[.12,.12],[0,.115]];
function profY(x){const c=new THREE.SplineCurve(PROF.map(([a,b])=>new THREE.Vector2(a,b)));let best=0,bd=9;for(const p of c.getPoints(200)){if(p.y>.2&&Math.abs(p.x-x)<bd){bd=Math.abs(p.x-x);best=p.y}}return best}
function pillowGeo(){if(pillowGeo.g)return pillowGeo.g;
  const curve=new THREE.SplineCurve(PROF.map(([x,y])=>new THREE.Vector2(x,y)));const pts=curve.getPoints(72);pts[0].x=0;pts[pts.length-1].x=0;
  const g=new THREE.LatheGeometry(pts,112);g.computeVertexNormals();
  const uv=g.attributes.uv,pos=g.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i),r=Math.hypot(x,z);
    if(y>.2&&r<.95)uv.setXY(i,x*.5+.5,z*.5+.5);else uv.setXY(i,Math.atan2(z,x)/(Math.PI*2)*3.2,y*1.6)}
  return pillowGeo.g=g}
export function pillow(color,kind='muslin',o={}){const grp=new THREE.Group();
  const m=clay(color,{map:fabric(kind),roughness:.92});const body=mesh(pillowGeo(),m);grp.add(body);
  const tone=new THREE.Color(color).lerp(new THREE.Color('#8a5a40'),.12);
  const pip=mesh(new THREE.TorusGeometry(.985,.02,10,112),clay('#'+tone.getHexString(),{roughness:.9}));pip.rotation.x=Math.PI/2;pip.position.y=.2;grp.add(pip);
  const N=56,R=.76,Y=profY(R)-.006,st=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.007,.026,3,6),clay('#'+new THREE.Color(color).lerp(new THREE.Color('#8a5a40'),.2).getHexString()),N);
  const d=new THREE.Object3D(),up=new THREE.Vector3(0,1,0);for(let i=0;i<N;i++){const a=i/N*Math.PI*2;d.position.set(Math.cos(a)*R,Y,Math.sin(a)*R);d.quaternion.setFromUnitVectors(up,new THREE.Vector3(-Math.sin(a),0,Math.cos(a)));d.updateMatrix();st.setMatrixAt(i,d.matrix)}grp.add(st);
  if(o.tag!==false){const phi=o.labelAngle??.6;const lab=new THREE.Group();lab.position.set(Math.sin(phi)*1.0,.2,Math.cos(phi)*1.0);lab.rotation.y=phi;grp.add(lab);
    const loop=mesh(new THREE.TorusGeometry(.03,.006,6,16,Math.PI),clay('#F3E6D6'),false);loop.rotation.set(0,Math.PI/2,Math.PI/2);loop.position.set(0,.0,.0);
    const t=mesh(rbox(.36,.12,.01,.012),clay('#FBF4EA',{flat:true}),false);t.position.set(0,-.07,.022);t.rotation.x=.12;lab.add(t);
    if(LOGO_IMG){const p=new THREE.Mesh(new THREE.PlaneGeometry(.31,.105),new THREE.MeshBasicMaterial({map:logoTex(BRN,null,512,174,.08),transparent:true}));p.position.set(0,0,.0065);t.add(p)}}
  if(o.strap){const sc='#'+new THREE.Color(color).lerp(new THREE.Color('#7a4a35'),.16).getHexString();const sg=new THREE.CylinderGeometry(1,1,.11,48,1,true,Math.PI*.35,Math.PI*.55);const sp=sg.attributes.position;
    for(let i=0;i<sp.count;i++){const x=sp.getX(i),z=sp.getZ(i),a=Math.atan2(x,z),t=(a-Math.PI*.35)/(Math.PI*.55),k=1.03+.06*Math.sin(Math.max(0,Math.min(1,t))*Math.PI);sp.setXYZ(i,Math.sin(a)*k,sp.getY(i)-.07*Math.sin(Math.max(0,Math.min(1,t))*Math.PI),Math.cos(a)*k)}sg.computeVertexNormals();
    const s=mesh(sg,clay(sc,{roughness:.85,side:THREE.DoubleSide}));s.position.y=.13;grp.add(s);
    [Math.PI*.35,Math.PI*.9].forEach(a=>{const tab=mesh(rbox(.13,.15,.03,.012),clay(sc,{roughness:.85}));tab.position.set(Math.sin(a)*1.02,.13,Math.cos(a)*1.02);tab.rotation.y=a;grp.add(tab)})}
  grp.add(contact(1.15,1.15,.38));return grp}
function ribbonAlong(pts,closed,wd,th,m){const curve=new THREE.CatmullRomCurve3(pts,closed,'centripetal');const sh=new THREE.Shape();const a=wd/2,b=th/2,r=Math.min(a,b)*.9;
  sh.moveTo(-a+r,-b);sh.lineTo(a-r,-b);sh.quadraticCurveTo(a,-b,a,0);sh.quadraticCurveTo(a,b,a-r,b);sh.lineTo(-a+r,b);sh.quadraticCurveTo(-a,b,-a,0);sh.quadraticCurveTo(-a,-b,-a+r,-b);
  const g=new THREE.ExtrudeGeometry(sh,{steps:closed?80:32,bevelEnabled:false,extrudePath:curve});g.computeVertexNormals();return mesh(g,m)}
function bowMesh(color,s=1){const g=new THREE.Group();const m=clay(color,{roughness:.62,side:THREE.DoubleSide});const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  [-1,1].forEach(k=>{const loop=ribbonAlong([V(k*.02,.02,0),V(k*.12,.13,.02),V(k*.26,.17,0),V(k*.33,.11,-.02),V(k*.27,.03,-.02),V(k*.12,.0,0)],true,.016,.1,m);loop.rotation.x=-.25;loop.rotation.z=k*.05;g.add(loop);
    const tail=ribbonAlong([V(k*.03,.0,.04),V(k*.1,-.015,.13),V(k*.17,-.03,.22),V(k*.22,-.035,.3)],false,.014,.085,m);g.add(tail)});
  const kn=mesh(rbox(.12,.08,.09,.03),m);kn.position.set(0,.04,.02);g.add(kn);g.scale.setScalar(s);return g}
function tagCard(text,w=.5,h=.3){const g=new THREE.Group();const c=mesh(rbox(w,h,.012,.025),clay('#F8EDDF',{flat:true}),false);g.add(c);
  const hole=mesh(new THREE.TorusGeometry(.02,.006,6,16),clay('#C9B39E'),false);hole.position.set(-w/2+.05,h/2-.05,.007);g.add(hole);
  if(text){const p=new THREE.Mesh(new THREE.PlaneGeometry(w*.9,h*.86),new THREE.MeshBasicMaterial({map:textTex([[text,110,BRN,100]],360,210,'#F8EDDF')}));p.position.z=.007;g.add(p)}return g}
export function giftBox(color='#F3E3D3',ribbon=RIB,tag='',o={}){const grp=new THREE.Group();const W=1.2,H=.86,Dp=1.0;
  if(o.open){const bm=clay(color),T=.05;[[W,H,T,0,H/2,Dp/2-T/2],[W,H,T,0,H/2,-Dp/2+T/2],[T,H,Dp,W/2-T/2,H/2,0],[T,H,Dp,-W/2+T/2,H/2,0],[W,T,Dp,0,T/2,0]].forEach(([a,b,c,x,y,z])=>{const w=mesh(rbox(a,b,c,.02),bm);w.position.set(x,y,z);grp.add(w)});
    const inn=clay('#'+new THREE.Color(color).lerp(new THREE.Color('#8a5a40'),.18).getHexString(),{flat:true,side:THREE.BackSide});const ib=mesh(new THREE.BoxGeometry(W-.1,H-.06,Dp-.1),inn,false);ib.position.y=H/2+.03;grp.add(ib)}
  else{const body=mesh(rbox(W,H,Dp,.05),clay(color));body.position.y=H/2;grp.add(body)}
  const inner=o.open?new THREE.Group():new THREE.Mesh(new THREE.PlaneGeometry(W-.1,Dp-.1),clay('#'+new THREE.Color(color).lerp(new THREE.Color('#8a5a40'),.25).getHexString(),{flat:true}));if(!o.open){inner.rotation.x=-Math.PI/2;inner.position.y=H+.002}grp.add(inner);grp.userData.inner=inner;
  const lidC=new THREE.Color(color).lerp(new THREE.Color('#fff'),.25);const lidG=new THREE.Group();lidG.position.y=H+.09;grp.add(lidG);grp.userData.lid=lidG;
  const lid=mesh(rbox(W+.08,.2,Dp+.08,.05),clay('#'+lidC.getHexString()));lidG.add(lid);
  const rm=clay(ribbon,{roughness:.7});const rb=[];
  const b1=mesh(rbox(.14,H-.04,Dp+.02,.012),rm);b1.position.y=(H-.04)/2;grp.add(b1);const b2=mesh(rbox(W+.02,H-.04,.14,.012),rm);b2.position.y=(H-.04)/2;grp.add(b2);
  const l1=mesh(rbox(.145,.205,Dp+.1,.02),rm);lidG.add(l1);const l2=mesh(rbox(W+.1,.205,.145,.02),rm);lidG.add(l2);
  grp.userData.ribbons=[b1,b2];grp.userData.lidRibbons=[l1,l2];
  const b=bowMesh(ribbon,1.25);b.position.y=.1;lidG.add(b);grp.userData.bow=b;
  if(tag){const t=tagCard(tag);t.position.set(.36,H*.5,Dp/2+.025);t.rotation.z=-.1;grp.add(t);
    const str=ribbonAlong([new THREE.Vector3(.07,H+.05,Dp/2+.06),new THREE.Vector3(.14,H*.85,Dp/2+.05),new THREE.Vector3(.14,H*.62,Dp/2+.03)],false,.008,.008,clay('#C9B39E'));grp.add(str)}
  grp.add(contact(W*.85,Dp*.85,.34));return grp}
function clothGeo(w,h,d,r,seed){const g=new THREE.BoxGeometry(w,h,d,40,4,28);const p=g.attributes.position,v=new THREE.Vector3(),c=new THREE.Vector3();const ix=w/2-r,iy=h/2-r,iz=d/2-r;
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(THREE.MathUtils.clamp(v.x,-ix,ix),THREE.MathUtils.clamp(v.y,-iy,iy),THREE.MathUtils.clamp(v.z,-iz,iz));const n=v.clone().sub(c);if(n.lengthSq()>0)n.normalize().multiplyScalar(r);v.copy(c).add(n);
    const ex=Math.abs(v.x)/(w/2),ez=Math.abs(v.z)/(d/2);const puff=(1-Math.pow(Math.max(ex,ez),4))*h*.45;if(v.y>0)v.y+=puff;else v.y-=puff*.2;
    v.y+=Math.sin(v.x*3.1+seed)*.012+Math.sin(v.z*4.3+seed*2)*.01-(ez>.85?(ez-.85)*.12:0);v.x+=Math.sin(v.z*2.5+seed)*.015;p.setXYZ(i,v.x,v.y,v.z)}
  g.computeVertexNormals();const uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)*.7+.5,(p.getZ(i)+p.getY(i))*.7+.5);return g}
export function swaddle(cols,w=1.4){const g=new THREE.Group();let y=0;cols.forEach((c,i)=>{const h=.07+(i%2)*.012,s=mesh(clothGeo(w*(1-i*.025),h,.9*(1-i*.025),.035,i*1.7),clay(c,{map:fabric('muslin'),roughness:.96}));y+=i?h+.035:h/2+.008;s.position.set((i%2?.035:-.02),y,(i%2)*-.035);s.rotation.y=(i%2?.06:-.03);g.add(s)});
  g.add(contact(w*.62,.55,.3));return g}
export function card(t1,t2='',stand=false){const g=new THREE.Group();const c=mesh(rbox(.9,.025,.62,.012),clay('#FBF1E6'));g.add(c);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.84,.56),new THREE.MeshBasicMaterial({map:textTex([[t1,t2?78:150,RIB,t2?130:180],[t2,64,'#7A5A48',240]],512,360,'#FBF1E6')}));p.rotation.x=-Math.PI/2;p.position.y=.014;g.add(p);
  if(stand){g.rotation.x=1.15;g.position.y=.3}return g}
function heartShape(){const sh=new THREE.Shape();sh.moveTo(0,-.42);sh.bezierCurveTo(-.12,-.3,-.56,-.06,-.56,.2);sh.bezierCurveTo(-.56,.46,-.2,.56,0,.34);sh.bezierCurveTo(.2,.56,.56,.46,.56,.2);sh.bezierCurveTo(.56,-.06,.12,-.3,0,-.42);return sh}
function heart(s=.3,color=ROSE){const g=new THREE.ExtrudeGeometry(heartShape(),{depth:.22,bevelEnabled:true,bevelThickness:.16,bevelSize:.12,bevelSegments:8,curveSegments:28});g.center();const m=mesh(g,new THREE.MeshStandardMaterial({color,roughness:.6,transparent:true}),false);m.scale.setScalar(s);return m}
function badge(){const g=new THREE.Group();const d=mesh(new THREE.CylinderGeometry(.42,.42,.18,48),clay('#7FAE8B',{roughness:.6}));d.rotation.x=Math.PI/2;g.add(d);
  const rim=mesh(new THREE.TorusGeometry(.42,.05,12,48),clay('#6E9E7B',{roughness:.6}));g.add(rim);
  const sh=new THREE.Shape();sh.moveTo(-.2,0);sh.lineTo(-.06,-.14);sh.lineTo(.22,.16);sh.lineTo(.16,.22);sh.lineTo(-.06,0);sh.lineTo(-.14,.08);sh.closePath();
  const ck=mesh(new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:3}),clay('#ffffff',{roughness:.5}));ck.position.set(0,-.02,.09);g.add(ck);return g}
/* head-protector backpack (character variants) */
const PCOL={angel:'#F2C9CF',astro:'#F4F2EE',bee:'#F2CF63',butterfly:'#CDB7E3',owl:'#A9744C',elephant:'#AEBBC8',lion:'#E0A24E',panda:'#F3EFE6'};
let STRIPE=null;
export function protector(kind='angel'){const g=new THREE.Group(),col=PCOL[kind]||PCOL.angel;
  const velvet=(c,o={})=>clay(c,Object.assign({map:fabric('muslin'),roughness:.95},o));
  let bodyM=velvet(col);
  if(kind==='bee'){if(!STRIPE)STRIPE=canvasTex(64,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#6E4A35';[.3,.5,.7].forEach(y=>x.fillRect(0,y*h,w,h*.09))});STRIPE.repeat.set(1,1);bodyM=clay(col,{map:STRIPE,roughness:.95})}
  const body=mesh(new THREE.SphereGeometry(.5,48,32),bodyM);body.scale.set(1,1.12,.56);body.position.y=.56;g.add(body);
  const ring=mesh(new THREE.TorusGeometry(.33,.17,28,64),velvet(col));ring.position.set(0,1.18,-.02);g.add(ring);
  const sc='#'+new THREE.Color(col).lerp(new THREE.Color('#7a4a35'),kind==='panda'?.85:.18).getHexString();
  [-1,1].forEach(k=>{const st=mesh(new THREE.TorusGeometry(.36,.04,10,32,Math.PI*1.1),clay(sc,{roughness:.9}));st.rotation.y=Math.PI/2;st.rotation.z=-.15;st.position.set(k*.3,.62,-.3);st.scale.set(1,1.05,.8);g.add(st)});
  const F=(geo,c,o)=>mesh(geo,clay(c,o||{roughness:.8}));
  if(kind==='angel'){const cr=new THREE.Group();const base=F(new THREE.CylinderGeometry(.13,.13,.07,24,1,true),'#E8B84A',{roughness:.45,metalness:.2,side:THREE.DoubleSide});cr.add(base);
      for(let i=0;i<5;i++){const a=(i/5-.5)*1.6,sp=F(new THREE.ConeGeometry(.03,.09,10),'#E8B84A',{roughness:.45,metalness:.2});sp.position.set(Math.sin(a)*.13,.07,Math.cos(a)*.13);cr.add(sp)}cr.position.set(0,1.69,0);g.add(cr);
    [-1,1].forEach(k=>{const w=F(new THREE.SphereGeometry(.3,32,20),'#F6D6DB');w.scale.set(1,.55,.12);w.position.set(k*.44,.85,.18);w.rotation.z=-k*.55;g.add(w)})}
  if(kind==='astro'){const v=F(new THREE.TorusGeometry(.33,.05,16,64),'#A8BCCB',{roughness:.25,metalness:.6});v.position.set(0,1.18,.15);g.add(v);
    const an=F(new THREE.CylinderGeometry(.02,.02,.16,10),'#3F6FB5');an.position.set(0,1.75,0);g.add(an);const ball=F(new THREE.SphereGeometry(.05,16,12),'#D2453A');ball.position.set(0,1.85,0);g.add(ball);
    const belt=F(new THREE.TorusGeometry(.5,.035,10,64),'#4A7FC0');belt.rotation.x=Math.PI/2;belt.scale.set(1,.56,1);belt.position.y=.5;g.add(belt);
    const bd=F(new THREE.CylinderGeometry(.1,.1,.03,32),'#4A7FC0');bd.rotation.x=Math.PI/2;bd.position.set(0,.5,.29);g.add(bd)}
  if(kind==='bee'){[-1,1].forEach(k=>{const a=F(new THREE.CylinderGeometry(.015,.015,.22,8),'#3A2A20');a.position.set(k*.12,1.75,0);a.rotation.z=-k*.3;g.add(a);const b=F(new THREE.SphereGeometry(.045,14,10),'#F2CF63');b.position.set(k*.155,1.86,0);g.add(b);
      const w=mesh(new THREE.SphereGeometry(.22,24,16),new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.2,transparent:true,opacity:.55}));w.scale.set(1,.65,.08);w.position.set(k*.5,.78,.05);w.rotation.z=k*.4;g.add(w)})}
  if(kind==='butterfly'){[-1,1].forEach(k=>{[[.48,.85,.34],[.42,.42,.24]].forEach(([x,y,r])=>{const w=F(new THREE.SphereGeometry(r,28,18),'#F3C9B5');w.scale.set(1,.8,.1);w.position.set(k*x,y,.2);g.add(w)});
      const an=F(new THREE.TorusGeometry(.06,.014,8,20,Math.PI*1.5),'#A98CC7');an.position.set(k*.16,1.78,0);an.rotation.z=k>0?0:Math.PI/2;g.add(an)})}
  if(kind==='owl'){[-1,1].forEach(k=>{const e=F(new THREE.ConeGeometry(.08,.16,12),'#8C5E3C');e.position.set(k*.3,1.62,0);e.rotation.z=-k*.35;g.add(e);
      const eye=F(new THREE.CylinderGeometry(.11,.11,.03,28),'#F6EBDD');eye.rotation.x=Math.PI/2;eye.position.set(k*.31,1.27,.17);g.add(eye);const pu=F(new THREE.CylinderGeometry(.05,.05,.035,20),'#4A2E1E');pu.rotation.x=Math.PI/2;pu.position.set(k*.31,1.27,.19);g.add(pu)});
    const bk=F(new THREE.ConeGeometry(.05,.1,10),'#E38B3C');bk.rotation.x=Math.PI;bk.position.set(0,.98,.17);g.add(bk);
    const bel=F(new THREE.SphereGeometry(.3,28,18),'#F1E2CC');bel.scale.set(1,1.1,.2);bel.position.set(0,.5,.24);g.add(bel)}
  if(kind==='elephant'){[-1,1].forEach(k=>{const e=F(new THREE.SphereGeometry(.26,28,18),'#AEBBC8');e.scale.set(1,1.2,.15);e.position.set(k*.55,1.2,-.02);g.add(e);const ei=F(new THREE.SphereGeometry(.18,24,16),'#F2C2C8');ei.scale.set(1,1.2,.12);ei.position.set(k*.56,1.2,.02);g.add(ei)});
    const tr=F(new THREE.TorusGeometry(.08,.05,12,24,Math.PI*1.2),'#AEBBC8');tr.position.set(0,.88,.18);tr.rotation.z=Math.PI*.9;g.add(tr)}
  if(kind==='lion'){const mm=clay('#B8742F',{roughness:1});for(let i=0;i<22;i++){const a=i/22*Math.PI*2,b=mesh(new THREE.SphereGeometry(.11,14,10),mm);b.position.set(Math.cos(a)*.52,1.18+Math.sin(a)*.52,-.04);g.add(b)}
    [-1,1].forEach(k=>{const e=F(new THREE.SphereGeometry(.08,16,12),'#E0A24E');e.position.set(k*.35,1.6,.03);g.add(e)});const bel=F(new THREE.SphereGeometry(.3,28,18),'#F4E2C4');bel.scale.set(1,1.1,.2);bel.position.set(0,.48,.24);g.add(bel)}
  if(kind==='panda'){[-1,1].forEach(k=>{const e=F(new THREE.SphereGeometry(.1,16,12),'#2B2522');e.position.set(k*.34,1.55,0);g.add(e);const a=F(new THREE.SphereGeometry(.2,20,14),'#2B2522');a.scale.set(.6,1,.5);a.position.set(k*.44,.66,.05);g.add(a)})}
  g.add(contact(.6,.4,.34));return g}

/* van */
export function van(){const g=new THREE.Group();const cream='#FBF3EA';
  const cargo=mesh(rbox(2.4,1.45,1.34,.2,6),clay(cream,{roughness:.6}));cargo.position.set(-.35,1.12,0);g.add(cargo);
  const prof=new THREE.Shape();prof.moveTo(.82,.45);prof.lineTo(.82,1.5);prof.lineTo(1.2,1.5);prof.quadraticCurveTo(1.45,1.5,1.62,1.2);prof.lineTo(1.86,.86);prof.quadraticCurveTo(1.95,.72,1.95,.6);prof.lineTo(1.95,.45);prof.closePath();
  const cab=mesh(new THREE.ExtrudeGeometry(prof,{depth:1.2,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:5,curveSegments:16}),clay(cream,{roughness:.6}));cab.position.z=-.6;g.add(cab);
  const glass=new THREE.MeshStandardMaterial({color:'#A9C2D0',roughness:.18,metalness:.1});
  const win=new THREE.Shape();win.moveTo(1.22,1.38);win.quadraticCurveTo(1.4,1.38,1.54,1.16);win.lineTo(1.74,.9);win.lineTo(1.24,.9);win.closePath();
  const w1=mesh(new THREE.ExtrudeGeometry(win,{depth:1.38,bevelEnabled:false}),glass,false);w1.position.z=-.69;g.add(w1);
  const sw=new THREE.Shape();sw.moveTo(.9,1.38);sw.lineTo(1.14,1.38);sw.lineTo(1.14,.94);sw.lineTo(.9,.94);sw.closePath();const w2=mesh(new THREE.ExtrudeGeometry(sw,{depth:1.38,bevelEnabled:false}),glass,false);w2.position.z=-.69;g.add(w2);
  const band=mesh(rbox(2.95,.2,1.4,.1),clay('#8A4B2E',{roughness:.6}));band.position.set(.25,.52,0);g.add(band);
  const hl=mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshStandardMaterial({color:'#FFF2C4',emissive:'#FFD98A',emissiveIntensity:1.4}),false);hl.position.set(1.99,.72,.45);g.add(hl);
  const hl2=hl.clone();hl2.position.z=-.45;g.add(hl2);
  const tl=mesh(rbox(.06,.22,.12,.03),new THREE.MeshStandardMaterial({color:'#D64534',emissive:'#B0322A',emissiveIntensity:.6}),false);tl.position.set(-1.57,.95,.5);g.add(tl);
  const mir=mesh(rbox(.08,.16,.1,.03),clay(cream));mir.position.set(1.55,1.02,.72);g.add(mir);
  const wheels=[];[[-1.15],[1.25]].forEach(([x])=>[.6,-.6].forEach(z=>{const wg=new THREE.Group();wg.position.set(x,.34,z);
    const tire=mesh(new THREE.TorusGeometry(.24,.12,16,40),clay('#5B4A42',{roughness:.95}));wg.add(tire);
    const rim=mesh(new THREE.CylinderGeometry(.2,.2,.12,28),clay('#E9E1D8',{roughness:.4}));rim.rotation.x=Math.PI/2;wg.add(rim);
    const dot=mesh(new THREE.CylinderGeometry(.03,.03,.13,10),clay('#CDBFB2'),false);dot.rotation.x=Math.PI/2;dot.position.set(.11,0,0);wg.add(dot);
    const hub=mesh(new THREE.CylinderGeometry(.05,.05,.14,16),clay('#8E7F72'));hub.rotation.x=Math.PI/2;wg.add(hub);g.add(wg);wheels.push(wg)}));
  
  if(LOGO_IMG){[.672,-.672].forEach(z=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.9,.71),new THREE.MeshStandardMaterial({map:logoTex(BRN,null,1024,384,.04),transparent:true,roughness:.6}));p.position.set(-.35,1.18,z);if(z<0)p.rotation.y=Math.PI;g.add(p)})}
  const sign=new THREE.Group();sign.position.set(-.35,2.05,0);
  [-.42,.42].forEach(x=>{const post=mesh(new THREE.CylinderGeometry(.035,.035,.32,12),clay('#B8A595'));post.position.set(x,-.12,0);sign.add(post)});
  const plate=mesh(rbox(1.5,.52,.16,.08),clay(BRN,{roughness:.5}));plate.position.y=.24;sign.add(plate);
  const face=mesh(rbox(1.38,.42,.18,.06),clay('#FFFDF8',{roughness:.5}));face.position.y=.24;sign.add(face);
  if(LOGO_IMG){[.095,-.095].forEach(z=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.42),new THREE.MeshBasicMaterial({map:logoTex(BRN,null,768,248,.06),transparent:true}));p.position.set(0,.24,z);if(z<0)p.rotation.y=Math.PI;sign.add(p)})}
  g.add(sign);g.userData={wheels,sign};return g}
/* city */
function flameGeo(h,w){const s=new THREE.Shape();s.moveTo(-w/2,0);s.bezierCurveTo(-w/2,h*.55,-w*.12,h*.86,w*.18,h);s.bezierCurveTo(w*.36,h*.72,w/2,h*.46,w/2,0);s.closePath();
  return new THREE.ExtrudeGeometry(s,{depth:w*.8,bevelEnabled:true,bevelThickness:w*.18,bevelSize:w*.16,bevelSegments:6,curveSegments:24})}
function winTex(c1,c2){return canvasTex(128,256,(g,w,h)=>{g.fillStyle=c1;g.fillRect(0,0,w,h);g.fillStyle=c2;for(let y=14;y<h;y+=26)for(let x=12;x<w;x+=28)g.fillRect(x,y,14,14)})}
function building(w,h,d,col){const m=new THREE.MeshStandardMaterial({color:'#fff',map:winTex(col,'#FFF4E6'),roughness:.85});m.map.repeat.set(Math.max(1,Math.round(w*1.2)),Math.max(1,Math.round(h*.8)));m.map.wrapS=m.map.wrapT=THREE.RepeatWrapping;return mesh(rbox(w,h,d,.08),m)}
function tree(s=1,col='#B8C7A2'){const g=new THREE.Group();const t=mesh(new THREE.CylinderGeometry(.06*s,.08*s,.5*s,10),clay('#A7836A'));t.position.y=.25*s;g.add(t);
  const c=mesh(new THREE.SphereGeometry(.42*s,24,18),clay(col,{roughness:.95}));c.position.y=.75*s;c.scale.y=1.15;g.add(c);return g}
function cloud(){const g=new THREE.Group();const m=clay('#ffffff',{roughness:1});[[0,0,.6],[.55,.1,.45],[-.55,.05,.42],[.25,.3,.4]].forEach(([x,y,r])=>{const s=mesh(new THREE.SphereGeometry(r,20,14),m,false);s.position.set(x,y,0);s.scale.z=.6;g.add(s)});return g}
function cityTile(L){const g=new THREE.Group();const glass=clay('#E2C3B6',{roughness:.35,metalness:.05});
  [[0,4.6,1.5],[1.7,5.6,1.7],[3.4,4.2,1.4]].forEach(([x,h,w])=>{const f=mesh(flameGeo(h,w),glass);f.position.set(-12.5+x,0,-16);g.add(f)});
  const tv=new THREE.Group();const sh=mesh(new THREE.CylinderGeometry(.1,.2,6.4,16),clay('#E3CFC0'));sh.position.y=3.2;tv.add(sh);const pod=mesh(new THREE.SphereGeometry(.45,24,16),clay('#E3CFC0'));pod.scale.y=.5;pod.position.y=4.6;tv.add(pod);tv.position.set(6,0,-24);g.add(tv);
  const mt=new THREE.Group();const cyl=mesh(new THREE.CylinderGeometry(.95,1.05,3.4,32),clay('#D8B79F'));cyl.position.y=1.7;mt.add(cyl);const but=mesh(rbox(.7,2.6,.9,.08),clay('#CBA68E'));but.position.set(1.05,1.3,0);mt.add(but);
  const cren=mesh(new THREE.CylinderGeometry(1.02,1.02,.18,32),clay('#C9A28A'));cren.position.y=3.45;mt.add(cren);mt.position.set(-4,0,-9);g.add(mt);
  const ha=new THREE.Shape();ha.moveTo(-2.6,0);ha.bezierCurveTo(-1.8,0,-1.4,2.2,0,2.4);ha.bezierCurveTo(1.2,2.6,1.6,1.1,2.3,1.5);ha.bezierCurveTo(2.8,1.8,3.1,.4,3.4,0);ha.closePath();
  const hac=mesh(new THREE.ExtrudeGeometry(ha,{depth:2.4,bevelEnabled:true,bevelThickness:.2,bevelSize:.2,bevelSegments:6,curveSegments:32}),clay('#FFFFFF',{roughness:.45}));hac.position.set(3,0,-12);g.add(hac);
  const mq=new THREE.Group();const mb=mesh(rbox(2,1.2,1.6,.06),clay('#DDBDA6'));mb.position.y=.6;mq.add(mb);const dome=mesh(new THREE.SphereGeometry(.7,28,16,0,Math.PI*2,0,Math.PI/2),clay('#CDA48B'));dome.position.y=1.2;mq.add(dome);
  const mn=mesh(new THREE.CylinderGeometry(.13,.15,3.2,14),clay('#D2B19A'));mn.position.set(1.3,1.6,0);mq.add(mn);const cone=mesh(new THREE.ConeGeometry(.17,.5,14),clay('#BF957C'));cone.position.set(1.3,3.45,0);mq.add(cone);mq.position.set(-9,0,-8);g.add(mq);
  [[-13,2.6,'#E2C8B6'],[ -7,3.4,'#E8D3C4'],[8.5,2.8,'#E2C8B6'],[11,4,'#E9D2C2'],[13.5,2.2,'#DFC2AE']].forEach(([x,h,c])=>{const b=building(1.6,h,1.4,c);b.position.set(x,h/2,-10);g.add(b)});
  [-12,-6,-1,4,9,13].forEach((x,i)=>{const t=tree(1+(i%2)*.15,i%2?'#B8C7A2':'#C7D3B3');t.position.set(x,0,-3.1);g.add(t)});
  [-8,0,8].forEach(x=>{const lp=new THREE.Group();const p=mesh(new THREE.CylinderGeometry(.04,.05,2.2,10),clay('#9E8676'));p.position.y=1.1;lp.add(p);const arm=mesh(rbox(.5,.06,.06,.02),clay('#9E8676'));arm.position.set(.22,2.2,0);lp.add(arm);
    const lamp=mesh(new THREE.SphereGeometry(.1,14,10),new THREE.MeshStandardMaterial({color:'#FFF0C8',emissive:'#FFDFA0',emissiveIntensity:.8}));lamp.position.set(.45,2.12,0);lp.add(lamp);lp.position.set(x,0,-2.4);g.add(lp)});
  g.userData.L=L;return g}
/* ---------- renderer / lighting ---------- */
function makeRenderer(canvas,alpha=false){const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha,preserveDrawingBuffer:!!alpha});
  r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.NeutralToneMapping;r.toneMappingExposure=.92;r.shadowMap.enabled=true;r.shadowMap.type=THREE.VSMShadowMap;return r}
const ENVS=new WeakMap();
function lights(scene,renderer,o={}){let ENV=ENVS.get(renderer);if(!ENV){const pm=new THREE.PMREMGenerator(renderer);ENV=pm.fromScene(new RoomEnvironment(),.04).texture;pm.dispose();ENVS.set(renderer,ENV)}
  scene.environment=ENV;scene.environmentIntensity=o.env??.3;
  scene.add(new THREE.HemisphereLight('#FFF3E8','#D9C2B0',o.hemi??.85));
  const d=new THREE.DirectionalLight('#FFF4EA',o.sun??1.7);d.position.set(...(o.dir||[-3.5,7,5]));d.castShadow=true;d.shadow.mapSize.set(o.map||2048,o.map||2048);d.shadow.radius=o.soft??9;d.shadow.blurSamples=16;d.shadow.bias=-.0004;
  const sc=d.shadow.camera;const S=o.shadowSize||4;sc.left=-S;sc.right=S;sc.top=S;sc.bottom=-S;sc.near=.5;sc.far=30;scene.add(d);scene.add(d.target);const rim=new THREE.DirectionalLight('#FFE9DA',o.rim??.55);rim.position.set(4,4,-6);scene.add(rim);return d}
function ground(scene,color,size=40){const p=mesh(new THREE.PlaneGeometry(size,size),clay(color,{roughness:1,flat:true}),false);p.rotation.x=-Math.PI/2;scene.add(p);return p}
function bgTex(top,bottom){return canvasTex(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bottom);g.fillStyle=gr;g.fillRect(0,0,w,h)})}

/* ---------- stills ---------- */
let SR=null;
function stillRenderer(){if(!SR){const c=document.createElement('canvas');SR=makeRenderer(c,true)}return SR}
const BG={crm:'#F7EDE3',blush:'#F8E6DE',sage:'#E8EEE2',sky:'#F1ECE6',sand:'#F3EADF'};
function shade(hex,k){const c=new THREE.Color(hex);return '#'+c.lerp(new THREE.Color(k>0?'#ffffff':'#7a4a35'),Math.abs(k)).getHexString()}
function stillScene(bg){const s=new THREE.Scene();s.background=bgTex(shade(bg,.5),shade(bg,-.02));return s}
function renderStill(scene,cam,w,h){const r=stillRenderer();r.setPixelRatio(1);r.setSize(w,h,false);r.render(scene,cam);const url=r.domElement.toDataURL('image/webp',.9);
  scene.traverse(o=>{if(o.isMesh&&o.geometry!==pillowGeo.g)o.geometry.dispose()});return url}
/* frame the content: keeps view direction, fits bounding sphere to `fill` of the smaller view dimension */
function fitCam(root,w,h,o={}){const fov=o.fov||28,cam=new THREE.PerspectiveCamera(fov,w/h,.1,200);root.updateMatrixWorld(true);
  const box=new THREE.Box3();root.traverse(x=>{if(x.isMesh&&!x.userData.nofit){x.geometry.computeBoundingBox();const bb=x.geometry.boundingBox.clone().applyMatrix4(x.matrixWorld);box.union(bb)}});
  const c=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());const dir=new THREE.Vector3(...(o.dir||[0,.62,1])).normalize();
  const vf=THREE.MathUtils.degToRad(fov)/2,hf=Math.atan(Math.tan(vf)*w/h);
  // project box extents onto camera plane approx
  const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),dir).normalize(),up=new THREE.Vector3().crossVectors(dir,right).normalize();
  let mx=0,my=0;for(const x of[box.min.x,box.max.x])for(const y of[box.min.y,box.max.y])for(const z of[box.min.z,box.max.z]){const v=new THREE.Vector3(x,y,z).sub(c);mx=Math.max(mx,Math.abs(v.dot(right)));my=Math.max(my,Math.abs(v.dot(up)))}
  const fill=o.fill||.74,dist=Math.max(mx/Math.tan(hf)/fill,my/Math.tan(vf)/fill)+Math.max(sz.x,sz.z)*.35;
  const tgt=c.clone().add(up.clone().multiplyScalar(o.lift?my*o.lift:0));cam.position.copy(tgt).add(dir.multiplyScalar(dist));cam.lookAt(tgt);return cam}
const PK={muslin:'muslin',bamboo:'bamboo',organic:'dots',travel:'stars'};
function stage(s,o={}){lights(s,stillRenderer(),{shadowSize:o.ss||3});return s}
function shadowFloor(s,op=.14){const gr=mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:op}),false);gr.rotation.x=-Math.PI/2;gr.userData.nofit=true;s.add(gr)}
export function stillProduct(p,ci,w=640,h=640){const bg=BG[p.bg]||BG.crm,col=(p.colors&&p.colors[ci])||'#F2E2CC';const s=stage(stillScene(bg));const fl=ground(s,shade(bg,-.02));fl.userData.nofit=true;const root=new THREE.Group();s.add(root);
  if(p.art==='cover'){const sw=swaddle([shade(col,-.04),shade(col,.3),col],1.6);sw.rotation.y=-.45;root.add(sw)}
  else if(p.art==='giftset'){const b=giftBox('#F6EEE3');b.position.set(.5,0,-.3);b.scale.setScalar(.8);root.add(b);const pl=pillow(col,'muslin',{tag:false});pl.position.set(-.55,0,.35);pl.scale.setScalar(.75);root.add(pl)}
  else{const pl=pillow(col,PK[p.art]||'muslin',{strap:p.art==='travel'});pl.rotation.y=-.35;root.add(pl)}
  return renderStill(s,fitCam(root,w,h,{dir:[0,.6,1],fill:.95}),w,h)}
const EXTRA={prot:(r,k)=>{const p=protector(k);p.scale.setScalar(.82);p.position.set(-1.0,0,.35);p.rotation.y=.25;r.add(p)},pillow:(r)=>{const p=pillow('#F4E9DA','muslin',{tag:false});p.scale.setScalar(.66);p.position.set(-.95,0,.5);r.add(p)},
  swaddle:(r)=>{const sw=swaddle(['#E6EBDD','#F6EEE3'],1.15);sw.position.set(-1.05,0,.45);sw.rotation.y=.35;r.add(sw)},
  both:(r)=>{const sw=swaddle(['#F1DDD2','#F6EEE3'],1.25);sw.position.set(-1.05,0,.45);sw.rotation.y=.25;r.add(sw);const p=pillow('#F4E9DA','dots',{tag:false});p.scale.setScalar(.52);p.position.set(-1.05,.2,.45);r.add(p)},
  cake:(r)=>{const ck=new THREE.Group();const sp=mesh(new THREE.CylinderGeometry(.46,.48,.36,48),clay('#F3D2C1'));sp.position.y=.18;ck.add(sp);const line=mesh(new THREE.TorusGeometry(.475,.018,8,48),clay('#FFF6EE'));line.rotation.x=Math.PI/2;line.position.y=.17;ck.add(line);
    const ic=mesh(new THREE.CylinderGeometry(.49,.49,.1,48),clay('#FFFDF9'));ic.position.y=.4;ck.add(ic);const RN=[.3,.9,.1,.6,.8,.2,.5,.95,.4,.7,.15,.65,.35,.85,.05,.55,.75,.25];for(let i=0;i<18;i++){const a=i/18*Math.PI*2+RN[i]*.25,L=.02+RN[(i+5)%18]*.11,dr=mesh(new THREE.CapsuleGeometry(.03+RN[(i+3)%18]*.02,L,4,8),clay('#FFFDF9'));dr.position.set(Math.cos(a)*.478,.38-L/2-.02,Math.sin(a)*.478);ck.add(dr)}
    const spr=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.012,.03,2,6),clay('#E9A3B3'),26),o=new THREE.Object3D();for(let i=0;i<26;i++){const a=i*2.39996+((i*7)%5)*.3,rr=.08+Math.sqrt(((i*53)%97)/97)*.33;o.position.set(Math.cos(a)*rr,.455,Math.sin(a)*rr);o.rotation.set(Math.PI/2,0,(i*1.7)%3.14);o.updateMatrix();spr.setMatrixAt(i,o.matrix);spr.setColorAt(i,new THREE.Color(['#E9A3B3','#A9C7E0','#F2D27A','#B5D3A7'][i%4]))}ck.add(spr);
    const cd=mesh(new THREE.CylinderGeometry(.028,.028,.28,12),clay('#C9A7E0'));cd.position.y=.59;ck.add(cd);
    const fl=mesh(new THREE.SphereGeometry(.05,16,12),new THREE.MeshBasicMaterial({color:'#FFD98A'}),false);fl.scale.set(.8,1.7,.8);fl.position.y=.8;ck.add(fl);
    const glow=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map:SHTEX||contact(1,1).material.map,color:'#FFD27A',transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));glow.position.y=.8;glow.userData.nofit=true;ck.add(glow);
    ck.add(contact(.62,.62,.36));ck.position.set(-.95,0,.45);r.add(ck)}};
export function stillBox(b,w=720,h=540){const bg=BG[b.bg]||BG.blush;const s=stage(stillScene(bg),{ss:3.5});const fl=ground(s,shade(bg,-.02));fl.userData.nofit=true;const root=new THREE.Group();s.add(root);
  const gb=giftBox(b.box||'#F3E3D3',RIB,b.tagText||'');gb.position.set(.45,0,-.2);gb.rotation.y=-.38;root.add(gb);
  (EXTRA[b.ex]||(()=>{}))(root,b.exk);
  return renderStill(s,fitCam(root,w,h,{dir:[.1,.55,1],fill:.92}),w,h)}
function discLayer(c,i,kind){const g=new THREE.Group();const pts=[[0,0],[.85,0],[.96,.03],[1,.08],[.96,.13],[.85,.15],[0,.15+(i===0?.04:0)]].map(([x,y])=>new THREE.Vector2(x,y));
  const m=mesh(new THREE.LatheGeometry(pts,96),clay(c,{map:fabric(kind),roughness:.95}));g.add(m);return g}
export function stillTile(kind,w=630,h=390,bgc){const s=new THREE.Scene();if(bgc)s.background=bgTex(bgc[0],bgc[1]);stage(s);shadowFloor(s);const root=new THREE.Group();s.add(root);
  if(kind==='pillows'){const a=pillow('#F4E9DA','muslin',{tag:false});a.position.set(-.62,0,-.1);root.add(a);const b=pillow('#DCE6D2','bamboo',{tag:false});b.position.set(.85,0,.4);b.scale.setScalar(.78);root.add(b)}
  else if(kind==='boxes'){const a=giftBox('#F6DCCD');a.position.set(-.6,0,0);a.rotation.y=.3;root.add(a);const b=giftBox('#F3E9DA',RIB);b.position.set(.75,0,.35);b.scale.setScalar(.7);b.rotation.y=-.35;root.add(b)}
  else if(kind==='covers'){const sw=swaddle(['#F4E9DA','#F6EEE3','#F1DDD2','#E6EBDD'],1.6);sw.rotation.y=-.4;root.add(sw)}
  else if(kind==='layers'){const L=[['#F4E9DA','muslin'],['#E6EBDD','bamboo'],['#F1DDD2','dots'],['#F6EEE3','muslin']];L.forEach(([c,k],i)=>{const d=discLayer(c,i,k);d.position.y=.22+(3-i)*.55;d.rotation.z=.02*(i%2?1:-1);root.add(d);
      const n=new THREE.Mesh(new THREE.CircleGeometry(.13,32),new THREE.MeshBasicMaterial({map:canvasTex(128,128,(g)=>{g.fillStyle=BRN;g.beginPath();g.arc(64,64,62,0,7);g.fill();g.fillStyle='#fff';g.font='800 72px Nunito, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),64,70)}),transparent:true}));
      n.position.set(1.45,.22+(3-i)*.55+.08,0);root.add(n);const ln=mesh(new THREE.CylinderGeometry(.006,.006,.36,6),clay(BRN),false);ln.rotation.z=Math.PI/2;ln.position.set(1.15,.22+(3-i)*.55+.08,0);root.add(ln)});root.rotation.y=-.1}
  return renderStill(s,fitCam(root,w,h,{dir:kind==='layers'?[0,.55,1]:[0,.7,1],fill:kind==='layers'?.84:.86}),w,h)}
export function stillHero(kind,o,w=1020,h=840){const wall={gift:'#F4D9CE',sky:'#E3E3DC',home:'#F3DFD0'}[kind]||'#F3DFD0';const s=new THREE.Scene();
  lights(s,stillRenderer(),{shadowSize:4.5,dir:[-3,7,6]});
  const arch=new THREE.Shape();arch.moveTo(-2,0);arch.lineTo(-2,2.3);arch.absarc(0,2.3,2,Math.PI,0,true);arch.lineTo(2,0);arch.closePath();
  const am=mesh(new THREE.ExtrudeGeometry(arch,{depth:.2,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:4,curveSegments:48}),clay(wall,{roughness:1,flat:true}),false);am.position.set(.1,0,-1.5);am.castShadow=false;s.add(am);
  const pl=mesh(rbox(4.4,.22,2.3,.08),clay(kind==='sky'?'#FBF3EA':shade(wall,.45),{roughness:.95,flat:true}),false);pl.castShadow=false;pl.position.set(0,.11,0);s.add(pl);
  const top=new THREE.Group();top.position.y=.22;top.scale.setScalar(1.15);s.add(top);
  if(kind==='gift'){const b=giftBox('#F6EEE3',RIB,o.tag);b.position.set(.35,0,-.25);b.rotation.y=-.32;b.scale.setScalar(1.15);top.add(b);const sw=swaddle(['#E6EBDD','#F1DDD2'],1.25);sw.position.set(-1.3,0,.35);sw.rotation.y=.35;top.add(sw);
    const c=card(o.cardA,o.cardB);c.scale.setScalar(.95);c.rotation.set(1.0,-.4,0,'YXZ');c.position.set(1.3,.3,.55);top.add(c)}
  else if(kind==='sky'){const b=pillow('#F2E2CC','muslin',{tag:false});b.position.set(.95,0,-.45);b.scale.setScalar(.8);b.rotation.y=.4;top.add(b);
    const a=pillow('#DCE6D2','bamboo',{labelAngle:.75});a.position.set(-.65,0,.05);a.rotation.y=-.2;top.add(a)}
  else{const b=giftBox('#F3E3D3',RIB,o.tag);b.position.set(1.0,0,-.5);b.rotation.y=-.4;top.add(b);const sw=swaddle(['#E6EBDD','#F1DDD2','#F6EEE3'],1.15);sw.position.set(-1.35,0,-.3);sw.rotation.y=.3;top.add(sw);
    const p=pillow('#F4E9DA','muslin',{labelAngle:.7});p.position.set(-.15,0,.08);p.rotation.y=-.3;p.scale.setScalar(.92);top.add(p)}
  const cam=new THREE.PerspectiveCamera(28,w/h,.1,100);cam.position.set(0,2.75,10.4);cam.lookAt(0,2.0,0);
  return renderStill(s,cam,w,h)}
export function stillMini(kind,w=240,h=220){const s=new THREE.Scene();stage(s,{ss:2});shadowFloor(s,.12);const root=new THREE.Group();s.add(root);
  if(kind==='pillow')root.add(protector('angel'));else if(kind==='cover'){const sw=swaddle(['#E6EBDD','#F1DDD2'],1.4);sw.rotation.y=-.4;root.add(sw)}else if(kind==='card'){const c=card('♥');c.rotation.y=-.25;root.add(c);root.add(contact(.55,.4,.3))}else{const b=giftBox('#F3E3D3');b.rotation.y=-.4;root.add(b)}
  return renderStill(s,fitCam(root,w,h,{dir:[0,kind==='card'?1.1:.6,1],fill:.8}),w,h)}

/* ---------- live scenes ---------- */
function liveFloor(scene){const gr=mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.16}),false);gr.rotation.x=-Math.PI/2;scene.add(gr)}
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
export function mount(canvas,kind,o={}){const r=makeRenderer(canvas,false);r.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
  const scene=new THREE.Scene();let cam,update=()=>{};
  const W=()=>canvas.clientWidth||640,H=()=>canvas.clientHeight||240;
  if(kind==='ship'){scene.background=bgTex('#F6D3BE','#FFF4EA');scene.fog=new THREE.Fog('#FBE6D8',14,34);
    const d=lights(scene,r,{shadowSize:7,dir:[4,9,6],sun:2.3});
    ground(scene,'#F6E9DE',120);const sea=mesh(new THREE.PlaneGeometry(200,14),clay('#CFDDE0',{roughness:.35}),false);sea.rotation.x=-Math.PI/2;sea.position.set(0,.01,-19);scene.add(sea);
    const road=mesh(new THREE.PlaneGeometry(200,3.2),clay('#D6C6B9',{roughness:.95,flat:true}),false);road.rotation.x=-Math.PI/2;road.position.set(0,.02,0);scene.add(road);
    const walk=mesh(rbox(200,.12,1.4,.04),clay('#E7D6C7'));walk.position.set(0,.06,-2.4);scene.add(walk);
    const dash=new THREE.InstancedMesh(rbox(.9,.02,.12,.01),clay('#FFF8F1'),40);const dm=new THREE.Object3D();scene.add(dash);
    const L=30,tiles=[cityTile(L),cityTile(L)];tiles[1].position.x=L;tiles.forEach(t=>scene.add(t));
    const clouds=[];for(let i=0;i<5;i++){const c=cloud();c.position.set(-16+i*8,4.6+(i%2)*.8,-18-(i%3)*2);c.scale.setScalar(1+(i%2)*.4);scene.add(c);clouds.push(c)}
    const sun=mesh(new THREE.SphereGeometry(1.4,32,20),new THREE.MeshBasicMaterial({color:'#FFF1DE',fog:false}),false);sun.position.set(9,5.6,-30);scene.add(sun);
    const v=van();v.rotation.y=0;v.position.set(-.9,0,.5);v.scale.setScalar(.95);scene.add(v);
    const puffs=[0,1,2].map(i=>{const p=mesh(new THREE.SphereGeometry(.16,14,10),new THREE.MeshStandardMaterial({color:'#F4ECE4',transparent:true,roughness:1}),false);scene.add(p);return p});
    cam=new THREE.PerspectiveCamera(30,1,.1,80);cam.position.set(.6,1.9,10.5);cam.lookAt(.2,1.75,-3);d.target.position.set(0,0,-2);
    update=(t,dt)=>{const sp=3.2;tiles.forEach(tl=>{tl.position.x-=sp*.45*dt;if(tl.position.x<-L)tl.position.x+=2*L});
      for(let i=0;i<40;i++){let x=((i*2.2-t*sp*1)%88+88)%88-44;dm.position.set(x,.03,.05);dm.updateMatrix();dash.setMatrixAt(i,dm.matrix)}dash.instanceMatrix.needsUpdate=true;
      clouds.forEach(c=>{c.position.x-=.25*dt;if(c.position.x<-22)c.position.x+=40});
      v.position.y=Math.abs(Math.sin(t*9))*.025;v.rotation.z=Math.sin(t*9)*.004;v.userData.wheels.forEach(w=>w.rotation.z=-t*sp/ .36);v.userData.sign.rotation.z=Math.sin(t*3)*.015;
      puffs.forEach((p,i)=>{const k=((t*1.1+i/3)%1);p.position.set(-.9-1.6-k*1.4,.35+k*.45,.6);p.scale.setScalar(.5+k*1.6);p.material.opacity=.75*(1-k)})}}
  else if(kind==='new'){scene.background=bgTex('#FDF3EC','#F3DFD0');lights(scene,r,{shadowSize:3});liveFloor(scene);
    const paperTex=canvasTex(512,680,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h)});const pc=paperTex.userData.canvas,pg=pc.getContext('2d');
    const ps=new THREE.Shape();const PW=.8,PH=1.06;ps.moveTo(-PW,PH);ps.lineTo(PW,PH);ps.lineTo(PW,-PH+.06);for(let i=0;i<=10;i++){ps.lineTo(PW-(i+.5)*PW*2/11,-PH+(i%2?.06:0));}ps.lineTo(-PW,-PH+.06);ps.closePath();
    const pgeo=new THREE.ExtrudeGeometry(ps,{depth:.02,bevelEnabled:false});const puv=pgeo.attributes.uv,ppos=pgeo.attributes.position;for(let i=0;i<ppos.count;i++)puv.setXY(i,(ppos.getX(i)+PW)/(2*PW),(ppos.getY(i)+PH)/(2*PH));
    const paper=mesh(pgeo,[new THREE.MeshStandardMaterial({map:paperTex,roughness:.85}),new THREE.MeshStandardMaterial({color:'#F4ECE4',roughness:.85})]);
    paper.castShadow=false;const pgp=new THREE.Group();pgp.add(paper);pgp.position.set(-.45,1.1,0);pgp.rotation.set(-.1,.25,.02);scene.add(pgp);
    
    {const cs=contact(1.1,.35,.3);cs.position.set(-.45,.004,.1);scene.add(cs)}
    const bd=badge();bd.traverse(x=>{if(x.isMesh)x.castShadow=false});bd.position.set(.62,.5,.5);bd.rotation.set(-.1,-.35,0);scene.add(bd);const bdS=contact(.5,.3,.3);bdS.position.set(.66,.004,.55);scene.add(bdS);
    const bub=new THREE.Group();const bb=mesh(rbox(1.5,.56,.16,.26),clay('#FFF8F0',{roughness:.6}),false);bub.add(bb);const ts=new THREE.Shape();ts.moveTo(-.5,-.2);ts.lineTo(-.22,-.2);ts.quadraticCurveTo(-.4,-.3,-.62,-.42);ts.quadraticCurveTo(-.56,-.3,-.5,-.2);const tail=mesh(new THREE.ExtrudeGeometry(ts,{depth:.12,bevelEnabled:true,bevelThickness:.02,bevelSize:.015,bevelSegments:3}),clay('#FFF8F0',{roughness:.6}),false);tail.position.z=-.06;bub.add(tail);
    const bt=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.5),new THREE.MeshBasicMaterial({map:canvasTex(560,200,(g)=>{g.fillStyle=BRN;g.font='800 96px Nunito, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('#'+(o.no||''),300,106);g.fillStyle='#7FAE8B';g.beginPath();g.arc(70,100,36,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(52,100);g.lineTo(66,114);g.lineTo(90,86);g.stroke()}),transparent:true}));bt.position.z=.085;bub.add(bt);bub.traverse(x=>{if(x.isMesh)x.castShadow=false});bub.position.set(1.4,1.85,-.1);scene.add(bub);
    cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.set(.45,1.55,5.4);cam.lookAt(.45,1.15,0);
    const LN=[['Bulud',.55],['× 1',.25],['',0],['39 ₼',.3]];
    update=(t)=>{const c=t%6;const w=512;pg.fillStyle='#fff';pg.fillRect(0,0,w,680);pg.fillStyle='#F7EDE3';pg.fillRect(0,0,w,120);
      if(LOGO_IMG)pg.drawImage(logoTex(BRN,'#F7EDE3',300,110,.06).userData.canvas,24,5);
      const k0=ease((c-.2)/.45);if(k0>0){pg.globalAlpha=k0;pg.fillStyle='#F4E9DA';pg.beginPath();pg.arc(110,230,54,0,7);pg.fill();pg.fillStyle='#E8D6C2';pg.beginPath();pg.arc(110,232,22,0,7);pg.fill();pg.globalAlpha=1}
      [[0,.62,200],[1,.4,250],[2,.75,360],[3,.5,410]].forEach(([i,l,y])=>{const k=ease((c-.5-i*.3)/.45);if(k<=0)return;pg.fillStyle=i===2?'#F1E4D8':'#E6D3C2';pg.beginPath();pg.roundRect(i<2?190:50,y,((i<2?280:412))*l*k,22,11);pg.fill()});
      const kt=ease((c-1.7)/.4);if(kt>0){pg.globalAlpha=kt;pg.fillStyle='#EADBCD';pg.fillRect(50,480,412,4);pg.fillStyle=BRN;pg.font='800 46px Nunito, sans-serif';pg.textAlign='left';pg.fillText('39 ₼',50,550);pg.globalAlpha=1}
      paperTex.needsUpdate=true;
      const kb=ease((c-2.0)/.45);bd.scale.setScalar(Math.max(.001,kb*(1+.15*Math.sin(Math.min(1,kb)*Math.PI))));bdS.scale.setScalar(Math.max(.001,kb));
      const kq=ease((c-2.4)/.4);bub.scale.setScalar(Math.max(.001,kq));bub.position.y=1.85+Math.sin(t*2)*.04;
      pgp.rotation.y=.25+Math.sin(t*.7)*.03}}
  else if(kind==='ok'){scene.background=bgTex('#FDF3EC','#F3DFD0');lights(scene,r,{shadowSize:3.2});liveFloor(scene);
    const table=mesh(rbox(4.6,.16,2.2,.07),clay('#F6E7DA',{flat:true}));table.position.y=.08;scene.add(table);
    const b=giftBox('#F3E3D3',RIB,'',{open:true});b.position.set(0,.16,0);b.rotation.y=-.35;scene.add(b);const lid=b.userData.lid,bow=b.userData.bow,rib=b.userData.ribbons,lrib=b.userData.lidRibbons;const lidY=lid.position.y;
    rib.forEach(x=>{x.geometry.translate(0,(.86-.04)/2,0);x.position.y=0});
    const pl=protector(o.kind||'bee');pl.children.forEach(ch=>{if(ch.userData.nofit)ch.visible=false});pl.scale.setScalar(.42);scene.add(pl);
        const sw=swaddle(['#E6EBDD','#F1DDD2'],.9);sw.position.set(1.75,.16,.35);sw.rotation.y=-.4;scene.add(sw);
    const h=heart(.32);scene.add(h);
    cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.set(0,2.3,6.0);cam.lookAt(0,1.05,0);
    update=(t)=>{const c=t%7;
      const kp=ease(c/1.1);const land=.16+.06;pl.position.set(0,land+(1-kp)*1.6,0);const sq=c>1.0&&c<1.35?1-.12*Math.sin((c-1)/.35*Math.PI):1;pl.scale.set(.42,.42*sq,.42);pl.rotation.y=c*.5;pl.visible=c<2.0;
      const kl=ease((c-1.4)/.6);lid.position.y=lidY+(1-kl)*1.4;lid.visible=kl>0;lid.rotation.y=(1-kl)*.4;
      const kr=ease((c-2.1)/.45);rib.forEach(x=>{x.scale.y=Math.max(.001,kr);x.visible=kr>0});lrib.forEach(x=>{const k2=ease((c-2.45)/.3);x.scale.set(1,Math.max(.001,k2),1);x.visible=k2>0});
      const kbw=ease((c-2.8)/.4);bow.scale.setScalar(Math.max(.001,kbw*1.25*(1+.2*Math.sin(kbw*Math.PI))));
      const kh=(c-3.3)/1.6;h.visible=kh>0&&kh<1;h.position.set(.85,1.55+kh*.9,.6);h.scale.setScalar(.32*Math.min(1,kh*5));h.material.opacity=Math.min(1,(1-kh)*2.5);h.rotation.y=Math.sin(t*2)*.5;
      const out=ease((c-6.5)/.4);b.scale.setScalar(1-out*.95+.0001);b.rotation.y=-.35+Math.sin(t*.5)*.05}}
  else if(kind==='done'){scene.background=bgTex('#FDF3EC','#F1E2D2');lights(scene,r,{shadowSize:4.2});liveFloor(scene);
    const lawn=mesh(new THREE.CircleGeometry(3.4,64),clay('#DDE6CF',{flat:true}),false);lawn.rotation.x=-Math.PI/2;lawn.position.set(-.2,.006,0);lawn.scale.y=.7;scene.add(lawn);
    const path=mesh(rbox(.8,.03,1.8,.015),clay('#EEDDCB',{flat:true}));path.position.set(.42,.02,1.6);scene.add(path);
    const house=new THREE.Group();const wall=mesh(rbox(2.5,2.0,1.8,.08),clay('#FCF4EA'));wall.position.y=1.0;house.add(wall);
    const roofS=new THREE.Shape();roofS.moveTo(-1.62,0);roofS.lineTo(0,1.05);roofS.lineTo(1.62,0);roofS.lineTo(1.4,0);roofS.lineTo(0,.85);roofS.lineTo(-1.4,0);roofS.closePath();
    const roof=mesh(new THREE.ExtrudeGeometry(roofS,{depth:2.1,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:5}),clay('#D28E70',{roughness:.8}));roof.position.set(0,1.98,-1.05);house.add(roof);
    const gable=new THREE.Shape();gable.moveTo(-1.38,0);gable.lineTo(0,.84);gable.lineTo(1.38,0);gable.closePath();const gb2=mesh(new THREE.ExtrudeGeometry(gable,{depth:1.7,bevelEnabled:false}),clay('#FCF4EA'));gb2.position.set(0,1.98,-.85);house.add(gb2);
    const chim=mesh(rbox(.3,.6,.3,.05),clay('#D9A089'));chim.position.set(-.8,2.6,-.3);house.add(chim);
    const doorF=mesh(rbox(.66,1.16,.06,.03),clay('#5B3020'),false);doorF.position.set(.42,.6,.9);house.add(doorF);
    const hinge=new THREE.Group();hinge.position.set(.1,.6,.94);const door=mesh(rbox(.64,1.14,.07,.03),clay('#B0684A',{roughness:.6}));door.position.x=.32;hinge.add(door);const knob=mesh(new THREE.SphereGeometry(.035,12,10),clay('#F2C46D',{roughness:.3,metalness:.3}));knob.position.set(.54,0,.05);hinge.add(knob);house.add(hinge);
    const step=mesh(rbox(.9,.08,.3,.03),clay('#EAD8C6'));step.position.set(.42,.04,1.02);house.add(step);
    const warch=new THREE.Shape();warch.moveTo(-.25,0);warch.lineTo(-.25,.35);warch.absarc(0,.35,.25,Math.PI,0,true);warch.lineTo(.25,0);warch.closePath();
    const wnd=mesh(new THREE.ExtrudeGeometry(warch,{depth:.06,bevelEnabled:true,bevelThickness:.02,bevelSize:.03,bevelSegments:3}),new THREE.MeshStandardMaterial({color:'#BFD3DE',roughness:.25}),false);wnd.position.set(-.62,.9,.88);house.add(wnd);
    const sill=mesh(rbox(.62,.06,.12,.02),clay('#EAD8C6'));sill.position.set(-.62,.86,.95);house.add(sill);
    house.rotation.y=-.22;house.add(contact(1.7,1.3,.3));scene.add(house);
    const gb=giftBox('#F6EEE3',RIB);gb.scale.setScalar(.36);gb.position.set(.72,0,1.45);gb.rotation.y=-.5;scene.add(gb);
    const tr=tree(1.55,'#A9C194');tr.position.set(-2.35,0,.1);tr.add(contact(.5,.5,.3));scene.add(tr);const tr2=tree(1.05,'#B9CDA5');tr2.position.set(2.35,0,-.3);scene.add(tr2);
    const bd=badge();bd.traverse(x=>{if(x.isMesh)x.castShadow=false});bd.position.set(2.05,2.35,.9);bd.scale.setScalar(.55);scene.add(bd);
    const hearts=[0,1,2].map(i=>{const h=heart(.15);scene.add(h);return h});
    cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.set(.4,2.0,8.4);cam.lookAt(0,1.5,0);
    update=(t)=>{const c=t%5;const k=c<.8?0:c<1.6?ease((c-.8)/.8):c<3.8?1:1-ease((c-3.8)/.8);hinge.rotation.y=-k*1.3;
      hearts.forEach((h,i)=>{const kh=((t*.42+i/3)%1);h.position.set(1.35+Math.sin(kh*6+i)*.18,.5+kh*1.7,2.25);h.material.opacity=Math.sin(kh*Math.PI);h.rotation.y=Math.sin(t*2+i)*.6});bd.rotation.y=Math.sin(t)*.3;bd.position.y=2.35+Math.sin(t*1.6)*.05}}
  let raf=0,last=0,t0=performance.now(),paused=false,acc=0,vis=true;
  function size(){const w=W(),h=H();r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  size();const ro=new ResizeObserver(size);ro.observe(canvas);
  function frame(now){raf=requestAnimationFrame(frame);if(!canvas.isConnected){api.dispose();return}const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!vis)return;if(!paused){acc+=dt;update(acc,dt)}r.render(scene,cam)}
  update(o.t0||1.5,0.016);acc=o.t0||1.5;
  const api={setVisible(v){vis=v},play(){paused=false},pause(){paused=true},get paused(){return paused},dispose(){cancelAnimationFrame(raf);ro.disconnect();r.dispose();scene.traverse(x=>{if(x.isMesh)x.geometry.dispose()})}};
  if(o.paused){paused=true}raf=requestAnimationFrame(frame);return api}

export async function init(logoSvg){try{await Promise.race([Promise.all(['600 60px Caveat','800 40px Nunito'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  if(logoSvg){await new Promise(res=>{const svg=logoSvg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="620" height="228" ').replace(/currentColor/g,'#000');const im=new Image();im.onload=()=>{LOGO_IMG=im;res()};im.onerror=()=>res();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
  return true}
export function supported(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}}
