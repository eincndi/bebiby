/* ================= router + events ================= */
const app=document.getElementById('app');
function render(keepScroll){const h=location.hash||'#/',seg=h.slice(2).split('/');document.documentElement.lang=L();
 const isPanel=seg[0]==='panel';document.body.classList.toggle('has-mbar',!isPanel&&['p','qutu'].includes(seg[0]));
 let main;
 if(isPanel)main=viewPanel(seg[1]);
 else{switch(seg[0]){case'kolleksiya':main=viewColl();break;case'p':main=viewProduct(seg[1]);break;case'hediyye':main=seg[1]==='gonder'?viewGiftFlow(seg[2],seg[3]):viewGifts();break;case'qutu':main=viewBox(seg[1]);break;case'sifaris':main=viewCheckout();break;case'ok':main=viewDone(seg[1]);break;case'club':main=viewClub();break;case'izle':main=viewTrack(seg[1]);break;case'suallar':main=viewFaq();break;case'siyahi':main=viewRegistry();break;case's':main=viewRegistryPublic(seg[1]);break;case'g':main=seg[1]==='new'?viewGroupNew(seg[2],seg[3]):viewGroup(seg[1]);break;case'sevimli':main=viewFavs();break;case'rey':main=viewReview(seg[1]);break;case'test':main=viewQuiz();break;default:main=viewHome()}
  main=header()+`<main id="main">${main}</main>`+footer()+`<a class="wa" href="${waLink(T_().waAsk)}" target="_blank" rel="noopener" aria-label="WhatsApp — ${T_().waAsk}">${ic('wa',20,'#fff')}<span>${T_().waAsk}</span></a>`+clubLauncher()+mbar(seg)+(S.cartOpen?cartDrawer():'')+(S.clubOpen?clubDrawer():'')+(S.search?searchModal():'')+(S.pop?popupModal():'')}
 main=main.replace(/₼-(?=[a-zəüöığşç])/g,'₼\u2011').replace(/Club-(?=[a-zəüöığşç])/g,'Club\u2011');app.innerHTML=main;if(!keepScroll)window.scrollTo(0,0);
 {const o=seg[0]==='p'?pr(seg[1]):seg[0]==='qutu'?bx(seg[1]):null;document.title=isPanel?'bebiby — Panel':o?(o.n||loc(o,'n'))+' — bebiby':T_().title}
 reveal();if(S.search){const q=document.getElementById('sq');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}}}
function mbar(seg){const T=T_();if(seg[0]==='p'){const p=pr(seg[1]);if(!p)return '';return `<div class="mbar"><div style="flex:0 0 auto"><b class="price">${money(p.p)}</b><br><small class="mut">${D.settings.taksit?T.taksit:eta(S.city)}</small></div><button class="btn full" data-add="${p.id}" ${p.stock<=0?'disabled':''}>${T.add}</button></div>`}
 if(seg[0]==='qutu'){const b=bx(seg[1]);if(!b)return '';return `<div class="mbar"><div style="flex:0 0 auto"><b class="price">${money(b.p)}</b></div><a class="btn red full" href="#/hediyye/gonder/${b.id}">${T.sendBox}</a></div>`}return ''}
