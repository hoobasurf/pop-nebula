
(function(){var h=document.getElementById("nbHome2"),f=h&&h.querySelector(".hr-fan");if(!f)return;
function m(){h.style.setProperty("--fh",Math.max(60,f.clientHeight)+"px")}
if(window.ResizeObserver)new ResizeObserver(m).observe(f);addEventListener("resize",m);addEventListener("orientationchange",function(){setTimeout(m,250)});setInterval(m,700);m();
})();

/* accueil : la cartouche Ultimate Race se joue en un appui */
(function(){var b=document.getElementById("hrUr"),c=document.querySelector("#nbHome2 .hr-fan img.c");if(!b)return;
function go(){try{window.nbTrack&&nbTrack("play")}catch(e){}location.href="games/g28-city-chaos/index.html?pop=1"}
b.onclick=go;if(c){c.style.cursor="pointer";c.style.pointerEvents="auto";c.onclick=go}})();
