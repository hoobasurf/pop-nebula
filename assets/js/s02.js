
/* ===== stickers vectoriels ===== */
/* PoP Nebula — 200 stickers vectoriels dessinés par le code (onomatopées + icônes), die-cut blanc */
(function(){
const D="#2b1362",W=["BAM!","POW!","ZOOM!","WOW!","BOOM!","CRAC!","PIF!","PAF!","ZAP!","YEAH!","OUPS!","GG!","TOP!","MIAM!","BRR!","DING!","KO!","OK!","NICE!","HOP!","YOUPI!","SPLASH!","VROUM!","BZZT!","WHAM!","TCHAC!","CLAC!","BIP BIP!","PFFF…","TIC TAC","GLOUP!","SPLAT!","ZIOU!","PAN!","TADAM!","AÏE!","HA HA!","BRAVO!","CHUT!","YOLO!"];
const CO=[["#ffd24a","#e8262d"],["#ff5a8a","#ffffff"],["#5ad1ff","#2b1362"],["#7cf0a0","#d12a5a"],["#b58cff","#ffe45a"],["#ff9a3d","#ffffff"],["#ffffff","#ff3b6b"],["#2b1362","#ffd24a"]];
const PAL=[["#ffd24a","#ff8a3d"],["#5ad1ff","#3a7bff"],["#ff6fb1","#c23cff"],["#5be38a","#1ea85a"]];
const rnd=(i)=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function burst(id,fill){const n=[10,14,18][id%3],pts=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*6.2832+id*.3,r=i%2?32+rnd(id+i)*6:47+rnd(id*3+i)*4;pts.push((50+Math.cos(a)*r).toFixed(1)+","+(50+Math.sin(a)*r).toFixed(1))}return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>`}
function bubble(fill){return `<path d="M50 8C75 8 94 22 94 42S75 74 54 76L40 92L40 74C20 70 6 58 6 42S25 8 50 8Z" fill="${fill}" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>`}
function ono(id){const w=W[id],c=CO[id%8],shape=id%3===1?bubble(c[0]):burst(id,c[0]),fs=Math.min(27,118/(w.length*.64)),cy=id%3===1?44:54;
 return shape+`<g transform="rotate(${id%2?-9:7} 50 ${cy})"><text x="50" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="'Arial Black','Impact','Helvetica Neue',Arial,sans-serif" font-weight="900" font-size="${fs.toFixed(1)}" fill="${c[1]}" stroke="${c[1]==="#ffffff"?D:(c[1]===D?"#fff":D)}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">${w.replace("&","&amp;")}</text></g>`}
const S=`stroke="${D}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const ICONS=[
(a,b)=>`<polygon points="50,8 61,37 92,38 67,57 76,88 50,70 24,88 33,57 8,38 39,37" fill="${a}" ${S}/><polygon points="50,20 57,40 50,48 43,40" fill="#fff" opacity=".55"/>`,
(a,b)=>`<path d="M50 88C20 66 8 48 8 32C8 18 19 10 30 10C40 10 47 16 50 24C53 16 60 10 70 10C81 10 92 18 92 32C92 48 80 66 50 88Z" fill="${a}" ${S}/><ellipse cx="29" cy="27" rx="8" ry="5" fill="#fff" opacity=".6" transform="rotate(-30 29 27)"/>`,
(a,b)=>`<polygon points="58,6 22,54 46,54 38,94 78,40 54,40" fill="${a}" ${S}/><polygon points="56,16 38,46 52,46" fill="#fff" opacity=".5"/>`,
(a,b)=>`<ellipse cx="50" cy="50" rx="46" ry="14" fill="none" stroke="${D}" stroke-width="12" transform="rotate(-22 50 50)"/><circle cx="50" cy="50" r="27" fill="${a}" ${S}/><path d="M30 40Q50 30 70 42M27 58Q50 68 73 56" stroke="${b}" stroke-width="5" fill="none"/><ellipse cx="50" cy="50" rx="46" ry="14" fill="none" stroke="${b}" stroke-width="6" stroke-dasharray="64 400" stroke-dashoffset="-70" transform="rotate(-22 50 50)"/>`,
(a,b)=>`<path d="M50 6C66 20 70 44 66 72H34C30 44 34 20 50 6Z" fill="#fff" ${S}/><path d="M34 72L16 90V58L36 50ZM66 72L84 90V58L64 50Z" fill="${b}" ${S}/><circle cx="50" cy="42" r="9" fill="${a}" ${S}/><path d="M40 74Q50 100 60 74Z" fill="#ffb02e" ${S}/>`,
(a,b)=>`<path d="M26 52C26 34 36 24 50 24S74 34 74 52Z" fill="#bfe6ff" ${S}/><ellipse cx="50" cy="58" rx="42" ry="16" fill="${a}" ${S}/><circle cx="26" cy="60" r="4" fill="#fff"/><circle cx="50" cy="66" r="4" fill="#fff"/><circle cx="74" cy="60" r="4" fill="#fff"/><path d="M38 82L30 94M62 82L70 94" ${S} fill="none"/>`,
(a,b)=>`<polygon points="10,76 6,28 30,50 50,16 70,50 94,28 90,76" fill="${a}" ${S}/><rect x="10" y="76" width="80" height="12" rx="3" fill="${b}" ${S}/><circle cx="50" cy="36" r="5" fill="#ff4d6d" ${S}/><circle cx="14" cy="32" r="4" fill="#5ad1ff" ${S}/><circle cx="86" cy="32" r="4" fill="#5ad1ff" ${S}/>`,
(a,b)=>`<rect x="6" y="26" width="88" height="50" rx="24" fill="${a}" ${S}/><rect x="24" y="43" width="22" height="8" rx="2" fill="${D}"/><rect x="31" y="36" width="8" height="22" rx="2" fill="${D}"/><circle cx="66" cy="42" r="5" fill="${b}" ${S}/><circle cx="76" cy="54" r="5" fill="#fff" ${S}/>`,
(a,b)=>`<rect x="18" y="8" width="64" height="76" rx="9" fill="${D}" stroke="#fff" stroke-width="2"/><rect x="26" y="16" width="48" height="36" rx="5" fill="${a}" ${S}/><rect x="30" y="60" width="40" height="8" rx="2" fill="${b}"/><rect x="28" y="84" width="44" height="10" rx="2" fill="#ffd24a" ${S}/>`,
(a,b)=>`<polygon points="30,14 70,14 92,40 50,92 8,40" fill="${a}" ${S}/><polygon points="8,40 92,40" fill="none" ${S}/><polygon points="30,14 38,40 50,92 8,40" fill="${b}" opacity=".45"/><polyline points="38,40 50,14 62,40 50,92 38,40" fill="none" ${S}/>`,
(a,b)=>`<path d="M62 10C40 14 26 32 28 54C30 76 50 90 74 86C54 80 46 66 48 50C50 34 56 20 62 10Z" fill="${a}" ${S}/><circle cx="68" cy="30" r="3" fill="#fff"/><circle cx="80" cy="46" r="2.5" fill="#fff"/>`,
(a,b)=>{let r="";for(let i=0;i<12;i++){const t=i*30;r+=`<polygon points="50,2 56,18 44,18" fill="${b}" ${S} transform="rotate(${t} 50 50)"/>`}return r+`<circle cx="50" cy="50" r="24" fill="${a}" ${S}/><circle cx="42" cy="44" r="3.5" fill="${D}"/><circle cx="58" cy="44" r="3.5" fill="${D}"/><path d="M40 56Q50 66 60 56" ${S} fill="none"/>`},
(a,b)=>`<path d="M24 76C8 76 6 52 24 50C22 30 46 24 56 38C68 28 90 38 84 58C98 62 94 76 78 76Z" fill="#fff" ${S}/><path d="M30 64Q50 70 70 64" stroke="${a}" stroke-width="5" fill="none"/>`,
(a,b)=>`<path d="M50 94C24 94 12 74 20 52C24 62 30 64 32 60C28 40 40 22 54 6C54 24 70 30 76 48C80 58 78 68 74 72C84 66 86 58 84 52C94 74 80 94 50 94Z" fill="${a}" ${S}/><path d="M50 90C38 90 32 78 38 66C42 72 48 72 50 66C52 76 62 76 64 68C68 82 60 90 50 90Z" fill="${b}" ${S}/>`,
(a,b)=>`<path d="M6 50C22 26 78 26 94 50C78 74 22 74 6 50Z" fill="#fff" ${S}/><circle cx="50" cy="50" r="16" fill="${a}" ${S}/><circle cx="50" cy="50" r="7" fill="${D}"/><circle cx="45" cy="45" r="3" fill="#fff"/>`,
(a,b)=>`<circle cx="50" cy="50" r="42" fill="${a}" ${S}/><circle cx="36" cy="42" r="6" fill="${D}"/><circle cx="64" cy="42" r="6" fill="${D}"/><path d="M28 60Q50 86 72 60Z" fill="#fff" ${S}/>`,
(a,b)=>`<path d="M26 10H74V40C74 56 64 64 54 66V78H66V90H34V78H46V66C36 64 26 56 26 40Z" fill="${a}" ${S}/><path d="M26 16H10C10 34 16 42 28 44M74 16H90C90 34 84 42 72 44" fill="none" ${S}/><polygon points="50,22 54,32 64,32 56,38 59,48 50,42 41,48 44,38 36,32 46,32" fill="#fff" opacity=".85"/>`,
(a,b)=>`<circle cx="30" cy="30" r="20" fill="${a}" ${S}/><circle cx="30" cy="30" r="8" fill="${D}"/><path d="M44 44L90 90M72 72L82 62M60 60L70 50" ${S} fill="none" stroke-width="10"/><path d="M44 44L90 90" stroke="${b}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
(a,b)=>`<path d="M50 6L88 20V50C88 72 70 86 50 94C30 86 12 72 12 50V20Z" fill="${a}" ${S}/><path d="M50 6V94C30 86 12 72 12 50V20Z" fill="${b}" opacity=".5"/><polygon points="50,28 55,42 70,42 58,51 62,66 50,57 38,66 42,51 30,42 45,42" fill="#fff" ${S}/>`,
(a,b)=>`<path d="M80 8L90 18L50 58L38 62L42 50Z" fill="#e8f0ff" ${S}/><path d="M34 54L46 66" ${S} fill="none" stroke-width="9"/><path d="M30 58L14 82" stroke="${b}" stroke-width="10" stroke-linecap="round"/><circle cx="12" cy="86" r="7" fill="${a}" ${S}/>`,
(a,b)=>`<circle cx="50" cy="50" r="42" fill="${a}" ${S}/><circle cx="50" cy="50" r="28" fill="none" stroke="${b}" stroke-width="6"/><path d="M50 36V64M42 44H58" stroke="${D}" stroke-width="6" stroke-linecap="round"/>`,
(a,b)=>`<ellipse cx="32" cy="76" rx="16" ry="12" fill="${a}" ${S}/><path d="M46 70V14L84 24V40L56 34V70" fill="${b}" ${S}/>`,
(a,b)=>`<path d="M14 94V46C14 20 30 6 50 6S86 20 86 46V94L74 82L62 94L50 82L38 94L26 82Z" fill="#fff" ${S}/><circle cx="38" cy="44" r="6" fill="${D}"/><circle cx="62" cy="44" r="6" fill="${D}"/><ellipse cx="50" cy="62" rx="7" ry="9" fill="${a}" ${S}/>`,
(a,b)=>`<ellipse cx="50" cy="48" rx="34" ry="40" fill="${a}" ${S}/><ellipse cx="34" cy="46" rx="11" ry="16" fill="${D}" transform="rotate(25 34 46)"/><ellipse cx="66" cy="46" rx="11" ry="16" fill="${D}" transform="rotate(-25 66 46)"/><circle cx="31" cy="40" r="3" fill="#fff"/><circle cx="69" cy="40" r="3" fill="#fff"/><path d="M42 72H58" ${S} fill="none"/>`,
(a,b)=>`<line x1="50" y1="6" x2="50" y2="18" ${S}/><circle cx="50" cy="6" r="5" fill="#ff4d6d" ${S}/><rect x="12" y="18" width="76" height="62" rx="16" fill="${a}" ${S}/><rect x="22" y="30" width="56" height="26" rx="8" fill="${D}"/><circle cx="38" cy="43" r="6" fill="#7cf0ff"/><circle cx="62" cy="43" r="6" fill="#7cf0ff"/><path d="M34 68H66" ${S} fill="none"/>`,
(a,b)=>`<path d="M10 50C26 28 52 24 70 38L90 22V78L70 62C52 76 26 72 10 50Z" fill="${a}" ${S}/><circle cx="30" cy="46" r="4" fill="${D}"/><path d="M48 36C54 48 54 56 48 66" ${S} fill="none"/>`,
(a,b)=>`<circle cx="50" cy="18" r="9" fill="none" ${S} stroke-width="6"/><path d="M50 28V90M28 46H72M14 66C14 82 30 90 50 90S86 82 86 66" fill="none" ${S} stroke-width="7"/><path d="M50 28V90" stroke="${a}" stroke-width="3" fill="none"/>`,
(a,b)=>`<path d="M8 66H92L80 86H20Z" fill="${b}" ${S}/><path d="M48 12V62H14Z" fill="#fff" ${S}/><path d="M54 24V62H84Z" fill="${a}" ${S}/><path d="M48 62V10" ${S} fill="none"/>`,
(a,b)=>`<path d="M6 62V50L18 46L30 26H66L80 46L94 50V62Z" fill="${a}" ${S}/><path d="M34 30H62L72 46H26Z" fill="#bfe6ff" ${S}/><circle cx="28" cy="66" r="12" fill="${D}" stroke="#fff" stroke-width="3"/><circle cx="72" cy="66" r="12" fill="${D}" stroke="#fff" stroke-width="3"/><circle cx="28" cy="66" r="4" fill="#fff"/><circle cx="72" cy="66" r="4" fill="#fff"/>`,
(a,b)=>{let t="";for(let i=0;i<10;i++)t+=`<polygon points="44,4 56,4 58,20 42,20" fill="${a}" ${S} transform="rotate(${i*36} 50 50)"/>`;return t+`<circle cx="50" cy="50" r="30" fill="${a}" ${S}/><circle cx="50" cy="50" r="12" fill="${D}"/>`},
(a,b)=>{let l="";for(let i=0;i<6;i++)l+=`<g transform="rotate(${i*60} 50 50)"><path d="M50 50V8M50 22L40 12M50 22L60 12" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;return `<circle cx="50" cy="50" r="46" fill="${D}"/>`+l},
(a,b)=>`<rect x="34" y="18" width="32" height="76" rx="16" fill="${a}" ${S}/><path d="M34 52H20C12 52 12 30 20 30V44H34M66 62H80C88 62 88 40 80 40V54H66" fill="none" ${S}/><rect x="34" y="18" width="32" height="76" rx="16" fill="${a}"/><rect x="34" y="18" width="32" height="76" rx="16" fill="none" ${S}/><path d="M42 26V86M50 22V90" stroke="${b}" stroke-width="3" opacity=".6"/>`,
(a,b)=>`<polygon points="50,6 82,70 18,70" fill="${a}" ${S}/><polygon points="50,24 88,86 12,86" fill="${b}" ${S}/><rect x="42" y="86" width="16" height="8" fill="#7a4a1e" ${S}/>`,
(a,b)=>`<path d="M8 54C8 26 28 8 50 8S92 26 92 54Z" fill="${a}" ${S}/><circle cx="32" cy="36" r="8" fill="#fff"/><circle cx="62" cy="28" r="6" fill="#fff"/><circle cx="74" cy="44" r="5" fill="#fff"/><path d="M34 54V74C34 90 66 90 66 74V54" fill="#fff4dc" ${S}/>`,
(a,b)=>`<circle cx="46" cy="58" r="32" fill="${D}" stroke="#fff" stroke-width="3"/><path d="M62 30L74 18" stroke="#ffb02e" stroke-width="7" stroke-linecap="round"/><path d="M78 6L80 14M90 18L82 18M72 8L76 12" stroke="${a}" stroke-width="4" stroke-linecap="round"/><ellipse cx="34" cy="46" rx="8" ry="5" fill="#fff" opacity=".6" transform="rotate(-35 34 46)"/>`,
(a,b)=>`<rect x="16" y="44" width="68" height="48" rx="10" fill="${a}" ${S}/><path d="M28 44V30C28 6 72 6 72 30V44" fill="none" ${S} stroke-width="8"/><circle cx="50" cy="64" r="6" fill="${D}"/><path d="M50 66V78" ${S} fill="none"/>`,
(a,b)=>`<circle cx="40" cy="40" r="28" fill="#dff6ff" ${S}/><circle cx="40" cy="40" r="28" fill="none" stroke="${a}" stroke-width="7"/><path d="M62 62L90 90" ${S} stroke-width="12" fill="none"/><path d="M62 62L90 90" stroke="${b}" stroke-width="6" stroke-linecap="round"/><ellipse cx="30" cy="30" rx="8" ry="4" fill="#fff" transform="rotate(-40 30 30)"/>`,
(a,b)=>`<polygon points="14,40 10,6 38,22" fill="${a}" ${S}/><polygon points="86,40 90,6 62,22" fill="${a}" ${S}/><ellipse cx="50" cy="56" rx="40" ry="36" fill="${a}" ${S}/><circle cx="34" cy="52" r="6" fill="${D}"/><circle cx="66" cy="52" r="6" fill="${D}"/><path d="M44 66L50 72L56 66M50 72V78M36 76Q44 82 50 78Q56 82 64 76" fill="none" ${S} stroke-width="3"/>`,
(a,b)=>`<ellipse cx="50" cy="66" rx="24" ry="22" fill="${a}" ${S}/><ellipse cx="22" cy="42" rx="10" ry="13" fill="${a}" ${S}/><ellipse cx="42" cy="26" rx="10" ry="13" fill="${a}" ${S}/><ellipse cx="62" cy="26" rx="10" ry="13" fill="${a}" ${S}/><ellipse cx="82" cy="42" rx="10" ry="13" fill="${a}" ${S}/>`,
(a,b)=>`<path d="M34 8C34 40 44 52 60 54M66 8C66 40 56 52 60 54" fill="none" stroke="#2f9a3d" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="74" r="20" fill="${a}" ${S}/><circle cx="68" cy="74" r="20" fill="${b}" ${S}/><ellipse cx="28" cy="68" rx="6" ry="4" fill="#fff" opacity=".6"/>`
];

/* ---------- v2 : fausses marques, slogans XL, icônes à couleurs uniques ---------- */
const P2=[["#ffd24a","#ff8a3d"],["#5ad1ff","#3a7bff"],["#ff6fb1","#c23cff"],["#5be38a","#1ea85a"],["#ff7a5a","#ffd24a"],["#b58cff","#5ad1ff"],["#ffe45a","#e8262d"],["#7cf0e0","#2b8cff"],["#ff9ad0","#ffd24a"],["#9be15d","#00b4a0"],["#ff5a5a","#ff9a3d"],["#a0b4ff","#ff6fb1"]];
function iconSVG(id){const k=id-120,ic=ICONS[k%40],p=P2[(k*5+Math.floor(k/12))%12];return ic(p[0],p[1])}
const BP=[["#e8262d","#ffd24a","#ffffff"],["#2b6bff","#ffd24a","#ffffff"],["#00a86b","#fff06a","#ffffff"],["#ff7a1a","#2b1362","#ffffff"],["#8a3fe0","#ffd24a","#ffffff"],["#ff4fa0","#ffffff","#ffffff"],["#ffd24a","#e8262d","#ffffff"],["#18b8d8","#ffffff","#ffffff"],["#222a4a","#ff4fa0","#ffffff"],["#7ac943","#222a4a","#ffffff"],["#ff5a3c","#ffe45a","#ffffff"],["#4a3cff","#7cf0a0","#ffffff"],["#f2f2f2","#e8262d","#2b1362"],["#c23c3c","#fff0c8","#ffffff"]];
const BN=[["COLA","POP"],["LIMO","NÉBULA"],["BURGER","COSMOS"],["PIZZA","ORBITE"],["NOODLE","TURBO"],["CHIPS","ZAP"],["GLACE","ÉTOILE"],["BONBON","MÉTÉOR"],["CAFÉ","LUNE"],["THÉ","ASTRO"],["JUS","SOLEIL"],["CRÊPES","COMÈTE"],["TACO","GALAXIE"],["DONUT","PLANÈTE"],["SODA","VOLT"],["YAOURT","NOVA"],["PAIN","PLUTON"],["POPCORN","ZOOM"],["MIEL","STELLA"],["CHOCO","SATURNE"],
["JOYBOX","MAX"],["PIXELPAD","PRO"],["RETRO","ZONE"],["ARCADIA","1UP"],["TURBO","DISK"],["NEON","PHONE"],["BYTE","BOOK"],["ZAP","TV"],["HYPER","CHIP"],["CYBER","ROBOT"],["ULTRA","PAD"],["DATA","FOX"],["WIFI","MAX"],["MEGA","DISC"],["SPACE","LINK"],["CLOUD","BIT"],["SMART","ORB"],["GLITCH","LAB"],["VOLT","BOT"],["PIXEL","ZONE"],
["SPEED","KICK"],["NOVA","SPORT"],["AIR","FOX"],["URBAN","WAVE"],["SKATE","ORBIT"],["TURBO","KICKS"],["COSMO","WEAR"],["STAR","BOOTS"],["JUMP","MAX"],["WINNER","CLUB"],["SPACE","GYM"],["MOON","BIKE"],["SURF","COMÈTE"],["ROCKET","RUN"],["FLASH","TEAM"],["POWER","PAW"],["GOAL","STAR"],["SPRINT","BOLT"],["ICE","KING"],["FIRE","ROLL"],
["MÉGA","MARCHÉ"],["BANQUE","ÉTOILE"],["AUTO","VROUM"],["AIR","NÉBULA"],["TAXI","COMÈTE"],["PIZZ'","EXPRESS"],["HÔTEL","LUNE"],["CINÉ","PLANÈTE"],["RADIO","GALAXIE"],["TV","NOVA"],["BRICO","COSMOS"],["PHARMA","STELLA"],["POSTE","ORBITE"],["MUSIQUE","ZAP"],["LIVRES","LUNE"],["FLEURS","ASTRO"],["SUPER","PET"],["CROQ","CHAT"],["WOUAF","FOOD"],["SAVON","BULLE"],
["DENT","BRILLE"],["PARFUM","NOVA"],["LUNETTES","ZOOM"],["PEINTURE","ARC"],["JOUETS","POP"],["BONBON","BOOM"],["LIMO","GEL"],["SIROP","TURBO"],["GÂTEAU","COMÈTE"],["PÂTES","VOLT"],["RIZ","LUNE"],["SOUPE","STAR"],["FRITES","ZAP"],["KEBAB","ORBIT"],["ROBOT","CHEF"],["COSMO","TAXI"],["BIP","BIP"],["MINI","MOON"],["TURBO","DOG"],["NINJA","SODA"]];
const GL=[
c=>`<polygon points="0,-10 3,-3 10,-3 4,2 6,10 0,5 -6,10 -4,2 -10,-3 -3,-3" fill="${c}"/>`,
c=>`<polygon points="3,-11 -7,1 -1,1 -3,11 7,-2 1,-2" fill="${c}"/>`,
c=>`<path d="M0 -11C6 -3 8 1 8 4A8 8 0 0 1 -8 4C-8 1 -6 -3 0 -11Z" fill="${c}"/>`,
c=>`<path d="M0 -11C2 -5 8 -2 8 4A8 8 0 0 1 -8 4C-8 0 -4 -2 -3 -7C-1 -6 0 -8 0 -11Z" fill="${c}"/>`,
c=>`<path d="M0 10C-12 2 -10 -8 -5 -8C-2 -8 0 -5 0 -4C0 -5 2 -8 5 -8C10 -8 12 2 0 10Z" fill="${c}"/>`,
c=>`<polygon points="-10,7 -11,-6 -5,0 0,-9 5,0 11,-6 10,7" fill="${c}"/>`,
c=>`<path d="M4 -10A10 10 0 1 0 10 5A8 8 0 0 1 4 -10Z" fill="${c}"/>`,
c=>{let r="";for(let i=0;i<8;i++)r+=`<line x1="0" y1="-12" x2="0" y2="-8" transform="rotate(${i*45})" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;return r+`<circle r="6" fill="${c}"/>`},
c=>`<path d="M-9 8C-9 -4 0 -10 9 -9C10 0 4 9 -9 8Z" fill="${c}"/>`,
c=>`<polygon points="0,-10 9,0 0,10 -9,0" fill="${c}"/>`,
c=>`<path d="M-10 0C-5 -8 5 -8 8 0C5 8 -5 8 -10 0ZM8 0L12 -5V5Z" fill="${c}"/>`,
c=>`<path d="M0 -11C6 -5 6 3 4 8H-4C-6 3 -6 -5 0 -11Z" fill="${c}"/><polygon points="-4,8 -9,11 -6,2" fill="${c}"/><polygon points="4,8 9,11 6,2" fill="${c}"/>`,
c=>`<circle r="9" fill="${c}"/><circle cx="-3.2" cy="-2" r="1.5" fill="#2b1362"/><circle cx="3.2" cy="-2" r="1.5" fill="#2b1362"/><path d="M-4 3Q0 7 4 3" stroke="#2b1362" stroke-width="1.6" fill="none"/>`,
c=>`<polygon points="-5,-9 5,-9 10,0 5,9 -5,9 -10,0" fill="${c}"/>`,
c=>`<path d="M-11 2Q-6 -6 0 2T11 2V9H-11Z" fill="${c}"/>`,
c=>`<ellipse rx="14" ry="4" fill="none" stroke="${c}" stroke-width="2.4" transform="rotate(-20)"/><circle r="6.5" fill="${c}"/>`];
function tx(t,x,y,size,fill,maxW,sw){const w=Math.min(maxW,t.length*size*.62);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" textLength="${w.toFixed(1)}" lengthAdjust="spacingAndGlyphs" font-family="'Arial Black','Impact','Helvetica Neue',Arial,sans-serif" font-weight="900" font-size="${size}" fill="${fill}" stroke="${fill===D?"#ffffff":D}" stroke-width="${sw||3.4}" stroke-linejoin="round" paint-order="stroke">${t.replace("&","&amp;")}</text>`}
function gl(k,x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${D}" stroke-width="${(1.7/s).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round">${GL[k%GL.length](c)}</g>`}
const SW=`stroke="${D}" stroke-width="4" stroke-linejoin="round"`;
function brand(i){const n=BN[i%BN.length],p=BP[(i*5+Math.floor(i/14))%BP.length],M=p[0],A=p[1],L=p[2],g=(i*7+3)%GL.length,t=i%10;let s="";
 const gc=(M==="#ffd24a"||M==="#f2f2f2")?A:A;
 if(t===0){s=`<circle cx="50" cy="50" r="46" fill="${M}" ${SW}/><circle cx="50" cy="50" r="38" fill="none" stroke="${A}" stroke-width="2.4" stroke-dasharray="3 4"/>`+gl(g,50,29,1.35,A)+tx(n[0],50,58,18,L,70)+tx(n[1],50,75,9.5,L,56,3)}
 else if(t===1){s=`<rect x="5" y="22" width="90" height="58" rx="13" fill="${M}" ${SW}/><path d="M5 58H95V67A13 13 0 0 1 82 80H18A13 13 0 0 1 5 67Z" fill="${A}" ${SW}/>`+gl(g,19,29,.95,A)+tx(n[0],50,43,22,L,76)+tx(n[1],50,69,11,L,66,3)}
 else if(t===2){s=`<path d="M50 5L91 17V47C91 72 73 86 50 96C27 86 9 72 9 47V17Z" fill="${M}" ${SW}/><path d="M50 13L83 23V47C83 66 69 78 50 86C31 78 17 66 17 47V23Z" fill="none" stroke="${A}" stroke-width="2.4"/>`+gl(g,50,34,1.3,A)+tx(n[0],50,60,15,L,56)+tx(n[1],50,75,8.5,L,46,3)}
 else if(t===3){s=`<rect x="4" y="30" width="92" height="42" rx="21" fill="${M}" ${SW}/><circle cx="26" cy="51" r="17" fill="${A}" ${SW}/>`+gl(g,26,51,1.25,M)+tx(n[0],66,46,15,L,42)+tx(n[1],66,62,8.5,L,40,3)}
 else if(t===4){s=`<polygon points="50,5 91,27 91,73 50,95 9,73 9,27" fill="${M}" ${SW}/><polygon points="50,14 83,32 83,68 50,86 17,68 17,32" fill="none" stroke="${A}" stroke-width="2.4"/>`+gl(g,50,33,1.25,A)+tx(n[0],50,60,15,L,58)+tx(n[1],50,74,8.5,L,46,3)}
 else if(t===5){s=`<path d="M16 36L2 36L11 48L2 60L16 60Z" fill="${A}" ${SW}/><path d="M84 36L98 36L89 48L98 60L84 60Z" fill="${A}" ${SW}/><rect x="14" y="28" width="72" height="40" rx="5" fill="${M}" ${SW}/><circle cx="50" cy="18" r="11" fill="${A}" ${SW}/>`+gl(g,50,18,.8,M)+tx(n[0],50,46,18,L,64)+tx(n[1],50,60,8.5,L,50,3)+`<path d="M18 80H82" stroke="${A}" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>`}
 else if(t===6){s=`<g transform="rotate(-7 50 50)"><rect x="7" y="22" width="86" height="56" rx="7" fill="${M}" ${SW}/><rect x="13" y="28" width="74" height="44" rx="3" fill="none" stroke="${A}" stroke-width="2.2" stroke-dasharray="5 3"/>`+tx(n[0],50,45,21,L,66)+tx(n[1],50,63,10,L,58,3)+`</g>`}
 else if(t===7){s=`<polygon points="50,4 96,50 50,96 4,50" fill="${M}" ${SW}/><polygon points="50,14 86,50 50,86 14,50" fill="none" stroke="${A}" stroke-width="2.4"/>`+gl(g,50,33,1.15,A)+tx(n[0],50,57,13,L,52)+tx(n[1],50,70,8,L,40,3)}
 else if(t===8){let pts=[];for(let k=0;k<64;k++){const a=k/64*6.2832,r=44+3.2*Math.cos(a*16);pts.push((50+Math.cos(a)*r).toFixed(1)+","+(50+Math.sin(a)*r).toFixed(1))}s=`<polygon points="${pts.join(" ")}" fill="${M}" ${SW}/><circle cx="50" cy="50" r="33" fill="${A}" ${SW}/>`+gl(g,50,34,1.15,M)+tx(n[0],50,56,13,L,50)+tx(n[1],50,69,8,L,40,3)}
 else{s=`<ellipse cx="50" cy="50" rx="46" ry="33" fill="${M}" ${SW}/><path d="M9 62Q50 86 91 50" stroke="${A}" stroke-width="5" fill="none" stroke-linecap="round"/>`+gl(g,80,28,.75,A)+tx(n[0],46,44,19,L,66)+tx(n[1],46,60,9,L,50,3)}
 return s}
const SLG=[["100%","NÉBULA"],["NO","LIMIT"],["GAME","ON!"],["LEVEL","UP!"],["PLAYER","1"],["INSERT","COIN"],["HIGH","SCORE"],["NEW","RECORD"],["FAIT","MAISON"],["MADE IN","SPACE"],["GOLD","EDITION"],["CHAMPION"],["LÉGENDE"],["TURBO"],["ULTRA","RARE"],["ÉDITION","LIMITÉE"],["TOP","SECRET"],["À","COLLECTER"],["PRO","GAMER"],["GG","WP!"]];
function slogan(i){const t=SLG[i%SLG.length],p=BP[(i*3+2)%BP.length],M=p[0],A=p[1],L=p[2],two=t.length>1,sk=i%2?-6:5;
 let s=`<g transform="rotate(${sk} 50 50)"><rect x="6" y="${two?25:30}" width="94" height="${two?52:42}" rx="12" fill="${D}"/><rect x="2" y="${two?21:26}" width="94" height="${two?52:42}" rx="12" fill="${M}" ${SW}/><rect x="9" y="${two?27:31}" width="80" height="5" rx="2.5" fill="#fff" opacity=".45"/>`;
 if(two)s+=tx(t[0],49,44,t[0].length>5?19:23,L,78)+tx(t[1],49,63,t[1].length>5?14:16,A,74,3.2);else s+=tx(t[0],49,47,t[0].length>6?20:24,L,78);
 return s+`</g>`}
/* ---------- v3 : animaux chill + panoplie ---------- */
const AN=[
["CHAT","#ffa24a","#fff0d8","#ff8fa8"],["CHIEN","#d79a5a","#fff0d8","#3a2a2a"],["OURS","#a8683c","#f2d3a8","#3a2a2a"],["LAPIN","#f4f1ff","#ffc2d4","#ff8fa8"],["PANDA","#ffffff","#ffffff","#2a2a35"],
["RENARD","#ff7a2a","#ffffff","#3a2a2a"],["GRENOUILLE","#5fd068","#c8f5a8","#2c8a3a"],["PINGOUIN","#2f3350","#ffffff","#ff9a2a"],["HIBOU","#9a6a45","#f2d3a8","#ff9a2a"],["COCHON","#ff9ac0","#ffc2d8","#e0608a"],
["KOALA","#a9afc2","#e6e8f2","#3a2f3a"],["LION","#f0b04a","#ffe3a8","#7a3f1a"],["SINGE","#9a5f3a","#f2d3a8","#3a2a2a"],["SOURIS","#b9bed0","#ffc2d4","#ff8fa8"],["HAMSTER","#ffc27a","#ffffff","#ff8fa8"],
["CANARD","#ffe14a","#ffb02e","#ff8a1e"],["PARESSEUX","#c7a27a","#f2e0c0","#3a2a2a"],["RATON","#9aa0b4","#ffffff","#2a2a35"],["TIGRE","#ffa030","#ffffff","#2a2a35"],["VACHE","#ffffff","#ffc2d4","#2a2a35"],
["HERISSON","#8a5a3a","#ffe3c0","#3a2a2a"],["DAUPHIN","#6ab4ff","#e6f4ff","#2a4a7a"],["DRAGON","#8a5fe0","#d8c2ff","#ffd24a"],["LICORNE","#ffffff","#ffd0ec","#ff8fcf"],["ELEPHANT","#a9b4cc","#e6ecf8","#7a86a0"],["GIRAFE","#ffd24a","#fff0b8","#a05a2c"],["ZEBRE","#ffffff","#e8e8f0","#2a2a35"],["POULPE","#ff6a9a","#ffc2d8","#c23a6a"],["BALEINE","#4a7fe0","#dcecff","#2a4a9a"],["DINO","#6fd05a","#e3f8b8","#2c8a3a"]];
function animal(i,kk,vv){const k=kk!=null?kk:i%20,v=vv!=null?vv:Math.floor(i/20),[nm,F,Lt,Ac]=AN[k];
 const hd=`<ellipse cx="50" cy="58" rx="37" ry="32" fill="${F}" ${SW}/>`;let back="",front="",mz=`<ellipse cx="50" cy="68" rx="17" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/>`,nose=`<ellipse cx="50" cy="63" rx="5" ry="3.6" fill="${Ac}" stroke="${D}" stroke-width="2.4"/>`,mouth=`<path d="M43 71Q50 78 57 71" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`;
 const ear=(x,y,r,c,ic)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${SW}/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="${ic}"/>`;
 const tri=(a,b,c,fc,ic)=>`<polygon points="${a} ${b} ${c}" fill="${fc}" ${SW}/>`;
 switch(nm){
 case"CHAT":back=`<polygon points="14,40 22,8 44,30" fill="${F}" ${SW}/><polygon points="86,40 78,8 56,30" fill="${F}" ${SW}/><polygon points="20,34 24,18 34,28" fill="${Ac}"/><polygon points="80,34 76,18 66,28" fill="${Ac}"/>`;nose=`<polygon points="46,62 54,62 50,67" fill="${Ac}" stroke="${D}" stroke-width="2.2" stroke-linejoin="round"/>`;front=`<path d="M10 66L28 68M10 74L28 72M90 66L72 68M90 74L72 72" stroke="${D}" stroke-width="2.4" stroke-linecap="round"/>`;break;
 case"CHIEN":back=`<ellipse cx="14" cy="58" rx="11" ry="24" fill="${Ac}" ${SW} transform="rotate(14 14 58)"/><ellipse cx="86" cy="58" rx="11" ry="24" fill="${Ac}" ${SW} transform="rotate(-14 86 58)"/>`;nose=`<ellipse cx="50" cy="62" rx="6" ry="4.4" fill="${D}"/>`;break;
 case"OURS":back=ear(20,30,11,F,Lt)+ear(80,30,11,F,Lt);nose=`<ellipse cx="50" cy="63" rx="5.5" ry="4" fill="${Ac}"/>`;break;
 case"LAPIN":back=`<ellipse cx="34" cy="20" rx="9" ry="24" fill="${F}" ${SW}/><ellipse cx="34" cy="22" rx="4.2" ry="17" fill="${Lt}"/><ellipse cx="66" cy="20" rx="9" ry="24" fill="${F}" ${SW}/><ellipse cx="66" cy="22" rx="4.2" ry="17" fill="${Lt}"/>`;mz="";front=`<rect x="46" y="72" width="8" height="9" rx="2" fill="#fff" stroke="${D}" stroke-width="2.4"/>`;mouth="";break;
 case"PANDA":back=`<circle cx="21" cy="30" r="12" fill="${Ac}" ${SW}/><circle cx="79" cy="30" r="12" fill="${Ac}" ${SW}/>`;front=`<ellipse cx="34" cy="53" rx="11" ry="9" fill="${Ac}" transform="rotate(-20 34 53)"/><ellipse cx="66" cy="53" rx="11" ry="9" fill="${Ac}" transform="rotate(20 66 53)"/>`;mz="";nose=`<ellipse cx="50" cy="64" rx="5.5" ry="4" fill="${Ac}"/>`;break;
 case"RENARD":back=`<polygon points="12,44 20,6 46,28" fill="${F}" ${SW}/><polygon points="88,44 80,6 54,28" fill="${F}" ${SW}/><polygon points="20,36 22,18 34,28" fill="${Ac}"/><polygon points="80,36 78,18 66,28" fill="${Ac}"/>`;mz=`<path d="M16 62C30 58 40 64 50 82C60 64 70 58 84 62C80 80 66 90 50 90C34 90 20 80 16 62Z" fill="${Lt}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`;nose=`<ellipse cx="50" cy="79" rx="5" ry="3.6" fill="${D}"/>`;mouth="";break;
 case"GRENOUILLE":back=`<circle cx="30" cy="30" r="13" fill="${F}" ${SW}/><circle cx="70" cy="30" r="13" fill="${F}" ${SW}/>`;mz="";nose=`<circle cx="45" cy="62" r="1.6" fill="${D}"/><circle cx="55" cy="62" r="1.6" fill="${D}"/>`;mouth=`<path d="M28 68Q50 88 72 68" fill="none" stroke="${D}" stroke-width="3.2" stroke-linecap="round"/>`;break;
 case"PINGOUIN":mz=`<path d="M50 40C30 34 16 48 18 66C20 84 38 90 50 90C62 90 80 84 82 66C84 48 70 34 50 40Z" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<path d="M42 64Q50 58 58 64Q50 72 42 64Z" fill="${Ac}" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/>`;mouth="";break;
 case"HIBOU":back=`<polygon points="16,40 18,10 44,28" fill="${F}" ${SW}/><polygon points="84,40 82,10 56,28" fill="${F}" ${SW}/>`;mz=`<circle cx="34" cy="52" r="15" fill="${Lt}" stroke="${D}" stroke-width="3"/><circle cx="66" cy="52" r="15" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<path d="M44 62L56 62L50 74Z" fill="${Ac}" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/>`;mouth="";break;
 case"COCHON":back=`<polygon points="14,40 22,12 44,30" fill="${F}" ${SW}/><polygon points="86,40 78,12 56,30" fill="${F}" ${SW}/>`;mz=`<ellipse cx="50" cy="68" rx="19" ry="13" fill="${Lt}" stroke="${D}" stroke-width="3"/><ellipse cx="43" cy="68" rx="3" ry="4.5" fill="${Ac}"/><ellipse cx="57" cy="68" rx="3" ry="4.5" fill="${Ac}"/>`;nose="";mouth="";break;
 case"KOALA":back=ear(16,38,16,F,Lt)+ear(84,38,16,F,Lt);nose=`<ellipse cx="50" cy="62" rx="8" ry="11" fill="${Ac}"/>`;mz="";break;
 case"LION":back=`<circle cx="50" cy="56" r="46" fill="${Ac}" ${SW}/>`;mz=`<ellipse cx="50" cy="68" rx="17" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<polygon points="45,61 55,61 50,67" fill="${D}"/>`;break;
 case"SINGE":back=ear(14,56,11,F,Lt)+ear(86,56,11,F,Lt);mz=`<path d="M22 62C28 50 44 56 50 62C56 56 72 50 78 62C80 82 66 90 50 90C34 90 20 82 22 62Z" fill="${Lt}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`;nose=`<circle cx="45" cy="70" r="1.6" fill="${D}"/><circle cx="55" cy="70" r="1.6" fill="${D}"/>`;mouth=`<path d="M42 78Q50 83 58 78" fill="none" stroke="${D}" stroke-width="2.8" stroke-linecap="round"/>`;break;
 case"SOURIS":back=ear(18,30,16,F,Ac)+ear(82,30,16,F,Ac);nose=`<ellipse cx="50" cy="63" rx="4.4" ry="3.4" fill="${Ac}" stroke="${D}" stroke-width="2.2"/>`;front=`<path d="M10 64L28 66M10 72L28 70M90 64L72 66M90 72L72 70" stroke="${D}" stroke-width="2.4" stroke-linecap="round"/>`;mz="";break;
 case"HAMSTER":back=ear(24,28,9,F,Ac)+ear(76,28,9,F,Ac);mz=`<ellipse cx="28" cy="70" rx="14" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/><ellipse cx="72" cy="70" rx="14" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/><ellipse cx="50" cy="70" rx="12" ry="10" fill="${Lt}"/>`;nose=`<ellipse cx="50" cy="63" rx="4" ry="3" fill="${Ac}"/>`;break;
 case"CANARD":front=`<ellipse cx="50" cy="70" rx="20" ry="9" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;mz="";nose="";mouth="";back=`<path d="M46 26C44 12 56 10 58 22" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`;break;
 case"PARESSEUX":mz=`<ellipse cx="50" cy="66" rx="25" ry="20" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;front=`<ellipse cx="33" cy="52" rx="10" ry="8" fill="#6b4a2e" transform="rotate(-25 33 52)"/><ellipse cx="67" cy="52" rx="10" ry="8" fill="#6b4a2e" transform="rotate(25 67 52)"/>`;nose=`<ellipse cx="50" cy="62" rx="5" ry="3.6" fill="${Ac}"/>`;break;
 case"RATON":back=ear(20,28,11,F,Lt)+ear(80,28,11,F,Lt);mz=`<ellipse cx="50" cy="70" rx="16" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;front=`<path d="M16 50C30 40 70 40 84 50C84 60 70 62 62 56L38 56C30 62 16 60 16 50Z" fill="${Ac}"/>`;nose=`<ellipse cx="50" cy="64" rx="5" ry="3.6" fill="${D}"/>`;break;
 case"TIGRE":back=ear(20,30,11,F,Lt)+ear(80,30,11,F,Lt);front=`<path d="M50 28V40M40 30L44 40M60 30L56 40M13 54L24 56M13 64L24 62M87 54L76 56M87 64L76 62" stroke="${Ac}" stroke-width="4" stroke-linecap="round"/>`;nose=`<polygon points="45,61 55,61 50,67" fill="#ff8fa8" stroke="${D}" stroke-width="2.2" stroke-linejoin="round"/>`;break;
 case"VACHE":back=`<polygon points="22,32 14,12 32,24" fill="#fff0d8" ${SW}/><polygon points="78,32 86,12 68,24" fill="#fff0d8" ${SW}/><ellipse cx="10" cy="48" rx="12" ry="7" fill="${F}" ${SW} transform="rotate(25 10 48)"/><ellipse cx="90" cy="48" rx="12" ry="7" fill="${F}" ${SW} transform="rotate(-25 90 48)"/>`;mz=`<ellipse cx="50" cy="70" rx="21" ry="14" fill="${Lt}" stroke="${D}" stroke-width="3"/><ellipse cx="42" cy="70" rx="2.6" ry="3.8" fill="${D}" opacity=".7"/><ellipse cx="58" cy="70" rx="2.6" ry="3.8" fill="${D}" opacity=".7"/>`;front=`<path d="M60 28C76 30 80 44 72 50C64 44 56 36 60 28Z" fill="${Ac}"/>`;nose="";mouth="";break;
case"HERISSON":back=`<path d="M10 56L6 36L20 40L18 20L32 28L36 10L48 24L58 8L66 26L80 14L80 32L94 28L88 48L92 60Z" fill="${F}" ${SW}/>`;mz=`<ellipse cx="50" cy="70" rx="24" ry="19" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<ellipse cx="50" cy="64" rx="5" ry="3.8" fill="${D}"/>`;break;
 case"DAUPHIN":back=`<polygon points="50,6 38,30 62,30" fill="${F}" ${SW}/>`;mz=`<ellipse cx="50" cy="74" rx="22" ry="11" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<circle cx="50" cy="66" r="1.4" fill="${D}"/>`;mouth=`<path d="M36 76Q50 84 64 76" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`;break;
 case"DRAGON":back=`<polygon points="26,34 18,8 40,26" fill="${Ac}" ${SW}/><polygon points="74,34 82,8 60,26" fill="${Ac}" ${SW}/><polygon points="8,56 20,44 18,66" fill="${F}" ${SW}/><polygon points="92,56 80,44 82,66" fill="${F}" ${SW}/>`;mz=`<ellipse cx="50" cy="70" rx="19" ry="13" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<circle cx="43" cy="66" r="2" fill="${D}"/><circle cx="57" cy="66" r="2" fill="${D}"/>`;front=`<polygon points="44,28 50,16 56,28" fill="${Ac}" ${SW}/>`;break;
 case"LICORNE":back=`<circle cx="14" cy="50" r="12" fill="#ff8fcf" ${SW}/><circle cx="16" cy="68" r="10" fill="#b58cff" ${SW}/><circle cx="86" cy="50" r="12" fill="#5ad1ff" ${SW}/><circle cx="84" cy="68" r="10" fill="#b58cff" ${SW}/><polygon points="22,36 20,10 40,28" fill="${F}" ${SW}/><polygon points="78,36 80,10 60,28" fill="${F}" ${SW}/>`;mz=`<ellipse cx="50" cy="68" rx="17" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<ellipse cx="44" cy="67" rx="1.8" ry="2.4" fill="${Ac}"/><ellipse cx="56" cy="67" rx="1.8" ry="2.4" fill="${Ac}"/>`;mouth=`<path d="M44 74Q50 78 56 74" fill="none" stroke="${D}" stroke-width="2.8" stroke-linecap="round"/>`;front=`<polygon points="50,0 42,28 58,28" fill="#ffd24a" ${SW}/><path d="M46 20L56 16M45 25L55 21" stroke="#e8a02a" stroke-width="2"/>`;break;
 case"ELEPHANT":back=`<circle cx="14" cy="50" r="20" fill="${F}" ${SW}/><circle cx="14" cy="50" r="12" fill="#ffc2d4"/><circle cx="86" cy="50" r="20" fill="${F}" ${SW}/><circle cx="86" cy="50" r="12" fill="#ffc2d4"/>`;mz="";nose=`<path d="M40 62C40 82 36 92 50 94C58 94 58 86 56 82" fill="none" stroke="${D}" stroke-width="15" stroke-linecap="round"/><path d="M40 62C40 82 36 92 50 94C58 94 58 86 56 82" fill="none" stroke="${F}" stroke-width="9" stroke-linecap="round"/>`;mouth="";front=`<polygon points="34,74 30,88 40,78" fill="#fff" ${SW}/><polygon points="66,74 70,88 60,78" fill="#fff" ${SW}/>`;break;
 case"GIRAFE":back=`<path d="M38 30V12M62 30V12" stroke="${D}" stroke-width="9" stroke-linecap="round"/><path d="M38 30V12M62 30V12" stroke="${F}" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="10" r="6" fill="${Ac}" ${SW}/><circle cx="62" cy="10" r="6" fill="${Ac}" ${SW}/><ellipse cx="12" cy="44" rx="12" ry="7" fill="${F}" ${SW} transform="rotate(20 12 44)"/><ellipse cx="88" cy="44" rx="12" ry="7" fill="${F}" ${SW} transform="rotate(-20 88 44)"/>`;front=`<circle cx="24" cy="42" r="4.4" fill="${Ac}" opacity=".8"/><circle cx="76" cy="40" r="4.4" fill="${Ac}" opacity=".8"/><circle cx="50" cy="34" r="3.6" fill="${Ac}" opacity=".8"/>`;nose=`<ellipse cx="44" cy="68" rx="2" ry="2.8" fill="${D}"/><ellipse cx="56" cy="68" rx="2" ry="2.8" fill="${D}"/>`;break;
 case"ZEBRE":back=`<ellipse cx="22" cy="30" rx="9" ry="14" fill="${F}" ${SW} transform="rotate(-20 22 30)"/><ellipse cx="78" cy="30" rx="9" ry="14" fill="${F}" ${SW} transform="rotate(20 78 30)"/><path d="M40 24L46 8L54 8L60 24Z" fill="${Ac}" ${SW}/>`;front=`<path d="M40 28L44 40M50 26V40M60 28L56 40M14 56L26 58M14 66L26 64M86 56L74 58M86 66L74 64" stroke="${Ac}" stroke-width="5" stroke-linecap="round"/>`;mz=`<ellipse cx="50" cy="70" rx="18" ry="12" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<ellipse cx="43" cy="68" rx="2" ry="3" fill="${D}"/><ellipse cx="57" cy="68" rx="2" ry="3" fill="${D}"/>`;break;
 case"POULPE":back=`<circle cx="20" cy="88" r="9" fill="${F}" ${SW}/><circle cx="38" cy="94" r="9" fill="${F}" ${SW}/><circle cx="62" cy="94" r="9" fill="${F}" ${SW}/><circle cx="80" cy="88" r="9" fill="${F}" ${SW}/>`;mz="";nose="";mouth=`<ellipse cx="50" cy="72" rx="6" ry="4.4" fill="${Ac}" stroke="${D}" stroke-width="2.4"/>`;front=`<circle cx="26" cy="38" r="4.4" fill="${Lt}"/><circle cx="74" cy="38" r="4.4" fill="${Lt}"/><circle cx="50" cy="30" r="5" fill="${Lt}"/>`;break;
 case"BALEINE":back=`<path d="M50 28C40 20 34 12 30 6M50 28C60 20 66 12 70 6M50 28V8" stroke="#8ad4ff" stroke-width="5" stroke-linecap="round" fill="none"/>`;mz=`<path d="M14 66C20 80 36 90 50 90C64 90 80 80 86 66C70 72 30 72 14 66Z" fill="${Lt}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/>`;nose="";mouth=`<path d="M34 74Q50 82 66 74" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`;break;
 case"DINO":back=`<polygon points="26,34 30,12 42,28" fill="#ffb02e" ${SW}/><polygon points="40,28 48,6 58,26" fill="#ffb02e" ${SW}/><polygon points="58,28 70,12 76,34" fill="#ffb02e" ${SW}/>`;mz=`<ellipse cx="50" cy="70" rx="20" ry="13" fill="${Lt}" stroke="${D}" stroke-width="3"/>`;nose=`<circle cx="43" cy="66" r="2" fill="${D}"/><circle cx="57" cy="66" r="2" fill="${D}"/>`;front=`<circle cx="22" cy="46" r="4.2" fill="${Ac}" opacity=".7"/><circle cx="80" cy="44" r="4.2" fill="${Ac}" opacity=".7"/>`;break}
 const happy=`<path d="M28 53Q35 45 42 53M58 53Q65 45 72 53" fill="none" stroke="${D}" stroke-width="3.4" stroke-linecap="round"/>`;
 const blush=`<ellipse cx="25" cy="63" rx="6" ry="3.6" fill="#ff7aa0" opacity=".55"/><ellipse cx="75" cy="63" rx="6" ry="3.6" fill="#ff7aa0" opacity=".55"/>`;
 let acc="",eyes=happy;
 if(v===0){eyes="";acc=`<rect x="22" y="43" width="25" height="17" rx="7" fill="${D}"/><rect x="53" y="43" width="25" height="17" rx="7" fill="${D}"/><rect x="45" y="48" width="10" height="4" fill="${D}"/><path d="M27 47L33 47M58 47L64 47" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".7"/><path d="M22 50L12 46M78 50L88 46" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`}
 else if(v===1){acc=`<path d="M10 58A40 40 0 0 1 90 58" fill="none" stroke="${D}" stroke-width="9" stroke-linecap="round"/><path d="M10 58A40 40 0 0 1 90 58" fill="none" stroke="#ff4fa0" stroke-width="4.6" stroke-linecap="round"/><rect x="3" y="50" width="13" height="22" rx="6" fill="#ff4fa0" ${SW}/><rect x="84" y="50" width="13" height="22" rx="6" fill="#ff4fa0" ${SW}/>`}
 else{const hc=["#4a8cff","#ff4fa0","#7cf0a0","#ffd24a","#b58cff"][k%5];acc=`<path d="M16 42C16 18 84 18 84 42Z" fill="${hc}" ${SW}/><rect x="14" y="38" width="72" height="9" rx="4.5" fill="${hc}" ${SW}/><path d="M26 40V46M38 40V46M50 40V46M62 40V46M74 40V46" stroke="${D}" stroke-width="1.6" opacity=".4"/><circle cx="50" cy="18" r="7" fill="#fff" ${SW}/>`}
 return back+hd+front+mz+nose+(v===0?"":eyes)+mouth+blush+acc}
const TP=["#ff6fb1","#5ad1ff","#ffd24a","#7cf0a0","#b58cff","#ff9a3d"];
const DEC=[
...TP.map((c,i)=>()=>`<g transform="rotate(${i%2?-8:6} 50 50)"><path d="M4 34L10 40L4 46L10 52L4 58L10 64L4 70H96L90 64L96 58L90 52L96 46L90 40L96 34L90 28H10Z" fill="${c}" ${SW}/><g stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round">${i%3==0?'<path d="M18 34V64M34 34V64M50 34V64M66 34V64M82 34V64"/>':i%3==1?'<circle cx="22" cy="49" r="2"/><circle cx="40" cy="49" r="2"/><circle cx="58" cy="49" r="2"/><circle cx="76" cy="49" r="2"/>':'<path d="M16 38L28 60M34 38L46 60M52 38L64 60M70 38L82 60"/>'}</g></g>`),
()=>`<path d="M50 4C54 30 70 46 96 50C70 54 54 70 50 96C46 70 30 54 4 50C30 46 46 30 50 4Z" fill="#ffe45a" ${SW}/>`,
()=>`<path d="M30 40C32 54 40 60 54 62C40 64 32 72 30 86C28 72 20 64 6 62C20 60 28 54 30 40Z" fill="#ff9ad0" ${SW}/><path d="M70 6C71 18 77 24 90 26C77 28 71 34 70 46C69 34 63 28 50 26C63 24 69 18 70 6Z" fill="#7cf0e0" ${SW}/><path d="M72 58C73 68 78 72 88 74C78 76 73 80 72 90C71 80 66 76 56 74C66 72 71 68 72 58Z" fill="#ffe45a" ${SW}/>`,
()=>{let p="M";const m=["0010100","0111110","0111110","0011100","0001000"];let r="";m.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==="1")r+=`<rect x="${14+x*10}" y="${22+y*11}" width="10.4" height="11.4" fill="#ff4d6d" stroke="${D}" stroke-width="2.2"/>`}));return r},
()=>{const m=["0001000","0001000","0011100","1111111","0111110","0011100","0110110"];let r="";m.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==="1")r+=`<rect x="${14+x*10}" y="${14+y*10}" width="10.4" height="10.4" fill="#ffd24a" stroke="${D}" stroke-width="2.2"/>`}));return r},
()=>`<g transform="rotate(-40 50 50)"><rect x="44" y="6" width="12" height="52" rx="3" fill="#dfe8ff" ${SW}/><rect x="30" y="58" width="40" height="9" rx="3" fill="#ffb02e" ${SW}/><rect x="44" y="67" width="12" height="22" rx="3" fill="#a05a2c" ${SW}/><circle cx="50" cy="93" r="5" fill="#ffb02e" ${SW}/></g>`,
()=>`<polygon points="30,14 70,14 92,40 50,92 8,40" fill="#5ad1ff" ${SW}/><polygon points="8,40 92,40" ${SW}/><polygon points="30,14 38,40 50,92 8,40" fill="#3a7bff" opacity=".5"/><path d="M38 40L50 14L62 40L50 92Z" fill="none" ${SW}/>`,
...["♥","?!","…","!!","ZZZ"].map((t,i)=>()=>{const c=["#ff6fb1","#ffd24a","#ffffff","#ff7a5a","#b58cff"][i];return `<path d="M50 10C76 10 94 24 94 44S76 76 54 78L36 94L38 76C18 72 6 60 6 44S24 10 50 10Z" fill="${c}" ${SW}/>`+tx(t,50,44,t.length>2?24:30,i===2?"#2b1362":"#ffffff",70,4)}),
()=>`<path d="M14 80C10 40 40 18 76 30L68 14M76 30L60 40" fill="none" stroke="${D}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 80C10 40 40 18 76 30L68 14M76 30L60 40" fill="none" stroke="#ffd24a" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
()=>`<path d="M10 20L50 50L10 80M46 20L86 50L46 80" fill="none" stroke="${D}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 20L50 50L10 80M46 20L86 50L46 80" fill="none" stroke="#5be38a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
()=>`<path d="M8 50H70M50 24L88 50L50 76Z" fill="#ff6fb1" ${SW} stroke-width="5"/><rect x="8" y="42" width="44" height="16" fill="#ff6fb1" ${SW}/>`,
...["LVL 99","x2","+1 VIE","NEW!","HOT","VIP","WIN","MVP"].map((t,i)=>()=>{const p=BP[(i*4+1)%BP.length];return `<g transform="rotate(${i%2?-7:6} 50 50)"><rect x="8" y="30" width="90" height="42" rx="${i%3?10:21}" fill="${D}"/><rect x="4" y="26" width="90" height="42" rx="${i%3?10:21}" fill="${p[0]}" ${SW}/><rect x="11" y="31" width="74" height="5" rx="2.5" fill="#fff" opacity=".45"/>`+tx(t,49,50,t.length>4?19:24,p[2],76)+`</g>`}),
...["#ff4d6d","#5ad1ff","#7cf0a0","#ffd24a"].map((c,i)=>()=>`<path d="M18 6H82V70L74 78V94H26V78L18 70Z" fill="#3a3550" ${SW}/><rect x="24" y="12" width="52" height="46" rx="4" fill="${c}" ${SW}/><rect x="30" y="20" width="40" height="22" rx="3" fill="#fff" opacity=".85"/><path d="M36 30H64M36 36H56" stroke="${D}" stroke-width="3" stroke-linecap="round"/><rect x="34" y="82" width="32" height="6" fill="#ffd24a"/>`),
()=>`<ellipse cx="50" cy="86" rx="30" ry="9" fill="#3a3550" ${SW}/><rect x="45" y="30" width="10" height="56" fill="#dfe8ff" ${SW}/><circle cx="50" cy="24" r="17" fill="#ff4d6d" ${SW}/><ellipse cx="44" cy="18" rx="5" ry="3" fill="#fff" opacity=".6"/>`,
()=>`<rect x="6" y="28" width="88" height="46" rx="22" fill="#5ad1ff" ${SW}/><rect x="18" y="47" width="22" height="8" rx="2" fill="${D}"/><rect x="25" y="40" width="8" height="22" rx="2" fill="${D}"/><circle cx="68" cy="42" r="6" fill="#ffd24a" ${SW}/><circle cx="80" cy="54" r="6" fill="#ff4d6d" ${SW}/>`,
()=>`<ellipse cx="50" cy="76" rx="32" ry="10" fill="#ffd24a" ${SW}/><ellipse cx="50" cy="64" rx="32" ry="10" fill="#ffc21a" ${SW}/><ellipse cx="50" cy="52" rx="32" ry="10" fill="#ffd24a" ${SW}/><ellipse cx="50" cy="40" rx="32" ry="10" fill="#ffe45a" ${SW}/><path d="M50 34V46" stroke="${D}" stroke-width="4" stroke-linecap="round"/>`,
()=>`<path d="M12 56A38 38 0 0 1 88 56" fill="none" stroke="${D}" stroke-width="12" stroke-linecap="round"/><path d="M12 56A38 38 0 0 1 88 56" fill="none" stroke="#b58cff" stroke-width="6" stroke-linecap="round"/><rect x="4" y="50" width="20" height="32" rx="9" fill="#ff4fa0" ${SW}/><rect x="76" y="50" width="20" height="32" rx="9" fill="#ff4fa0" ${SW}/>`,
()=>`<path d="M10 20Q50 4 90 20L50 94Z" fill="#ffc24a" ${SW}/><path d="M10 20Q50 4 90 20Q50 34 10 20Z" fill="#e8a02a" ${SW}/><circle cx="40" cy="34" r="6" fill="#e8262d" ${SW}/><circle cx="60" cy="38" r="6" fill="#e8262d" ${SW}/><circle cx="50" cy="58" r="5.5" fill="#e8262d" ${SW}/>`,
()=>`<path d="M30 52L50 94L70 52Z" fill="#e8b36a" ${SW}/><circle cx="50" cy="38" r="22" fill="#ff9ad0" ${SW}/><circle cx="36" cy="46" r="14" fill="#fff0d8" ${SW}/><circle cx="64" cy="46" r="14" fill="#7cf0e0" ${SW}/><circle cx="50" cy="12" r="5" fill="#e8262d" ${SW}/>`,
()=>`<path d="M28 34H72L68 90H32Z" fill="#fff0d8" ${SW}/><path d="M28 34H72L71 46H29Z" fill="#c98a5a"/><circle cx="40" cy="74" r="4" fill="${D}"/><circle cx="52" cy="80" r="4" fill="${D}"/><circle cx="60" cy="68" r="4" fill="${D}"/><path d="M52 34L62 6" stroke="#ff4fa0" stroke-width="7" stroke-linecap="round"/><path d="M24 34H76" stroke="${D}" stroke-width="5" stroke-linecap="round"/>`,
()=>`<circle cx="50" cy="50" r="42" fill="#e0a45a" ${SW}/><circle cx="36" cy="38" r="5" fill="#5a3418"/><circle cx="62" cy="34" r="5" fill="#5a3418"/><circle cx="66" cy="60" r="5" fill="#5a3418"/><circle cx="40" cy="64" r="5" fill="#5a3418"/><circle cx="52" cy="50" r="4" fill="#5a3418"/>`,
()=>`<path d="M8 62C8 40 24 40 34 46L62 34C70 36 76 52 92 56V72H8Z" fill="#ff4d6d" ${SW}/><path d="M8 72H92V80H8Z" fill="#fff" ${SW}/><path d="M34 46L44 56M44 40L54 52" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
()=>`<path d="M8 40Q8 30 18 30H44Q50 40 56 30H82Q92 30 92 40V54Q92 66 80 66H62Q54 66 52 56Q50 50 48 56Q46 66 38 66H20Q8 66 8 54Z" fill="${D}" stroke="#fff" stroke-width="3"/><path d="M16 36H38M62 36H84" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".7"/>`,
()=>`<rect x="6" y="40" width="88" height="14" rx="7" fill="#ffd24a" ${SW}/><circle cx="26" cy="68" r="9" fill="#ff4fa0" ${SW}/><circle cx="74" cy="68" r="9" fill="#ff4fa0" ${SW}/><circle cx="26" cy="68" r="3" fill="#fff"/><circle cx="74" cy="68" r="3" fill="#fff"/>`,
()=>`<path d="M32 6L50 36L68 6" fill="#ff4d6d" ${SW}/><circle cx="50" cy="64" r="28" fill="#ffd24a" ${SW}/><circle cx="50" cy="64" r="19" fill="none" stroke="#e8a02a" stroke-width="3.4"/>`+gl(0,50,64,1.2,"#ffffff"),
()=>`<path d="M4 30H96V44A8 8 0 0 0 96 60V74H4V60A8 8 0 0 0 4 44Z" fill="#ff9a3d" ${SW}/><path d="M66 32V72" stroke="${D}" stroke-width="2.4" stroke-dasharray="3 4"/>`+tx("TICKET",35,52,13,"#fff",52)+gl(0,81,52,.8,"#fff"),
()=>`<circle cx="50" cy="50" r="44" fill="#4a3cff" ${SW}/><circle cx="50" cy="50" r="35" fill="none" stroke="#fff" stroke-width="2.6" stroke-dasharray="3 4"/><polygon points="58,18 32,54 48,54 42,82 70,44 54,44" fill="#ffe45a" ${SW}/>`,
()=>`<rect x="6" y="30" width="88" height="52" rx="10" fill="#3a3550" ${SW}/><path d="M22 30V20Q50 10 78 20V30" fill="none" stroke="${D}" stroke-width="5"/><circle cx="30" cy="56" r="16" fill="#ff4fa0" ${SW}/><circle cx="30" cy="56" r="6" fill="${D}"/><circle cx="70" cy="56" r="16" fill="#ff4fa0" ${SW}/><circle cx="70" cy="56" r="6" fill="${D}"/><rect x="42" y="42" width="16" height="8" rx="2" fill="#7cf0a0"/>`,
()=>`<path d="M6 82C6 40 28 14 50 14S94 40 94 82" fill="none" stroke="${D}" stroke-width="30" stroke-linecap="butt"/><path d="M6 82C6 40 28 14 50 14S94 40 94 82" fill="none" stroke="#ff4d6d" stroke-width="7"/><path d="M16 82C16 46 32 24 50 24S84 46 84 82" fill="none" stroke="#ffd24a" stroke-width="7"/><path d="M26 82C26 52 36 34 50 34S74 52 74 82" fill="none" stroke="#5be38a" stroke-width="7"/><path d="M36 82C36 58 42 44 50 44S64 58 64 82" fill="none" stroke="#5ad1ff" stroke-width="7"/>`,
()=>{let p="";for(let i=0;i<5;i++)p+=`<ellipse cx="50" cy="26" rx="11" ry="19" fill="#ff9ad0" ${SW} transform="rotate(${i*72} 50 50)"/>`;return p+`<circle cx="50" cy="50" r="12" fill="#ffd24a" ${SW}/>`},
()=>`<path d="M14 86C34 70 60 46 88 18" stroke="#ffe45a" stroke-width="9" stroke-linecap="round" opacity=".55"/><circle cx="82" cy="24" r="14" fill="#ff9a3d" ${SW}/><ellipse cx="78" cy="19" rx="4.5" ry="3" fill="#fff" opacity=".6"/><path d="M26 74C40 62 50 52 62 40" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`];

let n=0;
function inner(id){if(id>=330)return "";if(id>=300)return animal(0,20+(id-300)%10,Math.floor((id-300)/10));if(id>=250)return DEC[id-250]();if(id>=200)return animal(id-200);if(id<40)return ono(id);if(id<120)return brand(id-40);if(id<160)return iconSVG(id);if(id<180)return slogan(id-160);return brand(id-180+80)}
function svg(id){const f="dc"+(n++);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 124 124"><defs><filter id="${f}" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="3.4" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feGaussianBlur in="w" stdDeviation="1.2" result="b"/><feOffset in="b" dx="1.5" dy="2.5" result="o"/><feColorMatrix in="o" type="matrix" values="0 0 0 0 .1  0 0 0 0 .04  0 0 0 0 .2  0 0 0 .35 0" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#${f})">${inner(id)}</g></svg>`}
window.NBST={svg,count:330,isXL:id=>(id>=20&&id<40)||(id>=160&&id<200)||(id>=250&&id<256)||(id>=270&&id<278),words:W,iconCount:ICONS.length};
})();

