/* Fondateurs, page du joueur, chocs reçus dans Ultimate Race, image collée sur la console */
(function(){"use strict";
var $=function(i){return document.getElementById(i)},E=function(t){return window.NBX?NBX.esc(String(t)):""};
var c=document.createElement("style");c.textContent=`
#nbPg,.nbF{position:fixed;inset:0;z-index:99980;color:#fff;font:700 16px/1.4 system-ui,sans-serif}
#nbPg{background:linear-gradient(180deg,#3a1170,#b0138a 68%,#ff7a4a);overflow:auto;padding:calc(12px + env(safe-area-inset-top)) 14px calc(28px + env(safe-area-inset-bottom))}
#nbPg .w{max-width:520px;margin:0 auto}#nbPg h2,#nbPg h3,.nbF h2,.nbP-b,.nbP-n{font-family:PopTitre,Impact,sans-serif;font-weight:400;text-transform:uppercase}
#nbPg h2,.nbF h2{margin:0;color:#ffd35a;line-height:1.04;paint-order:stroke;-webkit-text-stroke:7px #120726;text-align:center;overflow-wrap:anywhere}#nbPg h2{font-size:clamp(32px,11vw,50px);text-transform:none}
.nbP-r{min-width:48px;min-height:48px;border:4px solid #120726;border-radius:12px;background:#fff;color:#120726;font:900 24px/1 system-ui;cursor:pointer}
.nbP-n{display:block;width:fit-content;margin:0 auto 8px;background:#ffd35a;color:#120726;border:3px solid #120726;border-radius:10px;padding:4px 13px;font-size:20px}
#nbPg .k{background:#1a0a3d;border:3px solid #120726;border-radius:16px;padding:13px 14px;margin-top:12px}#nbPg h3{margin:0 0 9px;font-size:22px;color:#ffd35a}
#nbPg .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px}#nbPg .g img{width:100%;display:block}#nbPg .l{display:flex;justify-content:space-between;gap:10px;padding:5px 0}
#nbPg .con{margin:6px 0 2px;min-height:150px}.nbP-b{display:block;width:100%;min-height:56px;margin-top:14px;border:4px solid #120726;border-radius:14px;box-shadow:0 5px 0 #120726;background:linear-gradient(#ffe27a,#ffb11f);color:#120726;font-size:23px;cursor:pointer}.nbP-b.v{background:#fff}
.nbP-t{display:block;width:100%;min-height:48px;margin-top:6px;background:none;border:0;color:#fff;font:800 16px system-ui;cursor:pointer}
#nbPg .m{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px;margin-top:12px}#nbPg .m button,#nbPg .m span{min-height:48px;border:3px solid #120726;border-radius:12px;background:#1a0a3d;color:#fff;font:800 15px/1.2 system-ui;padding:6px 10px;text-align:left;display:flex;gap:8px;align-items:center;overflow:hidden}#nbPg .m button{cursor:pointer}#nbPg .m b{color:#ffd35a;min-width:26px}#nbPg .m .o{opacity:.55}
.nbF{z-index:99985!important;background:rgba(8,4,24,.72);display:flex;align-items:center;justify-content:center;padding:16px}.nbF .b{width:100%;max-width:400px;max-height:100%;overflow:auto;box-sizing:border-box;background:linear-gradient(#5a22c4,#2a0f66);border:4px solid #120726;outline:3px solid #ffd35a;border-radius:20px;padding:20px 18px 12px;text-align:center}.nbF h2{font-size:34px}.nbF p{margin:10px 0 4px}.nbF .z{background:#1a0a3d;border-radius:12px;padding:11px 14px;margin-top:9px;text-align:left}.nbF .z b{color:#ffd35a}
.nbF .or{display:block;width:min(70vw,270px);margin:0 auto 10px;filter:sepia(1) saturate(4) hue-rotate(-8deg) brightness(1.15) drop-shadow(0 0 14px #ffcf40)}
.amb{position:relative;width:min(46vw,170px);margin:0 auto 10px;transform:rotate(-5deg);filter:drop-shadow(0 0 22px #ffd35a)}.amb img{width:100%;display:block}.amb b{position:absolute;left:4%;right:4%;top:52%;background:linear-gradient(#ffe27a,#ffb11f);border:3px solid #120726;color:#120726;font:400 clamp(20px,7vw,28px)/1.1 PopTitre,Impact,sans-serif;text-align:center;padding:3px 0;transform:rotate(-3deg)}
.sko-photo::before{display:none}.sko-photo::after{background:var(--nbImg) center/cover;opacity:1}.sko-photo.nb-con{filter:none}
#nbHome2#nbHome2 .nb-hsk{position:absolute;inset:0;pointer-events:none}`;document.head.appendChild(c);

/* ---- image collée : elle reste sur l’appareil ---- */
var KI="nbImgCon",KO="nbImgOn",img="";try{img=localStorage.getItem(KI)||""}catch(e){}
function pose(){document.documentElement.style.setProperty("--nbImg",img?'url("'+img+'")':"none")}pose();
var I=window.nbImg={on:function(){try{return !!img&&localStorage.getItem(KO)==="1"}catch(e){return false}},off:function(){try{localStorage.removeItem(KO)}catch(e){}},
 ouvre:function(){boite("nbIm",'<h2>Ton image sur ta console</h2><p>Choisis une photo ou un dessin. Elle reste sur ton appareil : personne d’autre ne la voit.</p><button type="button" class="nbP-b" id="imC">'+(img?"Changer d’image":"Choisir une image")+'</button>'+(img&&!I.on()?'<button type="button" class="nbP-b v" id="imR">Remettre mon image</button>':"")+(img?'<button type="button" class="nbP-t" id="imX">Enlever mon image</button>':"")+'<button type="button" class="nbP-t" id="imN">Fermer</button><input type="file" id="imF" accept="image/*" style="display:none">');
  $("imC").onclick=function(){$("imF").click()};$("imN").onclick=function(){ferme("nbIm")};
  if($("imR"))$("imR").onclick=function(){met()};if($("imX"))$("imX").onclick=function(){I.off();try{localStorage.removeItem(KI)}catch(e){}img="";pose();ferme("nbIm");NB.refresh()};
  $("imF").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var u=URL.createObjectURL(f),m=new Image();
   m.onload=function(){var W=876,H=410,k=Math.max(W/m.width,H/m.height),v=document.createElement("canvas");v.width=W;v.height=H;v.getContext("2d").drawImage(m,(W-m.width*k)/2,(H-m.height*k)/2,m.width*k,m.height*k);URL.revokeObjectURL(u);
    img=v.toDataURL("image/jpeg",.82);try{localStorage.setItem(KI,img)}catch(e){toast("Image trop lourde pour ce téléphone.")}pose();met()};
   m.onerror=function(){toast("Cette image ne s’ouvre pas. Essaie-en une autre.")};m.src=u}}};
function met(){try{localStorage.setItem(KO,"1")}catch(e){}ferme("nbIm");NB.refresh().then(function(){if($("nbPg")&&NB.online)nbPage(NB.pseudo);toast("C’est collé !")})}

/* ---- ambassadeur : une seule idée forte, montrée ---- */
window.nbAmbVue=function(){boite("nbAb",'<div class="amb"><img src="assets/carts/cart-009.svg" alt=""><b>TON NOM</b></div><h2>Ta cartouche<br>à ton nom</h2><p>Tu as une chaîne TikTok, Twitch ou YouTube ? Parle du jeu, et on crée ensemble <b>ta</b> cartouche.</p><div class="z">👀 Tes réseaux affichés dans le jeu</div><div class="z">🎮 Ta console à ton style</div><button type="button" class="nbP-b" id="avY">Je veux la mienne</button><p style="font-size:14px;margin:9px 0 0">18 ans et plus. On choisit parmi les candidatures.</p><button type="button" class="nbP-t" id="avN">Plus tard</button>');
 $("avN").onclick=function(){ferme("nbAb")};$("avY").onclick=function(){ferme("nbAb");try{localStorage.setItem("nbAmbV1","1")}catch(e){}if(!NB.online){window.nbAmbCand=true;nbWantLogin();return}nbCandidat()}};

/* ---- petites fenêtres ---- */
function boite(id,h){ferme(id);var o=document.createElement("div");o.id=id;o.className="nbF";o.setAttribute("role","dialog");o.innerHTML='<div class="b">'+h+"</div>";document.body.appendChild(o);return o}
function ferme(id){var o=$(id);if(o)o.remove()}
function rpc(n,a){return NB.sb.rpc(n,a||{}).then(function(r){if(r.error)throw r.error;return r.data})}

/* ---- l’accueil montre la console du joueur ---- */
function coque(){var h=$("hrHero");if(!h||!window.NBX||!NB.S)return;var k=NB.S.player.console_skin,s=NBX.SKM[k],o=h.querySelector(".nb-hsk");if(!s){if(o)o.remove();return}
 if(o&&o.dataset.k===String(k))return;if(!o){o=document.createElement("div");h.insertBefore(o,h.querySelector(".hr-ec"))}o.dataset.k=k;o.className="nb-hsk"+NBX.skO(k);o.style.cssText="--f:"+NBX.skinFilter(k)+";--h:"+(s.h||0)+"deg;--g:"+(s.g||"#fff")+";--ad:"+(s.d||"3s")}

/* ---- page d’un joueur ---- */
function page(h){ferme("nbPg");var o=document.createElement("div");o.id="nbPg";o.innerHTML='<div class="w"><button type="button" class="nbP-r" id="pgX" aria-label="Retour">‹</button>'+h+"</div>";document.body.appendChild(o);$("pgX").onclick=function(){ferme("nbPg")};return o}
window.nbPage=function(p){page('<p style="text-align:center">Chargement…</p>');rpc("nebula_joueur",{p_pseudo:p}).then(function(v){
 if(!$("nbPg"))return;if(!v||!v.found||v.hidden){page('<h2>'+(v&&v.hidden?E(v.pseudo):"Joueur introuvable")+'</h2><p style="text-align:center">'+(v&&v.hidden?"Ce joueur a masqué sa page.":"Vérifie le pseudo.")+"</p>");return}
 var moi=NB.online&&v.pseudo===NB.pseudo,skin=moi&&I.on()?201:v.skin,med=["🥇","🥈","🥉"];
 page((v.num?'<span class="nbP-n">👑 Fondateur n° '+v.num+"</span>":"")+"<h2>"+E(v.pseudo)+'</h2><div class="con">'+NBX.con3(skin,v.slots,v.back,"mini")+"</div>"
 +(moi?'<button type="button" class="nbP-b" id="pgS">Partager ma page</button><button type="button" class="nbP-b v" id="pgI">🖼️ Coller mon image</button>':!NB.online?'<button type="button" class="nbP-b" id="pgC">Créer ma page</button>':"")
 +'<div class="k"><h3>'+v.carts.length+" cartouche"+(v.carts.length>1?"s":"")+'</h3><div class="g">'+(v.carts.length?v.carts.map(function(x){return '<img src="'+NBX.cartSrc(x.game_id,x.gold)+'" alt="'+E((NBX.NEB20[x.game_id-1]||["Cartouche"])[0])+'">'}).join(""):"")+"</div></div>"
 +(v.records.length?'<div class="k"><h3>Records</h3>'+v.records.map(function(r){return '<div class="l"><span>'+(med[r.r-1]||r.r+"e")+" "+E((NBX.NEB20[r.g-1]||["Jeu"])[0])+"</span><b>"+r.s+"</b></div>"}).join("")+"</div>":"")
 +(v.chocs?'<div class="k">💥 Percuté '+v.chocs+" fois dans Ultimate Race</div>":""));
 NBX.hydrate3D($("nbPg"));
 if($("pgS"))$("pgS").onclick=function(){var u="https://pop-nebula.pages.dev/joueur?n="+encodeURIComponent(v.pseudo),t="Ma page PoP Nebula"+(v.num?", Fondateur n° "+v.num:"");if(navigator.share)navigator.share({title:t,text:t,url:u}).catch(function(){});else navigator.clipboard.writeText(u).then(function(){toast("Lien copié !")},function(){toast(u)})};
 if($("pgI"))$("pgI").onclick=I.ouvre;if($("pgC"))$("pgC").onclick=function(){ferme("nbPg");nbWantLogin()}
}).catch(function(){page('<p style="text-align:center">Pas de connexion. Réessaie.</p>')})};

/* ---- le mur des Fondateurs ---- */
window.nbMur=function(){page('<h2>Les 100 Fondateurs</h2><p style="text-align:center">Chargement…</p>');rpc("nebula_fondateurs_liste").then(function(d){window.nbFond=d;if(!$("nbPg"))return;
 page('<h2>Les 100 Fondateurs</h2><p style="text-align:center">'+(d.reste>0?"Encore <b>"+d.reste+" places</b>. Après, c’est fini pour toujours.":"Toutes les places sont prises.")+"</p>"+(!NB.online&&d.reste>0?'<button type="button" class="nbP-b" id="pgC">Je prends le n° '+(101-d.reste)+"</button>":"")
 +'<div class="m">'+d.liste.map(function(x){return x.p?'<button type="button" data-p="'+E(x.p)+'"><b>'+x.n+"</b>"+E(x.p)+"</button>":'<span class="o"><b>'+x.n+"</b>Joueur masqué</span>"}).join("")+(d.reste>0?'<span class="o"><b>'+(101-d.reste)+"</b>Toi ?</span>":"")+"</div>");
 $("nbPg").querySelectorAll("[data-p]").forEach(function(b){b.onclick=function(){nbPage(b.dataset.p)}});if($("pgC"))$("pgC").onclick=function(){ferme("nbPg");nbWantLogin()}}).catch(function(){page('<p style="text-align:center">Pas de connexion. Réessaie.</p>')})};

/* ---- menu Plus ---- */
[["nbPlusPg",function(){NB.online?nbPage(NB.pseudo):nbWantLogin()}],["nbPlusMur",nbMur],["nbPlusIm",I.ouvre]].forEach(function(a){var b=$(a[0]);if(b)b.onclick=function(){$("nbPlusX").click();a[1]()}});

/* ---- au démarrage ---- */
var q="";try{q=new URLSearchParams(location.search).get("joueur")||""}catch(e){}
var pret=0,t=setInterval(function(){if(typeof NB==="undefined"||!NB.sbDone||!window.NBX)return;coque();if(!NB.sb)return;
 if(!pret){pret=1;rpc("nebula_fondateurs_liste").then(function(d){window.nbFond=d}).catch(function(){window.nbFond={reste:0,liste:[]}});if(q){nbPage(q.slice(0,20));try{history.replaceState(null,"",location.pathname)}catch(e){}}}
 if(NB.online&&NB.user&&NB._fo!==NB.user.id&&!$("nbSplash")){NB._fo=NB.user.id;compte()}},400);
function compte(){rpc("nebula_fondateur").then(function(f){
  if(!f||!f.num||!f.neuf)return false;
  return NB.refresh().then(function(){return new Promise(function(ok){boite("nbFo",'<img class="or" src="assets/console-open.svg" alt=""><h2>Tu es Fondateur<br>n° '+f.num+'</h2><p>Ta console dorée est à toi pour toujours. Tu as aussi ta page, à montrer à qui tu veux.</p><button type="button" class="nbP-b" id="foP">Voir ma page</button><button type="button" class="nbP-t" id="foN">Plus tard</button>');
   $("foP").onclick=function(){ferme("nbFo");ok(true);nbPage(NB.pseudo)};$("foN").onclick=function(){ferme("nbFo");ok(true)}})})
 }).catch(function(){return false}).then(function(vu){if(vu)return;
  return rpc("nebula_chocs_lire").then(function(l){if(!l||!l.length)return;
   boite("nbCh","<h2>Pendant ton absence…</h2><p>Ta voiture roulait dans les courses des autres.</p>"+l.map(function(x){return '<div class="z">💥 <b>'+(x.p?E(x.p):"Un inconnu")+"</b> t’a percuté "+x.n+" fois</div>"}).join("")+'<button type="button" class="nbP-b" id="chY">Me venger</button><button type="button" class="nbP-t" id="chN">Plus tard</button>');
   $("chY").onclick=function(){location.href="games/g28-city-chaos/index.html?pop=1"};$("chN").onclick=function(){ferme("nbCh")}})}).catch(function(){})}
})();
