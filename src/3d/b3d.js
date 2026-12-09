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
    if(kind==='bamboo'){g.strokeStyle='rgba(60,80,40,.09)';g.lineWidth=3;for(let i=-h;i<w;i+=14){g.beginPath();g.moveTo(i,h);g.lineTo(i+h*.5,0);g.stroke()}}
    if(kind==='dots'){g.fillStyle='rgba(120,60,40,.13)';for(let y=8;y<h;y+=24)for(let x=(y/24%2)*12+8;x<w;x+=24){g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}}
    if(kind==='stars'){g.fillStyle='rgba(70,90,120,.16)';for(let y=14;y<h;y+=40)for(let x=(y/40%2)*20+14;x<w;x+=40){star(g,x,y,5)}}},3);return TEX[kind]}
function star(g,x,y,r){g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,rr=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}g.closePath();g.fill()}
let LOGO_IMG=null;
function logoTex(color=BRN,bg=null,w=512,h=192,pad=.12){return canvasTex(w,h,(g)=>{if(bg){g.fillStyle=bg;g.fillRect(0,0,w,h)}if(LOGO_IMG){const iw=w*(1-pad*2),ih=iw*228/620;const x=w*pad,y=(h-ih)/2;
  const c2=document.createElement('canvas');c2.width=iw;c2.height=ih;const g2=c2.getContext('2d');g2.drawImage(LOGO_IMG,0,0,iw,ih);g2.globalCompositeOperation='source-in';g2.fillStyle=color;g2.fillRect(0,0,iw,ih);g.drawImage(c2,x,y)}})}
function textTex(lines,w=512,h=360,bg='#FFFCF7'){return canvasTex(w,h,g=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle='#EAD8C6';g.lineWidth=4;g.strokeRect(14,14,w-28,h-28);
  lines.forEach(([t,size,color,y,font])=>{g.fillStyle=color;g.font=`600 ${size}px ${font||"Caveat, cursive"}`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,y)})})}

/* ---------- models ---------- */
function pillowGeo(){if(pillowGeo.g)return pillowGeo.g;
  const ctrl=[[0,.0],[.6,0],[.93,.02],[1.0,.1],[.99,.2],[.93,.28],[.78,.33],[.6,.33],[.42,.28],[.26,.21],[.1,.17],[0,.165]].map(([x,y])=>new THREE.Vector2(x,y));
  const curve=new THREE.SplineCurve(ctrl);const pts=curve.getPoints(60);pts[0].x=0;pts[pts.length-1].x=0;
  const g=new THREE.LatheGeometry(pts,96);g.computeVertexNormals();
  const uv=g.attributes.uv,pos=g.attributes.position;for(let i=0;i<pos.count;i++){uv.setXY(i,pos.getX(i)*.5+.5,pos.getZ(i)*.5+.5)}
  return pillowGeo.g=g}
export function pillow(color,kind='muslin',o={}){const grp=new THREE.Group();
  const m=clay(color,{map:fabric(kind),roughness:.9});const body=mesh(pillowGeo(),m);grp.add(body);
  const dark=new THREE.Color(color).multiplyScalar(.82);
  const pip=mesh(new THREE.TorusGeometry(.955,.028,12,96),clay('#'+dark.getHexString(),{roughness:.85}));pip.rotation.x=Math.PI/2;pip.position.y=.235;grp.add(pip);
  const st=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.008,.035,3,6),clay('#'+dark.clone().multiplyScalar(.9).getHexString()),44);
  const d=new THREE.Object3D();for(let i=0;i<44;i++){const a=i/44*Math.PI*2;d.position.set(Math.cos(a)*.7,.335,Math.sin(a)*.7);d.rotation.set(Math.PI/2,0,-a);d.updateMatrix();st.setMatrixAt(i,d.matrix)}grp.add(st);
  if(o.tag!==false){const t=mesh(rbox(.4,.15,.025,.02),clay('#FFFBF4',{flat:true}));t.position.set(.42,.13,.88);t.rotation.y=-.3;t.rotation.z=-.06;grp.add(t);
    if(LOGO_IMG){const p=new THREE.Mesh(new THREE.PlaneGeometry(.36,.135),new THREE.MeshBasicMaterial({map:logoTex(BRN,null,384,144,.1),transparent:true}));p.position.set(0,0,.014);t.add(p)}}
  if(o.strap){const s=mesh(new THREE.TorusGeometry(.32,.045,14,48,Math.PI),clay(BRN));s.position.set(0,.22,0);grp.add(s)}
  return grp}
