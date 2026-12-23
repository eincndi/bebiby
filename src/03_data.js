/* ================= data ================= */
const KEY='bebiby-v5';
const LANGS=['az','ru','en'];
const today=()=>new Date().toISOString().slice(0,10);
const dayAgo=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
function seed(){
 const P=[
  {id:'melek',n:'Mələk',p:39,old:0,stock:20,art:'prot',kind:'angel',bg:'blush',colors:['#F2C9CF'],img:'/img/angel.webp',imgs:['/img/angel.webp','/img/life1.webp'],badge:{az:'Çox satılan',ru:'Хит',en:'Bestseller'},on:true,
   az:{sub:'Çəhrayı, taclı, qanadlı',desc:'Çəhrayı məxmər, başında qızılı tac, kürəyində ulduz naxışlı iki qanad. Körpə arxaya yıxılanda başını və kürəyini yumşaq yastıq qarşılayır.'},
   ru:{sub:'Розовый, с короной и крылышками',desc:'Розовый велюр, золотая корона и два крылышка со звёздами. Если малыш падает назад, голову и спину встречает мягкая подушка.'},
   en:{sub:'Pink, with a crown and wings',desc:'Pink velour with a little gold crown and two star-stitched wings. When baby tips backwards, a soft cushion meets the head and back.'}},
  {id:'astronavt',n:'Astronavt',p:39,old:0,stock:20,art:'prot',kind:'astro',bg:'sky',colors:['#F4F2EE'],img:'/img/astronaut.webp',imgs:['/img/astronaut.webp','/img/life3.webp'],badge:{az:'Yeni',ru:'Новинка',en:'New'},on:true,
   az:{sub:'Ağ, antenalı',desc:'Ağ skafandr: başlıqda gümüşü halqa, üstündə kiçik antena, belində ulduzlu nişan. Oğlanlar da, qızlar da sevir.'},
   ru:{sub:'Белый, с антенной',desc:'Белый скафандр: серебристое кольцо шлема, антенна сверху и нашивка со звездой. Нравится и мальчикам, и девочкам.'},
   en:{sub:'White, with an antenna',desc:'A white space suit: a silver helmet ring, a tiny antenna on top and a star badge on the belt.'}},
  {id:'ari',n:'Arı',p:35,old:0,stock:20,art:'prot',kind:'bee',bg:'sand',colors:['#F2CF63'],img:'/img/bee.webp',imgs:['/img/bee.webp','/img/life2.webp'],badge:{az:'İlk addımlar',ru:'Первые шаги',en:'First steps'},on:true,
   az:{sub:'Sarı, zolaqlı, şəffaf qanadlı',desc:'Sarı-qəhvəyi zolaqlar, iki antena və torlu şəffaf qanadlar. Yay üçün yüngül seçim.'},
   ru:{sub:'Жёлтая, в полоску',desc:'Жёлто-коричневые полоски, две антенны и прозрачные сетчатые крылышки. Лёгкий вариант на лето.'},
   en:{sub:'Yellow, striped, mesh wings',desc:'Yellow and brown stripes, two antennae and see-through mesh wings. A light pick for summer.'}},
  {id:'kepenek',n:'Kəpənək',p:35,old:0,stock:20,art:'prot',kind:'butterfly',bg:'blush',colors:['#CDB7E3'],img:'/img/butterfly.webp',imgs:['/img/butterfly.webp'],badge:{az:'',ru:'',en:''},on:true,
   az:{sub:'Yasəmən rəngli, böyük qanadlı',desc:'Yasəmən rəngli məxmər, buruq antenalar və şaftalı rəngli böyük kəpənək qanadları.'},
   ru:{sub:'Сиреневая, с большими крыльями',desc:'Сиреневый велюр, закрученные антенны и большие персиковые крылья бабочки.'},
   en:{sub:'Lilac, with big wings',desc:'Lilac velour, curly antennae and big peach butterfly wings.'}},
  {id:'bayqus',n:'Bayquş',p:35,old:0,stock:20,art:'prot',kind:'owl',bg:'crm',colors:['#A9744C'],img:'/img/owl.webp',imgs:['/img/owl.webp'],badge:{az:'',ru:'',en:''},on:true,
   az:{sub:'Qəhvəyi, iri gözlü',desc:'Karamel rəngli bayquş: iri tikmə gözlər, kiçik dimdik və lələk naxışlı krem qarın.'},
   ru:{sub:'Коричневая, с большими глазами',desc:'Карамельная сова: большие вышитые глаза, маленький клюв и кремовый животик с узором перьев.'},
   en:{sub:'Brown, with big eyes',desc:'A caramel owl with big stitched eyes, a tiny beak and a cream feather-pattern belly.'}},
  {id:'fil',n:'Fil',p:35,old:42,stock:20,art:'prot',kind:'elephant',bg:'sky',colors:['#AEBBC8'],img:'/img/elephant.webp',imgs:['/img/elephant.webp'],badge:{az:'Endirim',ru:'Скидка',en:'Sale'},on:true,
   az:{sub:'Boz-mavi, iri qulaqlı',desc:'Yumşaq boz-mavi fil: çəhrayı içli iri qulaqlar, kiçik xortum və ürək naxışı.'},
   ru:{sub:'Серо-голубой, с большими ушами',desc:'Мягкий серо-голубой слонёнок: большие уши с розовой подкладкой, хоботок и вышитое сердечко.'},
   en:{sub:'Grey-blue, big ears',desc:'A soft grey-blue elephant with big pink-lined ears, a little trunk and a stitched heart.'}},
  {id:'aslan',n:'Aslan',p:35,old:0,stock:20,art:'prot',kind:'lion',bg:'sand',colors:['#E0A24E'],img:'/img/lion.webp',imgs:['/img/lion.webp'],badge:{az:'',ru:'',en:''},on:true,
   az:{sub:'Xardal rəngli, yalmanlı',desc:'Tüklü karamel yalman, kiçik qulaqlar və ucu püskülü quyruq.'},
   ru:{sub:'Горчичный, с гривой',desc:'Пушистая карамельная грива, маленькие ушки и хвостик с кисточкой.'},
   en:{sub:'Mustard, with a mane',desc:'A fluffy caramel mane, little round ears and a tufted tail.'}},
  {id:'panda',n:'Panda',p:35,old:0,stock:20,art:'prot',kind:'panda',bg:'sage',colors:['#F3EFE6'],img:'/img/panda.webp',imgs:['/img/panda.webp'],badge:{az:'',ru:'',en:''},on:true,
   az:{sub:'Krem-qara, bambuk yarpaqlı',desc:'Krem rəngli panda: qara qulaqlar, qara qol yamaqları və tikmə bambuk yarpağı.'},
   ru:{sub:'Кремово-чёрная',desc:'Кремовая панда: чёрные ушки, чёрные лапки и вышитый листик бамбука.'},
   en:{sub:'Cream and black',desc:'A cream panda with black ears, black arm patches and a stitched bamboo leaf.'}}];
 const B=[
  {id:'xos',img:'/img/box_xos.webp',p:59,box:'#F6EEE3',bg:'blush',tag:{az:'Xoş gəldin',ru:'Привет, малыш',en:'Welcome'},ex:'prot',exk:'angel',occ:'dogum',badge:{az:'Çox seçilən',ru:'Чаще выбирают',en:'Most chosen'},on:true,
   az:{n:'Xoş gəldin',occ:'Doğum evinə, ilk günlərə',inside:['Mələk qoruyucu','Muslin bələk','Əl ilə yazılmış kart','Qırmızı lentli qutu'],story:'Körpə doğulan gün gedən qutu. Qoruyucu bir az sonra, oturmağa başlayanda lazım olacaq, bələk isə ilk gündən.'},
   ru:{n:'Привет, малыш',occ:'В роддом, на первые дни',inside:['Защита «Ангел»','Муслиновая пелёнка','Открытка от руки','Коробка с красной лентой'],story:'Коробка на день рождения малыша. Защита пригодится, когда он начнёт садиться, а пелёнка — с первого дня.'},
   en:{n:'Welcome',occ:'For the hospital and first days',inside:['Angel protector','Muslin swaddle','Handwritten card','Box with a red ribbon'],story:'For the day the baby arrives. The protector comes into its own once baby starts sitting up; the swaddle is for day one.'}},
  {id:'qirx',img:'/img/box_qirx.webp',p:55,box:'#F3E3D3',bg:'sand',tag:{az:'40 gün',ru:'40 дней',en:'40 days'},ex:'prot',exk:'elephant',occ:'qirx',badge:{az:'Ənənəvi',ru:'Традиция',en:'Tradition'},on:true,
   az:{n:'40 gün',occ:'Gözaydınlığı ziyarəti üçün',inside:['Fil qoruyucu','Qızılı möhürlü kart','Qırmızı lentli qutu'],story:'Körpənin qırxı çıxandan sonra ziyarətə gedirlər. Bu qutu o ziyarət üçündür.'},
   ru:{n:'40 дней',occ:'На визит после 40 дней',inside:['Защита «Слонёнок»','Открытка с золотой печатью','Коробка с красной лентой'],story:'Малыша навещают, когда пройдут первые сорок дней. Эта коробка для такого визита.'},
   en:{n:'40 days',occ:'For the 40-day visit',inside:['Elephant protector','Card with a gold seal','Box with a red ribbon'],story:'In Azerbaijan, family and friends visit once the baby’s first forty days are over. This box is for that visit.'}},
  {id:'dis',img:'/img/box_dis.webp',p:49,box:'#E7EFE4',bg:'sage',tag:{az:'İlk diş',ru:'Первый зуб',en:'First tooth'},ex:'prot',exk:'bee',occ:'dis',badge:{az:'',ru:'',en:''},on:true,
   az:{n:'Diş hədiyi',occ:'İlk diş mərasiminə',inside:['Arı qoruyucu','Kart','Kiçik kisə'],story:'İlk diş çıxanda hədik bişirib qonaq çağırırlar. Bu vaxt körpə adətən oturur və ilk addımlara hazırlaşır.'},
   ru:{n:'Первый зуб',occ:'На праздник первого зуба',inside:['Защита «Пчёлка»','Открытка','Мешочек'],story:'Когда прорезается первый зуб, варят хедик и зовут гостей. В это время малыш уже сидит и готовится к первым шагам.'},
   en:{n:'First tooth',occ:'For the first-tooth party',inside:['Bee protector','Card','Small pouch'],story:'When the first tooth comes through, families cook hedik and invite guests. By then baby is sitting up and getting ready to walk.'}},
  {id:'ad',p:65,box:'#F6EEE3',bg:'sky',tag:{az:'1 yaş',ru:'1 год',en:'One'},ex:'prot',exk:'astro',occ:'ad',img:'/img/life3.webp',badge:{az:'',ru:'',en:''},on:true,
   az:{n:'İlk ad günü',occ:'Bir yaşa',inside:['Astronavt qoruyucu','Muslin bələk','Ad günü kartı','Qutu'],story:'Bir yaş ilk addımların vaxtıdır. Astronavt qoruyucu, muslin bələk və kart.'},
   ru:{n:'Первый год',occ:'На первый день рождения',inside:['Защита «Астронавт»','Муслиновая пелёнка','Открытка ко дню рождения','Коробка'],story:'Год — время первых шагов. Защита «Астронавт», муслиновая пелёнка и открытка.'},
   en:{n:'First birthday',occ:'For turning one',inside:['Astronaut protector','Muslin swaddle','Birthday card','Box'],story:'Turning one is when first steps happen. The astronaut protector, a muslin swaddle and a card.'}}];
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
  settings:{wa:'994000000000',fees:{baku:3,sum:4,gan:5,reg:6},free:60,cut:18,off:[],cod:true,card:false,taksit:false,waOrder:true,store:'bebiby'},
  bar:{az:'Bakıda ertəsi gün çatdırılma · Qapıda ödəniş · 3 ay faizsiz taksit',ru:'По Баку доставка на следующий день · Оплата при получении · Рассрочка 3 месяца без %',en:'Next-day delivery in Baku · Pay on delivery · 3 months interest-free'},
  slides:[
   {id:'s1',kind:'home',img:'/img/life1.webp',on:true,l1:'#/kolleksiya',l2:'#/hediyye',
    az:{h:'Yıxılsa da,\nbaşı yumşağa düşür.',lead:'Kürəyə taxılan qoruyucu yastıq: körpə arxaya yıxılanda başını və kürəyini qoruyur. 8 model, 35 ₼-dan. Pulu qapıda verirsiniz.',c1:'Modellərə bax',c2:'Hədiyyə qutuları'},
    ru:{h:'Упал —\nа голове мягко.',lead:'Защитная подушка-рюкзачок: смягчает падение назад, бережёт голову и спину. 8 моделей, от 35 ₼. Оплата при получении.',c1:'Смотреть модели',c2:'Подарочные коробки'},
    en:{h:'Tumbles happen.\nSoft landings too.',lead:'A little backpack cushion that softens backward falls for the head and back. 8 designs from 35 ₼. Pay at the door.',c1:'See the designs',c2:'Gift boxes'}},
   {id:'s2',kind:'sky',img:'/img/life2.webp',on:true,l1:'#/p/ari',l2:'#/kolleksiya',
    az:{h:'İlk addımlar\nqorxusuz.',lead:'Oturmağa, emekləməyə, ilk addımlara keçəndə körpələr tez-tez arxaya yıxılır. Qoruyucu yüngüldür, qayışları tənzimlənir, körpəyə mane olmur.',c1:'Arıya bax',c2:'Bütün modellər'},
    ru:{h:'Первые шаги\nбез страха.',lead:'Когда малыш учится сидеть, ползать и ходить, он часто падает назад. Защита лёгкая, ремешки регулируются и не мешают двигаться.',c1:'Смотреть «Пчёлку»',c2:'Все модели'},
    en:{h:'First steps,\nless worry.',lead:'Sitting, crawling, first steps: babies tip backwards a lot. The protector is light, the straps adjust, and it doesn’t get in the way.',c1:'See the bee',c2:'All designs'}},
   {id:'s3',kind:'gift',img:'/img/life3.webp',on:true,l1:'#/hediyye',l2:'#/qutu/ad',
    az:{h:'Qırxa, ilk dişə,\nbir yaşa.',lead:'Qutunu biz yığırıq: qoruyucu, əl ilə yazılmış kart və qırmızı lent. Qaimədə qiymət yazılmır.',c1:'Hədiyyə qutuları',c2:'Bir yaş qutusu'},
    ru:{h:'На 40 дней,\nпервый зуб, годик.',lead:'Коробку соберём мы: защита, открытка от руки и красная лента. Цены в накладной не будет.',c1:'Подарочные коробки',c2:'Коробка на годик'},
    en:{h:'For visits,\nfirst teeth, first birthdays.',lead:'We pack the box: a protector, a handwritten card and a red ribbon. No price on the delivery slip.',c1:'Gift boxes',c2:'The first birthday box'}}],
  popup:{on:true,delay:8,code:'XOSGELDIN',pct:10,
   az:{t:'İlk sifarişə 10% endirim',x:'Nömrənizi yazın, kodu WhatsApp-a göndərək. Bununla Club-a da qoşulmuş olursunuz.',b:'Kodu göndərin'},
   ru:{t:'Скидка 10% на первый заказ',x:'Оставьте номер, и мы пришлём код в WhatsApp. Заодно вы вступите в Club.',b:'Прислать код'},
   en:{t:'10% off your first order',x:'Leave your number and we’ll send the code to WhatsApp. You’ll also join the Club.',b:'Send me the code'}},
  products:P,boxes:B,
  codes:[{c:'XOSGELDIN',pct:10,on:true,used:7},{c:'QIRXGUN',pct:5,on:true,used:3}],
  orders,visits,
  reviews:[{id:'r1',name:'[Ad S.]',city:'Bakı',item:'Xoş gəldin',on:true,demo:true},{id:'r2',name:'[Ad M.]',city:'Sumqayıt',item:'Mələk',on:true,demo:true},{id:'r3',name:'[Ad N.]',city:'Gəncə',item:'40 gün',on:true,demo:true}],
  club:[{tel:'+994 50 *** ** 12',pts:120,d:dayAgo(9)},{tel:'+994 55 *** ** 47',pts:45,d:dayAgo(4)},{tel:'+994 70 *** ** 03',pts:79,d:dayAgo(1)}],
  carts:[{d:dayAgo(1),tel:'+994 51 *** ** 88',items:'Mələk ×1',tot:39},{d:dayAgo(2),tel:'—',items:'40 gün qutusu',tot:69}],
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
/* catalog: baby head-protector backpacks */
Object.assign(TX.az,{
 title:'bebiby — körpələr üçün baş qoruyucu yastıqlar',
 nav:['Qoruyucular','Hədiyyə qutuları','','Club','Suallar'],
 tiles:[['Qoruyucular','8 model: mələk, astronavt, arı, kəpənək, bayquş, fil, aslan, panda.'],['Hədiyyə qutuları','Doğum evinə, qırxa, ilk dişə və bir yaşa.'],['Necə qoruyur','Körpə arxaya yıxılanda başı və kürəyi yumşaq yastığa düşür.']],
 bestS:'Yüngül, qayışları tənzimlənir, maşında yuyulur.',
 made:'Necə qoruyur',madeS:'Körpə oturmağı, emekləməyi və yeriməyi öyrənəndə tez-tez arxaya yıxılır. Qoruyucu çanta kimi kürəyə taxılır: yuvarlaq hissə başın arxasında, gövdə kürəkdə durur. Yıxılanda zərbəni yumşaq dolğu qarşılayır.',
 spec:[['Üz parçası','[Kristal məxmər / pambıq]'],['Dolğu','[PP pambıq]'],['Çəki','[~200 q]'],['Ölçü','[__ × __ sm]'],['Yaş','[6 ay – 3 yaş]']],fabricLink:'Modellərə bax',
 ftAbout:'Körpələr üçün baş qoruyucu yastıqlar və hədiyyə qutuları. Bakı.',ftCols:[['Mağaza',['Qoruyucular','Hədiyyə qutuları','Club']],['Kömək',['Çatdırılma və ödəniş','Qaytarma','Sifarişimi izlə','Suallar']],['Əlaqə',['WhatsApp','Instagram · TikTok','Birmarket']]],
 coll:'Qoruyucular',collS:'Bütün modellər eyni ölçüdə, qayışları tənzimlənir.',
 acc1:['Parça və yuyulma','30°C-də zərif rejimdə, torbada yuyun. Ağardıcı istifadə etməyin, quruducuya qoymayın.'],
 acc3:['Təhlükəsiz istifadə','Qoruyucunu yalnız körpə oyananda və yanında böyük olanda taxın, yuxuda taxmayın. Qayışlar sıxmamalıdır: arasından iki barmaq keçməlidir. Qoruyucu yıxılmanın zərbəsini yumşaldır, lakin nəzarəti əvəz etmir.'],
 own:'Qutunu özünüz yığın',ownS:'İstənilən modeli seçin, qutunu, lenti və kartı biz əlavə edək.',ownB:'Modellərə keç',
 itemNote:['Qoruyucu','Muslin bələk','Əl ilə yazırıq','Qaimədə qiymət olmur'],
 faqs:[['Qapıda ödəniş necə olur?','Kuryer gəlir, məhsula baxırsınız, sonra nağd və ya kartla ödəyirsiniz.'],['Taksit necə olur?','BirKart, TamKart və ya Birbank kartı ilə məbləği 3 aya faizsiz bölə bilərsiniz.'],['Neçə aylıq körpə üçündür?','Körpə oturmağa başlayandan ilk addımların bitməsinə qədər, adətən [6 ay – 3 yaş].'],['Yuxuda taxmaq olar?','Xeyr. Qoruyucu yalnız oyaq vaxtda və böyük yanında olanda taxılır.'],['Necə yuyulur?','30°C-də zərif rejimdə, yuyucu torbada. Quruducuya qoymayın.'],['Rusiyaya göndərirsiniz?','[Müddət, qiymət, ödəniş üsulu]']],
 goShop:'Modellərə bax',searchPh:'Mələk, arı, qutu'});
Object.assign(TX.ru,{
 title:'bebiby — защитные подушки для головы малыша',
 nav:['Защита','Подарочные коробки','','Club','Вопросы'],
 tiles:[['Защита','8 моделей: ангел, астронавт, пчёлка, бабочка, сова, слонёнок, лев, панда.'],['Подарочные коробки','В роддом, на 40 дней, на первый зуб и на годик.'],['Как защищает','Если малыш падает назад, голова и спина попадают на мягкую подушку.']],
 bestS:'Лёгкие, ремешки регулируются, можно стирать в машинке.',
 made:'Как защищает',madeS:'Когда малыш учится сидеть, ползать и ходить, он часто падает назад. Защита надевается как рюкзачок: круглая часть за головой, основа на спине. При падении удар принимает мягкий наполнитель.',
 spec:[['Ткань','[Кристалл-велюр / хлопок]'],['Наполнитель','[Синтепух PP]'],['Вес','[~200 г]'],['Размер','[__ × __ см]'],['Возраст','[6 мес – 3 года]']],fabricLink:'Смотреть модели',
 ftAbout:'Защитные подушки для головы малыша и подарочные коробки. Баку.',ftCols:[['Магазин',['Защита','Подарочные коробки','Club']],['Помощь',['Доставка и оплата','Возврат','Отследить заказ','Вопросы']],['Контакты',['WhatsApp','Instagram · TikTok','Birmarket']]],
 coll:'Защита',collS:'Все модели одного размера, ремешки регулируются.',
 acc1:['Ткань и стирка','Стирайте при 30°C в деликатном режиме, в мешке. Без отбеливателя и сушильной машины.'],
 acc3:['Безопасность','Надевайте защиту, только когда малыш не спит и рядом взрослый. Не надевайте для сна. Ремешки не должны давить: под ними должны проходить два пальца. Защита смягчает удар, но не заменяет присмотр.'],
 own:'Соберите коробку сами',ownS:'Выберите любую модель, а коробку, ленту и открытку добавим мы.',ownB:'К моделям',
 itemNote:['Защита','Муслиновая пелёнка','Пишем от руки','Без цены в накладной'],
 faqs:[['Как работает оплата при получении?','Курьер приезжает, вы смотрите товар и платите наличными или картой.'],['Как работает рассрочка?','С картой BirKart, TamKart или Birbank сумму можно разделить на 3 месяца без процентов.'],['С какого возраста?','С момента, когда малыш начинает садиться, и до уверенной ходьбы, обычно [6 мес – 3 года].'],['Можно ли надевать для сна?','Нет. Только когда малыш не спит и рядом взрослый.'],['Как стирать?','При 30°C в деликатном режиме, в мешке для стирки. Не сушить в машине.'],['Отправляете в Россию?','[Сроки, стоимость, способ оплаты]']],
 goShop:'Смотреть модели',searchPh:'Ангел, пчёлка, коробка'});
Object.assign(TX.en,{
 title:'bebiby — head protector cushions for babies',
 nav:['Protectors','Gift boxes','','Club','FAQ'],
 tiles:[['Protectors','8 designs: angel, astronaut, bee, butterfly, owl, elephant, lion, panda.'],['Gift boxes','For the hospital, the 40-day visit, the first tooth and turning one.'],['How it protects','When baby tips backwards, the head and back land on a soft cushion.']],
 bestS:'Light, adjustable straps, machine washable.',
 made:'How it protects',madeS:'Babies learning to sit, crawl and walk tip backwards a lot. The protector is worn like a tiny backpack: the round part sits behind the head and the body rests on the back. In a fall, the soft filling takes the bump.',
 spec:[['Fabric','[Crystal velour / cotton]'],['Filling','[PP fibre]'],['Weight','[~200 g]'],['Size','[__ × __ cm]'],['Age','[6 months – 3 years]']],fabricLink:'See the designs',
 ftAbout:'Head protector cushions for babies and gift boxes. Baku.',ftCols:[['Shop',['Protectors','Gift boxes','Club']],['Help',['Delivery and payment','Returns','Track my order','FAQ']],['Contact',['WhatsApp','Instagram · TikTok','Birmarket']]],
 coll:'Protectors',collS:'Every design is the same size, with adjustable straps.',
 acc1:['Fabric and washing','Wash at 30°C on a gentle cycle in a laundry bag. No bleach, no tumble dryer.'],
 acc3:['Safe use','Only put it on while baby is awake and an adult is nearby, never for sleep. The straps shouldn’t press: two fingers should fit underneath. It softens falls but doesn’t replace supervision.'],
 own:'Build your own box',ownS:'Pick any design and we’ll add the box, ribbon and card.',ownB:'See the designs',
 itemNote:['Protector','Muslin swaddle','Handwritten','No price on the slip'],
 faqs:[['How does pay on delivery work?','The courier arrives, you check the item, then pay in cash or by card.'],['How does the instalment plan work?','With a BirKart, TamKart or Birbank card you can split the amount over 3 months, interest-free.'],['What age is it for?','From when baby starts sitting up until walking is steady, usually [6 months – 3 years].'],['Can baby sleep in it?','No. Only while awake and with an adult nearby.'],['How do I wash it?','30°C on a gentle cycle in a laundry bag. No tumble dryer.'],['Do you ship to Russia?','[Time, price, payment method]']],
 goShop:'See the designs',searchPh:'Angel, bee, box'});
Object.assign(TX.az,{tileB:['Modellərə bax','Qutulara bax','Ətraflı'],allP:'Hamısına bax'});
Object.assign(TX.ru,{tileB:['Смотреть модели','Смотреть коробки','Подробнее'],allP:'Смотреть все'});
Object.assign(TX.en,{tileB:['Shop protectors','Shop gift boxes','Learn more'],allP:'Shop all'});
Object.assign(TX.az,{spec:[['Qayışlar','Tənzimlənir, çiyni sıxmır'],['Yuyulma','Maşında, 30°C, torbada'],['Modellər','8 personaj, eyni ölçü'],['Üz parçası','[Kristal məxmər / pambıq]'],['Dolğu','[PP pambıq]'],['Çəki','[~200 q]'],['Yaş','[6 ay – 3 yaş]']]});
Object.assign(TX.ru,{spec:[['Ремешки','Регулируются, не давят на плечи'],['Стирка','В машинке, 30°C, в мешке'],['Модели','8 персонажей, один размер'],['Ткань','[Кристалл-велюр / хлопок]'],['Наполнитель','[Синтепух PP]'],['Вес','[~200 г]'],['Возраст','[6 мес – 3 года]']]});
Object.assign(TX.en,{spec:[['Straps','Adjustable, easy on the shoulders'],['Washing','Machine, 30°C, in a laundry bag'],['Designs','8 characters, one size'],['Fabric','[Crystal velour / cotton]'],['Filling','[PP fibre]'],['Weight','[~200 g]'],['Age','[6 months – 3 years]']]});