const rerender=()=>render(true);
window.addEventListener('hashchange',()=>{S.trackAuto=false;S.trackErr='';if(!(location.hash||'').startsWith('#/izle'))S.track=null;S.menu=false;S.cartOpen=false;S.clubOpen=false;S.search=false;S.qty=1;render()});
function addToCart(id,qty,src){const p=pr(id);if(!p||p.stock<=0)return;const c=S.ci[id]||0;const ex=D.cart.find(i=>i.t==='p'&&i.id===id&&(i.c||0)===c);
 if(ex)ex.q+=qty;else D.cart.push({t:'p',id,q:qty,c});save();const n=document.getElementById('cartN');if(n)n.textContent=cartN();
fly(src.closest('.pc')?src.closest('.pc').querySelector('.img'):document.querySelector('.gal-main'));toast(T_().added)}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a],[data-lang],[data-add],[data-buy],[data-fav],[data-slide],[data-ci],[data-q],[data-cq],[data-rm],[data-occ],[data-bud],[data-thumb],[data-tpl],[data-date],[data-time],[data-sq],[data-copy],[data-of],[data-pedit],[data-pdel],[data-smove],[data-sdel],[data-cdel]');
 if(!el){return}
 if(el.hasAttribute('data-stop')&&!el.dataset.a)return;
 const d=el.dataset;
 if(d.a){const stopper=e.target.closest('[data-stop]');if(stopper&&el.contains(stopper)&&el!==e.target.closest('[data-a]'))return;
  if(['closeCart','closeSearch','closePop','closeClub'].includes(d.a)&&stopper&&!e.target.closest('button[data-a],a[data-a]'))return;
  act(d.a,el,e);return}
 if(d.lang){D.lang=d.lang;save();rerender();return}
 if(d.add){e.preventDefault();addToCart(d.add,d.qty?S.qty:1,el);return}
 if(d.buy){addToCart(d.buy,S.qty,el);location.hash='#/sifaris';return}
 if(d.fav){const i=D.favs.indexOf(d.fav);i<0?D.favs.push(d.fav):D.favs.splice(i,1);save();if((location.hash||'').startsWith('#/sevimli')){rerender();return}el.setAttribute('aria-pressed',i<0);toast(i<0?W_().favAdd:W_().favDel);const n=document.getElementById('favN');if(n){n.textContent=favN();n.hidden=!favN()}return}
 if(d.slide){S.slide=+d.slide;setSlide();restartAuto();return}
 if(d.ci!==undefined){const id=(location.hash.split('/')[2]);S.ci[id]=+d.ci;rerender();return}
 if(d.q){S.qty=Math.max(1,Math.min(10,S.qty+(+d.q)));rerender();return}
 if(d.cq){const [k,v]=d.cq.split(':').map(Number);D.cart[k].q=Math.max(1,D.cart[k].q+v);save();rerender();return}
 if(d.rm){D.cart.splice(+d.rm,1);save();rerender();return}
 if(d.occ){S.occ=d.occ;rerender();return}
 if(d.bud){S.bud=+d.bud;rerender();return}
 if(d.thumb){const g=document.querySelector('.gal-main');g.innerHTML=el.innerHTML;document.querySelectorAll('[data-thumb]').forEach(b=>b.setAttribute('aria-current',b===el));return}
 if(d.tpl){S.gift.text=d.tpl;rerender();return}
 if(d.date){S.gift.date=d.date;rerender();return}
 if(d.time){S.gift.time=+d.time;rerender();return}
 if(d.sq){S.q=d.sq;rerender();return}
 if(d.copy){navigator.clipboard&&navigator.clipboard.writeText(d.copy).catch(()=>{});toast(T_().copied);return}
 if(d.of){S.of=d.of;rerender();return}
 if(d.pedit){S.edit=JSON.parse(JSON.stringify(pr(d.pedit)));rerender();return}
 if(d.pdel){const p=pr(d.pdel);if(confirmInline(el,'Silinsin?')){D.products=D.products.filter(x=>x.id!==d.pdel);save();toast(p.n+' silindi');rerender()}return}
 if(d.smove){const [i,v]=d.smove.split(':').map(Number);readSlides();const s=D.slides.splice(i,1)[0];D.slides.splice(i+v,0,s);save();rerender();return}
 if(d.sdel){readSlides();D.slides.splice(+d.sdel,1);save();rerender();return}
 if(d.cdel){D.codes.splice(+d.cdel,1);save();rerender();return}
});
function confirmInline(el,msg){if(el.dataset.sure){return true}el.dataset.sure=1;el.title=msg;el.style.background='#FCE9E4';toast(msg+' — təsdiq üçün bir daha basın');setTimeout(()=>{delete el.dataset.sure;el.style.background=''},3000);return false}
function act(a,el,e){const T=T_();
 switch(a){
 case'menu':S.menu=!S.menu;rerender();break;
 case'cart':S.cartOpen=true;rerender();setTimeout(()=>{const c=document.querySelector('.drawer [data-a=closeCart].ico');c&&c.focus()},50);break;
 case'closeCart':if(e.target===el||el.tagName!=='DIV'){S.cartOpen=false;rerender()}break;
 case'search':S.search=true;S.menu=false;rerender();break;
 case'closeSearch':if(e.target===el||el.tagName!=='DIV'){S.search=false;rerender()}break;
 case'openClub':S.clubOpen=true;S.clubTab=0;S.clubOpenItem=null;S.cartOpen=false;rerender();setTimeout(()=>{const c=document.querySelector('.cl-drawer .ico');c&&c.focus()},50);break;
 case'closeClub':if(e.target===el||el.tagName!=='DIV'){S.clubOpen=false;rerender()}break;
 case'saveClub':{const g=id=>document.getElementById(id);D.rewards.forEach(r=>{r.pts=Math.max(0,+g('rw_'+r.k).value||0);r.on=g('rwo_'+r.k).checked});D.redeems.forEach(r=>{r.cost=Math.max(1,+g('rc_'+r.k).value||r.cost);r.amt=Math.max(1,+g('ra_'+r.k).value||r.amt);r.on=g('rdo_'+r.k).checked});D.settings.ig=g('s_ig').value.trim()||D.settings.ig;save();toast('Club qaydaları yadda saxlandı');rerender();break}
 case'closePop':if(e.target===el||el.tagName!=='DIV'){S.pop=false;rerender()}break;
 case'toggleSignup':S.signup=!S.signup;rerender();break;
 case'logout':sb&&sb.auth.signOut();S.admin=false;S.noAccess=false;location.hash='#/panel';rerender();break;
 case'newOrder':S.newOrder=!S.newOrder;rerender();break;
 case'newProd':S.edit={id:'m'+Date.now().toString(36),n:'',p:29,old:0,stock:10,art:'muslin',bg:'crm',colors:['#F2E2CC'],badge:{az:'Yeni',ru:'Новинка',en:'New'},on:true,az:{sub:'',desc:''},ru:{sub:'',desc:''},en:{sub:'',desc:''}};rerender();break;
 case'cancelEdit':S.edit=null;rerender();break;
 case'saveEdit':{readEdit();const p=S.edit;if(!p.n.trim()){toast('Ad yazın');document.getElementById('e_n').focus();break}const i=D.products.findIndex(x=>x.id===p.id);if(i<0)D.products.push(p);else D.products[i]=p;save();S.edit=null;toast('Yadda saxlandı — mağazada görünür');rerender();break}
 case'rmImg':readEdit();delete S.edit.img;rerender();break;
 case'saveBoxes':D.boxes.forEach((b,i)=>{const g=id=>document.getElementById(id);b.p=+g('b_p'+i).value||b.p;LANGS.forEach(l=>{b[l]=b[l]||{n:'',occ:'',inside:[],story:''};b[l].n=g('b_n'+l+i).value;b[l].inside=g('b_i'+l+i).value.split('\n').map(s=>s.trim()).filter(Boolean)})});save();toast('Qutular yadda saxlandı');rerender();break;
 case'addSlide':readSlides();D.slides.push({id:'s'+Date.now(),kind:'home',on:true,l1:'#/kolleksiya',l2:'#/hediyye',az:{h:'Başlıq',lead:'Mətn',c1:'Bax',c2:'Hədiyyə qutuları'},ru:{h:'Заголовок',lead:'Текст',c1:'Смотреть',c2:'Подарочные коробки'},en:{h:'Heading',lead:'Text',c1:'Shop',c2:'Gift boxes'}});save();rerender();break;
 case'saveVitrin':readSlides();LANGS.forEach(l=>D.bar[l]=document.getElementById('bar_'+l).value);save();toast('Vitrin yeniləndi');rerender();break;
 case'savePop':case'testPop':{const g=id=>document.getElementById(id);const P=D.popup;P.on=g('pu_on').checked;P.delay=+g('pu_d').value||0;P.code=g('pu_c').value.trim().toUpperCase()||P.code;P.pct=+g('pu_p').value||P.pct;LANGS.forEach(l=>{P[l]=P[l]||{};['t','x','b'].forEach(k=>P[l][k]=g('pu'+l+k).value)});
  if(!D.codes.find(c=>c.c===P.code))D.codes.push({c:P.code,pct:P.pct,on:true,used:0});save();
  if(a==='testPop'){location.hash='#/';setTimeout(()=>{S.pop=true;S.popDone=false;rerender()},300)}else{toast('Pop-up yadda saxlandı');rerender()}break}
 case'copyUtm':{const v=document.getElementById('u_out').value;navigator.clipboard&&navigator.clipboard.writeText(v).catch(()=>{});toast('Link kopyalandı');break}
 case'remind':toast('WhatsApp xatırlatması hazırlandı');break;
 case'saveRev':D.reviews.forEach((r,i)=>{r.text=document.getElementById('rv'+i).value.trim();r.on=document.querySelector(`[data-ron="${i}"]`).checked});save();toast('Rəylər yeniləndi');rerender();break;
 case'saveSet':{const g=id=>document.getElementById(id),s=D.settings;s.wa=g('s_wa').value.replace(/\D/g,'')||s.wa;Object.keys(s.fees).forEach(k=>s.fees[k]=+g('f_'+k).value||0);s.free=+g('s_free').value||0;s.cut=Math.min(24,Math.max(0,+g('s_cut').value||0));s.off=(g('s_off').value.match(/\d{4}-\d{2}-\d{2}/g)||[]);['cod','card','taksit','waOrder'].forEach(k=>s[k]=g('pm_'+k).checked);if(!PAYS().length){s.cod=true;toast('Ən azı bir ödəniş üsulu açıq qalmalıdır')}save();toast('Ayarlar yadda saxlandı');rerender();break}
 }}
