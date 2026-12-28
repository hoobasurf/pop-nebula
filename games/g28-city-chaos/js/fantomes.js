"use strict";
/* VOITURES DES AUTRES : en solo, les adversaires portent le pseudo de vrais joueurs (conduites par l'ordinateur).
   On compte les chocs ; à la fin, chaque joueur percuté le saura en revenant sur PoP. Un joueur qui masque sa vitrine n'apparaît pas. */
(()=>{const U="https://xhlbeaqntiejtvecmpxc.supabase.co",A="sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",EN=document.documentElement.lang==="en",BASE=["Zigzag","Turbine","Mamba","Klaxon"];
const jeton=()=>{try{const s=JSON.parse(localStorage.getItem("sb-xhlbeaqntiejtvecmpxc-auth-token"));return s&&s.access_token&&s.expires_at*1000>Date.now()+5000?s.access_token:""}catch(e){return""}};
const rpc=(n,b)=>{const j=jeton();return fetch(U+"/rest/v1/rpc/"+n,{method:"POST",keepalive:true,headers:Object.assign({"Content-Type":"application/json",apikey:A},j?{Authorization:"Bearer "+j}:{}),body:JSON.stringify(b||{})}).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>t?JSON.parse(t):null)};
let f=[],last=1e9,go=false,h={},fini=true,dit=false;const charge=()=>rpc("nebula_voitures").then(l=>{if(Array.isArray(l))f=l.map(String)}).catch(()=>{});charge();
const solo=()=>PN.running&&!G.menu&&!G.over&&G.chaos&&!G.mode&&!(typeof LIVE!=="undefined"&&LIVE.on);
CH.choc=b=>{if(b.fan)h[b.fan]=(h[b.fan]||0)+1};
setInterval(()=>{if(solo()){if(!go||CH.t<last-1){go=true;fini=false;dit=false;h={};CH.bots.forEach((b,i)=>{b.fan=f[i]||null;b.n=b.fan?b.fan.slice(0,14):BASE[i]})}
  last=CH.t;if(!dit&&f.length&&CH.t>4&&!CH.toast){dit=true;const n=f.slice(0,2).join(EN?" and ":" et ");CH.toastMsg(EN?n+" are racing with you!":n+(f.length>1?" roulent avec toi !":" roule avec toi !"),"#7dff6a")}return}
 if(go&&(G.over||G.menu||G.mode)){go=false;last=1e9;if(!fini){fini=true;Object.keys(h).forEach(p=>rpc("nebula_choc",{p_pseudo:p,p_n:h[p]}).catch(()=>{}));h={};charge()}
  if(G.mode)CH.bots.forEach((b,i)=>{b.fan=null;b.n=BASE[i]})}},300)})();
