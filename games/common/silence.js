/* Quand on quitte une page, sa musique se tait. Sinon l'iPhone garde la page en réserve et on entend deux musiques. */
(function(){var L=[],N=window.AudioContext||window.webkitAudioContext;if(!N)return;
function A(o){var c=o===undefined?new N():new N(o);L.push(c);return c}A.prototype=N.prototype;window.AudioContext=A;if(window.webkitAudioContext)window.webkitAudioContext=A;
addEventListener("pagehide",function(){L.forEach(function(c){c.__m=c.state==="running";if(c.__m)try{c.suspend()}catch(e){}});document.querySelectorAll("audio,video").forEach(function(m){try{m.pause()}catch(e){}})});
addEventListener("pageshow",function(e){if(e.persisted)L.forEach(function(c){if(c.__m)try{c.resume()}catch(x){}})});
/* flèche retour : revient à la page d'avant si on vient de PoP, sinon à l'accueil. Une seule fois */
window.nbRetour=function(u){u=u||"../../index.html";if(window.top===window&&document.referrer.indexOf(location.origin+"/")===0&&!/\/games\//.test(document.referrer)&&history.length>1){var t=setTimeout(function(){location.href=u},1500);addEventListener("pagehide",function(){clearTimeout(t)},{once:true});history.back()}else location.href=u}})();
