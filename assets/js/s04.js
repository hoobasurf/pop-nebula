
(function(){
var KEY="nbNewsRead1",items=[],loaded=false,auto=false;
var BUILTIN=[{id:-1,kind:"tuto",title:"Bienvenue sur PoP Nebula !",body:"1) Ouvre des boîtes : 3 toutes les 20 minutes, chacune donne une cartouche.\n2) Joue : à 500 points ou plus, tu gagnes un objet de collection (6 objets = cartouche OR).\n3) La poussière ✦ vient du bonus du jour, des missions, de la roue et du recyclage des doubles.\n4) Décore ta console avec des autocollants et des skins.\n5) Échange, vends ou fusionne tes doublons au Marché.",at:null,read:false}];
function loc(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){return[]}}
function saveLoc(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
var b=document.createElement("button");b.id="nbBell";b.type="button";b.setAttribute("aria-label","Notifications");
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><i></i>';
document.body.appendChild(b);
function unread(){return items.filter(function(i){return !i.read}).length}
function paint(){b.classList.toggle("on",unread()>0)}
async function load(){
 var L=loc(),got=null;
 try{if(NB.sb){got=await NB.sb.rpc("nebula_news_list");if(got.error)got=null;else got=got.data}}catch(e){got=null}
 items=(got&&got.length?got:BUILTIN).map(function(i){return Object.assign({},i,{read:i.read||L.indexOf(i.id)>-1})});
 loaded=true;paint()}
async function markAll(){
 var ids=items.filter(function(i){return !i.read}).map(function(i){return i.id});if(!ids.length)return;
 var L=loc();ids.forEach(function(i){if(L.indexOf(i)<0)L.push(i)});saveLoc(L);
 items.forEach(function(i){i.read=true});paint();
 var real=ids.filter(function(i){return i>0});
 if(real.length&&NB.sb&&NB.user)try{await NB.sb.rpc("nebula_news_read",{p_ids:real})}catch(e){}}
function em(p){p=String(p).trim();if(p.indexOf("@")>0)return p;var k=p.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");return (k||"x")+"@pop-nebula.app"}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(d){try{return d?new Date(d).toLocaleDateString("fr-FR",{day:"numeric",month:"long"}):""}catch(e){return""}}

function openTuto(){
 if(document.getElementById("nbTuto"))return;
 var neon='filter:hue-rotate(-85deg) saturate(1.3) drop-shadow(0 0 16px #00f0ff)',lava='filter:hue-rotate(150deg) saturate(1.3) drop-shadow(0 0 16px #ff5a1f)',pink='filter:hue-rotate(55deg) saturate(1.3) drop-shadow(0 0 16px #ff4fd8)';
 var con=function(st,game,cart,extra){return '<div class="tc"><img class="cn" style="'+st+'" src="assets/console-open.svg" alt=""><div class="scr"><img src="assets/promo/'+game+'.jpg" alt=""></div><img class="ct" src="assets/carts/cart-'+cart+'.svg" alt="">'+(extra||"")+'</div>'};
 var sl=[
  ['Ta console de poche',con(neon,"g09-foret","009")+'',"Chaque <b>cartouche</b> est un jeu. Insère-la, joue, et complète ta collection."],
  ['Ouvre des boîtes','<div class="tbx"><img src="assets/boxes/boite_pop_fermee.svg" alt=""><img src="assets/boxes/boite_pop_ouverte.svg" alt=""><img src="assets/boxes/boite_pop_fermee.svg" alt=""></div>',"<b>3 boîtes toutes les 20 minutes</b>. Chaque boîte te donne une cartouche. Un double ? Garde-le : il sert à fusionner ou à échanger."],
  ['Joue et trouve des objets','<div class="tf"><img src="assets/promo/g07-gemmes.jpg" alt=""></div>',"Fais <b>500 points ou plus</b> dans un jeu : tu gagnes un objet de collection. <b>6 objets = cartouche OR</b> avec le Mode Légende."],
  ['Gagne de la poussière ✦','<div class="tdu"><div><em>🎁</em>Bonus du jour</div><div><em>📋</em>Missions</div><div><em>🎡</em>Roue de la chance</div><div><em>♻️</em>Recycle tes doubles</div></div>',"La <b>poussière ✦</b> sert à acheter des <b>skins de console</b>, forger des cartouches Or et miser aux enchères. On n’en gagne pas en jouant : passe par ces 4 moyens."],
  ['Le Vortex 🌀','<div class="tdu"><div><em>🌀</em>Apparaît sur l’accueil</div><div><em>👆</em>10 s pour taper</div><div><em>🏆</em>Meilleur score = cartouche</div><div><em>👤</em>Compte obligatoire</div></div>',"De temps en temps, une cartouche est mise en jeu : tape le plus vite possible, rejoue à volonté. <b>Il faut un compte</b> (Mon QG › Mon compte) pour que ton score compte."],
  ['Décore ta console',con(lava,"g15-tresor","015",'<span class="st" style="left:24%;top:70%">⭐</span><span class="st" style="left:70%;top:12%">🔥</span><span class="st" style="left:12%;top:30%">💜</span>'),"Dans <b>Ma console</b>, touche <b>🎨 Décorer</b> : colle tes <b>autocollants</b> sur la face et au dos. Les <b>skins</b> (Néon, Lave, Vaporwave…) s’achètent avec ta poussière."],
  ['Échange et fusionne','<div class="tdu"><div><em>🛒</em>Vends à prix fixe</div><div><em>🔨</em>Enchères</div><div><em>🤝</em>Échanges</div><div><em>⚡</em>4 doubles = 1 cartouche +</div></div>',"Dans le <b>Marché</b> : vends, échange avec tes amis, ou fusionne 4 doubles de même rareté. Vise l’<b>Or</b> et le <b>Platine Diamant</b> !"]
 ];
 var o=document.createElement("div");o.id="nbTuto";
 o.innerHTML='<button class="ov-x" type="button" aria-label="Fermer">✕</button><div class="tv"><div class="tr">'+sl.map(function(x){return '<div class="sl"><h3>'+x[0]+'</h3>'+x[1]+'<p>'+x[2]+'</p></div>'}).join("")+'</div></div><div class="dots">'+sl.map(function(){return "<i></i>"}).join("")+'</div><div class="nav"><button class="btn" type="button" id="ttP">‹ Retour</button><button class="btn gold" type="button" id="ttN">Suivant ›</button></div>';
 document.body.appendChild(o);
 var i=0,tr=o.querySelector(".tr"),dots=o.querySelectorAll(".dots i"),nb=o.querySelector("#ttN"),pb=o.querySelector("#ttP");
 function go(n){i=Math.max(0,Math.min(sl.length-1,n));tr.style.transform="translateX(-"+i*100+"%)";dots.forEach(function(d,k){d.className=k===i?"on":""});pb.style.visibility=i?"visible":"hidden";nb.textContent=i===sl.length-1?"C’est parti !":"Suivant ›"}
 var close=function(){o.remove()};
 nb.onclick=function(){i===sl.length-1?close():go(i+1)};pb.onclick=function(){go(i-1)};o.querySelector(".ov-x").onclick=close;
 var x0=null;o.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});o.addEventListener("touchend",function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(i+(d<0?1:-1));x0=null},{passive:true});
 go(0)}
