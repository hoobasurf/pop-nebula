/* MÉMOIRE DU TÉLÉPHONE — la puce graphique de l'iPhone est partagée entre tous les onglets et toutes les pages gardées en réserve.
   1) les petites images fabriquées par le jeu restent en mémoire normale au lieu d'occuper la puce graphique ;
   2) quand on quitte un jeu, sa 3D est rendue tout de suite (Safari garde sinon la page entière en réserve). */
(function(){"use strict";
var P=HTMLCanvasElement.prototype,g0=P.getContext,L=[];
P.getContext=function(t,o){
 if(t==="2d"&&!this.isConnected&&!this.__vite){o=Object.assign({},o||{});if(o.willReadFrequently===undefined)o.willReadFrequently=true;return g0.call(this,t,o)}
 var c=g0.call(this,t,o);if(c&&/webgl/.test(t)&&L.indexOf(c)<0)L.push(c);return c};
addEventListener("pagehide",function(){window.PAS_RELOAD=1;L.forEach(function(c){try{var e=c.getExtension("WEBGL_lose_context");e&&e.loseContext()}catch(q){}});L=[]});
/* page ressortie de la réserve : sa 3D n'existe plus, on repart proprement */
addEventListener("pageshow",function(e){if(e.persisted)location.reload()})})();
