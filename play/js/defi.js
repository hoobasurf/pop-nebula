"use strict";
/* DÉFIE UN POTE : partage du score en fin de partie ; lien /race?d=180 → « 180 À BATTRE » */
const DEFI=(()=>{
const n=+(new URLSearchParams(location.search).get("d")||0),T=Number.isInteger(n)&&n>0&&n<10000?n:0,$=i=>document.getElementById(i),TOUCH=matchMedia("(pointer:coarse)").matches;
const st=document.createElement("style");st.textContent=`
#dfH{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 36px);transform:translateX(-50%);z-index:5;display:none;pointer-events:none;white-space:nowrap;padding:3px 10px;border-radius:14px;background:#12082ad9;border:2px solid #ff7a1a;color:#ffe9b0;font:900 12px system-ui}.pc #dfH{top:62px;font-size:17px}#dfH.w{border-color:#5dff7a;color:#5dff7a}
#dfB{margin-top:10px;text-align:center}#dfB b{display:block;font:900 17px system-ui;margin-bottom:7px;color:#ffd24d}#dfB b.w{color:#5dff7a}
#ov .dlg #dfB button{width:100%;margin:0;padding:14px 10px;font-size:17px;background:linear-gradient(#7dffb0,#12b886);color:#04261a}
#dfB input{box-sizing:border-box;width:100%;margin-top:6px;font:600 16px system-ui;padding:9px;border-radius:10px;border:2px solid #f0b73c;background:#12082a;color:#fff;user-select:text;-webkit-user-select:text}
#dfM{font:900 15px system-ui;color:#ffd24d;text-align:center}
@media(max-height:480px){#dfH{top:8px;left:30%}#dfB{margin-top:6px}#dfB b{font-size:14px;margin-bottom:4px}#ov .dlg #dfB button{padding:8px;font-size:15px}}`;document.head.appendChild(st);
/* envoi : fenêtre de partage du téléphone, sinon lien copié */
const DE=(new URLSearchParams(location.search).get("de")||"").replace(/[^a-z0-9]/gi,"").slice(0,14),link=s=>"https://pop-nebula.pages.dev/play/?d="+s+(DE&&!/^(lien|defi|tiktok|instagram|snapchat)$/.test(DE)?"&de="+DE:"");/* le défi garde le nom de celui qui a amené le joueur */
const share=async(s,b)=>{const text="I scored "+s+" in Ultimate Race. Beat me 😈",url=link(s);
 if(TOUCH&&navigator.share){try{await navigator.share({text,url});return}catch(e){if(e&&e.name==="AbortError")return}}
 try{await navigator.clipboard.writeText(text+" "+url);b.textContent="COPIED! PASTE IT TO A FRIEND"}
 catch(e){let i=$("dfI");if(!i){i=document.createElement("input");i.id="dfI";i.readOnly=true;b.after(i)}i.value=text+" "+url;i.focus();i.select();b.textContent="COPY THIS MESSAGE"}};
const end=()=>{const s=Math.floor(G.score);let d=$("dfB");if(!d){d=document.createElement("div");d.id="dfB";d.innerHTML='<b></b><button type="button"></button>';const a=$("ovA")||$("ovC");document.querySelector("#ov .dlg").insertBefore(d,a)}
 const i=$("dfI");if(i)i.remove();const h=d.querySelector("b"),b=d.querySelector("button"),on=T&&!G.mode,w=on&&s>T;d.style.display=s>0||on?"":"none";
 h.style.display=on?"":"none";h.className=w?"w":"";h.textContent=w?"CHALLENGE WON! "+s+" vs "+T:s===T?"IT’S A TIE! One more?":"CHALLENGE LOST: "+s+" out of "+T;
 b.style.display=s>0?"":"none";b.textContent=w?"CHALLENGE THEM BACK 😈":"CHALLENGE A FRIEND 😈";b.onclick=()=>share(s,b)};
const e0=ARV.end;ARV.end=()=>{e0();end()};
/* la radio ne doit pas cacher le résultat */
setInterval(()=>{const q=$("rdB");if(q)q.style.visibility=G.over&&!G.menu?"hidden":""},250);
/* défi reçu : rappelé dans le menu et pendant la partie */
if(T){const h=document.createElement("div");h.id="dfH";document.body.appendChild(h);
 const m0=window.showMenu,mark=()=>{const k=document.querySelector("#dlOv #dK");if(!k||$("dfM"))return;const p=document.createElement("div");p.id="dfM";p.textContent="CHALLENGE: BEAT "+T+" 😈";k.before(p);k.textContent="▶ ACCEPT CHALLENGE"};
 window.showMenu=function(){m0.apply(this,arguments);mark()};mark();
 setInterval(()=>{mark();const on=PN.running&&!G.menu&&!G.over&&G.chaos&&!G.mode,s=Math.floor(G.score||0);h.style.display=on?"block":"none";if(on){h.className=s>T?"w":"";h.textContent=s>T?"BEATEN! "+s:"BEAT "+T}},250)}
return{T,link}})();

document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#dK,#dS"))ARV.track("play")},true);