function bowMesh(color,s=1){const g=new THREE.Group();const m=clay(color,{roughness:.6});
  [-1,1].forEach(k=>{const l=mesh(new THREE.TorusGeometry(.17,.055,14,32),m);l.scale.set(1,.62,.8);l.position.set(k*.17,.08,0);l.rotation.z=k*-.45;g.add(l);
    const tail=mesh(rbox(.09,.3,.03,.015),m);tail.position.set(k*.1,-.08,.06);tail.rotation.z=k*.5;g.add(tail)});
  const kn=mesh(new THREE.SphereGeometry(.08,20,16),m);kn.scale.set(1,.85,.9);kn.position.y=.05;g.add(kn);g.scale.setScalar(s);return g}
export function giftBox(color='#F3E3D3',ribbon=RED,tag='',o={}){const grp=new THREE.Group();const W=1.2,H=.86,Dp=1.0;
  const body=mesh(rbox(W,H,Dp,.06),clay(color));body.position.y=H/2;grp.add(body);
  const lidC=new THREE.Color(color).lerp(new THREE.Color('#fff'),.25);
  const lid=mesh(rbox(W+.1,.22,Dp+.1,.05),clay('#'+lidC.getHexString()));lid.position.y=H+.09;grp.add(lid);grp.userData.lid=lid;
  const rm=clay(ribbon,{roughness:.55});const r1=mesh(rbox(.15,H+.25,Dp+.12,.02),rm);r1.position.y=(H+.2)/2;grp.add(r1);const r2=mesh(rbox(W+.12,H+.25,.15,.02),rm);r2.position.y=(H+.2)/2;grp.add(r2);grp.userData.ribbons=[r1,r2];
  const b=bowMesh(ribbon,1.1);b.position.y=H+.24;grp.add(b);grp.userData.bow=b;
  if(tag){const card=mesh(rbox(.46,.3,.015,.02),clay('#FFFBF5'));card.position.set(.42,H*.55,Dp/2+.03);card.rotation.z=-.12;grp.add(card);
    const p=new THREE.Mesh(new THREE.PlaneGeometry(.42,.27),new THREE.MeshBasicMaterial({map:textTex([[tag,96,BRN,90]],320,180,'#FFFBF5')}));p.position.z=.009;card.add(p)}
  return grp}
export function swaddle(cols,w=1.4){const g=new THREE.Group();cols.forEach((c,i)=>{const s=mesh(rbox(w,.16,.92,.07),clay(c,{map:fabric('muslin'),roughness:.95}));s.position.set((i%2)*.05,.08+i*.15,(i%2)*-.03);s.rotation.y=(i%2?.04:-.03);g.add(s)});return g}
export function card(t1,t2=''){const g=new THREE.Group();const c=mesh(rbox(.9,.03,.62,.012),clay('#FFFCF7'));g.add(c);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.84,.56),new THREE.MeshBasicMaterial({map:textTex([[t1,70,RED,t2?140:180],[t2,52,'#7A5A48',240]])}));p.rotation.x=-Math.PI/2;p.position.y=.017;g.add(p);return g}
function heartShape(s=1){const sh=new THREE.Shape();sh.moveTo(0,-.35*s);sh.bezierCurveTo(-.05*s,-.25*s,-.5*s,-.05*s,-.5*s,.2*s);sh.bezierCurveTo(-.5*s,.45*s,-.15*s,.55*s,0,.32*s);sh.bezierCurveTo(.15*s,.55*s,.5*s,.45*s,.5*s,.2*s);sh.bezierCurveTo(.5*s,-.05*s,.05*s,-.25*s,0,-.35*s);return sh}
function heart(s=.3,color=RED){const g=new THREE.ExtrudeGeometry(heartShape(1),{depth:.25,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelSegments:6,curveSegments:24});g.center();const m=mesh(g,new THREE.MeshStandardMaterial({color,roughness:.5,transparent:true}));m.scale.setScalar(s);return m}
function badge(){const g=new THREE.Group();const d=mesh(new THREE.CylinderGeometry(.42,.42,.14,48),clay('#2E7D4F',{roughness:.5}));d.rotation.x=Math.PI/2;g.add(d);
  const sh=new THREE.Shape();sh.moveTo(-.2,0);sh.lineTo(-.06,-.14);sh.lineTo(.22,.16);sh.lineTo(.16,.22);sh.lineTo(-.06,0);sh.lineTo(-.14,.08);sh.closePath();
  const ck=mesh(new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelThickness:.02,bevelSize:.015,bevelSegments:3}),clay('#ffffff',{roughness:.5}));ck.position.set(0,-.02,.07);g.add(ck);return g}