/* ===== PoP Nebula v11 — logique boîtes / stickers / collections / classement / vitrine ===== */
(()=>{
"use strict";
const SB_URL="https://xhlbeaqntiejtvecmpxc.supabase.co",SB_KEY="sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3";
/* compteur de visites anonyme : id aleatoire local, aucun nom, aucun e-mail */
window.nbTrack=function(ev){try{
 var k="nbTr_"+ev,once=(ev!=="signup_try");
 if(once){if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}
 var vid=localStorage.getItem("nbVid");if(!vid){vid=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).replace(/-/g,"").slice(0,32);localStorage.setItem("nbVid",vid)}
 var rh="";try{rh=document.referrer?new URL(document.referrer).hostname:""}catch(e){}
 if(rh===location.hostname)rh="";
 fetch(SB_URL+"/rest/v1/rpc/nebula_track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:SB_KEY},
  body:JSON.stringify({p_vid:vid,p_event:ev,p_ref:rh||null,p_w:Math.round(screen.width||0),p_lang:(navigator.language||"").slice(0,10),p_pwa:!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches||navigator.standalone)})}).catch(function(){})
}catch(e){}};
nbTrack("open");
const todayFR=()=>new Date().toLocaleDateString("sv-SE",{timeZone:"Europe/Paris"});
const CART_MS=20*60e3,STICK_MS=10*60e3,CART_MAX=3,STICK_MAX=3,COLLECT_AT=500;
const BAD=["merde","putain","connard","salope","nazi","hitler","pute","enculé","encule","fdp","ntm","pedo"];
const NEB20=[
["Deep Blue","Perles","Plongée · Exploration"],["Corsair","Pièces d’or","Pirates · Aventure"],["Turbo","Trophées","Course · Arcade"],["Robo Lab","Engrenages","Robots · Réflexion"],
["UFO Rush","Petits aliens","Espace · Arcade"],["Gravity","Gemmes","Espace · Réflexe"],["Gem Fall","Gemmes taillées","Puzzle · Réflexion"],["Rewind","Fantômes","Puzzle · Temps"],
["Nova","Graines","Nature · Aventure"],["Pyramid","Scarabées","Temple · Aventure"],["Citadel","Blasons","Stratégie · Défense"],["Snow Rush","Flocons","Montagne · Réflexes"],
["Dune","Fleurs du désert","Course · Désert"],["Manor","Fantômes","Mystère · Exploration"],["Treasure","Cartes de l’île","Pirates · Chasse"],["Neon City","Enseignes néon","Ville · Arcade"],
["Sky Gears","Horloges","Vol · Steampunk"],["Titan Duel","Médailles","Combat · Duel"],["Orchard","Fruits dorés","Nature · Gestion"],["Quartet","Gemmes","Puzzle · Aventure"],["Dawn Quest","Gemmes d’aube","Aventure · Action"],["Astro Run","Étoiles","Course · Vitesse"],["Duo Obby","Diamants","Coop · Parcours"],["Neon Drive","Orbes","Course · Ville"],["Ultimate Race","Coffres","Course · Chaos"],["Licornia","Diamants","Monde enchanté"],["Donjon Oublié","Reliques","Aventure · Donjon"],["Quatre Ciels","Cristaux","Délire · 1 à 5 joueurs"],["Le Dernier Trône","Couronnes","Aventure · 5 mondes"]];
const RAR=[0,1,2,3,1,2,0,3,1,2,4,1,0,3,2,4,3,5,2,5,5,4,4,3,4,4,4,4,4];
/* catalogue : 20 vrais jeux */
games.length=0;
NEB20.forEach((g,i)=>games.push({id:i+1,name:g[0],family:g[2].split(" · ")[0],genre:g[2],rarity:RAR[i],desc:"Cartouche N° "+String(i+1).padStart(3,"0")+" — retrouve 6 "+g[1].toLowerCase()+" en jouant.",symbol:"star",isSuppliedArtwork:true}));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const pad=n=>String(n).padStart(3,"0");
const cartSrc=(id,gold)=>"assets/carts/cart-"+pad(id)+(gold==="plat"?"-plat":gold?"-or":"")+".svg"+(gold?"?v=3":"");const lux=c=>c&&(c.plat?"plat":!!c.gold);window.NEB20=NEB20;
const NCART=NEB20.length-1;/* la n° 17 a été retirée du jeu : elle ne compte dans aucun total */
const LOGB='<p style="margin:12px 0 0"><button class="btn gold" type="button" onclick="nbWantLogin()">Créer mon compte</button></p>';
const SLOTS=[[24,80,-8],[36,90,6],[64,90,-5],[84,88,9],[80,10,-7],[33,9,5]];
const TITRES=[[20,"Gardien du Sanctuaire"],[10,"Légende de Nebula"],[5,"Maître cartouche"],[1,"Collectionneur"],[0,"Explorateur"]];
const titreDe=n=>(TITRES.find(t=>n>=t[0])||TITRES[4])[1];
const NB={sb:null,user:null,pseudo:null,S:null,loadedAt:0,online:false,selSlot:0,msg:""};
window.NB=NB;

