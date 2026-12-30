"use strict";
/* no account, no link: only a pause of the sound when the tab is hidden */
const SN={begin(){},gain(){return false},guest(){return false}};
document.addEventListener("visibilitychange",()=>{const c=window.PNM&&PNM.ctx;if(!c)return;if(document.hidden)c.suspend();else c.resume()});

/* ARRIVÉE DIRECTE (lien en bio : /race) : jouer tout de suite, compte proposé en fin de partie, arrivées comptées */
const ARV=(()=>{
const src=(new URLSearchParams(location.search).get("de")||"en").replace(/[^a-z0-9-]/gi,"").slice(0,20),o={on:!!src};
let first=false;try{first=!!src&&!localStorage.getItem("cc_ultime")}catch(e){}
o.first=()=>{try{return first&&!localStorage.getItem("cc_ultime")}catch(e){return false}};
/* même compteur anonyme que PoP */
o.track=ev=>{if(!src)return;try{const k="nbTr_"+ev;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");let v=localStorage.getItem("nbVid");if(!v){v=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).replace(/-/g,"").slice(0,32);localStorage.setItem("nbVid",v)}
 fetch("https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/nebula_track",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:"sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3"},body:JSON.stringify({p_vid:v,p_event:ev,p_ref:"race-"+src+(/[?&]d=/.test(location.search)?"-defi":""),p_w:Math.round(screen.width||0),p_lang:(navigator.language||"").slice(0,10),p_pwa:false})}).catch(()=>{})}catch(e){}};
/* avis en fin de partie : un visage, puis un mot si on veut ; une seule fois par appareil */
const vid=()=>{let v=null;try{v=localStorage.getItem("nbVid")}catch(e){}if(!v){v=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).replace(/-/g,"").slice(0,32);try{localStorage.setItem("nbVid",v)}catch(e){}}return v};
const send=(n,t)=>fetch("https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/nebula_avis_send",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:"sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3"},body:JSON.stringify({p_vid:vid(),p_note:n,p_txt:t||null,p_ref:src||"pop",p_pc:matchMedia("(hover:hover) and (pointer:fine)").matches})}).then(r=>{if(!r.ok)throw 0});
const avis=()=>{let d=document.getElementById("ovA"),fait=false;try{fait=!!localStorage.getItem("cc_avis")}catch(e){}if(d){if(fait)d.remove();return}if(fait)return;
 d=document.createElement("div");d.id="ovA";const st=document.createElement("style");st.textContent="#ovA{margin-top:10px;text-align:center;font:800 14px system-ui;color:#fff}#ovA .v{display:flex;gap:10px;justify-content:center;margin-top:5px}#ovA .v button{all:unset;cursor:pointer;font-size:30px;line-height:44px;width:58px;height:46px;text-align:center;border-radius:14px;background:#ffffff1c;border:2px solid #ffffff3a}#ovA .v button:active,#ovA .v button:focus-visible{background:#ffffff44}#ovA form{display:flex;gap:6px;margin-top:6px}#ovA input{flex:1;min-width:0;font:600 16px system-ui;padding:9px 10px;border-radius:12px;border:2px solid #f0b73c;background:#12082a;color:#fff;user-select:text;-webkit-user-select:text}#ovA form button{padding:9px 13px;font-size:14px;margin:0}@media(max-height:480px){.fs #ov .dlg{padding:8px 14px;max-height:94vh;overflow:auto;width:min(560px,70vw);max-width:none;box-sizing:border-box}.fs #ov h2{font-size:19px;margin:0 0 3px}.fs #ov .dlg p{font-size:12px;line-height:1.2;margin:0 0 6px}.fs #ov .dlg button{padding-top:8px;padding-bottom:8px}#ovA{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px}#ovA .v{margin:0}.fs #ovA .v button{padding:0;height:38px;line-height:36px;font-size:24px}#ovA form{margin:0;flex:1}#ovC{margin-top:6px!important}#ovC button{padding:8px!important}#ovC div{font-size:10px!important}#ovC br{display:none}}";document.head.appendChild(st);
 d.innerHTML='What do you think?<div class="v"><button type="button" data-n="3" aria-label="Love it">😍</button><button type="button" data-n="2" aria-label="Not bad">🙂</button><button type="button" data-n="1" aria-label="Boring">😴</button></div>';const c=document.getElementById("ovC"),box=document.querySelector("#ov .dlg");box.insertBefore(d,c);
 d.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>{const n=+b.dataset.n;send(n).then(()=>{try{localStorage.setItem("cc_avis","1")}catch(e){}}).catch(()=>{});
  d.innerHTML=(n===1?"Ouch! What was boring?":n===2?"What is missing?":"Thanks! Anything to add?")+'<form><input maxlength="300" placeholder="A few words (optional)" autocomplete="off" enterkeyhint="send"><button>SEND</button></form>';const f=d.querySelector("form"),i=d.querySelector("input");["keydown","keyup"].forEach(k=>i.addEventListener(k,e=>e.stopPropagation()));
  f.onsubmit=e=>{e.preventDefault();const t=i.value.trim();if(!t)return;const k=f.querySelector("button");k.disabled=true;send(n,t).then(()=>{i.blur();d.textContent="Thanks, got it!"}).catch(()=>{k.disabled=false;k.textContent="TRY AGAIN"})}})};
/* fin de partie sans compte */
o.end=()=>avis();
o.track("open");
return o})();
