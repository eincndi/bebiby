/* ================= growth features: registry, group gift, quiz, stock alerts, customer photos, milestones ================= */
const GX={
az:{regNav:'Körpə siyahısı',regH:'Körpə siyahısı',regS:'İstədiyiniz qoruyucuları və qutuları siyahıya əlavə edin, linki yaxınlarınıza göndərin. Hər kəs siyahıdan alır, eyni hədiyyə iki dəfə gəlmir.',
 regJoin:'Siyahı yaratmaq üçün əvvəlcə nömrənizlə Club-a qoşulun.',regJoinB:'Club-a qoşul',regBaby:'Körpənin adı',regDue:'Doğum tarixi (və ya gözlənilən)',regNote:'Yaxınlarınıza qısa qeyd',regPick:'Siyahıya nə əlavə edək?',
 regSave:'Siyahını yadda saxla',regSaved:'Siyahı yadda saxlanıldı',regShare:'Siyahının linki',regCopy:'Linki kopyala',regWa:'WhatsApp-da göndər',regWaMsg:'Körpəmiz üçün hədiyyə siyahısı:',regFor:'üçün körpə siyahısı',
 regGot:'alınıb',regFull:'Alınıb',regAdd:'Siyahıdan al',regNone:'Bu siyahı tapılmadı.',regEmpty:'Siyahıda hələ heç nə yoxdur.',regCart:'Səbətə əlavə olundu. Sifarişdən sonra siyahıda "alınıb" kimi görünəcək.',regDueL:'Doğum tarixi',
 grpB:'Dostlarla birlikdə al',grpH:'Birlikdə hədiyyə',grpS:'Bir neçə nəfər bir hədiyyəyə pul qoyur. Linki paylaşırsınız, hər kəs öz payı ilə qoşulur.',grpShares:'Neçə nəfərsiniz?',grpName:'Adınız',grpTel:'Telefon',grpMsg:'Qrupa qeyd (istəyə görə)',
 grpCreate:'Qrup yarat',grpEach:'nəfər başına',grpJoin:'Qrupa qoşul',grpJoined:'Siz qrupdasınız',grpFull:'Hamı qoşuldu',grpOpen:'Qoşulmaq üçün açıqdır',grpOf:'nəfər qoşulub',grpOrg:'Təşkilatçı',grpHow:'Hər kəs öz payını təşkilatçıya göndərir, sifarişi təşkilatçı verir. Qapıda və ya kartla ödəyə bilər.',
 grpOrder:'Sifarişi rəsmiləşdir',grpShare:'Qrupun linki',grpWaMsg:'Gəl birlikdə hədiyyə alaq:',grpNone:'Bu qrup tapılmadı.',grpErr:{full:'Qrup artıq doludur.',closed:'Qrup bağlanıb.',limit:'Çox cəhd oldu, bir az sonra yoxlayın.'},
 qzNav:'Hansı model?',qzH:'Hansı model uyğundur?',qzS:'3 sual, 30 saniyə.',qzQ:[['Körpə neçə aylıqdır?',['0–6 ay','6–12 ay','1–2 yaş','2 yaşdan böyük']],['Kim üçün alırsınız?',['Öz körpəm üçün','Hədiyyə üçün']],['Hansı üslub xoşunuza gəlir?',['Çəhrayı, incə','Ağ və ya mavi','Sarı, şən','Heyvanlar']]],
 qzRes:'Sizə uyğun modellər',qzBox:'Hədiyyə üçün bu qutu da yaxşıdır',qzAgain:'Yenidən başla',qzYoung:'Qoruyucu körpə oturmağa başlayanda lazım olur, adətən 6 aydan sonra. İndi hədiyyə qutusu daha uyğundur, qoruyucu sonra işə yarayacaq.',
 saH:'Gələndə xəbər verək',saS:'Bu model hazırda bitib. Nömrənizi yazın, gələn kimi WhatsApp-a yazaq.',saB:'Xəbər ver',saOk:'Gələn kimi xəbər verəcəyik.',
 ugH:'Real bebiby körpələri',ugS:'Müştərilərimizin göndərdiyi şəkillər.',ugB:'Şəkil paylaş, 20 bal qazan',ugJoin:'Şəkil göndərmək üçün Club-a qoşulun.',ugUp:'Yüklənir…',ugOk:'Şəkil göndərildi. Yoxladıqdan sonra saytda görünəcək və 20 bal hesabınıza yazılacaq.',ugEmpty:'Hələ şəkil yoxdur. İlk siz paylaşın.',
 msH:'Körpənin xüsusi günləri',msS:'Doğum tarixini yazın: 40 gün, 6 ay və 1 yaşdan əvvəl sizə xatırladaq və uyğun qutu təklif edək.',msB:'Yadda saxla',msNext:'Növbəti gün',msIn:'gün qalıb',msToday:'Bu gün',msK:{'40':'40 gün','6m':'6 ay','1y':'1 yaş','2y':'2 yaş'},msBox:{'40':'qirx','6m':'dis','1y':'ad','2y':'ad'},msSaved:'Yadda saxlanıldı',
 featH:'Hədiyyə almağın yeni yolları',feat:[['Hansı model?','3 sualla sizə uyğun qoruyucunu tapın.','Testə başla','#/test'],['Körpə siyahısı','Yaxınlarınız siyahıdan alsın, eyni hədiyyə iki dəfə gəlməsin.','Siyahı yarat','#/siyahi'],['Birlikdə al','Dostlarla bir hədiyyəyə pul qoyun.','Necə işləyir','#/qutu/qirx']]},
ru:{regNav:'Список малыша',regH:'Список малыша',regS:'Добавьте в список нужные защиты и коробки и отправьте ссылку близким. Каждый покупает из списка, и одинаковых подарков не будет.',
 regJoin:'Чтобы создать список, сначала вступите в Club по номеру телефона.',regJoinB:'Вступить в Club',regBaby:'Имя малыша',regDue:'Дата рождения (или ожидаемая)',regNote:'Короткая записка для близких',regPick:'Что добавить в список?',
 regSave:'Сохранить список',regSaved:'Список сохранён',regShare:'Ссылка на список',regCopy:'Скопировать ссылку',regWa:'Отправить в WhatsApp',regWaMsg:'Список подарков для нашего малыша:',regFor:': список малыша',
 regGot:'куплено',regFull:'Куплено',regAdd:'Купить из списка',regNone:'Список не найден.',regEmpty:'В списке пока ничего нет.',regCart:'Добавлено в корзину. После заказа в списке появится отметка «куплено».',regDueL:'Дата рождения',
 grpB:'Купить вместе с друзьями',grpH:'Подарок вскладчину',grpS:'Несколько человек скидываются на один подарок. Вы делитесь ссылкой, каждый присоединяется со своей долей.',grpShares:'Сколько вас?',grpName:'Ваше имя',grpTel:'Телефон',grpMsg:'Записка для группы (необязательно)',
 grpCreate:'Создать группу',grpEach:'с человека',grpJoin:'Присоединиться',grpJoined:'Вы в группе',grpFull:'Все присоединились',grpOpen:'Можно присоединиться',grpOf:'человек в группе',grpOrg:'Организатор',grpHow:'Каждый переводит свою долю организатору, заказ оформляет организатор. Оплатить можно при получении или картой.',
 grpOrder:'Оформить заказ',grpShare:'Ссылка на группу',grpWaMsg:'Давай купим подарок вместе:',grpNone:'Группа не найдена.',grpErr:{full:'Группа уже собрана.',closed:'Группа закрыта.',limit:'Слишком много попыток, попробуйте позже.'},
 qzNav:'Какая модель?',qzH:'Какая модель подойдёт?',qzS:'3 вопроса, 30 секунд.',qzQ:[['Сколько малышу?',['0–6 мес','6–12 мес','1–2 года','больше 2 лет']],['Для кого покупаете?',['Для своего малыша','В подарок']],['Какой стиль нравится?',['Розовый, нежный','Белый или голубой','Жёлтый, весёлый','Зверушки']]],
 qzRes:'Вам подойдут',qzBox:'Для подарка хороша и эта коробка',qzAgain:'Начать заново',qzYoung:'Защита нужна, когда малыш начинает садиться, обычно после 6 месяцев. Сейчас уместнее подарочная коробка, а защита пригодится позже.',
 saH:'Сообщим о поступлении',saS:'Эта модель закончилась. Оставьте номер, и мы напишем в WhatsApp, как только она появится.',saB:'Сообщить',saOk:'Сообщим, как только появится.',
 ugH:'Настоящие малыши bebiby',ugS:'Фото от наших покупателей.',ugB:'Поделиться фото, +20 баллов',ugJoin:'Чтобы отправить фото, вступите в Club.',ugUp:'Загрузка…',ugOk:'Фото отправлено. После проверки оно появится на сайте, а на счёт придут 20 баллов.',ugEmpty:'Фото пока нет. Будьте первыми.',
 msH:'Особые дни малыша',msS:'Укажите дату рождения: напомним перед 40 днями, 6 месяцами и годиком и подскажем подходящую коробку.',msB:'Сохранить',msNext:'Следующий праздник',msIn:'дн. осталось',msToday:'Сегодня',msK:{'40':'40 дней','6m':'6 месяцев','1y':'1 год','2y':'2 года'},msBox:{'40':'qirx','6m':'dis','1y':'ad','2y':'ad'},msSaved:'Сохранено',
 featH:'Новые способы дарить',feat:[['Какая модель?','Подберите защиту за 3 вопроса.','Пройти тест','#/test'],['Список малыша','Пусть близкие покупают по списку, без повторов.','Создать список','#/siyahi'],['Вскладчину','Скиньтесь с друзьями на один подарок.','Как это работает','#/qutu/qirx']]},
en:{regNav:'Baby registry',regH:'Baby registry',regS:'Add the protectors and boxes you’d like, then send the link to family. Everyone buys from the list, so no duplicate gifts.',
 regJoin:'To create a registry, first join Club with your phone number.',regJoinB:'Join Club',regBaby:'Baby’s name',regDue:'Birth date (or due date)',regNote:'A short note for family',regPick:'What should go on the list?',
 regSave:'Save registry',regSaved:'Registry saved',regShare:'Registry link',regCopy:'Copy link',regWa:'Send on WhatsApp',regWaMsg:'Gift registry for our baby:',regFor:'’s baby registry',
 regGot:'bought',regFull:'Bought',regAdd:'Buy from registry',regNone:'Registry not found.',regEmpty:'Nothing on the list yet.',regCart:'Added to cart. After you order, it will show as bought on the registry.',regDueL:'Birth date',
 grpB:'Buy together with friends',grpH:'Group gift',grpS:'A few people chip in for one gift. Share the link and everyone joins with their share.',grpShares:'How many of you?',grpName:'Your name',grpTel:'Phone',grpMsg:'Note for the group (optional)',
 grpCreate:'Create group',grpEach:'per person',grpJoin:'Join the group',grpJoined:'You’re in',grpFull:'Everyone’s in',grpOpen:'Open to join',grpOf:'joined',grpOrg:'Organiser',grpHow:'Everyone sends their share to the organiser, who places the order and can pay on delivery or by card.',
 grpOrder:'Place the order',grpShare:'Group link',grpWaMsg:'Let’s buy a gift together:',grpNone:'Group not found.',grpErr:{full:'The group is already full.',closed:'The group is closed.',limit:'Too many attempts, try again later.'},
 qzNav:'Which design?',qzH:'Which design fits?',qzS:'3 questions, 30 seconds.',qzQ:[['How old is the baby?',['0–6 months','6–12 months','1–2 years','Over 2']],['Who is it for?',['My own baby','A gift']],['Which style do you like?',['Pink and soft','White or blue','Yellow and cheerful','Animals']]],
 qzRes:'Designs for you',qzBox:'For a gift, this box works well too',qzAgain:'Start again',qzYoung:'A protector is needed once baby starts sitting up, usually after 6 months. A gift box fits better now; the protector will be useful later.',
 saH:'Tell me when it’s back',saS:'This design is sold out. Leave your number and we’ll message you on WhatsApp when it’s back.',saB:'Notify me',saOk:'We’ll let you know when it’s back.',
 ugH:'Real bebiby babies',ugS:'Photos from our customers.',ugB:'Share a photo, get 20 points',ugJoin:'Join Club to send a photo.',ugUp:'Uploading…',ugOk:'Photo sent. Once we check it, it will appear on the site and 20 points go to your account.',ugEmpty:'No photos yet. Be the first.',
 msH:'Baby’s special days',msS:'Add the birth date and we’ll remind you before 40 days, 6 months and the first birthday, with a box suggestion.',msB:'Save',msNext:'Next occasion',msIn:'days to go',msToday:'Today',msK:{'40':'40 days','6m':'6 months','1y':'1st birthday','2y':'2nd birthday'},msBox:{'40':'qirx','6m':'dis','1y':'ad','2y':'ad'},msSaved:'Saved',
 featH:'New ways to give',feat:[['Which design?','Find the right protector in 3 questions.','Take the quiz','#/test'],['Baby registry','Family buys from your list, no duplicates.','Create a registry','#/siyahi'],['Buy together','Chip in with friends for one gift.','How it works','#/qutu/qirx']]}};