/* ---------- icônes d’objets à collectionner (vectoriel, teinte par jeu) ---------- */
function itemSVG(game,idx,off){
 const h=(game*37+idx*9)%360,c1=`hsl(${h},75%,62%)`,c2=`hsl(${(h+30)%360},80%,38%)`,id="g"+game+"_"+idx;
 const shapes=[`<circle cx="16" cy="16" r="8"/>`,`<path d="M16 6l3 7 8 .8-6 5.2 1.8 7.8L16 22.6 9.2 26.8 11 19 5 13.8 13 13z"/>`,`<path d="M16 5l9 11-9 11-9-11z"/>`,`<path d="M16 6l10 18H6z"/>`,`<circle cx="16" cy="16" r="9" fill="none" stroke-width="4" stroke="url(#${id})"/>`,`<rect x="8" y="8" width="16" height="16" rx="4"/>`];
 return `<svg class="nb-item${off?" off":""}" viewBox="0 0 32 32"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><circle cx="16" cy="16" r="14.5" fill="#1d0f3d" stroke="#f0b73c" stroke-width="1.5"/><g fill="url(#${id})" stroke="#fff" stroke-width="1" stroke-linejoin="round">${shapes[idx%6]}</g></svg>`;
}
function TIER(id){return(id<80||(id>=120&&id<160)||(id>=250&&id<280))?0:((id>=80&&id<120)||(id>=180&&id<230)||(id>=280&&id<300))?1:((id>=160&&id<180)||(id>=230&&id<250)||(id>=300&&id<320))?2:3}
const TN=["Commun","Rare","Épique","Légendaire"],TCOL=["#b9a6d6","#5ad1ff","#c27bff","#ffd24a"];
const dustOf=id=>[5,8,15,40][TIER(id)],priceOf=id=>[60,120,250,600][TIER(id)];
function pickSticker(){const r=Math.random(),t=r<.62?0:r<.87?1:r<.97?2:3;for(;;){const id=Math.floor(Math.random()*330);if(TIER(id)===t)return id}}
const stickerEl=(id,extra)=>{const c=id%20,r=Math.floor(id/20);return `<i class="nb-st nb-t${TIER(id)}" style="background-position:${c/19*100}% ${r/16*100}%;${extra||""}"></i>`};

/* ---------- état LOCAL (même règles que le serveur) ---------- */
const LK="nebV11Local";
function newLocal(){return{player:{star_dust:0,vitrine_public:true,console_skin:0,sticker_slots:[null,null,null,null,null,null],cart_stock:CART_MAX,cart_last:Date.now(),sticker_stock:STICK_MAX,sticker_last:Date.now(),last_score_at:0},carts:[],items:[]}}
function lget(){try{const s=JSON.parse(localStorage.getItem(LK)||"null");if(s&&s.player)return s}catch(e){}return newLocal()}
function lsave(s){try{localStorage.setItem(LK,JSON.stringify(s))}catch(e){}}
function ltick(s){const p=s.player,now=Date.now();
 if(p.cart_stock<CART_MAX){const n=Math.floor((now-p.cart_last)/CART_MS);if(n>0){p.cart_stock=CART_MAX;p.cart_last=now}}else p.cart_last=now;
 if(p.sticker_stock>STICK_MAX)p.sticker_stock=STICK_MAX;if(p.sticker_stock<STICK_MAX){const n=Math.floor((now-p.sticker_last)/STICK_MS);if(n>0){p.sticker_stock=STICK_MAX;p.sticker_last=now}}else p.sticker_last=now;
 s.next_cart_in=p.cart_stock>=CART_MAX?null:Math.max(0,Math.floor((CART_MS-(now-p.cart_last))/1000));
 s.next_sticker_in=p.sticker_stock>=STICK_MAX?null:Math.max(0,Math.floor((STICK_MS-(now-p.sticker_last))/1000));return s}
const hasItem=(s,k,id)=>s.items.some(i=>i.kind===k&&i.id===id);
function addItem(s,k,id){const it=s.items.find(i=>i.kind===k&&i.id===id);if(it){it.qty=(it.qty||1)+1;return false}s.items.push({kind:k,id,qty:1});return true}
const L={
 load(){return ltick(lget())},
 claim(kind){const s=ltick(lget()),p=s.player;let got=[],dust=0;
  if(kind==="cart"){if(p.cart_stock<1)throw new Error("Plus de boîte cartouche.");if(p.cart_stock>=CART_MAX)p.cart_last=Date.now();p.cart_stock--;
   const has=s.carts.some(c=>c.game_id===25);let fd=has;try{const u=JSON.parse(localStorage.getItem("cc_ultime"))||{};fd=has||!!(u.t0||u.won||localStorage.getItem("cc_found"))}catch(e){}if(!fd){try{localStorage.setItem("cc_found","1")}catch(e){}lsave(s);return{got:[{kind:"cart",id:25,new:true,up:null,trial:true}],dust:0}}
   let g;do{g=1+Math.floor(Math.random()*NEB20.length)}while(g===17||g===25&&!has);try{const w=(JSON.parse(localStorage.getItem("nbEnvie"))||[]).filter(i=>(i>26)&&!s.carts.some(c=>c.game_id===i));if(w.length&&Math.random()<.25)g=w[Math.floor(Math.random()*w.length)]}catch(e){}const ec=s.carts.find(c=>c.game_id===g),isnew=!ec;if(isnew)s.carts.push({game_id:g,gold:false,qty:1});else ec.qty=(ec.qty||1)+1;const x=NB.sb?1:Math.random()/* sans compte, pas d’Or : il ne pourrait pas suivre */,cc=s.carts.find(c=>c.game_id===g);let up=null;if(x<.005){if(!cc.plat){cc.gold=true;cc.plat=true;up="plat"}}else if(x<.035&&!cc.gold){cc.gold=true;up="gold"}if(up)addItem(s,"skin",g);got=[{kind:"cart",id:g,new:isnew,up}]}
  else{if(p.sticker_stock<1)throw new Error("Plus de boîte stickers.");if(p.sticker_stock>=STICK_MAX)p.sticker_last=Date.now();p.sticker_stock--;
   for(let i=0;i<5;i++){const id=pickSticker(),isnew=addItem(s,"sticker",id);got.push({kind:"sticker",id,new:isnew})}}
  p.star_dust+=dust;lsave(s);return{got,dust}},
 buy(kind,id){const s=ltick(lget()),p=s.player,cost=kind==="sticker"?priceOf(id):kind==="skin"?(SKM[id]||{p:1e9}).p:120;if(p.star_dust<cost)throw new Error("Pas assez de poussière d’étoiles.");
  if(kind==="skin"){if(!SKM[id])throw new Error("Skin inconnu.");if(!addItem(s,"skin",id))throw new Error("Déjà possédé.")}else if(kind==="sticker"){if(!addItem(s,"sticker",id))throw new Error("Déjà possédé.")}else{if(s.carts.some(c=>c.game_id===id))throw new Error("Déjà possédé.");s.carts.push({game_id:id,gold:false})}
  p.star_dust-=cost;lsave(s);return{ok:true,cost}},
 equip(slots,skin,back){const s=ltick(lget());if(slots.length>40||(back||[]).length>40)throw new Error("Maximum 40 stickers par face.");for(const n of layout(slots).concat(layoutB(back))){if(!hasItem(s,"sticker",n.id))throw new Error("Sticker non possédé.")}
  if(skin&&!hasItem(s,"skin",skin))throw new Error("Skin non débloqué.");s.player.sticker_slots=slots;if(back)s.player.sticker_back=back;s.player.console_skin=skin||0;lsave(s)},
 score(game,pts,mode){const s=ltick(lget()),p=s.player;if(!s.carts.some(c=>c.game_id===game))throw new Error("Cartouche non possédée.");if(mode==="legend"){if(!s.carts.some(c=>c.game_id===game&&c.gold))throw new Error("Cartouche Or requise.");p.last_score_at=Date.now();lsave(s);return{ok:true,collectible:null,gold_unlocked:false}}
  if(Date.now()-p.last_score_at<15000)throw new Error("Trop rapide.");p.last_score_at=Date.now();let col=null,gold=false;
  if(pts>=COLLECT_AT&&mode!=="legend"){for(let i=0;i<6;i++){if(addItem(s,"collectible",(game-1)*6+i)){col=i;break}}
   const n=s.items.filter(i=>i.kind==="collectible"&&i.id>=(game-1)*6&&i.id<=(game-1)*6+5).length;
   if(n===6){const c=s.carts.find(c=>c.game_id===game);if(c&&!c.gold){c.gold=true;gold=true;addItem(s,"skin",game)}}}
  lsave(s);return{ok:true,collectible:col,gold_unlocked:gold}},
 recycle(id,all){const s=ltick(lget()),it=s.items.find(i=>i.kind==="sticker"&&i.id===id);if(!it||(it.qty||1)<2)throw new Error("Pas de double à recycler.");const n=all?it.qty-1:1;it.qty-=n;s.player.star_dust+=n*dustOf(id);lsave(s);return{dust:n*dustOf(id)}},
 recycleCart(id){const s=ltick(lget()),c=s.carts.find(c=>c.game_id===id);if(!c||(c.qty||1)<2)throw new Error("Pas de double à recycler.");c.qty--;s.player.star_dust+=30;lsave(s);return{dust:30}},
 fuseCarts(ids){const s=ltick(lget());if(!ids||ids.length!==4)throw new Error("Il faut 4 doubles.");const t=RAR[ids[0]-1];if(ids.some(i=>RAR[i-1]!==t))throw new Error("Même rareté requise.");if(t>=5)throw new Error("Rareté maximale.");const need={};ids.forEach(i=>need[i]=(need[i]||0)+1);for(const k in need){const c=s.carts.find(c=>c.game_id==k);if(!c||(c.qty||1)<need[k]+1)throw new Error("Doubles insuffisants.")}for(const k in need)s.carts.find(c=>c.game_id==k).qty-=need[k];const cand=RAR.map((r,i)=>r===t+1&&i!==16&&i!==24?i+1:0).filter(Boolean),g=cand[Math.floor(Math.random()*cand.length)],ec=s.carts.find(c=>c.game_id===g);if(ec)ec.qty=(ec.qty||1)+1;else s.carts.push({game_id:g,gold:false,qty:1});lsave(s);return{id:g,new:!ec}},
 forgeCart(g,t){const s=ltick(lget()),c=s.carts.find(c=>c.game_id===g);if(!c)throw new Error("Cartouche non possédée.");const d=s.player.star_dust;if(t==="gold"){if(c.gold)throw new Error("Déjà en Or.");if((c.qty||1)<2)throw new Error("Il te faut un double.");if(d<600)throw new Error("Pas assez de poussière (600 ✦).");s.player.star_dust-=600;c.qty--;c.gold=true;addItem(s,"skin",g)}else{if(!c.gold)throw new Error("Il faut d’abord l’Or.");if(c.plat)throw new Error("Déjà Platine Diamant.");if(d<2500)throw new Error("Pas assez de poussière (2500 ✦).");s.player.star_dust-=2500;c.plat=true}lsave(s);return{ok:true}},
 missions(){throw new Error("Connexion requise.")},missionClaim(){throw new Error("Connexion requise.")},lucky(){throw new Error("Connexion requise.")},
 dailyClaim(){const s=ltick(lget()),p=s.player,td=todayFR(),y=new Date(Date.now()-864e5).toLocaleDateString("sv-SE",{timeZone:"Europe/Paris"});if(p.daily_last===td)throw new Error("Bonus déjà pris aujourd’hui.");const st=p.daily_last===y?Math.min((p.daily_streak||0)+1,7):1,g=60+(st-1)*20;p.star_dust+=g;p.daily_last=td;p.daily_streak=st;lsave(s);return{dust:g,streak:st}},
 recycleAll(){const s=ltick(lget());let t=0;s.items.forEach(i=>{if(i.kind==="sticker"&&(i.qty||1)>1){t+=(i.qty-1)*dustOf(i.id);i.qty=1}});s.player.star_dust+=t;lsave(s);return{dust:t}},
 setPublic(v){const s=lget();s.player.vitrine_public=v;lsave(s)}
};
/* ---------- état EN LIGNE (RPC Supabase) ---------- */
const O={
 async rpc(fn,a){const{data,error}=await NB.sb.rpc(fn,a||{});if(error)throw new Error(error.message.replace(/^.*?exception: /,""));return data},
 async load(){const d=await O.rpc("nebula_state");d.loadedAt=Date.now();return d},
 claim:k=>O.rpc("nebula_claim_box",{kind:k}),buy:(k,i)=>O.rpc("nebula_buy",{kind:k,item_id:i}),
 equip:(s,k,b)=>O.rpc("nebula_equip",b?{slots:s,skin:k||0,back:b}:{slots:s,skin:k||0}),score:(g,p,m)=>O.rpc("nebula_submit_score",{game:g,mode:m||"normal",score:p}),
 recycle:(id,all)=>O.rpc("nebula_recycle",{item_id:id,all_copies:!!all}),recycleAll:()=>O.rpc("nebula_recycle_all"),recycleCart:id=>O.rpc("nebula_recycle_cart",{g:id}),dailyClaim:()=>O.rpc("nebula_daily_claim"),missions:()=>O.rpc("nebula_missions_get"),missionClaim:id=>O.rpc("nebula_mission_claim",{p_id:id}),lucky:()=>O.rpc("nebula_lucky_play"),forgeCart:(g,t)=>O.rpc("nebula_forge_cart",{p_game:g,p_tier:t}),fuseCarts:ids=>O.rpc("nebula_fuse_carts",{p_ids:ids}),
 setPublic:v=>O.rpc("nebula_set_public",{v})
};
const B=()=>NB.online?O:L;
[O,L].forEach(q=>{const e=q.equip;q.equip=(s,k,b)=>{if(k===201)k=(NB.S&&NB.S.player._skin)||0;else if(window.nbImg)nbImg.off();return e(s,k,b)}});
try{var _r=new URLSearchParams(location.search).get("ref");if(_r)localStorage.setItem("nbRef",_r.slice(0,40))}catch(e){}
NB.refresh=async function(){
 try{NB.S=await B().load()}catch(e){NB.S=L.load();NB.msg=e.message}
 if(window.nbImg&&nbImg.on()){NB.S.player._skin=NB.S.player.console_skin;NB.S.player.console_skin=201}
 NB.loadedAt=Date.now();if(NB.online&&!(NB.S.carts||[]).some(c=>c.game_id===25)){try{window.__ult=await O.rpc("nebula_ultime_play",{p_action:"state",p_loot:0})}catch(e){}}else window.__ult=null;
 const inv={};(NB.S.carts||[]).forEach(c=>inv[c.game_id]=c.qty||1);(NB.S.defis||[]).forEach(d=>{if(!inv[d.id])inv[d.id]=1});state.inventory=inv;state.packs=99;persist();
 NB.renderAll();setTimeout(donjonRel,1500);setTimeout(cielRel,2600);setTimeout(troneRel,3700);
};
/* Quatre Ciels : chaque arrivée au grand arbre rapporte un cristal, compté au retour sur PoP */
let _ci=0;async function cielRel(){if(_ci||!NB.online)return;let n=0;try{n=Math.min(6,+localStorage.getItem("pnCielRel")||0)}catch(e){}if(n<1||!((NB.S||{}).carts||[]).some(c=>c.game_id===28)&&!nbDefi(28))return;_ci=1;
 try{const r=await O.score(28,500+n,"normal");defiSuite(28,r);localStorage.setItem("pnCielRel",n-1);if(r&&r.collectible!==null&&r.collectible!==undefined)toast(r.gold_unlocked?"6 cristaux : ta cartouche Quatre Ciels passe en OR !":"Cristal du ciel trouvé !");if(n>1)setTimeout(cielRel,17e3);await NB.refresh()}catch(e){setTimeout(cielRel,2e4)}finally{_ci=0}}
/* Le Dernier Trône : chaque roi battu (et le trône réuni) rapporte une couronne */
let _tr=0;async function troneRel(){if(_tr||!NB.online)return;let n=0;try{n=Math.min(6,+localStorage.getItem("pnTroneRel")||0)}catch(e){}if(n<1||!((NB.S||{}).carts||[]).some(c=>c.game_id===29)&&!nbDefi(29))return;_tr=1;
 try{const r=await O.score(29,500+n,"normal");defiSuite(29,r);localStorage.setItem("pnTroneRel",n-1);if(r&&r.collectible!==null&&r.collectible!==undefined)toast(r.gold_unlocked?"6 couronnes : ta cartouche Le Dernier Trône passe en OR !":"Couronne de roi trouvée !");if(n>1)setTimeout(troneRel,17e3);await NB.refresh()}catch(e){setTimeout(troneRel,2e4)}finally{_tr=0}}
/* Donjon Oublié : chaque gardien battu rapporte une relique, comptée au retour sur PoP */
let _dj=0;async function donjonRel(){if(_dj||!NB.online)return;let n=0;try{n=+localStorage.getItem("pnDonjonRel")||0}catch(e){}if(n<1||!((NB.S||{}).carts||[]).some(c=>c.game_id===27)&&!nbDefi(27))return;_dj=1;
 try{const r=await O.score(27,500+n,"normal");defiSuite(27,r);localStorage.setItem("pnDonjonRel",n-1);if(r&&r.collectible!==null&&r.collectible!==undefined)toast(r.gold_unlocked?"6 reliques : ta cartouche Donjon Oublié passe en OR !":"Relique du donjon trouvée !");if(n>1)setTimeout(donjonRel,17e3);await NB.refresh()}catch(e){setTimeout(donjonRel,2e4)}finally{_dj=0}}
const S=()=>NB.S||L.load();
const owned=(k,id)=>(S().items||[]).some(i=>i.kind===k&&i.id===id);
NB._prev=false;if(/[?&]tous/.test(location.search)){const _t=setInterval(async()=>{if(!NB.online||!NB.sb)return;clearInterval(_t);try{const r=await NB.sb.rpc("nebula_is_admin");if(r.data===true){NB._prev=true;toast("Mode test admin : toutes les cartouches sont débloquées (affichage seulement).");try{renderDock()}catch(e){}try{renderAlbum()}catch(e){}}}catch(e){}},500)}
const cartOwned=id=>NB._prev?{game_id:id,preview:1}:(S().carts||[]).find(c=>c.game_id===id);
const colCount=g=>(S().items||[]).filter(i=>i.kind==="collectible"&&i.id>=(g-1)*6&&i.id<=(g-1)*6+5).length;
const stickCount=()=>(S().items||[]).filter(i=>i.kind==="sticker").length;
const goldCount=()=>(S().carts||[]).filter(c=>c.gold).length;

/* ---------- console (customisation / vitrine / scène) ---------- */
const SKINS=[
{id:101,n:"Bonbon Rose",p:150,a:"pulse",h:55,g:"#ff4fd8",d:"3s"},
{id:102,n:"Menthe Glacée",p:150,a:"pulse",h:-70,g:"#5ff3ff",d:"3.4s"},
{id:103,n:"Lave en Fusion",p:200,a:"flicker",h:150,g:"#ff5a1f",d:"2.2s"},
{id:104,n:"Slime Toxique",p:250,a:"pulse",h:-130,g:"#7dff3a",d:"2.6s"},
{id:109,n:"Cyber Néon",p:300,a:"pulse",h:-85,g:"#00f0ff",d:"1.8s"},
{id:116,n:"Vaporwave",p:350,a:"pulse",h:30,g:"#ff71ce",d:"4s"},
{id:105,n:"Arc-en-ciel Fou",p:400,a:"rainbow",h:0,g:"#ffffff",d:"4s"},
{id:115,n:"Écran Cassé",p:450,a:"glitch",h:-20,g:"#ff2b2b",d:"1.4s"},
{id:106,n:"Strobo Disco",p:500,a:"strobe",h:40,g:"#ffe14d",d:".9s"},
{id:107,n:"Glitch Matrix",p:600,a:"glitch",h:-130,g:"#00ff6a",d:"1.1s"},
{id:108,n:"Fantôme",p:600,a:"ghost",h:0,g:"#d7c1ff",d:"3.2s"},
{id:112,n:"Radioactif",p:700,a:"flicker",h:-120,g:"#b6ff00",d:"1.6s"},
{id:110,n:"Trou Noir",p:800,a:"invert",h:180,g:"#ffffff",d:"3.6s"},
{id:111,n:"Or Liquide",p:1000,a:"shimmer",h:0,g:"#ffcf40",d:"2.4s"},
{id:113,n:"Hologramme",p:1200,a:"rainbow",h:0,g:"#9ff",d:"7s"},
{id:114,n:"Licorne Cosmique",p:1500,a:"rainbow",h:0,g:"#ff9bf5",d:"1.6s"},
{id:117,n:"Zèbre Disco",p:350,o:"zebra",f:"grayscale(1) contrast(1.3)"},
{id:118,n:"Léopard",p:400,o:"leopard",f:"sepia(.8) saturate(2) hue-rotate(-10deg) brightness(1.2)"},
{id:119,n:"Camouflage",p:400,o:"camo",f:"grayscale(.6) brightness(.9)"},
{id:120,n:"Échiquier Fou",p:450,o:"check",f:"grayscale(1)"},
{id:121,n:"Flammes",p:500,o:"flame",f:"hue-rotate(150deg) saturate(2) brightness(.8)"},
{id:122,n:"Galaxie",p:600,o:"galaxy",f:"hue-rotate(-20deg) brightness(.7) saturate(1.5)"},
{id:123,n:"Matrix",p:650,o:"matrix",f:"hue-rotate(-130deg) saturate(2) brightness(.7)"},
{id:124,n:"Océan",p:500,o:"ocean",f:"hue-rotate(-70deg) saturate(1.8)"},
{id:125,n:"Pastèque",p:450,o:"melon",f:"hue-rotate(-130deg) saturate(1.3) brightness(1.5)"},
{id:126,n:"Nyan Arc-en-ciel",p:800,o:"nyan",f:"brightness(.8)"},
{id:127,n:"Vache",p:400,o:"cow",f:"grayscale(1) brightness(1.7)"},
{id:128,n:"Boule Disco",p:900,o:"discoball",f:"brightness(.9)"},
{id:129,n:"Bonbon Rayé",p:350,o:"candy",f:"hue-rotate(60deg) saturate(1.5) brightness(1.3)"},
{id:130,n:"Paillettes",p:700,o:"glitter",f:"hue-rotate(50deg) saturate(1.6) brightness(1.15)"},
{id:131,n:"Pluie de Pizzas",p:1000,o:"epizza",f:"sepia(.6) saturate(2) hue-rotate(-30deg)"},
{id:132,n:"Chatons",p:900,o:"ecat",f:"hue-rotate(30deg) saturate(1.3)"},
{id:133,n:"Ananas",p:800,o:"epine",f:"hue-rotate(130deg) saturate(1.6)"},
{id:134,n:"Fantômes",p:1100,o:"eghost",f:"grayscale(.5) brightness(.7)"},
{id:135,n:"Crânes Pirate",p:1100,o:"eskull",f:"grayscale(1) brightness(.6)"},
{id:136,n:"Caca d’Or",p:1300,o:"epoop",f:"sepia(1) saturate(2) hue-rotate(-20deg) brightness(.8)"},
{id:137,n:"Bois Brut",p:300,o:"wood",f:"sepia(1) saturate(1.5) brightness(.75)"},
{id:138,n:"Marbre Royal",p:750,o:"marble",f:"grayscale(1) brightness(1.5)"}];
const SKM={};SKINS.forEach(k=>SKM[k.id]=k);
/* 200 : réservé aux 100 Fondateurs ; 201 : l’image du joueur, gardée sur son appareil et jamais envoyée */
SKM[200]={id:200,n:"Console d’or",p:1e9,o:"or",f:"none",h:0,g:"#ffcf40"};SKM[201]={id:201,n:"Mon image",p:1e9,o:"photo",f:"none"};
const skO=k=>SKM[k]?" sko"+(SKM[k].o?" sko-"+SKM[k].o:"")+(SKM[k].a?" ska-"+SKM[k].a:""):"";
const skV=k=>{const x=SKM[k];return x?` style="--h:${x.h||0}deg;--g:${x.g||"#fff"};--f:${skinFilter(k)};--ad:${x.d||"3s"}"`:""};
const skImg=k=>SKM[k]?"":skinCss(k);
const skinName=k=>SKM[k]?SKM[k].n:(NEB20[k-1]?NEB20[k-1][0]:"Skin");
const skinFilter=s=>{const k=SKM[s];if(k&&k.f)return k.f;if(k)return k.a==="invert"?`invert(1) hue-rotate(180deg) saturate(1.6) drop-shadow(0 0 14px #8ff)`:k.a==="shimmer"?`sepia(1) saturate(4) hue-rotate(-8deg) brightness(1.15) drop-shadow(0 0 14px ${k.g})`:`hue-rotate(${k.h}deg) saturate(2) brightness(1.1) drop-shadow(0 0 14px ${k.g})`;return s?`hue-rotate(${(s*47)%360}deg) saturate(1.15)`:"none"};
const skinCss=s=>{const k=SKM[s];if(k)return `filter:${skinFilter(s)}`;return s?`filter:hue-rotate(${(s*47)%360}deg) saturate(1.15)`:""};
const nrm=v=>v===null||v===undefined?null:(typeof v==="object"?{id:v.id,s:Math.max(.5,Math.min(3,+v.s||1))}:{id:v,s:1});
const BASEW=12;
const ZN=[{t:"r",x0:24.5,x1:76,y0:12,y1:85},{t:"e",cx:13.3,cy:50,rx:9.9,ry:22.5},{t:"e",cx:87.4,cy:48,rx:11.4,ry:26},{t:"r",x0:79,x1:94,y0:76.5,y1:82}];
function fit(n){for(const z of ZN){
  if(z.t==="r"){if(n.x>z.x0&&n.x<z.x1&&n.y>z.y0&&n.y<z.y1){const c=[[z.x0-1,n.y],[z.x1+1,n.y],[n.x,z.y0-1],[n.x,z.y1+1]].filter(q=>q[0]>=0&&q[0]<=100&&q[1]>=0&&q[1]<=100).sort((p,q)=>Math.hypot(p[0]-n.x,p[1]-n.y)-Math.hypot(q[0]-n.x,q[1]-n.y));if(c.length){n.x=Math.round(c[0][0]*10)/10;n.y=Math.round(c[0][1]*10)/10}}}
  else{const dx=(n.x-z.cx)/z.rx,dy=(n.y-z.cy)/z.ry,d=Math.hypot(dx,dy);if(d<1){const k=d<.001?[1,0]:[dx/d,dy/d];n.x=Math.round(clampN(z.cx+k[0]*(z.rx+1),0,100)*10)/10;n.y=Math.round(clampN(z.cy+k[1]*(z.ry+1),0,100)*10)/10}}}
 return n}
const BODY={x0:.0074,x1:.9926,y0:.0524,y1:.972,rx:.0896,ry:.191};
function bodyPath(){const b=BODY;return `M${b.x0+b.rx} ${b.y0}H${b.x1-b.rx}A${b.rx} ${b.ry} 0 0 1 ${b.x1} ${b.y0+b.ry}V${b.y1-b.ry}A${b.rx} ${b.ry} 0 0 1 ${b.x1-b.rx} ${b.y1}H${b.x0+b.rx}A${b.rx} ${b.ry} 0 0 1 ${b.x0} ${b.y1-b.ry}V${b.y0+b.ry}A${b.rx} ${b.ry} 0 0 1 ${b.x0+b.rx} ${b.y0}Z`}
(function(){const d=bodyPath()+ZN.map(z=>z.t==="r"?`M${z.x0/100} ${z.y0/100}H${z.x1/100}V${z.y1/100}H${z.x0/100}Z`:`M${(z.cx-z.rx)/100} ${z.cy/100}a${z.rx/100} ${z.ry/100} 0 1 0 ${2*z.rx/100} 0a${z.rx/100} ${z.ry/100} 0 1 0 ${-2*z.rx/100} 0Z`).join("");
 const sv=document.createElementNS("http://www.w3.org/2000/svg","svg");sv.setAttribute("width","0");sv.setAttribute("height","0");sv.style.cssText="position:absolute;width:0;height:0";sv.innerHTML=`<defs><clipPath id="nbClip" clipPathUnits="objectBoundingBox"><path clip-rule="evenodd" d="${d}"/></clipPath></defs>`;document.body.appendChild(sv)})();
(function(){const sv=document.createElementNS("http://www.w3.org/2000/svg","svg");sv.setAttribute("width","0");sv.setAttribute("height","0");sv.style.cssText="position:absolute;width:0;height:0";sv.innerHTML=`<defs><clipPath id="nbClipB" clipPathUnits="objectBoundingBox"><path d="${bodyPath()}"/></clipPath></defs>`;document.body.appendChild(sv)})();
function layout(sl){return(Array.isArray(sl)?sl:[]).map((v,i)=>{if(v===null||v===undefined)return null;const o=typeof v==="object"?v:{id:v},d=SLOTS[i]||[50,50,0];return{id:+o.id,s:Math.max(.5,Math.min(3,+o.s||1)),x:o.x!=null?+o.x:d[0],y:o.y!=null?+o.y:d[1],r:o.r!=null?+o.r:d[2]}}).filter(Boolean)}
function layoutB(sl){return(Array.isArray(sl)?sl:[]).map(v=>v&&typeof v==="object"?{id:+v.id,s:Math.max(.5,Math.min(3,+v.s||1)),x:clampN(+v.x||50,0,100),y:clampN(+v.y||50,0,100),r:+v.r||0}:null).filter(Boolean)}
function slotsHTML(slots,back){return(back?layoutB(slots):layout(slots)).map((n,i)=>`<div class="nb-slot" data-i="${i}" style="left:${n.x}%;top:${n.y}%;--r:${n.r}deg;width:${(BASEW*n.s).toFixed(2)}%">${NBST.svg(n.id)}</div>`).join("")}
function conHTML(skin,slots){return `<div class="nb-con${skO(skin)}"${skV(skin)}><img src="assets/console-open.svg" alt="" style="${skImg(skin)}" draggable="false"><div class="nb-slots">${slotsHTML(slots)}</div></div>`}

