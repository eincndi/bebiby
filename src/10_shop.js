/* ================= favourites, delivery dates, product reviews, questions ================= */
const WX={
az:{fav:'Sevimlilər',favE:'Hələ heç nə seçməmisiniz.',favS:'Modelin üzərindəki ürəyə basın, burada saxlayaq.',favAdd:'Sevimlilərə əlavə olundu',favDel:'Sevimlilərdən silindi',share:'Paylaş',shared:'Link kopyalandı',
 tom:'Sabah',dDate:'Çatdırılma tarixi',to:'Çatdırılma',dFee:(f,n)=>`Çatdırılma ${f}, ${n}-dan yuxarı sifarişə pulsuz`,dFree:'Bu sifarişə çatdırılma pulsuzdur',dCart:'Səbətinizlə birlikdə çatdırılma pulsuz olur',
 rev:'Alanların rəyi',revN:n=>`${n} rəy`,revE:'Bu model üçün hələ rəy yoxdur. Rəyi yalnız sifarişi çatdırılmış alıcılar yaza bilir.',write:'Rəy yaz',all:'Hamısını göstər',bought:'Alıb',
 qa:'Sual-cavab',qaE:'Sualınız var? Yazın, cavabı həm WhatsApp-a göndərək, həm də burada paylaşaq.',ask:'Sual ver',qPh:'Məsələn: qayışlar neçə yaşa qədər uzanır?',name:'Adınız',tel:'WhatsApp nömrəniz',telN:'Nömrəniz saytda görünmür.',send:'Göndər',qOk:'Sualınız gəldi. Cavabı WhatsApp-a yazacağıq.',ans:'bebiby',
 rH:'Rəyinizi yazın',rS:'Sifariş nömrəsini və sifarişdəki telefonu daxil edin.',rFind:'Davam et',rNot:'Sifariş çatdırılandan sonra rəy yaza bilərsiniz.',rStars:'Neçə ulduz verirsiniz?',rTxt:'Nə xoşunuza gəldi? Nə yaxşı ola bilərdi?',rPhoto:'Şəkil əlavə et (istəyə görə)',rOk:'Təşəkkürlər! Rəyiniz yoxlanandan sonra saytda görünəcək.',rPts:n=>`İlk rəyinizə ${n} bal yazılır.`,
 err:{order:'Bu nömrə və telefonla sifariş tapılmadı.',notyet:'Sifariş hələ çatdırılmayıb.',dup:'Bu məhsula artıq rəy yazmısınız.',limit:'Çox cəhd oldu. Bir saat sonra yenidən yoxlayın.',stars:'Ulduz seçin.'}},
ru:{fav:'Избранное',favE:'Вы пока ничего не выбрали.',favS:'Нажмите на сердечко у модели, и она сохранится здесь.',favAdd:'Добавлено в избранное',favDel:'Удалено из избранного',share:'Поделиться',shared:'Ссылка скопирована',
 tom:'Завтра',dDate:'Дата доставки',to:'Доставка',dFee:(f,n)=>`Доставка ${f}, бесплатно при заказе от ${n}`,dFree:'Доставка этого заказа бесплатна',dCart:'Вместе с корзиной доставка станет бесплатной',
 rev:'Отзывы покупателей',revN:n=>`Отзывов: ${n}`,revE:'На эту модель пока нет отзывов. Их могут оставить только покупатели, получившие заказ.',write:'Написать отзыв',all:'Показать все',bought:'Покупка подтверждена',
 qa:'Вопросы и ответы',qaE:'Есть вопрос? Напишите: ответим в WhatsApp и опубликуем ответ здесь.',ask:'Задать вопрос',qPh:'Например: до какого возраста хватает ремешков?',name:'Ваше имя',tel:'Номер WhatsApp',telN:'Номер на сайте не показываем.',send:'Отправить',qOk:'Вопрос получен. Ответим в WhatsApp.',ans:'bebiby',
 rH:'Ваш отзыв',rS:'Введите номер заказа и телефон, указанный в заказе.',rFind:'Продолжить',rNot:'Оставить отзыв можно после доставки заказа.',rStars:'Сколько звёзд?',rTxt:'Что понравилось? Что можно улучшить?',rPhoto:'Добавить фото (необязательно)',rOk:'Спасибо! Отзыв появится на сайте после проверки.',rPts:n=>`За первый отзыв начислим ${n} баллов.`,
 err:{order:'Заказ с таким номером и телефоном не найден.',notyet:'Заказ ещё не доставлен.',dup:'Вы уже оставили отзыв на этот товар.',limit:'Слишком много попыток. Попробуйте через час.',stars:'Выберите количество звёзд.'}},
en:{fav:'Favourites',favE:'You haven’t saved anything yet.',favS:'Tap the heart on a design and we’ll keep it here.',favAdd:'Added to favourites',favDel:'Removed from favourites',share:'Share',shared:'Link copied',
 tom:'Tomorrow',dDate:'Delivery date',to:'Delivery',dFee:(f,n)=>`Delivery ${f}, free on orders over ${n}`,dFree:'Free delivery on this order',dCart:'Free delivery together with your bag',
 rev:'Customer reviews',revN:n=>n===1?'1 review':`${n} reviews`,revE:'No reviews for this design yet. Only customers whose order has been delivered can write one.',write:'Write a review',all:'Show all',bought:'Verified buyer',
 qa:'Questions and answers',qaE:'Got a question? We’ll reply on WhatsApp and share the answer here.',ask:'Ask a question',qPh:'For example: up to what age do the straps fit?',name:'Your name',tel:'WhatsApp number',telN:'Your number isn’t shown on the site.',send:'Send',qOk:'We’ve got your question. We’ll reply on WhatsApp.',ans:'bebiby',
 rH:'Write your review',rS:'Enter your order number and the phone number on the order.',rFind:'Continue',rNot:'You can write a review once the order has been delivered.',rStars:'How many stars?',rTxt:'What did you like? What could be better?',rPhoto:'Add a photo (optional)',rOk:'Thank you! Your review will appear once we’ve checked it.',rPts:n=>`Your first review earns ${n} points.`,
 err:{order:'No order found with this number and phone.',notyet:'This order hasn’t been delivered yet.',dup:'You’ve already reviewed this item.',limit:'Too many attempts. Try again in an hour.',stars:'Choose a star rating.'}}};
