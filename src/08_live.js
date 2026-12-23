/* ================= live data (Supabase) ================= */
const SB_URL='https://pkfgmhemfdmhxaofrmih.supabase.co';
const SB_KEY='sb_publishable_F2RtBjxljdYdw0qHUdPWWw___SSFb1E';
const sb=(window.supabase&&window.supabase.createClient)?window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,storageKey:'bebiby-admin'}}):null;
const CK=['settings','bar','slides','popup','products','boxes','rewards','redeems'];
let SNAP={};
const ERRMSG={az:{tel:'Telefon nömrəsini tam yazın',fields:'Ad və ünvanı yazın',gift_cod:'Hədiyyədə qapıda ödəniş yoxdur',empty:'Səbət boşdur',item:'Bu məhsuldan kifayət qədər qalmayıb',points:'Bal çatmır',net:'Əlaqə alınmadı, bir az sonra yenidən yoxlayın'},
 ru:{tel:'Введите номер полностью',fields:'Укажите имя и адрес',gift_cod:'Для подарка нет оплаты при получении',empty:'Корзина пуста',item:'Этого товара недостаточно на складе',points:'Недостаточно баллов',net:'Нет связи, попробуйте чуть позже'},
 en:{tel:'Enter the full phone number',fields:'Enter your name and address',gift_cod:'Gifts can’t be paid on delivery',empty:'Your bag is empty',item:'Not enough of this item in stock',points:'Not enough points',net:'Couldn’t connect. Please try again shortly'}};
function errText(e){const m=String((e&&e.message)||e||'');const E=ERRMSG[L()];for(const k of ['gift_cod','tel','fields','empty','points'])if(m.includes(k))return E[k];if(m.includes('item:'))return E.item;return E.net}
async function rpc(fn,args){if(!sb)throw new Error('net');const {data,error}=await sb.rpc(fn,args);if(error)throw error;return data}
/* content */
async function loadContent(){if(!sb)return;try{
 const {data,error}=await sb.from('content').select('key,value');if(error)throw error;
 data.forEach(r=>{D[r.key]=r.value});payGate();
 const rv=await sb.from('reviews').select('id,name,city,body,pid,stars,photo').eq('shown',true).order('created_at',{ascending:false}).limit(12);
 D.reviews=(rv.data||[]).map(x=>({id:x.id,name:x.name,city:x.city||'',pid:x.pid,stars:x.stars,photo:x.photo,text:x.body,on:true}));
 try{D.stats=await rpc('rating_stats',{})||{}}catch(e){D.stats={}}
 localStorage.setItem(KEY+'-c',JSON.stringify(Object.fromEntries(CK.map(k=>[k,D[k]]))));
 if(D.me&&D.me.tel&&D.me.key){const m=await rpc('member_get',{p_tel:D.me.tel,p_key:D.me.key});if(m)D.me=Object.assign(m,{key:D.me.key});else{D.me=null;save()}}
 snapshot();rerender()}catch(e){console.warn('content',e)}}
function snapshot(){SNAP={};CK.forEach(k=>SNAP[k]=JSON.stringify(D[k]));SNAP.codes=JSON.stringify(D.codes||[]);SNAP.ord=JSON.stringify((D.orders||[]).map(o=>[o.no,o.st]));SNAP.rev=JSON.stringify((D.reviews||[]).map(r=>[r.id,r.on,r.text||'']))}
/* admin sync: pushes whatever the panel changed */
let syncing=null;
async function sync(){if(!S.admin||!sb)return;const run=async()=>{try{
 const ups=CK.filter(k=>JSON.stringify(D[k])!==SNAP[k]).map(k=>({key:k,value:D[k],updated_at:new Date().toISOString()}));
 if(ups.length){const {error}=await sb.from('content').upsert(ups);if(error)throw error}
 if(JSON.stringify(D.codes)!==SNAP.codes){const old=JSON.parse(SNAP.codes||'[]'),now=D.codes;
  const del=old.filter(o=>!now.find(n=>n.c===o.c)).map(o=>o.c);if(del.length){const {error}=await sb.from('codes').delete().in('code',del);if(error)throw error}
  if(now.length){const {error}=await sb.from('codes').upsert(now.map(c=>({code:c.c,pct:c.pct,active:c.on,used:c.used||0})));if(error)throw error}}
 const oldO=Object.fromEntries(JSON.parse(SNAP.ord||'[]'));
 for(const o of D.orders){if(o.local){const {data,error}=await sb.from('orders').insert({name:o.name,tel:o.tel,addr:o.addr||'-',city:o.city||'baku',items:o.items,sub:o.sub,ship:o.ship,disc:0,tot:o.tot,pay:o.pay,status:o.st,src:'whatsapp',manual:true}).select('no').single();if(error)throw error;o.no=data.no;delete o.local;toast('#'+o.no+' yaradıldı')}
  else if(oldO[o.no]&&oldO[o.no]!==o.st){const {error}=await sb.from('orders').update({status:o.st}).eq('no',o.no);if(error)throw error}}
 const oldR=Object.fromEntries(JSON.parse(SNAP.rev||'[]').map(r=>[r[0],r]));
 for(const r of D.reviews){const o=oldR[r.id];if(o&&(o[1]!==r.on||o[2]!==(r.text||''))){const {error}=await sb.from('reviews').update({shown:r.on,body:r.text||null}).eq('id',r.id);if(error)throw error}}
 snapshot()}catch(e){console.error(e);toast('Yadda saxlanmadı: '+(e.message||e))}};
 syncing=(syncing||Promise.resolve()).then(run);return syncing}