let bkN=0;
function backHTML(skin,back){const h=backH0(skin,back).replace(/bkd/g,"bkd"+(++bkN));return skin===201?h.replace("nb-backc","nb-backc sko sko-photo sko-dos"):skin===200?h.replace('x2="0" y2="1"','x2="1" y2="1"').replace('<stop offset="0" stop-color="#4a2590"/><stop offset="1" stop-color="#220f52"/>','<stop offset="0" stop-color="#ffe98a"/><stop offset=".25" stop-color="#ffc21f"/><stop offset=".42" stop-color="#fff8cf"/><stop offset=".6" stop-color="#ffd23c"/><stop offset=".8" stop-color="#f5a60f"/><stop offset="1" stop-color="#ffe071"/>').replace(/#f0b73c/g,"#a85f00").replace(/#3a1c78/g,"#ffcb2e").replace("#1a0b3d","#8a4a00").replace(/#7a4fc0/g,"#a85f00").replace("#9a6ae0","#fffbe0").replace('opacity=".35"','opacity=".95"'):h}
function backH0(skin,back){return `<div class="nb-con nb-backc"><svg class="nb-bk" viewBox="0 0 1752 820" style="${skinCss(skin)}" aria-hidden="true"><defs><linearGradient id="bkd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2590"/><stop offset="1" stop-color="#220f52"/></linearGradient></defs><rect x="150" y="14" width="360" height="80" rx="32" fill="#3a1c78" stroke="#f0b73c" stroke-width="10"/><rect x="1242" y="14" width="360" height="80" rx="32" fill="#3a1c78" stroke="#f0b73c" stroke-width="10"/><rect x="700" y="22" width="352" height="46" rx="18" fill="#3a1c78" stroke="#f0b73c" stroke-width="8"/><rect x="20" y="50" width="1712" height="740" rx="150" fill="url(#bkd)" stroke="#f0b73c" stroke-width="14"/><rect x="48" y="78" width="1656" height="684" rx="126" fill="none" stroke="#9a6ae0" stroke-width="3" opacity=".5"/><rect x="330" y="170" width="1090" height="480" rx="70" fill="#1a0b3d" stroke="#7a4fc0" stroke-width="6" opacity=".85"/><circle cx="400" cy="235" r="14" fill="#f0b73c"/><circle cx="1350" cy="235" r="14" fill="#f0b73c"/><circle cx="400" cy="585" r="14" fill="#f0b73c"/><circle cx="1350" cy="585" r="14" fill="#f0b73c"/><g stroke="#7a4fc0" stroke-width="12" stroke-linecap="round" opacity=".8"><line x1="1500" y1="560" x2="1620" y2="560"/><line x1="1500" y1="600" x2="1620" y2="600"/><line x1="1500" y1="640" x2="1620" y2="640"/></g><text x="876" y="440" text-anchor="middle" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-style="italic" font-size="120" fill="#ffd978" opacity=".35">PoP NEBULA</text></svg><div class="nb-slots">${slotsHTML(back,true)}</div></div>`}

function skFx(skin,c){let f="";try{f=skinFilter(skin)||""}catch(e){}if(!f||f==="none")return c;let v=c.map(x=>x/255);const cl=x=>Math.max(0,Math.min(1,x));const M=m=>{v=[cl(m[0]*v[0]+m[1]*v[1]+m[2]*v[2]),cl(m[3]*v[0]+m[4]*v[1]+m[5]*v[2]),cl(m[6]*v[0]+m[7]*v[1]+m[8]*v[2])]};
 f.replace(/([a-z-]+)\(([^)]*)\)/g,(_,n,a)=>{const x=parseFloat(a)||0,u=/deg/.test(a);if(n==="hue-rotate"){const r=x*Math.PI/180,co=Math.cos(r),si=Math.sin(r);M([.213+co*.787-si*.213,.715-co*.715-si*.715,.072-co*.072+si*.928,.213-co*.213+si*.143,.715+co*.285+si*.140,.072-co*.072-si*.283,.213-co*.213-si*.787,.715-co*.715+si*.715,.072+co*.928+si*.072])}
  else if(n==="saturate"){M([.213+.787*x,.715-.715*x,.072-.072*x,.213-.213*x,.715+.285*x,.072-.072*x,.213-.213*x,.715-.715*x,.072+.928*x])}
  else if(n==="brightness"){v=v.map(t=>cl(t*x))}
  else if(n==="contrast"){v=v.map(t=>cl((t-.5)*x+.5))}
  else if(n==="invert"){v=v.map(t=>t*(1-x)+(1-t)*x)}
  else if(n==="grayscale"){const g=Math.min(1,x),k=1-g;M([.2126+.7874*k,.7152-.7152*k,.0722-.0722*k,.2126-.2126*k,.7152+.2848*k,.0722-.0722*k,.2126-.2126*k,.7152-.7152*k,.0722+.9278*k])}
  else if(n==="sepia"){const g=Math.min(1,x),k=1-g;M([.393+.607*k,.769-.769*k,.189-.189*k,.349-.349*k,.686+.314*k,.168-.168*k,.272-.272*k,.534-.534*k,.131+.869*k])}
  return _});
 return v.map(t=>Math.round(t*255))}
const skRgb=(skin,c)=>{if(skin===200){const k=Math.min(1,(c[0]+60)/170);c=[255*k,190*k,40*k].map(Math.round);return `rgb(${c[0]},${c[1]},${c[2]})`}const r=skFx(skin,c);return `rgb(${r[0]},${r[1]},${r[2]})`};
/* ---- console 3D : épaisseur lisse, tourne seule, se tourne au doigt ---- */
const C3=new Map();let c3n=0;
function con3(skin,slots,back,cls){const k=++c3n;C3.set(k,{skin:skin||0,slots:slots||[],back:back||[]});if(C3.size>80)C3.delete(C3.keys().next().value);return `<div class="nb3m ${cls||""}" data-k="${k}"></div>`}
const A3=new Set();let a3raf=0,a3t=0,a3io=null;
function a3loop(t){const dt=Math.min(.05,(t-a3t)/1000);a3t=t;for(const o of A3){if(!o.host.isConnected){A3.delete(o);continue}if(o.vis)o.step(dt)}a3raf=A3.size?requestAnimationFrame(a3loop):0}
function mount3(host,d,o){o=o||{};const mini=!!o.mini,W=host.clientWidth||300,D=Math.max(12,Math.round(W*(mini?.06:.06))),N=mini?26:42,h=SKM[d.skin]?(262+SKM[d.skin].h+360)%360:262+((d.skin||0)*47)%360;
 let side="";{const Hn=820/1752,x0=.0114,x1=.9884,y0=.061*Hn,y1=y0+.902*Hn,rx=.086,ry=.0844,pts=[];const arc=(cx,cy,a0)=>{for(let q=0;q<=8;q++){const a=(a0+90*q/8)*Math.PI/180;pts.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}};
  arc(x1-rx,y0+ry,-90);arc(x1-rx,y1-ry,0);arc(x0+rx,y1-ry,90);arc(x0+rx,y0+ry,180);
  for(let q=0;q<pts.length;q++){const a=pts[q],b=pts[(q+1)%pts.length],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);if(len<1e-5)continue;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,th=Math.atan2(dy,dx)*180/Math.PI,nyv=-dx/len,top=Math.max(0,-(dx/len)),f=.62+.5*Math.max(0,Math.min(1,.5+(-dy*0+ -(dx))/len*.5));const shade=.6+.55*Math.max(0,Math.min(1,.55-(-dx)/len*.45));const col=skRgb(d.skin,[Math.min(255,Math.round(91*shade)),Math.min(255,Math.round(42*shade)),Math.min(255,Math.round(154*shade))]);
   side+=`<i class="nb3-w" style="left:${((mx-len/2)*100).toFixed(3)}%;width:${(len*100).toFixed(3)}%;top:calc(${(my/Hn*100).toFixed(3)}% - ${(D/2).toFixed(2)}px);height:${D}px;background:${col};transform:rotateZ(${th.toFixed(2)}deg) rotateX(90deg)"></i>`}
  const rim=skRgb(d.skin,[240,183,60]);[-D/2,D/2].forEach(z=>{side+=`<i class="nb3-s" style="transform:translateZ(${z.toFixed(2)}px);background:transparent;box-shadow:inset 0 0 0 2px ${rim}"></i>`})}
 host.classList.add("on");host.innerHTML=`<div class="nb3-scene"><div class="nb3-obj">${side}<div class="nb3-back" style="transform:translateZ(${(-D/2-.4).toFixed(2)}px) rotateY(180deg)">${backHTML(d.skin,d.back)}</div><div class="nb3-front" style="transform:translateZ(${(D/2+.4).toFixed(2)}px)">${conHTML(d.skin,[])}</div></div></div>${(d.slots||[]).some(Boolean)?`<div class="nb3-scene nb3-dev"><div class="nb3-obj"><div class="nb3-front" style="transform:translateZ(${(D/2+.4).toFixed(2)}px)"><div class="nb-con"><div class="nb-slots">${slotsHTML(d.slots)}</div></div></div></div></div>`:""}`;
 /* les stickers de la face sont sur leur propre calque 3D, devant : l’épaisseur de la console ne les coupe plus */
 const ob=host.querySelector(".nb3-obj"),ob2=host.querySelector(".nb3-dev .nb3-obj");
 const st={host,vis:true,rx:-8,ry:o.ry0==null?-24:o.ry0,vx:0,vy:0,drag:null,idle:2,tw:null,
  set(){ob.style.transform=`rotateX(${st.rx.toFixed(1)}deg) rotateY(${st.ry.toFixed(1)}deg)`;if(ob2)ob2.style.transform=ob.style.transform},
  step(dt){if(st.tw){const k=Math.min(1,(performance.now()-st.tw.t0)/450),e=1-Math.pow(1-k,3);st.ry=st.tw.a+st.tw.d*e;st.rx=st.tw.b0+(st.tw.b-st.tw.b0)*e;if(k>=1)st.tw=null;st.set();return}
   if(st.drag)return;st.ry+=st.vy;st.rx=clampN(st.rx+st.vx,-70,70);st.vy*=.9;st.vx*=.9;st.idle+=dt;
   if(st.idle>1.2){if(Math.abs(st.vy)<.1)st.ry+=(o.spin||26)*dt;st.rx+=(-8-st.rx)*Math.min(1,dt*1.5)}st.set()},
  to(a,b){st.vx=st.vy=0;st.idle=0;const dd=((a-st.ry)%360+540)%360-180;st.tw={t0:performance.now(),a:st.ry,d:dd,b0:st.rx,b}}};
 st.set();host._s=st;
 host.onpointerdown=e=>{st.drag={x:e.clientX,y:e.clientY};st.vx=st.vy=0;st.idle=0;st.tw=null;try{host.setPointerCapture(e.pointerId)}catch(_){}};
 host.onpointermove=e=>{const g=st.drag;if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;g.x=e.clientX;g.y=e.clientY;st.ry+=dx*.55;if(!mini)st.rx=clampN(st.rx-dy*.4,-70,70);st.vy=clampN(dx*.3,-7,7);st.vx=mini?0:clampN(-dy*.25,-5,5);st.set()};
 const up=()=>{st.drag=null;st.idle=0};host.onpointerup=up;host.onpointercancel=up;
 A3.add(st);if(!a3raf){a3t=performance.now();a3raf=requestAnimationFrame(a3loop)}
 if("IntersectionObserver"in window){if(!a3io)a3io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target._s)e.target._s.vis=e.isIntersecting}),{rootMargin:"80px"});a3io.observe(host)}
 return st}
function hydrate3D(root){(root||document).querySelectorAll(".nb3m:not(.on)").forEach(h=>{const d=C3.get(+h.dataset.k);if(d)mount3(h,d,{mini:!h.classList.contains("big")})})}

/* ---------- page cartouche 3D ---------- */
const SHELLP="M12 2 H104 Q114 2 114 12 V128 Q114 138 104 138 H90 V112 H26 V138 H12 Q2 138 2 128 V12 Q2 2 12 2Z";
function cartBackSVG(gold){const c=gold?"url(#bg)":"url(#bp)",st=gold?"#6a430a":"#231a3a";return `<svg viewBox="0 0 120 146" style="width:100%;height:100%"><defs><linearGradient id="bp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a78b0"/><stop offset="1" stop-color="#352a58"/></linearGradient><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d56a"/><stop offset="1" stop-color="#8a5508"/></linearGradient></defs><path d="${SHELLP}" fill="${c}" stroke="${st}" stroke-width="2.5"/><rect x="14" y="20" width="88" height="82" rx="8" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="2"/><g stroke="#000" stroke-opacity=".25" stroke-width="2">${[30,42,54,66,78,90].map(y=>`<line x1="26" y1="${y}" x2="90" y2="${y}"/>`).join("")}</g><g stroke="#fff" stroke-opacity=".3" stroke-width="1">${[30,42,54,66,78,90].map(y=>`<line x1="26" y1="${y+1.5}" x2="90" y2="${y+1.5}"/>`).join("")}</g><text x="58" y="12.5" text-anchor="middle" font-family="Georgia,serif" font-weight="900" style="font-size:7px;letter-spacing:2px" fill="${gold?"#fff8d6":"#f4ecff"}" opacity=".85">NEBULA</text><path d="M26 138 V112 H90 V138" fill="#0a0613" stroke="#000" stroke-width="2"/><circle cx="11" cy="11" r="4.5" fill="${gold?"#ffe597":"#b8aed0"}" stroke="#1f1730"/><circle cx="105" cy="11" r="4.5" fill="${gold?"#ffe597":"#b8aed0"}" stroke="#1f1730"/><circle cx="14" cy="126" r="4.5" fill="${gold?"#ffe597":"#b8aed0"}" stroke="#1f1730"/><circle cx="102" cy="126" r="4.5" fill="${gold?"#ffe597":"#b8aed0"}" stroke="#1f1730"/></svg>`}
function mountCart(host,id,gold){const W=host.clientWidth||260,H=W*146/120,D=Math.round(W*.13),N=26,hue=262;
 let side="";for(let i=0;i<N;i++){const z=-D/2+D*i/(N-1),edge=(i<2||i>N-3),col=edge?"#120726":(gold?"#ffb11f":"#6a35d8");side+=`<svg class="nb3-s" viewBox="0 0 120 146" style="transform:translateZ(${z.toFixed(2)}px)"><path d="${SHELLP}" fill="${col}"/></svg>`}
 host.style.height=H+"px";host.classList.add("on");
 host.innerHTML=`<div class="nb3-scene"><div class="nb3-obj">${side}<div class="nb3-back" style="transform:translateZ(${(-D/2-.4).toFixed(2)}px) rotateY(180deg)">${cartBackSVG(gold)}</div><div class="nb3-front" style="transform:translateZ(${(D/2+.4).toFixed(2)}px)"><img src="${cartUrl(id,gold)}" alt="" style="width:100%;height:100%;display:block" draggable="false"></div></div></div>`;
 const ob=host.querySelector(".nb3-obj"),st={host,vis:true,rx:-10,ry:-32,vx:0,vy:0,drag:null,idle:1.5,
  set(){ob.style.transform=`rotateX(${st.rx.toFixed(1)}deg) rotateY(${st.ry.toFixed(1)}deg)`},
  step(dt){if(st.drag)return;st.ry+=st.vy;st.rx=clampN(st.rx+st.vx,-50,50);st.vy*=.92;st.vx*=.92;st.idle+=dt;if(st.idle>1.2){if(Math.abs(st.vy)<.1)st.ry+=30*dt;st.rx+=(-10-st.rx)*Math.min(1,dt*1.5)}st.set()}};
 st.set();host._s=st;
 host.onpointerdown=e=>{st.drag={x:e.clientX,y:e.clientY};st.vx=st.vy=0;st.idle=0;try{host.setPointerCapture(e.pointerId)}catch(_){}};
 host.onpointermove=e=>{const g=st.drag;if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;g.x=e.clientX;g.y=e.clientY;st.ry+=dx*.6;st.rx=clampN(st.rx-dy*.4,-50,50);st.vy=clampN(dx*.3,-8,8);st.vx=clampN(-dy*.2,-4,4);st.set()};
 const up=()=>{st.drag=null;st.idle=0};host.onpointerup=up;host.onpointercancel=up;
 A3.add(st);if(!a3raf){a3t=performance.now();a3raf=requestAnimationFrame(a3loop)}return st}
function openCart3D(id,vo){vo=vo||{};const g=games.find(x=>x.id===id);if(!g)return;const df=vo.view?null:nbDefi(id),own=vo.view||qty(id)>0,gold=vo.view?(vo.plat?"plat":!!vo.gold):isGold(id),r=rarity[g.rarity];
 let ov=$("nbC3");if(ov)ov.remove();ov=document.createElement("div");ov.id="nbC3";ov.className="nbc3";
 const fam=(window.NEB20&&NEB20[id-1])?NEB20[id-1][0]:g.name;
 ov.innerHTML=`<button class="nb-back" type="button" id="c3X">‹ RETOUR</button><div class="nbc3-in"><div class="nbc3-halo ${gold?"g":""}"></div><div class="nb3m c3m ${own?"":"miss"}"></div><div class="nbc3-hint">Tourne-la avec ton doigt</div><h2>${own?g.name:"Cartouche inconnue"}</h2><p class="nb-sub">${own?g.genre:"Ouvre des boîtes pour la trouver."} · <b style="color:${r.color}">${r.name}</b>${gold==="plat"?" · <b style='color:#8fe9ff'>PLATINE</b>":gold?" · <b style='color:#ffd978'>OR</b>":""} · N° ${String(id).padStart(3,"0")}</p>${df?`<div class="nb-dfb"><b>À GAGNER : ENCORE ${nbJ(df)}</b><div class="ms-bar"><i style="width:${Math.round(100*df.prog/df.but)}%"></i></div><span>${nbDefiTxt(df)} et elle est à toi${df.up?(df.up==="plat"?", EN PLATINE !":", EN OR !"):""} <em>${df.prog}/${df.but}</em></span></div>`:""}${own?`<p class="smalltxt nbc3-d">${df?(id>26?"Ta partie reste sauvegardée. Après les 7 jours, la cartouche retourne dans les boîtes.":"Fais 500 points dans une partie pour en trouver un. Après les 7 jours, la cartouche retourne dans les boîtes, mais tu gardes ce que tu as trouvé."):g.desc}</p>${vo.view?"":`<div class="nbc3-b"><button class="btn gold" type="button" id="c3P">${id===pcInserted?"Jouer":"Insérer dans la console"}</button>${gold||df?"":`<button class="btn ghost" type="button" id="c3X2" style="margin-left:8px">⇄ Échanger</button>${qty(id)>1?'<button class="btn ghost" type="button" id="c3A" style="margin-left:8px">🔨 Vendre un double</button><button class="btn ghost" type="button" id="c3R" style="margin-left:8px">♻ Recycler (+30 ✦)</button>':""}`}</div>`}`:'<p class="smalltxt">Tu ne l’as pas encore.</p>'}</div>`;
 document.body.appendChild(ov);const host=ov.querySelector(".nb3m");const NC={25:"",27:"&c=donjon",28:"&c=ciel",29:"&c=trone"};if(gold&&own){host.style.cssText="position:relative;width:min(96vw,500px);height:min(54vh,480px);margin:0 auto;filter:none";host.innerHTML='<iframe src="games/g28-city-chaos/carte.html?embed=1&v=5&c='+pad(id)+(gold==="plat"?"-plat":"-or")+'" title="Cartouche en 3D" style="position:absolute;inset:0;width:100%;height:100%;border:0;background:none" allowtransparency="true"></iframe>'}else if(id in NC){host.style.cssText="position:relative;width:min(92vw,460px);height:min(50vh,430px);margin:0 auto";host.innerHTML='<iframe src="games/g28-city-chaos/carte.html?embed=1&v=3'+NC[id]+(NC[id]&&gold&&own?"-or":"")+'" title="Cartouche en 3D" style="position:absolute;inset:0;width:100%;height:100%;border:0;background:none" allowtransparency="true"></iframe>'}else{if(df)host.style.cssText+=";width:min(44vw,24vh);margin-top:58px";mountCart(host,id,gold&&own)}const isPl=gold==="plat"&&own;
 if(own&&!vo.view&&!df){const cc=cartOwned(id),f=document.createElement("div");f.className="nbc3-b";f.style.marginTop="10px";
  f.innerHTML=isPl?'<span class="nb-dust">💎 Platine Diamant</span>':gold?'<button class="btn gold" type="button" id="c3Fp">💎 Forger Platine · 2500 ✦</button>':((cc&&(cc.qty||1)>=2)?'<button class="btn gold" type="button" id="c3Fg">★ Forger en Or · 600 ✦ + 1 double</button>':'<span class="smalltxt">Or : 6 objets, boîtes (3 %) ou forge (600 ✦ + 1 double)</span>')+' <button class="btn ghost" type="button" onclick="nbGuide()">📖 Guide</button>';
  ov.querySelector(".nbc3-in").appendChild(f);
  const fb=t=>async()=>{try{await B().forgeCart(id,t);toast(t==="gold"?"★ Cartouche OR forgée !":"💎 Platine Diamant forgée !");await NB.refresh();ov.remove();openCart3D(id)}catch(e){toast(e.message)}};
  const a=$("c3Fg");if(a)a.onclick=fb("gold");const b=$("c3Fp");if(b)b.onclick=fb("plat")}
 const rsz=()=>{const hh=ov.querySelector(".nb3m");if(hh&&hh.isConnected&&hh._s){A3.delete(hh._s);mountCart(hh,id,gold&&own)}};addEventListener("resize",rsz);const close=()=>{removeEventListener("resize",rsz);ov.remove()};$("c3X").onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
 const xb=$("c3X2");if(xb)xb.onclick=()=>{close();NB.tab="amis";NB.srv=null;NB.sub=null;go("trades")};
 const xr=$("c3R");if(xr)xr.onclick=async()=>{if(!await nbAsk("Recycler 1 double contre 30 ✦ ?"))return;try{await B().recycleCart(id);toast("+30 ✦");close();await NB.refresh()}catch(e){toast(e.message)}};
 const xa=$("c3A");if(xa)xa.onclick=()=>{close();NB.tab="mkt";NB.srv=null;NB.sub=null;go("trades");setTimeout(()=>window.nbOpenSell&&nbOpenSell("cart",id),250)};
 const pl=$("c3P");if(pl)pl.onclick=()=>{close();if(id===pcInserted)startGame(id);else{try{go("console")}catch(e){}insertCartridge(id)}}
 if(own&&!vo.view){const sb=document.createElement("button");sb.type="button";sb.className="btn ghost";sb.style.cssText="margin-top:10px";sb.textContent="📤 Partager ma cartouche";ov.querySelector(".nbc3-in").appendChild(sb);
  sb.onclick=async()=>{sb.disabled=true;try{await shareCart(id,g,r,gold)}catch(e){if(e&&e.name!=="AbortError")toast("Partage impossible")}sb.disabled=false}}
 if(own&&!vo.view&&window.nbCartOutils)nbCartOutils(ov,id,close)}
const _oc3=openCart3D;openCart3D=function(id,vo){const t=id===25&&window.nbTrial&&nbTrial();_oc3(id,id===25?undefined:vo);if(id===25&&!t&&!qty(25)){const o=$("nbC3");if(o){const h=o.querySelector("h2"),x=o.querySelector(".nbc3-in > .smalltxt");if(h)h.textContent="Ultimate Race";if(x)x.textContent=nbFound()?"Tes 7 jours d’essai sont finis. Une nouvelle chance arrive 7 jours après.":"Elle t’attend dans ta prochaine boîte cartouche : ouvre-la et tu as 7 jours pour la gagner !"}}if(!t)return;const ov=$("nbC3");if(!ov)return;["c3X2","c3A","c3R","c3Fg","c3Fp"].forEach(k=>{const b=ov.querySelector("#"+k);if(b)b.remove()});ov.querySelectorAll(".nbc3-b .smalltxt,.nbc3-b .btn.ghost").forEach(b=>b.remove());const d=ov.querySelector(".nbc3-d");if(d)d.textContent=t.won?"Gagnée ! Elle est à toi.":"Tu l’as trouvée, elle est à l’essai. Ramasse 5 000 € de butin en 7 jours et elle est à toi.";const p=ov.querySelector("#c3P");if(p){p.textContent=t.won?"JOUER":"JOUER · ENCORE "+t.txt;p.onclick=()=>{ov.remove();startGame(25)}}};
window.openCart3D=openCart3D;
async function shareCart(id,g,r,gold){
 const img=new Image();img.src=cartSrc(id,gold);await img.decode();
 const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 x.fillStyle="#1d0f3d";x.fillRect(0,0,W,H);x.strokeStyle="#f0b73c";x.lineWidth=14;x.strokeRect(30,30,W-60,H-60);
 x.textAlign="center";x.fillStyle="#ffd978";x.font="700 64px system-ui,sans-serif";x.fillText("J’ai trouvé une cartouche !",W/2,150);
 const h=800,w=h*img.naturalWidth/img.naturalHeight;x.drawImage(img,(W-w)/2,210,w,h);
 x.fillStyle="#fff";x.font="700 72px system-ui,sans-serif";x.fillText(g.name,W/2,1100,W-120);
 x.fillStyle=r.color;x.font="700 48px system-ui,sans-serif";x.fillText(r.name+(gold?" · OR":"")+" · N° "+String(id).padStart(3,"0"),W/2,1170);
 x.fillStyle="#e9e2ff";x.font="500 40px system-ui,sans-serif";x.fillText("PoP Nebula · "+location.host,W/2,1260);
 let url=location.origin+location.pathname;try{const rr=await NB.sb.rpc("nebula_my_player_ref");if(rr&&rr.data&&rr.data.code)url+="?ref="+encodeURIComponent(rr.data.code)}catch(e){}
 const txt="Regarde ma cartouche "+g.name+" sur PoP Nebula !";
 const blob=await new Promise(res=>c.toBlob(res,"image/png"));const f=new File([blob],"cartouche-pop-nebula.png",{type:"image/png"});
 if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt+" "+url,title:"PoP Nebula"});return}
 if(navigator.share){await navigator.share({text:txt,url:url,title:"PoP Nebula"});return}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=f.name;a.click();if(navigator.clipboard)navigator.clipboard.writeText(txt+" "+url).catch(function(){});toast("Image téléchargée, lien copié")}
window.shareCart=shareCart;
function stageSync(){
 const open=$("pcOpen");if(!open)return;let l=open.querySelector(".nb-slots");if(!l){l=document.createElement("div");l.className="nb-slots";open.appendChild(l)}
 const p=S().player;l.innerHTML=slotsHTML(p.sticker_slots);const im=open.querySelector("img");if(im)im.style.cssText=skImg(p.console_skin);/* on retire les classes de skin une par une : l'ancien remplacement coupait « pc-open » en « pc-open-or » et la console disparaissait */open.className=["pc-open"].concat(open.className.split(/\s+/).filter(c=>c&&c!=="pc-open"&&!/^(pc-open-.*|sko|sko-.*|ska-.*)$/.test(c))).join(" ")+skO(p.console_skin);const sv=skV(p.console_skin);if(sv)open.setAttribute("style",(open.getAttribute("style")||"").replace(/--(h|g|f|ad):[^;]*;?/g,"")+sv.slice(8,-1));else open.style.cssText=open.style.cssText.replace(/--(h|g|f|ad):[^;]*;?/g,"");document.querySelectorAll("#pcClosed .pc-half img").forEach(i=>i.style.cssText=skinCss(p.console_skin));
}