async function open(){
 if(document.getElementById("nbNews"))return;if(!loaded)await load();
 var o=document.createElement("div");o.id="nbNews";
 o.innerHTML='<button class="ov-x" type="button" aria-label="Fermer">✕</button><div class="nn"><h2>Notifications</h2>'+
  (items.filter(function(i){return !i.read}).length?items.filter(function(i){return !i.read}).map(function(i){return '<div class="it'+(i.read?"":" un")+'"><b><span class="tg'+(i.kind==="tuto"?" t":"")+'">'+(i.kind==="tuto"?"TUTO":"NEWS")+'</span>'+esc(i.title)+'</b><p>'+esc(i.body)+'</p>'+(i.kind==="tuto"?'<button class="btn gold nnT" type="button" style="margin-top:10px;width:100%">▶ Voir le film</button>':'')+(i.at?'<small>'+fmt(i.at)+'</small>':'')+'</div>'}).join(""):'<div class="it"><p>Rien de nouveau pour le moment.</p><button class="btn gold nnT" type="button" style="margin-top:10px;width:100%">▶ Revoir le film</button></div>')+'</div>';
 document.body.appendChild(o);
 var close=function(){o.remove();markAll()};
 o.querySelector(".ov-x").onclick=close;o.addEventListener("click",function(e){if(e.target===o)close()});o.querySelectorAll(".nnT").forEach(function(t){t.onclick=function(){close();openTuto()}});
}
b.onclick=open;
/* le tuto est maintenant un film (film.js, chargé seulement quand on le lance) ; l’ancien reste en secours */
var _vieux=openTuto;openTuto=function(op){op=op&&op.ok?op:{};if(typeof NB!=="undefined"&&!NB.online&&!op.ok){op.titre="Je prends ma place";op.ok=function(){window.nbWantLogin&&nbWantLogin()}}if(window.nbFilm)return nbFilm(op);var s=document.createElement("script");s.src="assets/js/film.js?v=1";s.onload=function(){nbFilm(op)};s.onerror=function(){_vieux()};document.head.appendChild(s)};
window.nbLeFilm=openTuto;window.NBNews={open:open,reload:load,tuto:openTuto};
load();
setInterval(function(){
 if(typeof NB==="undefined"||!NB.sbDone)return;
 if(!loaded||(NB.online&&!b._on)){b._on=NB.online;load()}
 if(!auto&&loaded&&unread()>0&&(NB.online||!NB.sb)&&!document.getElementById("nbGate")&&!document.getElementById("nbLegal")&&!document.getElementById("nbNews")&&!document.querySelector("#nbHow .how")){auto=true;setTimeout(open,700)}
},900);
})()