const G_=()=>GX[L()]||GX.az;
const SITE='https://bebiby.vercel.app/';
const dOnly=x=>String(fmtDate(x)).split(',')[0];
const gItem=(t,id)=>t==='box'?bx(id):pr(id);
const gImg=(t,id)=>{const o=gItem(t,id);return o&&o.img?o.img:'/img/angel.webp'};
const gName=(t,id)=>{const o=gItem(t,id);return o?(t==='box'?loc(o,'n'):o.n):id};
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const shareRow=(link,msg)=>{const G=G_();return `<div class="gr-share"><input readonly value="${esc(link)}" aria-label="link" onclick="this.select()"><button class="btn line" type="button" data-a="copyLink" data-v="${esc(link)}">${G.regCopy}</button><a class="btn" href="https://wa.me/?text=${encodeURIComponent(msg+' '+link)}" target="_blank" rel="noopener">${G.regWa}</a></div>`};
const errMsg=e=>{const G=G_(),m=String(e&&e.message||e);for(const k in G.grpErr)if(m.includes(k))return G.grpErr[k];return (typeof errText==='function'?errText(e):m)};
async function load(key,fn){S.gl=S.gl||{};if(S.gl[key]!==undefined)return S.gl[key];S.gl[key]={loading:1};try{const r=await fn();S.gl[key]=r==null?{none:1}:r}catch(e){S.gl[key]={err:String(e.message||e)}}rerender();return S.gl[key]}
const got=key=>(S.gl||{})[key];