/* ---------- boîtes ---------- */
const fmt=s=>{s=Math.max(0,s|0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return(h?h+" h ":"")+String(m).padStart(h?2:1,"0")+" min "+String(r).padStart(2,"0")+" s"};
const meter=(n,max)=>`<div class="nb-meter">${Array.from({length:max},(_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</div>`;
const PACK_SVG=`<svg class="nb-pack" viewBox="0 0 120 160" aria-label="Boîte de stickers"><defs><linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4fd0"/><stop offset="1" stop-color="#3a1c78"/></linearGradient></defs><path d="M14 10h92l6 8v128l-6 8H14l-6-8V18z" fill="url(#pk)" stroke="#f0b73c" stroke-width="4" stroke-linejoin="round"/><path d="M12 22h96M12 138h96" stroke="#f0b73c" stroke-width="2" stroke-dasharray="4 4"/><path d="M60 46l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#ffd978" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><text x="60" y="118" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#fff">STICKERS</text></svg>`;

async function renderMissions(){
 const el=$("nbMis");if(!el)return;
 if(!NB.online){el.innerHTML='<h2>🎯 Missions du jour</h2><p class="smalltxt">Crée ton compte gratuit : 3 petites missions chaque jour te rapportent de la poussière ✦.</p>'+LOGB+'';return}
 let m;try{m=await B().missions()}catch(e){el.innerHTML='<h2>🎯 Missions du jour</h2><p class="smalltxt">'+esc(e.message)+'</p>';return}
 const done=m.list.filter(x=>x.claimed).length;
 el.innerHTML=`<div class="row between"><h2>🎯 Missions du jour</h2><span class="tag">${done}/3</span></div><p class="nb-sub">Nouvelles missions chaque jour (minuit, heure de Paris). Récompense en poussière ✦.</p>
 ${m.list.map(x=>{const ok=x.prog>=x.goal;return `<div class="ms-row ${x.claimed?"done":""}"><div class="ms-t"><b>${esc(x.label)}</b><div class="ms-bar"><i style="width:${Math.round(100*x.prog/x.goal)}%"></i></div><small>${x.prog}/${x.goal}</small></div>${x.claimed?'<span class="ms-ok">✓</span>':`<button class="btn ${ok?"gold":"ghost"} small" type="button" data-ms="${x.id}" ${ok?"":"disabled"}>+${x.reward} ✦</button>`}</div>`}).join("")}
 <div class="ms-row bonus ${m.bonus_claimed?"done":""}"><div class="ms-t"><b>🏆 Les 3 missions terminées</b><small>Bonus de fin de journée</small></div>${m.bonus_claimed?'<span class="ms-ok">✓</span>':`<button class="btn ${m.bonus_ready?"gold":"ghost"} small" type="button" data-ms="3" ${m.bonus_ready?"":"disabled"}>+${m.bonus} ✦</button>`}</div>`;
 el.querySelectorAll("[data-ms]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{const r=await B().missionClaim(+b.dataset.ms);toast("🎯 +"+r.dust+" ✦");await NB.refresh()}catch(e){toast(e.message);b.disabled=false}})}
const WHL=[0,5,0,10,0,25,0,50],WCOL=["#3a2478","#f0b429","#3a2478","#5ad1ff","#3a2478","#c27bff","#3a2478","#ff6b8a"];
function renderWheel(){
 const el=$("nbWheel");if(!el)return;
 const pt=(a,r)=>{const t=(a-90)*Math.PI/180;return[100+r*Math.cos(t),100+r*Math.sin(t)]};
 const wedges=WHL.map((v,i)=>{const a0=i*45,a1=a0+45,[x0,y0]=pt(a0,92),[x1,y1]=pt(a1,92),[tx,ty]=pt(a0+22.5,62);return `<path d="M100 100L${x0.toFixed(1)} ${y0.toFixed(1)}A92 92 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}Z" fill="${WCOL[i]}" stroke="#120726" stroke-width="3" stroke-linejoin="round"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${v?"#fff":"#c9b8e8"}" stroke="#120726" stroke-width="${v?4.5:3}" paint-order="stroke" font-family="Impact,Arial Black,system-ui" font-size="${v?24:15}" font-weight="900" text-anchor="middle" dominant-baseline="middle" transform="rotate(${a0+22.5} ${tx.toFixed(1)} ${ty.toFixed(1)})">${v?"+"+v:"✕"}</text>`}).join("");
 const bulbs=Array.from({length:16},(_,i)=>{const [bx,by]=pt(i*22.5,100);return `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="3.6" fill="${i%2?"#fff":"#ff4f8b"}" stroke="#120726" stroke-width="1.5"/>`}).join("");
 el.innerHTML=`<h2>🎡 Roue de la chance</h2><p class="nb-sub">Mise : 5 ✦. Tu peux perdre… ou gagner jusqu’à 50 ✦ !</p>
  <div class="wh-box"><svg class="wh-ptr" viewBox="0 0 30 40"><path d="M15 40L2 8a14 14 0 0 1 26 0z" fill="url(#whPg)" stroke="#120726" stroke-width="3" stroke-linejoin="round"/><circle cx="15" cy="12" r="4" fill="#ff2d6f" stroke="#120726" stroke-width="2"/><defs><linearGradient id="whPg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#e8a317"/></linearGradient></defs></svg><svg id="whSvg" class="wh-wheel" viewBox="-12 -12 224 224"><defs><radialGradient id="whSh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".7" stop-color="#120726" stop-opacity=".08"/><stop offset="1" stop-color="#120726" stop-opacity=".55"/></radialGradient><linearGradient id="whRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#e8a317"/><stop offset="1" stop-color="#8a4f06"/></linearGradient><radialGradient id="whHub" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff7c8"/><stop offset=".5" stop-color="#f0b73c"/><stop offset="1" stop-color="#8a4f06"/></radialGradient></defs><circle cx="100" cy="100" r="108" fill="#120726"/><circle cx="100" cy="100" r="104" fill="url(#whRim)" stroke="#120726" stroke-width="3"/><circle cx="100" cy="100" r="96" fill="#120726"/>${wedges}<circle cx="100" cy="100" r="92" fill="url(#whSh)"/>${bulbs}<circle cx="100" cy="100" r="17" fill="url(#whHub)" stroke="#120726" stroke-width="4"/><circle cx="94" cy="94" r="5" fill="#fff" opacity=".8"/></svg><div class="wh-shine"></div></div>
  <div class="wh-res" id="whRes">Tente ta chance !</div><button class="btn gold" type="button" id="whGo">Jouer · 5 ✦</button>`;
 let rot=0,busy=false;
 $("whGo").onclick=async()=>{if(busy)return;busy=true;$("whGo").disabled=true;
  let r;try{r=await B().lucky()}catch(e){toast(e.message);busy=false;$("whGo").disabled=false;return}
  const idx=WHL.map((v,i)=>v===r.win?i:-1).filter(i=>i>=0),k=idx[Math.floor(Math.random()*idx.length)];
  rot+=360*5+((360-(k*45+22.5+rot%360))%360+360)%360;
  const w=$("whSvg");w.style.transition="transform 3.4s cubic-bezier(.12,.7,.15,1)";w.style.transform="rotate("+rot+"deg)";
  setTimeout(async()=>{$("whRes").textContent=r.win?"🎉 Gagné ! +"+r.win+" ✦ (net "+(r.win-5>=0?"+":"")+(r.win-5)+")":"😅 Perdu… −5 ✦";$("whRes").className="wh-res "+(r.win?"w":"l");await NB.refresh();renderWheel2(rot,r)},3600)};
}
function renderWheel2(rot,r){const el=$("nbWheel");if(!el)return;const w=$("whSvg");if(!w)return;w.style.transition="none";w.style.transform="rotate("+(rot%360)+"deg)";const g=$("whGo");if(g)g.disabled=false;const rs=$("whRes");if(rs){rs.textContent=r.win?"🎉 Gagné ! +"+r.win+" ✦":"😅 Perdu… −5 ✦";rs.className="wh-res "+(r.win?"w":"l")}}
function renderBoxes(){
 const el=$("nbBoxes");if(!el)return;const s=S(),p=s.player;
 const dr=s.daily_ready!==undefined?s.daily_ready:p.daily_last!==todayFR(),stk=p.daily_streak||0;
 el.innerHTML=`<div class="panel nb-daily"><div><div class="kicker">🎁 BONUS DU JOUR</div><h2>${dr?"Ta poussière t’attend !":"Bonus pris — reviens demain"}</h2><p class="nb-sub">Connecte-toi chaque jour : 60 ✦, puis +20 ✦ par jour de suite (jusqu’à 180 ✦ au 7ᵉ jour). Série actuelle : ${stk} jour${stk>1?"s":""}.</p></div><button class="btn gold" id="nbDaily" type="button" ${dr?"":"disabled"}>${dr?"Récupérer":"✓ Pris"}</button></div>
 <div class="panel nb-mis" id="nbMis"><h2>🎯 Missions du jour</h2><p class="smalltxt">Chargement…</p></div>
 <div class="panel nb-wheel" id="nbWheel"></div>
 <div class="panel nb-box"><div class="art"><img src="assets/boxes/boite_pop_fermee.svg" alt="Boîte cartouche"></div><div><div class="kicker">3 BOÎTES TOUTES LES 20 MIN</div><h2>Boîte cartouche</h2><p class="nb-sub">1 cartouche d’un des jeux de la console. Sans cartouche, pas de partie.</p>${meter(p.cart_stock,CART_MAX)}<div class="nb-timer" id="nbT1"></div><button class="btn gold" id="openBoxPage" type="button" onclick="openPack()" ${p.cart_stock<1?"disabled":""}>Ouvrir (${p.cart_stock}/${CART_MAX})</button></div></div>
 <div class="panel nb-box"><div class="art">${PACK_SVG.replace('class="nb-pack"','')}</div><div><div class="kicker">3 BOÎTES TOUTES LES 10 MIN</div><h2>Boîte stickers</h2><p class="nb-sub">5 stickers de rareté variable (commun, rare, épique, légendaire). Les doublons sont gardés : échange-les avec tes amis ou recycle-les en poussière.</p>${meter(p.sticker_stock,STICK_MAX)}<div class="nb-timer" id="nbT2"></div><button class="btn gold" id="nbOpenSt" type="button" ${p.sticker_stock<1?"disabled":""}>Ouvrir (${p.sticker_stock}/${STICK_MAX})</button></div></div>
 <p class="nb-foot">${NB.online?"Connecté : "+esc(NB.pseudo):"Mode local : ta progression reste sur cet appareil. Connecte-toi dans Plus → Mon compte pour apparaître au classement."}</p>`;
 $("nbOpenSt").onclick=openStickerBox;tickTimers();
 renderMissions();renderWheel();
 const db=$("nbDaily");if(db)db.onclick=async()=>{try{const r=await B().dailyClaim();toast("🎁 +"+r.dust+" ✦ (série "+r.streak+")");await NB.refresh()}catch(e){toast(e.message)}};
}
function tickTimers(){const s=NB.S;if(!s)return;const dt=Math.floor((Date.now()-NB.loadedAt)/1000);
 const t1=$("nbT1"),t2=$("nbT2");let reload=false;
 if(t1){if(s.next_cart_in==null)t1.textContent="Stock plein";else{const r=s.next_cart_in-dt;t1.textContent=r>0?"Prochaine boîte dans "+fmt(r):"Une boîte est prête…";if(r<=0)reload=true}}
 if(t2){if(s.next_sticker_in==null)t2.textContent="Stock plein";else{const r=s.next_sticker_in-dt;t2.textContent=r>0?"Prochaine boîte dans "+fmt(r):"Une boîte est prête…";if(r<=0)reload=true}}
 if(reload&&!NB.busy){NB.busy=1;NB.refresh().finally(()=>NB.busy=0)}}
setInterval(tickTimers,1000);
/* sans compte : 3 boîtes de chaque sorte, puis on propose le compte */
function guestBoxes(add,k){k=k||"nbGuestBox";try{var n=+localStorage.getItem(k)||0;if(add){n+=add;localStorage.setItem(k,String(n))}return n}catch(e){return 0}}
window.nbGuestMax=function(k){return !NB.online&&!!NB.sb&&guestBoxes(0,k==="st"?"nbGuestStk":"nbGuestBox")>=3};window.nbGuestEnd=nbGuestEnd;
function nbGuestEnd(){if($("nbGE"))return;var o=document.createElement("div");o.id="nbGE";o.style.cssText="position:fixed;inset:0;z-index:9000;background:rgba(8,4,24,.55);display:flex;align-items:flex-end;justify-content:center;padding:0 14px calc(22px + env(safe-area-inset-bottom))";o.innerHTML='<div style="width:100%;max-width:400px;background:linear-gradient(#3a1a78,#1d0f3d);border:3px solid #ffd35a;border-radius:22px;padding:18px;text-align:center;color:#fff;font:700 15px/1.4 system-ui"><div style="font:900 20px system-ui;color:#ffd35a;margin-bottom:5px">3 boîtes ouvertes, bravo !</div>Crée ton compte gratuit : tes cartouches te suivent, et tu ouvres 3 boîtes de plus tout de suite.<button type="button" id="geY" style="display:block;width:100%;margin-top:14px;padding:14px;border:0;border-radius:14px;background:linear-gradient(#ffe27a,#ffb11f);color:#120726;font:900 16px system-ui">CRÉER MON COMPTE</button><button type="button" id="geN" style="display:block;width:100%;margin-top:8px;padding:11px;border:0;background:none;color:#e9e2ff;font:700 15px system-ui">Plus tard, je joue</button></div>';document.body.appendChild(o);$("geY").onclick=()=>{o.remove();if(window.nbWantLogin)nbWantLogin()};$("geN").onclick=()=>o.remove();o.onclick=e=>{if(e.target===o)o.remove()}}
window.nbOuvrirStickers=()=>openStickerBox();
async function openStickerBox(){
 if(NB.busy)return;
 if(!NB.online&&NB.sb&&guestBoxes(0,"nbGuestStk")>=3){nbGuestEnd();return}
 NB.busy=1;
 try{const r=await B().claim("sticker");if(!NB.online&&NB.sb)guestBoxes(1,"nbGuestStk");if(window.nbOuvre){await NB.refresh().catch(()=>{});NB.busy=0;nbOuvre("stick",r,{stickerEl,TN,TCOL,TIER});return}const o=$("nbReveal");
  o.innerHTML=`${PACK_SVG}<p class="nb-msg" id="nbRmsg">Ça secoue…</p><div class="nb-rcards" id="nbRc"></div><button class="btn gold" type="button" id="nbRok" style="display:none">Super !</button>`;o.classList.add("open");document.body.classList.add("nb-lock");
  try{pcTone(180,0,.08,"square",.15);pcTone(120,.12,.1,"square",.15)}catch(e){}
  setTimeout(()=>{$("nbRc").innerHTML=r.got.map((g,i)=>`<div class="nb-rc"><div style="--d:${i*.18}s">${stickerEl(g.id)}</div><small style="color:${TCOL[TIER(g.id)]}">${TN[TIER(g.id)]}</small><small>${g.new?"NOUVEAU":"Double gardé"}</small></div>`).join("");
   const nw=r.got.filter(g=>g.new).length;$("nbRmsg").textContent=nw+" nouveau"+(nw>1?"x":"")+(nw<r.got.length?" · "+(r.got.length-nw)+" double"+(r.got.length-nw>1?"s":"")+" gardé"+(r.got.length-nw>1?"s":""):"");
   try{[523,659,784].forEach((f,i)=>pcTone(f,i*.1,.18,"sine",.12))}catch(e){}
   setTimeout(()=>$("nbRok").style.display="inline-block",900)},1100);
  $("nbRok").onclick=()=>{o.classList.remove("open");document.body.classList.remove("nb-lock")};
 }catch(e){toast(e.message)}
 NB.busy=0;await NB.refresh();
}
/* ---------- cartouche : on remplace le tirage local par le tirage serveur/local ---------- */
const _anim=window.__openPackAnim;
window.openPack=async function(){
 if(boxOpeningLock||NB.busy)return;
 if(!NB.online&&NB.sb&&guestBoxes()>=3){nbGuestEnd();return}
 NB.busy=1;let r;
 try{r=await B().claim("cart")}catch(e){NB.busy=0;return toast(e.message)}
 NB.busy=0;if(!NB.online&&NB.sb){guestBoxes(1);if(window.nbTrack)nbTrack("boite");if(guestBoxes()===3)setTimeout(()=>toast("Crée ton compte gratuit pour ouvrir d’autres boîtes !"),5200)}const g=games.find(x=>x.id===r.got[0].id);window.__nbDraw=g;window.__nbDraw.__new=r.got[0].new;window.__nbDust=r.dust;window.__nbTrialDraw=!!r.got[0].trial;
 if(window.nbOuvre){boxOpeningLock=true;state.pendingOpening={boxId:state.selectedBox,gameId:g.id,startedAt:Date.now(),committed:false};pendingBoxDraw=[g];commitBoxOpening();await NB.refresh().catch(()=>{});nbOuvre("cart",r,{g,ra:rarity[g.rarity]});return}
 _anim(g);if(r.got[0].trial)setTimeout(()=>{const c=$("revealCaption");if(c)c.textContent="🔥 ULTIMATE RACE ! Tu as 7 jours pour la gagner : ramasse 5 000 € de butin."},3600);else if(r.dust)setTimeout(()=>{const c=$("revealCaption");if(c)c.textContent="Doublon ! +"+r.dust+" ✦ de poussière d’étoiles"},3600);else if(r.got[0].up)setTimeout(()=>{const c=$("revealCaption");if(c)c.textContent=r.got[0].up==="plat"?"💎 PLATINE DIAMANT !!! Cartouche ultra rare":"★ CARTOUCHE OR ! Bonus rare de boîte"},3600);else if(r.got[0].kind==="cart"&&!r.got[0].new)setTimeout(()=>{const c=$("revealCaption");if(c)c.textContent="Doublon ! Il rejoint tes doubles : échange-le, vends-le ou recycle-le."},3600);await NB.refresh();
};
/* ---------- cartouche à gagner : où on en est, et la victoire ---------- */
function defiSuite(id,r){const d=r&&r.defi;if(!d)return;const nom=NEB20[id-1][0];
 if(!d.won){const x=d.but-d.prog;setTimeout(()=>toast(nom+" : "+d.prog+"/"+d.but+". Encore "+x+" et la cartouche est à toi !"),900);return}
 const g=d.up==="plat"?"plat":d.up==="gold";let o=$("nbGagne");if(o)o.remove();o=document.createElement("div");o.id="nbGagne";o.setAttribute("role","dialog");
 o.innerHTML='<div class="ry"></div><div class="lx '+(g==="plat"?"pl":g?"or":"")+'"><img src="'+cartSrc(id,g)+'" alt=""></div><h2>'+esc(nom)+'<br><b>est à toi !</b></h2><p>'+(g==="plat"?"Et en platine ! La plus rare de toutes.":g?"Et en or ! Bravo.":"Défi réussi. Tu la gardes pour toujours.")+'</p><button type="button" class="btn gold">Trop bien !</button>';
 document.body.appendChild(o);o.querySelector("button").onclick=()=>o.remove()}
/* ---------- scores ---------- */
async function reportScore(game,pts){
 if(!game||!(pts>0))return;
 const mode=NB.legend?"legend":"normal";
 try{const r=await B().score(game,Math.round(pts),mode);await NB.refresh();defiSuite(game,r);if(mode==="legend")toast("Score Légende enregistré : "+Math.round(pts));if(r.dust)toast("+"+r.dust+" ✦ poussière d’étoiles");
  if(r.collectible!=null)toast("Objet trouvé : "+NEB20[game-1][1].replace(/s$/,"")+" n°"+(r.collectible+1)+" !");
  if(r.gold_unlocked){toast("★ Collection complète ! Cartouche OR débloquée : "+NEB20[game-1][0]);}
 }catch(e){if(!/trop rapide/i.test(e.message))toast(e.message)}
}
window.addEventListener("message",ev=>{const d=ev.data;if(d&&d.t==="over"&&typeof activeGame==="number")reportScore(activeGame,(Number(d.score)||0)*100)});
/* score d’Ultime, joué sur sa propre page : compté au retour dans PoP */
(function(){const go=()=>{let n=0;const iv=setInterval(()=>{let v=0;try{v=+localStorage.getItem("nbScore25")||0}catch(e){}if(!v||++n>30){clearInterval(iv);return}if(!NB.S||!NB.S.player)return;clearInterval(iv);if(!state.inventory[25]){try{localStorage.removeItem("nbScore25")}catch(e){}NB.refresh();return}try{localStorage.removeItem("nbScore25")}catch(e){}reportScore(25,v*100)},1000)};go();window.addEventListener("pageshow",e=>{if(e.persisted)go()})})();
const _stop=window.stopMiniGame;
window.stopMiniGame=function(){const g=activeGame;if(g&&!realGame(g)&&typeof score==="number"&&score>0){const p=score*100;setTimeout(()=>reportScore(g,p),0)}return _stop()};


window.nbGuide=function(){
 let ov=$("nbGuide");if(ov)ov.remove();ov=document.createElement("div");ov.id="nbGuide";
 ov.innerHTML=`<button class="ov-x" type="button" id="gdX" aria-label="Fermer">✕</button><div class="gd-in"><h2>📖 Guide des cartouches</h2>
 <div class="gd-c"><div class="gd-h">Cartouche normale</div><p>Tu en gagnes en ouvrant des boîtes : 3 boîtes toutes les 20 minutes. Une cartouche déjà possédée devient un <b>double</b> (×2, ×3…).</p></div>
 <div class="gd-c"><div class="gd-h">⏳ Cartouche à gagner</div><p>Tes 5 premières cartouches sont à toi tout de suite. Ensuite, chaque nouvelle cartouche se gagne : tu y joues <b>7 jours</b>, et si tu réussis son défi, elle est à toi pour toujours. Tu peux en avoir 3 à gagner en même temps.</p></div>
 <div class="gd-c g"><div class="gd-h">★ Cartouche OR</div><p>Une version dorée, avec le <b>Mode Légende</b> et un skin de console.</p><ul><li><b>Jouer :</b> trouve les 6 objets d’un jeu (500 points ou plus par partie).</li><li><b>Boîte :</b> 3 % de chance par boîte cartouche que ta cartouche tirée passe en Or.</li><li><b>Forge :</b> 600 ✦ + 1 double de cette cartouche.</li></ul></div>
 <div class="gd-c p"><div class="gd-h">💎 PLATINE DIAMANT</div><p>La plus rare : blanche, scintillante. Il faut déjà avoir la version Or.</p><ul><li><b>Boîte :</b> 0,5 % de chance (1 sur 200) par boîte cartouche, directement Platine.</li><li><b>Forge :</b> 2500 ✦ sur une cartouche déjà Or.</li></ul></div>
 <div class="gd-c"><div class="gd-h">⚡ Fusion &amp; poussière ✦</div><p>4 doubles de même rareté fusionnent en une cartouche de rareté supérieure. Recycler un double donne 30 ✦ ; les stickers en double aussi. La poussière sert à forger, acheter des skins ou miser aux enchères.</p></div>
 <button class="btn gold" type="button" id="gdOk">Compris !</button></div>`;
 document.body.appendChild(ov);const c=()=>ov.remove();$("gdX").onclick=c;$("gdOk").onclick=c;ov.onclick=e=>{if(e.target===ov)c()}};
/* ---------- collections / album ---------- */
function renderCollections(){
 const el=$("nbCollections");if(!el)return;
 let tot=0;
 const rows=NEB20.map((g,i)=>{const id=i+1,c=cartOwned(id),n=colCount(id);if(id===17&&!c)return"";tot+=n;
  return `<div class="nb-col"><div class="cartimg ${c?(c.plat?"nb-gold nb-plat":c.gold?"nb-gold":""):"off"}"><img src="${cartSrc(id,lux(c))}" alt="">${c&&c.plat?'<span class="nb-ribbon p">PLATINE</span>':c&&c.gold?'<span class="nb-ribbon">OR</span>':""}</div><div><b>${esc(g[0])}</b> <span class="smalltxt">${n}/6 ${esc(g[1].toLowerCase())}</span><div class="nb-items">${[0,1,2,3,4,5].map(k=>itemSVG(id,k,!owned("collectible",(id-1)*6+k))).join("")}</div></div></div>`}).join("");
 const pc=(S().carts||[]).filter(c=>c.plat).length;
 el.innerHTML=`<div class="nb-panel nb-exc"><h2>✨ Cartouches d’exception</h2><div class="nb-exrow"><div class="nb-ex g"><b>★ OR</b><span>${goldCount()}</span></div><div class="nb-ex p"><b>💎 PLATINE DIAMANT</b><span>${pc}</span></div></div><p class="nb-sub">Les plus rares du jeu. Tu peux les décrocher dans les boîtes, les forger avec ta poussière ✦ ou en jouant.</p><button class="btn gold" type="button" onclick="nbGuide()">📖 Comment les obtenir ?</button></div><div class="row between"><div><h2>Collections</h2><span class="smalltxt">${tot} objets · ${goldCount()} cartouches Or</span></div><span class="tag">${goldCount()} OR</span></div><p class="nb-sub">Joue à un jeu : à partir de ${COLLECT_AT} points, tu trouves un objet. Les 6 objets d’un jeu = cartouche Or.</p>${rows}`;
}
/* ---------- boutique poussière ---------- */
function openItem(kind,id,vo){
 let ov=$("nbItv");if(ov)ov.remove();ov=document.createElement("div");ov.id="nbItv";
 const dust=S().player.star_dust;let title="",sub="",prev="",cost=0,own=false,eq=false,st3=null;
 if(kind==="skin"){const k=SKM[id];title=k.n;cost=k.p;own=hasItem(S(),"skin",id);eq=S().player.console_skin===id;sub="Skin de console · "+(k.o?"motif":"effet néon")+" · glisse pour la tourner";ov.className="nb3d";prev=con3(id,[],[],"big")+'<div class="nb3-shadow"></div>'}
 else if(kind==="cart"){const g=games.find(x=>x.id===id);title=NEB20[id-1]?NEB20[id-1][0]:g.name;cost=120;own=cartOwned(id);sub=(g?g.genre:"")+" · cartouche N° "+String(id).padStart(3,"0");ov.className="nbc3";prev='<div class="nbc3-in"><div class="nbc3-halo"></div><div class="nb3m c3m"></div></div>'}
 else{cost=priceOf(id);own=owned("sticker",id);title="Sticker "+TN[TIER(id)];sub="Rareté : "+TN[TIER(id)];ov.className="nbc3";prev='<div class="nbc3-in"><div style="width:min(70vw,280px);margin:0 auto">'+stickerEl(id,"width:100%")+'</div></div>'}
 const can=dust>=cost;
 ov.innerHTML=`<button class="${kind==="skin"?"nb3-x":"nb-x"}" type="button" id="itvX">×</button>${prev}<div class="itv-info"><h2>${esc(title)}</h2><p class="nb-sub">${esc(sub)}</p><div class="itv-b">${vo&&vo.view?"":own?(kind==="skin"?`<button class="btn gold" type="button" id="itvEq">${eq?"Équipé ✓ (retirer)":"Équiper"}</button>`:'<span class="nb-dust">Déjà possédé</span>'):`<button class="btn gold" type="button" id="itvBuy" ${can?"":"disabled"}>Acheter · ${cost} ✦</button>${can?"":`<p class="smalltxt">Il te manque ${cost-dust} ✦ de poussière.</p>`}`}</div></div>`;
 document.body.appendChild(ov);document.body.classList.add("nb-lock");
 const h=ov.querySelector(".nb3m");if(h){if(kind==="skin")st3=mount3(h,C3.get(+h.dataset.k),{mini:false,ry0:-24,spin:18});else mountCart(h,id,false)}
 const close=()=>{if(st3)A3.delete(st3);ov.remove();document.body.classList.remove("nb-lock")};
 $("itvX").onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
 const bb=$("itvBuy");if(bb)bb.onclick=async()=>{try{await B().buy(kind,id);if(kind==="skin")await B().equip(layout(S().player.sticker_slots),id,layoutB(S().player.sticker_back));toast("Acheté !");close();await NB.refresh()}catch(e){toast(e.message)}};
 const qb=$("itvEq");if(qb)qb.onclick=async()=>{try{await B().equip(layout(S().player.sticker_slots),eq?0:id,layoutB(S().player.sticker_back));close();await NB.refresh()}catch(e){toast(e.message)}}}
const _oi=openItem;openItem=function(k,id){if(k==="cart"&&(id===25||qty(id)>0))return openCart3D(id);return _oi.apply(this,arguments)};
window.nbOpenItem=openItem;
function renderShopN(){
 const el=$("nbShop");if(!el)return;const s=S();
 const miss=[];for(let i=0;i<330;i++)if(!owned("sticker",i))miss.push(i);
 const mc=NEB20.map((g,i)=>i+1).filter(id=>!cartOwned(id)&&![18,21,23,25].includes(id));
 el.innerHTML=`<div class="nb-panel"><div class="row between"><div><h2>Poussière d’étoiles</h2><span class="smalltxt">Recycle tes doubles en poussière, puis rachète les stickers qui te manquent.</span></div><span class="nb-dust">${s.player.star_dust}</span></div></div>
 <div class="nb-panel"><h2>🎨 Skins de console</h2><span class="smalltxt">Néon, glitch, arc-en-ciel… débloque-les avec ta poussière puis équipe-les.</span><div class="nb-skins">${SKINS.map(k=>{const own=hasItem(s,"skin",k.id),on=s.player.console_skin===k.id;return `<div class="nb-sk ${on?"on":""}"><div class="nb-skp${skO(k.id)}"${skV(k.id)} data-view="skin:${k.id}"><img src="assets/console-open.svg" alt="" draggable="false"></div><b data-view="skin:${k.id}">${esc(k.n)}</b>${own?`<button class="btn small ${on?"":"gold"}" data-eq="${k.id}" type="button">${on?"Équipé ✓":"Équiper"}</button>`:`<button class="btn small" data-buy="skin:${k.id}" type="button">${k.p} ✦</button>`}</div>`}).join("")}</div></div>
 <div class="nb-panel"><h2>Cartouches manquantes</h2><span class="smalltxt">120 ✦ pièce · les cartouches Or ne s’achètent pas</span><div class="nb-sgrid">${mc.length?mc.map(id=>`<button class="nb-sbtn" data-buy="cart:${id}" type="button" title="${esc(NEB20[id-1][0])}"><img src="${cartSrc(id)}" alt="" style="width:100%"><small>120</small></button>`).join(""):'<p class="smalltxt">Tu les as toutes !</p>'}</div></div>
 <div class="nb-panel"><h2>Stickers manquants</h2><span class="smalltxt">De 60 ✦ (commun) à 600 ✦ (légendaire) · ${miss.length} manquants</span><div class="nb-sgrid">${miss.length?miss.map(id=>`<button class="nb-sbtn" data-buy="sticker:${id}" type="button">${stickerEl(id)}<small style="color:${TCOL[TIER(id)]}">${priceOf(id)} ✦</small></button>`).join(""):'<p class="smalltxt">Album complet !</p>'}</div></div>`;
 if(window.nbPremium)try{nbPremium(el)}catch(e){}
 el.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.buy.split(":");openItem(k,+i)});
 el.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.view.split(":");openItem(k,+i)});
 el.querySelectorAll("[data-eq]").forEach(b=>b.onclick=async()=>{try{const id=+b.dataset.eq,on=S().player.console_skin===id;await B().equip(layout(S().player.sticker_slots),on?0:id,layoutB(S().player.sticker_back));await NB.refresh()}catch(e){toast(e.message)}});
}
/* ---------- compte ---------- */
const badPseudo=p=>BAD.some(w=>p.toLowerCase().includes(w));
async function loadSB(){
 const _done=new Promise(r=>setTimeout(r,8000));
 try{await Promise.race([_loadSB(),_done])}catch(e){NB.sb=null}
 NB.sbDone=true
}
async function _loadSB(){
 try{await new Promise((ok,ko)=>{const s=document.createElement("script");s.src="assets/supabase.js";s.onload=ok;s.onerror=ko;setTimeout(ko,7000);document.head.appendChild(s)});
  NB.sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  const{data}=await NB.sb.auth.getSession();NB.user=data.session?data.session.user:null;await loadProfile();
  NB.sb.auth.onAuthStateChange(async(_e,ses)=>{NB.user=ses?ses.user:null;await loadProfile();await NB.refresh()});
 }catch(e){NB.sb=null}
}
async function loadProfile(){
 NB.pseudo=null;NB.online=false;if(!NB.sb||!NB.user)return;
 const{data}=await NB.sb.from("profiles").select("username").eq("id",NB.user.id).maybeSingle();
 if(data)NB.pseudo=data.username;
 else{const want=localStorage.getItem("nbPendingPseudo");if(want){const r=await NB.sb.from("profiles").insert({id:NB.user.id,username:want});if(!r.error){NB.pseudo=want;localStorage.removeItem("nbPendingPseudo")}}}
 NB.online=!!NB.pseudo;
 if(NB.online){try{const ad=await NB.sb.rpc("nebula_is_admin");if(ad.data===true&&!/noadmin/.test(location.search)){location.replace("admin.html");return}}catch(e){}}
 if(NB.online){try{const rc=localStorage.getItem("nbRef");if(rc){await NB.sb.rpc("nebula_ref_apply",{p_code:rc});localStorage.removeItem("nbRef")}}catch(e){}}
 /* compte tout neuf : ce qui a été gagné sans compte sur cet appareil suit le joueur, une seule fois */
 if(NB.online&&!NB._rep){NB._rep=1;try{const t=+localStorage.getItem("nbSignupAt")||0;if(Date.now()-t<864e5&&!localStorage.getItem("nbRepris")){const s=lget(),c=(s.carts||[]).map(q=>q.game_id),k=(s.items||[]).filter(q=>q.kind==="sticker").map(q=>q.id);if(c.length||k.length){const r=await NB.sb.rpc("nebula_reprise",{p_carts:c,p_stickers:k});if(!r.error){localStorage.setItem("nbRepris","1");const n=r.data||{};if(n.carts||n.stickers)setTimeout(()=>toast("Tes "+(n.carts?n.carts+" cartouche"+(n.carts>1?"s":"")+(n.stickers?" et ":""):"")+(n.stickers?n.stickers+" stickers":"")+" t’ont suivi !"),1800)}else NB._rep=0}}}catch(e){NB._rep=0}}
}
let admT=0;
async function renderAdminBox(force){
 const el=$("nbAdmin");if(!el)return;
 el.style.display="none";NB.isAdmin=false;return;
 if(!NB.online){el.style.display="none";return}
 if(!force&&Date.now()-admT<15000&&el.dataset.done)return;admT=Date.now();
 let adm=false,apps=0;
 try{adm=!!(await srv("nebula_is_admin"));NB.isAdmin=adm;if(adm){apps=(await srv("nebula_admin_streamer_apps")).length}}catch(e){}
 el.dataset.done="1";
 if(!adm){el.style.display="none";return}
 el.style.display="";
 el.innerHTML=`<h2>🛡️ Admin Nebula</h2><p class="smalltxt">Tu es connecté en admin (${esc(NB.pseudo||"")}). Ici tu valides les demandes et tu gères les serveurs.</p>
  <div class="adm-row"><button class="btn ${apps?"gold":"ghost"}" type="button" id="admApps">🌟 Candidatures Ambassadeurs${apps?" ("+apps+" à valider)":" (aucune)"}</button><button class="btn ghost" type="button" id="admNew">＋ Créer un serveur officiel ou streamer</button><button class="btn ghost" type="button" id="admSrv">Voir tous les serveurs</button></div>`;
 $("admApps").onclick=()=>{NB.tab="serv";NB.srv=null;NB.sub={t:"apps"};go("trades")};
 $("admNew").onclick=()=>{NB.tab="serv";NB.srv=null;NB.sub=null;go("trades");setTimeout(()=>svForm(null),150)};
 $("admSrv").onclick=()=>{NB.tab="serv";NB.srv=null;NB.sub=null;go("trades")}}
function renderAccount(){
 const el=$("nbAccount");if(!el)return;
 if(!NB.sb){el.innerHTML=`<h2>Compte</h2><p class="smalltxt">Connexion indisponible (hors ligne). Tu joues en mode local.</p>`;return}
 if(NB.online){el.innerHTML=`<label class="cm-sw"><span>👀 Ma page est visible par tous</span><input type="checkbox" id="nbPub" ${S().player.vitrine_public?"checked":""}><i></i></label><button class="cm-out" type="button" id="nbOut">Me déconnecter</button>`;
  $("nbOut").onclick=async()=>{await NB.sb.auth.signOut()};
  $("nbPub").onchange=async e=>{try{await B().setPublic(e.target.checked);await NB.refresh()}catch(x){toast(x.message)}};renderAdminBox();return}
 if(NB.user&&!NB.pseudo){el.innerHTML=`<h2>Choisis ton pseudo</h2><p class="smalltxt">Pseudo uniquement, pas de vrai nom. 3 à 20 caractères.</p><input class="nb-field" id="nbPs" maxlength="60" placeholder="Pseudo"><button class="btn gold" type="button" id="nbPsOk">Valider</button><div class="nb-msg" id="nbAm"></div>`;
  $("nbPsOk").onclick=async()=>{const p=$("nbPs").value.trim();if(p.length<3)return $("nbAm").textContent="Trop court.";if(badPseudo(p))return $("nbAm").textContent="Pseudo refusé.";
   const r=await NB.sb.from("profiles").insert({id:NB.user.id,username:p});if(r.error)return $("nbAm").textContent=/duplicate|unique/i.test(r.error.message)?"Pseudo déjà pris.":r.error.message;
   await loadProfile();await NB.refresh()};return}
 if(window.nbWantLogin){el.innerHTML='<p class="cm-p">Tu joues sans compte. Crée-le gratuitement pour garder tes cartouches.</p><button class="cm-go" type="button" id="cmC">Créer mon compte</button><button class="cm-go v" type="button" id="cmJ">J’ai déjà un compte</button>';$("cmC").onclick=$("cmJ").onclick=function(){const j=this.id==="cmJ";nbWantLogin();if(j){let n=0;const t=setInterval(()=>{const b=$("gtSw");if(b||++n>20){clearInterval(t);if(b)b.click()}},100)}};return}
 el.innerHTML=`<h2>Compte</h2><p class="smalltxt">Connecte-toi pour le classement et ta vitrine publique. Note bien ton mot de passe.</p>
  <input class="nb-field" id="nbPs" maxlength="60" autocomplete="username" autocapitalize="none" placeholder="Pseudo"><input class="nb-field" id="nbPw" type="password" autocomplete="current-password" placeholder="Mot de passe (8 caractères min.)">
  <div class="row" style="gap:8px"><button class="btn gold" type="button" id="nbIn">Se connecter</button><button class="btn" type="button" id="nbUp">Créer un compte</button></div><div class="nb-msg" id="nbAm"></div>`;
 const nbE=p=>{p=String(p).trim();if(p.indexOf("@")>0)return p;const k=p.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");return(k||"x")+"@pop-nebula.app"};$("nbIn").onclick=async()=>{const{error}=await NB.sb.auth.signInWithPassword({email:nbE($("nbPs").value),password:$("nbPw").value});$("nbAm").textContent=error?"Connexion refusée : "+error.message:""};
 $("nbUp").onclick=async()=>{const p=$("nbPs").value.trim();if(p.length<3)return $("nbAm").textContent="Choisis un pseudo (3 caractères min.).";if(p.length>20||p.indexOf("@")>=0)return $("nbAm").textContent="Pseudo : 20 caractères max, sans @.";{const pw=$("nbPw").value;if(pw.length<8)return $("nbAm").textContent="Mot de passe : 8 caractères minimum.";try{const la=+localStorage.getItem("nbSignupAt")||0;if(Date.now()-la<90000)return $("nbAm").textContent="Patiente un instant avant de créer un autre compte."}catch(e){}}if(badPseudo(p))return $("nbAm").textContent="Pseudo refusé.";
  localStorage.setItem("nbPendingPseudo",p);const{data,error}=await NB.sb.auth.signUp({email:nbE(p),password:$("nbPw").value,options:{data:{username:p}}});if(!error)try{localStorage.setItem("nbSignupAt",String(Date.now()))}catch(e){}
  if(error)return $("nbAm").textContent=/already|registered/i.test(error.message)?"Ce pseudo est déjà pris.":error.message;};
}
/* ---------- personnalisation console ---------- */
/* ---------- skin + lien vers la déco ---------- */
function renderCustom(){
 const el=$("nbCustom");if(!el)return;const p=S().player,skins=(S().items||[]).filter(i=>i.kind==="skin").map(i=>i.id);
 el.innerHTML=`<div class="row between"><div><h2>Ma console</h2><span class="smalltxt">${stickCount()}/330 stickers · ${layout(p.sticker_slots).length+layoutB(p.sticker_back).length} posés</span></div><button class="pc-photo" type="button" id="nbPhotoBtn"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>Photo</button></div>
 ${con3(p.console_skin,p.sticker_slots,p.sticker_back,"mini")}
 <p class="nb-sub">Les stickers se posent depuis l’accueil : glisse-les où tu veux.</p>
 <button class="btn gold" type="button" id="nbGoDeco">Décorer ma console</button>
 <div class="nb-chips"><button class="nb-chip ${!p.console_skin?"on":""}" data-skin="0" type="button">Classique</button>${skins.map(k=>`<button class="nb-chip ${p.console_skin===k?"on":""}" data-skin="${k}" type="button">${esc(skinName(k))}</button>`).join("")}<button class="nb-chip ${p.console_skin===201?"on":""}" id="nbMonImg" type="button">🖼️ Mon image</button></div>${skins.length<=1?`<button class="btn small" type="button" id="nbSkShop" style="margin-top:8px;color:#fff!important">🎨 Débloquer des skins néon</button>`:""}`;
 {const sb=$("nbSkShop");if(sb)sb.onclick=()=>go("shop");}
 hydrate3D(el);$("nbGoDeco").onclick=()=>{go("home");setTimeout(startDeco,60)};
 el.querySelectorAll("[data-skin]").forEach(b=>b.onclick=async()=>{try{await B().equip(layout(S().player.sticker_slots),+b.dataset.skin,layoutB(S().player.sticker_back));await NB.refresh()}catch(e){toast(e.message)}});
 $("nbPhotoBtn").onclick=nbPhoto;$("nbMonImg").onclick=()=>window.nbImg&&nbImg.ouvre();
}
/* ---------- accueil : console + déco libre ---------- */
const CATS=[["all","Tous"],["ani","Animaux"],["marq","Marques"],["ono","Onomatopées"],["slo","Slogans"],["ico","Icônes"],["deco","Déco"]];
const catOf=id=>id<40?"ono":id<120?"marq":id<160?"ico":id<180?"slo":id<200?"marq":id<250?"ani":id<300?"deco":"ani";
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));
async function flushDeco(){clearTimeout(NB.decoT);const D=NB.deco;if(!D)return;const mp=o=>({id:o.id,s:o.s,x:o.x,y:o.y,r:o.r}),out=D.lists.f.map(mp),outB=D.lists.b.map(mp);S().player.sticker_slots=out.map(o=>({...o}));S().player.sticker_back=outB.map(o=>({...o}));
 try{await B().equip(out,S().player.console_skin,outB)}catch(e){toast(e.message)}}