/* admin auth + data */
async function adminInit(){if(!sb)return;const {data}=await sb.auth.getSession();if(data.session)await adminLoad(data.session)}
async function adminLoad(sess){S.adminEmail=sess.user.email;const chk=await sb.from('admins').select('email').limit(1);
 if(chk.error||!chk.data.length){S.admin=false;S.noAccess=true;rerender();return}
 S.admin=true;S.noAccess=false;
 const since=new Date(Date.now()-60*864e5).toISOString().slice(0,10);
 const [o,v,c,m,r]=await Promise.all([sb.from('orders').select('*').order('no',{ascending:false}).limit(1000),sb.from('visits').select('*').gte('day',since),sb.from('codes').select('*'),sb.from('members').select('tel,pts,created_at').order('created_at',{ascending:false}).limit(500),sb.from('reviews').select('*').order('created_at',{ascending:false}).limit(200)]);
 D.orders=(o.data||[]).map(x=>({no:x.no,d:x.created_at.slice(0,10),name:x.name,tel:x.tel,city:x.city,addr:x.addr,note:x.note,items:x.items,sub:+x.sub,ship:+x.ship,disc:+x.disc,tot:+x.tot,pay:x.pay,src:x.src,st:x.status,gift:x.gift,promo:x.promo}));
 D.visits={};(v.data||[]).forEach(x=>{(D.visits[x.day]=D.visits[x.day]||{})[x.src]=x.n});
 D.codes=(c.data||[]).map(x=>({c:x.code,pct:x.pct,on:x.active,used:x.used}));
 D.club=(m.data||[]).map(x=>({tel:'+'+x.tel.replace(/(\d{3})(\d{2})\d{3}(\d{2})(\d{2})$/,'$1 $2 *** $3 $4'),pts:x.pts,d:x.created_at.slice(0,10)}));
 D.reviews=(r.data||[]).map(x=>({id:x.id,name:x.name,city:x.city||'',pid:x.pid,stars:x.stars,photo:x.photo,order:x.order_no,text:x.body||'',on:x.shown,pending:!x.shown}));
 try{const q=await sb.from('questions').select('id',{count:'exact',head:true}).is('a',null).eq('hidden',false);S.qn=q.count||0}catch(e){}
 snapshot();rerender()}