function readEdit(){const p=S.edit,g=id=>document.getElementById(id);if(!g('e_n'))return;p.n=g('e_n').value;p.p=+g('e_p').value||0;p.old=+g('e_old').value||0;p.stock=Math.max(0,parseInt(g('e_s').value)||0);p.badge={};LANGS.forEach(l=>{p.badge[l]=g('e_b'+l).value;p[l]={sub:g('e_s'+l).value,desc:g('e_d'+l).value}});p.art=g('e_a').value;p.bg=g('e_bg').value;const cols=[...document.querySelectorAll('[data-col]:checked')].map(x=>x.value);p.colors=cols.length?cols:['#F2E2CC']}
function readSlides(){D.slides.forEach((s,i)=>{const g=id=>document.getElementById(id);if(!g('sk'+i))return;s.kind=g('sk'+i).value;s.on=g('so'+i).checked;s.l1=g('sl1'+i).value;s.l2=g('sl2'+i).value;LANGS.forEach(l=>{s[l]=s[l]||{};['h','lead','c1','c2'].forEach(k=>s[l][k]=g(`s${i}${l}${k}`).value)})})}
document.addEventListener('input',e=>{const el=e.target;
 if(el.id==='sq'){S.q=el.value;const box=document.getElementById('sres');const tmp=document.createElement('div');tmp.innerHTML=searchModal();box.innerHTML=tmp.querySelector('#sres').innerHTML;return}
 if(el.dataset.g&&S.gift){S.gift[el.dataset.g]=el.type==='checkbox'?el.checked:el.value;const pv=document.getElementById('cprev');if(pv)pv.textContent=S.gift.text+(S.gift.from?`\n\n— ${S.gift.from}`:'');const c=document.getElementById('gtc');if(c)c.textContent=S.gift.text.length+'/160';return}
 if(el.closest('#ef')){readEdit();document.getElementById('eprev').innerHTML=pcardPreview(S.edit);return}
 if(el.dataset.utm!==undefined){const base=location.href.split('#')[0].split('?')[0];document.getElementById('u_out').value=`${base}?utm_source=${document.getElementById('u_s').value}&utm_campaign=${encodeURIComponent(document.getElementById('u_c').value.trim()||'kampaniya')}${document.getElementById('u_p').value}`;return}
 if(el.form&&el.form.dataset.f==='checkout'){S.form=S.form||{};S.form[el.id]=el.value}});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset.city!==undefined){S.city=el.value;rerender();return}
 if(el.name==='pay'){S.pay=el.value;rerender();return}
 if(el.name==='where'){S.gift.where=el.value;rerender();return}
 if(el.name==='gpay'){S.gift.pay=el.value;return}
 if(el.dataset.g==='surprise'){S.gift.surprise=el.checked;return}
 if(el.dataset.g==='hosp'){S.gift.hosp=el.value;return}
 if(el.dataset.ost){const o=D.orders.find(x=>x.no==el.dataset.ost);o.st=el.value;save();toast('#'+o.no+' — '+ST[o.st][0]);return}
 if(el.dataset.pon){pr(el.dataset.pon).on=el.checked;save();toast(el.checked?'Satışa çıxarıldı':'Satışdan çıxarıldı');return}
 if(el.dataset.bon!==undefined){D.boxes[+el.dataset.bon].on=el.checked;save();return}
 if(el.dataset.con!==undefined){D.codes[+el.dataset.con].on=el.checked;save();return}
 if(el.id==='e_img'&&el.files[0]){const f=el.files[0];if(f.size>5e6){toast('Foto 5 MB-dan kiçik olsun');return}readEdit();toast('Yüklənir…');const path='products/'+S.edit.id+'-'+Date.now()+'.'+(f.name.split('.').pop()||'jpg').toLowerCase();sb.storage.from('media').upload(path,f,{upsert:true,contentType:f.type}).then(({error})=>{if(error){toast('Yüklənmədi: '+error.message);return}S.edit.img=sb.storage.from('media').getPublicUrl(path).data.publicUrl;toast('Foto yükləndi');rerender()});return}
 if(el.closest('#ef')){readEdit();document.getElementById('eprev').innerHTML=pcardPreview(S.edit)}});
