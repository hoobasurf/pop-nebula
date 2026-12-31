
(function(){
var $=function(i){return document.getElementById(i)};
function stat(){try{var S=window.NB&&NB.S;return S&&S.player?S:null}catch(e){return null}}
function fmt(t){t=Math.max(0,t|0);var m=Math.floor(t/60),s=t%60;return m+":"+(s<10?"0":"")+s}
function upd(){
 var S=stat(),p=S&&S.player;
 var total=window.NB_GAMES?Object.keys(window.NB_GAMES).length:23;
 var own=0;if(S&&S.carts){var u={};S.carts.forEach(function(c){u[c.game_id]=1});own=Object.keys(u).length}
 var st=$("hrStat");if(st)st.textContent="✦ "+(p?p.star_dust:0)+" · "+own+(own>1?" jeux":" jeu");
 var cta=$("hrCta"),bd=$("hrBadge");if(!cta)return;
 var n=p?p.cart_stock:1;
 if(n>0){cta.classList.remove("wait");$("hrCtaT").textContent="OUVRIR";$("hrCtaS").textContent="BOÎTE CARTOUCHES";bd.style.display="";bd.textContent=n+(n>1?" PRÊTES":" PRÊTE")}
 else{cta.classList.add("wait");bd.style.display="none";var r=null;if(S&&S.next_cart_in!=null&&window.NB&&NB.loadedAt)r=S.next_cart_in-Math.floor((Date.now()-NB.loadedAt)/1000);$("hrCtaT").textContent=r!=null&&r>0?fmt(r):"…";$("hrCtaS").textContent="PROCHAINE CARTOUCHE"}
 var off=!!(window.NB&&NB.sbDone&&!NB.online);var a=$("hrAcc");if(a)a.style.display=off?"":"none";var lg=document.querySelector(".hr-logo");if(lg)lg.style.visibility=off?"hidden":"";
 var rv=$("boxReveal");document.body.classList.toggle("nb-rv",!!(rv&&rv.classList.contains("open")));
}
setInterval(upd,500);setTimeout(upd,50);
$("hrCta").onclick=function(){
 try{localStorage.setItem("nbHowHide","1")}catch(e){}
 if(window.nbGuestMax&&nbGuestMax("cart"))return nbGuestEnd();var S=stat();if(S&&S.player.cart_stock<1){return window.toast&&toast("Pas de boîte pour l’instant : la prochaine arrive bientôt.")}
 if(window.openPack)window.openPack();
};
$("hrPlay").onclick=function(){go("console")};
$("hrCol").onclick=function(){go("album")};
$("hrAcc").onclick=function(){var b=$("nbGuestUp");if(b)b.click()};
var nav=$("nbNav"),pl=$("nbPlus");
function sync(id){
 if(id!=="album")document.body.classList.remove("nb-det");
 var m={home:"home",album:"album",shop:"shop"};var k=m[id]||"plus";
 nav.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.n===k)});
}
nav.querySelectorAll("button").forEach(function(b){b.onclick=function(){
 var n=b.dataset.n;if(n==="plus"){document.body.classList.add("nb-plus");pl.classList.add("open")}else go(n)}});
function closePlus(){pl.classList.remove("open");document.body.classList.remove("nb-plus")}
$("nbPlusX").onclick=closePlus;pl.onclick=function(e){if(e.target===pl)closePlus()};
pl.querySelectorAll("[data-g]").forEach(function(b){b.onclick=function(){closePlus();go(b.dataset.g)}});
var _go=window.go;window.go=function(id){var r=_go.apply(this,arguments);sync(id);return r};
})();
