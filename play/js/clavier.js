"use strict";
/* ORDINATEUR : clavier simple (flèches ou ZQSD, Espace, F, C, T), touches affichées à l'écran, plein écran */
(()=>{if(!FS.on||!FS.pc)return;const H=document.documentElement,K=PN.keys,q=s=>document.querySelector(s);H.classList.add("pc");
const st=document.createElement("style");st.textContent=`
.pc #jt,.pc #jk{display:none!important}
.pc .fb{border-radius:14px;height:58px;flex-direction:column;border:3px solid #fff9;bottom:24px}.pc .fb span{font:900 17px/1 system-ui;letter-spacing:.5px}.pc .fb small{font-size:11px}
.pc #fA{width:150px;height:58px;right:24px;bottom:24px}.pc #fB{width:92px;height:58px;right:186px;bottom:24px}.pc #fV{width:112px;height:58px;right:290px;bottom:24px}
#pcF{position:fixed;left:8px;top:96px;z-index:60;width:38px;height:38px;border-radius:50%;border:2px solid #f0b73c;background:#1d0f3dee;color:#ffd978;font:900 19px/1 system-ui;padding:0;cursor:pointer}
.pc #rdB{left:10px!important;top:31vh!important;bottom:auto!important;right:auto!important}
.pc #dlOv .snR,.pc #ov .dlg{zoom:1.3}
#pcK{display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;margin:4px auto 0;max-width:430px;font:700 13px system-ui;color:#ffe9b0}#pcK span{white-space:nowrap}#pcK b{display:inline-block;min-width:15px;padding:4px 7px;margin-right:4px;border-radius:7px;background:#fff;color:#2b1030;box-shadow:0 3px 0 #0007;font:900 12px/1 system-ui;text-align:center}`;document.head.appendChild(st);
q("#jy").classList.add("x");q("#fA span").textContent="SPACE";q("#fB span").textContent="F";q("#fV span").textContent="C";
/* plein écran : proposé d'office au premier JOUER, bouton ⛶ ensuite, Échap pour sortir */
const fb=document.createElement("button");fb.type="button";fb.id="pcF";fb.textContent="⛶";fb.title="Fullscreen";fb.setAttribute("aria-label","Fullscreen");document.body.appendChild(fb);
const full=()=>{try{const p=H.requestFullscreen&&H.requestFullscreen();if(p&&p.catch)p.catch(()=>{})}catch(e){}};let once=false;
if(!H.requestFullscreen)fb.style.display="none";
fb.onclick=()=>{fb.blur();if(document.fullscreenElement)document.exitFullscreen();else full()};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#dK,#dC,#dJ,#dS,#mE,#pgV .pz button");if(b){b.blur();if(!once){once=true;if(!document.fullscreenElement)full()}}},true);
/* rappel des touches dans le menu */
const sm=window.showMenu,keys=()=>{const d=q("#dlOv #dK");if(!d||q("#pcK"))return;const k=document.createElement("div");k.id="pcK";k.innerHTML="<span><b>A</b><b>D</b>or<b style='margin-left:4px'>←</b><b>→</b>steer</span><span><b>S</b>brake</span><span><b>SPACE</b>nitro</span><span><b>F</b>power</span><span><b>C</b>vehicle</span><span><b>T</b>radio</span>";q("#dlOv .snR").appendChild(k)};window.showMenu=function(){sm.apply(this,arguments);keys()};keys();setInterval(()=>{if(menu())keys()},400);
/* textes dessinés dans le jeu : noms des vraies touches */
const cx=document.getElementById("cv").getContext("2d"),mem=new Map(),tr=t=>{if(typeof t!=="string")return t;let r=mem.get(t);if(r===undefined){r=t.replace(/(^|[·!] )A(?= ?[:·]| up)/g,"$1SPACE").replace(/(^|[·!] )B(?= ?[:·])/g,"$1F").replace(/press B/g,"press F").replace(/\(A\)/g,"(SPACE)").replace(/\(B\)/g,"(F)").replace(/(^|[·!] )Y(?= down)/g,"$1SHIFT");if(mem.size>400)mem.clear();mem.set(t,r)}return r};
["fillText","strokeText"].forEach(n=>{const f=cx[n];cx[n]=function(t,...a){return f.call(this,tr(t),...a)}});
/* clavier */
const MV={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right",Numpad8:"up",Numpad2:"down",Numpad5:"down",Numpad4:"left",Numpad6:"right"},dn={};let clim=0;
const typing=e=>/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||""),fly=()=>G.veh>=5,menu=()=>{const m=q("#dlOv");return m&&m.style.display==="flex"};
const arrows=()=>{const i=q("#jy").querySelectorAll("i");["left","right","down","up"].forEach((d,n)=>i[n].classList.toggle("h",!!dn[d]))};
const up=v=>{if(window.MONDE&&MONDE.ici&&fly()||!v&&FS.ky){dn.up=v;FS.ky=v?1:0;return}if(G.chaos){dn.up=v;if(!v)clearInterval(clim),clim=0;else if(!clim){const f=()=>{if(PN.running&&!G.menu&&G.chaos&&fly())btn("A")};f();clim=setInterval(f,220)}}else K.up=dn.up=v};
const stop=()=>{clearInterval(clim);clim=0;for(const d in dn){dn[d]=0}K.up=K.down=K.left=K.right=0;arrows()};
addEventListener("keydown",e=>{if(e.ctrlKey&&e.code!=="ControlLeft"&&e.code!=="ControlRight"||e.metaKey)return;const c=e.code;
 if(typing(e)){if(c!=="Enter"&&c!=="NumpadEnter")e.stopImmediatePropagation();else if(e.target.id==="dI"){e.stopImmediatePropagation();const j=q("#dJ");if(j&&!e.repeat)j.click()}return}
 const eat=()=>{e.preventDefault();e.stopImmediatePropagation()};
 if(menu()){if(c==="Space"||c==="Enter"||c==="NumpadEnter"){if(document.activeElement&&document.activeElement.tagName==="BUTTON"||document.activeElement&&document.activeElement.tagName==="A"){e.stopImmediatePropagation();return}eat();const b=q("#dK");if(b&&!e.repeat)b.click()}else if(c!=="KeyT"&&c!=="Tab"&&c!=="Escape")e.stopImmediatePropagation();return}
 if(!PN.running||G.over)return;
 const d=MV[c];if(d){eat();if(e.repeat)return;PN.an=1;if(d==="up")up(1);else K[d]=dn[d]=1;arrows();return}
 if(c==="Space"||c==="Enter"||c==="NumpadEnter"){eat();if(!e.repeat||G.chaos&&fly())btn("A");return}
 if(c==="KeyF"||c==="KeyE"||c==="ControlLeft"||c==="ControlRight"){eat();if(!e.repeat)btn("B");return}
 if(c==="ShiftLeft"||c==="ShiftRight"){eat();if(!e.repeat)btn(!G.chaos&&fly()?"Y":"B");return}
 if(c==="KeyC"){eat();if(e.repeat)return;if(G.chaos){K.up=1;dn.c=1}else btn("X")}},true);
addEventListener("keyup",e=>{const d=MV[e.code];if(d){if(d==="up")up(0);else K[d]=dn[d]=0;arrows();e.stopImmediatePropagation()}else if(e.code==="KeyC"&&dn.c){dn.c=0;const t0=PN.t;let n=0;/* laisse le jeu voir l'appui même très bref */const w=()=>{if(++n<3)requestAnimationFrame(w);else if(!dn.c&&G.chaos)K.up=0};w()}},true);
addEventListener("blur",stop)})();