document.addEventListener('submit',e=>{const f=e.target,k=f.dataset.f;if(!k)return;e.preventDefault();const T=T_();
 if(k==='nl'){toast(T.nlOk);f.reset();return}
 if(k==='promo'){const v=f.querySelector('input').value.trim().toUpperCase();if(!v)return;rpc('check_code',{p_code:v,p_tel:D.me?D.me.tel:null}).then(c=>{if(c&&(c.pct||c.amt)){S.promo=c.amt?{c:c.c,amt:+c.amt}:{c:c.c,pct:c.pct};toast(c.amt?'−'+money(+c.amt):T.promoOk(c.pct))}else{S.promo=null;toast(T.promoBad)}rerender()}).catch(e=>toast(errText(e)));return}
 if(k==='login'){const em=f.querySelector('#lg_e').value.trim(),pw=f.querySelector('#lg_p').value;const b=f.querySelector('button[type=submit]');b.disabled=true;
  (S.signup?sb.auth.signUp({email:em,password:pw}):sb.auth.signInWithPassword({email:em,password:pw})).then(({data,error})=>{b.disabled=false;if(error){toast(/Invalid login/.test(error.message)?'E-poçt və ya şifrə səhvdir':/not confirmed/i.test(error.message)?'Bu e-poçtun panelə icazəsi yoxdur':error.message);return}
   if(data.session)adminLoad(data.session);else toast('Bu e-poçtun panelə icazəsi yoxdur')});return}
 if(k==='checkout'){S.form=S.form||{};['name','tel','addr','note'].forEach(id=>S.form[id]=f.querySelector('#'+id).value);if(!validate(f,['name','tel','addr']))return;placeOrder({name:S.form.name,tel:S.form.tel,addr:S.form.addr,note:S.form.note});return}
 if(k==='gift'){const st=+f.dataset.step,g=S.gift;
  if(st===2){if(!validate(f,['gto','gtt',g.where==='hosp'?'':'ga'].filter(Boolean)))return;if(g.where==='hosp'&&!g.hosp){const s=f.querySelector('#gh');s.parentElement.querySelector('.err').hidden=false;s.focus();return}}
  if(st===1&&!g.text.trim()){f.querySelector('#gt').focus();return}
  if(st<3){location.hash=`#/hediyye/gonder/${g.id}/${st+1}`;return}
  if(!validate(f,['gn','gy']))return;
  const keep=D.cart;D.cart=[{t:'box',id:g.id,q:1}];S.city='baku';const pay=g.pay;S.pay=pay;
  const gift={to:g.to,toTel:g.toTel,where:g.where,hosp:g.hosp,addr:g.addr,surprise:g.surprise,date:g.date==='pick'?g.day:g.date,time:T.times[g.time],text:g.text,from:g.from};
  placeOrder({name:g.name,tel:g.tel,addr:g.where==='hosp'?g.hosp:g.addr,gift}).then(ok=>{if(ok){D.cart=keep;save()}else{D.cart=keep}});return}
 
 if(k==='pop'){const v=f.querySelector('input').value.trim();if(v.replace(/\D/g,'').length<9){toast(T.telBad);return}joinClub(v).then(()=>{S.popDone=true;rerender()});return}
 if(k==='neworder'){const g=id=>document.getElementById(id);const [t,id]=g('no_item').value.split(':');const q=Math.max(1,+g('no_q').value||1);const o=t==='p'?pr(id):bx(id);const sub=o.p*q,ship=sub>=D.settings.free?0:D.settings.fees.baku;
  const no='…';D.orders.unshift({local:true,no:'new'+Date.now(),d:today(),name:g('no_name').value,tel:g('no_tel').value,addr:g('no_addr').value,city:'baku',items:[{t,id,q}],sub,ship,disc:0,tot:sub+ship,pay:g('no_pay').value,st:'ok',src:'whatsapp'});
  if(t==='p')o.stock=Math.max(0,o.stock-q);S.newOrder=false;save();syncing&&syncing.then(rerender);rerender();return}
 if(k==='code'){const c=document.getElementById('nc').value.trim().toUpperCase().replace(/\s/g,'');if(!c)return;if(D.codes.find(x=>x.c===c)){toast('Bu kod artıq var');return}D.codes.push({c,pct:Math.min(90,Math.max(1,+document.getElementById('ncp').value||10)),on:true,used:0});save();rerender();return}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(S.cartOpen||S.search||S.pop||S.clubOpen){S.cartOpen=S.search=S.pop=S.clubOpen=false;rerender()}}});
