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
.nbF .or{display:block;width:min(70vw,270px);margin:0 auto 10px;filter:drop-shadow(0 0 14px #ffcf40)}
.pact{font-size:64px;line-height:1;margin-bottom:8px;filter:drop-shadow(0 0 18px #ffcf40)}
.amb{position:relative;width:min(46vw,170px);margin:0 auto 10px;transform:rotate(-5deg);filter:drop-shadow(0 0 22px #ffd35a)}.amb img{width:100%;display:block}.amb b{position:absolute;left:4%;right:4%;top:52%;background:linear-gradient(#ffe27a,#ffb11f);border:3px solid #120726;color:#120726;font:400 clamp(20px,7vw,28px)/1.1 PopTitre,Impact,sans-serif;text-align:center;padding:3px 0;transform:rotate(-3deg)}
.sko.sko-photo::before{display:none}.sko.sko-photo::after{background:url(assets/console-cadre.svg) center/100% 100% no-repeat,var(--nbImg) center/cover;opacity:1!important;mix-blend-mode:normal}.sko-photo.nb-con{filter:none}
.sko.sko-dos::after{-webkit-mask-image:url(assets/console-dosmask.svg);mask-image:url(assets/console-dosmask.svg)}
.sko.sko-or::before{background-image:url(assets/console-or.svg);filter:none}.nb-con.sko-or::before{-webkit-mask:none;mask:none}
.sko.sko-or::after{opacity:1!important;background:linear-gradient(110deg,transparent 40%,rgba(255,255,255,.95) 50%,transparent 60%) 130% 0/260% 100% no-repeat;animation:nbOr 3.2s ease-in-out infinite}@keyframes nbOr{0%,35%{background-position:130% 0}75%,100%{background-position:-60% 0}}
#nbHome2#nbHome2 .hr-hero .nb3m{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;margin:0}
#nbHome2#nbHome2 .hr-hero .hr-ec{z-index:4}#nbHome2#nbHome2 .hr-hero .nb-slots{z-index:6}
.hr-hero .nb3-front::before,.hr-hero .nb3-back::before{content:"";position:absolute;left:-3.42%;right:-3.42%;top:-7.32%;bottom:-7.32%;background:url(assets/console-contour.svg) center/100% 100% no-repeat}
#nbHome2#nbHome2 .hr-hero{z-index:8}.hr-hero .nb3m .nb3-scene{perspective:1700px}.hr-hero .nb3-s{box-shadow:0 0 0 max(4px,.9vmin) #0d0520!important}
@media(orientation:portrait){#nbHome2#nbHome2{--ca:min(calc(146*var(--u)),calc(var(--fh,300px)*.25));row-gap:calc(10*var(--u))!important;padding-bottom:calc(80px + env(safe-area-inset-bottom))!important}#nbHome2#nbHome2 #hrPortes{height:calc(80*var(--u))}#nbHome2#nbHome2 #hrPortes b{font-size:calc(25*var(--u));bottom:calc(6*var(--u))}#nbHome2#nbHome2 #hrPortes .mi b{bottom:calc(23*var(--u))}#nbHome2#nbHome2 #hrPortes small{font-size:calc(13.5*var(--u));bottom:calc(6*var(--u))}#nbHome2#nbHome2 .hr-cta .hr-tx b{font-size:calc(25*var(--u))!important}#nbHome2#nbHome2 .hr-cta,#nbHome2#nbHome2 .hr-cta.st{height:calc(56*var(--u))!important}#nbHome2#nbHome2 .hr-title{margin-bottom:calc(30*var(--u))!important}#nbHome2#nbHome2 .hr-hero{width:min(calc(374*var(--u)),calc(var(--fh,300px)*1.1));margin-bottom:calc(var(--fh,300px)*.1)}
#nbHome2#nbHome2 .hr-fan img,#nbHome2#nbHome2 .hr-fan img.c{bottom:auto!important;top:calc(5*var(--u))!important;width:calc(var(--ca)*.82)!important}#nbHome2#nbHome2 .hr-fan img.c{top:0!important;width:var(--ca)!important}
#nbHome2#nbHome2 .hr-fan img:nth-child(2){transform:translateX(-50%) translateX(calc(var(--ca)*-1.02)) rotate(-9deg)!important}#nbHome2#nbHome2 .hr-fan img:nth-child(4){transform:translateX(-50%) translateX(calc(var(--ca)*1.02)) rotate(9deg)!important}}`;document.head.appendChild(c);

/* ---- image collée : elle reste sur l’appareil ---- */
var KI="nbImgCon",KO="nbImgOn",img="";try{img=localStorage.getItem(KI)||""}catch(e){}
function pose(){document.documentElement.style.setProperty("--nbImg",img?'url("'+img+'")':"none")}pose();
var I=window.nbImg={on:function(){try{return !!img&&localStorage.getItem(KO)==="1"}catch(e){return false}},off:function(){try{localStorage.removeItem(KO)}catch(e){}},
 ouvre:function(){boite("nbIm",'<h2>Ton image sur ta console</h2><p>Choisis une photo ou un dessin. Elle reste sur ton appareil : personne d’autre ne la voit.</p><button type="button" class="nbP-b" id="imC">'+(img?"Changer d’image":"Choisir une image")+'</button>'+(img&&!I.on()?'<button type="button" class="nbP-b v" id="imR">Remettre mon image</button>':"")+(aOr()?'<button type="button" class="nbP-b v" id="imO">👑 Prendre la console d’or</button>':img&&I.on()?'<button type="button" class="nbP-t" id="imX">Enlever mon image</button>':"")+'<button type="button" class="nbP-t" id="imN">Fermer</button><input type="file" id="imF" accept="image/*" style="display:none">');
  $("imC").onclick=function(){$("imF").click()};$("imN").onclick=function(){ferme("nbIm")};
  if($("imO"))$("imO").onclick=function(){var p=NB.S.player;NBX.O.equip(p.sticker_slots||[],200,p.sticker_back||[]).then(function(){ferme("nbIm");return NB.refresh()}).then(function(){if($("nbPg")&&NB.online)nbPage(NB.pseudo);toast("Console d’or !")}).catch(function(e){toast(e.message||"Pas de connexion. Réessaie.")})};
  if($("imR"))$("imR").onclick=function(){met()};if($("imX"))$("imX").onclick=function(){I.off();try{localStorage.removeItem(KI)}catch(e){}img="";pose();ferme("nbIm");NB.refresh()};
  $("imF").onchange=function(){var f=this.files&&this.files[0];if(!f)return;var u=URL.createObjectURL(f),m=new Image();
   m.onload=function(){var W=876,H=410,k=Math.max(W/m.width,H/m.height),v=document.createElement("canvas");v.width=W;v.height=H;v.getContext("2d").drawImage(m,(W-m.width*k)/2,(H-m.height*k)/2,m.width*k,m.height*k);URL.revokeObjectURL(u);
    img=v.toDataURL("image/jpeg",.82);try{localStorage.setItem(KI,img)}catch(e){toast("Image trop lourde pour ce téléphone.")}pose();met()};
   m.onerror=function(){toast("Cette image ne s’ouvre pas. Essaie-en une autre.")};m.src=u}}};
function aOr(){return NB.online&&NB.S&&(NB.S.items||[]).some(function(i){return i.kind==="skin"&&i.id===200})&&NB.S.player.console_skin!==200}
function met(){try{localStorage.setItem(KO,"1")}catch(e){}ferme("nbIm");NB.refresh().then(function(){if($("nbPg")&&NB.online)nbPage(NB.pseudo);toast("C’est collé !")})}

/* ---- ambassadeur : une seule idée forte, montrée ---- */
window.nbAmbVue=function(){boite("nbAb",'<div class="amb"><img src="assets/carts/cart-009.svg" alt=""><b>TON NOM</b></div><h2>Ta cartouche<br>à ton nom</h2><p>Tu as une chaîne TikTok, Twitch ou YouTube ? Parle du jeu, et on crée ensemble <b>ta</b> cartouche.</p><div class="z">👀 Tes réseaux affichés dans le jeu</div><div class="z">🎮 Ta console à ton style</div><button type="button" class="nbP-b" id="avY">Je veux la mienne</button><p style="font-size:14px;margin:9px 0 0">18 ans et plus. On choisit parmi les candidatures.</p><button type="button" class="nbP-t" id="avN">Plus tard</button>');
 $("avN").onclick=function(){ferme("nbAb")};$("avY").onclick=function(){ferme("nbAb");try{localStorage.setItem("nbAmbV1","1")}catch(e){}if(!NB.online){window.nbAmbCand=true;nbWantLogin();return}nbCandidat()}};

/* ---- page d’une cartouche : JOUER en grand, puis trois touches ; le reste est rangé dedans ---- */
var cs=document.createElement("style");cs.textContent=`.nb-dbl{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:12px;margin-top:10px}.nb-dbl button{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 6px 9px;border:3px solid #120726;border-radius:14px;background:#3a1690;color:#fff;cursor:pointer;min-width:0}.nb-dbl img{width:100%;max-width:120px;display:block}.nb-dbl b{font:400 16px/1.1 PopTitre,Impact,sans-serif;max-width:100%;overflow-wrap:anywhere}.nb-dbl span{font:800 13px system-ui;color:#ffd35a}.nb-dbl i{position:absolute;right:-6px;top:-7px;min-width:30px;padding:3px 6px;border:3px solid #120726;border-radius:10px;background:#ff2d86;color:#fff;font:400 17px/1.1 PopTitre,Impact,sans-serif;text-align:center}
.ck{width:min(100%,430px);margin:12px auto 0;display:grid;grid-template-columns:repeat(var(--n,3),1fr);gap:11px}.ck button{border:4px solid #120726;border-radius:14px;box-shadow:0 5px 0 #120726;color:#fff;font:400 18px/1.1 PopTitre,Impact,sans-serif;cursor:pointer;min-height:82px;padding:8px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-width:0}.ck button i{font:normal 27px/1 system-ui}.ck .j{grid-column:1/-1;flex-direction:row;min-height:66px;background:linear-gradient(#5dff9b,#12c95a);color:#120726;font-size:33px}.ck .o{background:linear-gradient(#ffe27a,#ffb11f);color:#120726}.ck .d{background:linear-gradient(#ff5aa8,#d81a6c)}.ck .p{background:linear-gradient(#4db4ff,#1668e0)}#nbCk{z-index:100001!important}.ck button:active{transform:translateY(4px);box-shadow:0 1px 0 #120726}
@media(orientation:landscape) and (max-height:480px){.ck{gap:8px;margin-top:6px}.ck button{min-height:54px;font-size:15px;gap:2px}.ck button i{font-size:19px}.ck .j{min-height:48px;font-size:25px}}`;document.head.appendChild(cs);
window.nbCartOutils=function(ov,id,fin){var n=ov.querySelector(".nbc3-in"),q=function(i){return ov.querySelector(i)},ech=q("#c3X2"),ven=q("#c3A"),rec=q("#c3R"),fo=q("#c3Fg"),fp=q("#c3Fp"),par=[].slice.call(n.children).filter(function(e){return e.tagName==="BUTTON"}).pop(),plat=!!q(".nb-dust"),c=(NB.S.carts||[]).find(function(x){return x.game_id===id})||{},dbl=Math.max(0,(c.qty||1)-1),or=!!(c.gold||fp||plat);
 n.querySelectorAll(".nbc3-b").forEach(function(e){e.remove()});if(par)par.remove();var d=q(".nbc3-d");if(d){var s=d.textContent.replace(/^.*— /,"");d.textContent=s.charAt(0).toUpperCase()+s.slice(1)}
 var T=[];if(!plat)T.push(["o",or?"💎":"⭐",or?"Platine":"En or",function(){boite("nbCk",or?'<h2>💎 Platine</h2><p>La plus rare de toutes.</p><button type="button" class="nbP-b" data-a="p">Fabriquer pour 2 500 ✦</button><button type="button" class="nbP-t" data-a="">Fermer</button>':'<h2>⭐ Cartouche en or</h2><p>'+(fo?"Il faut 600 ✦ et 1 double. Tu as "+mil(NB.S.player.star_dust)+" ✦.":"Trouve les 6 objets du jeu, ou gagne d’abord un double.")+"</p>"+(fo?'<button type="button" class="nbP-b" data-a="f">Fabriquer</button>':"")+'<button type="button" class="nbP-t" data-a="g">Comment ça marche ?</button><button type="button" class="nbP-t" data-a="">Fermer</button>')}]);
 if(ech)T.push(["d","🔁",dbl?"Doubles x"+dbl:"Échanger",function(){if(!dbl){ech.onclick();return}boite("nbCk","<h2>"+dbl+" double"+(dbl>1?"s":"")+'</h2><p>Ta cartouche à toi reste toujours dans ta collection.</p><button type="button" class="nbP-b" data-a="e">Échanger avec un ami</button>'+(ven?'<button type="button" class="nbP-b" data-a="v">Vendre</button>':"")+(rec?'<button type="button" class="nbP-b v" data-a="r">Recycler : +30 ✦</button>':"")+'<button type="button" class="nbP-t" data-a="">Fermer</button>')}]);
 if(par)T.push(["p","📤","Partager",function(){par.onclick()}]);
 var k=document.createElement("div");k.className="ck";k.style.setProperty("--n",T.length||1);k.innerHTML='<button type="button" class="j">▶ JOUER</button>'+T.map(function(t){return '<button type="button" class="'+t[0]+'"><i>'+t[1]+"</i>"+t[2]+"</button>"}).join("");n.appendChild(k);
 k.querySelector(".j").onclick=function(){fin();nbJoue(id)};var A={e:ech,v:ven,r:rec,f:fo,p:fp};
 T.forEach(function(t,i){k.children[i+1].onclick=function(){t[3]();var b=$("nbCk");if(b)b.querySelectorAll("[data-a]").forEach(function(x){x.onclick=function(){var a=x.dataset.a;ferme("nbCk");if(a==="g")window.nbGuide&&nbGuide();else if(A[a])A[a].onclick()}})}})};

/* ---- petites fenêtres ---- */
function boite(id,h){ferme(id);var o=document.createElement("div");o.id=id;o.className="nbF";o.setAttribute("role","dialog");o.innerHTML='<div class="b">'+h+"</div>";document.body.appendChild(o);return o}
function ferme(id){var o=$(id);if(o)o.remove()}
function rpc(n,a){return NB.sb.rpc(n,a||{}).then(function(r){if(r.error)throw r.error;return r.data})}

/* ---- l’accueil : la console du joueur en 3D, elle tourne seule et se tourne au doigt ; un petit appui ouvre la partie ---- */
function coque(){var h=$("hrHero");if(!h||!window.NBX||!NB.S||!h.offsetWidth)return;var p=NB.S.player,k=JSON.stringify([p.console_skin,p.sticker_slots,p.sticker_back,h.offsetWidth]);if(h.dataset.k===k)return;h.dataset.k=k;
 var ec=h.querySelector(".hr-ec"),t=document.createElement("div"),sv=h.querySelector(":scope>svg"),old=h.querySelector(".nb3m"),ry=old&&old._s?old._s.ry:-20;if(sv)sv.remove();t.innerHTML=NBX.con3(p.console_skin,p.sticker_slots,p.sticker_back,"hro");
 var n=t.firstChild;if(ec)h.appendChild(ec);if(old)old.remove();h.appendChild(n);NBX.hydrate3D(h);if(n._s){n._s.ry=ry;n._s.set()}var f=n.querySelector(".nb3-front .nb-con");if(ec&&f)f.appendChild(ec);
 if(!h._t){h._t=1;var x0=0,y0=0,m=0;h.addEventListener("pointerdown",function(e){x0=e.clientX;y0=e.clientY;m=0},true);h.addEventListener("pointermove",function(e){if(Math.hypot(e.clientX-x0,e.clientY-y0)>9)m=1},true);h.addEventListener("click",function(e){if(m){e.stopImmediatePropagation();e.preventDefault()}},true)}}

/* ---- le tapis roulant : toutes les cartouches défilent de droite à gauche, sans fin. On peut les pousser au doigt, un appui ouvre la cartouche ---- */
(function(){var f=document.querySelector("#nbHome2 .hr-fan");if(!f)return;var c=document.createElement("style");c.textContent=`#nbHome2#nbHome2 .hr-fan>img{display:none!important}
#hrTap{position:absolute;left:-40px;right:-40px;top:0;height:calc(var(--ca)*1.36);touch-action:pan-y;cursor:grab;--ca:calc(212*var(--u))}@media(orientation:portrait){#nbHome2 #hrTap{--ca:inherit}}@media(orientation:landscape){#nbHome2 #hrTap{top:50%;margin-top:calc(var(--ca)*-.68)}}
#hrTap .ru{position:absolute;left:0;right:0;bottom:0;height:calc(var(--ca)*.2);background:#3b2a66;border:solid #0d0520;border-width:calc(4*var(--u)) 0;box-shadow:0 calc(5*var(--u)) 0 rgba(13,5,32,.35)}#hrTap .ru i{position:absolute;left:0;right:0;top:50%;height:calc(var(--ca)*.035);margin-top:calc(var(--ca)*-.017);background:repeating-linear-gradient(90deg,#ffd35a 0 26px,transparent 26px 56px)}
#nbHome2#nbHome2 #hrTap img{display:block!important;position:absolute!important;left:0!important;top:0!important;bottom:auto!important;margin:0!important;width:var(--ca)!important;height:auto!important;z-index:2!important;will-change:transform;-webkit-user-drag:none;user-select:none;-webkit-user-select:none;filter:drop-shadow(calc(4*var(--u)) calc(5*var(--u)) 0 #0d0520)!important}`;document.head.appendChild(c);
 var t=document.createElement("div");t.id="hrTap";t.innerHTML='<div class="ru"><i></i></div>';f.appendChild(t);var L=[25,18,27,3,28,12,9,21,15,24,1,26,5,14,22,2,11,16,7,19,10,23,8,4,17,20,13,6],I=[],off=0,v=0,g=null,av=0,W=0,P=0,ru=t.querySelector("i");
 function pose(){var w=t.clientWidth,p=(I[0]?I[0].clientWidth:0)*1.13;if(!w)return;if(!p)p=130;var n=Math.min(L.length,Math.ceil(w/p)+2);while(I.length<n){var m=new Image();m.alt="";m.draggable=false;t.appendChild(m);I.push(m)}while(I.length>n)I.pop().remove();W=w;P=(I[0].clientWidth||115)*1.13}
 function src(id){var o=NB.S&&(NB.S.carts||[]).find(function(q){return q.game_id===id});return NBX.cartSrc(id,!!(o&&o.gold))}
 function tour(n){requestAnimationFrame(tour);var dt=av?Math.min(.05,(n-av)/1000):0;av=n;if(document.hidden||!window.NBX||typeof NB==="undefined"||!f.offsetParent)return;if(!P||I.length<2||t.clientWidth!==W||(n/500|0)!==(n-dt*1000)/500|0)pose();if(!P)return;
  if(!g){off+=(46+v)*dt;v*=Math.pow(.06,dt)}var k=Math.floor(off/P);for(var i=0;i<I.length;i++){var a=k+i,m=I[((a%I.length)+I.length)%I.length],id=L[((a%L.length)+L.length)%L.length];if(m._id!==id){m._id=id;m.src=src(id)}m.style.setProperty("transform","translate3d("+(a*P-off).toFixed(1)+"px,"+(Math.sin(n/420+a*1.7)*2.5).toFixed(1)+"px,0) rotate("+(a%2?3:-3)+"deg)","important")}
  ru.style.backgroundPositionX=(-(off%56)).toFixed(1)+"px"}requestAnimationFrame(tour);
 t.addEventListener("pointerdown",function(e){g={x:e.clientX,x0:e.clientX,y0:e.clientY,m:0,t:e.target,h:performance.now()};v=0;try{t.setPointerCapture(e.pointerId)}catch(z){}});
 t.addEventListener("pointermove",function(e){if(!g)return;var d=g.x-e.clientX,h=performance.now();off+=d;v=d/Math.max(8,h-g.h)*1000;g.h=h;g.x=e.clientX;if(Math.hypot(e.clientX-g.x0,e.clientY-g.y0)>9)g.m=1});
 t.addEventListener("pointerup",function(){var q=g;g=null;if(q&&performance.now()-q.h>90)v=0;v=Math.max(-1600,Math.min(1600,v));if(q&&!q.m&&q.t._id)nbOpenItem("cart",q.t._id)});t.addEventListener("pointercancel",function(){g=null;v=0})})();

/* ---- décor vivant derrière la console : rayons, hélicoptère, nuages, étincelles ---- */
(function(){var s=document.querySelector("#nbHome2 .hr-sky");if(!s)return;var v=document.createElement("div");v.id="hrVie";v.setAttribute("aria-hidden","true");var h='<i class="ry"></i><i class="ha"></i><i class="nu"></i><i class="nu b"></i>';
 for(var i=0;i<14;i++)h+='<i class="et" style="left:'+(4+(i*37)%93)+"%;animation-delay:-"+(i*.83).toFixed(2)+"s;animation-duration:"+(6+i%5)+"s;--z:"+(.5+(i%4)*.25)+'">✦</i>';
 h+='<svg class="he" viewBox="0 0 150 70"><g fill="#0d0520"><path d="M44 30q24-14 50 0l44-7 6-12 6 1-3 22-50 9q-12 16-44 12-18-3-18-14 0-6 9-11z"/><path d="M62 57h42v4H58z"/></g><path d="M46 33q12-9 22-8v13H40q1-3 6-5z" fill="#37e0ff"/><rect class="pa" x="12" y="13" width="112" height="4" rx="2" fill="#0d0520"/><rect x="66" y="14" width="4" height="12" fill="#0d0520"/><circle class="fe" cx="146" cy="12" r="4" fill="#ff2d86"/></svg>';v.innerHTML=h;s.after(v);
 var c=document.createElement("style");c.textContent=`#hrVie{position:absolute;inset:0;overflow:hidden;pointer-events:none}#hrVie i{position:absolute;font-style:normal}
#hrVie .ry{left:50%;top:44%;width:190vmax;height:190vmax;margin:-95vmax 0 0 -95vmax;background:repeating-conic-gradient(rgba(255,255,255,.2) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(circle,#000 0 16%,transparent 44%);mask:radial-gradient(circle,#000 0 16%,transparent 44%);animation:viR 46s linear infinite}
#hrVie .ha{left:50%;top:44%;width:120vmin;height:120vmin;margin:-60vmin 0 0 -60vmin;background:radial-gradient(circle,rgba(255,45,134,.6),rgba(255,45,134,0) 62%);animation:viP 2.6s ease-in-out infinite}
#hrVie .nu{top:21%;left:0;width:46vmin;height:4vmin;background:#c23f9a;opacity:.7;transform:translateX(-60vmin) skewX(-45deg);animation:viN 24s linear infinite}#hrVie .nu.b{top:33%;width:30vmin;height:3vmin;animation-duration:33s;animation-delay:-14s;background:#ff7a9a}
#hrVie .et{bottom:-30px;color:#fff3b0;font-size:22px;animation:viE 8s linear infinite}
#hrVie .he{position:absolute;left:0;top:39.5%;width:min(22vmin,130px);animation:viH 19s linear infinite}#hrVie .pa{transform-origin:68px 15px;animation:viA .16s linear infinite alternate}#hrVie .fe{animation:viF 1s steps(2) infinite}
@keyframes viR{to{transform:rotate(360deg)}}@keyframes viP{50%{transform:scale(1.18);opacity:.55}}@keyframes viN{to{transform:translateX(calc(100vw + 60vmin)) skewX(-45deg)}}@keyframes viE{0%{transform:translateY(0) scale(var(--z)) rotate(0);opacity:0}12%{opacity:.95}100%{transform:translateY(-105vh) scale(var(--z)) rotate(200deg);opacity:0}}@keyframes viH{0%{transform:translate(105vw,0) rotate(-5deg)}25%{transform:translate(70vw,-14px) rotate(-5deg)}50%{transform:translate(35vw,8px) rotate(-5deg)}62%,100%{transform:translate(-40vmin,-10px) rotate(-5deg)}}@keyframes viA{to{transform:scaleX(.25)}}@keyframes viF{50%{opacity:.15}}
/* les deux portes battent, l'une après l'autre */
#nbHome2 #hrPortes .pt{animation:viO 1.8s ease-in-out infinite}#nbHome2 #hrPortes .mi{animation-delay:-.9s}
@keyframes viO{0%,55%,100%{scale:1;filter:brightness(1)}20%{scale:1.055;filter:brightness(1.18)}}
@media(orientation:landscape){#hrVie .ry,#hrVie .ha{top:46%}#hrVie .he{top:12%}}
@media(prefers-reduced-motion:reduce){#hrVie *,#nbHome2 #hrPortes .pt{animation:none!important}#hrVie .et,#hrVie .he{display:none}}`;document.head.appendChild(c)})();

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
 if(!pret){pret=1;ligne();var h0=$("home"),la=true,nx=0;setTimeout(function(){nouvelles(1);nx=1},4000);setInterval(function(){if(!document.hidden)nouvelles()},90000);
  if(h0)new MutationObserver(function(){var a=h0.classList.contains("active");if(a&&!la&&nx&&!$("nbBa"))setTimeout(function(){nouvelles(1)},500);la=a}).observe(h0,{attributes:true,attributeFilter:["class"]});rpc("nebula_fondateurs_liste").then(function(d){window.nbFond=d}).catch(function(){window.nbFond={reste:0,liste:[]}});if(q){nbPage(q.slice(0,20));try{history.replaceState(null,"",location.pathname)}catch(e){}}}
 if(NB.online&&NB.user&&NB._fo!==NB.user.id&&!$("nbSplash")){NB._fo=NB.user.id;compte()}},400);
/* ---- le pactole du jour ---- */
function mil(n){return String(n).replace(/\B(?=(\d{3})+$)/g,"\u202f")}
function duree(s){var h=Math.floor(s/3600),m=Math.max(1,Math.floor(s%3600/60));return h?h+" h "+(m<10?"0":"")+m:m+" min"}
function course(){location.href="games/g28-city-chaos/index.html?pop=1"}
var PT='<div class="pact">💰</div>';
window.nbPactole=function(d){function vue(p){boite("nbPc",PT+(p.moi?"<h2>Tu as le pactole !</h2>":"<h2>"+mil(p.montant)+" ✦ à prendre</h2>")+"<p>"+(p.moi?"<b>"+mil(p.montant)+" ✦</b> pour toi si personne ne te le reprend avant 21 h.":(p.qui?"<b>"+E(p.qui)+"</b> a le pactole. ":"Personne ne l’a encore. ")+"Percute la voiture en or 3 fois, il est à toi.")+"</p>"+(p.moi?"":'<div class="z">🕘 Celui qui l’a encore à <b>21 h</b> gagne tout.</div>')+'<div class="z">⏳ Encore <b>'+duree(p.reste)+"</b></div>"+(p.dernier?'<div class="z">🏆 Dernier gagnant : <b>'+E(p.dernier.p)+"</b>, "+mil(p.dernier.m)+" ✦</div>":"")+(p.moi?'<button type="button" class="nbP-b" id="pcN">Compris</button>':'<button type="button" class="nbP-b" id="pcY">Je vais le prendre</button><button type="button" class="nbP-t" id="pcN">Plus tard</button>'));
  if($("pcY"))$("pcY").onclick=course;$("pcN").onclick=function(){ferme("nbPc")}}
 if(d)vue(d);else rpc("nebula_pactole_voir").then(vue).catch(function(){toast("Pas de connexion. Réessaie.")})};
function ligne(){if(!NB.sb)return;rpc("nebula_pactole_voir").then(function(p){var s=document.querySelector("#hrUr small");if(s&&p&&p.montant)s.textContent=p.moi?"💰 Tu as le pactole : "+mil(p.montant)+" ✦":p.qui?"💰 "+p.qui+" a le pactole : "+mil(p.montant)+" ✦":"💰 Pactole à prendre : "+mil(p.montant)+" ✦"}).catch(function(){})}
setInterval(function(){if(typeof NB!=="undefined"&&!document.hidden)ligne()},60000);
(function(){var b=$("nbPlusPc");if(b)b.onclick=function(){$("nbPlusX").click();nbPactole()}})();
function pactole(){var g=0;try{g=+localStorage.getItem("nbPacG")||0;localStorage.removeItem("nbPacG")}catch(e){}
 return (g&&Date.now()-g<9e5?rpc("nebula_pactole_prendre").catch(function(){return null}):Promise.resolve(null)).then(function(r){return rpc("nebula_pactole_voir",{p_lire:true}).then(function(p){ligne();p.pris=!!(r&&r.ok);p.rate=!!(r&&!r.ok);return p})}).catch(function(){return null})}
function pacVu(p){if(!p||!p.montant)return false;
 if(p.gagne){boite("nbPc",PT+"<h2>Tu as gagné<br>"+mil(p.gagne)+" ✦</h2><p>Tu as gardé le pactole jusqu’au bout. Les étoiles sont sur ton compte."+(p.dernier&&p.dernier.p!==MQ?" Et tout le monde voit ton nom sur la bannière !":"")+"</p>"+'<button type="button" class="nbP-b" id="pcN">Super !</button>');$("pcN").onclick=function(){ferme("nbPc")};NB.refresh();return true}
 if(p.vole){boite("nbPc",PT+"<h2>"+E(p.vole.p)+"<br>t’a pris le pactole !</h2><p>Tu l’avais. Il vaut maintenant <b>"+mil(p.montant)+" ✦</b>. Tu as encore "+duree(p.reste)+" pour le reprendre.</p>"+'<button type="button" class="nbP-b" id="pcY">Je vais le reprendre</button><button type="button" class="nbP-t" id="pcN">Plus tard</button>');$("pcY").onclick=course;$("pcN").onclick=function(){ferme("nbPc")};return true}
 if(p.pris){nbPactole(p);return true}
 if(p.rate){toast("Trop tard, le pactole a déjà été repris.");return false}
 return false}
/* ---- la bannière : le gagnant et les prises, vus par tout le monde à l’ouverture ---- */
var MQ="Joueur masqué",nouv=[],tour=0;function nm(p){return p&&p!==MQ?p:"Un joueur mystère"}
var bs=document.createElement("style");bs.textContent=`#nbBa{position:fixed;z-index:9400;left:0;right:0;top:calc(8px + env(safe-area-inset-top));display:flex;justify-content:center;pointer-events:none;animation:baT .7s cubic-bezier(.2,1.5,.4,1)}#nbBa.fin{transform:translateY(-170%);transition:transform .4s ease-in}
#nbBa button{pointer-events:auto;position:relative;width:min(92vw,460px);border:4px solid #120726;border-radius:18px;outline:3px solid #fff3b0;box-shadow:0 7px 0 #120726,0 0 34px #ffcf40;padding:11px 14px 12px;cursor:pointer;color:#120726;text-align:center;font:800 16px/1.25 system-ui,sans-serif;background:linear-gradient(115deg,#ffe98a,#ffc21f 28%,#fff8cf 44%,#ffd23c 58%,#f5a60f);overflow-wrap:anywhere}
#nbBa.def button{background:linear-gradient(#6a35e0,#3a148f);color:#fff;outline-color:#ffd35a;display:flex;align-items:center;gap:12px;text-align:left}#nbBa.def img{width:58px;flex:none}#nbBa.def b{color:#ffd35a;font-size:clamp(23px,6.6vw,30px)}
#nbPg .ch{display:flex;align-items:center;gap:11px;width:100%;min-height:74px;margin-top:9px;padding:8px 11px;border:3px solid #120726;border-radius:14px;background:#1a0a3d;color:#fff;text-align:left;font:700 15px/1.3 system-ui}#nbPg .ch img{width:46px;flex:none}#nbPg .ch>span{flex:1;min-width:0;overflow-wrap:anywhere}#nbPg .ch b{display:block;font:400 20px/1.1 PopTitre,Impact,sans-serif;color:#ffd35a}#nbPg .ch.moi{background:linear-gradient(115deg,#ffe98a,#ffc21f 40%,#fff8cf 55%,#f5a60f);color:#120726}#nbPg .ch.moi b{color:#120726}#nbPg .ch button{flex:none;min-height:46px;padding:0 13px;border:3px solid #120726;border-radius:11px;background:linear-gradient(#ffe27a,#ffb11f);color:#120726;font:400 17px PopTitre,Impact,sans-serif;cursor:pointer}
#nbBa.vol button{background:linear-gradient(#ff5aa8,#d81a6c);color:#fff;outline-color:#ffd35a}#nbBa b{display:block;font:400 clamp(27px,8vw,38px)/1.05 PopTitre,Impact,sans-serif}#nbBa i{position:absolute;top:0;width:9px;height:14px;animation:baC 2.6s ease-in infinite}
@keyframes baT{from{transform:translateY(-170%)}}@keyframes baC{0%{transform:translateY(-20px) rotate(0);opacity:1}100%{transform:translateY(62vh) rotate(720deg);opacity:0}}@media(prefers-reduced-motion:reduce){#nbBa,#nbBa i{animation:none}#nbBa i{display:none}}.hr-tag{cursor:pointer}body:has(#nbPg) #pnmBtn{display:none!important}`;document.head.appendChild(bs);
function pop(n,ok){if($("nbBa"))return;ferme("nbBa");var o=document.createElement("div");o.id="nbBa";o.className=n.t;var h="";if(n.t==="or")for(var i=0;i<26;i++)h+='<i style="left:'+(i*3.9+1).toFixed(1)+"%;background:"+["#ff3fd0","#ffd35a","#37e0ff","#7dff6a","#fff"][i%5]+";animation-delay:"+(i*7%26/10).toFixed(1)+'s"></i>';
 o.innerHTML=h+'<button type="button">'+n.h+"</button>";document.body.appendChild(o);var f=0;function fin(){if(f)return;f=1;o.classList.add("fin");setTimeout(function(){o.remove();ok()},420)}
 o.querySelector("button").onclick=function(){fin();n.c?nbChampions():n.p&&n.p!==MQ?nbPage(n.p):nbPactole()};setTimeout(fin,n.t==="or"?7000:4500)}
function libre(){return !document.hidden&&!$("nbSplash")&&!$("nbBv")&&!$("nbPg")&&!document.querySelector(".nbF")&&$("home")&&$("home").classList.contains("active")}
function jeu(g){return (NBX.NEB20[g-1]||["ce jeu"])[0]}
/* ---- la page des champions : le numéro 1 de chaque jeu, à battre ---- */
window.nbChampions=function(){page('<h2>Les champions</h2><p style="text-align:center">Chargement…</p>');rpc("nebula_champions").then(function(l){if(!$("nbPg"))return;l=l||[];var pris={};l.forEach(function(c){pris[c.g]=1});
 var vide=[];NBX.NEB20.forEach(function(n,i){if(!pris[i+1]&&i!==19)vide.push(i+1)});
 page('<h2>Les champions</h2><p style="text-align:center">Le n° 1 de chaque jeu. Prends-lui la place !</p>'+l.map(function(c){return '<div class="ch'+(c.moi?" moi":"")+'"><img src="'+NBX.cartSrc(c.g)+'" alt=""><span><b>'+E(jeu(c.g))+"</b>"+(c.moi?"👑 C’est toi, "+mil(c.s):"👑 "+E(c.p)+", "+mil(c.s))+(c.j<1?" · nouveau":"")+"</span>"+(c.moi?"":'<button type="button" data-j="'+c.g+'">Battre</button>')+"</div>"}).join("")
 +vide.map(function(g){return '<div class="ch"><img src="'+NBX.cartSrc(g)+'" alt=""><span><b>'+E(jeu(g))+'</b>Place libre !</span><button type="button" data-j="'+g+'">Prendre</button></div>'}).join(""));
 $("nbPg").querySelectorAll("[data-j]").forEach(function(b){b.onclick=function(){joue(+b.dataset.j)}})}).catch(function(){page('<p style="text-align:center">Pas de connexion. Réessaie.</p>')})};
function joue(g){if(g===25){course();return}ferme("nbPg");if(g<27&&!(NB.S&&NB.S.carts||[]).some(function(c){return c.game_id===g}))toast("Il te faut la cartouche "+jeu(g)+" pour prendre la place.");nbJoue(g)}
(function(){var b=$("nbPlusCh");if(b)b.onclick=function(){$("nbPlusX").click();nbChampions()}})();
function nouvelles(montre){if(!NB.sb)return;Promise.all([rpc("nebula_pactole_nouvelles"),rpc("nebula_champions").catch(function(){return []})]).then(function(z){var d=z[0],ch=(z[1]||[]).filter(function(c){return !c.moi});if(!d||!d.montant)return;var g=d.gagnant,v=d.prises&&d.prises[0],l=[],t=[];
 if(g){l.push({t:"or",k:"g"+g.k,p:g.p,h:g.moi?"<b>🏆 Bravo "+E(g.p===MQ?"à toi":g.p)+" !</b>Tu as remporté le pactole : "+mil(g.m)+" ✦<br>"+(g.p===MQ?"":"Tout le monde voit ta bannière"):"<b>🏆 "+E(nm(g.p))+"</b>a remporté le pactole : "+mil(g.m)+" ✦"});t.push("🏆 "+nm(g.p)+" a gagné "+mil(g.m)+" ✦")}
 if(v&&d.qui)l.push({t:"vol",k:"v"+v.k,h:"<b>💥 "+E(nm(v.par))+"</b>a pris le pactole à "+E(v.de===MQ?"un joueur mystère":v.de)+" !"});else if(d.qui)l.push({t:"vol",k:"q"+d.k,h:"<b>💰 "+E(nm(d.qui))+"</b>a attrapé le pactole. Qui va le lui reprendre ?"});
 t.push(d.qui?"💰 "+(d.moi?"Tu as":nm(d.qui)+" a")+" le pactole":"💰 "+mil(d.montant)+" ✦ à prendre");
 (d.prises||[]).slice(0,2).forEach(function(w){t.push("💥 "+nm(w.par)+" l’a pris à "+(w.de===MQ?"un inconnu":w.de))});nouv=t;
 ch.forEach(function(c){t.push("👑 "+jeu(c.g)+" : "+c.p+" n° 1")});
 if(ch.length){var c=ch.find(function(q){return q.j<1}),vu="";try{vu=localStorage.getItem("nbBaVu")}catch(e){}if(!c||vu===c.g+"-"+c.s)c=ch[Math.floor(Math.random()*ch.length)];
  l.push({t:"def",c:c,h:'<img src="'+NBX.cartSrc(c.g)+'" alt=""><span><b>'+E(jeu(c.g))+"</b>👑 "+E(c.p)+" est n° 1 avec "+mil(c.s)+".<br>Tu fais mieux ?</span>"})}
 if(!montre||!l.length)return;var n=0;try{n=+sessionStorage.getItem("nbBaN")||0;sessionStorage.setItem("nbBaN",n+1)}catch(e){}if(n)l=[l[(n-1)%l.length]];
 (function suite(){var n=l.shift();if(!n)return;var w=setInterval(function(){if(!libre())return;clearInterval(w);if(n.c)try{localStorage.setItem("nbBaVu",n.c.g+"-"+n.c.s)}catch(e){}pop(n,suite)},400)})()}).catch(function(){})}
/* le ruban : le Vortex d’abord (s06.js) ; quand il n’y en a pas, les nouvelles à tour de rôle */
(function(){var r=document.querySelector(".hr-tag");if(!r)return;var s=r.dataset.o||r.textContent;window.nbRuban=function(){/^👑/.test(r.textContent)?nbChampions():nbPactole()};setInterval(function(){if(!nouv.length||document.hidden)return;tour=(tour+1)%(nouv.length+1);r.dataset.o=tour?nouv[tour-1]:s},4000)})();
function jour(p){if(!p||!p.montant||p.moi)return;var k=new Date().toDateString();try{if(localStorage.getItem("nbPacJ")===k)return;localStorage.setItem("nbPacJ",k)}catch(e){return}nbPactole(p)}
function compte(){var pc=pactole();rpc("nebula_fondateur").then(function(f){
  if(!f||!f.num||!f.neuf)return false;
  return NB.refresh().then(function(){return new Promise(function(ok){boite("nbFo",'<img class="or" src="assets/console-or.svg" alt=""><h2>Tu es Fondateur<br>n° '+f.num+'</h2><p>Ta console dorée est à toi pour toujours. Tu as aussi ta page, à montrer à qui tu veux.</p><button type="button" class="nbP-b" id="foP">Voir ma page</button><button type="button" class="nbP-t" id="foN">Plus tard</button>');
   $("foP").onclick=function(){ferme("nbFo");ok(true);nbPage(NB.pseudo)};$("foN").onclick=function(){ferme("nbFo");ok(true)}})})
 }).catch(function(){return false}).then(function(vu){return pc.then(function(p){if(vu&&!(p&&(p.pris||p.gagne)))return;if($("nbPg"))return;if(pacVu(p))return;
  return rpc("nebula_chocs_lire").then(function(l){if(!l||!l.length){jour(p);return}
   boite("nbCh","<h2>Pendant ton absence…</h2><p>Ta voiture roulait dans les courses des autres.</p>"+l.map(function(x){return '<div class="z">💥 <b>'+(x.p?E(x.p):"Un inconnu")+"</b> t’a percuté "+x.n+" fois</div>"}).join("")+'<button type="button" class="nbP-b" id="chY">Me venger</button><button type="button" class="nbP-t" id="chN">Plus tard</button>');
   $("chY").onclick=course;$("chN").onclick=function(){ferme("nbCh")}})})}).catch(function(){})}
})();