/* card + instalments stay off until a payment gateway is connected; then set GATEWAY to true */
const GATEWAY=false;
function payGate(){if(!GATEWAY){D.settings.card=false;D.settings.taksit=false}}
payGate();
const W_=()=>WX[L()]||WX.az;
const UGC=SB_URL+'/storage/v1/object/public/ugc/';
/* instalments are only mentioned while the option is on */
const TAKS=/taksit|рассрочк|interest-free|instal/i;
const barTxt=()=>String(lv(D.bar)||'').split(/\s*·\s*/).filter(x=>D.settings.taksit||!TAKS.test(x)).join(' · ');
const trustL=()=>T_().trust.filter(x=>D.settings.taksit||!TAKS.test(x));

/* ---------- favourites ---------- */
const favP=()=>D.favs.map(pr).filter(p=>p&&p.on);
const favN=()=>favP().length;
function viewFavs(){const W=W_(),l=favP();return `<section class="w" style="padding-top:40px"><div class="crumb"><a href="#/">${T_().home}</a> / ${W.fav}</div><h1 style="font-size:48px;margin:14px 0 28px">${W.fav}</h1>${l.length?`<div class="grid4">${l.map(pcard).join('')}</div>`:`<div class="card fav-e"><span>${ic('heart',34)}</span><b>${W.favE}</b><p class="mut">${W.favS}</p><a class="btn" href="#/kolleksiya">${T_().goShop}</a></div>`}</section>`}

