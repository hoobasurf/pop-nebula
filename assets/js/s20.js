
(function(){var h=document.getElementById("nbHome2"),f=h&&h.querySelector(".hr-fan");if(!f)return;
function m(){h.style.setProperty("--fh",Math.max(60,f.clientHeight)+"px")}
if(window.ResizeObserver)new ResizeObserver(m).observe(f);addEventListener("resize",m);addEventListener("orientationchange",function(){setTimeout(m,250)});setInterval(m,700);m();
})();

/* accueil : la cartouche Ultimate Race se joue en un appui */
(function(){var b=document.getElementById("hrUr"),c=document.querySelector("#nbHome2 .hr-fan img.c");if(!b)return;
function go(){try{if(window.pcChoix&&qty(25)){pcChoix(25);return}}catch(e){}try{window.nbTrack&&nbTrack("play")}catch(e){}location.href="games/g28-city-chaos/index.html?pop=1"}
b.onclick=go;if(c){c.style.cursor="pointer";c.style.pointerEvents="auto";c.onclick=go}})();

/* ordinateur : la console décorée en grand au centre, elle ouvre la partie */
(function(){var h=document.getElementById("hrHero"),o=document.querySelector("#hrCtaSt .cs-svg"),p=document.getElementById("hrPlay");if(!h||!o)return;
var d=document.createElement("div");d.innerHTML=o.outerHTML.replace(/cs_(clip|bd|sc|bt)/g,"hc_$1");h.insertBefore(d.firstChild,h.firstChild);h.onclick=function(){p&&p.click()}})();
/* hrEcran : les jeux défilent sur l'écran de la console */
(function(){var a=[].slice.call(document.querySelectorAll("#hrHero .hr-ec img")),n=0;if(!a.length)return;a[0].classList.add("on");
setInterval(function(){if(document.hidden||!a[0].offsetParent)return;a[n].classList.remove("on");n=(n+1)%a.length;a[n].classList.add("on")},3500)})();