/* ---------- registry ---------- */
function viewRegistry(){const G=G_(),T=T_();const me=D.me;
 if(!me||!me.key)return `<section class="w sec gr-narrow"><h1>${G.regH}</h1><p class="lead">${G.regS}</p><div class="pcard gr-card"><p style="margin:0 0 14px">${G.regJoin}</p><button class="btn" data-a="openClub">${G.regJoinB}</button></div></section>`;
 const r=got('regmine');if(r===undefined){load('regmine',()=>rpc('registry_mine',{p_tel:me.tel,p_key:me.key}));}
 const cur=r&&!r.err&&!r.none&&!r.loading?r:{baby:'',due:'',note:'',items:[]};
 const want={};(cur.items||[]).forEach(i=>want[i.t+':'+i.id]=i);
 const pick=[...live().map(p=>['p',p.id]),...D.boxes.filter(b=>b.on).map(b=>['box',b.id])];
 const link=cur.slug?SITE+'#/s/'+cur.slug:'';
 return `<section class="w sec gr-narrow"><h1>${G.regH}</h1><p class="lead">${G.regS}</p>
 ${link?`<div class="pcard gr-card"><b class="gr-l">${G.regShare}</b>${shareRow(link,G.regWaMsg)}</div>`:''}
 <form class="pcard gr-card" data-f="regSave"><div class="gr-2"><label>${G.regBaby}<input id="rg_baby" maxlength="60" value="${esc(cur.baby||'')}"></label><label>${G.regDue}<input id="rg_due" type="date" value="${esc(cur.due||'')}"></label></div>
 <label>${G.regNote}<textarea id="rg_note" maxlength="280" rows="2">${esc(cur.note||'')}</textarea></label>
 <b class="gr-l" style="margin-top:8px">${G.regPick}</b><div class="gr-pick">${pick.map(([t,id])=>{const w=want[t+':'+id];const n=w?w.want:0;return `<div class="gr-pi"><img src="${gImg(t,id)}" alt="" loading="lazy"><div><b>${esc(gName(t,id))}</b><small class="mut">${money(gItem(t,id).p)}${w&&w.got?` · ${w.got}/${w.want} ${G.regGot}`:''}</small></div><div class="qty sm"><button type="button" data-rq="${t}:${id}" data-d="-1" aria-label="-">−</button><output id="rq_${t}_${id}">${n}</output><button type="button" data-rq="${t}:${id}" data-d="1" aria-label="+">+</button></div></div>`}).join('')}</div>
 <button class="btn full" type="submit" style="margin-top:16px">${G.regSave}</button></form></section>`}
