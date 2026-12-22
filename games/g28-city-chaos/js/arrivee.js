"use strict";
/* ARRIVÉE DIRECTE (lien en bio : /race) : jouer tout de suite, compte proposé en fin de partie, arrivées comptées */
const ARV=(()=>{
const src=(new URLSearchParams(location.search).get("src")||"").replace(/[^a-z0-9-]/gi,"").slice(0,20),o={on:!!src};
let first=false;try{first=!!src&&!localStorage.getItem("cc_ultime")}catch(e){}
o.first=()=>{try{return first&&!localStorage.getItem("cc_ultime")}catch(e){return false}};
/* même compteur anonyme que PoP */
o.track=ev=>{if(!src)return;try{const k="nbTr_"+ev;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");let v=localStorage.getItem("nbVid");if(!v){v=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).replace(/-/g,"").slice(0,32);localStorage.setItem("nbVid",v)}
 fetch("https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/nebula_track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:"sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3"},body:JSON.stringify({p_vid:v,p_event:ev,p_ref:"race-"+src,p_w:Math.round(screen.width||0),p_lang:(navigator.language||"").slice(0,10),p_pwa:false})}).catch(()=>{})}catch(e){}};
/* fin de partie sans compte */
o.end=()=>{let b=document.getElementById("ovC");const show=SN.guest();if(!b&&show){b=document.createElement("div");b.id="ovC";const st=document.createElement("style");st.textContent="#ovC{margin-top:10px;text-align:center}@media(orientation:portrait){#ovC{position:fixed;z-index:70;left:16px;right:16px;bottom:calc(70px + env(safe-area-inset-bottom));margin:0}#ovC button{width:100%;padding:17px 10px;font-size:18px}#ovC div{font-size:14px!important;line-height:1.45;padding:0 34px}}";document.head.appendChild(st);b.innerHTML='<button type="button" style="background:linear-gradient(#ffe04a,#ff7a1a);color:#2a0406">CRÉER MON COMPTE GRATUIT</button><div style="font:700 12px system-ui;margin-top:5px;color:#ffe9b0">Pour gagner la cartouche et la garder pour toujours. Pas d’e-mail.<br>Fais-le tôt : sur ton compte, le butin repart de 0.</div>';b.firstChild.onclick=()=>{location.href="../../index.html?compte=1"};document.querySelector("#ov .dlg").appendChild(b)}if(b)b.style.display=show?"":"none"};
o.track("open");
return o})();
