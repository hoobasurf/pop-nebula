
(function(){var $=function(i){return document.getElementById(i)};
function p(){return window.NB&&NB.S&&NB.S.player}
function upd(){var c=$("hrCtaSt"),b=$("hrBadgeSt"),pl=p();if(!c)return;var n=pl?pl.sticker_stock:1;
if(n>0){c.classList.remove("wait");$("hrStT").textContent="OUVRIR";$("hrStS").textContent="BOÎTE STICKERS";b.style.display="";b.textContent=n+(n>1?" PRÊTES":" PRÊTE")}
else{c.classList.add("wait");b.style.display="none";$("hrStT").textContent="…";$("hrStS").textContent="PROCHAINS STICKERS"}}
setInterval(upd,500);setTimeout(upd,60);
$("hrCtaSt").onclick=function(){try{localStorage.setItem("nbHowHide","1")}catch(e){}var pl=p();if(pl&&pl.sticker_stock<1)return window.toast&&toast("Plus de boîte stickers pour l’instant.");var b=$("nbOpenSt");if(b)b.click()};
})();