function viewRegistryPublic(slug){const G=G_(),T=T_();const r=got('reg:'+slug);if(r===undefined)load('reg:'+slug,()=>rpc('registry_get',{p_slug:slug}));
 if(!r||r.loading)return `<section class="w sec gr-narrow"><p class="mut">…</p></section>`;
 if(r.err||r.none)return `<section class="w sec gr-narrow"><p class="mut">${G.regNone}</p></section>`;
 return `<section class="w sec gr-narrow"><span class="badge">${G.regH}</span><h1 style="margin-top:12px">${esc(r.baby||'bebiby')}${L()==='az'?' '+G.regFor:G.regFor}</h1>${r.due?`<p class="mut">${G.regDueL}: ${dOnly(r.due)}</p>`:''}${r.note?`<p class="lead">${esc(r.note)}</p>`:''}
 ${(r.items||[]).length?`<div class="gr-grid">${r.items.map(i=>{const o=gItem(i.t,i.id);if(!o)return '';const full=i.got>=i.want;return `<div class="gr-ri${full?' done':''}"><img src="${gImg(i.t,i.id)}" alt="" loading="lazy"><div class="gr-rb"><b>${esc(gName(i.t,i.id))}</b><span class="price">${money(o.p)}</span><div class="gr-bar"><i style="width:${Math.round(100*Math.min(1,i.got/i.want))}%"></i></div><small class="mut">${i.got}/${i.want} ${G.regGot}</small>
 ${full?`<span class="btn line full" aria-disabled="true">${G.regFull} ✓</span>`:`<button class="btn full" data-regadd="${i.t}:${i.id}" data-slug="${esc(r.slug)}">${G.regAdd}</button>`}</div></div>`}).join('')}</div>`:`<p class="mut">${G.regEmpty}</p>`}</section>`}

/* ---------- group gift ---------- */
function viewGroupNew(t,id){const G=G_(),T=T_();const o=gItem(t,id);if(!o)return viewHome();const sh=S.grpShares||3;
 return `<section class="w sec gr-narrow"><h1>${G.grpH}</h1><p class="lead">${G.grpS}</p>
 <div class="pcard gr-card gr-item"><img src="${gImg(t,id)}" alt=""><div><b>${esc(gName(t,id))}</b><span class="price">${money(o.p)}</span><small class="mut">${money(o.p/sh)} ${G.grpEach}</small></div></div>
 <form class="pcard gr-card" data-f="grpNew" data-t="${t}" data-id="${id}"><label>${G.grpShares}</label><div class="chips">${[2,3,4,5,6].map(n=>`<button type="button" class="chip" data-gsh="${n}" aria-pressed="${sh===n}">${n}</button>`).join('')}</div>
 <div class="gr-2"><label>${G.grpName}<input id="gn_name" required maxlength="40" autocomplete="name"></label><label>${G.grpTel}<input id="gn_tel" required inputmode="tel" placeholder="+994" autocomplete="tel"></label></div>
 <label>${G.grpMsg}<input id="gn_msg" maxlength="200"></label><p class="mut" style="font-size:14px;margin:4px 0 14px">${G.grpHow}</p><button class="btn full" type="submit">${G.grpCreate}</button></form></section>`}
function viewGroup(gid){const G=G_(),T=T_();const g=got('grp:'+gid);if(g===undefined)load('grp:'+gid,()=>rpc('group_get',{p_id:gid}));
 if(!g||g.loading)return `<section class="w sec gr-narrow"><p class="mut">…</p></section>`;
 if(g.err||g.none)return `<section class="w sec gr-narrow"><p class="mut">${G.grpNone}</p></section>`;
 const n=g.parts.length,full=n>=g.shares,mine=(ls('bb-grp')||[]).includes(g.id),org=(ls('bb-grp-org')||[]).includes(g.id);const link=SITE+'#/g/'+g.id;
 return `<section class="w sec gr-narrow"><span class="badge">${G.grpH}</span><h1 style="margin-top:12px">${esc(gName(g.t,g.item))}</h1>${g.msg?`<p class="lead">“${esc(g.msg)}”</p>`:''}
 <div class="pcard gr-card gr-item"><img src="${gImg(g.t,g.item)}" alt=""><div><span class="price">${money(g.target)}</span><small class="mut">${money(g.target/g.shares)} ${G.grpEach}</small><div class="gr-bar" style="margin-top:10px"><i style="width:${Math.round(100*n/g.shares)}%"></i></div><small class="mut">${n}/${g.shares} ${G.grpOf} · ${full?G.grpFull:G.grpOpen}</small></div></div>
 <div class="pcard gr-card"><ul class="gr-parts">${g.parts.map((p,i)=>`<li><span class="gr-av">${esc((p.name||'?')[0].toUpperCase())}</span>${esc(p.name)}${i===0?` <small class="mut">· ${G.grpOrg}</small>`:''}<b>${money(p.amt)}</b></li>`).join('')}${Array.from({length:Math.max(0,g.shares-n)}).map(()=>`<li class="mut"><span class="gr-av gr-e">?</span>…</li>`).join('')}</ul>
 <p class="mut" style="font-size:14px;margin:10px 0 0">${G.grpHow}</p></div>
 ${!full&&!mine?`<form class="pcard gr-card" data-f="grpJoin" data-id="${g.id}"><div class="gr-2"><label>${G.grpName}<input id="gj_name" required maxlength="40" autocomplete="name"></label><label>${G.grpTel}<input id="gj_tel" required inputmode="tel" placeholder="+994" autocomplete="tel"></label></div><button class="btn full" type="submit">${G.grpJoin} · ${money(g.target/g.shares)}</button></form>`:''}
 ${mine&&!full?`<p class="gr-ok">✓ ${G.grpJoined}</p>`:''}
 ${org&&full?`<button class="btn full lg" data-grporder="${g.t}:${g.item}">${G.grpOrder}</button>`:''}
 <div class="pcard gr-card"><b class="gr-l">${G.grpShare}</b>${shareRow(link,G.grpWaMsg)}</div></section>`}

