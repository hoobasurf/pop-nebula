/* ---------- les deux portes de l'accueil : GRANDES AVENTURES et MINI-JEUX ---------- */
(function(){
const ur=document.getElementById("hrUr");if(!ur)return;
const I="assets/aventures/",Q=id=>{try{return qty(id)>0}catch(e){return false}};
const P=id=>{try{return state.inventory[id]>0}catch(e){return false}};
/* debut : ce que tout le monde peut jouer ; suite : ce que la cartouche ouvre */
const AV=[
 {id:29,n:"Le Dernier Trône",i:"a_trone.webp?v=1",p:"5 mondes, 5 rois à battre et 20 aventures pour réunir le trône.",t:["Avec les autres joueurs","3D"],debut:"LE 1ER MONDE EST GRATUIT"},
 {id:28,n:"Quatre Ciels",i:"a_ciel.webp?v=2",p:"Lance du feu, de la glace, et change tes amis en poules !",t:["1 à 5 joueurs","3D"],debut:"LE 1ER CIEL EST GRATUIT"},
 {id:27,n:"Donjon Oublié",i:"a_donjon.webp?v=2",p:"58 salles, 6 gardiens, des pouvoirs à gagner. Tu iras jusqu’en bas ?",t:["Solo","Rétro"],debut:"LE 1ER DONJON EST GRATUIT"},
 {id:25,n:"Ultimate Race",i:"a_race.webp?v=2",p:"Vole le coffre dans une ville folle, ou fais la course dans l’espace.",t:["1 ou 2 joueurs","3 minutes"],debut:"7 JOURS POUR LA GAGNER"}];
const d=document.createElement("div");d.id="hrPortes";
d.innerHTML='<button type="button" class="pt av" id="ptAv"><i style="background-image:url('+I+'ciel.jpg)"></i><b>GRANDES<br>AVENTURES</b></button><button type="button" class="pt mi" id="ptMi"><i><img src="assets/carts/cart-015.svg" alt=""><img src="assets/carts/cart-012.svg" alt=""><img src="assets/carts/cart-001.svg" alt=""></i><b>MINI-JEUX</b><small>parties rapides</small></button>';
ur.after(d);
/* LA SALLE : la porte qui pulse */const sa=document.createElement("button");sa.type="button";sa.id="hrSalle";sa.innerHTML='<i></i><b>LA SALLE</b><small>Discute et joue avec les autres</small>';sa.onclick=()=>openSalon();/* la Salle se prépare avant qu'on la touche */setTimeout(()=>{if(document.hidden||navigator.connection&&navigator.connection.saveData)return;const b='salon/';['salle.js?v=20','ouvre-'+(innerWidth>innerHeight?'1l':'1')+'.webp?v=3','ouvre-'+(innerWidth>innerHeight?'2l':'2')+'.webp?v=3','ouvre-'+(innerWidth>innerHeight?'3l':'3')+'.webp?v=3','ouvre-film'+(innerWidth>innerHeight?'-l':'')+'.mp4?v=2','ouvre-son.mp3?v=1','m/affiches.webp?v=2','m/borne.glb','m/g_General.glb','m/g_MovementBasic.glb','m/g_Simulation.glb','m/basket.glb','m/capsules.glb','m/gerant.glb','m/palmier.glb'].reduce((p,f)=>p.then(()=>document.hidden?0:fetch(b+f,{priority:'low'}).then(r=>r.blob()).catch(()=>{})),Promise.resolve())},7000);d.before(sa);
const p=document.createElement("div");p.id="nbAv";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","Grandes aventures");document.body.appendChild(p);
/* en quittant le jeu, on retrouve cette page */
const R=v=>{try{v?sessionStorage.setItem("nbAvR",v):sessionStorage.removeItem("nbAvR")}catch(e){}};
function joue(id){
 if(AV.some(a=>a.id===id)){R("av");if(window.pcChoix)pcChoix(id);else pcPlein(id);return}
 if(P(id)){ferme();pcDansConsole(id);return}
 const b=(window.NB_PREMIUM||{})[id];ferme();if(b&&window.nbDemo)nbDemo(id);else document.getElementById("hrCta").click()}
/* partout : le joueur choisit console ou plein écran */
window.nbJoue=id=>{if(AV.some(a=>a.id===id)){if(window.pcChoix)pcChoix(id);else pcPlein(id);return}joue(id)};
/* mini-jeux : une phrase chacun, dans l'ordre des cartouches */
const MJ={1:"Plonge dans le noir et trouve les perles.",2:"Deviens pirate et coule les navires.",3:"Fonce dans le désert, turbo et missiles !",4:"Prends les cristaux sans te faire voir.",5:"Pilote ta soucoupe et tire sur tout.",6:"Retourne la gravité pour passer.",7:"Aligne trois gemmes avant la fin du temps.",8:"Remonte le temps, ton fantôme t’aide.",9:"Cours, saute et prends les pièces.",10:"Trouve les scarabées de la pyramide.",11:"Défends ton château contre les monstres.",12:"Descends la montagne en luge.",13:"Cours dans le désert sans t’arrêter.",14:"Explore le manoir et perce son secret.",15:"Creuse et trouve le trésor avant la fin.",16:"Roule vite et ne touche pas ta traînée.",18:"Un combat en face à face. Seul ou à deux.",19:"Lance des pommes et vise juste.",20:"Quatre héros, quatre pouvoirs à combiner.",21:"Un village, des quêtes et des monstres.",22:"Cours le plus vite possible jusqu’à l’arrivée.",23:"Un parcours fou dans le ciel, seul ou à deux.",24:"Conduis la nuit dans une ville de néons.",26:"Rends ses couleurs au pays des licornes."};
let vue="img",page="av";try{vue=localStorage.getItem("nbVue")==="cart"?"cart":"img"}catch(e){}
const IC={img:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/></svg>',cart:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>'};
function liste(){
 if(page==="av")return AV.map(a=>({id:a.id,n:a.n,i:a.i,p:a.p,t:a.t.join(" · "),ok:P(a.id)&&!nbDefi(a.id),e:nbDefi(a.id)?"À GAGNER : ENCORE "+nbJ(nbDefi(a.id))+" · "+nbDefi(a.id).prog+"/"+nbDefi(a.id).but:P(a.id)?"✓ TU AS LA CARTOUCHE":a.debut,b:"JOUER"}));
 return games.filter(g=>MJ[g.id]).map(g=>{const ok=P(g.id),b=(window.NB_PREMIUM||{})[g.id];return{id:g.id,n:g.name,i:"a"+g.id+".webp?v=2",p:MJ[g.id],t:g.genre,ok,non:!ok,e:nbDefi(g.id)?"À GAGNER : ENCORE "+nbJ(nbDefi(g.id))+" · "+nbDefi(g.id).prog+"/"+nbDefi(g.id).but:ok?"":b?"BOUTIQUE · "+b.price+" ✦":"DANS LES BOÎTES",b:ok?"JOUER":b?"ESSAYER":"🎁 OUVRIR"}}).sort((a,b)=>b.ok-a.ok||a.id-b.id)}
/* les affiches bougent quand on les voit ; iPhone en économie d'énergie : vidéo refusée -> image animée */
let bloq=0,obs=null;const FI={},calme=matchMedia("(prefers-reduced-motion:reduce)").matches,nom=b=>({25:"_race",27:"_donjon",28:"_ciel",29:"_trone"})[b.dataset.id]||b.dataset.id;
const arrete=b=>{const v=b.querySelector(".af-v");if(v){if(v.pause)v.pause();v.remove()}};
function anime(b){
 if(b.querySelector(".af-v"))return;const n=nom(b),im=b.querySelector("img");
 const gif=()=>{arrete(b);const g=new Image;g.alt="";g.className="af-v va";g.src=I+"m"+n+"-a.webp?v=1";im.after(g)};
 if(bloq)return gif();
 const v=document.createElement("video");v.className="af-v";v.muted=v.defaultMuted=v.loop=v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.setAttribute("aria-hidden","true");v.disableRemotePlayback=true;
 const non=()=>{if(v.isConnected&&!document.hidden){bloq=1;gif()}};
 v.addEventListener("timeupdate",()=>{if(v.currentTime>.1)v.classList.add("va")});let nP=0;v.addEventListener("pause",()=>{if(!v.isConnected||document.hidden||!v.src)return;if(nP++<2)v.play().catch(non);else gif()});im.after(v);
 (FI[n]=FI[n]||fetch(I+"m"+n+".mp4?v=1").then(r=>r.ok?r.blob():Promise.reject()).then(x=>URL.createObjectURL(x.type==="video/mp4"?x:new Blob([x],{type:"video/mp4"})))).then(u=>{if(!v.isConnected)return;v.src=u;const q=v.play();if(q&&q.catch)q.catch(e=>{if(e&&e.name==="NotAllowedError")non()})}).catch(()=>{delete FI[n]})}
function bouge(){if(obs)obs.disconnect();obs=null;if(calme||!window.IntersectionObserver)return;obs=new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?anime(e.target):arrete(e.target)),{root:p,threshold:.2});p.querySelectorAll(".af").forEach(b=>obs.observe(b))}
function dessine(){
 const L=liste(),n=L.filter(a=>a.ok).length,autre=vue==="img"?"cart":"img";
 p.setAttribute("aria-label",page==="av"?"Grandes aventures":"Mini-jeux");
 p.innerHTML='<div class="av-h"><button type="button" class="av-x" aria-label="Retour">‹</button><h2'+(page==="av"?' class="lg"':"")+'>'+(page==="av"?"GRANDES AVENTURES":"MINI-JEUX")+'</h2>'+(page==="mi"&&n?'<span class="av-n">'+n+' à toi</span>':'')+'<button type="button" class="av-v" aria-label="'+(autre==="cart"?"Afficher les cartouches":"Afficher les images des jeux")+'" title="'+(autre==="cart"?"Voir les cartouches":"Voir les images")+'">'+IC[autre]+'</button></div>'+
 (vue==="img"?'<div class="av-l">'+L.map(a=>'<button type="button" class="af'+(a.non?" non":"")+'" data-id="'+a.id+'" aria-label="'+a.n+", "+a.b+'"><img src="'+I+a.i+'" alt="" loading="lazy"><span class="af-t"><b>'+a.n+'</b><small>'+a.p+'</small></span>'+(a.e?'<em class="'+(a.ok?"ok":"")+'">'+a.e+'</em>':'')+'<i class="'+(a.non?"gr":"")+'">'+a.b+'</i></button>').join("")+'</div>'
 :'<div class="av-c">'+L.map(a=>'<button type="button" data-id="'+a.id+'" class="'+(a.non?"non":"")+'"><img src="'+cartUrl(a.id,isGold(a.id))+'" alt="" loading="lazy"><b>'+a.n+'</b><small>'+(a.non?a.e:a.ok?"JOUER":"DÉBUT GRATUIT")+'</small></button>').join("")+'</div>');
 bouge();p.querySelector(".av-x").onclick=ferme;p.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>joue(+b.dataset.id));
 p.querySelector(".av-v").onclick=()=>{vue=autre;try{localStorage.setItem("nbVue",vue)}catch(e){}dessine();p.scrollTop=0;p.querySelector(".av-v").focus({preventScroll:true})}}