/* ---------- delivery date (Baku time) ---------- */
const MONF={az:['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
function etaDays(city,now=Date.now()){const n=new Date(now+4*36e5),off=D.settings.off||[],cut=D.settings.cut??18;const day=k=>new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+k));
 const isOff=k=>off.includes(day(k).toISOString().slice(0,10));let k=n.getUTCHours()>=cut?1:0;while(isOff(k))k++;
 const step=m=>{let j=k;while(m>0){j++;if(!isOff(j))m--}return j};return city==='baku'?[step(1)]:[step(2),step(4)]}
function eta(city,now=Date.now()){const n=new Date(now+4*36e5),M=MONF[L()],e=etaDays(city,now).map(k=>({k,d:new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()+k))}));
 const f=x=>`${x.d.getUTCDate()} ${M[x.d.getUTCMonth()]}`;if(e.length===1)return (e[0].k===1?W_().tom+', ':'')+f(e[0]);
 return e[0].d.getUTCMonth()===e[1].d.getUTCMonth()?`${e[0].d.getUTCDate()}–${f(e[1])}`:`${f(e[0])} – ${f(e[1])}`}
function dlvBox(sum,box){const W=W_(),T=T_(),s=D.settings,city=box?'baku':S.city,cart=D.cart.reduce((a,i)=>a+itemPrice(i)*i.q,0);
 const note=sum>=s.free?W.dFree:!box&&cart&&cart+sum>=s.free?W.dCart:W.dFee(money(s.fees[city]??3),money(s.free));
 return `<div class="dlv"><span class="dlv-i">${ic('truck',22)}</span><div><b>${etaDays(city).join()==='1'?'':W.to+': '}${eta(city)}</b><small>${note}</small></div>${box?`<span class="mut dlv-c">${T.cities.baku}</span>`:`<label class="sr" for="dcity">${T.city}</label><select id="dcity" data-city>${Object.keys(T.cities).map(c=>`<option value="${c}" ${city===c?'selected':''}>${T.cities[c]}</option>`).join('')}</select>`}</div>`}

/* ---------- reviews ---------- */
const stat=id=>(D.stats||{})[id];
const num1=x=>(+x).toFixed(1).replace('.',L()==='en'?'.':',');
const starRow=(v,s=16)=>`<span class="srow" style="--v:${(+v/5*100).toFixed(0)}%;--s:${s}px" role="img" aria-label="${num1(v)}/5"><i>${stars5(s)}</i><i>${stars5(s)}</i></span>`;
const stars5=s=>Array(5).fill(`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC.star}</svg>`).join('');
const rateMini=id=>{const r=stat(id);return r?`<span class="rmini">${starRow(r.a,14)}<b>${num1(r.a)}</b> <span class="mut">(${r.n})</span></span>`:Object.keys(D.stats||{}).length?'<span class="rmini" aria-hidden="true"></span>':''};
const rateTop=id=>{const r=stat(id);return r?`<button class="rtop" type="button" data-jump="revs">${starRow(r.a,17)}<b>${num1(r.a)}</b><span>${W_().revN(r.n)}</span></button>`:''};
const rvPts=()=>{const r=typeof rw==='function'&&rw('review');return r&&r.on&&!(D.me&&D.me.done&&D.me.done.review)?r.pts:0};
const rvName=x=>x.pid?gName(pr(x.pid)?'p':'box',x.pid):'';
const rvCard=(x,item)=>`<figure class="rv"><figcaption><b>${esc(x.name)}</b>${x.stars?starRow(x.stars,14):''}<small class="mut">${W_().bought}${x.city?' · '+esc(T_().cities[x.city]||x.city):''}${item&&x.pid?' · '+esc(rvName(x)):''}</small></figcaption>${x.text||x.body?`<blockquote>${esc(x.text||x.body)}</blockquote>`:''}${x.photo?`<a href="${UGC+esc(x.photo)}" target="_blank" rel="noopener"><img src="${UGC+esc(x.photo)}" alt="" loading="lazy"></a>`:''}</figure>`;
function reviewsBlock(){const T=T_(),r=(D.reviews||[]).filter(x=>x.on&&x.text&&x.stars).slice(0,6);if(!r.length)return '';const a=Object.values(D.stats||{}),n=a.reduce((s,x)=>s+x.n,0),v=n?a.reduce((s,x)=>s+x.a*x.n,0)/n:0;
 return `<section class="w sec"><div class="sec-h"><div><h2>${T.revH}</h2>${n?`<div class="rtop" style="margin-top:10px">${starRow(v,18)}<b>${num1(v)}</b><span>${W_().revN(n)}</span></div>`:''}</div></div><div class="grid3">${r.map(x=>`<div class="rev reveal">${rvCard(x,true)}</div>`).join('')}</div></section>`}