/* ---------- quiz ---------- */
function viewQuiz(){const G=G_(),T=T_();const a=S.qz||[];const st=a.length;
 if(st<3){const [q,opts]=G.qzQ[st];return `<section class="w sec gr-narrow"><span class="badge">${G.qzNav}</span><h1 style="margin-top:12px">${G.qzH}</h1><p class="mut">${G.qzS}</p>
 <div class="qz-steps">${[0,1,2].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div><h2 class="qz-q">${q}</h2><div class="qz-opts">${opts.map((o,i)=>`<button class="qz-o" data-qz="${i}">${o}</button>`).join('')}</div>
 ${st?`<button class="btn ghost" data-qzback="1" style="margin-top:12px">←</button>`:''}</section>`}
 const [age,who,style]=a;const map=[['melek','kepenek'],['astronavt','fil'],['ari','aslan'],['panda','bayqus','fil']];
 const picks=map[style].map(pr).filter(p=>p&&p.on).slice(0,3);const box=who===1||age===0?bx(age===0?'xos':age===3?'ad':age===2?'ad':'dis'):null;
 return `<section class="w sec"><div class="gr-narrow"><span class="badge">${G.qzNav}</span><h1 style="margin-top:12px">${G.qzRes}</h1>${age===0?`<p class="lead">${G.qzYoung}</p>`:''}</div>
 <div class="grid4" style="margin-top:24px">${picks.map(p=>pcard(p)).join('')}</div>
 ${box?`<div class="gr-narrow" style="margin-top:36px"><h2 style="font-size:28px;margin-bottom:16px">${G.qzBox}</h2>${boxcard(box)}</div>`:''}
 <div class="gr-narrow" style="margin-top:24px"><button class="btn line" data-qzreset="1">${G.qzAgain}</button></div></section>`}

/* ---------- product + box page extras ---------- */
function ugcBlock(pid){const G=G_();const list=got('ugc:'+pid);if(list===undefined)load('ugc:'+pid,()=>rpc('ugc_list',{p_pid:pid}));
 const arr=Array.isArray(list)?list:[];const base=SB_URL+'/storage/v1/object/public/ugc/';
 return `<section class="w sec"><div class="sec-h"><div><h2>${G.ugH}</h2><p class="mut" style="margin:8px 0 0">${G.ugS}</p></div><label class="btn line" style="cursor:pointer">${G.ugB}<input type="file" accept="image/*" data-ugc="${pid}" hidden></label></div>
 ${arr.length?`<div class="ugc-grid">${arr.map(u=>`<img src="${base}${esc(u.path.replace(/^ugc\//,'ugc/'))}" alt="" loading="lazy">`).join('')}</div>`:`<p class="mut">${G.ugEmpty}</p>`}</section>`}
const _viewProduct=viewProduct;
viewProduct=function(id){let h=_viewProduct(id);const p=pr(id);if(!p)return h;const G=G_(),T=T_();
 const grp=`<a class="btn line full" href="#/g/new/p/${p.id}">${G.grpB}</a>`;
 if(h.includes(T.giftThis+'</a>'))h=h.replace(T.giftThis+'</a>',T.giftThis+'</a>'+grp);
 if(p.stock<=0){const sa=S.saDone&&S.saDone[id]?`<p class="gr-ok">✓ ${G.saOk}</p>`:`<form class="pcard gr-card" data-f="stockAlert" data-id="${id}" style="margin:16px 0"><b class="gr-l">${G.saH}</b><p class="mut" style="margin:0 0 10px;font-size:14px">${G.saS}</p><div class="gr-inl"><input id="sa_tel" required inputmode="tel" placeholder="+994" autocomplete="tel"><button class="btn" type="submit">${G.saB}</button></div></form>`;
  h=h.replace(/(<button class="btn full[^"]*"[^>]*data-add="[^"]+"[^>]*disabled[^>]*>[^<]*<\/button>)/,'$1'+sa)}
 const i=h.lastIndexOf('</section>');return h.slice(0,i+10)+ugcBlock(id)+h.slice(i+10)};
