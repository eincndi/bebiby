/* ================= drawn art (no photos needed) ================= */
let _u=0;const uid=p=>(p||'i')+(++_u);
function hx(c){c=c.replace('#','');return [0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)}
function shade(c,a){let [r,g,b]=hx(c);if(a>=0){[r,g,b]=[r,g,b].map(x=>x+(1-x)*a)}else{const t=-a,br=[.42,.24,.16];[r,g,b]=[r,g,b].map((x,i)=>x*(1-t)+br[i]*t*x*1.15)}
 return '#'+[r,g,b].map(x=>Math.round(Math.max(0,Math.min(1,x))*255).toString(16).padStart(2,'0')).join('')}
function texture(id,k,c){const d=shade(c,-.32);
 if(k==='muslin')return `<pattern id="${id}" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 3.5h7M3.5 0v7" stroke="${d}" stroke-width=".6" opacity=".28"/></pattern>`;
 if(k==='bamboo')return `<pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><path d="M2 0v10" stroke="${d}" stroke-width="1.1" opacity=".22"/></pattern>`;
 if(k==='dots')return `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.2" fill="${d}" opacity=".3"/><circle cx="12" cy="12" r="1" fill="${d}" opacity=".25"/></pattern>`;
 if(k==='stars')return `<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M7 3l1 2.6L10.6 6.6 8 7.6 7 10.2 6 7.6 3.4 6.6 6 5.6z" fill="${d}" opacity=".32"/><circle cx="19" cy="18" r="1.3" fill="${d}" opacity=".3"/></pattern>`;
 return ''}
function pillow(cx,cy,R,c,k,tag=true,strap=false){const u=uid('p'),ry=R*.56;
 let s=`<defs><radialGradient id="${u}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6B3B26" stop-opacity=".22"/><stop offset="1" stop-color="#6B3B26" stop-opacity="0"/></radialGradient>
<linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c,.6)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.2)}"/></linearGradient>
<radialGradient id="${u}h" cx=".34" cy=".22" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="${u}d" cx=".5" cy=".18" r=".9"><stop offset="0" stop-color="${shade(c,-.3)}"/><stop offset=".6" stop-color="${shade(c,-.08)}"/><stop offset="1" stop-color="${shade(c,.3)}"/></radialGradient>
${texture(u+'x',k,c)}<clipPath id="${u}c"><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${ry}"/></clipPath></defs>
<ellipse cx="${cx}" cy="${cy+ry*.92}" rx="${R*1.08}" ry="${R*.16}" fill="url(#${u}s)"/>
<ellipse cx="${cx}" cy="${cy+R*.07}" rx="${R*.985}" ry="${ry*.97}" fill="${shade(c,-.28)}"/>
<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${ry}" fill="url(#${u}b)"/>`;
 if(k)s+=`<g clip-path="url(#${u}c)"><rect x="${cx-R}" y="${cy-ry}" width="${2*R}" height="${2*ry}" fill="url(#${u}x)"/></g>`;
 s+=`<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${ry}" fill="url(#${u}h)"/>
<ellipse cx="${cx}" cy="${cy-ry*.04}" rx="${R*.93}" ry="${ry*.88}" fill="none" stroke="${shade(c,-.22)}" stroke-width="${Math.max(1.2,R*.016)}" opacity=".45"/>
<ellipse cx="${cx}" cy="${cy-ry*.06}" rx="${R*.7}" ry="${ry*.6}" fill="none" stroke="${shade(c,-.3)}" stroke-width="${Math.max(1,R*.011)}" stroke-dasharray="${R*.04} ${R*.032}" opacity=".5"/>
<ellipse cx="${cx}" cy="${cy-ry*.1}" rx="${R*.36}" ry="${ry*.3}" fill="url(#${u}d)"/>
<path d="M${cx-R*.34} ${cy-ry*.08} A${R*.36} ${ry*.3} 0 0 0 ${cx+R*.34} ${cy-ry*.08}" fill="none" stroke="#fff" stroke-width="${R*.02}" opacity=".55"/>`;
 if(tag)s+=`<g transform="rotate(-6 ${cx+R*.6} ${cy+ry*.55})"><rect x="${cx+R*.46}" y="${cy+ry*.44}" width="${R*.3}" height="${R*.13}" rx="${R*.025}" fill="#733A1F"/><text x="${cx+R*.61}" y="${cy+ry*.44+R*.09}" font-family="Nunito,sans-serif" font-weight="800" font-size="${R*.075}" fill="#F7E9DC" text-anchor="middle">bebiby</text></g>`;
 if(strap)s+=`<path d="M${cx-R*.38} ${cy-ry*.86} C${cx-R*.38} ${cy-ry*2} ${cx+R*.38} ${cy-ry*2} ${cx+R*.38} ${cy-ry*.86}" fill="none" stroke="#733A1F" stroke-width="${R*.075}" stroke-linecap="round"/>`;
 return s}