const commitSoon=()=>{clearTimeout(NB.decoT);NB.decoT=setTimeout(flushDeco,900)};
function startDeco(face){const P=S().player,f=layout(P.sticker_slots).map(o=>({...o})),b=layoutB(P.sticker_back).map(o=>({...o}));NB.deco={on:true,lists:{f,b},face:face==="b"?"b":"f",list:null,sel:null,cat:"all"};NB.deco.list=NB.deco.lists[NB.deco.face];renderHomeCon(true);setTimeout(()=>{const e=$("nbHomeCon");if(e)e.scrollIntoView({behavior:"smooth",block:"start"})},60)}
async function endDeco(){await flushDeco();NB.deco=null;if(NB._decoOff){NB._decoOff();NB._decoOff=null}await NB.refresh()}
window.startDeco=()=>startDeco("f");
function renderHomeCon(force){
 const el=$("nbHomeCon");if(!el||!NB.S)return;const p=S().player,D=NB.deco;
 if(D&&D.on&&!force)return;
 if(!D){if(NB._decoOff){NB._decoOff();NB._decoOff=null}
  const n=layout(p.sticker_slots).length+layoutB(p.sticker_back).length;
  el.innerHTML=`<div class="row between"><div><h2>Ma console</h2><span class="smalltxt">${n?n+" sticker"+(n>1?"s":"")+" posé"+(n>1?"s":""):"Aucun sticker posé"} · face et dos</span></div></div>
   ${con3(p.console_skin,p.sticker_slots,p.sticker_back,"home")}
   <div class="nb-hcbar"><button class="btn gold" type="button" id="hcEdit">🎨 Décorer</button><button class="btn" type="button" id="hcPhoto">📷 Photo</button><button class="btn" type="button" id="hcSalon">💬 Au Salon</button><button class="btn" type="button" id="hc3d">⛶ Plein écran 3D</button></div>`;
  $("hcEdit").onclick=startDeco;$("hcPhoto").onclick=nbPhoto;$("hcSalon").onclick=()=>{NB.tab="salon";go("trades")};$("hc3d").onclick=open3D;hydrate3D(el);return}
 const owned=(S().items||[]).filter(i=>i.kind==="sticker").map(i=>i.id).sort((a,b)=>a-b),list=owned.filter(id=>D.cat==="all"||catOf(id)===D.cat);
 el.innerHTML=`<div class="row between"><h2>Décore ta console</h2><button class="btn gold small" type="button" id="hcDone">Terminé</button></div>
  <div class="nb-faces"><button type="button" data-face="f" class="${D.face==="f"?"on":""}">Face (${D.lists.f.length})</button><button type="button" data-face="b" class="${D.face==="b"?"on":""}">Dos (${D.lists.b.length})</button></div>
  <p class="nb-sub">Touche un sticker en bas pour l’ajouter, puis glisse-le où tu veux. ${D.face==="f"?"L’écran et les touches restent toujours devant. ":"Le dos est libre : colle-en autant que tu veux (40 max). "}Deux doigts : taille et rotation.</p>
  ${D.face==="f"?`<div class="nb-con nb-edit${skO(p.console_skin)}" id="hcCon"${skV(p.console_skin)}><img src="assets/console-open.svg" alt="" style="${skImg(p.console_skin)}" draggable="false"><div class="nb-slots">${slotsHTML(D.list)}</div><div class="nb-slots vu" aria-hidden="true"></div></div>`
  :`<div class="nb-con nb-edit nb-backc${p.console_skin===201?" sko sko-photo sko-dos":""}" id="hcCon"><svg class="nb-bk" viewBox="0 0 1752 820" style="${skinCss(p.console_skin)}">${backHTML(p.console_skin,[]).match(/<svg[\s\S]*?<\/svg>/)[0].replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}</svg><div class="nb-slots">${slotsHTML(D.list,true)}</div><div class="nb-slots vu" aria-hidden="true"></div></div>`}
  <div class="nb-tools" id="hcTools"></div>
  <div class="nb-chips">${CATS.map(c=>`<button class="nb-chip ${D.cat===c[0]?"on":""}" data-cat="${c[0]}" type="button">${c[1]}</button>`).join("")}<button class="nb-chip" id="hcClear" type="button">Tout retirer</button></div>
  <div class="nb-tray">${owned.length?(list.length?list.map(id=>`<button class="nb-sbtn" data-add="${id}" type="button">${stickerEl(id)}</button>`).join(""):'<p class="smalltxt" style="grid-column:1/-1">Aucun sticker dans cette catégorie pour l’instant.</p>'):'<p class="smalltxt" style="grid-column:1/-1">Ouvre des boîtes stickers (sur l’accueil) pour en gagner.</p>'}</div>`;
 const con=$("hcCon"),layer=con.querySelector(".nb-slots");
 const vu=con.querySelector(".nb-slots.vu"),copie=()=>{vu.innerHTML=slotsHTML(D.list,D.face==="b")};copie();
 const ft=n=>n;
 const mark=()=>{[...layer.children].forEach((c,i)=>c.classList.toggle("sel",i===D.sel))};
 const apply=i=>{const n=D.list[i],e=layer.children[i];if(!e)return;e.style.left=n.x+"%";e.style.top=n.y+"%";e.style.width=(BASEW*n.s).toFixed(2)+"%";e.style.setProperty("--r",n.r+"deg");const c=vu.children[i];if(c){c.style.left=e.style.left;c.style.top=e.style.top;c.style.width=e.style.width;c.style.setProperty("--r",n.r+"deg")}};
 const redraw=()=>{layer.innerHTML=slotsHTML(D.list,D.face==="b");copie();el.querySelectorAll("[data-face]").forEach(b=>{b.textContent=(b.dataset.face==="f"?"Face (":"Dos (")+D.lists[b.dataset.face].length+")"});mark();tools();commitSoon()};
 const sel=i=>{D.sel=i;mark();tools()};
 function tools(){const box=$("hcTools"),n=D.sel!=null?D.list[D.sel]:null;if(!box)return;
  box.innerHTML=n?`<button type="button" data-t="-" aria-label="Plus petit">−</button><input type="range" id="hcSz" min="0.5" max="3" step="0.05" value="${n.s}" aria-label="Taille"><button type="button" data-t="+" aria-label="Plus grand">+</button><button type="button" data-t="l" aria-label="Tourner à gauche">⟲</button><button type="button" data-t="r" aria-label="Tourner à droite">⟳</button><button type="button" data-t="f" aria-label="Mettre devant">⬆</button><button type="button" data-t="d" aria-label="Supprimer">🗑</button>`:'<span class="nb-sub" style="margin:0">Touche un sticker de la console pour régler sa taille, le tourner ou le supprimer.</span>';
  if(!n)return;const rg=$("hcSz");rg.oninput=()=>{n.s=clampN(+rg.value,.5,3);ft(n);apply(D.sel);commitSoon()};
  box.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const k=b.dataset.t,m=D.list[D.sel];if(!m)return;
   if(k==="-"||k==="+"){m.s=Math.round(clampN(m.s*(k==="+"?1.15:1/1.15),.5,3)*100)/100;ft(m);apply(D.sel);rg.value=m.s;commitSoon()}
   else if(k==="l"||k==="r"){m.r=((m.r+(k==="r"?15:-15)+540)%360)-180;apply(D.sel);commitSoon()}
   else if(k==="f"){const it=D.list.splice(D.sel,1)[0];D.list.push(it);D.sel=D.list.length-1;redraw()}
   else if(k==="d"){D.list.splice(D.sel,1);D.sel=null;redraw()}})}
 tools();
 /* glisser + pincer */
 if(NB._decoOff)NB._decoOff();
 const pts=new Map();let drag=null,pin=null;
 con.onpointerdown=e=>{const t=e.target.closest(".nb-slot");pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2&&D.sel!=null){const a=[...pts.values()],n=D.list[D.sel];pin={d0:Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1,a0:Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]),s0:n.s,r0:n.r};drag=null;e.preventDefault();return}
  if(t){const i=+t.dataset.i;sel(i);const n=D.list[i];drag={i,id:e.pointerId,sx:e.clientX,sy:e.clientY,ox:n.x,oy:n.y};e.preventDefault()}else sel(null)};
 const mv=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pin&&pts.size>=2&&D.sel!=null){const a=[...pts.values()],n=D.list[D.sel],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),an=Math.atan2(a[1][1]-a[0][1],a[1][0]-a[0][0]);
   n.s=Math.round(clampN(pin.s0*d/pin.d0,.5,3)*100)/100;n.r=Math.round((((pin.r0+(an-pin.a0)*180/Math.PI)+540)%360)-180);ft(n);apply(D.sel);const rg=$("hcSz");if(rg)rg.value=n.s;commitSoon();return}
  if(drag&&e.pointerId===drag.id){const R=con.getBoundingClientRect(),n=D.list[drag.i];n.x=Math.round(clampN(drag.ox+(e.clientX-drag.sx)/R.width*100,0,100)*10)/10;n.y=Math.round(clampN(drag.oy+(e.clientY-drag.sy)/R.height*100,0,100)*10)/10;ft(n);apply(drag.i);commitSoon()}};
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;if(drag&&e.pointerId===drag.id)drag=null};
 window.addEventListener("pointermove",mv);window.addEventListener("pointerup",up);window.addEventListener("pointercancel",up);
 NB._decoOff=()=>{window.removeEventListener("pointermove",mv);window.removeEventListener("pointerup",up);window.removeEventListener("pointercancel",up)};
 el.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{if(D.list.length>=40)return toast("40 stickers maximum par face.");const id=+b.dataset.add,j=()=>Math.random();
  D.list.push(ft({id,s:NBST.isXL(id)?1.7:1,x:Math.round((50+(j()-.5)*(D.face==="f"?20:70))*10)/10,y:Math.round((50+(j()-.5)*(D.face==="f"?14:50))*10)/10,r:Math.round((j()-.5)*16)}));D.sel=D.list.length-1;redraw()});
 el.querySelectorAll("[data-face]").forEach(b=>b.onclick=()=>{D.face=b.dataset.face;D.list=D.lists[D.face];D.sel=null;commitSoon();renderHomeCon(true)});
 el.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{D.cat=b.dataset.cat;renderHomeCon(true)});
 $("hcClear").onclick=async()=>{if(!D.list.length||!await nbAsk("Retirer tous les stickers de cette face ?"))return;D.list.length=0;D.sel=null;redraw()};
 $("hcDone").onclick=async()=>{await endDeco();if(!NB.online&&NB.sb){toast("Crée ton compte gratuit pour sauvegarder ta console !");if(window.nbWantLogin)window.nbWantLogin()}};
}
/* ---------- salon : présenter sa console + discuter ---------- */
const ago=iso=>{const s=Math.max(0,(Date.now()-new Date(iso))/1000);return s<60?"à l’instant":s<3600?Math.floor(s/60)+" min":s<86400?Math.floor(s/3600)+" h":Math.floor(s/86400)+" j"};


function openFuse(){
 let ov=$("nbFuse");if(ov)ov.remove();ov=document.createElement("div");ov.id="nbFuse";document.body.appendChild(ov);document.body.classList.add("nb-lock");
 let sel=[];
 const close=()=>{ov.remove();document.body.classList.remove("nb-lock")};
 const left=id=>{const c=cspares().find(x=>x.id===id);return (c?c.q:0)-sel.filter(x=>x===id).length};
 const draw=()=>{
  const t=sel.length?RAR[sel[0]-1]:null,all=cspares().filter(x=>t===null||RAR[x.id-1]===t),can=sel.length===4&&t<5;
  const nxt=t!==null&&t<5?NEB20.map((g,i)=>RAR[i]===t+1?i+1:0).filter(Boolean):[];
  ov.innerHTML=`<button class="ov-x" type="button" id="fzX" aria-label="Fermer">✕</button><div class="fz-in"><h2>⚡ Fusion de cartouches</h2><p class="nb-sub">Choisis 4 doubles de même rareté : tu reçois 1 cartouche de rareté supérieure, tirée au hasard (déjà possédée ou nouvelle).</p>
  <div class="fz-slots">${[0,1,2,3].map(i=>sel[i]?`<button type="button" class="fz-s on" data-rm="${i}"><img src="${cartSrc(sel[i])}" alt=""></button>`:`<div class="fz-s"></div>`).join("")}</div>
  ${t!==null?`<p class="fz-arrow">${rarity[t].name} ➜ <b>${t<5?rarity[t+1].name:"—"}</b>${nxt.length?` <small>(${nxt.length} cartouche${nxt.length>1?"s":""} possible${nxt.length>1?"s":""})</small>`:""}</p>`:""}
  ${t===5?'<p class="smalltxt">Rareté maximale : on ne peut pas fusionner plus haut. Recycle-les contre de la poussière ✦.</p>':""}
  <button class="btn gold" type="button" id="fzGo" ${can?"":"disabled"}>Fusionner</button>
  <h3 class="sv-h">Mes doubles</h3>
  ${all.length?`<div class="nb-sgrid">${all.map(x=>`<button type="button" class="nb-sbtn" data-add="${x.id}" ${left(x.id)<1?"disabled":""}><img src="${cartSrc(x.id)}" alt="" style="width:100%"><small style="color:${rarity[RAR[x.id-1]].color}">${rarity[RAR[x.id-1]].name} · ×${left(x.id)}</small></button>`).join("")}</div>`:'<p class="smalltxt">Tu n’as aucun double pour l’instant. Ouvre des boîtes !</p>'}</div>`;
  $("fzX").onclick=close;
  ov.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{if(sel.length>=4)return toast("4 doubles maximum.");sel.push(+b.dataset.add);draw()});
  ov.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{sel.splice(+b.dataset.rm,1);draw()});
  $("fzGo").onclick=async()=>{try{const r=await B().fuseCarts(sel);await NB.refresh();close();toast(r.new?"Nouvelle cartouche !":"Un double de plus.");openCart3D(r.id)}catch(e){toast(e.message)}};
 };
 draw()}
window.nbFuse=openFuse;
/* ---------- marché : échanges + enchères ---------- */
const itemName=(k,id)=>k==="cart"?(NEB20[id-1]?NEB20[id-1][0]:"Cartouche "+id):"Sticker "+TN[TIER(id)];
const itemVis=(k,id,w)=>k==="cart"?`<img src="${cartSrc(id,false)}" alt="" style="width:${w||"100%"};display:block;margin:auto">`:`<div style="width:${w||"100%"};margin:auto">${stickerEl(id,"width:100%")}</div>`;
const fmtT=sec=>sec<=0?"terminé":sec>=86400?Math.floor(sec/86400)+" j "+Math.floor(sec%86400/3600)+" h":sec>=3600?Math.floor(sec/3600)+" h "+Math.floor(sec%3600/60)+" min":sec>=60?Math.floor(sec/60)+" min":sec+" s";
const minBid=a=>a.bid==null?a.start:a.bid+Math.max(5,Math.ceil(a.bid*.05));
async function renderMarket(){
 const el=$("nbMkt");if(!el)return;
 if(!NB.online){el.innerHTML='<div class="nb-panel"><h2>Marché</h2><p class="smalltxt">Il te faut un compte (gratuit) pour échanger avec tes amis et participer aux enchères.</p>'+LOGB+'</div>';return}
 el.innerHTML=`<div class="nb-panel"><h2>⇄ Échanger</h2><p class="nb-sub">Propose une cartouche ou un sticker à un ami : il voit les visuels et accepte ou refuse.</p><button class="btn gold" type="button" id="mkFr">Échanger avec un ami</button></div>
 <div class="nb-panel"><h2>⚡ Fusion</h2><p class="nb-sub">4 doubles de même rareté contre 1 cartouche de rareté supérieure (déjà obtenue ou nouvelle).</p><button class="btn gold" type="button" id="mkFz">Fusionner 4 doubles</button></div>
 <div class="nb-panel"><div class="row between"><h2>🔨 Enchères</h2><button class="btn small gold" type="button" id="mkSell">＋ Mettre en vente</button></div><p class="nb-sub">Enchères : le plus offrant gagne à la fin. Prix fixe : le premier qui paie l’emporte. Frais de vente 5 %. Seuls les doubles se vendent.</p><div id="mkList">Chargement…</div><button class="nb-chip" type="button" id="mkRef" style="margin-top:8px">↻ Actualiser</button></div>`;
 $("mkFr").onclick=()=>{NB.tab="amis";renderSocial()};$("mkFz").onclick=openFuse;$("mkSell").onclick=()=>openSell();$("mkRef").onclick=()=>renderMarket();
 let d=[];try{d=await srv("nebula_auction_list");await NB.refresh()}catch(e){$("mkList").innerHTML='<p class="smalltxt">'+esc(e.message||"Impossible de charger.")+'</p>';return}
 const box=$("mkList");if(!box)return;
 const open=d.filter(a=>a.status==="open"),done=d.filter(a=>a.status!=="open");
 const card=a=>`<button class="mk-card ${a.mine?"mine":""}" type="button" data-a="${a.id}"><div class="mk-vis">${itemVis(a.kind,a.item,a.kind==="cart"?"100%":"80%")}</div><b>${esc(itemName(a.kind,a.item))}</b><small>${a.mine?"Ta vente":"par "+esc(a.seller)}</small><span class="mk-p">${a.fixed?"🏷️ "+a.start:a.bid==null?"Départ "+a.start:"Mise "+a.bid} ✦</span><small>⏱ ${fmtT(a.ends_in)}</small>${a.leading?'<i class="mk-tag">Tu mènes</i>':""}</button>`;
 const dcard=a=>`<div class="mk-done">${a.status==="sold"?(a.mine?"✅ Vendu":"🏆 Gagné"):"⌛ Sans enchère"} · ${esc(itemName(a.kind,a.item))}${a.bid!=null?" · "+a.bid+" ✦":""}</div>`;
 box.innerHTML=(open.length?`<div class="mk-grid">${open.map(card).join("")}</div>`:'<p class="smalltxt">Aucune enchère pour l’instant. Mets une cartouche ou un double en vente !</p>')+(done.length?`<h3 class="sv-h">Terminées</h3>${done.map(dcard).join("")}`:"");
 box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>openAuction(open.find(a=>a.id===+b.dataset.a)))}
function openAuction(a){
 let ov=$("nbItv");if(ov)ov.remove();ov=document.createElement("div");ov.id="nbItv";ov.className="nbc3";
 const mb=minBid(a),dust=S().player.star_dust;
 ov.innerHTML=`<button class="ov-x" type="button" id="itvX" aria-label="Fermer">✕</button><div class="nbc3-in"><div class="nbc3-halo"></div>${a.kind==="cart"?'<div class="nb3m c3m"></div>':`<div style="width:min(70vw,280px);margin:auto">${stickerEl(a.item,"width:100%")}</div>`}</div><div class="itv-info"><h2>${esc(itemName(a.kind,a.item))}</h2><p class="nb-sub">${a.mine?"Ta vente":"Vendu par "+esc(a.seller)} · ⏱ ${fmtT(a.ends_in)}</p><p class="nb-sub"><b style="color:#ffd978">${a.fixed?"Prix fixe "+a.start:a.bid==null?"Départ "+a.start:"Mise actuelle "+a.bid} ✦</b>${a.leading?" · tu mènes":""}</p><div class="itv-b">${a.mine?(a.bid==null?'<button class="btn" type="button" id="auCancel">Annuler la vente</button>':'<p class="smalltxt">Quelqu’un a misé, la vente ne peut plus être annulée.</p>'):`${a.fixed?`<button class="btn gold" type="button" id="auBuy" ${dust<a.start?"disabled":""}>Acheter · ${a.start} ✦</button><p class="smalltxt">Tu as ${dust} ✦</p>`:`<input class="nb-field" id="auAmt" type="number" inputmode="numeric" min="${mb}" value="${mb}" style="text-align:center;max-width:160px"><button class="btn gold" type="button" id="auBid" ${dust<mb?"disabled":""}>Miser</button><p class="smalltxt">Mise minimum ${mb} ✦ · tu as ${dust} ✦</p>`}`}</div></div>`;
 document.body.appendChild(ov);document.body.classList.add("nb-lock");
 const h=ov.querySelector(".nb3m");if(h)mountCart(h,a.item,false);
 const close=()=>{ov.remove();document.body.classList.remove("nb-lock")};
 $("itvX").onclick=close;ov.onclick=e=>{if(e.target===ov)close()};
 const bb=$("auBid");if(bb)bb.onclick=async()=>{try{await srv("nebula_auction_bid",{p_id:a.id,p_amount:+$("auAmt").value});toast("Mise acceptée !");close();await NB.refresh();renderMarket()}catch(e){toast(e.message)}};
 const by=$("auBuy");if(by)by.onclick=async()=>{try{await srv("nebula_auction_buy",{p_id:a.id});toast("Acheté !");close();await NB.refresh();renderMarket()}catch(e){toast(e.message)}};
 const cb=$("auCancel");if(cb)cb.onclick=async()=>{try{await srv("nebula_auction_cancel",{p_id:a.id});toast("Vente annulée, objet rendu.");close();await NB.refresh();renderMarket()}catch(e){toast(e.message)}}}
function openSell(pk,pid){
 let ov=$("nbItv");if(ov)ov.remove();ov=document.createElement("div");ov.id="nbItv";ov.className="nbc3 mk-sell";
 let sel=pk?{k:pk,id:pid}:null,hrs=24,fixed=false;
 const carts=cspares(),sp=spares();
 const draw=()=>{
  const chosen=sel?`<div class="mk-pick"><div class="mk-vis" style="width:min(46vw,190px)">${itemVis(sel.k,sel.id)}</div><h2>${esc(itemName(sel.k,sel.id))}</h2><input class="nb-field" id="slP" type="number" inputmode="numeric" min="10" max="5000" value="${(ov.querySelector("#slP")||{}).value||50}" style="text-align:center;max-width:160px"><div class="nb-chips" id="slM"><button class="nb-chip ${!fixed?"on":""}" data-m="0" type="button">🔨 Enchère</button><button class="nb-chip ${fixed?"on":""}" data-m="1" type="button">🏷️ Prix fixe</button></div><small class="smalltxt">${fixed?"Prix demandé":"Prix de départ"} (10 à 5000 ✦)</small><div class="nb-chips" id="slH">${[1,6,24].map(h=>`<button class="nb-chip ${h===hrs?"on":""}" data-h="${h}" type="button">${h} h</button>`).join("")}</div><button class="btn gold" type="button" id="slGo">${fixed?"Mettre en vente":"Mettre aux enchères"}</button><p class="smalltxt">Le double est mis de côté pendant la vente ; il revient si personne ne l’achète.</p></div>`:"";
  ov.innerHTML=`<button class="ov-x" type="button" id="itvX" aria-label="Fermer">✕</button><div class="itv-info" style="width:100%;max-width:440px"><h2>Mettre en vente</h2><div class="sell-help">${!carts.length&&!sp.length?`<b>Tu n’as aucun double à vendre pour l’instant.</b><br>Seuls les exemplaires en plus (doubles) se vendent : ta première cartouche ou ton premier sticker reste à toi. Ouvre des boîtes (3 cartouches toutes les 20 min) pour en obtenir.<br><button class="btn gold" type="button" id="slBox" style="margin-top:10px">📦 Ouvrir des boîtes</button>`:`<b>Comment vendre :</b> 1. touche un double ci-dessous · 2. choisis Enchère ou Prix fixe · 3. mets ton prix et la durée · 4. valide.`}</div>${chosen}<h3 class="sv-h" style="align-self:flex-start">Mes cartouches en double</h3><div class="nb-sgrid" style="width:100%">${carts.length?carts.map(x=>`<button class="nb-sbtn ${sel&&sel.k==="cart"&&sel.id===x.id?"on":""}" data-k="cart:${x.id}" type="button"><img src="${cartSrc(x.id)}" alt="" style="width:100%"><small>×${x.q}</small></button>`).join(""):'<p class="smalltxt" style="grid-column:1/-1">Aucune cartouche en double.</p>'}</div><h3 class="sv-h" style="align-self:flex-start">Mes stickers en double</h3><div class="nb-sgrid" style="width:100%">${sp.length?sp.map(x=>`<button class="nb-sbtn ${sel&&sel.k==="sticker"&&sel.id===x.id?"on":""}" data-k="sticker:${x.id}" type="button">${stickerEl(x.id)}<small>×${x.q}</small></button>`).join(""):'<p class="smalltxt" style="grid-column:1/-1">Aucun double de sticker.</p>'}</div></div>`;
  $("itvX").onclick=close;const sbx=$("slBox");if(sbx)sbx.onclick=()=>{close();go("home")};
  ov.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.k.split(":");sel={k,id:+i};draw();const pk2=ov.querySelector(".mk-pick");if(pk2)pk2.scrollIntoView({block:"center"})});
  ov.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{hrs=+b.dataset.h;const v=$("slP").value;draw();$("slP").value=v});
  ov.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{fixed=b.dataset.m==="1";const v=$("slP").value;draw();$("slP").value=v});
  const go3=$("slGo");if(go3)go3.onclick=async()=>{go3.disabled=true;try{await srv("nebula_auction_create",{p_kind:sel.k,p_item:sel.id,p_price:+$("slP").value,p_hours:hrs,p_fixed:fixed});toast(fixed?"Mis en vente !":"Mis aux enchères !");close();await NB.refresh();NB.tab="mkt";renderSocial()}catch(e){toast(e.message);go3.disabled=false}}};
 const close=()=>{ov.remove();document.body.classList.remove("nb-lock")};
 ov.onclick=e=>{if(e.target===ov)close()};document.body.appendChild(ov);document.body.classList.add("nb-lock");draw()}
window.nbOpenSell=openSell;
function renderSocial(){const t=NB.tab||"serv";
 document.querySelectorAll("#nbTabs [data-tab]").forEach(b=>{b.classList.toggle("on",b.dataset.tab===t);b.onclick=()=>{NB.tab=b.dataset.tab;NB.srv=null;NB.sub=null;renderSocial()}});
 $("nbServ").style.display=t==="serv"?"":"none";$("nbSalon").style.display=t==="salon"?"":"none";$("nbFriends").style.display=t==="amis"?"":"none";$("nbRank").style.display=t==="rank"?"":"none";$("nbMkt").style.display=t==="mkt"?"":"none";
 if(t==="serv")renderServers();else if(t==="salon")renderSalon();else if(t==="amis")renderFriends();else if(t==="mkt")renderMarket();else renderRank()}
async function renderSalon(){
 const el=$("nbSalon");if(!el)return;
 const p=S().player;
 const comp=NB.online?`<div class="nb-panel"><h2>Présenter ma console</h2>${con3(p.console_skin,p.sticker_slots,p.sticker_back,"mini")}<input class="nb-field" id="slCap" maxlength="140" placeholder="Un mot sur ta console (facultatif)"><button class="btn gold" type="button" id="slPub">Publier ma console</button><p class="nb-sub">Les autres peuvent la voir, aimer et commenter. Tu gardes tes 3 dernières publications. Une toutes les 5 minutes.</p></div>`
  :`<div class="nb-panel"><h2>Salon</h2><p class="smalltxt">${NB.sb?"Il te faut un compte (gratuit) pour publier ta console et discuter. Tu peux déjà regarder celles des autres.":"Le salon demande une connexion internet."}</p>${NB.sb?LOGB:""}</div>`;
 el.innerHTML=comp+`<div class="row between" style="margin:6px 2px"><h2 style="margin:0">Les consoles</h2><button class="nb-chip" type="button" id="slRef">↻ Actualiser</button></div><div id="slFeed"><div class="nb-panel">Chargement…</div></div>`;
 const pub=$("slPub");if(pub)pub.onclick=async()=>{pub.disabled=true;try{await O.rpc("nebula_salon_post",{caption:$("slCap").value});toast("Console publiée !");renderSalon()}catch(e){toast(e.message);pub.disabled=false}};
 hydrate3D(el);$("slRef").onclick=()=>renderSalon();
 await loadFeed();
}
async function loadFeed(){
 const box=$("slFeed");if(!box)return;
 if(!NB.sb){box.innerHTML='<div class="nb-panel"><p class="smalltxt">Salon indisponible hors ligne.</p></div>';return}
 let d=[];try{const r=await NB.sb.rpc("nebula_salon_list",{lim:20,before_id:null});if(r.error)throw r.error;d=r.data||[]}catch(e){box.innerHTML='<div class="nb-panel"><p class="smalltxt">Impossible de charger le salon.</p></div>';return}
 if(!d.length){box.innerHTML='<div class="nb-panel"><p class="smalltxt">Aucune console pour l’instant. Sois le premier à présenter la tienne !</p></div>';return}
 box.innerHTML=d.map(x=>`<article class="nb-post" data-id="${x.id}"><div class="row between"><b class="nb-ps">${esc(x.pseudo)}</b><small class="smalltxt">${ago(x.at)}</small></div>${con3(x.snap.skin,x.snap.slots,x.snap.back,"mini")}${x.caption?`<p class="nb-cap">${esc(x.caption)}</p>`:""}
  <div class="nb-pstats">${x.snap.carts||0} cartouches · ${x.snap.gold||0} Or · ${x.snap.stickers||0} stickers</div>
  <div class="nb-pact"><button type="button" data-like class="${x.liked?"on":""}">♥ <span>${x.likes}</span></button><button type="button" data-cm>💬 <span>${x.comments}</span></button>${x.mine?'<button type="button" data-del>Supprimer</button>':(NB.online?'<button type="button" data-fr>+ Ami</button><button type="button" data-rep>Signaler</button>':"")}</div>
  <div class="nb-thread" hidden></div></article>`).join("");hydrate3D(box);
 box.querySelectorAll(".nb-post").forEach(art=>{const id=+art.dataset.id,th=art.querySelector(".nb-thread"),mine=!!art.querySelector("[data-del]");
  const lk=art.querySelector("[data-like]");lk.onclick=async()=>{if(!NB.online)return toast("Connecte-toi pour aimer.");try{const on=await O.rpc("nebula_salon_like",{pid:id}),sp=lk.querySelector("span");sp.textContent=Math.max(0,+sp.textContent+(on?1:-1));lk.classList.toggle("on",!!on)}catch(e){toast(e.message)}};
  art.querySelector("[data-cm]").onclick=()=>{if(th.hidden){th.hidden=false;NB.openThread={id,th,mine,art};loadThread()}else{th.hidden=true;NB.openThread=null}};
  const dl=art.querySelector("[data-del]");if(dl)dl.onclick=async()=>{if(!await nbAsk("Supprimer cette publication ?"))return;try{await O.rpc("nebula_salon_delete",{pid:id});renderSalon()}catch(e){toast(e.message)}};
  const fr=art.querySelector("[data-fr]");if(fr)fr.onclick=async()=>{const nm=art.querySelector(".nb-ps").textContent;try{await O.rpc("nebula_friend_request",{pseudo:nm});toast("Demande envoyée à "+nm+".")}catch(e){toast(e.message)}};
  const rp=art.querySelector("[data-rep]");if(rp)rp.onclick=async()=>{const r=prompt("Pourquoi signaler cette publication ?");if(r===null)return;try{await O.rpc("nebula_salon_report",{pid:id,cid:null,reason:r});toast("Signalement envoyé. Merci.")}catch(e){toast(e.message)}}})
}
async function loadThread(keepInput){
 const T=NB.openThread;if(!T)return;const {id,th,mine,art}=T;
 let d=[];try{const r=await NB.sb.rpc("nebula_salon_comments",{pid:id,lim:60});if(r.error)throw r.error;d=r.data||[]}catch(e){return}
 const typing=th.querySelector("input"),val=typing?typing.value:"",focus=typing&&document.activeElement===typing;
 th.innerHTML=`<div class="nb-cms">${d.length?d.map(c=>`<div class="nb-cm"><b>${esc(c.pseudo)}</b> ${esc(c.body)} <small>${ago(c.at)}</small>${NB.online?(c.mine||mine?` <button type="button" data-dc="${c.id}" aria-label="Supprimer">✕</button>`:` <button type="button" data-rc="${c.id}" aria-label="Signaler">⚑</button>`):""}</div>`).join(""):'<p class="smalltxt">Aucun message. Lance la discussion !</p>'}</div>
  ${NB.online?`<div class="nb-send"><input class="nb-field" maxlength="200" placeholder="Ton message…" autocomplete="off"><button class="btn gold small" type="button">Envoyer</button></div>`:'<p class="smalltxt">Connecte-toi pour écrire.</p>'}`;
 const cnt=art.querySelector("[data-cm] span");if(cnt)cnt.textContent=d.length;
 const inp=th.querySelector("input");
 if(inp){inp.value=val;if(focus)inp.focus();const send=async()=>{const b=inp.value.trim();if(!b)return;inp.disabled=true;try{await O.rpc("nebula_salon_comment",{pid:id,body:b});inp.value="";await loadThread()}catch(e){toast(e.message);inp.disabled=false}};
  th.querySelector(".nb-send button").onclick=send;inp.onkeydown=e=>{if(e.key==="Enter")send()}}
 th.querySelectorAll("[data-dc]").forEach(b=>b.onclick=async()=>{try{await O.rpc("nebula_salon_delete_comment",{cid:+b.dataset.dc});loadThread()}catch(e){toast(e.message)}});
 th.querySelectorAll("[data-rc]").forEach(b=>b.onclick=async()=>{const r=prompt("Pourquoi signaler ce message ?");if(r===null)return;try{await O.rpc("nebula_salon_report",{pid:null,cid:+b.dataset.rc,reason:r});toast("Signalement envoyé. Merci.")}catch(e){toast(e.message)}});
 const box=th.querySelector(".nb-cms");if(box&&!keepInput)box.scrollTop=box.scrollHeight;
}
setInterval(()=>{const v=$("trades");if(NB.openThread&&v&&v.classList.contains("active")&&NB.tab!=="rank"&&!document.hidden)loadThread(true)},6000);