const _viewBox=viewBox;
viewBox=function(id){let h=_viewBox(id);const b=bx(id);if(!b)return h;const G=G_();
 return h.replace(/(<a class="btn red full" href="#\/hediyye\/gonder\/[^"]+"[^>]*>[^<]*<\/a>)/,`$1<a class="btn line full" href="#/g/new/box/${b.id}" style="margin-top:10px">${G.grpB}</a>`)};

/* ---------- home feature cards ---------- */
const _viewHome=viewHome;
viewHome=function(){const h=_viewHome();const G=G_();
 const block=`<section class="w sec"><div class="sec-h"><h2>${G.featH}</h2></div><div class="grid3 feat3">${G.feat.map(([t,s,b,href],i)=>`<a class="feat reveal" href="${href}"><span class="feat-i">${ic(['star','gift','heart'][i]||'star',26)}</span><b>${t}</b><p class="mut">${s}</p><span class="tl">${b}</span></a>`).join('')}</div></section>`;
 const i=h.indexOf('<section class="sec" style="padding:96px 24px 0"><div class="band club">');return i>0?h.slice(0,i)+block+h.slice(i):h+block};

/* ---------- milestones card in account ---------- */
function msList(bday){const d0=new Date(bday);if(isNaN(d0))return [];const add=n=>{const d=new Date(d0);d.setDate(d.getDate()+n);return d};
 const now=new Date();now.setHours(0,0,0,0);return [['40',40],['6m',182],['1y',365],['2y',730]].map(([k,n])=>({k,d:add(n),left:Math.round((add(n)-now)/864e5)})).filter(x=>x.left>=0)}
function msCard(){const G=G_();const b=ls('bb-bday');const list=b?msList(b):[];const nx=list[0];
 return `<div class="pcard gr-card"><b class="gr-l">${G.msH}</b><p class="mut" style="margin:0 0 12px;font-size:14px">${G.msS}</p>
 <form data-f="msSave" class="gr-inl"><input id="ms_d" type="date" value="${esc(b||'')}" required><button class="btn" type="submit">${G.msB}</button></form>
 ${nx?`<div class="ms-next"><small class="mut">${G.msNext}</small><b>${G.msK[nx.k]} · ${dOnly(nx.d.toISOString().slice(0,10))}</b><span>${nx.left?nx.left+' '+G.msIn:G.msToday}</span>${bx(G.msBox[nx.k])?`<a class="tl" href="#/qutu/${G.msBox[nx.k]}">${esc(loc(bx(G.msBox[nx.k]),'n'))}</a>`:''}</div>
 <ul class="ms-list">${list.slice(1).map(x=>`<li><span>${G.msK[x.k]}</span><span class="mut">${dOnly(x.d.toISOString().slice(0,10))}</span></li>`).join('')}</ul>`:''}</div>`}
const _viewClub=viewClub;
viewClub=function(){const h=_viewClub();if(!D.me||!D.me.key)return h;const i=h.lastIndexOf('</section>');return i>0?h.slice(0,i)+`<div style="margin-top:20px">${msCard()}</div>`+h.slice(i):h+msCard()};

/* ---------- registry hook on order ---------- */
const _placeOrder=placeOrder;
placeOrder=async function(extra){await _placeOrder(extra);const reg=ls('bb-reg');if(reg&&S.lastOrder&&S.lastOrder.no){try{await rpc('registry_bought',{p_slug:reg,p_no:S.lastOrder.no,p_tel:extra.tel})}catch(e){}ls('bb-reg',null);S.gl&&delete S.gl['reg:'+reg]}};

/* ---------- image resize for customer photos ---------- */
function shrink(file,max=1400){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);c.toBlob(b=>b?res(b):rej(new Error('img')),'image/jpeg',.85)};im.onerror=rej;im.src=URL.createObjectURL(file)})}

/* ---------- events ---------- */
document.addEventListener('click',async e=>{const G=G_();let el;
 if(el=e.target.closest('[data-rq]')){const [t,id]=el.dataset.rq.split(':');const o=document.getElementById('rq_'+t+'_'+id);o.value=o.textContent=Math.max(0,Math.min(10,(+o.textContent||0)+(+el.dataset.d)));return}
 if(el=e.target.closest('[data-regadd]')){const [t,id]=el.dataset.regadd.split(':');ls('bb-reg',el.dataset.slug);if(t==='box'){const ex=D.cart.find(i=>i.t==='box'&&i.id===id);if(ex)ex.q++;else D.cart.push({t:'box',id,q:1})}else{const ex=D.cart.find(i=>i.t==='p'&&i.id===id);if(ex)ex.q++;else D.cart.push({t:'p',id,q:1,c:0})}save();toast(G.regCart);S.cartOpen=true;rerender();return}
 if(el=e.target.closest('[data-a=copyLink]')){navigator.clipboard&&navigator.clipboard.writeText(el.dataset.v).catch(()=>{});toast(G.regCopy+' ✓');return}
 if(el=e.target.closest('[data-gsh]')){S.grpShares=+el.dataset.gsh;rerender();return}
 if(el=e.target.closest('[data-qz]')){S.qz=[...(S.qz||[]),+el.dataset.qz];render();return}
 if(el=e.target.closest('[data-qzback]')){S.qz=(S.qz||[]).slice(0,-1);render();return}
 if(el=e.target.closest('[data-qzreset]')){S.qz=[];render();return}
 if(el=e.target.closest('[data-grporder]')){const [t,id]=el.dataset.grporder.split(':');D.cart=[t==='box'?{t:'box',id,q:1}:{t:'p',id,q:1,c:0}];save();location.hash='#/sifaris';return}
},true);
document.addEventListener('change',async e=>{const f=e.target;if(!f.matches||!f.matches('[data-ugc]')||!f.files||!f.files[0])return;const G=G_();
 if(!D.me||!D.me.key){toast(G.ugJoin);S.clubOpen=true;rerender();return}
 toast(G.ugUp);try{const blob=await shrink(f.files[0]);const name='ugc/'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+'.jpg';
  const up=await sb.storage.from('ugc').upload(name,blob,{contentType:'image/jpeg',upsert:false});if(up.error)throw up.error;
  await rpc('ugc_add',{p_tel:D.me.tel,p_key:D.me.key,p_pid:f.dataset.ugc,p_path:name});toast(G.ugOk)}catch(err){toast(errMsg(err))}f.value=''});