function bow(cx,cy,s,rib){const d=shade(rib,-.25);
 return `<path d="M${cx} ${cy} C${cx-s*.9} ${cy-s*.95} ${cx-s*1.35} ${cy-s*.1} ${cx-s*.75} ${cy+s*.12} C${cx-s*.45} ${cy+s*.2} ${cx-s*.15} ${cy+s*.08} ${cx} ${cy}Z" fill="${rib}"/>
<path d="M${cx} ${cy} C${cx+s*.9} ${cy-s*.95} ${cx+s*1.35} ${cy-s*.1} ${cx+s*.75} ${cy+s*.12} C${cx+s*.45} ${cy+s*.2} ${cx+s*.15} ${cy+s*.08} ${cx} ${cy}Z" fill="${rib}"/>
<path d="M${cx-s*.2} ${cy-s*.25} C${cx-s*.55} ${cy-s*.5} ${cx-s*.85} ${cy-s*.25} ${cx-s*.7} ${cy-s*.02}" fill="none" stroke="${d}" stroke-width="${s*.05}" opacity=".6"/>
<path d="M${cx+s*.2} ${cy-s*.25} C${cx+s*.55} ${cy-s*.5} ${cx+s*.85} ${cy-s*.25} ${cx+s*.7} ${cy-s*.02}" fill="none" stroke="${d}" stroke-width="${s*.05}" opacity=".6"/>
<path d="M${cx-s*.08} ${cy+s*.05} L${cx-s*.5} ${cy+s*.95} L${cx-s*.28} ${cy+s*.85} L${cx-s*.2} ${cy+s*1.05} L${cx+s*.05} ${cy+s*.1}Z" fill="${d}"/>
<path d="M${cx+s*.08} ${cy+s*.05} L${cx+s*.45} ${cy+s*.9} L${cx+s*.25} ${cy+s*.82} L${cx+s*.22} ${cy+s*1.02} L${cx-s*.04} ${cy+s*.1}Z" fill="${d}"/>
<ellipse cx="${cx}" cy="${cy+s*.02}" rx="${s*.2}" ry="${s*.17}" fill="${shade(rib,.1)}"/>`}
function giftbox(x,y,w,h,c,rib='#C23B2E',tagt='',lid){const u=uid('g');lid=lid||shade(c,.12);const hl=h*.22,dp=h*.16;
 let s=`<defs><linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c,.06)}"/><stop offset="1" stop-color="${shade(c,-.12)}"/></linearGradient>
<radialGradient id="${u}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#5A3424" stop-opacity=".26"/><stop offset="1" stop-color="#5A3424" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="${x+w/2}" cy="${y+h+4}" rx="${w*.66}" ry="${h*.1}" fill="url(#${u}s)"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.02}" fill="url(#${u}f)"/>
<rect x="${x+w/2-w*.06}" y="${y}" width="${w*.12}" height="${h}" fill="${rib}"/><rect x="${x+w/2-w*.06}" y="${y}" width="${w*.03}" height="${h}" fill="#fff" opacity=".18"/>
<polygon points="${x-w*.04},${y-hl+2} ${x+w*1.04},${y-hl+2} ${x+w*.98},${y-hl-dp} ${x+w*.02},${y-hl-dp}" fill="${shade(lid,.12)}"/>
<rect x="${x-w*.04}" y="${y-hl}" width="${w*1.08}" height="${hl}" rx="${w*.015}" fill="${lid}"/>
<rect x="${x-w*.04}" y="${y-2}" width="${w*1.08}" height="${h*.04}" fill="#000" opacity=".06"/>
<rect x="${x+w/2-w*.06}" y="${y-hl}" width="${w*.12}" height="${hl}" fill="${rib}"/>
<polygon points="${x+w/2-w*.06},${y-hl+2} ${x+w/2+w*.06},${y-hl+2} ${x+w/2+w*.055},${y-hl-dp} ${x+w/2-w*.055},${y-hl-dp}" fill="${shade(rib,.1)}"/>`;
 s+=bow(x+w/2,y-hl-dp*.55,w*.24,rib);
 if(tagt){const tx=x+w*.62,ty=y+h*.28;
  s+=`<path d="M${x+w/2+w*.05} ${y-hl*.2} C${tx} ${ty-h*.2} ${tx+w*.05} ${ty-h*.1} ${tx+w*.12} ${ty+2}" fill="none" stroke="#7A5A48" stroke-width="1.2"/>
<g transform="rotate(-8 ${tx+w*.2} ${ty+h*.2})"><rect x="${tx}" y="${ty}" width="${w*.4}" height="${h*.34}" rx="${w*.02}" fill="#FFFBF5" stroke="#E8D8C8"/><circle cx="${tx+w*.05}" cy="${ty+h*.17}" r="${w*.012}" fill="#C9B5A3"/><text x="${tx+w*.22}" y="${ty+h*.22}" font-family="Caveat,cursive" font-size="${h*.15}" fill="#733A1F" text-anchor="middle">${esc(tagt)}</text></g>`}
 return s}