/* van */
export function van(){const g=new THREE.Group();const cream='#FBF3EA';
  const cargo=mesh(rbox(2.4,1.45,1.34,.2,6),clay(cream,{roughness:.6}));cargo.position.set(-.35,1.12,0);g.add(cargo);
  const prof=new THREE.Shape();prof.moveTo(.82,.45);prof.lineTo(.82,1.5);prof.lineTo(1.2,1.5);prof.quadraticCurveTo(1.45,1.5,1.62,1.2);prof.lineTo(1.86,.86);prof.quadraticCurveTo(1.95,.72,1.95,.6);prof.lineTo(1.95,.45);prof.closePath();
  const cab=mesh(new THREE.ExtrudeGeometry(prof,{depth:1.2,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:5,curveSegments:16}),clay(cream,{roughness:.6}));cab.position.z=-.6;g.add(cab);
  const glass=new THREE.MeshStandardMaterial({color:'#A9C2D0',roughness:.18,metalness:.1});
  const win=new THREE.Shape();win.moveTo(1.22,1.38);win.quadraticCurveTo(1.4,1.38,1.54,1.16);win.lineTo(1.74,.9);win.lineTo(1.24,.9);win.closePath();
  const w1=mesh(new THREE.ExtrudeGeometry(win,{depth:1.38,bevelEnabled:false}),glass,false);w1.position.z=-.69;g.add(w1);
  const sw=new THREE.Shape();sw.moveTo(.9,1.38);sw.lineTo(1.14,1.38);sw.lineTo(1.14,.94);sw.lineTo(.9,.94);sw.closePath();const w2=mesh(new THREE.ExtrudeGeometry(sw,{depth:1.38,bevelEnabled:false}),glass,false);w2.position.z=-.69;g.add(w2);
  const band=mesh(rbox(2.95,.34,1.4,.14),clay(BRN,{roughness:.55}));band.position.set(.25,.5,0);g.add(band);
  const hl=mesh(new THREE.SphereGeometry(.09,16,12),new THREE.MeshStandardMaterial({color:'#FFF2C4',emissive:'#FFD98A',emissiveIntensity:1.4}),false);hl.position.set(1.99,.72,.45);g.add(hl);
  const hl2=hl.clone();hl2.position.z=-.45;g.add(hl2);
  const tl=mesh(rbox(.06,.22,.12,.03),new THREE.MeshStandardMaterial({color:'#D64534',emissive:'#B0322A',emissiveIntensity:.6}),false);tl.position.set(-1.57,.95,.5);g.add(tl);
  const mir=mesh(rbox(.08,.16,.1,.03),clay(cream));mir.position.set(1.55,1.02,.72);g.add(mir);
  const wheels=[];[[-1.15],[1.25]].forEach(([x])=>[.6,-.6].forEach(z=>{const wg=new THREE.Group();wg.position.set(x,.34,z);
    const tire=mesh(new THREE.TorusGeometry(.24,.12,16,40),clay('#2B211C',{roughness:.95}));wg.add(tire);
    const rim=mesh(new THREE.CylinderGeometry(.2,.2,.12,28),clay('#E9E1D8',{roughness:.4}));rim.rotation.x=Math.PI/2;wg.add(rim);
    for(let i=0;i<5;i++){const sp=mesh(rbox(.05,.17,.05,.02),clay('#B6A89B'),false);sp.position.set(Math.cos(i*1.2566)*.09,Math.sin(i*1.2566)*.09,z>0?.07:-.07);sp.rotation.z=i*1.2566+Math.PI/2;wg.add(sp)}
    const hub=mesh(new THREE.CylinderGeometry(.05,.05,.14,16),clay('#8E7F72'));hub.rotation.x=Math.PI/2;wg.add(hub);g.add(wg);wheels.push(wg)}));
  [-1.15,1.25].forEach(x=>{const arch=mesh(new THREE.CylinderGeometry(.4,.4,1.42,32,1,true,Math.PI/2,Math.PI),clay('#5A2C17',{side:THREE.DoubleSide}),false);arch.rotation.x=Math.PI/2;arch.rotation.y=Math.PI;arch.position.set(x,.36,0);arch.scale.set(1,1,1);g.add(arch)});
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
function cityTile(L){const g=new THREE.Group();const glass=clay('#C7D5DD',{roughness:.3,metalness:.05});
  [[0,6.2,1.7],[1.9,7.6,1.9],[3.8,5.6,1.6]].forEach(([x,h,w])=>{const f=mesh(flameGeo(h,w),glass);f.position.set(-10+x,0,-22);g.add(f)});
  const tv=new THREE.Group();const sh=mesh(new THREE.CylinderGeometry(.12,.22,9,16),clay('#E3CFC0'));sh.position.y=4.5;tv.add(sh);const pod=mesh(new THREE.SphereGeometry(.5,24,16),clay('#E3CFC0'));pod.scale.y=.5;pod.position.y=6.4;tv.add(pod);tv.position.set(6,0,-24);g.add(tv);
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
  const d=new THREE.DirectionalLight('#FFF4EA',o.sun??1.7);d.position.set(...(o.dir||[3,7,5]));d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=o.soft??9;d.shadow.blurSamples=16;d.shadow.bias=-.0004;
  const sc=d.shadow.camera;const S=o.shadowSize||4;sc.left=-S;sc.right=S;sc.top=S;sc.bottom=-S;sc.near=.5;sc.far=30;scene.add(d);scene.add(d.target);return d}
function ground(scene,color,size=40){const p=mesh(new THREE.PlaneGeometry(size,size),clay(color,{roughness:1,flat:true}),false);p.rotation.x=-Math.PI/2;scene.add(p);return p}
function bgTex(top,bottom){return canvasTex(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,top);gr.addColorStop(1,bottom);g.fillStyle=gr;g.fillRect(0,0,w,h)})}

