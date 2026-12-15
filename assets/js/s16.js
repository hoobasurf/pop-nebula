
(function(){
function al(){var g=document.getElementById("pcGta");if(!g)return;var c=document.querySelector("#console .pc-stage.is-open .pc-open img")||document.querySelector("#pcClosed img");if(!c)return;var r=c.getBoundingClientRect(),q=g.getBoundingClientRect();if(!r.height||!q.height)return;g.style.setProperty("--sy",Math.round(r.top+r.height/2-q.top)+"px")}
setInterval(al,400);addEventListener("resize",al);
})();