function swaddle(x,y,w,cols){let s='';const hh=w*.16;
 cols.forEach((c,i)=>{const yy=y-i*hh*.82,xx=x+(i%2)*w*.03,u=uid('w');
  s+=`<defs>${texture(u,'muslin',c)}</defs><rect x="${xx}" y="${yy}" width="${w}" height="${hh}" rx="${hh*.45}" fill="${c}"/><rect x="${xx}" y="${yy}" width="${w}" height="${hh}" rx="${hh*.45}" fill="url(#${u})"/><rect x="${xx}" y="${yy+hh*.62}" width="${w}" height="${hh*.38}" rx="${hh*.2}" fill="#000" opacity=".06"/><path d="M${xx+w*.72} ${yy+2} v${hh-4}" stroke="${shade(c,-.2)}" stroke-width="1" opacity=".5"/>`});
 return `<ellipse cx="${x+w/2}" cy="${y+hh+4}" rx="${w*.6}" ry="${hh*.35}" fill="#5A3424" opacity=".12"/>`+s}
function cardSvg(x,y,w,h,t1,t2='',rot=-6){return `<g transform="rotate(${rot} ${x+w/2} ${y+h/2})"><rect x="${x+3}" y="${y+5}" width="${w}" height="${h}" rx="6" fill="#5A3424" opacity=".12"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#FFFCF7"/><rect x="${x+8}" y="${y+8}" width="${w-16}" height="${h-16}" rx="3" fill="none" stroke="#EAD8C6"/><text x="${x+w/2}" y="${y+h*.46}" font-family="Caveat,cursive" font-size="${h*.2}" fill="#B0322A" text-anchor="middle">${esc(t1)}</text><text x="${x+w/2}" y="${y+h*.7}" font-family="Caveat,cursive" font-size="${h*.15}" fill="#7A5A48" text-anchor="middle">${esc(t2)}</text></g>`}
const sparkle=(x,y,s,c='#E0A94A',o=1)=>`<path d="M${x} ${y-s} C${x+s*.12} ${y-s*.12} ${x+s*.12} ${y-s*.12} ${x+s} ${y} C${x+s*.12} ${y+s*.12} ${x+s*.12} ${y+s*.12} ${x} ${y+s} C${x-s*.12} ${y+s*.12} ${x-s*.12} ${y+s*.12} ${x-s} ${y} C${x-s*.12} ${y-s*.12} ${x-s*.12} ${y-s*.12} ${x} ${y-s}Z" fill="${c}" opacity="${o}"/>`;
const cloud=(x,y,s,c='#fff',o=.9)=>`<g fill="${c}" opacity="${o}"><ellipse cx="${x}" cy="${y}" rx="${s}" ry="${s*.42}"/><circle cx="${x-s*.35}" cy="${y-s*.22}" r="${s*.34}"/><circle cx="${x+s*.18}" cy="${y-s*.32}" r="${s*.44}"/></g>`;
function moon(x,y,r,c='#F2C46D'){const u=uid('m');return `<defs><mask id="${u}"><rect x="${x-r*2}" y="${y-r*2}" width="${r*4}" height="${r*4}" fill="#fff"/><circle cx="${x+r*.45}" cy="${y-r*.3}" r="${r*.9}" fill="#000"/></mask></defs><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" mask="url(#${u})"/>`}
const svg=(w,h,b,cls='')=>`<svg viewBox="0 0 ${w} ${h}" class="${cls}" width="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">${b}</svg>`;
function bggrad(w,h,t,b){const u=uid('b');return `<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${u})"/>`}
const BGS={crm:'#F7EDE3',blush:'#F8E6DE',sage:'#E8EEE2',sky:'#E6EDF2',sand:'#F3EADF'};
function heroScene(kind){const w=680,h=560,wall={gift:'#F4D9CE',sky:'#DCE6EE',home:'#F3DFD0'}[kind]||'#F3DFD0';const T=T_();
 let b=`<path d="M150 560 V250 A190 190 0 0 1 530 250 V560 Z" fill="${wall}"/><path d="M150 560 V250 A190 190 0 0 1 530 250 V560" fill="none" stroke="${shade(wall,-.08)}" stroke-width="2"/>`;
 b+=`<rect x="60" y="478" width="560" height="22" rx="4" fill="${shade(wall,.35)}"/><rect x="60" y="496" width="560" height="6" fill="${shade(wall,-.12)}" opacity=".5"/>`;
 if(kind==='gift'){b+=giftbox(285,300,210,170,'#F6EEE3','#B0322A',T.gTag)+swaddle(100,452,150,['#E6EBDD','#F1DDD2'])+cardSvg(470,388,130,96,T.cardA,'',8)}
 else if(kind==='sky'){b+=pillow(255,410,125,'#DCE6D2','bamboo')+pillow(455,425,110,'#F2E2CC','muslin',false)}
 else{b+=giftbox(380,330,170,140,'#F3E3D3','#B0322A',T.gTag)+swaddle(95,452,140,['#E6EBDD','#F1DDD2','#F6EEE3'])+pillow(320,405,150,'#F4E9DA','muslin')}
 return svg(w,h,b)}