document.addEventListener('submit',async e=>{const f=e.target,k=f.dataset.f;if(!['regSave','grpNew','grpJoin','stockAlert','msSave'].includes(k))return;e.preventDefault();e.stopImmediatePropagation();const G=G_();
 const btn=f.querySelector('[type=submit]');if(btn)btn.disabled=true;
 try{
 if(k==='regSave'){const items=[];f.querySelectorAll('output[id^=rq_]').forEach(o=>{const n=+o.textContent;if(n>0){const [,t,...rest]=o.id.split('_');items.push({t,id:rest.join('_'),want:n})}});
  const r=await rpc('registry_save',{p_tel:D.me.tel,p_key:D.me.key,p_baby:f.querySelector('#rg_baby').value.trim(),p_due:f.querySelector('#rg_due').value||null,p_note:f.querySelector('#rg_note').value.trim(),p_items:items});S.gl.regmine=r;toast(G.regSaved);rerender();window.scrollTo({top:0,behavior:'smooth'})}
 if(k==='grpNew'){const r=await rpc('group_create',{p_t:f.dataset.t,p_item:f.dataset.id,p_shares:S.grpShares||3,p_name:f.querySelector('#gn_name').value.trim(),p_tel:f.querySelector('#gn_tel').value,p_msg:f.querySelector('#gn_msg').value.trim()});
  ls('bb-grp',[...(ls('bb-grp')||[]),r.id]);ls('bb-grp-org',[...(ls('bb-grp-org')||[]),r.id]);S.gl=S.gl||{};S.gl['grp:'+r.id]=r;location.hash='#/g/'+r.id}
 if(k==='grpJoin'){const r=await rpc('group_join',{p_id:f.dataset.id,p_name:f.querySelector('#gj_name').value.trim(),p_tel:f.querySelector('#gj_tel').value});ls('bb-grp',[...(ls('bb-grp')||[]),r.id]);S.gl['grp:'+r.id]=r;rerender()}
 if(k==='stockAlert'){await rpc('stock_alert',{p_pid:f.dataset.id,p_tel:f.querySelector('#sa_tel').value});S.saDone=Object.assign(S.saDone||{},{[f.dataset.id]:1});rerender()}
 if(k==='msSave'){const d=f.querySelector('#ms_d').value;ls('bb-bday',d);if(D.me&&D.me.key){try{await rpc('member_award',{p_tel:D.me.tel,p_key:D.me.key,p_k:'bday',p_val:d})}catch(e){}}toast(G.msSaved);rerender()}
 }catch(err){toast(errMsg(err));if(btn)btn.disabled=false}},true);