/* ---------- stills ---------- */
let SR=null;
function stillRenderer(){if(!SR){const c=document.createElement('canvas');SR=makeRenderer(c,true)}return SR}
const BG={crm:'#F7EDE3',blush:'#F8E6DE',sage:'#E8EEE2',sky:'#E6EDF2',sand:'#F3EADF'};
function shade(hex,k){const c=new THREE.Color(hex);return '#'+c.lerp(new THREE.Color(k>0?'#ffffff':'#7a4a35'),Math.abs(k)).getHexString()}
function stillScene(bg){const s=new THREE.Scene();s.background=bgTex(shade(bg,.45),bg);return s}
function renderStill(scene,cam,w,h){const r=stillRenderer();r.setPixelRatio(1);r.setSize(w,h,false);r.render(scene,cam);const url=r.domElement.toDataURL('image/webp',.9);
  scene.traverse(o=>{if(o.isMesh&&o.geometry!==pillowGeo.g)o.geometry.dispose()});return url}
function cam3(fov,pos,look,w,h){const c=new THREE.PerspectiveCamera(fov,w/h,.1,100);c.position.set(...pos);c.lookAt(...look);return c}
const PK={muslin:'muslin',bamboo:'bamboo',organic:'dots',travel:'stars'};
export function stillProduct(p,ci,w=640,h=640){const bg=BG[p.bg]||BG.crm,col=(p.colors&&p.colors[ci])||'#F2E2CC';const s=stillScene(bg);lights(s,stillRenderer(),{shadowSize:3});ground(s,bg);
  if(p.art==='cover'){const sw=swaddle([col,shade(col,.3),shade(col,-.08)],1.6);sw.rotation.y=-.5;s.add(sw)}
  else if(p.art==='giftset'){const b=giftBox('#F6EEE3',RED);b.position.set(.5,0,-.3);b.scale.setScalar(.8);s.add(b);const pl=pillow(col,'muslin',{tag:false});pl.position.set(-.55,0,.35);pl.scale.setScalar(.75);s.add(pl)}
  else{const pl=pillow(col,PK[p.art]||'muslin',{strap:p.art==='travel'});pl.rotation.y=-.35;if(p.art==='travel')pl.scale.setScalar(.82);s.add(pl)}
  return renderStill(s,cam3(30,[0,3.1,4.1],[0,.25,0],w,h),w,h)}