function productArt(p,ci=0,big=false){const c=(p.colors&&p.colors[ci])||'#F2E2CC',bg=BGS[p.bg]||BGS.crm;const strap=p.art==='travel';
 let b=bggrad(400,400,shade(bg,.45),bg)+`<ellipse cx="200" cy="318" rx="150" ry="22" fill="${shade(bg,-.04)}" opacity=".7"/>`;
 if(p.art==='cover')b+=swaddle(85,280,230,[c,shade(c,.25),shade(c,-.05)]);
 else if(p.art==='giftset')b+=giftbox(190,170,160,130,'#F6EEE3','#B0322A')+pillow(120,270,85,c,'muslin',false);
 else b+=pillow(200,strap?245:230,strap?105:128,c,{muslin:'muslin',bamboo:'bamboo',organic:'dots',travel:'stars'}[p.art]||'muslin',true,strap);
 return svg(400,400,b)}
function boxArt(x){const w=480,h=360,bg=BGS[x.bg]||BGS.blush;let b=bggrad(w,h,shade(bg,.5),bg)+`<ellipse cx="240" cy="318" rx="210" ry="26" fill="${shade(bg,-.05)}"/>`;
 b+=giftbox(205,150,190,150,x.box||'#F3E3D3','#B0322A',typeof x.tag==='object'?lv(x.tag):(x.tag||''));const pc='#F4E9DA';
 if(x.ex==='pillow')b+=pillow(140,262,96,pc,'muslin',false);
 else if(x.ex==='swaddle')b+=swaddle(55,268,130,['#E6EBDD','#F6EEE3']);
 else if(x.ex==='both')b+=swaddle(40,286,110,['#F1DDD2'])+pillow(150,258,90,pc,'dots',false);
 else if(x.ex==='cake')b+=`<ellipse cx="120" cy="300" rx="80" ry="12" fill="#5A3424" opacity=".12"/><rect x="60" y="230" width="120" height="66" rx="12" fill="#F6DCCD"/><rect x="60" y="230" width="120" height="16" rx="8" fill="#fff"/><rect x="116" y="196" width="8" height="34" rx="3" fill="#C9A7E0"/><path d="M120 182c-7 8 0 14 0 14s7-6 0-14z" fill="#E0A94A"/>`;
 return svg(w,h,b)}
