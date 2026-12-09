/* ================= data ================= */
const KEY='bebiby-v4';
const LANGS=['az','ru','en'];
const today=()=>new Date().toISOString().slice(0,10);
const dayAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
function seed(){
 const P=[
  {id:'bulud',n:'Bulud',p:39,old:0,stock:42,art:'muslin',bg:'crm',colors:['#F2E2CC','#F1D6CA','#DCE6D2'],badge:{az:'Çox satılan',ru:'Хит',en:'Bestseller'},on:true,
   az:{sub:'Muslin, 4 qat',desc:'Dörd nazik qat pambıq muslin. Üzü çıxarılır, 30°C-də yuyulur. Ölçü: [__ × __ sm].'},
   ru:{sub:'Муслин, 4 слоя',desc:'Четыре тонких слоя хлопкового муслина. Чехол снимается и стирается при 30°C. Размер: [__ × __ см].'},
   en:{sub:'Muslin, 4 layers',desc:'Four thin layers of cotton muslin. The cover comes off and washes at 30°C. Size: [__ × __ cm].'}},
  {id:'bambuk',n:'Bambuk',p:49,old:55,stock:18,art:'bamboo',bg:'sage',colors:['#DCE6D2','#F2E2CC'],badge:{az:'Yay üçün',ru:'На лето',en:'For summer'},on:true,
   az:{sub:'Bambuk lifi',desc:'Bambuk lifi nəmi tez çəkir və isti gecələrdə sərin qalır. Üzü çıxarılır, 30°C-də yuyulur.'},
   ru:{sub:'Бамбуковое волокно',desc:'Бамбуковое волокно быстро впитывает влагу и остаётся прохладным в жаркие ночи. Чехол снимается, стирка при 30°C.'},
   en:{sub:'Bamboo fibre',desc:'Bamboo fibre wicks moisture and stays cool on hot nights. The cover comes off and washes at 30°C.'}},
  {id:'pambiq',n:'Pambıq',p:45,old:0,stock:25,art:'organic',bg:'blush',colors:['#F4DCD0','#F2E2CC'],badge:{az:'Yeni',ru:'Новинка',en:'New'},on:true,
   az:{sub:'Organik pambıq, boyasız',desc:'[Sertifikat] sertifikatlı pambıq, boyasız. Həssas dərili körpələr üçün çox seçilir.'},
   ru:{sub:'Органический хлопок, без красителей',desc:'Хлопок с сертификатом [сертификат], без красителей. Его часто выбирают для чувствительной кожи.'},
   en:{sub:'Organic cotton, undyed',desc:'[Certificate] certified cotton, undyed. Often chosen for babies with sensitive skin.'}},
  {id:'seyahet',n:'Səyahət',p:35,old:0,stock:4,art:'travel',bg:'sky',colors:['#DCE5EE','#F4DCD0'],badge:{az:'',ru:'',en:''},on:true,
   az:{sub:'Kiçik ölçü, qulplu',desc:'Bulud yastığının kiçik variantı. Qulpundan tutub maşına, nənə evinə aparırsınız.'},
   ru:{sub:'Маленький размер, с ручкой',desc:'Уменьшенная Bulud. Берёте за ручку — и в машину или к бабушке.'},
   en:{sub:'Small, with a handle',desc:'A smaller Bulud. Pick it up by the handle for the car or a visit to grandma.'}},
  {id:'uz',n:'Əlavə üz',p:15,old:0,stock:60,art:'cover',bg:'sand',colors:['#E6EBDD','#F1DDD2','#F6EEE3'],badge:{az:'',ru:'',en:''},on:true,
   az:{sub:'Muslin üz, bütün yastıqlara',desc:'Bir üz yuyulanda o birini taxırsınız. Bütün bebiby yastıqlarına olur.'},
   ru:{sub:'Муслиновый чехол, ко всем подушкам',desc:'Пока один чехол в стирке, надеваете второй. Подходит ко всем подушкам bebiby.'},
   en:{sub:'Muslin cover, fits every pillow',desc:'Put this one on while the other is in the wash. Fits every bebiby pillow.'}}];
 const B=[
  {id:'xos',p:79,box:'#F6EEE3',bg:'blush',tag:{az:'Xoş gəldin',ru:'Привет, малыш',en:'Welcome'},ex:'swaddle',occ:'dogum',badge:{az:'Çox seçilən',ru:'Чаще выбирают',en:'Most chosen'},on:true,
   az:{n:'Xoş gəldin',occ:'Doğum evinə, ilk günlərə',inside:['Bulud yastığı','2 muslin üz','Əl ilə yazılmış kart','Qırmızı lentli qutu'],story:'Körpə doğulan gün gedən qutu. Doğum evinin resepsiyonuna və ya evə çatdırırıq.'},
   ru:{n:'Привет, малыш',occ:'В роддом, на первые дни',inside:['Подушка Bulud','2 муслиновых чехла','Открытка от руки','Коробка с красной лентой'],story:'Коробка на день рождения малыша. Привезём на ресепшен роддома или домой.'},
   en:{n:'Welcome',occ:'For the hospital and first days',inside:['Bulud pillow','2 muslin covers','Handwritten card','Box with a red ribbon'],story:'For the day the baby arrives. We deliver to the maternity ward reception or to the family home.'}},
  {id:'qirx',p:69,box:'#F3E3D3',bg:'sand',tag:{az:'40 gün',ru:'40 дней',en:'40 days'},ex:'pillow',occ:'qirx',badge:{az:'Ənənəvi',ru:'Традиция',en:'Tradition'},on:true,
   az:{n:'40 gün',occ:'Gözaydınlığı ziyarəti üçün',inside:['Pambıq yastığı','Əlavə muslin üz','Qızılı möhürlü kart','Qırmızı lentli qutu'],story:'Körpənin qırxı çıxandan sonra ziyarətə gedirlər. Bu qutu o ziyarət üçündür.'},
   ru:{n:'40 дней',occ:'На визит после 40 дней',inside:['Подушка Pambıq','Сменный муслиновый чехол','Открытка с золотой печатью','Коробка с красной лентой'],story:'Малыша навещают, когда пройдут первые сорок дней. Эта коробка для такого визита.'},
   en:{n:'40 days',occ:'For the 40-day visit',inside:['Pambıq pillow','Spare muslin cover','Card with a gold seal','Box with a red ribbon'],story:'In Azerbaijan, family and friends visit once the baby’s first forty days are over. This box is for that visit.'}},
  {id:'dis',p:55,box:'#E7EFE4',bg:'sage',tag:{az:'İlk diş',ru:'Первый зуб',en:'First tooth'},ex:'both',occ:'dis',badge:{az:'',ru:'',en:''},on:true,
   az:{n:'Diş hədiyi',occ:'İlk diş mərasiminə',inside:['Səyahət yastığı','Muslin üz','Kart','Kiçik kisə'],story:'İlk diş çıxanda hədik bişirib qonaq çağırırlar. Kiçik qutu, içində səyahət yastığı.'},
   ru:{n:'Первый зуб',occ:'На праздник первого зуба',inside:['Дорожная подушка','Муслиновый чехол','Открытка','Мешочек'],story:'Когда прорезается первый зуб, варят хедик и зовут гостей. Небольшая коробка с дорожной подушкой.'},
   en:{n:'First tooth',occ:'For the first-tooth party',inside:['Travel pillow','Muslin cover','Card','Small pouch'],story:'When the first tooth comes through, families cook hedik and invite guests. A small box with the travel pillow.'}},
  {id:'ad',p:89,box:'#F6EEE3',bg:'sky',tag:{az:'1 yaş',ru:'1 год',en:'One'},ex:'cake',occ:'ad',badge:{az:'',ru:'',en:''},on:true,
   az:{n:'İlk ad günü',occ:'Bir yaşa',inside:['Bambuk yastığı','2 üz','Ad günü kartı','Qutu'],story:'Bir yaş üçün bambuk yastığı və iki üz.'},
   ru:{n:'Первый год',occ:'На первый день рождения',inside:['Подушка Bambuk','2 чехла','Открытка ко дню рождения','Коробка'],story:'На первый год: бамбуковая подушка и два чехла.'},
   en:{n:'First birthday',occ:'For turning one',inside:['Bambuk pillow','2 covers','Birthday card','Box'],story:'For the first birthday: the bamboo pillow and two covers.'}}];
 const src=['instagram','instagram','instagram','tiktok','google','direct','whatsapp','birmarket','tiktok','instagram'];
 const names=['Aysel M.','Nigar H.','Leyla Q.','Günel R.','Sevinc A.','Fidan Ə.','Kamran İ.','Orxan B.','Lalə S.','Aytən N.','Rəşad M.','Ülviyyə K.'];
 const cities=['baku','baku','baku','sum','gan','baku','reg'];
 const pays=['cod','cod','card','taksit','wa','cod','card'];
 const stats=['new','ok','ship','done','done','done'];
 const orders=[];let no=1041;
 for(let i=0;i<64;i++){const d=Math.floor(i*28/64),gift=i%4===1,it=gift?[{t:'box',id:B[i%4].id,q:1}]:[{t:'p',id:P[i%4].id,q:1+(i%3===0?1:0),c:0}];
  const sub=it.reduce((a,x)=>a+(x.t==='box'?B.find(b=>b.id===x.id).p:P.find(p=>p.id===x.id).p)*x.q,0);
  orders.push({no:no++,d:dayAgo(27-d),name:names[i%names.length],tel:'+994 50 '+(200+i*7)+' '+(10+i)+' '+(30+i),city:cities[i%7],addr:'[ünvan]',items:it,sub,ship:sub>=60?0:3,disc:0,tot:sub+(sub>=60?0:3),pay:gift&&pays[i%7]==='cod'?'card':pays[i%7],st:d>25?(i%2?'new':'ok'):stats[i%6],src:src[i%10],gift:gift?{to:'[alıcı]',surprise:i%2===0}:null,demo:true})}
 const visits={};const base={instagram:62,tiktok:34,google:22,direct:18,whatsapp:9,birmarket:12};
 for(let d=27;d>=0;d--){const k=dayAgo(d);visits[k]={};for(const s in base)visits[k][s]=Math.round(base[s]*(0.75+((d*7+s.length*3)%10)/20)*(d<4?1.25:1)*(d>13?.88:1))}
 return {v:3,lang:'az',
  settings:{wa:'994000000000',fees:{baku:3,sum:4,gan:5,reg:6},free:60,cod:true,card:true,taksit:true,waOrder:true,store:'bebiby'},
  bar:{az:'Bakıda ertəsi gün çatdırılma · Qapıda ödəniş · 3 ay faizsiz taksit',ru:'По Баку доставка на следующий день · Оплата при получении · Рассрочка 3 месяца без %',en:'Next-day delivery in Baku · Pay on delivery · 3 months interest-free'},
  slides:[
   {id:'s1',kind:'home',on:true,l1:'#/kolleksiya',l2:'#/hediyye',
    az:{h:'Körpə yastığı.\nBakıda tikilir.',lead:'Dörd qat pambıq muslin, çıxarılan üz. Qiymət 39 ₼-dan. Bakıda ertəsi gün gətiririk, pulu qapıda verirsiniz.',c1:'Yastıqlara bax',c2:'Hədiyyə qutuları'},
    ru:{h:'Детская подушка.\nСшита в Баку.',lead:'Четыре слоя хлопкового муслина, съёмный чехол. От 39 ₼. По Баку привезём на следующий день, оплата при получении.',c1:'Смотреть подушки',c2:'Подарочные коробки'},
    en:{h:'A baby pillow,\nsewn in Baku.',lead:'Four layers of cotton muslin and a removable cover. From 39 ₼. Next-day delivery in Baku, and you pay at the door.',c1:'Shop pillows',c2:'Gift boxes'}},
   {id:'s2',kind:'gift',on:true,l1:'#/hediyye',l2:'#/qutu/qirx',
    az:{h:'Qırxa gedirsiniz?',lead:'Qutunu biz yığırıq: yastıq, ehtiyat üz, əl ilə yazılmış kart və qırmızı lent. Qaimədə qiymət yazılmır.',c1:'Hədiyyə qutuları',c2:'40 gün qutusu'},
    ru:{h:'Идёте на 40 дней?',lead:'Коробку соберём мы: подушка, запасной чехол, открытка от руки и красная лента. Цены в накладной не будет.',c1:'Подарочные коробки',c2:'Коробка «40 дней»'},
    en:{h:'Visiting a new baby?',lead:'We pack the box: a pillow, a spare cover, a handwritten card and a red ribbon. No price on the delivery slip.',c1:'Gift boxes',c2:'The 40 days box'}},
   {id:'s3',kind:'sky',on:true,l1:'#/p/bambuk',l2:'#/kolleksiya',
    az:{h:'Bambuk yastığı\nyay üçün.',lead:'Bambuk lifi nəmi tez çəkir, isti gecələrdə sərin qalır. Bu həftə 55 ₼ yox, 49 ₼.',c1:'Bambuka bax',c2:'Bütün yastıqlar'},
    ru:{h:'Бамбуковая подушка\nна лето.',lead:'Бамбуковое волокно быстро впитывает влагу и не греется в жаркие ночи. На этой неделе 49 ₼ вместо 55 ₼.',c1:'Смотреть Bambuk',c2:'Все подушки'},
    en:{h:'A bamboo pillow\nfor summer.',lead:'Bamboo fibre wicks moisture and stays cool on hot nights. 49 ₼ this week instead of 55 ₼.',c1:'See Bambuk',c2:'All pillows'}}],
  popup:{on:true,delay:8,code:'XOSGELDIN',pct:10,
   az:{t:'İlk sifarişə 10% endirim',x:'Nömrənizi yazın, kodu WhatsApp-a göndərək. Bununla Club-a da qoşulmuş olursunuz.',b:'Kodu göndərin'},
   ru:{t:'Скидка 10% на первый заказ',x:'Оставьте номер, и мы пришлём код в WhatsApp. Заодно вы вступите в Club.',b:'Прислать код'},
   en:{t:'10% off your first order',x:'Leave your number and we’ll send the code to WhatsApp. You’ll also join the Club.',b:'Send me the code'}},
  products:P,boxes:B,
  codes:[{c:'XOSGELDIN',pct:10,on:true,used:7},{c:'QIRXGUN',pct:5,on:true,used:3}],
  orders,visits,
  reviews:[{id:'r1',name:'[Ad S.]',city:'Bakı',item:'Xoş gəldin',on:true,demo:true},{id:'r2',name:'[Ad M.]',city:'Sumqayıt',item:'Bulud',on:true,demo:true},{id:'r3',name:'[Ad N.]',city:'Gəncə',item:'40 gün',on:true,demo:true}],
  club:[{tel:'+994 50 *** ** 12',pts:120,d:dayAgo(9)},{tel:'+994 55 *** ** 47',pts:45,d:dayAgo(4)},{tel:'+994 70 *** ** 03',pts:79,d:dayAgo(1)}],
  carts:[{d:dayAgo(1),tel:'+994 51 *** ** 88',items:'Bulud ×1, Əlavə üz ×1',tot:54},{d:dayAgo(2),tel:'—',items:'40 gün qutusu',tot:69}],
  cart:[],favs:[],me:null}
}
let D=seed();
D.orders=[];D.visits={};D.club=[];D.carts=[];D.codes=[];D.reviews=[];D.me=null;
try{const c=JSON.parse(localStorage.getItem(KEY+'-c')||'null');if(c)Object.assign(D,c)}catch(e){}
try{const l=JSON.parse(localStorage.getItem(KEY+'-l')||'null');if(l){D.lang=LANGS.includes(l.lang)?l.lang:'az';D.cart=l.cart||[];D.favs=l.favs||[];D.me=l.me||null;D.myOrders=l.myOrders||[]}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY+'-l',JSON.stringify({lang:D.lang,cart:D.cart,favs:D.favs,me:D.me,myOrders:D.myOrders||[]}))}catch(e){}if(typeof sync==='function')sync()};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=()=>D.lang;
const pr=id=>D.products.find(p=>p.id===id);
const bx=id=>D.boxes.find(b=>b.id===id);
const loc=(o,k)=>(o&&o[L()]&&o[L()][k])||(o&&o.az&&o.az[k])||'';
const lv=o=>o?(o[L()]||o.az||''):'';
const money=n=>(Math.round(n*100)/100).toLocaleString('az-AZ')+' ₼';
/* traffic source: ?utm_source=instagram etc. */
function trackVisit(){const q=new URLSearchParams(location.search);let s=(q.get('utm_source')||'').toLowerCase();
 if(!s){const r=document.referrer;s=/instagram/.test(r)?'instagram':/tiktok/.test(r)?'tiktok':/google/.test(r)?'google':/wa\.me|whatsapp/.test(r)?'whatsapp':/birmarket/.test(r)?'birmarket':/facebook|fb\./.test(r)?'facebook':'direct'}
 if(!sessionStorage.getItem('bb-src')&&!(location.hash||'').startsWith('#/panel')){sessionStorage.setItem('bb-src',s);if(typeof rpc==='function')rpc('track_visit',{p_src:s}).catch(()=>{})}}
