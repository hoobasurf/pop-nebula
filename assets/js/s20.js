
(function(){var h=document.getElementById("nbHome2"),f=h&&h.querySelector(".hr-fan");if(!f)return;
function m(){h.style.setProperty("--fh",Math.max(60,f.clientHeight)+"px")}
if(window.ResizeObserver)new ResizeObserver(m).observe(f);addEventListener("resize",m);addEventListener("orientationchange",function(){setTimeout(m,250)});setInterval(m,700);m();
})();