function layersArt(){const cols=['#F6EEE3','#F1DDD2','#E6EBDD','#F4E9DA'];let b=bggrad(560,420,'#FFF8F1','#F6E6D8');
 cols.forEach((c,i)=>{const y=300-i*52,u=uid('l'),d=`M80 ${y} Q180 ${y-26} 280 ${y} T480 ${y} L480 ${y+40} Q380 ${y+66} 280 ${y+40} T80 ${y+40}Z`;
  b+=`<defs>${texture(u,'muslin',c)}</defs><path d="${d}" fill="${c}"/><path d="${d}" fill="url(#${u})"/><path d="M80 ${y+40} Q180 ${y+14} 280 ${y+40} T480 ${y+40}" fill="none" stroke="${shade(c,-.2)}" opacity=".6"/><circle cx="510" cy="${y+20}" r="15" fill="#733A1F"/><text x="510" y="${y+26}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#fff">${4-i}</text>`});
 return svg(560,420,b)}
function tileArt(k){let b;if(k==='pillows')b=pillow(150,150,92,'#F4E9DA','muslin',false)+pillow(285,170,80,'#E3E9DA','bamboo',false);
 else if(k==='boxes')b=giftbox(90,120,130,110,'#F6DCCD','#B0322A')+giftbox(240,140,110,90,'#F3E9DA','#733A1F');
 else b=swaddle(120,200,190,['#E6EBDD','#F1DDD2','#F6EEE3','#F4E9DA']);return svg(420,260,b)}
function miniArt(k){let b;if(k==='pillow')b=pillow(60,62,40,'#F2E2CC','muslin',false);else if(k==='cover')b=swaddle(22,70,76,['#E6EBDD','#F1DDD2']);else if(k==='card')b=cardSvg(26,28,68,52,T_().cardA.split(' ')[0],'',-8);else b=giftbox(34,56,52,40,'#F3E3D3');return svg(120,110,b)}