function talkBlock(id){const W=W_(),r=stat(id);const rv=got('rv:'+id),qs=got('qa:'+id);
 if(rv===undefined)load('rv:'+id,async()=>{if(!sb)return [];const {data,error}=await sb.from('reviews').select('id,name,city,body,pid,stars,photo').eq('shown',true).eq('pid',id).order('created_at',{ascending:false}).limit(50);if(error)throw error;return data});
 if(qs===undefined)load('qa:'+id,()=>rpc('question_list',{p_pid:id}));
 const R=Array.isArray(rv)?rv:[],Q=Array.isArray(qs)?qs:[],open=S.talk||{};
 const dist=[5,4,3,2,1].map(s=>[s,R.filter(x=>x.stars===s).length]);
 return `<section class="w sec"><div class="talk"><div class="pcard" id="revs"><div class="talk-h"><h2>${W.rev}</h2><a class="btn line sm" href="#/rey">${W.write}</a></div>
${r&&R.length?`<div class="rsum"><div><b>${num1(r.a)}</b>${starRow(r.a,18)}<small class="mut">${W.revN(r.n)}</small></div><ul>${dist.map(([s,n])=>`<li><span>${s}</span><i><u style="width:${Math.round(n/R.length*100)}%"></u></i><span>${n}</span></li>`).join('')}</ul></div>${R.slice(0,open.r?50:3).map(x=>rvCard(x)).join('')}${R.length>3&&!open.r?`<button class="btn line sm" type="button" data-talk="r">${W.all} (${R.length})</button>`:''}`:`<p class="mut">${W.revE}</p>`}</div>
<div class="pcard" id="qas"><div class="talk-h"><h2>${W.qa}</h2>${open.ask||S.qDone===id?'':`<button class="btn line sm" type="button" data-talk="ask">${W.ask}</button>`}</div>
${S.qDone===id?`<p class="gr-ok">✓ ${W.qOk}</p>`:open.ask?`<form data-f="ask" data-id="${esc(id)}" class="askf"><label for="q_q">${W.ask}</label><textarea class="inp" id="q_q" required minlength="5" maxlength="500" placeholder="${W.qPh}"></textarea><div class="two"><div><label for="q_n">${W.name}</label><input class="inp" id="q_n" required maxlength="40" autocomplete="given-name"></div><div><label for="q_t">${W.tel}</label><input class="inp" id="q_t" type="tel" required placeholder="+994" autocomplete="tel"></div></div><small class="mut">${W.telN}</small><button class="btn" type="submit">${W.send}</button></form>`:''}
${Q.length?Q.slice(0,open.q?30:4).map(x=>`<div class="qa"><p><b>${esc(x.q)}</b> <small class="mut">${esc(x.name)}</small></p><p class="qa-a"><span>${W.ans}</span>${esc(x.a)}</p></div>`).join('')+(Q.length>4&&!open.q?`<button class="btn line sm" type="button" data-talk="q">${W.all} (${Q.length})</button>`:''):open.ask||S.qDone===id?'':`<p class="mut">${W.qaE}</p>`}</div></div></section>`}
const PRE_PAGES=['melek','astronavt','ari','kepenek','bayqus','fil','aslan','panda','xos','qirx','dis','ad'];
const shareUrl=id=>SITE+(PRE_PAGES.includes(id)?'p/'+id:pr(id)?'#/p/'+id:'#/qutu/'+id);
const shareBtn=(id,n)=>`<button class="shr" type="button" data-share="${esc(id)}" data-n="${esc(n)}">${ic('link',18)} ${W_().share}</button>`;
const _vp10=viewProduct;viewProduct=function(id){let h=_vp10(id);const p=pr(id);if(!p||!p.on)return h;
 h=h.replace('<ul class="facts">',shareBtn(id,p.n)+'<ul class="facts">');const i=h.indexOf('</section>')+10;return h.slice(0,i)+talkBlock(id)+h.slice(i)};
