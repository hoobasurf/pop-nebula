"use strict";
/* Temps de jeu, pour l'éditeur seulement (rien ne s'affiche). Annoncé dans confidentialite.html, effacé après 90 jours. */
(function(){try{
 var U="https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/nebula_temps_ping",K="sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3";
 var dedans=window.top!==window,act=Date.now();
 ["pointerdown","keydown","touchstart"].forEach(function(e){addEventListener(e,function(){act=Date.now();if(dedans)try{parent.__nbAct=act}catch(q){}},{capture:true,passive:true})});
 if(dedans)return;/* dans la console, c'est la page PoP qui compte */
 if(!/(^|\.)pop-nebula\.pages\.dev$/.test(location.hostname)&&!window.NB_TEMPS_TEST)return;
 var sid=(crypto.randomUUID?crypto.randomUUID():(Math.random()+""+Date.now())).toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,32),T={},E={},page=(/games\/([^\/]+)\//.exec(location.pathname)||[0,"g28-city-chaos"])[1];
 /* Ultimate Race : quelle partie du jeu (menu, chargement, ville, balade, espace) */
 var race=function(){var b="g28-city-chaos";try{
  if(VIT.att||(window.ATT&&ATT.on))return b+"-charge";if(G.over)return b+"-fin";if(G.menu||!PN.running)return b+"-menu";
  if(window.MONDE&&MONDE.ici==="espace")return b+(MONDE.crs?"-espace-course":"-espace");return b+(G.mode?"-duo":G.zen?"-balade":"-ville")}catch(e){return b+"-menu"}};
 var jeu=function(){if(page==="g28-city-chaos")return race();if(page)return page;var a=null;try{a=activeGame}catch(e){}return a&&window.NB_GAMES&&NB_GAMES[a]?NB_GAMES[a]:"accueil"};
 var vid=function(){var v=null;try{v=localStorage.getItem("nbVid");if(!v){v=sid;localStorage.setItem("nbVid",v)}}catch(e){}return v||sid};
 var jeton=function(){try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)){var s=JSON.parse(localStorage.getItem(k));if(s&&s.access_token&&s.expires_at*1000>Date.now()+5000)return s.access_token}}}catch(e){}return null};
 var envoie=function(){for(var g in T){var n=Math.round(T[g]);if(n<5||n===E[g])continue;E[g]=n;var h={"Content-Type":"application/json",apikey:K},t=jeton();if(t)h.Authorization="Bearer "+t;try{fetch(U,{method:"POST",keepalive:true,headers:h,body:JSON.stringify({p_sid:sid,p_vid:vid(),p_jeu:String(g).toLowerCase().replace(/[^a-z0-9-]/g,""),p_sec:n})}).catch(function(){})}catch(e){}}};
 var der=Date.now(),tour=0;
 setInterval(function(){var n=Date.now(),d=Math.min(6,(n-der)/1000);der=n;if(document.hidden||n-Math.max(act,window.__nbAct||0)>60000)return;var g=jeu();T[g]=(T[g]||0)+d;if(++tour===2||tour%6===0)envoie()},5000);
 addEventListener("pagehide",envoie);document.addEventListener("visibilitychange",function(){if(document.hidden)envoie()});
}catch(e){}})();