/* slider */
function setSlide(){document.querySelectorAll('.slide').forEach((s,i)=>{s.setAttribute('aria-hidden',i!==S.slide);if(i!==S.slide)s.setAttribute('inert','');else s.removeAttribute('inert')});document.querySelectorAll('[data-slide]').forEach((b,i)=>b.setAttribute('aria-current',i===S.slide))}
let auto;function restartAuto(){clearInterval(auto);auto=setInterval(()=>{if(document.hidden||!document.querySelector('.slide'))return;const h=document.querySelector('.hero .band');if(h&&h.matches(':hover'))return;S.slide=(S.slide+1)%activeSlides().length;setSlide()},6500)}
/* boot */
LOGO=LOGO_SVG;render();restartAuto();setTimeout(load3d,50);trackVisit();loadContent();adminInit();
if(sb)sb.auth.onAuthStateChange((ev,sess)=>{if(ev==='SIGNED_IN'&&sess&&!S.admin)adminLoad(sess);if(ev==='SIGNED_OUT'){S.admin=false;rerender()}});
function tryPop(){if(!D.popup.on||sessionStorage.getItem('bb-pop'))return;const h=location.hash||'#/';
 if(/^#\/(panel|sifaris|ok|hediyye\/gonder)/.test(h)||S.cartOpen||S.search||document.activeElement&&document.activeElement.matches('input,textarea,select')){setTimeout(tryPop,4000);return}
 sessionStorage.setItem('bb-pop',1);S.pop=true;S.popDone=false;rerender()}
setTimeout(tryPop,D.popup.delay*1000);
