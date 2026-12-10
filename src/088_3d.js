/* 3D clay renders (Three.js, /3d.js). SVG stays as instant placeholder and as fallback. */
const A3={cache:new Map(),q:[],busy:false,ok:null,lib:null,live:new Set()};
const a3attr=(o)=>encodeURIComponent(JSON.stringify(o));
function a3wrap(spec,svgHtml,cls){const k=JSON.stringify(spec);const hit=A3.cache.get(k);
 if(hit)return `<span class="a3 ${cls||''} on"><img src="${hit}" alt="" draggable="false"></span>`;
 return `<span class="a3 ${cls||''}" data-a3="${a3attr(spec)}">${svgHtml}</span>`}
const _productArt=productArt,_boxArt=boxArt,_heroScene=heroScene,_tileArt=tileArt,_miniArt=miniArt,_layersArt=layersArt,_trackScene=trackScene;
productArt=function(p,ci=0,big=false){const c=(p.colors&&p.colors[ci])||'#F2E2CC';return a3wrap({k:'p',art:p.art,bg:p.bg,c},_productArt(p,ci,big))};
boxArt=function(x){if(x.img)return `<img src="${x.img}" alt="" loading="lazy" style="display:block;width:100%;aspect-ratio:4/3;object-fit:cover">`;const tag=typeof x.tag==='object'?lv(x.tag):(x.tag||'');return a3wrap({k:'b',box:x.box,bg:x.bg,ex:x.ex,exk:x.exk,tag},_boxArt(x))};
heroScene=function(kind){const T=T_();return a3wrap({k:'h',kind,tag:T.gTag,ca:T.cardA,cb:T.cardB},_heroScene(kind))};
tileArt=function(k){return a3wrap({k:'t',kind:k},_tileArt(k))};
layersArt=function(){return a3wrap({k:'t',kind:'layers',bgc:['#FFF8F1','#F6E6D8']},_layersArt())};
miniArt=function(k){return a3wrap({k:'m',kind:k},_miniArt(k))};
function a3render(sp){const B=A3.lib;
 if(sp.k==='p')return B.stillProduct({art:sp.art,bg:sp.bg,colors:[sp.c]},0,720,720);
 if(sp.k==='b')return B.stillBox({box:sp.box,bg:sp.bg,ex:sp.ex,exk:sp.exk,tagText:sp.tag},768,576);
 if(sp.k==='h')return B.stillHero(sp.kind,{tag:sp.tag,cardA:sp.ca,cardB:sp.cb},1020,840);
 if(sp.k==='t')return sp.kind==='layers'?B.stillTile('layers',840,630,sp.bgc):B.stillTile(sp.kind,630,390);
 if(sp.k==='m')return B.stillMini(sp.kind,240,220)}
function a3pump(){if(A3.busy||!A3.lib)return;A3.busy=true;
 const step=()=>{const el=A3.q.shift();if(!el){A3.busy=false;return}
  if(!el.isConnected||!el.dataset.a3){step();return}
  const spec=JSON.parse(decodeURIComponent(el.dataset.a3)),k=JSON.stringify(spec);let url=A3.cache.get(k);
  if(!url){try{url=a3render(spec);A3.cache.set(k,url)}catch(e){console.warn('3d',e);el.removeAttribute('data-a3');setTimeout(step,0);return}}
  document.querySelectorAll('[data-a3]').forEach(x=>{if(x.dataset.a3===el.dataset.a3)a3swap(x,url)});
  (window.requestIdleCallback||setTimeout)(step,{timeout:60})};step()}
function a3swap(el,url){const img=new Image();img.alt='';img.draggable=false;img.src=url;el.removeAttribute('data-a3');
 img.decode().catch(()=>{}).then(()=>{el.appendChild(img);requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.add('on');setTimeout(()=>{const v=el.querySelector(':scope>svg');v&&v.remove()},600)}))})}
function a3scan(root){if(A3.ok===false)return;
 const vis=[],rest=[];(root.querySelectorAll?root:document).querySelectorAll('[data-a3]').forEach(el=>{const r=el.getBoundingClientRect();(r.top<innerHeight*1.2&&r.bottom>-50?vis:rest).push(el)});
 A3.q.push(...vis,...rest);a3pump();
 root.querySelectorAll&&root.querySelectorAll('canvas[data-t3]').forEach(liveMount)}
/* live tracking scenes */
const T3L={az:['Animasiyanı dayandır','Animasiyanı başlat'],ru:['Остановить анимацию','Запустить анимацию'],en:['Pause animation','Play animation']};
trackScene=function(st,no){const f=_trackScene(st,no);if(!f)return '';
 return f.replace('<svg ',`<div class="t3"><canvas data-t3="${st}" data-no="${no||''}" aria-hidden="true"></canvas><button type="button" class="t3p" data-a="t3p" aria-label="${T3L[L()][0]}" aria-pressed="false"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path class="i-pa" d="M4 3h3v10H4zM9 3h3v10H9z"/><path class="i-pl" d="M5 3l8 5-8 5z"/></svg></button></div><svg `)};
const A3io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{const a=e.target._t3;a&&a.setVisible(e.isIntersecting)})):null;
function liveMount(c){if(c._t3||!A3.lib||A3.ok===false)return;if(A3.live.size>=3)return;
 try{const a=A3.lib.mount(c,c.dataset.t3,{no:c.dataset.no,t0:1.6});c._t3=a;A3.live.add(c);
  const d=a.dispose;a.dispose=()=>{A3.live.delete(c);d()};A3io&&A3io.observe(c);
  requestAnimationFrame(()=>requestAnimationFrame(()=>c.closest('.tscene').classList.add('live')))}catch(e){console.warn('3d live',e)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="t3p"]');if(!b)return;e.preventDefault();e.stopPropagation();
 const c=b.parentNode.querySelector('canvas');const a=c&&c._t3;if(!a)return;if(a.paused)a.play();else a.pause();
 b.setAttribute('aria-pressed',String(a.paused));b.setAttribute('aria-label',T3L[L()][a.paused?1:0])},true);
function load3d(){if(A3.ok!==null)return;
 const t=document.createElement('canvas');if(!(t.getContext('webgl2')||t.getContext('webgl'))){A3.ok=false;return}
 A3.ok=true;const s=document.createElement('script');s.src='/3d.js?v='+(window.B3V||4);s.async=true;
 s.onload=()=>{window.B3D.init(LOGO_SVG).then(()=>{A3.lib=window.B3D;a3scan(document)})};s.onerror=()=>{A3.ok=false};document.head.appendChild(s);
 new MutationObserver(ms=>{if(!A3.lib)return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){a3scan(n.parentNode||n);break}}).observe(document.body,{childList:true,subtree:true})}