const _vb10=viewBox;viewBox=function(id){let h=_vb10(id);const b=bx(id);if(!b)return h;
 h=h.replace('<ul class="facts"',shareBtn(id,loc(b,'n'))+'<ul class="facts"');const i=h.indexOf('</section>')+10;return h.slice(0,i)+talkBlock(id)+h.slice(i)};

/* ---------- write a review: #/rey/:no ---------- */
function viewReview(no){const W=W_(),K=K_();const o=S.rvO;S.rvDone=S.rvDone||{};
 const mine=(D.myOrders||[]);const f=S.rvF||{no:no||'',tel:(mine.find(x=>x.no==no)||mine[0]||{}).tel||(D.me&&D.me.tel)||(S.trackForm&&S.trackForm.tel)||''};
 if(no&&f.no!=no&&!S.rvF)f.no=no;
 if(no&&!(o&&o.no==no)&&S.rvAuto!==no&&f.tel){S.rvAuto=no;setTimeout(()=>findRv(no,f.tel),0)}
 const tel=f.tel?'+'+String(f.tel).replace(/\D/g,''):'+994 ';
 const head=`<h1>${W.rH}</h1>`;
 if(!o||(no&&o.no!=no))return `<section class="w gr-page gr-narrow">${head}<p class="lead">${W.rS}</p><form class="pcard gr-card" data-f="rvfind"><div class="gr-2"><label>${K.no}<input id="rf_no" inputmode="numeric" required value="${esc(no||f.no||'')}" placeholder="${K.orderNoPh}"></label><label>${K.tel}<input id="rf_tel" type="tel" required value="${esc(tel)}"></label></div>${S.rvErr?`<p style="color:var(--red);font-weight:700;margin:0">${S.rvErr}</p>`:''}<button class="btn full" type="submit">${W.rFind}</button></form></section>`;
 if(o.status!=='done')return `<section class="w gr-page gr-narrow">${head}<div class="pcard gr-card"><p style="margin:0"><b>#${o.no}</b> · ${K.st[o.status]||''}. ${W.rNot}</p><a class="btn line" href="#/izle/${o.no}">${K.track}</a></div></section>`;
 const ids=[...new Map((o.items||[]).map(i=>[i.id,i])).values()].filter(i=>gItem(i.t,i.id));
 return `<section class="w gr-page gr-narrow">${head}${rvPts()?`<p class="lead">${W.rPts(rvPts())}</p>`:''}${ids.map(i=>{const d=S.rvDone[o.no+':'+i.id];return `<div class="pcard gr-card"><div class="gr-item rv-it"><img src="${gImg(i.t,i.id)}" alt=""><b>${esc(gName(i.t,i.id))}</b></div>${d?`<p class="gr-ok" style="margin:0">✓ ${d}</p>`:`<form data-f="rvadd" data-id="${esc(i.id)}" class="rvf"><fieldset class="pick"><legend>${W.rStars}</legend><div>${[5,4,3,2,1].map(n=>`<input type="radio" name="st" id="st_${i.id}_${n}" value="${n}"><label for="st_${i.id}_${n}" aria-label="${n}/5"><svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${IC.star}</svg></label>`).join('')}</div></fieldset><label class="sr" for="tx_${i.id}">${W.rTxt}</label><textarea class="inp" id="tx_${i.id}" maxlength="800" placeholder="${W.rTxt}"></textarea><label class="btn line sm rv-ph">${ic('img',18)} <span>${W.rPhoto}</span><input type="file" accept="image/*" data-rvph hidden></label><button class="btn full" type="submit">${W.send}</button></form>`}</div>`}).join('')}</section>`}
