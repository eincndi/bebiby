/* ================= softer, shaded tracking scenes (v2) ================= */
const SD=`<filter id="sgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .27  0 0 0 0 .18  0 0 0 .09 0"/></filter>
<filter id="sblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.3"/></filter>
<filter id="sblur2" x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur stdDeviation=".7"/></filter>
<filter id="sshd" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
<radialGradient id="svig" cx=".5" cy=".45" r=".75"><stop offset=".65" stop-color="#5A2C17" stop-opacity="0"/><stop offset="1" stop-color="#5A2C17" stop-opacity=".14"/></radialGradient>`;
const grainVig=(w=640,h=240)=>`<rect width="${w}" height="${h}" filter="url(#sgrain)"/><rect width="${w}" height="${h}" fill="url(#svig)"/>`;
function logoAt(x,y,w,color){const h=w*228/620;return LOGO_SVG.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" style="color:${color}" `).replace('class="logo"','').replace('role="img" aria-label="bebiby"','')}
function van(){return `<defs>
<linearGradient id="vBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFEFB"/><stop offset=".55" stop-color="#F8EEE4"/><stop offset="1" stop-color="#E9D8C7"/></linearGradient>
<linearGradient id="vSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".07"/><stop offset=".12" stop-color="#000" stop-opacity="0"/><stop offset=".9" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient>
<linearGradient id="vBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94502E"/><stop offset="1" stop-color="#5A2C17"/></linearGradient>
<linearGradient id="vGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E3EDF2"/><stop offset=".55" stop-color="#B7CCD8"/><stop offset="1" stop-color="#8FAABA"/></linearGradient>
<radialGradient id="vTire" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#5B4A42"/><stop offset="1" stop-color="#211814"/></radialGradient>
<radialGradient id="vRim" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#BFB2A6"/></radialGradient>
<linearGradient id="vBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE9B0" stop-opacity=".75"/><stop offset="1" stop-color="#FFE9B0" stop-opacity="0"/></linearGradient>
<linearGradient id="vSign" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3E7DA"/></linearGradient></defs>
<ellipse cx="128" cy="157" rx="138" ry="8" fill="#5A2C17" opacity=".35" filter="url(#sshd)"/>
<path d="M254 82 L340 60 L340 116 L254 98 Z" fill="url(#vBeam)" opacity=".55"/>
<g class="sc-sign"><rect x="56" y="8" width="5" height="14" rx="2" fill="#B8A595"/><rect x="112" y="8" width="5" height="14" rx="2" fill="#B8A595"/>
<rect x="30" y="-26" width="114" height="36" rx="13" fill="url(#vSign)" stroke="#733A1F" stroke-width="2.5"/>${logoAt(43,-21,88,'#733A1F')}
<rect x="36" y="-22" width="70" height="4" rx="2" fill="#fff" opacity=".8"/></g>
<rect x="0" y="20" width="172" height="112" rx="17" fill="url(#vBody)"/><rect x="0" y="20" width="172" height="112" rx="17" fill="url(#vSide)"/>
<rect x="8" y="25" width="156" height="5" rx="2.5" fill="#fff" opacity=".85"/>
<path d="M166 42 h42 q17 0 27 15 l15 26 q6 10 6 22 v19 q0 8 -8 8 h-82 z" fill="url(#vBody)"/>
<path d="M212 50 q12 0 20 12 l12 21 h-34 q-6 0 -6 -6 v-21 q0 -6 8 -6z" fill="url(#vGlass)"/><path d="M218 54 l10 0 l-14 26 l-6 0z" fill="#fff" opacity=".45"/>
<path d="M176 50 h22 q5 0 5 5 v22 q0 5 -5 5 h-22 q-5 0 -5 -5 v-22 q0 -5 5 -5z" fill="url(#vGlass)"/><path d="M180 54 l7 0 l-9 18 l-3 0z" fill="#fff" opacity=".45"/>
<line x1="206" y1="46" x2="206" y2="108" stroke="#E2D1C0" stroke-width="2"/><rect x="190" y="88" width="12" height="4" rx="2" fill="#C9B6A4"/>
<rect x="244" y="60" width="8" height="14" rx="3" fill="#E9D8C7" stroke="#D6C3B1"/>
${logoAt(20,52,128,'#733A1F')}
<rect x="0" y="106" width="256" height="26" rx="11" fill="url(#vBand)"/><rect x="6" y="108" width="240" height="3" rx="1.5" fill="#fff" opacity=".18"/>
<ellipse cx="252" cy="92" rx="5" ry="8" fill="#FFF3C9"/><ellipse cx="252" cy="92" rx="10" ry="14" fill="#FFE9B0" opacity=".35"/>
<rect x="-3" y="82" width="6" height="16" rx="3" fill="#C8473B"/>
${[52,206].map(x=>`<circle cx="${x}" cy="134" r="28" fill="#3E1E10"/><circle cx="${x}" cy="134" r="22" fill="url(#vTire)"/><circle cx="${x}" cy="134" r="12.5" fill="url(#vRim)"/>
<g class="sc-wh">${[0,72,144,216,288].map(a=>`<rect x="${x-1.6}" y="${134-11}" width="3.2" height="9" rx="1.6" fill="#9C8D80" transform="rotate(${a} ${x} 134)"/>`).join('')}<circle cx="${x}" cy="134" r="3.5" fill="#7A6A5E"/></g>`).join('')}`}
const flameG=(x,h,w,b)=>`<path d="M${x-w/2} ${b} C${x-w/2} ${b-h*.55} ${x-w*.12} ${b-h*.86} ${x+w*.18} ${b-h} C${x+w*.36} ${b-h*.72} ${x+w/2} ${b-h*.46} ${x+w/2} ${b} Z" fill="url(#gFl)"/><g stroke="#fff" stroke-opacity=".45" stroke-width="1.2" fill="none">${[.2,.38,.56,.74].map(f=>`<path d="M${x-w*.44} ${b-h*f} Q${x} ${b-h*f-5} ${x+w*.44} ${b-h*f}"/>`).join('')}</g>`;
function far2(o){const b=168;return `<g transform="translate(${o} 0)">${flameG(110,96,34,b)}${flameG(142,124,38,b)}${flameG(174,88,32,b)}
<g fill="url(#gFar)"><rect x="228" y="128" width="26" height="40" rx="2"/><rect x="258" y="114" width="20" height="54" rx="2"/><rect x="282" y="132" width="30" height="36" rx="2"/>
<rect x="378" y="50" width="5" height="118"/><ellipse cx="380.5" cy="84" rx="11" ry="5.5"/><rect x="379.5" y="32" width="2" height="20"/>
<rect x="450" y="122" width="34" height="46" rx="2"/><rect x="488" y="108" width="22" height="60" rx="2"/><rect x="514" y="130" width="40" height="38" rx="2"/><rect x="584" y="118" width="26" height="50" rx="2"/></g></g>`}
function mid2(o){const b=186;const win=(x,y,c,r)=>Array.from({length:r},(_,j)=>Array.from({length:c},(_,i)=>`<rect x="${x+i*8}" y="${y+j*9}" width="4" height="5" rx="1" fill="#FFF3E6" opacity=".75"/>`).join('')).join('');
 return `<g transform="translate(${o} 0)">
<rect x="62" y="110" width="44" height="76" rx="5" fill="url(#gStone)"/><rect x="104" y="128" width="16" height="58" rx="3" fill="#C9A48D"/><rect x="60" y="104" width="48" height="8" rx="3" fill="#D8B9A3"/>
<g stroke="#C6A08A" stroke-width="1" opacity=".6">${[124,138,152,166].map(y=>`<line x1="64" y1="${y}" x2="104" y2="${y}"/>`).join('')}</g><path d="M76 130 a5 5 0 0 1 10 0 v9 h-10z" fill="#A9826C"/>
<path d="M200 ${b} C222 ${b} 234 132 276 120 C318 108 338 150 372 136 C394 127 410 162 432 ${b} Z" fill="url(#gHA)"/><path d="M220 ${b} C244 160 258 136 284 128" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
<rect x="150" y="146" width="36" height="40" rx="3" fill="url(#gBld)"/>${win(155,152,4,4)}
<rect x="452" y="140" width="40" height="46" rx="3" fill="url(#gBld)"/>${win(457,146,5,4)}
<rect x="506" y="160" width="46" height="26" rx="2" fill="#D9B7A0"/><path d="M510 160 a19 19 0 0 1 38 0z" fill="url(#gDome)"/><rect x="562" y="118" width="7" height="68" fill="#D2AE97"/><path d="M559 120 l6.5 -15 l6.5 15z" fill="#C49C84"/>
${[132,420,610].map(x=>`<ellipse cx="${x}" cy="166" rx="15" ry="18" fill="url(#gTree)"/><rect x="${x-1.5}" y="176" width="3" height="10" fill="#A9826C"/>`).join('')}</g>`}
function near2(o){return `<g transform="translate(${o} 0)">${[40,250,460].map(x=>`<rect x="${x}" y="132" width="3" height="58" fill="#A58B79"/><path d="M${x+1.5} 132 q0 -8 12 -8 h4" fill="none" stroke="#A58B79" stroke-width="3"/><ellipse cx="${x+19}" cy="126" rx="6" ry="3" fill="#FFE7B5"/>`).join('')}${[140,360,560].map(x=>`<ellipse cx="${x}" cy="170" rx="20" ry="22" fill="url(#gTree2)"/><rect x="${x-2}" y="184" width="4" height="8" fill="#8E6B56"/>`).join('')}</g>`}
function sceneShip2(){return `<defs>${SD}
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6D2BD"/><stop offset=".6" stop-color="#FCE8DA"/><stop offset="1" stop-color="#FFF5EC"/></linearGradient>
<radialGradient id="gSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF1DC"/><stop offset=".35" stop-color="#FBD9BC" stop-opacity=".9"/><stop offset="1" stop-color="#FBD9BC" stop-opacity="0"/></radialGradient>
<linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6E2E1"/><stop offset="1" stop-color="#EAF0EE"/></linearGradient>
<linearGradient id="gFl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DCCD"/><stop offset=".5" stop-color="#E7C9B6"/><stop offset="1" stop-color="#D9B59F"/></linearGradient>
<linearGradient id="gFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EBD2C2"/><stop offset="1" stop-color="#E2C5B2"/></linearGradient>
<linearGradient id="gStone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E2C3AD"/><stop offset="1" stop-color="#CBA68F"/></linearGradient>
<linearGradient id="gHA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EAD9CB"/></linearGradient>
<linearGradient id="gBld" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E5CBB8"/><stop offset="1" stop-color="#D3B29C"/></linearGradient>
<radialGradient id="gDome" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E9D3C2"/><stop offset="1" stop-color="#C79E86"/></radialGradient>
<radialGradient id="gTree" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#DCE3CF"/><stop offset="1" stop-color="#B9C4A8"/></radialGradient>
<radialGradient id="gTree2" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#CBD6BC"/><stop offset="1" stop-color="#9EAD8A"/></radialGradient>
<linearGradient id="gRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDBDB0"/><stop offset="1" stop-color="#BBA899"/></linearGradient></defs>
<rect width="640" height="240" fill="url(#gSky)"/><circle cx="520" cy="70" r="70" fill="url(#gSun)"/><circle cx="520" cy="70" r="20" fill="#FFF4E4"/>
<g class="sc-c">${cloudG(0)}${cloudG(640)}</g>
<rect y="150" width="640" height="22" fill="url(#gSea)"/><g class="sc-sea" stroke="#fff" stroke-opacity=".7" stroke-width="1.4">${Array.from({length:16},(_,i)=>`<line x1="${i*80+10}" y1="${158+(i%3)*4}" x2="${i*80+34}" y2="${158+(i%3)*4}"/>`).join('')}</g>
<g class="sc-1" filter="url(#sblur)" opacity=".9">${far2(0)}${far2(640)}</g>
<g class="sc-2">${mid2(0)}${mid2(640)}</g>
<rect y="186" width="640" height="12" fill="#EADBCD"/><rect y="196" width="640" height="3" fill="#D8C5B5"/><rect y="199" width="640" height="41" fill="url(#gRoad)"/>
<g class="sc-n" filter="url(#sblur2)">${near2(0)}${near2(640)}</g>
<g class="sc-3">${Array.from({length:18},(_,i)=>`<rect x="${i*40}" y="219" width="22" height="3.5" rx="1.75" fill="#FFF8F2" opacity=".85"/>`).join('')}</g>
<g transform="translate(176 58)"><g class="sc-puff"><circle cx="-8" cy="128" r="7" fill="#F1E6DC"/></g><g class="sc-puff b"><circle cx="-8" cy="128" r="6" fill="#F1E6DC"/></g><g class="sc-truck">${van()}</g></g>
<g class="sc-speed" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round">${[[40,120,70],[20,150,46],[80,175,60]].map(([x,y,l])=>`<line x1="${x}" y1="${y}" x2="${x+l}" y2="${y}"/>`).join('')}</g>
${grainVig()}`}
/* other scenes: same objects, softer light */
function sceneWrap(inner,bg1,bg2){return `<defs>${SD}<linearGradient id="gBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs><rect width="640" height="240" fill="url(#gBg)"/>${inner}${grainVig()}`}
function sceneNew2(no){const lines=[[236,98,150],[236,120,118],[236,142,138],[236,164,90]];return sceneWrap(`<ellipse cx="300" cy="222" rx="120" ry="7" fill="#5A2C17" opacity=".28" filter="url(#sshd)"/>
<g transform="rotate(-3 300 130)"><rect x="206" y="50" width="196" height="168" rx="14" fill="#fff"/><rect x="206" y="50" width="196" height="30" rx="14" fill="#F7EDE3"/><rect x="206" y="66" width="196" height="14" fill="#F7EDE3"/>${logoAt(222,57,56,'#733A1F')}
${lines.map(([x,y,w],i)=>`<line class="sc-rl" style="--d:${.2+i*.25}s;--l:${w}" x1="${x}" y1="${y}" x2="${x+w}" y2="${y}" stroke="#E7D7C9" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>
<g class="sc-ok"><circle cx="400" cy="186" r="30" fill="#2E7D4F"/><circle cx="392" cy="178" r="10" fill="#fff" opacity=".18"/><path d="M386 186 l10 10 l18 -20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="sc-bub"><rect x="452" y="70" width="136" height="44" rx="16" fill="#733A1F"/><path d="M468 114 l-6 13 l18 -13z" fill="#733A1F"/><text x="520" y="98" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="#fff">✓ #${esc(no)}</text></g>`,'#FCEDE2','#FFF8F2')}
function scenePrep2(){return sceneWrap(`<rect x="110" y="196" width="420" height="14" rx="7" fill="#EADBCD"/><ellipse cx="320" cy="200" rx="90" ry="6" fill="#5A2C17" opacity=".3" filter="url(#sshd)"/>
<g class="sc-all"><g class="sc-drop">${pillow(320,140,60,'#F2E2CC','muslin',false)}</g>
<defs><linearGradient id="gBox" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#F7EBDD"/><stop offset=".7" stop-color="#F0DFCD"/><stop offset="1" stop-color="#E3CDB8"/></linearGradient></defs>
<rect x="254" y="140" width="132" height="58" rx="5" fill="url(#gBox)"/><rect x="254" y="140" width="132" height="9" fill="#E5D0BC"/>
<g class="sc-lid"><rect x="247" y="124" width="146" height="20" rx="4" fill="#FBF2E8"/><rect x="247" y="140" width="146" height="4" fill="#000" opacity=".06"/></g>
<rect class="sc-rib" x="312" y="124" width="16" height="74" fill="#B0322A"/>
<g class="sc-bow">${bow(320,120,34,'#B0322A')}</g>
<g class="sc-heart"><path d="M410 114 c-7 -8 -18 -1 -11 7 l11 10 l11 -10 c7 -8 -4 -15 -11 -7z" fill="#B0322A"/></g></g>
<g>${cardSvg(140,140,76,52,'♥','',-10)}</g><g><circle cx="476" cy="180" r="18" fill="#E9D3C0"/><circle cx="476" cy="180" r="8" fill="#FFF6EF"/><circle cx="470" cy="174" r="6" fill="#fff" opacity=".35"/></g>`,'#FCEDE2','#FFF8F2')}
function sceneDone2(){return sceneWrap(`<defs><linearGradient id="gWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FBF3EA"/><stop offset="1" stop-color="#EEDDCB"/></linearGradient><linearGradient id="gRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9825F"/><stop offset="1" stop-color="#A7603F"/></linearGradient></defs>
<rect y="196" width="640" height="44" fill="#E2EADA"/><ellipse cx="330" cy="198" rx="140" ry="7" fill="#3E5A35" opacity=".22" filter="url(#sshd)"/>
<g transform="translate(240 16)"><rect x="0" y="86" width="176" height="96" fill="url(#gWall)"/><path d="M-14 90 L88 32 L190 90 Z" fill="url(#gRoof)"/><path d="M-14 90 L88 32 L190 90" fill="none" stroke="#8E4C30" stroke-width="3"/>
<path d="M18 112 a15 15 0 0 1 30 0 v28 h-30z" fill="#D7E4EA"/><path d="M18 112 a15 15 0 0 1 30 0 M33 97 v43 M18 124 h30" fill="none" stroke="#C9A48D" stroke-width="2"/>
<rect x="100" y="110" width="46" height="72" rx="3" fill="#4A2414"/><g class="sc-door"><rect x="100" y="110" width="46" height="72" rx="3" fill="#8C4A2B"/><rect x="106" y="118" width="34" height="26" rx="2" fill="#9C5835"/><rect x="106" y="150" width="34" height="26" rx="2" fill="#9C5835"/><circle cx="138" cy="150" r="2.6" fill="#F2C46D"/></g></g>
<g transform="translate(300 18)">${giftbox(76,156,42,32,'#F6EEE3','#B0322A')}</g>
${[0,1,2].map(i=>`<path class="sc-hh" style="--d:${i*.9}s" d="M${372+i*14} 150 c-4 -5 -11 -1 -7 4 l7 6 l7 -6 c4 -5 -3 -9 -7 -4z" fill="#B0322A"/>`).join('')}
<g transform="translate(130 160)"><circle r="24" fill="#2E7D4F"/><circle cx="-7" cy="-7" r="8" fill="#fff" opacity=".18"/><path d="M-10 0 l7 7 l14 -15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,'#EEF4EA','#F8FAF5')}
function trackScene(st,no){const f={new:sceneNew2,ok:scenePrep2,ship:sceneShip2,done:sceneDone2}[st];if(!f)return '';
 return `<figure class="tscene"><svg viewBox="0 0 640 240" aria-hidden="true">${f(no)}</svg><figcaption>${SCAP[L()][st]}</figcaption></figure>`}
