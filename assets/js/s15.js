
(function(){
function al(){var g=document.getElementById("pcGta"),c=document.getElementById("pcClosed");if(!g||!c)return;var r=c.getBoundingClientRect(),q=g.getBoundingClientRect();if(!r.height||!q.height)return;var im=c.querySelector("img"),b=im?im.getBoundingClientRect():r;var cy=(b.height?b.top+b.height/2:r.top+r.height/2)-q.top;g.style.setProperty("--sy",Math.round(cy)+"px")}
setInterval(al,400);addEventListener("resize",al);addEventListener("orientationchange",function(){setTimeout(al,200)});
})();