/* ---------- serveurs (façon Discord) ---------- */
const SVG_I={
star:'<polygon points="24,5 29.5,18 43,19.5 33,28.5 36,42 24,35 12,42 15,28.5 5,19.5 18.5,18"/>',
heart:'<path d="M24 41C8 29 6 17 14 11.5C19 8 23 11 24 14.5C25 11 29 8 34 11.5C42 17 40 29 24 41Z"/>',
bolt:'<polygon points="28,3 10,27 22,27 18,45 38,19 26,19"/>',
flame:'<path d="M24 3C27 14 39 18 37 31C36 40 29 45 24 45C16 45 10 39 12 30C13 24 17 22 18 15C21 18 22 21 22 24C26 20 27 12 24 3Z"/>',
crown:'<path d="M7 37V15L17 25L24 10L31 25L41 15V37Z"/><rect x="7" y="39" width="34" height="4" rx="2"/>',
skull:'<path d="M24 5C13 5 8 13 8 21C8 27 11 30 14 32V40H34V32C37 30 40 27 40 21C40 13 35 5 24 5Z"/><circle cx="17" cy="23" r="4" class="k"/><circle cx="31" cy="23" r="4" class="k"/><rect x="21" y="31" width="2" height="6" class="k"/><rect x="26" y="31" width="2" height="6" class="k"/>',
ghost:'<path d="M9 43V22C9 12 15 5 24 5C33 5 39 12 39 22V43L33.5 38L29 43L24 38L19 43L14.5 38Z"/><circle cx="18" cy="22" r="3.5" class="k"/><circle cx="30" cy="22" r="3.5" class="k"/>',
gamepad:'<path d="M9 17H39A7 7 0 0 1 46 24V30A7 7 0 0 1 39 37H35L31 32H17L13 37H9A7 7 0 0 1 2 30V24A7 7 0 0 1 9 17Z"/><rect x="10" y="22" width="9" height="3" class="k"/><rect x="13" y="19" width="3" height="9" class="k"/><circle cx="33" cy="22" r="2.3" class="k"/><circle cx="38" cy="26" r="2.3" class="k"/>',
planet:'<circle cx="24" cy="24" r="11"/><ellipse cx="24" cy="24" rx="21" ry="7" transform="rotate(-20 24 24)" fill="none" stroke="#fff" stroke-width="3.5"/>',
moon:'<path d="M31 5A19 19 0 1 0 43 32A15 15 0 0 1 31 5Z"/>',
sun:'<circle cx="24" cy="24" r="9"/><g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M24 4V9M24 39V44M4 24H9M39 24H44M10 10L13.5 13.5M34.5 34.5L38 38M38 10L34.5 13.5M13.5 34.5L10 38"/></g>',
cat:'<path d="M7 43V9L19 19H29L41 9V43Z"/><circle cx="17" cy="29" r="3" class="k"/><circle cx="31" cy="29" r="3" class="k"/><path d="M21 36L24 39L27 36Z" class="k"/>',
paw:'<path d="M24 25C16 25 11 33 15 38C18 42 22 39 24 39C26 39 30 42 33 38C37 33 32 25 24 25Z"/><circle cx="11" cy="22" r="4.5"/><circle cx="19" cy="13" r="4.5"/><circle cx="29" cy="13" r="4.5"/><circle cx="37" cy="22" r="4.5"/>',
sword:'<path d="M38 4H44V10L22 32L16 26Z"/><path d="M12 30L18 36L14 40L8 34Z"/><path d="M5 43L9 39" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
shield:'<path d="M24 4L40 10V24C40 34 33 41 24 45C15 41 8 34 8 24V10Z"/>',
diamond:'<path d="M13 8H35L45 20L24 43L3 20Z"/>',
music:'<path d="M18 35V11L38 7V31" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="13" cy="35" r="6"/><circle cx="33" cy="31" r="6"/>',
clover:'<circle cx="17" cy="17" r="8"/><circle cx="31" cy="17" r="8"/><circle cx="17" cy="31" r="8"/><circle cx="31" cy="31" r="8"/><path d="M24 26L32 44" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
eye:'<path d="M2 24C9 11 39 11 46 24C39 37 9 37 2 24Z"/><circle cx="24" cy="24" r="8" class="k"/><circle cx="21.5" cy="21.5" r="3"/>',
mush:'<path d="M5 27C5 14 13 5 24 5C35 5 43 14 43 27Z"/><path d="M17 27H31V40A4 4 0 0 1 27 44H21A4 4 0 0 1 17 40Z"/><circle cx="15" cy="17" r="3.5" class="k"/><circle cx="29" cy="13" r="3" class="k"/><circle cx="35" cy="21" r="3" class="k"/>',
rainbow:'<g fill="none" stroke="#fff" stroke-linecap="round"><path d="M5 37A19 19 0 0 1 43 37" stroke-width="5"/><path d="M12 37A12 12 0 0 1 36 37" stroke-width="5" opacity=".75"/><path d="M19 37A5 5 0 0 1 29 37" stroke-width="5" opacity=".5"/></g>',
spark:'<path d="M24 3L29 19L45 24L29 29L24 45L19 29L3 24L19 19Z"/>',
live:'<rect x="4" y="9" width="40" height="28" rx="6"/><path d="M20 16L32 23L20 30Z" class="k"/><rect x="14" y="40" width="20" height="4" rx="2"/>',
chat:'<path d="M6 8H42V32H25L14 43V32H6Z"/><circle cx="16" cy="20" r="2.4" class="k"/><circle cx="24" cy="20" r="2.4" class="k"/><circle cx="32" cy="20" r="2.4" class="k"/>',
rocket:'<path d="M24 3C33 9 36 20 33 32H15C12 20 15 9 24 3Z"/><circle cx="24" cy="19" r="4.5" class="k"/><path d="M15 26L7 34L15 33Z"/><path d="M33 26L41 34L33 33Z"/><path d="M20 35H28L24 44Z"/>'};
const svIco=(emoji,color,cls)=>{const m=/^svg:([a-z0-9]+)$/.exec(emoji||"");return `<span class="sv-ico ${cls||""}" style="--c:${esc(color||"#7b3fe4")}">${m&&SVG_I[m[1]]?`<svg viewBox="0 0 48 48" fill="#fff" aria-hidden="true">${SVG_I[m[1]]}</svg>`:esc(emoji||"")}</span>`};
const KIND_LBL={official:"OFFICIEL",streamer:"AMBASSADEUR",community:"COMMUNAUTÉ"};
async function srv(fn,args){if(!NB.sb)throw new Error("Connexion internet requise.");const r=await NB.sb.rpc(fn,args||{});if(r.error)throw new Error(r.error.message);return r.data}
async function renderServers(){
 const el=$("nbServ");if(!el)return;
 if(NB.sub)return renderSub();
 if(NB.srv)return renderServer(NB.srv.id,NB.srv.ch);
 if(!NB.sb){el.innerHTML='<div class="nb-panel"><p class="smalltxt">Les serveurs demandent une connexion internet.</p></div>';return}
 el.innerHTML='<div class="nb-panel">Chargement…</div>';
 let d=[];try{d=await srv("nebula_server_list")}catch(e){el.innerHTML='<div class="nb-panel"><p class="smalltxt">Impossible de charger les serveurs.</p></div>';return}
 NB.isAdmin=false;
 let sts=[],my=null,apps=0;try{sts=await srv("nebula_streamer_list")}catch(e){}
 if(NB.online){try{my=await srv("nebula_my_streamer")}catch(e){}}
 const stBar=`<div class="st-bar"><div class="row between" style="margin:0 2px 8px"><h3 class="sv-h" style="margin:0">🌟 Ambassadeurs</h3>${NB.online?(my&&my.streamer?'<button class="nb-chip" type="button" id="stMine">Ma page</button>':my&&my.app&&my.app.status==="pending"?'<small class="smalltxt">Candidature en attente…</small>':'<button class="nb-chip" type="button" id="stApply">Devenir Ambassadeur</button>'):""}</div>${sts.length?`<div class="st-row">${sts.map(x=>`<button class="st-av ${x.live?"live":""}" type="button" data-st="${x.uid}">${avHTML(x.avatar,x.name,"st-avc")}<b>${esc(x.name)}</b>${x.live?"<i>EN LIVE</i>":`<small>${x.carts} 🎮</small>`}</button>`).join("")}</div>`:'<p class="smalltxt" style="margin:0 2px 6px">Aucun Ambassadeur pour l’instant.</p>'}${my&&my.app&&my.app.status==="rejected"&&!(my.streamer)?`<p class="smalltxt">Ta dernière candidature a été refusée${my.app.reason?" : "+esc(my.app.reason):"."} Tu peux redéposer.</p>`:""}</div>`;
 const grp=[["official","Officiel"],["streamer","Ambassadeurs"],["community","Communautés"]];
 const card=x=>`<button class="sv-tile" type="button" data-sv="${x.id}">${svIco(x.emoji,x.color,"tile")}${x.joined?'<i class="sv-in">✓</i>':""}<b>${esc(x.name)}</b><small>👥 ${x.members}</small></button>`;
 el.innerHTML=(NB.isAdmin?`${apps?`<button class="sv-alert" type="button" id="stApps2">🛡️ ${apps} candidature${apps>1?"s":""} Ambassadeur à valider ›</button>`:""}<div class="sv-adm"><button class="btn ghost small" type="button" id="stApps">Candidatures${apps?" ("+apps+")":""}</button> <button class="btn gold small" type="button" id="svNew">＋ Nouveau serveur</button></div>`:NB.online?`<div class="sv-adm"><button class="btn gold small" type="button" id="svNew">＋ Créer mon serveur</button></div>`:"")+stBar+
  grp.map(([k,l])=>{const l2=d.filter(x=>x.kind===k);return l2.length?`<h3 class="sv-h">${l}</h3><div class="sv-grid">${l2.map(card).join("")}</div>`:""}).join("")||'<div class="nb-panel"><p class="smalltxt">Aucun serveur pour l’instant.</p></div>';
 el.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>{NB.srv={id:+b.dataset.sv,ch:null};renderServers()});
 const nw=$("svNew");if(nw)nw.onclick=()=>svForm(null);
 el.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{NB.sub={t:"st",uid:b.dataset.st};renderServers()});
 const go2=(id,t)=>{const b=$(id);if(b)b.onclick=()=>{NB.sub={t};renderServers()}};go2("stApply","apply");go2("stMine","mine");go2("stApps","apps");go2("stApps2","apps");
}
const ST_LINKS=[["youtube","YouTube"],["tiktok","TikTok"],["instagram","Instagram"],["discord","Discord"],["website","Site web"]];
function avHTML(url,name,cls){return url?`<span class="${cls}" style="background-image:url('${esc(url)}')"></span>`:`<span class="${cls}">${esc((name||"?").slice(0,1).toUpperCase())}</span>`}
async function shrinkPhoto(file){const bm=await createImageBitmap(file),S2=Math.min(512,Math.min(bm.width,bm.height)),cv=document.createElement("canvas");cv.width=cv.height=S2;const x=cv.getContext("2d"),m=Math.min(bm.width,bm.height);x.drawImage(bm,(bm.width-m)/2,(bm.height-m)/2,m,m,0,0,S2,S2);return await new Promise(r=>cv.toBlob(r,"image/jpeg",.86))}
async function uploadAvatar(file){const u=(await NB.sb.auth.getUser()).data.user;if(!u)throw new Error("Connecte-toi d’abord.");const blob=await shrinkPhoto(file),path=u.id+"/avatar-"+Date.now()+".jpg";const r=await NB.sb.storage.from("nebula-media").upload(path,blob,{contentType:"image/jpeg",upsert:true});if(r.error)throw new Error(r.error.message);return NB.sb.storage.from("nebula-media").getPublicUrl(path).data.publicUrl}
function stFormHTML(d,mode){const L=d.links||{};return `<label class="smalltxt">Ma photo</label><div class="st-photo">${avHTML(d.avatar,d.name,"st-big")}<label class="btn small ghost" for="fPh">Choisir une photo</label><input type="file" id="fPh" accept="image/*" hidden></div>
 ${mode==="apply"?`<label class="smalltxt">Nom affiché</label><input class="nb-field" id="fN" maxlength="40" value="${esc(d.name||"")}"><label class="smalltxt">Pseudo Twitch (si tu en as un)</label><input class="nb-field" id="fT" maxlength="25" placeholder="ton_pseudo_twitch" autocapitalize="off" value="${esc(d.twitch||"")}">`:""}
 <label class="smalltxt">Présentation</label><textarea class="nb-field" id="fB" maxlength="300" rows="3">${esc(d.bio||"")}</textarea>
 <label class="smalltxt">Tes sujets (séparés par des virgules, 5 max)</label><input class="nb-field" id="fC" maxlength="120" placeholder="Rétro, Puzzle, Cartes…" value="${esc((d.cats||[]).join(", "))}">
 ${mode==="mine"?`<label class="smalltxt">Horaires de live</label><input class="nb-field" id="fS" maxlength="160" value="${esc(d.schedule||"")}" placeholder="Ex : lundi et jeudi, 21h"><label class="smalltxt">Annonce (en haut de ta page)</label><input class="nb-field" id="fA" maxlength="140" value="${esc(d.note||"")}"><label class="sv-sw"><input type="checkbox" id="fL" ${d.live?"checked":""}> Je suis en live maintenant</label>`:""}
 <details class="st-det" ${mode==="apply"||Object.keys(L).length?"open":""}><summary>Mes liens TikTok, YouTube… (https://…)</summary>${ST_LINKS.map(([k,l])=>`<label class="smalltxt">${l}</label><input class="nb-field" data-lk="${k}" maxlength="200" inputmode="url" autocapitalize="off" placeholder="https://" value="${esc(L[k]||"")}">`).join("")}</details>`}
function stFormRead(avatar){const links={};document.querySelectorAll("[data-lk]").forEach(i=>{if(i.value.trim())links[i.dataset.lk]=i.value.trim()});return{avatar:avatar||null,links,cats:($("fC").value||"").split(",").map(x=>x.trim()).filter(Boolean).slice(0,5),bio:$("fB").value}}
function stPhotoHook(st){const f=$("fPh");if(!f)return;f.onchange=async()=>{const file=f.files[0];if(!file)return;try{toast("Envoi de la photo…");st.avatar=await uploadAvatar(file);const h=document.querySelector(".st-photo .st-big");if(h){h.style.backgroundImage=`url('${st.avatar}')`;h.textContent=""}toast("Photo prête.")}catch(e){toast(e.message)}}}
async function renderSub(){
 const el=$("nbServ"),u=NB.sub,back=()=>{NB.sub=null;renderServers()};
 const bar=()=>`<button class="nb-chip" type="button" id="subBack">‹ Serveurs</button>`;
 if(u.t==="st"){
  let d;try{d=await srv("nebula_streamer_page",{uid:u.uid})}catch(e){toast(e.message);return back()}
  const tw="https://www.twitch.tv/"+encodeURIComponent(d.twitch),L=d.links||{};
  el.innerHTML=`<div class="st-hero ${d.live?"live":""}">${bar()}<div class="st-id">${avHTML(d.avatar,d.name,"st-big")}<div><h2>${esc(d.name)}</h2><small>@${esc(d.pseudo||"")}${d.twitch==="sans_twitch"?"":" · twitch.tv/"+esc(d.twitch)}</small>${d.live?'<i class="st-live">● EN LIVE</i>':""}</div></div>
   ${d.cats&&d.cats.length?`<div class="st-cats">${d.cats.map(c=>`<i>${esc(c)}</i>`).join("")}</div>`:""}
   ${d.note?`<div class="st-note">📣 ${esc(d.note)}</div>`:""}${d.bio?`<p class="st-bio">${esc(d.bio)}</p>`:""}${d.schedule?`<p class="smalltxt">🗓️ ${esc(d.schedule)}</p>`:""}
   <div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn gold small" href="${tw}" target="_blank" rel="noopener noreferrer">▶ Twitch</a>${ST_LINKS.filter(([k])=>L[k]).map(([k,l])=>`<a class="btn small ghost" href="${esc(L[k])}" target="_blank" rel="noopener noreferrer">${l}</a>`).join("")}</div>
   <div class="row" style="gap:8px;flex-wrap:wrap">${d.server?'<button class="btn small ghost" type="button" id="stSrv">Son serveur ›</button>':""}${d.mine?'<button class="btn small ghost" type="button" id="stEdit">Modifier ma page</button>':""}</div></div>
   <div class="nb-panel"><h2>Sa console</h2>${con3(d.skin,d.slots,d.back,"mini")}</div>
   <div class="nb-panel"><h2>Ses cartouches <small class="smalltxt">${d.carts.length}</small></h2>${d.carts.length?`<div class="st-shelf">${d.carts.map(c=>`<button type="button" class="st-cart ${c.gold?"gold":""}" data-cc="${c.game_id}" data-g="${c.plat?2:c.gold?1:0}"><img src="${cartUrl(c.game_id,lux(c))}" alt="" loading="lazy">${c.plat?"<em>PLATINE</em>":c.gold?"<em>OR</em>":""}</button>`).join("")}</div><div class="st-plank"></div>`:'<p class="smalltxt">Pas encore de cartouche.</p>'}</div>
   <div class="nb-panel"><h2>Ses autocollants <small class="smalltxt">${(d.stickers||[]).length}/330</small></h2>${(d.stickers||[]).length?`<div class="nb-sgrid">${d.stickers.map(x=>`<button type="button" class="nb-sbtn" data-ss="${x.id}">${stickerEl(x.id)}${x.qty>1?`<b class="nb-qty">×${x.qty}</b>`:""}</button>`).join("")}</div>`:'<p class="smalltxt">Pas encore d’autocollant.</p>'}</div>`;
  hydrate3D(el);$("subBack").onclick=back;
  el.querySelectorAll("[data-cc]").forEach(b=>b.onclick=()=>openCart3D(+b.dataset.cc,{view:true,gold:b.dataset.g>"0",plat:b.dataset.g==="2"}));
  el.querySelectorAll("[data-ss]").forEach(b=>b.onclick=()=>openItem("sticker",+b.dataset.ss,{view:true}));
  const ss=$("stSrv");if(ss)ss.onclick=()=>{NB.sub=null;NB.srv={id:d.server,ch:null};renderServers()};
  const ed=$("stEdit");if(ed)ed.onclick=()=>{NB.sub={t:"mine"};renderServers()};
 }else if(u.t==="apply"){
  const st={avatar:null};
  el.innerHTML=`<div class="nb-panel sv-form">${bar()}<h2>Ta cartouche à ton nom</h2><p class="smalltxt">Présente-toi et colle le lien de ta chaîne (TikTok, YouTube, Twitch…). On lit chaque candidature.</p><p class="smalltxt"><b>Réservé aux 18 ans et plus.</b></p>${stFormHTML({},"apply")}<label id="ap18" style="display:flex;gap:12px;align-items:center;text-align:left;margin:14px 0 4px;font-size:15px;line-height:1.4"><input type="checkbox" id="ap18c" style="display:block!important;width:26px!important;height:26px!important;min-height:0!important;flex:none;margin:0!important"><span>J’ai 18 ans ou plus</span></label>
   <div class="row" style="gap:8px;margin-top:12px"><button class="btn gold" type="button" id="apS">Envoyer ma candidature</button></div></div>`;
  $("subBack").onclick=back;stPhotoHook(st);
  $("apS").onclick=async()=>{if(!$("ap18c").checked){toast("Le rôle d’ambassadeur est réservé aux 18 ans et plus.");return}const tw=$("fT").value.trim();try{const r=stFormRead(st.avatar);if(!tw&&!Object.keys(r.links).length){toast("Ajoute au moins un lien vers ta chaîne.");return}await srv("nebula_streamer_apply",{p_name:$("fN").value,p_twitch:tw||"sans_twitch",p_bio:r.bio,p_avatar:r.avatar,p_links:r.links,p_cats:r.cats});toast("Candidature envoyée !");back()}catch(e){toast(e.message.includes("check")?"Pseudo Twitch invalide (lettres, chiffres, _ ; 3 à 25).":e.message)}};
 }else if(u.t==="mine"){
  let my,pg;try{my=(await srv("nebula_my_streamer")).streamer;if(my)pg=await srv("nebula_streamer_page",{uid:my.user_id})}catch(e){}
  if(!my||!pg){toast("Tu n’es pas Ambassadeur.");return back()}
  const st={avatar:pg.avatar||null};
  el.innerHTML=`<div class="nb-panel sv-form">${bar()}<h2>Ma page Ambassadeur</h2><div id="meRef"></div>${stFormHTML(pg,"mine")}
   <div class="row" style="gap:8px;margin-top:12px"><button class="btn gold" type="button" id="meSave">Enregistrer</button><button class="btn ghost" type="button" id="meView">Voir ma page</button></div></div>`;
  $("subBack").onclick=back;stPhotoHook(st);$("meView").onclick=()=>{NB.sub={t:"st",uid:my.user_id};renderServers()};
  srv("nebula_my_ref").then(r=>{if(!r||!$("meRef"))return;const lk=location.origin+location.pathname+"?ref="+encodeURIComponent(r.code);$("meRef").innerHTML=`<div class="nb-panel" style="margin:10px 0"><h3 class="sv-h" style="margin:0 0 6px">🔗 Ton code parrain</h3><p class="smalltxt">Partage ce code ou ce lien à ta commu : chaque joueur qui s’inscrit avec compte pour toi.</p><div class="nb-field" style="text-align:center;font-weight:900;letter-spacing:.06em">${esc(r.code)}</div><div class="row" style="gap:8px;margin-top:8px"><button class="btn gold small" type="button" id="meCp">📋 Copier le lien</button></div><p class="smalltxt" style="margin-top:8px">👥 ${r.total} inscrit${r.total>1?"s":""} · ${r.actifs} actif${r.actifs>1?"s":""} (ont déjà joué)</p></div>`;$("meCp").onclick=()=>{try{navigator.clipboard.writeText(lk);toast("Lien copié !")}catch(e){toast(lk)}}}).catch(()=>{});
  $("meSave").onclick=async()=>{try{const r=stFormRead(st.avatar);await srv("nebula_streamer_update",{p_bio:r.bio,p_schedule:$("fS").value,p_note:$("fA").value,p_live:$("fL").checked,p_avatar:r.avatar,p_links:r.links,p_cats:r.cats});toast("Page enregistrée.");NB.sub={t:"st",uid:my.user_id};renderServers()}catch(e){toast(e.message)}};
 }else if(u.t==="apps"){
  let d=[];try{d=await srv("nebula_admin_streamer_apps")}catch(e){toast(e.message);return back()}
  el.innerHTML=`<div class="nb-panel sv-form">${bar()}<h2>Candidatures Ambassadeur</h2><div id="admRef"></div>${d.length?d.map(a=>`<div class="st-app" data-a="${a.id}"><div class="st-id" style="gap:10px">${avHTML(a.avatar,a.name,"st-big sm")}<div><b>${esc(a.name)}</b><small class="smalltxt" style="display:block">@${esc(a.pseudo)}${a.twitch==="sans_twitch"?"":" · twitch.tv/"+esc(a.twitch)}</small></div></div><p class="smalltxt">${esc(a.bio||"—")}</p>${(a.cats||[]).length?`<div class="st-cats">${a.cats.map(c=>`<i>${esc(c)}</i>`).join("")}</div>`:""}<p class="smalltxt">${Object.entries(a.links||{}).map(([k,v])=>`<a href="${esc(v)}" target="_blank" rel="noopener noreferrer" style="color:#ffd978">${esc(k)}</a>`).join(" · ")}</p><div class="row" style="gap:8px"><button class="btn gold small" type="button" data-ok>Accepter</button><button class="btn ghost small" type="button" data-no>Refuser</button></div></div>`).join(""):'<p class="smalltxt">Aucune candidature en attente.</p>'}</div>`;
  $("subBack").onclick=back;
  srv("nebula_admin_ref_board").then(b=>{const h=$("admRef");if(!h||!b.length)return;h.innerHTML=`<div class="nb-panel" style="margin:10px 0"><h3 class="sv-h" style="margin:0 0 6px">🏆 Classement parrainage</h3>${b.map((x,i)=>`<div class="row between" style="padding:4px 0"><span>${i+1}. <b>${esc(x.name)}</b> <small class="smalltxt">${esc(x.code)}</small></span><span>${x.actifs} actifs / ${x.total}</span></div>`).join("")}</div>`}).catch(()=>{});
  el.querySelectorAll(".st-app").forEach(r=>{const id=+r.dataset.a;
   r.querySelector("[data-ok]").onclick=async()=>{try{await srv("nebula_admin_streamer_review",{aid:id,approve:true});toast("Ambassadeur accepté, serveur créé.");renderSub()}catch(e){toast(e.message)}};
   r.querySelector("[data-no]").onclick=async()=>{const w=prompt("Motif du refus (facultatif)");if(w===null)return;try{await srv("nebula_admin_streamer_review",{aid:id,approve:false,why:w});renderSub()}catch(e){toast(e.message)}}})
 }
}
async function renderServer(id,chId){
 const el=$("nbServ");let o;
 try{o=await srv("nebula_server_open",{sid:id})}catch(e){toast(e.message);NB.srv=null;return renderServers()}
 const sv=o.server,chs=o.channels;let ch=chs.find(c=>c.id===chId)||chs[0];NB.srv={id,ch:ch&&ch.id,o};
 el.innerHTML=`<div class="sv-top" style="--c:${esc(sv.color)}"><button class="nb-chip" type="button" id="svBack">‹ Serveurs</button><div class="sv-head">${svIco(sv.emoji,sv.color,"big")}<div><h2>${esc(sv.name)}</h2><small>${KIND_LBL[sv.kind]} · 👥 ${sv.members}${sv.owner?" · par "+esc(sv.owner):""}</small></div></div>${sv.descr?`<p class="smalltxt">${esc(sv.descr)}</p>`:""}
  <div class="row" style="gap:8px">${NB.online?(sv.joined?'<button class="btn small ghost" type="button" id="svLeave">Quitter</button>':'<button class="btn gold small" type="button" id="svJoin">Rejoindre</button>'):'<small class="smalltxt">Connecte-toi dans Plus → Mon compte pour participer.</small>'}${o.can_manage?'<button class="btn small ghost" type="button" id="svMng">⚙ Gérer</button>':""}</div></div>
  <div class="nb-chips sv-chs">${chs.map(c=>`<button class="nb-chip ${ch&&c.id===ch.id?"on":""}" type="button" data-ch="${c.id}">${esc(c.icon)} ${esc(c.name)}</button>`).join("")}</div>
  <div class="sv-feed" id="svFeed"></div><div id="svSend"></div>`;
 $("svBack").onclick=()=>{NB.srv=null;renderServers()};
 const jn=$("svJoin");if(jn)jn.onclick=async()=>{try{await srv("nebula_server_join",{sid:id});toast("Serveur rejoint !");renderServer(id,ch&&ch.id)}catch(e){toast(e.message)}};
 const lv=$("svLeave");if(lv)lv.onclick=async()=>{try{await srv("nebula_server_leave",{sid:id});renderServer(id,ch&&ch.id)}catch(e){toast(e.message)}};
 const mg=$("svMng");if(mg)mg.onclick=()=>svForm(sv);
 el.querySelectorAll("[data-ch]").forEach(b=>b.onclick=()=>{NB.srv.ch=+b.dataset.ch;renderServer(id,+b.dataset.ch)});
 if(ch)loadMsgs(true)}
async function loadMsgs(first){
 const S0=NB.srv;if(!S0||!S0.ch)return;const feed=$("svFeed");if(!feed)return;
 let d=[];try{d=await srv("nebula_msg_list",{cid:S0.ch,lim:50})}catch(e){feed.innerHTML='<p class="smalltxt">Impossible de charger les messages.</p>';return}
 if(!NB.srv||NB.srv.ch!==S0.ch)return;
 const ch=S0.o.channels.find(c=>c.id===S0.ch),near=feed.scrollHeight-feed.scrollTop-feed.clientHeight<60;
 feed.innerHTML=d.length?d.map(m=>`<div class="sv-msg ${m.mine?"mine":""}"><div class="sv-mh"><b>${esc(m.pseudo)}</b>${m.owner?'<i class="sv-tag">STREAMER</i>':""}<small>${ago(m.at)}</small>${m.can_del&&NB.online?`<button type="button" data-md="${m.id}" aria-label="Supprimer">✕</button>`:""}</div><p>${esc(m.body)}</p></div>`).join(""):`<p class="smalltxt" style="padding:14px">${ch&&ch.kind==="board"?"Rien pour l’instant.":"Aucun message. Lance la discussion !"}</p>`;
 feed.querySelectorAll("[data-md]").forEach(b=>b.onclick=async()=>{try{await srv("nebula_msg_delete",{mid:+b.dataset.md});loadMsgs()}catch(e){toast(e.message)}});
 if(first||near)feed.scrollTop=feed.scrollHeight;
 const box=$("svSend");if(box&&(box.dataset.ch!==String(S0.ch)||first)){const o=S0.o,joined=o.server.joined,board=ch&&ch.kind==="board",can=NB.online&&(board?o.can_post_board:joined);
  box.dataset.ch=String(S0.ch);
  box.innerHTML=can?`<div class="nb-send"><input class="nb-field" maxlength="${board?600:300}" placeholder="${board?"Publier une annonce…":"Ton message…"}" autocomplete="off"><button class="btn gold small" type="button">Envoyer</button></div>`:`<p class="smalltxt sv-note">${!NB.online?"Connecte-toi pour écrire.":board?"Salon réservé à l’équipe du serveur.":"Rejoins le serveur pour écrire."}</p>`;
  const inp=box.querySelector("input");if(inp){const send=async()=>{const b=inp.value.trim();if(!b)return;inp.disabled=true;try{await srv("nebula_msg_send",{cid:S0.ch,body:b});inp.value="";inp.disabled=false;await loadMsgs(true);inp.focus()}catch(e){toast(e.message);inp.disabled=false}};box.querySelector("button").onclick=send;inp.onkeydown=e=>{if(e.key==="Enter")send()}}}
}
function svForm(sv){
 const el=$("nbServ"),n=sv||{name:"",emoji:"svg:rocket",color:"#7b3fe4",descr:"",kind:"community",owner:""};
 const cols=["#7b3fe4","#f0b73c","#ff4fa3","#35c4e8","#3ddc97","#ff7a3d","#e5484d","#4f6bff","#a3e635","#14b8a6","#f472b6","#64748b"];
 let col=n.color,ico=/^svg:/.test(n.emoji)?n.emoji:"svg:star";
 el.innerHTML=`<div class="nb-panel sv-form"><h2>${sv?"Gérer le serveur":"Créer mon serveur"}</h2>
  <div class="sv-prev"><span id="sfP"></span><b id="sfPN"></b></div>
  <label class="smalltxt">Nom (le titre s’affiche sous l’icône)</label><input class="nb-field" id="sfN" maxlength="32" value="${esc(n.name)}" placeholder="Mon super serveur">
  <label class="smalltxt">Logo</label><div class="sv-icons">${Object.keys(SVG_I).map(k=>`<button type="button" class="sv-ib" data-i="svg:${k}">${svIco("svg:"+k,"#3a2a6a","sm")}</button>`).join("")}</div>
  <label class="smalltxt">Couleur</label><div class="sv-cols">${cols.map(c=>`<button type="button" class="sv-col" data-c="${c}" style="background:${c}"></button>`).join("")}<input type="color" id="sfCC" value="${esc(col)}" class="sv-cc" aria-label="Couleur perso"></div>
  <label class="smalltxt">Description</label><input class="nb-field" id="sfD" maxlength="140" value="${esc(n.descr)}" placeholder="De quoi on parle ici ?">
  ${NB.isAdmin?`<label class="smalltxt">Type (admin)</label><select class="nb-field" id="sfK"><option value="community">Communauté</option><option value="streamer">Streamer (Lives + Événements)</option><option value="official">Officiel (Annonces)</option></select><label class="smalltxt">Streamer responsable (pseudo, facultatif)</label><input class="nb-field" id="sfO" value="${esc(n.owner||"")}" placeholder="Pseudo du joueur">`:""}
  <div class="row" style="gap:8px;margin-top:10px"><button class="btn gold" type="button" id="sfS">${sv?"Enregistrer":"Créer"}</button><button class="btn ghost" type="button" id="sfC">Annuler</button>${sv?'<button class="btn ghost small" type="button" id="sfX" style="margin-left:auto;color:#ff8a8a">Supprimer</button>':""}</div></div>`;
 const k=$("sfK");if(k)k.value=n.kind;
 const draw=()=>{$("sfP").innerHTML=svIco(ico,col,"tile");$("sfPN").textContent=$("sfN").value||"Nom du serveur";el.querySelectorAll(".sv-ib").forEach(b=>b.classList.toggle("on",b.dataset.i===ico));el.querySelectorAll(".sv-col").forEach(b=>b.classList.toggle("on",b.dataset.c===col))};
 el.querySelectorAll(".sv-ib").forEach(b=>b.onclick=()=>{ico=b.dataset.i;draw()});
 el.querySelectorAll(".sv-col").forEach(b=>b.onclick=()=>{col=b.dataset.c;$("sfCC").value=col;draw()});
 $("sfCC").oninput=e=>{col=e.target.value;draw()};$("sfN").oninput=draw;draw();
 $("sfC").onclick=()=>{if(sv)renderServer(sv.id);else renderServers()};
 $("sfS").onclick=async()=>{try{let id;
  if(NB.isAdmin)id=await srv("nebula_admin_server_save",{sid:sv?sv.id:null,p_name:$("sfN").value,p_emoji:ico,p_color:col,p_descr:$("sfD").value,p_kind:$("sfK").value,p_owner:$("sfO").value});
  else if(sv){await srv("nebula_server_update",{sid:sv.id,p_name:$("sfN").value,p_emoji:ico,p_color:col,p_descr:$("sfD").value});id=sv.id}
  else id=await srv("nebula_server_create",{p_name:$("sfN").value,p_emoji:ico,p_color:col,p_descr:$("sfD").value});
  toast(sv?"Serveur enregistré.":"Serveur créé !");NB.srv={id,ch:null};renderServers()}catch(e){toast(e.message)}};
 const x=$("sfX");if(x)x.onclick=async()=>{if(!await nbAsk("Supprimer ce serveur et tous ses messages ?"))return;try{await srv(NB.isAdmin?"nebula_admin_server_delete":"nebula_server_delete_own",{sid:sv.id});toast("Serveur supprimé.");NB.srv=null;renderServers()}catch(e){toast(e.message)}};
}

async function adminClaim(){const c=prompt("Code admin Nebula");if(!c)return;try{await srv("nebula_admin_claim",{code:c.trim().toUpperCase()});NB.isAdmin=true;toast("Admin Nebula activé. ")}catch(e){toast(e.message)}}
window.nbAdminClaim=function(){location.href="admin.html"};
window.nbBack=function(){
 if(NB.cur==="trades"&&(NB.sub||NB.srv)){if(NB.sub)NB.sub=null;else NB.srv=null;return renderServers()}
 NB.hist.length=0;document.body.classList.remove("nb-plus");var _pl=$("nbPlus");if(_pl)_pl.classList.remove("open");go("home")};
setInterval(()=>{const v=$("trades");if(NB.srv&&NB.srv.ch&&NB.tab==="serv"&&v&&v.classList.contains("active")&&!document.hidden&&!document.activeElement?.matches?.(".sv-feed *"))loadMsgs()},5000);