async function findRv(no,tel){S.rvErr='';S.rvF={no,tel};try{const r=await rpc('order_track',{p_no:+no,p_tel:tel});if(r){S.rvO=r;S.rvTel=tel;if(!location.hash.startsWith('#/rey/'+r.no)){location.hash='#/rey/'+r.no;return}}else S.rvErr=W_().err.order}catch(e){S.rvErr=/limit/.test(e.message||'')?W_().err.limit:errText(e)}rerender()}
const _ca10=clubAction;clubAction=function(r){return r.k==='review'&&D.me&&D.me.key?`<div class="cl-act"><a class="btn sm" href="#/rey">${W_().write}</a></div>`:_ca10(r)};

document.addEventListener('click',async e=>{let el;
 if(el=e.target.closest('[data-talk]')){S.talk=Object.assign({},S.talk,{[el.dataset.talk]:1});if(el.dataset.talk==='ask')S.qDone=null;rerender();if(el.dataset.talk==='ask'){const q=document.getElementById('q_q');q&&q.focus()}return}
 if(el=e.target.closest('[data-jump]')){const x=document.getElementById(el.dataset.jump);x&&x.scrollIntoView({behavior:'smooth',block:'center'});return}
 if(el=e.target.closest('[data-share]')){const url=shareUrl(el.dataset.share);if(navigator.share){try{await navigator.share({title:el.dataset.n+' — bebiby',url});return}catch(x){if(x&&x.name==='AbortError')return}}try{await navigator.clipboard.writeText(url)}catch(x){}toast(W_().shared);return}
 if(el=e.target.closest('[data-qans]')){const id=+el.dataset.qans,a=document.getElementById('qa_'+id).value.trim();if(!a){toast('Cavabı yazın');return}const {error}=await sb.from('questions').update({a,hidden:false,answered:new Date().toISOString()}).eq('id',id);if(error){toast(error.message);return}toast('Cavab saytda görünür');afterQ();return}
 if(el=e.target.closest('[data-qhide]')){const {error}=await sb.from('questions').update({hidden:true}).eq('id',+el.dataset.qhide);if(error){toast(error.message);return}toast('Sual gizlədildi');afterQ();return}
},true);
async function afterQ(){delete S.gl['adm:qa'];const q=await sb.from('questions').select('id',{count:'exact',head:true}).is('a',null).eq('hidden',false);S.qn=q.count||0;rerender()}
window.addEventListener('hashchange',()=>{S.talk=null;S.qDone=null;if(!(location.hash||'').startsWith('#/rey')){S.rvO=null;S.rvF=null;S.rvErr='';S.rvAuto=null}});
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-rvph]')){const f=e.target.files[0];if(f)e.target.closest('label').querySelector('span').textContent='✓ '+f.name.slice(0,28)}});
document.addEventListener('submit',async e=>{const f=e.target,k=f.dataset.f;if(!['ask','rvfind','rvadd'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();const W=W_(),b=f.querySelector('[type=submit]');b.disabled=true;
 try{
 if(k==='ask'){await rpc('question_add',{p_pid:f.dataset.id,p_name:f.querySelector('#q_n').value,p_tel:f.querySelector('#q_t').value,p_q:f.querySelector('#q_q').value});S.talk=null;S.qDone=f.dataset.id;rerender();return}
 if(k==='rvfind'){S.rvO=null;await findRv(f.querySelector('#rf_no').value.replace(/\D/g,''),f.querySelector('#rf_tel').value);return}
 if(k==='rvadd'){const st=f.querySelector('input[name=st]:checked');if(!st){toast(W.err.stars);b.disabled=false;return}
  const file=f.querySelector('[data-rvph]').files[0];let photo=null;if(file){toast(G_().ugUp);const blob=await shrink(file);photo='ugc/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.jpg';const up=await sb.storage.from('ugc').upload(photo,blob,{contentType:'image/jpeg',upsert:false});if(up.error)throw up.error}
  const r=await rpc('review_add',{p_no:+S.rvO.no,p_tel:S.rvTel,p_pid:f.dataset.id,p_stars:+st.value,p_text:f.querySelector('textarea').value,p_photo:photo});
  if(r&&r.err&&r.err!=='dup'){toast(W.err[r.err]||W.err.order);b.disabled=false;return}
  S.rvDone[S.rvO.no+':'+f.dataset.id]=r.err?W.err.dup:W.rOk;if(r.pts){toast(R_().earned(r.pts));if(D.me){D.me.pts=(D.me.pts||0)+r.pts;D.me.done=Object.assign({},D.me.done,{review:1});save()}}rerender();return}
 }catch(err){toast(/limit/.test(err.message||'')?W.err.limit:errText(err));b.disabled=false}},true);

/* ---------- admin: questions + review requests on top of Bildirişlər ---------- */
const _leads10=pLeads;pLeads=function(){let v=got('adm:qa');if(v===undefined)load('adm:qa',async()=>{const {data,error}=await sb.from('questions').select('*').eq('hidden',false).order('created',{ascending:false}).limit(60);if(error)throw error;return data});
 const Q=Array.isArray(v)?[...v].sort((a,b)=>(a.a?1:0)-(b.a?1:0)):[];const nm=id=>gName(pr(id)?'p':'box',id);
 const has=new Set((D.reviews||[]).map(r=>r.order).filter(Boolean));const ask=(D.orders||[]).filter(o=>o.st==='done'&&!has.has(o.no)).slice(0,20);
 const sec=(h,s,b)=>`<div class="pcard" style="margin-bottom:18px"><h2 style="font-size:20px;margin:0 0 4px">${h}</h2><p class="mut" style="margin:0 0 14px;font-size:14px">${s}</p>${b}</div>`,none='<p class="mut" style="margin:0">Hələ yoxdur.</p>';
 const top=sec('Məhsul sualları','Cavab yazıb “Cavabla” basın: sual və cavab məhsulun səhifəsində görünür. Müştəriyə WhatsApp düyməsi ilə də göndərin.',Q.length?Q.map(q=>`<div class="q-adm"><div><b>${esc(q.q)}</b><br><small class="mut">${esc(nm(q.pid))} · ${esc(q.name)} · +${esc(q.tel)} · ${esc(String(q.created).slice(0,10))}</small>${q.a?'':' <span class="st" style="background:#FFF2DA;color:#8A5A00">Cavab gözləyir</span>'}</div><label class="sr" for="qa_${q.id}">Cavab</label><textarea class="inp" id="qa_${q.id}" placeholder="Cavabınız">${esc(q.a||'')}</textarea><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" data-qans="${q.id}">${q.a?'Yenilə':'Cavabla'}</button>${q.a?`<a class="btn line sm" target="_blank" rel="noopener" href="${waTo(q.tel,`Salam, ${q.name}! ${nm(q.pid)} haqqında sualınıza cavab: ${q.a}`)}">WhatsApp</a>`:''}<button class="btn line sm" data-qhide="${q.id}">Gizlət</button></div></div>`).join(''):none)
 +sec('Rəy istə','Çatdırılmış, amma hələ rəy yazılmamış sifarişlər. WhatsApp hazır mesaj və linklə açılır.',ask.length?`<table class="tbl"><tr><th>Sifariş</th><th>Müştəri</th><th>Tarix</th><th></th></tr>${ask.map(o=>`<tr><td>#${o.no}</td><td>${esc(o.name)}</td><td>${esc(o.d)}</td><td><a class="btn sm" target="_blank" rel="noopener" href="${waTo(o.tel,`Salam, ${String(o.name).split(' ')[0]}! bebiby sifarişiniz çatıb, ümid edirik bəyəndiniz. Bir dəqiqənizi ayırıb rəy yazsanız sevinərik${rw('review')&&rw('review').on?`, ilk rəyə ${rw('review').pts} bal veririk`:''}: ${SITE}#/rey/${o.no}`)}">WhatsApp</a></td></tr>`).join('')}</table>`:none);
 return _leads10().replace('</h1>','</h1>'+top)};