function ouvre(q){page=q==="mi"?"mi":"av";dessine();p.hidden=false;p.scrollTop=0}
function ferme(){if(obs)obs.disconnect();p.querySelectorAll(".af").forEach(arrete);p.hidden=true;R(0)}
document.getElementById("ptAv").onclick=()=>ouvre("av");document.getElementById("ptMi").onclick=()=>ouvre("mi");
addEventListener("keydown",e=>{if(e.key==="Escape"&&!p.hidden)ferme()});
const st=document.createElement("style");st.textContent=`
@media(max-width:899px) and (orientation:portrait) and (max-height:690px){#nbHome2#nbHome2 .hr-fan{visibility:hidden}}
#nbHome2#nbHome2 #hrUr,#nbHome2#nbHome2 .hr-row{display:none!important}
@media(orientation:portrait){#nbHome2#nbHome2{grid-template-rows:auto auto minmax(0,1fr) auto auto auto!important;grid-template-areas:"top top" "title title" "fan fan" "sa sa" "ur ur" "c1 c2"!important}}@media(orientation:landscape){#nbHome2#nbHome2 #hrSalle{position:absolute;left:calc(50% - 660*var(--u));bottom:calc(200*var(--u));width:calc(330*var(--u));height:calc(118*var(--u))}#nbHome2#nbHome2 #hrSalle b{font-size:calc(50*var(--u));margin-top:calc(8*var(--u))}#nbHome2#nbHome2 #hrSalle small{font-size:max(11px,calc(14*var(--u)))}}@media(orientation:landscape) and (max-height:559px){#nbHome2#nbHome2 #hrSalle{left:12px;bottom:74px;width:calc(300*var(--u));height:calc(110*var(--u))}#nbHome2#nbHome2 #hrSalle small{display:none}#nbHome2#nbHome2 #hrSalle b{margin-top:calc(14*var(--u))}}
#hrSalle{grid-area:sa;position:relative;overflow:hidden;z-index:8;height:calc(70*var(--u));padding:0;border:calc(4*var(--u)) solid var(--k);border-radius:calc(11*var(--u));background:#2a0f66;color:#fff;cursor:pointer;transform:skewX(-6deg);animation:hrSa 1.5s ease-in-out infinite;text-align:left;touch-action:manipulation}
@keyframes hrSa{0%,100%{scale:1;box-shadow:calc(5*var(--u)) calc(5*var(--u)) 0 var(--k),0 0 0 0 #ff2f7a}50%{scale:1.025;box-shadow:calc(5*var(--u)) calc(5*var(--u)) 0 var(--k),0 0 calc(20*var(--u)) calc(6*var(--u)) #ff2f7a}}
#hrSalle i{position:absolute;inset:0 -4%;transform:skewX(6deg);background:linear-gradient(90deg,#1a0a3ae6 4%,#1a0a3a80 46%,#1a0a3a00 78%),url(assets/salle.webp?v=2) center/cover}#hrSalle b,#hrSalle small{position:relative;display:block;transform:skewX(6deg) skewX(-7deg);margin-left:calc(16*var(--u));white-space:nowrap}#hrSalle b{font:400 calc(36*var(--u))/1 PopTitre,Impact,sans-serif;text-shadow:calc(2.5*var(--u)) calc(2.5*var(--u)) 0 #ff2f7a}#hrSalle small{margin-top:calc(3*var(--u));font:800 calc(12.5*var(--u))/1.1 system-ui,sans-serif;color:#ffcf3f}@media(prefers-reduced-motion:reduce){#hrSalle{animation:none}}
#hrPortes{grid-area:ur;display:grid;grid-template-columns:1fr 1fr;gap:calc(16*var(--u));height:calc(130*var(--u));z-index:7;align-self:end}
@media(max-width:899px) and (orientation:portrait){#nbHome2#nbHome2 .hr-hero{margin-bottom:calc(14*var(--u))}
#nbHome2#nbHome2 .hr-fan img{width:calc(78*var(--u))!important;bottom:calc(186*var(--u))!important}#nbHome2#nbHome2 .hr-fan img.c{width:calc(98*var(--u))!important;bottom:calc(188*var(--u))!important}
#nbHome2#nbHome2 .hr-fan img:nth-child(2){transform:translateX(-50%) translate(calc(-92*var(--u)),0) rotate(-10deg)!important}#nbHome2#nbHome2 .hr-fan img:nth-child(4){transform:translateX(-50%) translate(calc(92*var(--u)),0) rotate(10deg)!important}}
#hrPortes .pt{position:relative;overflow:hidden;padding:0;border:calc(4*var(--u)) solid var(--k);border-radius:calc(11*var(--u));box-shadow:calc(6*var(--u)) calc(6*var(--u)) 0 var(--k);transform:skewX(-6deg);color:#fff;cursor:pointer;font-family:PopTitre,Impact,sans-serif;transition:filter .12s,translate .12s}
#hrPortes .pt:hover{filter:brightness(1.1);translate:0 calc(-3*var(--u))}#hrPortes .pt:focus-visible,#nbAv button:focus-visible{outline:3px solid #fff;outline-offset:3px}
#hrPortes i{position:absolute;inset:0 -8%;transform:skewX(6deg);background-size:cover;background-position:60% 40%}
#hrPortes .av i:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 25%,#0d0520d9 88%)}
#hrPortes .mi{background:linear-gradient(#22c3c0,#1c62d6)}
#hrPortes .mi img{position:absolute;width:45%;top:4%;left:50%;margin-left:-22.5%}#hrPortes .mi img:nth-child(1){transform:translate(-62%,9%) rotate(-13deg)}#hrPortes .mi img:nth-child(2){transform:translate(62%,9%) rotate(13deg)}
#hrPortes .mi i:after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 45%,#0d2a7ae0 82%)}
#hrPortes b{position:absolute;left:0;right:0;bottom:calc(8*var(--u));font-weight:400;font-size:calc(29*var(--u));line-height:1;text-align:center;text-shadow:calc(2.5*var(--u)) calc(2.5*var(--u)) 0 var(--k);transform:skewX(6deg)}
#hrPortes .av b{color:#ffd35a}#hrPortes .mi b{bottom:calc(27*var(--u))}#hrPortes small{position:absolute;left:0;right:0;bottom:calc(8*var(--u));font-size:calc(15*var(--u));text-align:center;transform:skewX(6deg)}
@media(min-width:900px) and (min-height:521px){#nbHome2#nbHome2{grid-template-columns:1fr calc(250*var(--u)) calc(560*var(--u)) calc(250*var(--u)) 1fr!important}#hrPortes{height:calc(150*var(--u))}#hrPortes b{font-size:calc(36*var(--u))}#hrPortes .mi img{width:34%;margin-left:-17%}}
#nbAv{position:fixed;inset:0;z-index:99000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:#07020f;color:#fff;font-family:system-ui,sans-serif;padding:env(safe-area-inset-top) 0 calc(24px + env(safe-area-inset-bottom))}#nbAv[hidden]{display:none}
/* façon affiche de jeu : grandes images dessinées, coupées en biais, titres énormes */
#nbAv .av-h{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;padding:12px 14px 14px;background:linear-gradient(#07020f 72%,#07020f00)}#nbAv h2{margin:0;font:400 clamp(29px,9.6vw,60px)/1 PopTitre,Impact,sans-serif;color:#fff;transform:skewX(-7deg);transform-origin:0 100%;text-shadow:3px 3px 0 #ff2f7a;white-space:nowrap}#nbAv h2.lg{font-size:clamp(24px,7.6vw,60px)}
#nbAv .av-x{width:46px;height:44px;flex:none;border:0;background:#ffcf3f;color:#201000;font:900 27px/1 system-ui;cursor:pointer;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a}
#nbAv .av-l{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));gap:0 2px;max-width:1500px;margin:auto}
#nbAv .af{all:unset;box-sizing:border-box;position:relative;display:block;height:clamp(225px,63vw,280px);overflow:hidden;margin:-5px 0;clip-path:polygon(0 22px,100% 0,100% calc(100% - 22px),0 100%);cursor:pointer;background:#160a2c;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#nbAv .af .af-v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 15%;opacity:0;pointer-events:none}#nbAv .af .af-v.va{opacity:1}#nbAv .af img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 15%;transition:transform .35s}#nbAv .af:hover img,#nbAv .af:focus-visible img{transform:scale(1.06)}#nbAv .af:active img{filter:brightness(1.25)}
#nbAv .af:after{content:"";position:absolute;inset:0;background:linear-gradient(#07020f00 38%,#07020fd9 92%)}
#nbAv .af-t{position:absolute;z-index:2;left:14px;right:122px;bottom:27px;transform:skewX(-7deg);transform-origin:0 100%}
#nbAv .af b{display:block;font:400 clamp(35px,10.4vw,50px)/.92 PopTitre,Impact,sans-serif;color:#fff;text-transform:uppercase;text-shadow:0 0 6px #000,3px 3px 0 #000}#nbAv .af small{display:inline-block;margin-top:7px;padding:4px 9px;background:#000c;font:800 14px/1.25 system-ui;color:#fff;text-wrap:balance}
#nbAv .af i{position:absolute;z-index:3;right:14px;bottom:36px;padding:13px 15px;background:#ffcf3f;color:#201000;font:400 21px/1 PopTitre,Impact,sans-serif;font-style:normal;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a;white-space:nowrap}#nbAv .af i.gr{background:#fff;font-size:17px;padding:13px 11px}
#nbAv em{position:absolute;z-index:3;left:14px;top:32px;padding:6px 10px;background:#ff2f7a;color:#fff;font:400 15px/1 PopTitre,Impact,sans-serif;font-style:normal;transform:skewX(-10deg);box-shadow:2px 2px 0 #000}#nbAv em.ok{background:#12b86a}#nbAv .non em{background:#07020fd9;color:#ffd35a}
@media(max-height:480px) and (orientation:landscape){#nbAv .af{height:228px}#nbAv .af b{font-size:33px}#nbAv .af small{font-size:12px}}@media(prefers-reduced-motion:reduce){#nbAv .af img{transition:none}}
#nbAv .av-n{padding:6px 10px;background:#ff2f7a;font:400 17px/1 PopTitre,Impact,sans-serif;white-space:nowrap;transform:skewX(-10deg)}
body:has(#nbAv:not([hidden])) #pnmBtn{visibility:hidden}#nbAv .av-v{margin-left:auto;width:44px;height:44px;flex:none;padding:10px;border:0;border-radius:12px;background:#ffffff1f;cursor:pointer}#nbAv .av-v svg{display:block;width:24px;height:24px;fill:#fff;opacity:.85}
#nbAv .av-c{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(30%,150px),1fr));gap:18px 12px;max-width:1160px;margin:auto;padding:0 14px}#nbAv .av-c button{display:grid;justify-items:center;gap:3px;padding:4px 0;border:0;background:none;color:#fff;cursor:pointer;min-width:0}#nbAv .av-c img{width:100%;max-width:140px;filter:drop-shadow(0 5px 0 #0d0520)}#nbAv .av-c b{font:400 18px/1.1 PopTitre,Impact,sans-serif}#nbAv .av-c small{font:800 12px/1.2 system-ui;color:#8dffb0}#nbAv .av-c .non img{filter:grayscale(.9) brightness(.55)}#nbAv .av-c .non small{color:#e3d4ff}`;
document.head.appendChild(st);
window.nbAventures=ouvre;try{if(sessionStorage.getItem("nbAvR")){R(0);if(!/boite=1/.test(location.search))ouvre()}}catch(e){}
addEventListener("pageshow",e=>{if(e.persisted)R(0)});
/* les jeux lisent ici les cartouches de ce joueur ; ?boite=1 : on vient d'un jeu pour ouvrir une boîte */
const note=()=>{try{localStorage.setItem("nbTous",JSON.stringify(Object.keys(state.inventory).filter(k=>state.inventory[k]>0).map(Number)));localStorage.setItem("nbOwn",JSON.stringify(AV.map(a=>a.id).filter(id=>state.inventory[id]>0)))}catch(e){}};window.nbNote=note;note();setInterval(note,2500);addEventListener("pagehide",note);
/* début gratuit terminé dans un jeu : le serveur note l'aventure, 1 chance sur 4 de trouver sa cartouche */
let env=0;const envie=async()=>{if(env||!(window.NB&&NB.online&&NB.sb))return;let e=[];try{e=JSON.parse(localStorage.getItem("nbEnvie"))||[]}catch(x){}if(!e.length)return;env=1;
 try{const reste=[];for(const id of e){const r=await NB.sb.rpc("nebula_envie",{g:id});if(r.error)reste.push(id)}localStorage.setItem("nbEnvie",JSON.stringify(reste))}catch(x){}setTimeout(()=>env=0,15000)};setInterval(envie,1500);
/* ?jouer=N : on vient d'une borne de la Salle */{const j=/[?&]jouer=(\d+)/.exec(location.search);if(j){try{history.replaceState(null,"",location.pathname)}catch(e){}const t0=Date.now(),go=()=>{if(Date.now()-t0<4500&&!(window.NB&&NB.loadedAt)||!window.nbJoue){setTimeout(go,80);return}setTimeout(()=>{nbJoue(+j[1]);setTimeout(()=>window.Voile&&Voile.fin(),350)},120)};go()}}
if(!window.nbBoiteDeSalle&&/[?&]boite=1/.test(location.search)){try{history.replaceState(null,"",location.pathname)}catch(e){}setTimeout(()=>document.getElementById("hrCta").click(),1600)}
})();
