/* ================= animated tracking scenes ================= */
const SCAP={az:{new:'Sifarişiniz bizə çatdı. Tezliklə zəng edib təsdiqləyəcəyik.',ok:'Qutunuzu hazırlayırıq: yastıq, ehtiyat üz, kart və qırmızı lent.',ship:'Kuryer yoldadır. Gəlməzdən əvvəl sizə zəng edəcək.',done:'Çatdırıldı. Şirin yuxular!'},
 ru:{new:'Заказ у нас. Скоро позвоним и подтвердим.',ok:'Собираем вашу коробку: подушка, запасной чехол, открытка и красная лента.',ship:'Курьер в пути. Позвонит перед приездом.',done:'Доставлено. Сладких снов!'},
 en:{new:'We’ve got your order. We’ll call soon to confirm it.',ok:'We’re packing your box: pillow, spare cover, card and a red ribbon.',ship:'The courier is on the way and will call before arriving.',done:'Delivered. Sweet dreams!'}};
const flame=(x,h,w,b)=>`<path d="M${x-w/2} ${b} C${x-w/2} ${b-h*.55} ${x-w*.12} ${b-h*.86} ${x+w*.18} ${b-h} C${x+w*.36} ${b-h*.72} ${x+w/2} ${b-h*.46} ${x+w/2} ${b} Z"/>`;
function skyFar(o){const b=160;return `<g transform="translate(${o} 0)" fill="#EBD5C6">
${flame(112,92,32,b)}${flame(142,118,36,b)}${flame(172,84,30,b)}<g stroke="#F7E7DB" stroke-width="1.6" fill="none">${[[112,92,32],[142,118,36],[172,84,30]].map(([x,h,w])=>[.25,.45,.65].map(f=>`<path d="M${x-w*.42} ${b-h*f} Q${x} ${b-h*f-5} ${x+w*.42} ${b-h*f}"/>`).join('')).join('')}</g>
<rect x="226" y="122" width="26" height="38" rx="2"/><rect x="256" y="110" width="20" height="50" rx="2"/><rect x="280" y="128" width="30" height="32" rx="2"/>
<rect x="378" y="52" width="5" height="108"/><ellipse cx="380.5" cy="82" rx="10" ry="5"/><rect x="379.5" y="36" width="2" height="18"/>
<rect x="448" y="118" width="34" height="42" rx="2"/><rect x="486" y="104" width="22" height="56" rx="2"/><rect x="512" y="126" width="40" height="34" rx="2"/><rect x="580" y="114" width="26" height="46" rx="2"/></g>`}
function skyMid(o){const b=166;return `<g transform="translate(${o} 0)">
<g fill="#DDBDA8"><rect x="66" y="96" width="42" height="70" rx="4"/><rect x="106" y="112" width="14" height="54" rx="2"/><rect x="66" y="92" width="42" height="6" rx="2"/>
<path d="M78 120 a5 5 0 0 1 10 0 v8 h-10z" fill="#C9A48D"/><path d="M90 140 a4 4 0 0 1 8 0 v7 h-8z" fill="#C9A48D"/></g>
<path d="M214 ${b} C236 ${b} 246 120 286 110 C326 100 344 142 376 128 C398 118 412 150 434 ${b} Z" fill="#F4E6DA" stroke="#D9BBA6" stroke-width="2"/>
<path d="M236 ${b} C256 150 270 126 292 120" fill="none" stroke="#E4CDBD" stroke-width="2"/>
<g fill="#D7B49E"><rect x="498" y="140" width="48" height="26" rx="2"/><path d="M502 140 a20 20 0 0 1 40 0 z"/><rect x="556" y="104" width="7" height="62"/><path d="M553 106 l6.5 -14 l6.5 14z"/><rect x="551" y="122" width="17" height="4" rx="2"/></g>
<g fill="#E0CBB8"><circle cx="168" cy="150" r="13"/><circle cx="182" cy="154" r="10"/><rect x="172" y="156" width="3" height="10" fill="#C9A48D"/><circle cx="460" cy="152" r="11"/><rect x="458.5" y="158" width="3" height="8" fill="#C9A48D"/><circle cx="612" cy="150" r="12"/><rect x="610.5" y="157" width="3" height="9" fill="#C9A48D"/></g></g>`}
function cloudG(o){return `<g transform="translate(${o} 0)" fill="#fff" opacity=".9"><ellipse cx="90" cy="40" rx="34" ry="12"/><circle cx="78" cy="34" r="12"/><circle cx="98" cy="31" r="15"/><ellipse cx="420" cy="26" rx="26" ry="9"/><circle cx="430" cy="21" r="11"/></g>`}
function sceneShip(){return `<defs><linearGradient id="tsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCEBDF"/><stop offset="1" stop-color="#FFF8F2"/></linearGradient></defs>
<rect width="640" height="200" fill="url(#tsk)"/><circle cx="548" cy="52" r="22" fill="#F7D6BD"/>
<g class="sc-c">${cloudG(0)}${cloudG(640)}</g><g class="sc-1">${skyFar(0)}${skyFar(640)}</g><g class="sc-2">${skyMid(0)}${skyMid(640)}</g>
<rect y="166" width="640" height="34" fill="#EFE1D4"/><rect y="172" width="640" height="20" fill="#E4D2C3"/>
<g class="sc-3">${Array.from({length:18},(_,i)=>`<rect x="${i*40}" y="181" width="20" height="3" rx="1.5" fill="#FFF8F2"/>`).join('')}</g>
<g transform="translate(222 0)"><g class="sc-puff"><circle cx="-6" cy="166" r="6" fill="#E9DACD"/></g><g class="sc-puff b"><circle cx="-6" cy="166" r="5" fill="#E9DACD"/></g>
<g class="sc-truck"><rect x="0" y="104" width="124" height="56" rx="7" fill="#733A1F"/><text x="62" y="138" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="20" fill="#F7E9DC">bebiby</text>
<path d="M124 116 h30 q6 0 9 5 l14 19 q3 4 3 8 v12 h-56z" fill="#F3E3D3" stroke="#D9C2AE" stroke-width="2"/><path d="M132 121 h20 q3 0 5 3 l10 14 h-35z" fill="#DCE6EE"/>
<rect x="172" y="150" width="10" height="5" rx="2" fill="#F2C46D"/><rect x="-2" y="156" width="184" height="6" rx="3" fill="#5A2C17"/>
<g class="sc-wh"><circle cx="32" cy="162" r="13" fill="#3A2A22"/><circle cx="32" cy="162" r="5" fill="#E3D2C4"/><path d="M32 151 v22 M21 162 h22" stroke="#6B574B" stroke-width="2"/></g>
<g class="sc-wh"><circle cx="146" cy="162" r="13" fill="#3A2A22"/><circle cx="146" cy="162" r="5" fill="#E3D2C4"/><path d="M146 151 v22 M135 162 h22" stroke="#6B574B" stroke-width="2"/></g></g></g>`}
function sceneNew(no){const lines=[[230,78,150],[230,98,120],[230,118,140],[230,138,90]];return `<rect width="640" height="200" fill="#FFF6EF"/>
<g transform="translate(0 6)"><rect x="200" y="34" width="200" height="150" rx="12" fill="#fff" stroke="#EFE1D4" stroke-width="2"/><rect x="200" y="34" width="200" height="26" rx="12" fill="#F7EDE3"/><rect x="200" y="48" width="200" height="12" fill="#F7EDE3"/>
<text x="222" y="52" font-family="Nunito,sans-serif" font-weight="800" font-size="12" fill="#733A1F">bebiby</text>
${lines.map(([x,y,w],i)=>`<line class="sc-rl" style="--d:${.2+i*.25}s;--l:${w}" x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#E4D2C3" stroke-width="7" stroke-linecap="round"/>`).join('')}
<g class="sc-ok"><circle cx="400" cy="160" r="26" fill="#2E7D4F"/><path d="M388 160 l8 8 l16 -17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g>
<g class="sc-bub"><rect x="452" y="54" width="128" height="40" rx="14" fill="#733A1F"/><path d="M466 94 l-6 12 l16 -12z" fill="#733A1F"/><text x="516" y="79" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="#fff">✓ #${esc(no)}</text></g>`}
function scenePrep(){return `<rect width="640" height="200" fill="#FFF6EF"/><rect x="120" y="168" width="400" height="10" rx="5" fill="#EFE1D4"/>
<g class="sc-all"><g class="sc-drop">${pillow(320,118,54,'#F2E2CC','muslin',false)}</g>
<rect x="262" y="118" width="116" height="52" rx="4" fill="#F3E3D3"/><rect x="262" y="118" width="116" height="8" fill="#E7D2C0"/>
<g class="sc-lid"><rect x="256" y="104" width="128" height="18" rx="3" fill="#F7EBDD"/></g>
<rect class="sc-rib" x="313" y="104" width="14" height="66" fill="#B0322A"/>
<g class="sc-bow">${bow(320,100,30,'#B0322A')}</g>
<g class="sc-heart"><path d="M402 96 c-6 -7 -16 -1 -10 6 l10 9 l10 -9 c6 -7 -4 -13 -10 -6z" fill="#B0322A"/></g></g>
<g opacity=".9">${cardSvg(148,118,70,48,'♥','',-10)}</g><g><circle cx="470" cy="152" r="16" fill="#E9D3C0"/><circle cx="470" cy="152" r="7" fill="#FFF6EF"/></g>`}
function sceneDone(){return `<rect width="640" height="200" fill="#F3F7EF"/><rect y="168" width="640" height="32" fill="#E4EBDD"/>
<g transform="translate(240 0)"><rect x="0" y="80" width="170" height="90" fill="#F7EDE3"/><path d="M-12 84 L85 30 L182 84 Z" fill="#B87455"/>
<path d="M18 104 a14 14 0 0 1 28 0 v26 h-28z" fill="#DCE6EE"/><path d="M18 104 a14 14 0 0 1 28 0 M32 90 v40 M18 116 h28" fill="none" stroke="#C9A48D" stroke-width="2"/>
<rect x="96" y="104" width="44" height="66" rx="3" fill="#5A2C17"/><g class="sc-door"><rect x="96" y="104" width="44" height="66" rx="3" fill="#8C4A2B"/><circle cx="132" cy="140" r="2.5" fill="#F2C46D"/></g></g>
<g transform="translate(300 0)">${giftbox(70,140,40,30,'#F6EEE3','#B0322A')}</g>
${[0,1,2].map(i=>`<path class="sc-hh" style="--d:${i*.9}s" d="M${360+i*14} 132 c-4 -5 -11 -1 -7 4 l7 6 l7 -6 c4 -5 -3 -9 -7 -4z" fill="#B0322A"/>`).join('')}
<g transform="translate(118 138)"><circle r="20" fill="#2E7D4F"/><path d="M-9 0 l6 6 l12 -13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function trackScene(st,no){const f={new:sceneNew,ok:scenePrep,ship:sceneShip,done:sceneDone}[st];if(!f)return '';
 return `<figure class="tscene"><svg viewBox="0 0 640 200" aria-hidden="true">${f(no)}</svg><figcaption>${SCAP[L()][st]}</figcaption></figure>`}