/* ---------- admin panel: leads & notifications ---------- */
PT.splice(7,0,['xeber','bell','Bildirişlər']);
const _viewPanel=viewPanel;
viewPanel=function(tab){if(tab==='xeber'&&S.admin){S.panelTab='xeber';return shell(pLeads())}return _viewPanel(tab)};
const waTo=(tel,msg)=>`https://wa.me/${String(tel).replace(/\D/g,'')}?text=${encodeURIComponent(msg)}`;
function pLeads(){const q=(k,fn)=>{const v=got(k);if(v===undefined)load(k,fn);return v&&!v.loading&&!v.err&&!v.none?v:[]};
 const ms=q('adm:ms',()=>rpc('milestones',{p_days:21}));
 const sa=q('adm:sa',async()=>{const {data,error}=await sb.from('stock_alerts').select('*').eq('done',false).order('created',{ascending:false});if(error)throw error;return data});
 const gr=q('adm:gr',async()=>{const {data,error}=await sb.from('groups').select('*, group_parts(name,tel,amt)').order('created',{ascending:false}).limit(30);if(error)throw error;return data});
 const rg=q('adm:rg',async()=>{const {data,error}=await sb.from('registries').select('slug,tel,baby,due,items,updated').order('updated',{ascending:false}).limit(30);if(error)throw error;return data});
 const ug=q('adm:ug',async()=>{const {data,error}=await sb.from('ugc').select('*').order('created',{ascending:false}).limit(40);if(error)throw error;return data});
 const K={'40':'40 gün','6m':'6 ay','1y':'1 yaş','2y':'2 yaş'},BX={'40':'qirx','6m':'dis','1y':'ad','2y':'ad'};
 const base=SB_URL+'/storage/v1/object/public/ugc/';
 const sec=(h,s,body)=>`<div class="pcard" style="margin-bottom:18px"><h2 style="font-size:20px;margin:0 0 4px">${h}</h2><p class="mut" style="margin:0 0 14px;font-size:14px">${s}</p>${body}</div>`;
 const empty='<p class="mut" style="margin:0">Hələ yoxdur.</p>';
 return `<h1 class="pt">Bildirişlər</h1>
 ${sec('Yaxınlaşan xüsusi günlər','Club üzvlərinin körpələrinin 40 günü, 6 ayı və ad günləri (21 gün içində). WhatsApp düyməsi hazır mesajla açılır.',ms.length?`<table class="tbl"><tr><th>Tarix</th><th>Gün</th><th>Telefon</th><th></th></tr>${ms.map(m=>`<tr><td>${esc(m.on)}</td><td>${K[m.k]}</td><td>${esc(m.tel)}</td><td><a class="btn sm" target="_blank" rel="noopener" href="${waTo(m.tel,`Salam! bebiby-dən yazırıq. Körpənizin ${K[m.k]} yaxınlaşır, təbrik edirik! Bu gün üçün hazırladığımız qutu: ${SITE}#/qutu/${BX[m.k]}`)}">WhatsApp</a></td></tr>`).join('')}</table>`:empty)}
 ${sec('Stoka gələndə xəbər ver','Bitmiş modeli gözləyən müştərilər. Model gələndə yazın və "Göndərildi" basın.',sa.length?`<table class="tbl"><tr><th>Model</th><th>Telefon</th><th>Tarix</th><th></th></tr>${sa.map(a=>{const p=pr(a.pid);return `<tr><td>${esc(p?p.n:a.pid)}${p?` <small class="mut">(stok: ${p.stock})</small>`:''}</td><td>${esc(a.tel)}</td><td>${esc(String(a.created).slice(0,10))}</td><td style="display:flex;gap:6px"><a class="btn sm" target="_blank" rel="noopener" href="${waTo(a.tel,`Salam! Gözlədiyiniz "${p?p.n:a.pid}" qoruyucusu yenidən satışdadır: ${SITE}#/p/${a.pid}`)}">WhatsApp</a><button class="btn line sm" data-sadone="${a.id}">Göndərildi</button></td></tr>`}).join('')}</table>`:empty)}
 ${sec('Müştəri şəkilləri','Təsdiqlənən şəkil məhsul səhifəsində görünür və müştəriyə 20 bal yazılır.',ug.length?`<div class="ugc-adm">${ug.map(u=>`<div><img src="${base}${esc(u.path)}" alt=""><small>${esc(u.pid||'')} · ${esc(u.tel)}</small>${u.shown?'<span class="badge">Saytda</span>':`<div style="display:flex;gap:6px"><button class="btn sm" data-ugok="${u.id}">Təsdiqlə</button><button class="btn line sm" data-ugno="${u.id}">Sil</button></div>`}</div>`).join('')}</div>`:empty)}
 ${sec('Birlikdə hədiyyə qrupları','Dolan qrupda təşkilatçı sifarişi özü verir. Lazım olsa ona yazın.',gr.length?`<table class="tbl"><tr><th>Qrup</th><th>Hədiyyə</th><th>Qoşulub</th><th>Təşkilatçı</th></tr>${gr.map(g=>`<tr><td><a href="#/g/${g.id}">${g.id}</a></td><td>${esc(gName(g.t,g.item))} · ${money(g.target)}</td><td>${(g.group_parts||[]).length}/${g.shares} ${g.status==='full'?'✓':''}</td><td>${esc(g.org_name)} <a target="_blank" rel="noopener" href="${waTo(g.org_tel,'Salam! bebiby-dən yazırıq, birlikdə hədiyyə qrupunuz barədə.')}">${esc(g.org_tel)}</a></td></tr>`).join('')}</table>`:empty)}
 ${sec('Körpə siyahıları','Müştərilərin yaratdığı hədiyyə siyahıları.',rg.length?`<table class="tbl"><tr><th>Körpə</th><th>Tarix</th><th>Siyahı</th><th>Link</th></tr>${rg.map(r=>`<tr><td>${esc(r.baby||'—')}</td><td>${esc(r.due||'')}</td><td>${(r.items||[]).map(i=>`${esc(gName(i.t,i.id))} ${i.got}/${i.want}`).join(', ')}</td><td><a href="#/s/${r.slug}">${r.slug}</a></td></tr>`).join('')}</table>`:empty)}`}
document.addEventListener('click',async e=>{let el;
 if(el=e.target.closest('[data-sadone]')){await sb.from('stock_alerts').update({done:true}).eq('id',+el.dataset.sadone);delete S.gl['adm:sa'];rerender();return}
 if(el=e.target.closest('[data-ugok],[data-ugno]')){const ok=!!el.dataset.ugok;try{await rpc('ugc_approve',{p_id:+(el.dataset.ugok||el.dataset.ugno),p_ok:ok})}catch(err){toast(String(err.message||err))}delete S.gl['adm:ug'];rerender();return}
},true);

/* ---------- moments photo strip (Thyseed-style marquee) + benefits band above footer ---------- */
const MX={az:{h:'Hər addımda bir az daha arxayın',s:'Emekləmək, ilk addımlar, nənə ilə oyun: bebiby gündəlik anlarda',
  ben:[['Yumşaq və təhlükəsiz','Körpə dərisinə uyğun parça, maşında yuyulur'],['8 personaj','Hər körpəyə öz qəhrəmanı'],['14 gün qaytarma','Asan və sualsız'],['Pulsuz çatdırılma','Bakıda {free} ₼-dan yuxarı']]},
 ru:{h:'С каждым шагом спокойнее',s:'Ползаем, учимся ходить, играем с бабушкой: bebiby в обычные дни',
  ben:[['Мягко и безопасно','Ткань для детской кожи, стирка в машинке'],['8 персонажей','У каждого малыша свой герой'],['Возврат 14 дней','Легко и без вопросов'],['Бесплатная доставка','По Баку от {free} ₼']]},
 en:{h:'A little calmer with every step',s:'Crawling, first steps, playing with grandma: bebiby in everyday moments',
  ben:[['Soft and safe','Baby-friendly fabric, machine washable'],['8 characters','A hero for every baby'],['14-day returns','Easy, no questions asked'],['Free delivery','In Baku on orders over {free} ₼']]}};
const MOMENTS=['/img/m1.webp','/img/m2.webp','/img/life2.webp','/img/m3.webp','/img/m4.webp','/img/m5.webp','/img/life1.webp','/img/m6.webp'];
function momentsStrip(){const M=MX[L()]||MX.az;const u=got('ugc:all');if(u===undefined)load('ugc:all',()=>rpc('ugc_list',{p_pid:null}));
 const base=SB_URL+'/storage/v1/object/public/ugc/';const list=[...(Array.isArray(u)?u.slice(0,8).map(x=>base+x.path):[]),...MOMENTS];
 const one=list.map(s=>`<img src="${esc(s)}" alt="" loading="lazy" draggable="false">`).join('');
 return `<section class="mq-sec"><div class="w" style="text-align:center"><h2>${M.h}</h2><p class="mut">${M.s}</p></div><div class="mq" aria-hidden="true"><div class="mq-t">${one}${one}</div></div></section>`}
const BI=['<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
 '<circle cx="12" cy="9" r="4.5"/><circle cx="12" cy="9" r="1.6"/><path d="M8.5 12.5L6 21l6-3 6 3-2.5-8.5"/>',
 '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/>',
 '<path d="M2 6h11v10H2z"/><path d="M13 9h4.5l3.5 3.5V16h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'];
function benefitsBand(){const M=MX[L()]||MX.az;return `<section class="ben" aria-label="bebiby"><div class="w ben-g">${M.ben.map(([t,s],i)=>`<div><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BI[i]}</svg><b>${t}</b><span>${s.replace('{free}',D.settings.free)}</span></div>`).join('')}</div></section>`}
const _footer=footer;
footer=function(){return benefitsBand()+_footer()};
const _viewHome2=viewHome;
viewHome=function(){const h=_viewHome2();const i=h.indexOf('<section class="w sec"><div class="sec-h"><h2>'+(G_().featH));return i>0?h.slice(0,i)+momentsStrip()+h.slice(i):h+momentsStrip()};
