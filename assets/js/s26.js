/* ---------- les deux portes de l'accueil : GRANDES AVENTURES et MINI-JEUX ---------- */
(function(){
const ur=document.getElementById("hrUr");if(!ur)return;
const I="assets/aventures/",Q=id=>{try{return qty(id)>0}catch(e){return false}};
const P=id=>{try{return state.inventory[id]>0}catch(e){return false}};
/* debut : ce que tout le monde peut jouer ; suite : ce que la cartouche ouvre */
const AV=[
 {id:28,n:"Quatre Ciels",i:"ciel.jpg",p:"Lance du feu, de la glace, et change tes amis en poules !",t:["1 à 5 joueurs","3D"],debut:"LE 1ER CIEL EST GRATUIT"},
 {id:27,n:"Donjon Oublié",i:"donjon.jpg",p:"58 salles, 6 gardiens, des pouvoirs à gagner. Tu iras jusqu’en bas ?",t:["Solo","Rétro"],debut:"LE 1ER DONJON EST GRATUIT"},
 {id:25,n:"Ultimate Race",i:"race.jpg",p:"Vole le coffre et survis : la ville devient folle toutes les 20 secondes.",t:["1 ou 2 joueurs","3 minutes"],debut:"7 JOURS POUR LA GAGNER"}];
const d=document.createElement("div");d.id="hrPortes";
d.innerHTML='<button type="button" class="pt av" id="ptAv"><i style="background-image:url('+I+'ciel.jpg)"></i><b>GRANDES<br>AVENTURES</b></button><button type="button" class="pt mi" id="ptMi"><i><img src="assets/carts/cart-015.svg" alt=""><img src="assets/carts/cart-012.svg" alt=""><img src="assets/carts/cart-001.svg" alt=""></i><b>MINI-JEUX</b><small>parties rapides</small></button>';
ur.after(d);
const p=document.createElement("div");p.id="nbAv";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","Grandes aventures");document.body.appendChild(p);
/* en quittant le jeu, on retrouve cette page */
const R=v=>{try{v?sessionStorage.setItem("nbAvR",1):sessionStorage.removeItem("nbAvR")}catch(e){}};
function joue(id){R(1);if(Q(id)&&window.pcChoix)pcChoix(id);else pcPlein(id)}
function ouvre(){
 p.innerHTML='<div class="av-h"><button type="button" class="av-x" aria-label="Retour">‹</button><h2>GRANDES AVENTURES</h2></div><div class="av-l">'+AV.map(a=>'<article><button type="button" class="av-im" data-id="'+a.id+'" tabindex="-1" aria-hidden="true" style="background-image:url('+I+a.i+')"><em class="'+(P(a.id)?"ok":"")+'">'+(P(a.id)?"✓ TU AS LA CARTOUCHE":a.debut)+'</em></button><div class="av-t"><h3>'+a.n+'</h3><p>'+a.p+'</p><div class="av-b"><span>'+a.t.join(" · ")+'</span><button type="button" data-id="'+a.id+'">JOUER</button></div></div></article>').join("")+'</div>';
 p.hidden=false;p.scrollTop=0;p.querySelector(".av-x").onclick=ferme;p.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>joue(+b.dataset.id))}
function ferme(){p.hidden=true;R(0)}
document.getElementById("ptAv").onclick=ouvre;document.getElementById("ptMi").onclick=()=>document.getElementById("hrPlay").click();
addEventListener("keydown",e=>{if(e.key==="Escape"&&!p.hidden)ferme()});
const st=document.createElement("style");st.textContent=`
@media(max-width:899px) and (orientation:portrait) and (max-height:690px){#nbHome2#nbHome2 .hr-fan{visibility:hidden}}
#nbHome2#nbHome2 #hrUr,#nbHome2#nbHome2 .hr-row{display:none!important}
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
#nbAv{position:fixed;inset:0;z-index:99000;overflow-y:auto;-webkit-overflow-scrolling:touch;background:linear-gradient(#2b1068,#7a2490 55%,#e0567a);color:#fff;font-family:system-ui,sans-serif;padding:calc(10px + env(safe-area-inset-top)) 16px calc(28px + env(safe-area-inset-bottom))}#nbAv[hidden]{display:none}
#nbAv .av-h{display:flex;align-items:center;gap:12px;max-width:1160px;margin:0 auto 14px}#nbAv h2{margin:0;font:400 clamp(29px,8.4vw,46px)/1 PopTitre,Impact,sans-serif;color:#ffd35a;text-shadow:3px 3px 0 #0d0520}
#nbAv .av-x{width:46px;height:46px;flex:none;border:3px solid #0d0520;border-radius:12px;background:#fff;color:#1a0e34;font:900 27px/1 system-ui;cursor:pointer}
#nbAv .av-l{display:grid;gap:18px;max-width:1160px;margin:auto;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))}
#nbAv article{display:flex;flex-direction:column;background:#1a0e34;border:4px solid #0d0520;border-radius:16px;overflow:hidden;box-shadow:6px 6px 0 #0d0520}
#nbAv .av-im{position:relative;display:block;width:100%;aspect-ratio:16/8.4;border:0;background:#000 center/cover;cursor:pointer}
#nbAv em{position:absolute;left:10px;bottom:10px;padding:6px 11px;border-radius:9px;border:2px solid #0d0520;background:#ffd35a;color:#1a0e34;font:400 16px/1 PopTitre,Impact,sans-serif}#nbAv em.ok{background:#5fe08a}
#nbAv .av-t{padding:11px 14px 14px;display:flex;flex-direction:column;gap:6px;flex:1}#nbAv h3{margin:0;font:400 27px/1.05 PopTitre,Impact,sans-serif}#nbAv p{margin:0;font-size:16px;line-height:1.35;color:#ece2ff}
#nbAv .av-b{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding-top:5px}#nbAv .av-b span{font-size:14px;font-weight:700;color:#cdb8ff}#nbAv .av-b button{min-height:48px;padding:0 26px;border:3px solid #0d0520;border-radius:12px;background:linear-gradient(#ff8a4d,#e8232a);color:#fff;font:400 22px/1 PopTitre,Impact,sans-serif;cursor:pointer;box-shadow:3px 3px 0 #0d0520}`;
document.head.appendChild(st);
window.nbAventures=ouvre;try{if(sessionStorage.getItem("nbAvR")){R(0);if(!/boite=1/.test(location.search))ouvre()}}catch(e){}
addEventListener("pageshow",e=>{if(e.persisted)R(0)});
/* les jeux lisent ici les cartouches de ce joueur ; ?boite=1 : on vient d'un jeu pour ouvrir une boîte */
const note=()=>{try{localStorage.setItem("nbOwn",JSON.stringify(AV.map(a=>a.id).filter(id=>state.inventory[id]>0)))}catch(e){}};note();setInterval(note,2500);addEventListener("pagehide",note);
/* début gratuit terminé dans un jeu : le serveur note l'aventure, 1 chance sur 4 de trouver sa cartouche */
let env=0;const envie=async()=>{if(env||!(window.NB&&NB.online&&NB.sb))return;let e=[];try{e=JSON.parse(localStorage.getItem("nbEnvie"))||[]}catch(x){}if(!e.length)return;env=1;
 try{const reste=[];for(const id of e){const r=await NB.sb.rpc("nebula_envie",{g:id});if(r.error)reste.push(id)}localStorage.setItem("nbEnvie",JSON.stringify(reste))}catch(x){}setTimeout(()=>env=0,15000)};setInterval(envie,1500);
if(/[?&]boite=1/.test(location.search)){try{history.replaceState(null,"",location.pathname)}catch(e){}setTimeout(()=>document.getElementById("hrCta").click(),1600)}
})();