export function stillBox(b,w=720,h=540){const bg=BG[b.bg]||BG.blush;const s=stillScene(bg);lights(s,stillRenderer(),{shadowSize:3.5});ground(s,bg);
  const gb=giftBox(b.box||'#F3E3D3',RED,b.tagText||'');gb.position.set(.55,0,-.15);gb.rotation.y=-.35;s.add(gb);
  if(b.ex==='pillow'){const p=pillow('#F4E9DA','muslin',{tag:false});p.scale.setScalar(.72);p.position.set(-.9,0,.45);s.add(p)}
  else if(b.ex==='swaddle'){const sw=swaddle(['#E6EBDD','#F6EEE3'],1.2);sw.position.set(-1,0,.45);sw.rotation.y=.3;s.add(sw)}
  else if(b.ex==='both'){const sw=swaddle(['#F1DDD2'],1.1);sw.position.set(-1.05,0,.55);s.add(sw);const p=pillow('#F4E9DA','dots',{tag:false});p.scale.setScalar(.6);p.position.set(-.85,.16,.4);s.add(p)}
  else if(b.ex==='cake'){const ck=new THREE.Group();const c1=mesh(new THREE.CylinderGeometry(.48,.5,.42,40),clay('#F6DCCD'));c1.position.y=.21;ck.add(c1);const ic=mesh(new THREE.CylinderGeometry(.5,.5,.1,40),clay('#FFFFFF'));ic.position.y=.44;ck.add(ic);
    const cd=mesh(new THREE.CylinderGeometry(.03,.03,.3,10),clay('#C9A7E0'));cd.position.y=.62;ck.add(cd);const fl=mesh(new THREE.SphereGeometry(.05,12,10),new THREE.MeshStandardMaterial({color:'#FFD27A',emissive:'#FFB84A',emissiveIntensity:1.2}),false);fl.scale.y=1.6;fl.position.y=.82;ck.add(fl);ck.position.set(-.95,0,.4);s.add(ck)}
  return renderStill(s,cam3(30,[0,3.2,5.2],[0,.45,0],w,h),w,h)}
export function stillTile(kind,w=630,h=390,bgc){const s=new THREE.Scene();if(bgc)s.background=bgTex(bgc[0],bgc[1]);lights(s,stillRenderer(),{shadowSize:3});const gr=mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.18}),false);gr.rotation.x=-Math.PI/2;s.add(gr);
  if(kind==='pillows'){const a=pillow('#F4E9DA','muslin',{tag:false});a.position.set(-.6,0,0);a.scale.setScalar(.85);s.add(a);const b=pillow('#DCE6D2','bamboo',{tag:false});b.position.set(.75,0,.35);b.scale.setScalar(.72);s.add(b)}
  else if(kind==='boxes'){const a=giftBox('#F6DCCD',RED);a.position.set(-.55,0,0);a.scale.setScalar(.8);a.rotation.y=.3;s.add(a);const b=giftBox('#F3E9DA',BRN);b.position.set(.8,0,.3);b.scale.setScalar(.6);b.rotation.y=-.3;s.add(b)}
  else if(kind==='covers'){const sw=swaddle(['#E6EBDD','#F1DDD2','#F6EEE3','#F4E9DA'],1.6);sw.rotation.y=-.4;s.add(sw)}
  else if(kind==='layers'){['#F4E9DA','#E6EBDD','#F1DDD2','#F6EEE3'].forEach((c,i)=>{const sh=mesh(rbox(2.2,.07,1.4,.035),clay(c,{map:fabric('muslin'),roughness:.95}));sh.position.y=.12+i*.34;sh.rotation.y=-.35;sh.rotation.z=.04*(i%2?1:-1);s.add(sh)})}
  return renderStill(s,cam3(30,kind==='layers'?[0,3.4,5.4]:[0,3.2,5.4],[0,kind==='layers'?.6:.35,0],w,h),w,h)}
