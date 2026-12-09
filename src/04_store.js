/* ================= store ================= */
const IC={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',bag:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',gift:'<rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-5 0M12 9c2-4 6-4 5 0"/>',cash:'<rect x="3" y="7" width="18" height="10" rx="2"/><circle cx="12" cy="12" r="2.5"/>',card:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',back:'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',check:'<path d="m5 12 4.5 4.5L19 7"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9c0 3 2 5 5 6l1.2-1.2-1.8-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-1.8z"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',air:'<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3"/>',wash:'<path d="M4 7h16l-1.5 12h-13z"/><path d="M4 7c2 2 4 2 6 0s4-2 6 0 3 1.5 4 0"/>',leaf:'<path d="M5 19C5 10 10 5 20 4c0 9-5 15-14 15z"/><path d="M5 19 13 11"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',home:'<path d="M4 11 12 4l8 7v9H4z"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',plus:'<path d="M12 5v14M5 12h14"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cog:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',up:'<path d="M7 17 17 7M9 7h8v8"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',msg:'<path d="M4 5h16v11H8l-4 4z"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c1-3.5 3.8-5 7-5s6 1.5 7 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.3 1.3 5 4"/>'};
const ic=(n,s=20,c='currentColor',w=1.8)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${IC[n]}</svg>`;
const stars=(n=5,s=15)=>`<span class="stars" aria-label="5/5">${Array(n).fill(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC.star}</svg>`).join('')}</span>`;
const nl2br=s=>esc(s).replace(/\n/g,'<br>');
let LOGO='';
const S={slide:0,occ:'all',bud:0,ci:{},qty:1,promo:null,gift:null,city:'baku',pay:'cod',search:false,menu:false,cartOpen:false,popShown:false,panelTab:'dash'};
function toast(s){const e=document.getElementById('toast');e.textContent=s;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
const cartN=()=>D.cart.reduce((a,i)=>a+i.q,0);
const itemOf=i=>i.t==='box'?bx(i.id):pr(i.id);
const itemName=i=>i.t==='box'?loc(bx(i.id),'n'):(pr(i.id)||{}).n;
const itemPrice=i=>(itemOf(i)||{}).p||0;
function totals(){const sub=D.cart.reduce((a,i)=>a+itemPrice(i)*i.q,0);const fee=D.settings.fees[S.city]??3;const ship=!D.cart.length?0:(sub>=D.settings.free?0:fee);const disc=!S.promo?0:S.promo.amt?Math.min(S.promo.amt,sub):Math.round(sub*S.promo.pct)/100;return{sub,ship,disc,tot:Math.max(0,sub-disc+ship)}}
function header(){const n=cartN(),T=T_(),r=location.hash;
 const links=[['#/kolleksiya',T.nav[0]],['#/hediyye',T.nav[1]],['#/p/uz',T.nav[2]],['#/club',T.nav[3]],['#/suallar',T.nav[4]]];
 return `<div class="topbar">${esc(lv(D.bar))}</div>
<header class="hd"><div class="w">
<button class="ico menu-b" data-a="menu" aria-label="${T.menu}" aria-expanded="${S.menu}">${ic('menu',24)}</button>
<a href="#/" aria-label="bebiby">${LOGO}</a>
<nav class="nav" aria-label="${T.menu}">${links.map(([h,x])=>`<a href="${h}" ${r.startsWith(h)?'aria-current="page"':''}>${x}</a>`).join('')}</nav>
<div class="hdr-r"><div class="lang" role="group" aria-label="${T.lang}">${LANGS.map(l=>`<button data-lang="${l}" aria-pressed="${L()===l}" lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>
<button class="ico hide-m" data-a="search" aria-label="${T.search}">${ic('search',22)}</button>
<a class="ico hide-m" href="#/club" aria-label="${T.acc}">${ic('user',22)}</a>
<button class="cartbtn" id="cartBtn" data-a="cart" aria-label="${T.cart}, ${n}">${ic('bag',20,'#fff')}<span id="cartN">${n}</span></button></div></div>
${S.menu?`<nav class="w" style="padding-bottom:16px;display:flex;flex-direction:column;gap:4px;font-weight:800;font-size:17px">${links.map(([h,x])=>`<a href="${h}" style="padding:12px 4px;border-bottom:1px solid var(--line)">${x}</a>`).join('')}<button class="btn line" data-a="search" style="margin-top:10px">${ic('search',18)} ${T.search}</button></nav>`:''}
</header>`}
function footer(){const T=T_(),hs=[['#/kolleksiya','#/hediyye','#/p/uz','#/club'],['#/suallar','#/suallar','#/suallar','#/suallar'],[waLink(T.waAsk),'#','#']];
 return `<footer class="ft"><div class="w"><div class="cols"><div><a href="#/" aria-label="bebiby" style="display:inline-block">${LOGO}</a><p class="mut" style="margin:16px 0 20px;font-size:15px;line-height:1.6;max-width:320px">${T.ftAbout}</p>
<form class="nl" data-f="nl"><label class="sr" for="nl">${T.nlPh}</label><input id="nl" placeholder="${T.nlPh}" required><button class="btn sm" type="submit">${T.nlB}</button></form></div>
${T.ftCols.map(([h,l],i)=>`<div><p class="h">${h}</p>${l.map((x,j)=>`<a href="${hs[i][j]}" ${i===2&&j===0?'target="_blank" rel="noopener"':''}>${x}</a>`).join('')}</div>`).join('')}</div>
<div class="bot"><span>© 2026 bebiby · Bakı</span><span>Visa · Mastercard · BirKart · TamKart · Birbank</span><a href="#/panel" style="color:var(--mut)">${T.panel} →</a></div></div></footer>`}
const waLink=msg=>`https://wa.me/${D.settings.wa}?text=${encodeURIComponent(msg)}`;
const live=()=>D.products.filter(p=>p.on);
function pcard(p){const T=T_(),c=S.ci[p.id]||0,b=lv(p.badge),fav=D.favs.includes(p.id);
 return `<article class="pc reveal"><a class="img" href="#/p/${p.id}" aria-label="${esc(p.n)}">${p.img?`<img src="${p.img}" alt="">`:productArt(p,c)}${p.stock<=0?`<span class="bd"><span class="badge red">${T.sold}</span></span>`:b?`<span class="bd"><span class="badge">${esc(b)}</span></span>`:''}</a>
<button class="fav" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${T.fav}">${ic('heart',18)}</button>
<div class="info"><a class="nm" href="#/p/${p.id}">${esc(p.n)}</a><span class="mut" style="font-size:14px">${esc(loc(p,'sub'))}</span>
<div style="display:flex;justify-content:space-between;align-items:center;margin:4px 0 12px;gap:8px"><span class="price">${money(p.p)}${p.old?`<span class="old">${money(p.old)}</span>`:''}</span><span class="sw">${(p.colors||[]).map(x=>`<i style="background:${x}"></i>`).join('')}</span></div>
<button class="btn line full sm" data-add="${p.id}" ${p.stock<=0?'disabled':''} style="margin-top:auto;padding:12px">${p.stock<=0?T.sold:T.add}</button></div></article>`}
function boxcard(b){const T=T_(),bd=lv(b.badge);
 return `<a class="boxc reveal" href="#/qutu/${b.id}"><div style="position:relative">${boxArt(b)}${bd?`<span style="position:absolute;top:12px;left:12px"><span class="badge red">${esc(bd)}</span></span>`:''}</div>
<div style="padding:18px 20px 22px;display:flex;flex-direction:column;gap:6px;flex:1"><span class="mut" style="font-size:13px;font-weight:700">${esc(loc(b,'occ'))}</span><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><b style="font-size:22px;font-weight:800;color:var(--brn)">${esc(loc(b,'n'))}</b><b class="price" style="font-size:18px">${money(b.p)}</b></div>
<p class="mut" style="margin:0 0 4px;font-size:14px;line-height:1.5">${esc((b[L()]||b.az).inside.join(', '))}</p><span class="tl" style="margin-top:auto">${T.seeBox} →</span></div></a>`}
const activeSlides=()=>D.slides.filter(s=>s.on);
function hero(){const sl=activeSlides();if(!sl.length)return '';if(S.slide>=sl.length)S.slide=0;
 return `<section class="hero"><div class="band slider" aria-roledescription="carousel">${sl.map((s,i)=>{const x=s[L()]||s.az;return `<div class="slide" aria-hidden="${i!==S.slide}" ${i!==S.slide?'inert':''}>
<div><h1>${nl2br(x.h)}</h1><p class="lead">${esc(x.lead)}</p>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn ${s.kind==='gift'?'red':''}" href="${esc(s.l1)}" style="padding:17px 32px;font-size:16px">${esc(x.c1)}</a><a class="btn line" href="${esc(s.l2)}" style="padding:17px 32px;font-size:16px">${esc(x.c2)}</a></div></div>
<div>${heroScene(s.kind)}</div></div>`}).join('')}
${sl.length>1?`<div class="dots">${sl.map((s,i)=>`<button data-slide="${i}" aria-label="${i+1}" aria-current="${i===S.slide}"></button>`).join('')}</div>`:''}</div></section>`}
const specTable=T=>`<dl class="spec">${T.spec.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
function viewHome(){const T=T_();const tiles=[['#/kolleksiya','pillows','var(--crm)'],['#/hediyye','boxes','var(--blush)'],['#/p/uz','covers','var(--sage)']];
 return hero()+`
<section class="w"><ul class="trust">${T.trust.map(x=>`<li>${x}</li>`).join('')}</ul></section>
<section class="w" style="padding-top:40px"><div class="grid3 scroll-m">${tiles.map(([h,k,bg],i)=>`<a class="tile reveal" href="${h}" style="background:${bg}"><b>${T.tiles[i][0]}</b><p class="mut" style="margin:8px 0 0;font-size:15px;line-height:1.5;max-width:300px">${T.tiles[i][1]}</p><span class="tl" style="margin-top:12px">${T.see} →</span><div style="margin-top:auto">${tileArt(k)}</div></a>`).join('')}</div></section>
<section class="w sec" id="kolleksiya"><div class="sec-h"><div><h2>${T.best}</h2><p class="mut" style="margin:8px 0 0;font-size:16px">${T.bestS}</p></div><a class="tl" href="#/kolleksiya">${T.coll} →</a></div>
<div class="grid4">${live().filter(p=>p.art!=='cover').slice(0,4).map(pcard).join('')}</div></section>
<section class="sec" style="padding-left:24px;padding-right:24px"><div class="band giftband"><div class="sec-h"><div><h2>${T.giftH}</h2><p class="mut" style="margin:10px 0 0;font-size:16px;max-width:600px;line-height:1.6">${T.giftS}</p></div><a class="btn red" href="#/hediyye">${T.allBoxes}</a></div>
<div class="grid4 scroll-m">${D.boxes.filter(b=>b.on).map(boxcard).join('')}</div></div></section>
<section class="w sec grid2" style="gap:72px;align-items:center"><div class="reveal" style="border-radius:28px;overflow:hidden">${layersArt()}</div>
<div><h2 style="font-size:40px;margin-bottom:14px">${T.made}</h2><p class="mut" style="margin:0 0 24px;font-size:16px;line-height:1.65">${T.madeS}</p>${specTable(T)}<a class="tl" href="#/p/bulud" style="display:inline-block;margin-top:20px">${T.fabricLink} →</a></div></section>
${reviewsBlock()}
<section class="sec" style="padding:96px 24px 0"><div class="band club"><div><h2>${T.clubH}</h2><p style="margin:0;font-size:17px;opacity:.9;line-height:1.6;max-width:560px">${T.clubS}</p></div><div style="justify-self:end"><a class="btn white" href="#/club">${T.clubB}</a></div></div></section>`}
function reviewsBlock(){const T=T_(),r=D.reviews.filter(x=>x.on);if(!r.length)return '';
 return `<section class="w sec"><div class="sec-h"><div><h2>${T.revH}</h2><div class="mut" style="display:flex;align-items:center;gap:10px;margin-top:10px">${stars(5,18)}<b style="font-size:20px;color:var(--txt)">[4,9]</b> · [N] ${T.revS}</div></div></div>
<div class="grid3">${r.map(x=>`<figure class="rev reveal"><blockquote style="margin:0;font-size:17px;line-height:1.55">${x.text?esc(x.text):T.revPh}</blockquote><figcaption class="mut" style="font-size:14px;margin-top:auto"><b style="color:var(--txt)">${esc(x.name)}</b>, ${esc(x.city)} · ${T.verified}: ${esc(x.item)}</figcaption></figure>`).join('')}</div></section>`}
function viewColl(){const T=T_();return `<section class="w" style="padding-top:40px"><div class="crumb"><a href="#/">${T.home}</a> / ${T.coll}</div><h1 style="font-size:48px;margin:14px 0 8px">${T.coll}</h1><p class="mut" style="margin:0 0 36px;font-size:17px">${T.collS}</p><div class="grid4">${live().map(pcard).join('')}</div></section>`}
function viewProduct(id){const p=pr(id);if(!p||!p.on)return viewColl();const T=T_(),c=S.ci[p.id]||0;
 const others=live().filter(x=>x.id!==p.id).slice(0,4);
 return `<section class="w"><div class="crumb"><a href="#/">${T.home}</a> / <a href="#/kolleksiya">${T.coll}</a> / ${esc(p.n)}</div>
<div class="pp"><div><div class="gal-main" id="gal">${p.img?`<img src="${p.img}" alt="${esc(p.n)}" style="width:100%;aspect-ratio:1;object-fit:cover">`:productArt(p,c,true)}</div>
<div class="thumbs">${(p.colors||[]).slice(0,4).map((x,i)=>`<button data-ci="${i}" aria-label="${T.color} ${i+1}" aria-current="${i===c}">${productArt(p,i)}</button>`).join('')}</div></div>
<div>${lv(p.badge)?`<span class="badge" style="background:var(--crm)">${esc(lv(p.badge))}</span>`:''}<h1>${esc(p.n)}</h1><p class="mut" style="margin:0 0 12px;font-size:17px">${esc(loc(p,'sub'))}</p>
<div class="mut" style="display:flex;align-items:center;gap:10px;font-size:14px;margin-bottom:16px">${stars(5,16)}<b style="color:var(--txt)">[4,9]</b> · [N] ${T.rev}</div>
<div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap"><b style="font-size:32px;font-weight:800">${money(p.p)}</b>${p.old?`<span class="old" style="font-size:18px">${money(p.old)}</span>`:''}<span class="mut" style="font-size:14px">${T.or} ${money(Math.ceil(p.p/3))} × 3 ${T.mo}</span></div>
<p class="mut" style="font-size:16px;line-height:1.7;margin:18px 0 0">${esc(loc(p,'desc'))}</p>
${(p.colors||[]).length>1?`<span class="opt-l">${T.color}</span><div class="swb">${p.colors.map((x,i)=>`<button data-ci="${i}" aria-pressed="${i===c}" aria-label="${T.color} ${i+1}" style="background:${x}"></button>`).join('')}</div>`:''}
<span class="opt-l">${T.qty}</span><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div class="qty"><button data-q="-1" aria-label="-">−</button><span id="qv">${S.qty}</span><button data-q="1" aria-label="+">+</button></div>
<span style="font-size:14px;font-weight:800;color:${p.stock<=5?'var(--red)':'#2E7D4F'}">${p.stock<=0?T.sold:p.stock<=5?T.left(p.stock):T.inStock}</span></div>
<div style="display:flex;flex-direction:column;gap:10px;margin:24px 0 18px"><button class="btn full" data-add="${p.id}" data-qty="1" ${p.stock<=0?'disabled':''} style="padding:18px;font-size:17px">${T.add} · ${money(p.p*S.qty)}</button>
<div class="grid2" style="gap:10px"><button class="btn line" data-buy="${p.id}" ${p.stock<=0?'disabled':''}>${T.buyNow}</button><a class="btn line" href="#/hediyye">${T.giftThis}</a></div></div>
<ul class="facts">${T.trust.map(x=>`<li>${x}</li>`).join('')}</ul>
<div class="acc">${[T.acc1,T.acc2,T.acc3].map((a,i)=>`<details ${i===0?'open':''}><summary>${a[0]}</summary><p>${a[1]}</p></details>`).join('')}</div></div></div></section>
<section class="w sec"><h2 style="font-size:32px;margin-bottom:28px">${T.also}</h2><div class="grid4">${others.map(pcard).join('')}</div></section>`}
function viewGifts(){const T=T_();const occs=['all','dogum','qirx','dis','ad'];
 const list=D.boxes.filter(b=>b.on&&(S.occ==='all'||b.occ===S.occ)&&(S.bud===0||(S.bud===1?b.p<=60:b.p>60)));
 return `<section class="hero"><div class="band" style="background:var(--blush);min-height:0"><div><h1 style="margin:0 0 16px">${T.gH}</h1><p class="lead">${T.gS}</p>
<ul class="facts">${T.gFacts.map(x=>`<li>${x}</li>`).join('')}</ul></div><div>${boxArt({box:'#F3E3D3',bg:'blush',tag:T.gTag,ex:'both'})}</div></div></section>
<section class="w" style="padding-top:40px"><div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:28px"><div class="chips" role="group" aria-label="${T.occ.all}">${occs.map(o=>`<button class="chip" data-occ="${o}" aria-pressed="${S.occ===o}">${T.occ[o]}</button>`).join('')}</div>
<div class="chips" role="group" aria-label="${T.budget}"><span class="mut" style="align-self:center;font-weight:800;font-size:14px">${T.budget}:</span>${T.bud.map((x,i)=>`<button class="chip" data-bud="${i}" aria-pressed="${S.bud===i}">${x}</button>`).join('')}</div></div>
${list.length?`<div class="grid2">${list.map(b=>{const bd=lv(b.badge);return `<div class="reveal gcard"><a href="#/qutu/${b.id}" style="position:relative;display:flex;align-items:flex-end;background:${BGS[b.bg]}" aria-label="${esc(loc(b,'n'))}">${boxArt(b)}${bd?`<span style="position:absolute;top:16px;left:16px"><span class="badge red">${esc(bd)}</span></span>`:''}</a>
<div style="padding:26px;display:flex;flex-direction:column;gap:10px"><span class="mut" style="font-size:14px;font-weight:700">${esc(loc(b,'occ'))}</span><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><a href="#/qutu/${b.id}" style="font-size:26px;font-weight:800;line-height:1.05">${esc(loc(b,'n'))}</a><b class="price" style="font-size:21px">${money(b.p)}</b></div>
<ul class="inl">${(b[L()]||b.az).inside.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
<div style="margin-top:auto;display:flex;flex-direction:column;gap:8px;align-items:center"><a class="btn red full" href="#/hediyye/gonder/${b.id}">${T.sendBox}</a><a href="#/qutu/${b.id}" class="tl" style="padding:6px">${T.more}</a></div></div></div>`}).join('')}</div>`:`<div class="empty mut">${T.noBox}</div>`}</section>
<section class="w sec"><h2 style="font-size:32px;margin-bottom:20px">${T.how}</h2><ol class="howl">${T.howSteps.map(s=>`<li>${s}</li>`).join('')}</ol></section>
<section class="w" style="padding-top:56px"><div class="band grid2" style="background:var(--sage);padding:clamp(28px,4vw,40px) clamp(22px,5vw,56px);align-items:center;gap:32px"><div><h2 style="font-size:34px;line-height:1.1;margin-bottom:12px">${T.own}</h2><p class="mut" style="margin:0 0 22px;font-size:16px;line-height:1.6">${T.ownS}</p><a class="btn" href="#/kolleksiya">${T.ownB}</a></div><div>${tileArt('boxes')}</div></div></section>`}
function viewBox(id){const b=bx(id);if(!b)return viewGifts();const T=T_(),x=b[L()]||b.az;const kinds=['pillow','cover','card','box'];const bgs=['crm','sage','blush','sand'];
 return `<section class="w"><div class="crumb"><a href="#/">${T.home}</a> / <a href="#/hediyye">${T.nav[1]}</a> / ${esc(x.n)}</div>
<div class="pp"><div><div class="gal-main" style="background:${BGS[b.bg]}">${boxArt(b)}</div><div class="thumbs">${[boxArt(b),svg(480,360,bggrad(480,360,'#FFFBF6','#F7EDE3')+pillow(240,190,150,'#F2E2CC','dots')),svg(480,360,bggrad(480,360,'#FFF8F3','#F8E6DE')+cardSvg(140,90,200,150,T.cardA,T.cardB,-6)),boxArt(Object.assign({},b,{tag:'',ex:'swaddle',bg:'blush'}))].map((s,i)=>`<button data-thumb="${i}" aria-current="${i===0}" aria-label="${i+1}">${s}</button>`).join('')}</div></div>
<div>${lv(b.badge)?`<span class="badge red" style="background:var(--blush)">${esc(lv(b.badge))}</span>`:''}<h1>${esc(x.n)}</h1><p class="mut" style="margin:0 0 12px;font-size:17px">${esc(x.occ)}</p>
<div style="display:flex;align-items:baseline;gap:12px;margin-bottom:18px;flex-wrap:wrap"><b style="font-size:32px;font-weight:800">${money(b.p)}</b><span class="mut" style="font-size:14px">${T.or} ${money(Math.ceil(b.p/3))} × 3 ${T.mo}</span></div>
<p class="mut" style="margin:0 0 22px;font-size:16px;line-height:1.7">${esc(x.story)}</p>
<b style="font-size:15px;font-weight:800;color:var(--brn)">${T.inside}</b><div style="margin:4px 0 22px">${x.inside.map((it,i)=>`<div style="display:flex;gap:16px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)"><span style="flex:0 0 76px;height:70px;border-radius:16px;background:${BGS[bgs[i%4]]};overflow:hidden">${miniArt(kinds[i%4])}</span><span><b style="display:block;font-size:16px;font-weight:800;color:var(--brn)">${esc(it)}</b><span class="mut" style="font-size:14px">${T.itemNote[i%4]}</span></span></div>`).join('')}</div>
<p class="mut" style="font-size:14px;margin:0 0 16px">${T.cardHint}</p>
<a class="btn red full" href="#/hediyye/gonder/${b.id}" style="padding:18px;font-size:17px">${T.sendBox} · ${money(b.p)}</a>
<ul class="facts" style="margin-top:16px"><li>${T.noCod}</li><li>${T.photoWa}</li></ul></div></div></section>
<section class="w sec"><div class="grid3">${T.perks.map(p=>`<div class="perk"><h3>${p[0]}</h3><p class="mut">${p[1]}</p></div>`).join('')}</div></section>`}
function viewFaq(){const T=T_();return `<section class="w" style="padding-top:48px;max-width:860px"><h1 style="font-size:48px;margin-bottom:24px">${T.faq}</h1><div class="acc">${T.faqs.map(f=>`<details><summary style="font-size:18px">${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div><a class="btn" style="margin-top:28px;background:#1F7A4D;border-color:#1F7A4D" href="${waLink(T.waAsk)}" target="_blank" rel="noopener">${ic('wa',18,'#fff')} ${T.waAsk}</a></section>`}
