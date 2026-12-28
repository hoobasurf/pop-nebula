/* iPhone : la page ne doit jamais zoomer pendant le jeu (deux doigts ou double appui) */
(function(){var o={passive:false,capture:true},non=function(e){if(e.cancelable)e.preventDefault()},champ=function(t){return t&&t.closest&&t.closest("input,textarea,select")};
["gesturestart","gesturechange","gestureend","dblclick"].forEach(function(n){document.addEventListener(n,non,o)});
/* deux doigts à la fois : marcher + regarder, sans zoom */
document.addEventListener("touchmove",function(e){if(e.touches.length>1||(e.scale&&e.scale!==1))non(e)},o);
/* le décor et le joystick : aucun geste de Safari */
document.addEventListener("touchstart",function(e){var t=e.target;if(champ(t))return;if(e.touches.length>1&&!(t.closest&&t.closest("button,a"))||t.tagName==="CANVAS"||t.id==="st"||(t.parentNode&&t.parentNode.id==="st"))non(e)},o);
var s=document.createElement("style");s.textContent="canvas,#st,#st *,#hud,#hud *{touch-action:none!important}button,a{touch-action:manipulation}";document.head.appendChild(s)})();