export function stillHero(kind,o,w=1020,h=840){const wall={gift:'#F4D9CE',sky:'#DCE6EE',home:'#F3DFD0'}[kind]||'#F3DFD0';const s=new THREE.Scene();
  lights(s,stillRenderer(),{shadowSize:4.5,dir:[2.5,7,6]});const gr=mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({opacity:.16}),false);gr.rotation.x=-Math.PI/2;s.add(gr);
  const arch=new THREE.Shape();arch.moveTo(-2,0);arch.lineTo(-2,2.4);arch.absarc(0,2.4,2,Math.PI,0,true);arch.lineTo(2,0);arch.closePath();
  const am=mesh(new THREE.ExtrudeGeometry(arch,{depth:.2,bevelEnabled:true,bevelThickness:.05,bevelSize:.05,bevelSegments:4,curveSegments:40}),clay(wall,{roughness:1}),false);am.position.set(.2,0,-1.6);s.add(am);
  const pl=mesh(rbox(5,.22,2.4,.08),clay(shade(wall,.4),{roughness:.9}));pl.position.set(0,.11,0);s.add(pl);const top=new THREE.Group();top.position.y=.22;s.add(top);
  if(kind==='gift'){const b=giftBox('#F6EEE3',RED,o.tag);b.position.set(.45,0,-.2);b.rotation.y=-.3;top.add(b);const sw=swaddle(['#E6EBDD','#F1DDD2'],1.2);sw.position.set(-1.3,0,.3);sw.rotation.y=.35;top.add(sw);const c=card(o.cardA,o.cardB);c.position.set(1.65,.02,.65);c.rotation.y=-.4;top.add(c)}
  else if(kind==='sky'){const a=pillow('#DCE6D2','bamboo');a.position.set(-.6,0,0);a.scale.setScalar(.9);top.add(a);const b=pillow('#F2E2CC','muslin',{tag:false});b.position.set(.95,0,.35);b.scale.setScalar(.75);top.add(b)}
  else{const b=giftBox('#F3E3D3',RED,o.tag);b.scale.setScalar(.82);b.position.set(1.15,0,-.45);b.rotation.y=-.4;top.add(b);const sw=swaddle(['#E6EBDD','#F1DDD2','#F6EEE3'],1.15);sw.position.set(-1.5,0,-.2);sw.rotation.y=.3;top.add(sw);
    const p=pillow('#F4E9DA','muslin');p.position.set(-.05,0,.4);p.rotation.y=-.3;top.add(p)}
  return renderStill(s,cam3(30,[0,3.1,8.4],[0,1.25,0],w,h),w,h)}
export function stillMini(kind,w=240,h=220){const bg='#F7EDE3';const s=new THREE.Scene();lights(s,stillRenderer(),{shadowSize:2});const gr=mesh(new THREE.PlaneGeometry(20,20),new THREE.ShadowMaterial({opacity:.16}),false);gr.rotation.x=-Math.PI/2;s.add(gr);
  if(kind==='pillow')s.add(pillow('#F2E2CC','muslin',{tag:false}));else if(kind==='cover'){const sw=swaddle(['#E6EBDD','#F1DDD2'],1.4);sw.rotation.y=-.4;s.add(sw)}else if(kind==='card'){const c=card('♥');c.scale.setScalar(1.8);c.rotation.y=-.3;s.add(c)}else{const b=giftBox('#F3E3D3',RED);b.scale.setScalar(.9);b.rotation.y=-.4;s.add(b)}
  return renderStill(s,cam3(32,[0,3,4],[0,.35,0],w,h),w,h)}