const SRC={instagram:'Instagram',tiktok:'TikTok',google:'Google',facebook:'Facebook',direct:'Birbaşa',whatsapp:'WhatsApp',birmarket:'Birmarket'};

/* ================= texts ================= */
const TX={az:{
 title:'bebiby — körpə yastıqları və hədiyyə qutuları',
 nav:['Yastıqlar','Hədiyyə qutuları','Əlavə üzlər','Club','Suallar'],search:'Axtarış',acc:'Hesab',cart:'Səbət',menu:'Menyu',lang:'Dil',
 trust:['Qapıda ödəniş','3 ay faizsiz taksit (BirKart, TamKart, Birbank)','Bakıda ertəsi gün, rayonlara 2–4 gün','14 gün ərzində qaytarma'],
 tiles:[['Yastıqlar','Dörd növ: muslin, bambuk, pambıq və səyahət üçün.'],['Hədiyyə qutuları','Doğum evinə, qırxa, ilk dişə və bir yaşa.'],['Əlavə üzlər','Bir üz yuyulanda o birini taxırsınız. 15 ₼.']],see:'Bax',
 best:'Ən çox alınanlar',bestS:'Bütün yastıqların üzü çıxarılır və yuyulur.',rev:'rəy',taksit:'3 ay taksitlə',add:'Səbətə at',added:'Səbətə atıldı',sold:'Qalmayıb',fav:'Yadda saxla',left:n=>`Cəmi ${n} ədəd qalıb`,
 giftH:'Hədiyyə qutuları',giftS:'Qutunu qırmızı lentlə bağlayırıq, kartı əl ilə yazırıq. Qaimədə qiymət olmur, göndərməzdən əvvəl qutunun şəklini WhatsApp-a atırıq.',allBoxes:'Bütün qutular',seeBox:'Qutuya bax',
 made:'Necə tikirik',madeS:'Hər yastıq Bakıda, [atelye adı] atelyesində tikilir. Bir partiyada [N] ədəddən çox tikmirik ki, hər birini əl ilə yoxlaya bilək.',
 spec:[['Parça','100% pambıq muslin, 4 qat'],['Dolğu','[material]'],['Ölçü','[__ × __ sm]'],['Üz','Çıxarılır, 30°C-də yuyulur'],['Tikilir','Bakı']],fabricLink:'Parçalar barədə',
 revH:'Alanlar nə yazır',revS:'təsdiqlənmiş rəy',revPh:'[Real müştəri rəyi. Bir-iki cümlə, müştərinin öz sözləri ilə.]',verified:'alıb',
 clubH:'bebiby Club',clubS:'Telefon nömrənizlə qoşulun. Hər alışın 5%-i hesabınıza bal kimi yazılır, növbəti sifarişdə ödəyirsiniz.',clubB:'Club-a qoşul',
 ftAbout:'Körpə yastıqları və hədiyyə qutuları. Bakı.',ftCols:[['Mağaza',['Yastıqlar','Hədiyyə qutuları','Əlavə üzlər','Club']],['Kömək',['Çatdırılma və ödəniş','Qaytarma','Sifarişimi izlə','Suallar']],['Əlaqə',['WhatsApp','Instagram · TikTok','Birmarket']]],nlPh:'E-poçt və ya telefon',nlB:'Abunə ol',nlOk:'Abunə oldunuz, təşəkkürlər!',
 coll:'Yastıqlar',collS:'Hamısı Bakıda tikilir, üzü çıxarılır və yuyulur.',home:'Ana səhifə',color:'Rəng',qty:'Say',buyNow:'Dərhal al',giftThis:'Hədiyyə kimi göndər',inStock:'Var',or:'və ya',mo:'ay',
 acc1:['Parça və yuyulma','Üzü çıxarılır, 30°C-də zərif rejimdə yuyulur. Ağardıcı istifadə etməyin.'],acc2:['Çatdırılma','Bakıda ertəsi gün, rayonlara 2–4 gün. [Rusiyaya çatdırılma: müddət və qiymət]'],acc3:['Təhlükəsiz istifadə','[Yaş tövsiyəsi və təhlükəsiz yuxu qaydaları. Mətn həkimlə razılaşdırılmalıdır.]'],
 also:'Bunlara da baxın',
 gH:'Hədiyyə qutuları',gS:'Doğum evinə, qırxa, ilk dişə və bir yaşa. Qutunu qırmızı lentlə bağlayırıq, kartı əl ilə yazırıq. Qaimədə qiymət olmur.',
 gFacts:['Göndərməzdən əvvəl qutunun şəklini WhatsApp-a atırıq.','İstəsəniz, kuryer kimdən olduğunu demir.','Ödəməni başqası da edə bilər, linki göndəririk.'],
 occ:{all:'Hamısı',dogum:'Doğum evinə',qirx:'40 gün',dis:'İlk diş',ad:'İlk ad günü'},budget:'Büdcə',bud:['Hamısı','60 ₼-a qədər','60 ₼-dan çox'],sendBox:'Qutunu göndər',more:'Ətraflı',noBox:'Bu seçimə uyğun qutu yoxdur.',
 how:'Sifariş necə olur',howSteps:['Qutunu seçirsiniz.','Kartda nə yazılacağını yazırsınız.','Ünvanı və vaxtı seçirsiniz.','Göndərməzdən əvvəl qutunun şəklini alırsınız.'],
 own:'Qutunu özünüz yığın',ownS:'İstənilən yastığı və üzləri seçin, qutunu, lenti və kartı biz əlavə edək.',ownB:'Yastıqlara keç',
 inside:'Qutuda nə var',itemNote:['Yastıq','Ehtiyat üz','Əl ilə yazırıq','Qaimədə qiymət olmur'],when:'Nə vaxt çatsın?',whenO:['Sabah','Birigün','Tarix seçin'],cardHint:'Kartın mətnini növbəti addımda yazırsınız. Hazır variantlar da var.',noCod:'Hədiyyədə qapıda ödəniş yoxdur, alan şəxs heç nə ödəmir.',photoWa:'Qutunun şəkli WhatsApp-a gəlir.',
 perks:[['Sürpriz','Kuryer alana yalnız gəlməzdən bir saat əvvəl zəng edir və kimdən olduğunu demir.'],['Doğum evinə','Resepsiyona təhvil veririk. [Doğum evlərinin siyahısı]'],['Başqası ödəyə bilər','Ödəniş linkini WhatsApp-da ailədən birinə göndərə bilərsiniz.']],
 gSteps:['Kart','Alan və vaxt','Ödəniş'],cardT:'Kartda nə yazılsın?',tpls:['Gözünüz aydın! Sağlam böyüsün.','Xoş gəldin, balaca!','İlk dişin mübarək!','Bir yaşın mübarək!'],cardFrom:'Kimdən',fromPh:'Məsələn: Əliyevlər',cardLim:'160 hərfə qədər',next:'Davam et',back:'Geri',
 toWho:'Kimə',toName:'Alanın adı',toTel:'Alanın telefonu',where:'Hara çatdıraq?',whereO:[['home','Evə','Ünvanı yazın'],['hosp','Doğum evinə','Resepsiyona təhvil veririk']],hospital:'Doğum evi',addr:'Ünvan',surprise:'Sürpriz',surpriseS:'Kuryer kimdən olduğunu demir və bir saat əvvəl zəng edir.',date:'Tarix',time:'Saat',times:['10:00–13:00','13:00–17:00','17:00–21:00'],
 youT:'Sizin məlumatınız',yName:'Adınız',yTel:'Telefonunuz',payT:'Ödəniş',someone:'Başqası ödəsin',someoneS:'Ödəniş linkini WhatsApp-da göndəririk',
 cartT:'Səbət',empty:'Səbət boşdur',emptyS:'Hələ heç nə seçməmisiniz.',goShop:'Yastıqlara bax',sub:'Məhsullar',ship:'Çatdırılma',free:'Pulsuz',disc:'Endirim',tot:'Cəmi',toFree:n=>`Pulsuz çatdırılmaya ${n} qalıb`,freeOk:'Çatdırılma pulsuzdur',checkout:'Sifarişə keç',remove:'Sil',
 coT:'Sifariş',city:'Şəhər',cities:{baku:'Bakı',sum:'Sumqayıt',gan:'Gəncə',reg:'Digər rayon'},name:'Ad, soyad',tel:'Telefon',note:'Kuryer üçün qeyd',payM:{cod:['Qapıda ödəniş','Nağd və ya kartla, əvvəl baxırsınız'],card:['Kartla onlayn','Visa, Mastercard'],taksit:['3 ay faizsiz taksit','BirKart, TamKart, Birbank'],wa:['WhatsApp ilə sifariş','Sifarişi WhatsApp-da təsdiqləyirik']},
 promo:'Promo kod',apply:'Tətbiq et',promoOk:p=>`${p}% endirim tətbiq olundu`,promoBad:'Belə kod yoxdur',place:'Sifarişi təsdiqlə',placeWa:'WhatsApp-da sifariş ver',req:'Bu xananı doldurun',telBad:'Nömrəni tam yazın',
 okT:'Sifarişiniz qəbul olundu',okS:'Sifariş nömrəsi',okNext:'Sonra nə olur',okSteps:['WhatsApp-a təsdiq mesajı gəlir.','Qutunu yığıb şəklini göndəririk.','Kuryer gəlməzdən əvvəl zəng edir.'],okGift:'Hədiyyə sifarişidir, alan şəxs qiyməti görmür.',payLink:'Ödəniş linki',copy:'Kopyala',copied:'Kopyalandı',okPts:n=>`Club hesabınıza ${n} bal yazıldı`,
 clubJ:'Telefon nömrənizlə qoşulun',join:'Qoşul',joined:'Club-dasınız',pts:'bal',yourCode:'Kodunuz',
 faq:'Suallar',faqs:[['Qapıda ödəniş necə olur?','Kuryer gəlir, məhsula baxırsınız, sonra nağd və ya kartla ödəyirsiniz.'],['Taksit necə olur?','BirKart, TamKart və ya Birbank kartı ilə məbləği 3 aya faizsiz bölə bilərsiniz.'],['Rusiyaya göndərirsiniz?','[Müddət, qiymət, ödəniş üsulu]'],['Yastıq neçə aylıq körpə üçündür?','[Yaş tövsiyəsi və təhlükəsiz istifadə qaydaları. Mətn həkimlə razılaşdırılmalıdır.]']],
 waMsg:'Salam! Sifariş vermək istəyirəm:',waAsk:'WhatsApp-da yazın',searchPh:'Yastıq, qutu, üz',noRes:'Heç nə tapılmadı',close:'Bağla',panel:'Panel',
 gTag:'Xoş gəldin',cardA:'Gözünüz aydın!',cardB:'Sağlam böyüsün'},
ru:{
 title:'bebiby — детские подушки и подарочные коробки',
 nav:['Подушки','Подарочные коробки','Чехлы','Club','Вопросы'],search:'Поиск',acc:'Профиль',cart:'Корзина',menu:'Меню',lang:'Язык',
 trust:['Оплата при получении','Рассрочка 3 месяца без % (BirKart, TamKart, Birbank)','По Баку на следующий день, в регионы 2–4 дня','Возврат в течение 14 дней'],
 tiles:[['Подушки','Четыре вида: муслин, бамбук, хлопок и дорожная.'],['Подарочные коробки','В роддом, на 40 дней, на первый зуб и на годик.'],['Сменные чехлы','Пока один в стирке, надеваете второй. 15 ₼.']],see:'Смотреть',
 best:'Чаще всего покупают',bestS:'У всех подушек чехол снимается и стирается.',rev:'отзывов',taksit:'в рассрочку на 3 мес.',add:'В корзину',added:'Добавлено в корзину',sold:'Нет в наличии',fav:'Запомнить',left:n=>`Осталось ${n} шт.`,
 giftH:'Подарочные коробки',giftS:'Перевязываем коробку красной лентой, открытку пишем от руки. Цены в накладной нет, а перед отправкой присылаем фото коробки в WhatsApp.',allBoxes:'Все коробки',seeBox:'Смотреть коробку',
 made:'Как мы шьём',madeS:'Каждую подушку шьют в Баку, в ателье [название]. В одной партии не больше [N] штук, чтобы каждую проверить руками.',
 spec:[['Ткань','100% хлопковый муслин, 4 слоя'],['Наполнитель','[материал]'],['Размер','[__ × __ см]'],['Чехол','Снимается, стирка при 30°C'],['Где шьём','Баку']],fabricLink:'О тканях',
 revH:'Что пишут покупатели',revS:'проверенных отзывов',revPh:'[Настоящий отзыв покупателя. Одно-два предложения, своими словами.]',verified:'купил(а)',
 clubH:'bebiby Club',clubS:'Вступайте по номеру телефона. 5% от каждой покупки возвращаются баллами, ими можно оплатить следующий заказ.',clubB:'Вступить в Club',
 ftAbout:'Детские подушки и подарочные коробки. Баку.',ftCols:[['Магазин',['Подушки','Подарочные коробки','Чехлы','Club']],['Помощь',['Доставка и оплата','Возврат','Где мой заказ','Вопросы']],['Контакты',['WhatsApp','Instagram · TikTok','Birmarket']]],nlPh:'E-mail или телефон',nlB:'Подписаться',nlOk:'Вы подписаны, спасибо!',
 coll:'Подушки',collS:'Все сшиты в Баку, чехол снимается и стирается.',home:'Главная',color:'Цвет',qty:'Количество',buyNow:'Купить сразу',giftThis:'Отправить в подарок',inStock:'Есть',or:'или',mo:'мес.',
 acc1:['Ткань и стирка','Чехол снимается, деликатная стирка при 30°C. Не отбеливать.'],acc2:['Доставка','По Баку на следующий день, в регионы 2–4 дня. [Доставка в Россию: сроки и цена]'],acc3:['Безопасное использование','[Возраст и правила безопасного сна. Текст нужно согласовать с врачом.]'],
 also:'Посмотрите также',
 gH:'Подарочные коробки',gS:'В роддом, на 40 дней, на первый зуб и на годик. Перевязываем красной лентой, открытку пишем от руки. Цены в накладной нет.',
 gFacts:['Перед отправкой присылаем фото коробки в WhatsApp.','Если хотите, курьер не скажет, от кого подарок.','Оплатить может другой человек, мы пришлём ссылку.'],
 occ:{all:'Все',dogum:'В роддом',qirx:'40 дней',dis:'Первый зуб',ad:'Первый год'},budget:'Бюджет',bud:['Все','до 60 ₼','дороже 60 ₼'],sendBox:'Отправить коробку',more:'Подробнее',noBox:'Под этот выбор коробок нет.',
 how:'Как оформить',howSteps:['Выбираете коробку.','Пишете текст открытки.','Указываете адрес и время.','Получаете фото коробки перед отправкой.'],
 own:'Соберите коробку сами',ownS:'Выберите любую подушку и чехлы, а коробку, ленту и открытку добавим мы.',ownB:'К подушкам',
 inside:'Что в коробке',itemNote:['Подушка','Запасной чехол','Пишем от руки','Без цены в накладной'],when:'Когда доставить?',whenO:['Завтра','Послезавтра','Выбрать дату'],cardHint:'Текст открытки напишете на следующем шаге. Есть готовые варианты.',noCod:'В подарочных заказах нет оплаты при получении, получатель ничего не платит.',photoWa:'Фото коробки придёт в WhatsApp.',
 perks:[['Сюрприз','Курьер звонит получателю только за час до приезда и не говорит, от кого подарок.'],['В роддом','Передаём на ресепшен. [Список роддомов]'],['Может оплатить другой','Ссылку на оплату можно отправить родственнику в WhatsApp.']],
 gSteps:['Открытка','Получатель и время','Оплата'],cardT:'Что написать в открытке?',tpls:['Поздравляем с рождением малыша!','Привет, малыш!','С первым зубиком!','С первым годиком!'],cardFrom:'От кого',fromPh:'Например: семья Алиевых',cardLim:'До 160 символов',next:'Дальше',back:'Назад',
 toWho:'Кому',toName:'Имя получателя',toTel:'Телефон получателя',where:'Куда доставить?',whereO:[['home','Домой','Укажите адрес'],['hosp','В роддом','Передаём на ресепшен']],hospital:'Роддом',addr:'Адрес',surprise:'Сюрприз',surpriseS:'Курьер не скажет, от кого подарок, и позвонит за час.',date:'Дата',time:'Время',times:['10:00–13:00','13:00–17:00','17:00–21:00'],
 youT:'Ваши данные',yName:'Ваше имя',yTel:'Ваш телефон',payT:'Оплата',someone:'Пусть оплатит другой',someoneS:'Пришлём ссылку на оплату в WhatsApp',
 cartT:'Корзина',empty:'Корзина пуста',emptyS:'Вы пока ничего не выбрали.',goShop:'К подушкам',sub:'Товары',ship:'Доставка',free:'Бесплатно',disc:'Скидка',tot:'Итого',toFree:n=>`До бесплатной доставки ${n}`,freeOk:'Доставка бесплатная',checkout:'К оформлению',remove:'Удалить',
 coT:'Заказ',city:'Город',cities:{baku:'Баку',sum:'Сумгаит',gan:'Гянджа',reg:'Другой район'},name:'Имя и фамилия',tel:'Телефон',note:'Комментарий для курьера',payM:{cod:['Оплата при получении','Наличными или картой, сначала посмотрите'],card:['Картой онлайн','Visa, Mastercard'],taksit:['Рассрочка 3 месяца без %','BirKart, TamKart, Birbank'],wa:['Заказ через WhatsApp','Подтвердим заказ в WhatsApp']},
 promo:'Промокод',apply:'Применить',promoOk:p=>`Скидка ${p}% применена`,promoBad:'Такого кода нет',place:'Подтвердить заказ',placeWa:'Заказать в WhatsApp',req:'Заполните поле',telBad:'Введите номер полностью',
 okT:'Заказ принят',okS:'Номер заказа',okNext:'Что дальше',okSteps:['В WhatsApp придёт подтверждение.','Соберём коробку и пришлём фото.','Курьер позвонит перед приездом.'],okGift:'Это подарочный заказ, получатель не увидит цену.',payLink:'Ссылка на оплату',copy:'Копировать',copied:'Скопировано',okPts:n=>`На счёт Club начислено ${n} баллов`,
 clubJ:'Вступите по номеру телефона',join:'Вступить',joined:'Вы в Club',pts:'баллов',yourCode:'Ваш код',
 faq:'Вопросы',faqs:[['Как работает оплата при получении?','Курьер приезжает, вы смотрите товар и платите наличными или картой.'],['Как работает рассрочка?','Картой BirKart, TamKart или Birbank сумму можно разделить на 3 месяца без процентов.'],['Доставляете в Россию?','[Сроки, цена, способ оплаты]'],['С какого возраста подушка?','[Возраст и правила безопасного использования. Текст нужно согласовать с врачом.]']],
 waMsg:'Здравствуйте! Хочу сделать заказ:',waAsk:'Написать в WhatsApp',searchPh:'Подушка, коробка, чехол',noRes:'Ничего не найдено',close:'Закрыть',panel:'Панель',
 gTag:'Привет, малыш',cardA:'С рождением!',cardB:'Растите здоровыми'},
en:{
 title:'bebiby — baby pillows and gift boxes',
 nav:['Pillows','Gift boxes','Covers','Club','FAQ'],search:'Search',acc:'Account',cart:'Bag',menu:'Menu',lang:'Language',
 trust:['Pay on delivery','3 months interest-free (BirKart, TamKart, Birbank)','Next day in Baku, 2–4 days to the regions','Returns within 14 days'],
 tiles:[['Pillows','Four kinds: muslin, bamboo, cotton and travel.'],['Gift boxes','For the hospital, the 40-day visit, the first tooth and turning one.'],['Spare covers','Use one while the other is in the wash. 15 ₼.']],see:'Shop',
 best:'Most bought',bestS:'Every pillow has a cover that comes off for washing.',rev:'reviews',taksit:'or in 3 instalments',add:'Add to bag',added:'Added to your bag',sold:'Sold out',fav:'Save',left:n=>`Only ${n} left`,
 giftH:'Gift boxes',giftS:'We tie the box with a red ribbon and write the card by hand. There’s no price on the delivery slip, and we send you a photo of the box on WhatsApp before it leaves.',allBoxes:'All boxes',seeBox:'See the box',
 made:'How we make them',madeS:'Every pillow is sewn in Baku at [workshop name]. We keep batches to [N] pieces or fewer so each one gets checked by hand.',
 spec:[['Fabric','100% cotton muslin, 4 layers'],['Filling','[material]'],['Size','[__ × __ cm]'],['Cover','Removable, washes at 30°C'],['Made in','Baku']],fabricLink:'About the fabrics',
 revH:'What buyers say',revS:'verified reviews',revPh:'[A real customer review. One or two sentences in their own words.]',verified:'bought',
 clubH:'bebiby Club',clubS:'Join with your phone number. 5% of every order comes back as points you can spend on the next one.',clubB:'Join the Club',
 ftAbout:'Baby pillows and gift boxes. Baku.',ftCols:[['Shop',['Pillows','Gift boxes','Covers','Club']],['Help',['Delivery and payment','Returns','Track my order','FAQ']],['Contact',['WhatsApp','Instagram · TikTok','Birmarket']]],nlPh:'Email or phone',nlB:'Subscribe',nlOk:'You’re subscribed. Thank you!',
 coll:'Pillows',collS:'All sewn in Baku, all with a removable, washable cover.',home:'Home',color:'Colour',qty:'Quantity',buyNow:'Buy now',giftThis:'Send as a gift',inStock:'In stock',or:'or',mo:'mo',
 acc1:['Fabric and washing','The cover comes off. Gentle wash at 30°C, no bleach.'],acc2:['Delivery','Next day in Baku, 2–4 days to the regions. [Delivery to Russia: time and price]'],acc3:['Safe use','[Age guidance and safe sleep rules. This text needs a doctor’s approval.]'],
 also:'You might also look at',
 gH:'Gift boxes',gS:'For the hospital, the 40-day visit, the first tooth and turning one. We tie each box with a red ribbon and write the card by hand. No price on the delivery slip.',
 gFacts:['We send you a photo of the box on WhatsApp before it leaves.','If you like, the courier won’t say who it’s from.','Someone else can pay. We send them a link.'],
 occ:{all:'All',dogum:'Hospital',qirx:'40 days',dis:'First tooth',ad:'First birthday'},budget:'Budget',bud:['Any','Up to 60 ₼','Over 60 ₼'],sendBox:'Send this box',more:'Details',noBox:'No boxes match this filter.',
 how:'How it works',howSteps:['Pick a box.','Write what goes on the card.','Choose the address and time.','Get a photo of the box before it’s sent.'],
 own:'Build your own box',ownS:'Pick any pillow and covers, and we’ll add the box, ribbon and card.',ownB:'Go to pillows',
 inside:'What’s in the box',itemNote:['Pillow','Spare cover','Written by hand','No price on the slip'],when:'When should it arrive?',whenO:['Tomorrow','Day after','Pick a date'],cardHint:'You’ll write the card on the next step. There are ready-made lines too.',noCod:'Gift orders can’t be paid on delivery, so the recipient pays nothing.',photoWa:'A photo of the box comes to your WhatsApp.',
 perks:[['Surprise','The courier calls the recipient only an hour before arriving and doesn’t say who it’s from.'],['To the hospital','We hand it to reception. [List of maternity hospitals]'],['Someone else can pay','Send the payment link to a relative on WhatsApp.']],
 gSteps:['Card','Recipient and time','Payment'],cardT:'What should the card say?',tpls:['Congratulations on your little one!','Welcome to the world, little one.','Happy first tooth!','Happy first birthday!'],cardFrom:'From',fromPh:'e.g. The Aliyev family',cardLim:'Up to 160 characters',next:'Continue',back:'Back',
 toWho:'Who is it for',toName:'Recipient’s name',toTel:'Recipient’s phone',where:'Where should we deliver?',whereO:[['home','Home','Enter the address'],['hosp','Maternity hospital','We hand it to reception']],hospital:'Hospital',addr:'Address',surprise:'Surprise',surpriseS:'The courier won’t say who it’s from and calls an hour ahead.',date:'Date',time:'Time',times:['10:00–13:00','13:00–17:00','17:00–21:00'],
 youT:'Your details',yName:'Your name',yTel:'Your phone',payT:'Payment',someone:'Someone else pays',someoneS:'We send a payment link on WhatsApp',
 cartT:'Your bag',empty:'Your bag is empty',emptyS:'You haven’t picked anything yet.',goShop:'Go to pillows',sub:'Items',ship:'Delivery',free:'Free',disc:'Discount',tot:'Total',toFree:n=>`${n} more for free delivery`,freeOk:'Delivery is free',checkout:'Checkout',remove:'Remove',
 coT:'Checkout',city:'City',cities:{baku:'Baku',sum:'Sumgait',gan:'Ganja',reg:'Other region'},name:'Full name',tel:'Phone',note:'Note for the courier',payM:{cod:['Pay on delivery','Cash or card, after you see it'],card:['Card online','Visa, Mastercard'],taksit:['3 months interest-free','BirKart, TamKart, Birbank'],wa:['Order on WhatsApp','We confirm the order on WhatsApp']},
 promo:'Promo code',apply:'Apply',promoOk:p=>`${p}% discount applied`,promoBad:'That code doesn’t exist',place:'Place order',placeWa:'Order on WhatsApp',req:'Please fill this in',telBad:'Enter the full number',
 okT:'Your order is in',okS:'Order number',okNext:'What happens next',okSteps:['You get a confirmation on WhatsApp.','We pack the box and send you a photo.','The courier calls before arriving.'],okGift:'This is a gift order, so the recipient won’t see the price.',payLink:'Payment link',copy:'Copy',copied:'Copied',okPts:n=>`${n} points added to your Club account`,
 clubJ:'Join with your phone number',join:'Join',joined:'You’re in the Club',pts:'points',yourCode:'Your code',
 faq:'FAQ',faqs:[['How does pay on delivery work?','The courier arrives, you look at the item, then pay in cash or by card.'],['How do instalments work?','With a BirKart, TamKart or Birbank card you can split the amount over 3 months with no interest.'],['Do you ship to Russia?','[Time, price, payment method]'],['What age is the pillow for?','[Age guidance and safe use rules. This text needs a doctor’s approval.]']],
 waMsg:'Hi! I’d like to place an order:',waAsk:'Message us on WhatsApp',searchPh:'Pillow, box, cover',noRes:'Nothing found',close:'Close',panel:'Admin',
 gTag:'Welcome',cardA:'Congratulations!',cardB:'Wishing you joy'}};
const T_=()=>TX[L()];
const t=k=>TX[L()][k];