/* ---------- doubles, amis, échanges ---------- */
const qtyOf=id=>{const it=(S().items||[]).find(i=>i.kind==="sticker"&&i.id===id);return it?(it.qty||1):0};
const cspares=()=>(S().carts||[]).filter(c=>(c.qty||1)>1).map(c=>({id:c.game_id,q:(c.qty||1)-1}));
const spares=()=>(S().items||[]).filter(i=>i.kind==="sticker"&&(i.qty||1)>1).map(i=>({id:i.id,q:(i.qty||1)-1})).sort((a,b)=>TIER(b.id)-TIER(a.id)||a.id-b.id);
const stImg=(id,sz)=>`<span class="nb-timg" style="width:${sz||60}px">${stickerEl(id)}<small style="color:${TCOL[TIER(id)]}">${TN[TIER(id)]}</small></span>`;
function renderDoubles(){
 const el=$("nbDoubles");if(!el)return;const sp=spares(),cs=cspares(),fz=[0,1,2,3,4].filter(t=>cs.filter(x=>RAR[x.id-1]===t).reduce((a,x)=>a+x.q,0)>=4),tot=sp.reduce((a,x)=>a+x.q*dustOf(x.id),0);
 el.innerHTML=`<div class="nb-panel"><h2>Mes doubles</h2><span class="smalltxt">Garde-les pour échanger avec tes amis (Plus → Amis), ou recycle-les en poussière ✦.</span>${sp.length?`<div class="nb-sgrid">${sp.map(x=>`<button class="nb-sbtn" data-rc="${x.id}" type="button">${stickerEl(x.id)}<small style="color:${TCOL[TIER(x.id)]}">×${x.q} · ${dustOf(x.id)} ✦</small></button>`).join("")}</div><button class="btn" id="nbRcAll" type="button" style="margin-top:10px">Tout recycler (+${tot} ✦)</button>`:cs.length?"":'<p class="smalltxt" style="margin-top:8px">Aucun double pour l’instant.</p>'}${cs.length?`<h3 class="sv-h" style="margin-top:12px">Cartouches en double</h3><div class="nb-dbl">${cs.map(x=>`<button data-rcc="${x.id}" type="button"><i>x${x.q}</i><img src="${cartSrc(x.id)}" alt=""><b>${esc((NEB20[x.id-1]||["Cartouche"])[0])}</b><span>+30 ✦</span></button>`).join("")}</div><p class="smalltxt">Touche une cartouche pour la recycler, ou vends-la dans Plus → Amis → Marché.</p>${fz.length?`<h3 class="sv-h" style="margin-top:12px">⚡ Fusion</h3><p class="smalltxt">4 doubles de même rareté → 1 cartouche de rareté supérieure (déjà possédée ou non).</p>${fz.map(t=>`<button class="btn gold" type="button" data-fz="${t}" style="margin-top:6px">⚡ Fusionner (${rarity[t].name} → ${rarity[t+1].name})</button>`).join("")}`:""}`:""}</div>`;
 el.querySelectorAll("[data-fz]").forEach(b=>b.onclick=()=>openFuse());
 el.querySelectorAll("[data-rcc]").forEach(b=>b.onclick=async()=>{const id=+b.dataset.rcc;if(!await nbAsk("Recycler 1 exemplaire contre 30 ✦ ?"))return;try{await B().recycleCart(id);toast("+30 ✦");await NB.refresh()}catch(e){toast(e.message)}});
 el.querySelectorAll("[data-rc]").forEach(b=>b.onclick=async()=>{const id=+b.dataset.rc;if(!await nbAsk("Recycler 1 exemplaire contre "+dustOf(id)+" ✦ ?"))return;try{await B().recycle(id,false);toast("+"+dustOf(id)+" ✦");await NB.refresh()}catch(e){toast(e.message)}});
 const all=$("nbRcAll");if(all)all.onclick=async()=>{if(!await nbAsk("Recycler tous tes doubles contre "+tot+" ✦ ?"))return;try{await B().recycleAll();toast("+"+tot+" ✦");await NB.refresh()}catch(e){toast(e.message)}};
}
async function renderFriends(){
 const el=$("nbFriends");if(!el)return;
 if(!NB.online){el.innerHTML=`<div class="nb-panel"><h2>Amis</h2><p class="smalltxt">${NB.sb?"Il te faut un compte (gratuit) pour ajouter des amis et échanger des stickers.":"Les amis demandent une connexion internet."}</p>${NB.sb?LOGB:""}</div>`;return}
 el.innerHTML='<div class="nb-panel">Chargement…</div>';
 let fl,tl,ct;try{[fl,tl,ct]=await Promise.all([O.rpc("nebula_friend_list"),O.rpc("nebula_trade_list"),O.rpc("nebula_ctrade_list")])}catch(e){el.innerHTML='<div class="nb-panel"><p class="smalltxt">Impossible de charger les amis.</p></div>';return}
 const cImg=id=>`<img class="ct-img" src="${cartUrl(id,false)}" alt="">`;
 const ctRow=(t,mine)=>`<div class="nb-tr ct-tr" data-ct="${t.id}"><div class="nb-trwho"><b>${esc(t.pseudo)}</b> ${mine?"(offre envoyée)":"te propose"}</div><div class="nb-trimgs">${cImg(t.give)}<span class="nb-arr">⇄</span>${cImg(t.want)}</div><p class="nb-sub" style="margin:4px 0 8px">${mine?"Tu donnes la première, tu reçois la seconde.":"Tu reçois la première, tu donnes la seconde."}</p><div class="nb-hcbar">${mine?'<button class="btn small" data-cc2 type="button">Annuler</button>':'<button class="btn gold small" data-ca type="button">Accepter</button><button class="btn small" data-cr type="button">Refuser</button>'}</div></div>`;
 const trRow=(t,mine)=>`<div class="nb-tr" data-t="${t.id}"><div class="nb-trwho"><b>${esc(t.pseudo)}</b> ${mine?"(offre envoyée)":"te propose"}</div><div class="nb-trimgs">${stImg(mine?t.give:t.give,64)}<span class="nb-arr">⇄</span>${stImg(t.want,64)}</div><p class="nb-sub" style="margin:4px 0 8px">${mine?"Tu donnes le premier, tu reçois le second.":"Tu reçois le premier, tu donnes le second."}</p><div class="nb-hcbar">${mine?'<button class="btn small" data-tc type="button">Annuler</button>':'<button class="btn gold small" data-ta type="button">Accepter</button><button class="btn small" data-tr type="button">Refuser</button>'}</div></div>`;
 el.innerHTML=`<div class="nb-panel"><h2>Ajouter un ami</h2><div class="nb-send"><input class="nb-field" id="frQ" maxlength="20" placeholder="Pseudo de ton ami" autocomplete="off"><button class="btn gold small" id="frAdd" type="button">Ajouter</button></div></div>
 ${fl.incoming.length?`<div class="nb-panel"><h2>Demandes d’amis</h2>${fl.incoming.map(f=>`<div class="nb-fr" data-f="${f.id}"><b>${esc(f.pseudo)}</b><span><button class="btn gold small" data-fa type="button">Accepter</button> <button class="btn small" data-fd type="button">Refuser</button></span></div>`).join("")}</div>`:""}
 ${ct.incoming.length?`<div class="nb-panel"><h2>Cartouches reçues</h2>${ct.incoming.map(t=>ctRow(t,false)).join("")}</div>`:""}
 ${ct.outgoing.length?`<div class="nb-panel"><h2>Mes offres de cartouches</h2>${ct.outgoing.map(t=>ctRow(t,true)).join("")}</div>`:""}
 ${tl.incoming.length?`<div class="nb-panel"><h2>Offres reçues</h2>${tl.incoming.map(t=>trRow(t,false)).join("")}</div>`:""}
 ${tl.outgoing.length?`<div class="nb-panel"><h2>Mes offres en attente</h2>${tl.outgoing.map(t=>trRow(t,true)).join("")}</div>`:""}
 <div class="nb-panel"><h2>Mes amis</h2>${fl.friends.length?`<div class="nb-chips">${fl.friends.map(f=>`<button class="nb-chip" data-v="${esc(f.pseudo)}" type="button">${esc(f.pseudo)}</button>`).join("")}</div><p class="nb-sub">Touche un ami pour voir sa console et ses stickers, puis lui proposer un échange.</p>`:'<p class="smalltxt">Pas encore d’amis. Ajoute-en avec leur pseudo, ou depuis une publication du Salon.</p>'}${fl.outgoing.length?`<p class="nb-sub">En attente : ${fl.outgoing.map(f=>esc(f.pseudo)).join(", ")}</p>`:""}</div>
 <div id="nbFv"></div>`;
 $("frAdd").onclick=async()=>{const q=$("frQ").value.trim();if(q.length<2)return;try{await O.rpc("nebula_friend_request",{pseudo:q});toast("Demande envoyée.");renderFriends()}catch(e){toast(e.message)}};
 el.querySelectorAll("[data-f]").forEach(r=>{const id=+r.dataset.f;r.querySelector("[data-fa]").onclick=async()=>{try{await O.rpc("nebula_friend_respond",{fid:id,accept:true});renderFriends()}catch(e){toast(e.message)}};r.querySelector("[data-fd]").onclick=async()=>{try{await O.rpc("nebula_friend_respond",{fid:id,accept:false});renderFriends()}catch(e){toast(e.message)}}});
 el.querySelectorAll(".nb-tr").forEach(r=>{const id=+r.dataset.t;const ok=async(acc)=>{try{const x=await O.rpc("nebula_trade_respond",{tid:id,accept:acc});if(acc&&x&&x.ok)toast("Échange fait !");else if(x&&x.msg)toast(x.msg);await NB.refresh();renderFriends()}catch(e){toast(e.message)}};
  const a=r.querySelector("[data-ta]");if(a)a.onclick=()=>ok(true);const d=r.querySelector("[data-tr]");if(d)d.onclick=()=>ok(false);
  const c=r.querySelector("[data-tc]");if(c)c.onclick=async()=>{try{await O.rpc("nebula_trade_cancel",{tid:id});renderFriends()}catch(e){toast(e.message)}}});
 el.querySelectorAll(".ct-tr").forEach(r=>{const id=+r.dataset.ct;const ok=async(acc)=>{try{const x=await O.rpc("nebula_ctrade_respond",{tid:id,accept:acc});if(acc&&x&&x.ok)toast("Échange de cartouches fait !");else if(x&&x.msg)toast(x.msg);await NB.refresh();renderFriends()}catch(e){toast(e.message)}};
  const a=r.querySelector("[data-ca]");if(a)a.onclick=()=>ok(true);const d=r.querySelector("[data-cr]");if(d)d.onclick=()=>ok(false);
  const c=r.querySelector("[data-cc2]");if(c)c.onclick=async()=>{try{await O.rpc("nebula_ctrade_cancel",{tid:id});renderFriends()}catch(e){toast(e.message)}}});
 el.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>openFriend(b.dataset.v));
 if(NB.openFriend){const n=NB.openFriend;NB.openFriend=null;openFriend(n)}
}
async function openFriend(pseudo){
 const box=$("nbFv");if(!box)return;box.innerHTML='<div class="nb-panel">Chargement…</div>';
 let v;try{v=await O.rpc("nebula_friend_view",{pseudo})}catch(e){box.innerHTML=`<div class="nb-panel"><p class="smalltxt">${esc(e.message)}</p></div>`;return}
 NB.fv={pseudo:v.pseudo,want:null,give:null,cw:null,cg:null};
 const myC=(S().carts||[]).map(c=>({id:c.game_id,gold:!!(c.gold||c.is_gold)})),myIds=new Set(myC.map(c=>c.id)),fC=(v.carts||[]).map(c=>({id:c.game_id,gold:!!c.gold})),fIds=new Set(fC.map(c=>c.id));
 const cWant=fC.filter(c=>!c.gold&&!myIds.has(c.id)),cGive=myC.filter(c=>!c.gold&&!fIds.has(c.id));
 const fs=v.stickers||[],fsp=fs.filter(x=>x.qty>1),fown=new Set(fs.map(x=>x.id)),mine=spares();
 const cImg=id=>`<img class="ct-img" src="${cartUrl(id,false)}" alt="">`;
 const draw=()=>{const F=NB.fv,sum=F.want!=null&&F.give!=null?`<div class="nb-tr"><div class="nb-trimgs">${stImg(F.give,70)}<span class="nb-arr">⇄</span>${stImg(F.want,70)}</div><p class="nb-sub" style="margin:4px 0 8px">Tu donnes le premier, tu reçois le second.</p><button class="btn gold" id="fvGo" type="button">Proposer l’échange à ${esc(v.pseudo)}</button></div>`:`<p class="nb-sub">Choisis un sticker en double chez ${esc(v.pseudo)}, puis un de tes doubles à lui donner.</p>`;
  box.innerHTML=`<div class="nb-panel nb-vit"><div class="row between"><h2>${esc(v.pseudo)}</h2><span class="smalltxt">${fs.length} stickers · ${(v.carts||[]).length} cartouches</span></div>${con3(v.skin,v.slots,v.back,"mini")}
   <h3 class="nb-h3">🎮 Échanger des cartouches</h3>${F.cw!=null&&F.cg!=null?`<div class="nb-tr"><div class="nb-trimgs">${cImg(F.cg)}<span class="nb-arr">⇄</span>${cImg(F.cw)}</div><p class="nb-sub" style="margin:4px 0 8px">Tu donnes la première, tu reçois la seconde. Vous gagnez chacun un nouveau jeu.</p><button class="btn gold" id="fvCGo" type="button">Proposer l’échange à ${esc(v.pseudo)}</button></div>`:""}
   <p class="nb-sub">Sa cartouche que tu n’as pas :</p>${cWant.length?`<div class="ct-grid">${cWant.map(c=>`<button class="ct-b ${F.cw===c.id?"sel":""}" data-cw="${c.id}" type="button">${cImg(c.id)}</button>`).join("")}</div>`:'<p class="smalltxt">Rien à lui prendre (il n’a pas de cartouche que tu n’as pas).</p>'}
   <p class="nb-sub">Ta cartouche que lui n’a pas :</p>${cGive.length?`<div class="ct-grid">${cGive.map(c=>`<button class="ct-b ${F.cg===c.id?"sel":""}" data-cg="${c.id}" type="button">${cImg(c.id)}</button>`).join("")}</div>`:'<p class="smalltxt">Rien à lui donner pour l’instant.</p>'}
   <p class="smalltxt">Les cartouches Or ne s’échangent pas.</p>
   <h3 class="nb-h3">Ses doubles (ce que tu peux demander)</h3>${fsp.length?`<div class="nb-sgrid">${fsp.map(x=>`<button class="nb-sbtn ${F.want===x.id?"sel":""}" data-w="${x.id}" type="button">${stickerEl(x.id)}<small style="color:${qtyOf(x.id)?"#8b7aa8":"#1fa85a"}">${qtyOf(x.id)?"tu l’as":"NOUVEAU"} · ${TN[TIER(x.id)]}</small></button>`).join("")}</div>`:'<p class="smalltxt">Aucun double chez lui pour l’instant.</p>'}
   <h3 class="nb-h3">Tes doubles (ce que tu peux donner)</h3>${mine.length?`<div class="nb-sgrid">${mine.map(x=>`<button class="nb-sbtn ${F.give===x.id?"sel":""}" data-g="${x.id}" type="button">${stickerEl(x.id)}<small style="color:${fown.has(x.id)?"#8b7aa8":"#1fa85a"}">${fown.has(x.id)?"il l’a":"NOUVEAU pour lui"} · ${TN[TIER(x.id)]}</small></button>`).join("")}</div>`:'<p class="smalltxt">Tu n’as pas de double à donner pour l’instant.</p>'}
   ${sum}<div class="nb-hcbar"><button class="btn small" id="fvDel" type="button">Retirer des amis</button></div></div>`;
  hydrate3D(box);box.querySelectorAll("[data-cw]").forEach(b=>b.onclick=()=>{F.cw=+b.dataset.cw;draw()});box.querySelectorAll("[data-cg]").forEach(b=>b.onclick=()=>{F.cg=+b.dataset.cg;draw()});
  const cgo=$("fvCGo");if(cgo)cgo.onclick=async()=>{cgo.disabled=true;try{await O.rpc("nebula_ctrade_propose",{to_pseudo:v.pseudo,give:F.cg,want:F.cw});toast("Offre envoyée à "+v.pseudo+".");renderFriends()}catch(e){toast(e.message);cgo.disabled=false}};
  box.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{F.want=+b.dataset.w;draw()});box.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{F.give=+b.dataset.g;draw()});
  const go2=$("fvGo");if(go2)go2.onclick=async()=>{go2.disabled=true;try{await O.rpc("nebula_trade_propose",{to_pseudo:v.pseudo,give:F.give,want:F.want});toast("Offre envoyée à "+v.pseudo+".");renderFriends()}catch(e){toast(e.message);go2.disabled=false}};
  $("fvDel").onclick=async()=>{if(!await nbAsk("Retirer "+v.pseudo+" de tes amis ?"))return;try{const fl=await O.rpc("nebula_friend_list"),f=fl.friends.find(x=>x.pseudo===v.pseudo);if(f)await O.rpc("nebula_friend_remove",{fid:f.id});renderFriends()}catch(e){toast(e.message)}}};
 draw();box.scrollIntoView({behavior:"smooth",block:"start"});
}


/* ---------- console en 3D : tourne-la avec le doigt ---------- */
function open3D(){const p=S().player;let ov=$("nb3d");if(ov)ov.remove();ov=document.createElement("div");ov.id="nb3d";ov.className="nb3d";
 ov.innerHTML=`<button class="nb3-x" type="button" id="nb3X">×</button>${con3(p.console_skin,p.sticker_slots,p.sticker_back,"big")}<div class="nb3-shadow"></div><p class="nb3-hint">Glisse pour la faire tourner</p><div class="nb3-bar"><button class="btn small" type="button" id="nb3F">Face</button><button class="btn small" type="button" id="nb3B">Dos</button></div>`;
 document.body.appendChild(ov);document.body.classList.add("nb-lock");
 const h=ov.querySelector(".nb3m");const st=mount3(h,C3.get(+h.dataset.k),{mini:false,ry0:-24,spin:18});
 $("nb3F").onclick=()=>st.to(0,-6);$("nb3B").onclick=()=>st.to(180,-6);
 $("nb3X").onclick=()=>{A3.delete(st);ov.remove();document.body.classList.remove("nb-lock")}}

/* ---------- photo de la console ---------- */
function loadImg(src){return new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src})}
async function nbPhoto(){
 try{const p=S().player,W=1752,H=820,PAD=60,cv=document.createElement("canvas");cv.width=W+PAD*2;cv.height=H+PAD*2+40;const x=cv.getContext("2d");
  const bg=x.createRadialGradient(cv.width/2,cv.height/2,50,cv.width/2,cv.height/2,cv.width*.6);bg.addColorStop(0,"#2b1362");bg.addColorStop(1,"#0b0516");x.fillStyle=bg;x.fillRect(0,0,cv.width,cv.height);
  for(let i=0;i<90;i++){x.fillStyle=i%5?"rgba(255,255,255,.6)":"rgba(255,217,120,.8)";const r=(i*37%3)+1;x.fillRect((i*271)%cv.width,(i*173)%cv.height,r,r)}
  const con=await loadImg("assets/console-open.svg");
  if(p.console_skin)x.filter=skinFilter(p.console_skin);
  x.drawImage(con,PAD,PAD,W,H);x.filter="none";
  const sx=PAD+W*.269,sy=PAD+H*.206,sw=W*.467,sh=H*.588;
  x.save();x.beginPath();x.rect(sx,sy,sw,sh);x.clip();x.fillStyle="#0b0516";x.fillRect(sx,sy,sw,sh);
  const g=games.find(v=>v.id===pcInserted);
  if(g){const im=await loadImg(cartSrc(g.id,isGold(g.id)));const ih=sh*.78,iw=ih*120/140;x.drawImage(im,sx+sw/2-iw/2,sy+sh*.04,iw,ih);x.fillStyle="#ffd978";x.font="800 46px Arial,sans-serif";x.textAlign="center";x.fillText(g.name,sx+sw/2,sy+sh*.93)}
  else{x.fillStyle="#ffd978";x.font="900 120px Arial,sans-serif";x.textAlign="center";x.fillText("PoP",sx+sw/2,sy+sh*.52);x.fillStyle="#c9b2ff";x.font="700 40px Arial,sans-serif";x.fillText("N E B U L A",sx+sw/2,sy+sh*.68)}
  x.restore();
  x.save();x.beginPath();(()=>{const b=BODY,X=v=>PAD+W*v,Y=v=>PAD+H*v;x.moveTo(X(b.x0+b.rx),Y(b.y0));x.lineTo(X(b.x1-b.rx),Y(b.y0));x.ellipse(X(b.x1-b.rx),Y(b.y0+b.ry),W*b.rx,H*b.ry,0,-Math.PI/2,0);x.lineTo(X(b.x1),Y(b.y1-b.ry));x.ellipse(X(b.x1-b.rx),Y(b.y1-b.ry),W*b.rx,H*b.ry,0,0,Math.PI/2);x.lineTo(X(b.x0+b.rx),Y(b.y1));x.ellipse(X(b.x0+b.rx),Y(b.y1-b.ry),W*b.rx,H*b.ry,0,Math.PI/2,Math.PI);x.lineTo(X(b.x0),Y(b.y0+b.ry));x.ellipse(X(b.x0+b.rx),Y(b.y0+b.ry),W*b.rx,H*b.ry,0,Math.PI,Math.PI*1.5);x.closePath()})();ZN.forEach(z=>{if(z.t==="r")x.rect(PAD+W*z.x0/100,PAD+H*z.y0/100,W*(z.x1-z.x0)/100,H*(z.y1-z.y0)/100);else{x.moveTo(PAD+W*(z.cx+z.rx)/100,PAD+H*z.cy/100);x.ellipse(PAD+W*z.cx/100,PAD+H*z.cy/100,W*z.rx/100,H*z.ry/100,0,0,Math.PI*2)}});x.clip("evenodd");
  for(const n of layout(p.sticker_slots)){const d=W*BASEW/100*n.s,cx=PAD+W*n.x/100,cy=PAD+H*n.y/100;const im=await loadImg("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(NBST.svg(n.id).replace("<svg ",'<svg width="512" height="512" ')));x.save();x.translate(cx,cy);x.rotate(n.r*Math.PI/180);x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=14;x.shadowOffsetY=5;x.drawImage(im,-d/2,-d/2,d,d);x.restore()}
  x.restore();
  x.textAlign="right";x.fillStyle="rgba(255,217,120,.85)";x.font="800 34px Arial,sans-serif";x.fillText("PoP NEBULA"+(NB.pseudo?"  ·  "+NB.pseudo:""),cv.width-PAD,cv.height-24);
  const blob=await new Promise(r=>cv.toBlob(r,"image/png"));const file=new File([blob],"ma-console-pop-nebula.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:"Ma console PoP Nebula"});return}catch(e){if(e&&e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=file.name;document.body.appendChild(a);a.click();a.remove();toast("Photo enregistrée.");
 }catch(e){toast("Photo impossible : "+(e&&e.message||e))}
}
window.nbPhoto=nbPhoto;
/* ---------- mode Légende (cartouches Or) ---------- */
const _core=window.pcRefreshScreenCore;
window.pcRefreshScreenCore=function(){_core();const sc=$("pcScreen");if(!sc||!pcInserted)return;sc.classList.remove("leg");const c=cartOwned(pcInserted);
 if(c&&c.gold&&!sc.querySelector(".pc-legend")){const b=document.createElement("button");b.type="button";b.className="pc-play pc-legend";sc.classList.add("leg");b.textContent="★ MODE LÉGENDE";b.onclick=()=>{NB._nextLeg=true;startGame(pcInserted)};const pl=sc.querySelector(".pc-play");if(pl)pl.after(b);else sc.appendChild(b)}};
const _sg=window.startGame;window.startGame=function(id){NB.legend=!!NB._nextLeg;NB._nextLeg=false;if(NB.legend)toast("Mode Légende : plus dur, score au classement Légende.");return _sg(id)};
const _rd=window.renderDock;window.renderDock=function(){_rd();document.querySelectorAll("#dockList .pc-cart[data-id]").forEach(e=>{const c=cartOwned(+e.dataset.id);e.classList.toggle("nb-gold",!!(c&&c.gold));e.classList.toggle("nb-plat",!!(c&&c.plat))})};
/* ---------- classement + vitrines ---------- */
async function renderRank(){
 const el=$("nbRank");if(!el)return;
 const sel=NB.rankGame||1,lm=NB.rankMode||"normal";
 el.innerHTML=`<div class="nb-panel"><h2>Classement</h2><span class="smalltxt">Pseudos uniquement · scores contrôlés par le serveur</span>
  <div class="nb-chips"><button class="nb-chip ${lm==="normal"?"on":""}" data-m="normal" type="button">Normal</button><button class="nb-chip ${lm==="legend"?"on":""}" data-m="legend" type="button">★ Légende (Or)</button></div><select class="nb-field" id="nbRg">${NEB20.map((g,i)=>`<option value="${i+1}" ${sel===i+1?"selected":""}>${esc(g[0])}</option>`).join("")}</select><ol class="nb-lb" id="nbLb"><li><span>Chargement…</span></li></ol></div>
  <div class="nb-panel"><h2>Chercher une vitrine</h2><input class="nb-field" id="nbQ" placeholder="Pseudo…" autocomplete="off"><div id="nbQr" class="nb-chips"></div></div><div id="nbVit"></div>`;
 $("nbRg").onchange=e=>{NB.rankGame=+e.target.value;renderRank()};el.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{NB.rankMode=b.dataset.m;renderRank()});
 const lb=$("nbLb");
 if(!NB.sb){lb.innerHTML='<li><span>Classement indisponible hors ligne.</span></li>'}
 else try{const rows=await NB.sb.rpc("nebula_leaderboard",{game:sel,mode:lm});const d=rows.data||[];
  lb.innerHTML=d.length?d.map(r=>`<li data-p="${esc(r.pseudo)}"><span>${esc(r.pseudo)}</span><b>${r.score}</b></li>`).join(""):'<li><span>Personne pour l’instant. Sois le premier !</span></li>';
  lb.querySelectorAll("li[data-p]").forEach(li=>li.onclick=()=>showVitrine(li.dataset.p))}catch(e){lb.innerHTML='<li><span>Erreur de chargement.</span></li>'}
 let t;$("nbQ").oninput=e=>{clearTimeout(t);const q=e.target.value.trim();t=setTimeout(async()=>{if(!NB.sb||q.length<2){$("nbQr").innerHTML="";return}
  const r=await NB.sb.rpc("nebula_search",{q});$("nbQr").innerHTML=(r.data||[]).map(p=>`<button class="nb-chip" type="button" data-p="${esc(p)}">${esc(p)}</button>`).join("")||'<span class="smalltxt">Aucun joueur.</span>';
  $("nbQr").querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>showVitrine(b.dataset.p))},250)};
}
async function showVitrine(pseudo){
 const box=$("nbVit");if(!box)return;box.innerHTML='<div class="nb-panel">Chargement…</div>';
 let v;try{const r=await NB.sb.rpc("nebula_vitrine",{pseudo});v=r.data}catch(e){}
 if(!v||!v.found){box.innerHTML='<div class="nb-panel"><p class="smalltxt">Vitrine introuvable.</p></div>';return}
 if(v.hidden){box.innerHTML=`<div class="nb-panel"><h2>${esc(v.pseudo)}</h2><p class="smalltxt">Ce joueur a masqué sa vitrine.</p></div>`;return}
 const golds=v.carts.filter(c=>c.gold);
 box.innerHTML=`<div class="nb-panel nb-vit"><h2>${esc(v.pseudo)}</h2><span class="nb-titre">${titreDe(v.gold)}</span>${con3(v.skin,v.slots,v.back,"mini")}
  <div class="stats" style="margin-top:12px"><div class="stat"><b>${v.carts.length}</b><small>CARTOUCHES</small></div><div class="stat"><b>${v.collectibles}</b><small>OBJETS</small></div><div class="stat"><b>${v.gold}</b><small>OR</small></div></div>
  <div class="nb-golds">${golds.length?golds.map(c=>`<div class="cartimg nb-gold"><img src="${cartSrc(c.game_id,lux(c)||true)}" alt="${esc(NEB20[c.game_id-1][0])}"></div>`).join(""):'<span class="smalltxt">Pas encore de cartouche Or.</span>'}</div>
  <div class="nb-golds">${v.carts.filter(c=>!c.gold).map(c=>`<div class="cartimg"><img src="${cartSrc(c.game_id)}" alt="" style="width:40px"></div>`).join("")}</div>
  ${NB.online&&v.pseudo!==NB.pseudo?'<button class="btn small" type="button" id="nbRep">Signaler</button>':""}</div>`;
hydrate3D(box);box.scrollIntoView({behavior:"smooth",block:"start"});
 const rb=$("nbRep");if(rb)rb.onclick=async()=>{const r=prompt("Pourquoi signaler ce joueur ? (pseudo, vitrine…)");if(r===null)return;try{await O.rpc("nebula_report",{target:v.pseudo,reason:r});toast("Signalement envoyé. Merci.")}catch(e){toast(e.message)}};
}
/* ---------- accueil + rendu global ---------- */

const BADGES=[["🚀","Premier pas",()=>(S().carts||[]).length>=1,"1 cartouche"],["📼","Dock plein",()=>(S().carts||[]).length>=8,"8 cartouches"],["🏆","Cartouche Or",()=>goldCount()>=1,"1 cartouche Or"],["✨","Pro du sticker",()=>stickCount()>=50,"50 stickers"],["🎨","Collectionneur fou",()=>stickCount()>=150,"150 stickers"],["💎","Légendaire",()=>(S().items||[]).some(i=>i.kind==="sticker"&&TIER(i.id)>=3),"un sticker légendaire"],["🌌","Maître Nebula",()=>(S().carts||[]).length>=NCART,"toutes les cartouches"],["🤝","Sociable",()=>NB.online,"te connecter"]];
function renderHero(){
 const el=$("nbHero");if(!el||!NB.S)return;const p=S().player,carts=(S().carts||[]).length,st=stickCount(),col=(S().items||[]).filter(i=>i.kind==="collectible").length,gold=goldCount();
 const xp=carts*12+st*3+col*6+gold*60,lv=1+Math.floor(Math.sqrt(xp/10)),lo=Math.pow(lv-1,2)*10,hi=Math.pow(lv,2)*10,pc=Math.round(100*(xp-lo)/(hi-lo));
 const name=NB.pseudo||(typeof state==="object"&&state.name)||"Joueur",first=layout(p.sticker_slots)[0]||layoutB(p.sticker_back)[0];
 const av=first?NBST.svg(first.id):`<span>${esc(name.trim().charAt(0).toUpperCase()||"?")}</span>`;
 const un=BADGES.filter(b=>b[2]()).length;
 const plat=(S().carts||[]).filter(c=>c.plat).length,T=[["c1","27",carts,"","Cartouches","album"],["c2","",gold,"","En or","album"],["c3","",st,"/330","Stickers","deco"],["c4","",col,"","Objets","album"]];
 el.innerHTML=`<div class="cm-top"><div class="cm-av">${av}<i>${lv}</i></div><div class="cm-id"><h2>${esc(name)}</h2><span class="cm-tag">${titreDe(gold)}</span></div></div>
  <div class="cm-xp"><i style="width:${Math.max(5,pc)}%"></i><b>Niveau ${lv+1} dans ${hi-xp} XP</b></div>
  <button type="button" class="cm-dust" data-go="shop"><span>✦</span><b>${String(p.star_dust).replace(/\B(?=(\d{3})+$)/g,"\u202f")}</b><em>étoiles</em><u>Boutique ›</u></button>
  <div class="cm-st">${T.map(t=>`<button type="button" class="${t[0]}" data-go="${t[5]}"><b>${t[2]}<em>${t[3]}</em></b><span>${t[4]}</span></button>`).join("")}</div>
  <h3 class="cm-h">Badges <span>${un}/${BADGES.length}</span></h3><div class="cm-ba">${BADGES.map((b,k)=>{const ok=b[2]();return `<button type="button" class="${ok?"on":""}" data-ba="${k}"><i>${b[0]}</i><span>${b[1]}</span></button>`}).join("")}</div>`;
 el.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>b.dataset.go==="deco"?(go("home"),nbDeco()):go(b.dataset.go));
 el.querySelectorAll("[data-ba]").forEach(b=>b.onclick=()=>{const x=BADGES[+b.dataset.ba];toast(x[2]()?x[0]+" "+x[1]+" : gagné !":"🔒 "+x[1]+" : il te faut "+x[3]+".")});
}
function renderLite(){
 if(!NB.S)return;const p=NB.S.player,set=(i,v)=>{const e=$(i);if(e)e.textContent=v};
 set("homeBoxes",p.cart_stock+p.sticker_stock);document.querySelectorAll("#profilePops").forEach(e=>e.textContent=p.star_dust);document.querySelectorAll("#profileOwned").forEach(e=>e.textContent=(NB.S.carts||[]).length);document.querySelectorAll(".stat small").forEach(e=>{if(/PoP.S/i.test(e.textContent))e.textContent="POUSSIÈRE";if((e.textContent==="OBJETS"||e.textContent==="ITEMS")&&e.previousElementSibling&&e.previousElementSibling.id==="profileOwned")e.textContent="CARTOUCHES"});set("homeUnique",(NB.S.carts||[]).length);set("homeOwned",(NB.S.carts||[]).length);set("homeCoins",p.star_dust);
 const hc=document.querySelector(".hm-coins");if(hc)hc.innerHTML='✦ <b id="homeCoins">'+p.star_dust+'</b> poussière';
 const lbl=document.querySelectorAll(".hm-stats div");if(lbl[0])lbl[0].lastChild.textContent="cartouches";if(lbl[2])lbl[2].lastChild.textContent="boîtes prêtes";
 stageSync();
}
NB.renderAll=function(){renderAlbum();renderLite();renderHero();renderHomeCon();renderDoubles();renderBoxes();renderCollections();renderShopN();renderAccount();renderCustom();};
const _upd=window.updateUI;window.updateUI=function(){_upd();renderLite()};
const _go=window.go;NB.cur="home";NB.hist=[];window.go=function(id){if(id!==NB.cur){if(!NB._back){NB.hist.push(NB.cur);if(NB.hist.length>30)NB.hist.shift()}NB.cur=id}NB._back=false;if(NB.deco&&id!=="home"){flushDeco();NB.deco=null}_go(id);if(id==="trades")renderSocial();if(id==="home")renderHomeCon();if(id==="boxes"||id==="shop"||id==="album"||id==="profile")NB.refresh();if(id==="console")setTimeout(stageSync,50)};
window.selectBoxVisualOnly=function(){};window.selectBox=function(){};
window.nbTestDefi=defiSuite;window.NBX={con3,hydrate3D,cartSrc,esc,NEB20,O,skinFilter,SKM,skO};
/* libellés */
const tb=document.querySelector('.dock [data-go="trades"]');if(tb){const n=[...tb.childNodes].reverse().find(x=>x.nodeType===3);if(n)n.textContent="Échanges"}
(async()=>{await NB.refresh();await loadSB();await NB.refresh();renderRank()})();
})();