function viewLogin(){return `<div class="pn" style="grid-template-columns:1fr;place-items:center;padding:40px 20px"><form class="pcard" data-f="login" style="width:min(420px,100%)"><div style="margin-bottom:18px">${LOGO}</div><h1 style="font-size:26px;margin-bottom:6px">${S.signup?'Panel hesabı yarat':'Panelə giriş'}</h1>
<p class="mut" style="font-size:14px;margin:0 0 18px">${S.noAccess?`<b style="color:var(--red)">${esc(S.adminEmail||'')} hesabının panelə icazəsi yoxdur.</b>`:S.signup?'Yalnız icazə verilmiş e-poçt ünvanları üçün.':'bebiby idarə paneli'}</p>
<div class="fld"><label for="lg_e">E-poçt</label><input class="inp" id="lg_e" type="email" autocomplete="username" required></div><div class="fld"><label for="lg_p">Şifrə</label><input class="inp" id="lg_p" type="password" autocomplete="${S.signup?'new-password':'current-password'}" minlength="8" required></div>
<button class="btn full" type="submit">${S.signup?'Hesab yarat':'Daxil ol'}</button><button type="button" class="tl" data-a="toggleSignup" style="border:0;background:none;margin-top:14px;cursor:pointer">${S.signup?'Hesabım var, daxil olum':'İlk dəfədir? Hesab yaradın'}</button>
${S.noAccess?`<button type="button" class="btn line full sm" data-a="logout" style="margin-top:10px">Çıxış</button>`:''}<p class="mut" style="font-size:12px;margin:16px 0 0"><a href="#/">← Mağazaya qayıt</a></p></form></div>`}
/* overrides: order placement */
async function placeOrder(extra){const btn=document.querySelector('form[data-f=checkout] button[type=submit],form[data-f=gift] button[type=submit]');if(btn){btn.disabled=true;btn.dataset.t=btn.innerHTML;btn.textContent='…'}
 const items=D.cart.map(i=>({t:i.t,id:i.id,q:i.q,c:i.c||0}));
 try{const res=await rpc('place_order',{p:Object.assign({items,city:S.city,pay:S.pay,promo:S.promo?S.promo.c:'',src:sessionStorage.getItem('bb-src')||'direct'},extra)});
  S.lastOrder=Object.assign({},res,{items:D.cart.map(i=>({...i})),gift:extra.gift||null,tel:extra.tel});
  const tel=String(extra.tel||'').replace(/\D/g,'');
  if(res.member)D.me=res.member;else if(!(D.me&&D.me.key&&D.me.tel===tel)){try{const m=await rpc('member_verify',{p_no:res.no,p_tel:tel});if(m)D.me=m}catch(e){}}
  D.myOrders=[{no:res.no,tel,d:today(),tot:res.tot},...(D.myOrders||[])].slice(0,30);
  D.cart.forEach(i=>{if(i.t==='p'){const p=pr(i.id);if(p)p.stock=Math.max(0,p.stock-i.q)}});
  D.cart=[];S.promo=null;S.form=null;S.gift=null;save();
  if(res.pay==='wa')window.open(waLink(T_().waMsg+` #${res.no}\n`+S.lastOrder.items.map(i=>`• ${itemName(i)} × ${i.q}`).join('\n')+`\n${T_().tot}: ${money(res.tot)}\n${location.origin}/#/izle/${res.no}`),'_blank','noopener');
  location.hash='#/ok/'+res.no;return true}
 catch(e){toast(errText(e));if(btn){btn.disabled=false;btn.innerHTML=btn.dataset.t}return false}}
function viewDone(no){const T=T_(),o=S.lastOrder&&S.lastOrder.no==no?S.lastOrder:{no,pts:0};
 const payMsg=o.pay==='someone'?`bebiby #${o.no} · ${money(o.tot)}\n${waLink('#'+o.no).split('?')[0]}`:'';
 return `<section class="w" style="max-width:760px;padding-top:56px;text-align:center"><svg class="okmark" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="none" stroke="#E8EEE2" stroke-width="6"/><circle class="ring" cx="40" cy="40" r="36" fill="none" stroke="#2E7D4F" stroke-width="6" stroke-linecap="round"/><path class="tick" d="M25 41l10 10 20-22" fill="none" stroke="#2E7D4F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>
<h1 style="font-size:40px;margin:10px 0">${T.okT}</h1><p class="mut" style="font-size:17px">${T.okS}: <b style="color:var(--brn);font-size:22px">#${esc(o.no)}</b>${o.tot!=null?` · ${money(o.tot)}`:''}</p>
${o.gift?`<p class="note" style="display:inline-block">${T.okGift}</p>`:''}
${o.pay==='someone'?`<div class="card" style="margin:18px auto;max-width:480px;text-align:left"><b style="color:var(--brn)">${T.payLink}</b><p class="mut" style="font-size:14px;margin:6px 0 10px">${PAYSHARE[L()]}</p><a class="btn full" style="background:#1F7A4D;border-color:#1F7A4D" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(payMsg)}">${ic('wa',18,'#fff')} WhatsApp</a></div>`:''}
<div class="card" style="text-align:left;margin-top:22px"><h2 style="font-size:20px;margin-bottom:12px">${T.okNext}</h2>${T.okSteps.map((s,i)=>`<div style="display:flex;gap:12px;align-items:center;padding:8px 0"><span class="bub" style="width:40px;height:40px;background:var(--blush);color:var(--red);font-weight:900">${i+1}</span><span>${s}</span></div>`).join('')}</div>
${o.pts?`<p style="margin:18px 0 0;font-weight:800;color:#2E7D4F">${T.okPts(o.pts)}</p>`:''}<p style="margin:26px 0 0;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="#/izle/${esc(o.no)}">${K_().track}</a><a class="btn line" href="#/">${T.home}</a></p></section>`}
const PAYSHARE={az:'Ödəyəcək şəxsə sifariş nömrəsini və məbləği göndərin. O, WhatsApp-da bizə yazıb ödənişi edəcək.',ru:'Отправьте номер заказа и сумму тому, кто будет платить. Он напишет нам в WhatsApp и оплатит.',en:'Send the order number and amount to the person paying. They message us on WhatsApp to pay.'};
/* club over RPC */
async function joinClub(tel){try{const r=await rpc('member_join',{p_tel:tel});if(r&&r.exists){D.me={tel:tel.replace(/\D/g,'')};save();return}D.me=r;save();toast(R_().earned(rw('join')?rw('join').pts:0))}catch(e){toast(errText(e))}}