/* ---------- live scenes ---------- */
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
    const clouds=[];for(let i=0;i<5;i++){const c=cloud();c.position.set(-16+i*8,6+(i%2)*1.2,-18-(i%3)*2);c.scale.setScalar(1+(i%2)*.4);scene.add(c);clouds.push(c)}
    const sun=mesh(new THREE.SphereGeometry(1.4,32,20),new THREE.MeshBasicMaterial({color:'#FFF1DE',fog:false}),false);sun.position.set(9,8,-30);scene.add(sun);
    const v=van();v.rotation.y=0;v.position.set(-.5,0,.4);v.scale.setScalar(1.18);scene.add(v);
    const puffs=[0,1,2].map(i=>{const p=mesh(new THREE.SphereGeometry(.16,14,10),new THREE.MeshStandardMaterial({color:'#F4ECE4',transparent:true,roughness:1}),false);scene.add(p);return p});
    cam=new THREE.PerspectiveCamera(30,1,.1,80);cam.position.set(1.4,2.7,9.6);cam.lookAt(.3,1.45,-1.5);d.target.position.set(0,0,-2);
    update=(t,dt)=>{const sp=3.2;tiles.forEach(tl=>{tl.position.x-=sp*dt;if(tl.position.x<-L)tl.position.x+=2*L});
      for(let i=0;i<40;i++){let x=((i*2.2-t*sp*1)%88+88)%88-44;dm.position.set(x,.03,.05);dm.updateMatrix();dash.setMatrixAt(i,dm.matrix)}dash.instanceMatrix.needsUpdate=true;
      clouds.forEach(c=>{c.position.x-=.25*dt;if(c.position.x<-22)c.position.x+=40});
      v.position.y=Math.abs(Math.sin(t*9))*.025;v.rotation.z=Math.sin(t*9)*.004;v.userData.wheels.forEach(w=>w.rotation.z=-t*sp/ .36);v.userData.sign.rotation.z=Math.sin(t*3)*.015;
      puffs.forEach((p,i)=>{const k=((t*1.1+i/3)%1);p.position.set(-.5-1.95-k*1.4,.4+k*.5,.55);p.scale.setScalar(.5+k*1.6);p.material.opacity=.75*(1-k)})}}
  else if(kind==='new'){scene.background=bgTex('#FBE8DC','#FFF7F0');scene.fog=new THREE.Fog('#FFF5EE',9,22);lights(scene,r,{shadowSize:3});ground(scene,'#FFF3EA',80);
    const paperTex=canvasTex(512,640,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h)});const pc=paperTex.userData.canvas,pg=pc.getContext('2d');
    const paper=mesh(rbox(1.6,2,.05,.04),[clay('#FFFFFF')].concat([]));paper.material=new THREE.MeshStandardMaterial({color:'#fff',roughness:.8});
    const face=new THREE.Mesh(new THREE.PlaneGeometry(1.52,1.92),new THREE.MeshStandardMaterial({map:paperTex,roughness:.85}));face.position.z=.03;paper.add(face);
    paper.position.set(-.3,1.05,0);paper.rotation.set(-.12,.22,.03);scene.add(paper);
    const bd=badge();bd.position.set(.45,.55,.45);scene.add(bd);
    const bub=new THREE.Group();const bb=mesh(rbox(1.3,.48,.16,.2),clay(BRN,{roughness:.5}));bub.add(bb);const bt=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.4),new THREE.MeshBasicMaterial({map:canvasTex(480,160,(g)=>{g.fillStyle='#fff';g.font='800 64px Nunito, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('✓ #'+(o.no||''),240,84)}),transparent:true}));bt.position.z=.085;bub.add(bt);bub.position.set(1.55,1.9,-.2);scene.add(bub);
    cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.set(.3,1.8,6.4);cam.lookAt(.35,1,0);
    const LN=[[.62],[.5],[.58],[.36]];
    update=(t)=>{const c=t%6;pg.fillStyle='#fff';pg.fillRect(0,0,512,640);pg.fillStyle='#F7EDE3';pg.fillRect(0,0,512,110);
      if(LOGO_IMG){pg.drawImage(logoTex(BRN,'#F7EDE3',300,110,.06).userData.canvas,30,0)}
      LN.forEach(([l],i)=>{const k=ease((c-.3-i*.35)/.5);if(k<=0)return;pg.fillStyle='#E9D9CB';pg.beginPath();pg.roundRect(50,170+i*90,(512-100)*l*k,26,13);pg.fill()});paperTex.needsUpdate=true;
      const kb=ease((c-1.9)/.45);bd.scale.setScalar(Math.max(.001,kb*(1+.15*Math.sin(Math.min(1,kb)*Math.PI))));bd.rotation.y=Math.sin(t*1.2)*.25;
      const kq=ease((c-2.3)/.4);bub.scale.setScalar(Math.max(.001,kq));bub.position.y=1.9+Math.sin(t*2)*.05;
      paper.rotation.y=.22+Math.sin(t*.7)*.04}}
  else if(kind==='ok'){scene.background=bgTex('#FBE8DC','#FFF7F0');scene.fog=new THREE.Fog('#FFF5EE',9,22);lights(scene,r,{shadowSize:3.2});ground(scene,'#FFF3EA',80);
    const table=mesh(rbox(5.4,.16,2.4,.07),clay('#F3E2D3',{flat:true}));table.position.y=.08;scene.add(table);
    const b=giftBox('#F3E3D3',RED);b.position.set(0,.16,0);b.rotation.y=-.35;scene.add(b);const lid=b.userData.lid,bow=b.userData.bow,rib=b.userData.ribbons;const lidY=lid.position.y;
    const pl=pillow('#F2E2CC','muslin',{tag:false});pl.scale.setScalar(.48);scene.add(pl);
    const c=card('♥');c.position.set(-1.7,.17,.5);c.rotation.y=.4;scene.add(c);
    const tape=mesh(new THREE.TorusGeometry(.2,.09,16,32),clay('#E6CDB8'));tape.rotation.x=-Math.PI/2;tape.position.set(1.75,.25,.4);scene.add(tape);
    const h=heart(.22);scene.add(h);
    cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.set(0,2.6,6.6);cam.lookAt(0,.75,0);
    update=(t)=>{const c=t%6.5;const kp=ease(c/1.2);pl.position.set(0,.16+.9+(1-kp)*2.2,0);pl.visible=c<2.4;pl.rotation.y=c*.6;
      const kl=ease((c-1.3)/.7);lid.position.y=lidY+(1-kl)*2.2;lid.visible=kl>0;
      const kr=ease((c-2.2)/.5);rib.forEach(x=>{x.scale.y=Math.max(.001,kr);x.visible=kr>0});
      const kbw=ease((c-2.7)/.35);bow.scale.setScalar(Math.max(.001,kbw*1.1*(1+.18*Math.sin(kbw*Math.PI))));
      const kh=(c-3.2)/1.4;h.visible=kh>0&&kh<1;h.position.set(.9,1.4+kh*1.1,.2);h.material.opacity=1-Math.max(0,kh);h.rotation.y=t*2;
      const out=ease((c-6)/.4);b.scale.setScalar(1-out*.9+.0001);b.rotation.y=-.35+Math.sin(t*.5)*.05}}
  else if(kind==='done'){scene.background=bgTex('#E6F0E1','#F6FAF2');scene.fog=new THREE.Fog('#F4F8F0',10,24);lights(scene,r,{shadowSize:4,dir:[-3,8,6]});ground(scene,'#EEF4E8',80);
    const house=new THREE.Group();const wall=mesh(rbox(2.6,1.7,1.8,.06),clay('#FBF3EA'));wall.position.y=.85;house.add(wall);
    const roofS=new THREE.Shape();roofS.moveTo(-1.6,0);roofS.lineTo(0,1.1);roofS.lineTo(1.6,0);roofS.closePath();const roof=mesh(new THREE.ExtrudeGeometry(roofS,{depth:2,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:4}),clay('#B8714F',{roughness:.7}));roof.position.set(0,1.7,-1);house.add(roof);
    const doorF=mesh(rbox(.62,1.06,.06,.03),clay('#4A2414'),false);doorF.position.set(.55,.55,.9);house.add(doorF);
    const hinge=new THREE.Group();hinge.position.set(.24,.55,.94);const door=mesh(rbox(.6,1.04,.07,.03),clay('#8C4A2B',{roughness:.6}));door.position.x=.3;hinge.add(door);const knob=mesh(new THREE.SphereGeometry(.035,12,10),clay('#F2C46D',{roughness:.3,metalness:.3}));knob.position.set(.52,0,.05);hinge.add(knob);house.add(hinge);
    const arch=new THREE.Shape();arch.moveTo(-.25,0);arch.lineTo(-.25,.35);arch.absarc(0,.35,.25,Math.PI,0,true);arch.lineTo(.25,0);arch.closePath();const wnd=mesh(new THREE.ExtrudeGeometry(arch,{depth:.06,bevelEnabled:true,bevelThickness:.02,bevelSize:.03,bevelSegments:3}),new THREE.MeshStandardMaterial({color:'#C9DCE6',roughness:.2}),false);wnd.position.set(-.6,.75,.88);house.add(wnd);
    house.rotation.y=-.25;scene.add(house);
    const gb=giftBox('#F6EEE3',RED);gb.scale.setScalar(.38);gb.position.set(1.25,0,1.25);gb.rotation.y=-.5;scene.add(gb);
    const tr=tree(1.5,'#B7C9A0');tr.position.set(-2.4,0,-.4);scene.add(tr);
    const bd=badge();bd.position.set(-1.9,.55,1.3);bd.scale.setScalar(.8);scene.add(bd);
    const hearts=[0,1,2].map(i=>{const h=heart(.13);scene.add(h);return h});
    cam=new THREE.PerspectiveCamera(30,1,.1,50);cam.position.set(.6,2.9,9.4);cam.lookAt(0,1.15,0);
    update=(t)=>{const c=t%5;const k=c<.8?0:c<1.6?ease((c-.8)/.8):c<3.8?1:1-ease((c-3.8)/.8);hinge.rotation.y=-k*1.25;
      hearts.forEach((h,i)=>{const kh=((t*.45+i/3)%1);h.position.set(1.25+Math.sin(kh*6+i)*.15,.55+kh*1.5,1.25);h.material.opacity=Math.sin(kh*Math.PI);h.rotation.y=t*2+i});bd.rotation.y=Math.sin(t)*.3}}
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
