"use strict";
/* PLEIN ÉCRAN debout et couché + joystick ou croix (hors console PoP) */
const FS=(()=>{const o={on:!PN.consoleMode,pc:!PN.consoleMode&&matchMedia('(hover:hover) and (pointer:fine)').matches,P:false,W:720,H:460,ix:0,it:0,ir:0,cH:0,jW:0};if(!o.on)return o;
PN.noLv=true;document.documentElement.classList.add("fs");
const st=document.createElement("style");st.textContent=`
html.fs,html.fs body{position:fixed;inset:0;width:100%;height:100%;overflow:hidden;padding:0;margin:0}.fs header,.fs .ctl{display:none!important}.fs .pn{max-width:none;margin:0}
.fs .wrap{position:fixed;left:0;top:0;right:0;margin:0;width:100%!important;height:100vh!important;height:100dvh!important;border:0;border-radius:0;box-shadow:none}.fs .wrap #cv{width:100%;height:100%!important;object-fit:fill!important}
.fs #ov{z-index:30}.fs #ret{left:calc(8px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));width:38px;height:38px;padding:0;border-radius:50%;text-align:center;font-size:0;opacity:.9}.fs #ret:before{content:"‹";font:900 26px/32px system-ui}
.fs #pnmBtn{left:calc(8px + env(safe-area-inset-left));right:auto!important;bottom:auto!important;top:calc(52px + env(safe-area-inset-top))}
.fs #nbp,.fs #nbi{display:none}.fs body.menu #nbp,.fs body.menu #nbi{display:block;z-index:60!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;top:auto!important}.fs body.menu #nbi{left:42px!important}.fs body.menu #nbc{z-index:70!important}
#fsC{position:fixed;inset:0;z-index:20;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);-webkit-user-select:none;user-select:none}#fsC.off{display:none}
#fsC>*{position:absolute;pointer-events:auto;touch-action:none}
#jy{left:calc(14px + env(safe-area-inset-left));bottom:calc(22px + env(safe-area-inset-bottom));width:142px;height:142px;border-radius:50%;background:radial-gradient(circle,#2a185066 30%,#12082acc);border:3px solid #ffd97899;box-shadow:0 4px 14px #0008}
#jy:before{content:"";position:absolute;inset:-26px;border-radius:50%}
#jk{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a0,#f0a52c 60%,#b8640e);border:3px solid #fff8;box-shadow:0 5px 0 #0007;pointer-events:none}
#jy i{position:absolute;font:900 20px/1 system-ui;color:#ffd978;font-style:normal;pointer-events:none}#jy i:nth-of-type(1){left:8px;top:61px}#jy i:nth-of-type(2){right:8px;top:61px}#jy i:nth-of-type(3){left:61px;bottom:7px}#jy i:nth-of-type(4){left:61px;top:7px}
#jy.x{border-color:transparent;background:none;box-shadow:none}#jy.x #jk{display:none}#jy.x i{width:47px;height:47px;line-height:47px;text-align:center;background:#1d0f3de0;border:2px solid #ffd978bb;border-radius:12px;font-size:21px}#jy.x i.h{background:#f0b73c;color:#2b1362}#jy.x i:nth-of-type(1){left:-2px;top:45px}#jy.x i:nth-of-type(2){right:-2px;top:45px}#jy.x i:nth-of-type(3){left:45px;bottom:-2px}#jy.x i:nth-of-type(4){left:45px;top:-2px}
#jt{left:calc(150px + env(safe-area-inset-left));bottom:calc(12px + env(safe-area-inset-bottom));width:34px;height:34px;border-radius:50%;border:2px solid #fff6;background:#12082acc;color:#fff;font:900 15px/1 system-ui;padding:0}
.fb{border-radius:50%;border:3px solid #fff9;color:#fff;font:900 24px/1 system-ui;padding:0;box-shadow:0 5px 0 #0006;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-shadow:0 2px 3px #000a}.fb small{font:900 9.5px/1 system-ui;max-width:92%;overflow:hidden;white-space:nowrap}.fb:active{transform:translateY(3px)}
#fA{right:calc(14px + env(safe-area-inset-right));bottom:calc(24px + env(safe-area-inset-bottom));width:84px;height:84px;background:radial-gradient(circle at 35% 30%,#7ff4ff,#0a90c8 65%)}
#fB{right:calc(106px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));width:70px;height:70px;background:radial-gradient(circle at 35% 30%,#ff9a6a,#d8182a 65%)}
#fV{right:calc(64px + env(safe-area-inset-right));bottom:calc(112px + env(safe-area-inset-bottom));width:66px;height:66px;background:radial-gradient(circle at 35% 30%,#ffe98a,#d88a0a 65%)}
@media(max-height:330px){#jy{transform:scale(.86);transform-origin:0 100%}}`;document.head.appendChild(st);
const el=document.createElement("div");el.id="fsC";el.innerHTML="<div id=\"jy\"><i>◀</i><i>▶</i><i>▼</i><i>▲</i><div id=\"jk\"></div></div><button type=\"button\" id=\"jt\" aria-label=\"Joystick or arrows\">✚</button><button type=\"button\" class=\"fb\" id=\"fV\"><span>⟳</span><small></small></button><button type=\"button\" class=\"fb\" id=\"fB\"><span>B</span><small></small></button><button type=\"button\" class=\"fb\" id=\"fA\"><span>A</span><small></small></button>";document.body.appendChild(el);
const $=q=>el.querySelector(q),jy=$("#jy"),jk=$("#jk"),ar=[...jy.querySelectorAll("i")],K=PN.keys;let cross=false,pid=null;const DZ=window.VITE?.13:.22;try{cross=localStorage.getItem("cc_croix")==="1"}catch(e){}
const look=()=>{jy.classList.toggle("x",cross);$("#jt").textContent=cross?"◉":"✚"};look();$("#jt").addEventListener("pointerdown",e=>{e.preventDefault();cross=!cross;try{localStorage.setItem("cc_croix",cross?"1":"0");localStorage.setItem("pcStickMode",cross?"0":"1")}catch(q){}look()});
const rel=()=>{pid=null;o.tou=0;o.ax=o.ay=0;K.left=K.right=K.down=K.up=0;PN.an=1;jk.style.transform="";ar.forEach(i=>i.classList.remove("h"))};
const mv=e=>{o.tou=1;const r=jy.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const d=Math.hypot(x,y);if(d>1){x/=d;y/=d}
 K.left=x<-DZ?1:0;K.right=x>DZ?1:0;{const z=v=>Math.abs(v)<.16?0:Math.sign(v)*(Math.abs(v)-.16)/.84;o.ax=z(x);o.ay=z(y)}K.down=y>.58&&!(window.VITE&&G.veh>=5)?1:0;K.up=!G.chaos&&y<-.35?1:0;PN.an=cross?1:Math.min(1,.3+Math.max(0,Math.abs(x)-DZ)*1.15);jk.style.transform="translate("+x*R*.62+"px,"+y*R*.62+"px)";ar.forEach((i,n)=>i.classList.toggle("h",!![K.left,K.right,K.down,y<-.35&&(!G.chaos||window.VITE&&G.veh>=5)][n]))};
jy.addEventListener("pointerdown",e=>{e.preventDefault();pid=e.pointerId;try{jy.setPointerCapture(pid)}catch(q){}mv(e)});jy.addEventListener("pointermove",e=>{if(e.pointerId===pid)mv(e)});["pointerup","pointercancel","lostpointercapture"].forEach(v=>jy.addEventListener(v,e=>{if(e.pointerId===pid)rel()}));
["touchend","touchcancel"].forEach(n=>addEventListener(n,e=>{if(!e.touches.length&&pid!==null)rel()},true));
const bt=(q,f,g)=>{const b=$(q);b.addEventListener("pointerdown",e=>{e.preventDefault();if(PN.running)f()});if(g)["pointerup","pointercancel","pointerleave"].forEach(v=>b.addEventListener(v,g))};
bt("#fA",()=>btn("A"));bt("#fB",()=>btn("B"));bt("#fV",()=>{if(G.chaos){K.up=1}else btn("Y")},()=>{if(!G.chaos||!K.up)return;let n=0;const w=()=>{if(++n<4)requestAnimationFrame(w);else K.up=0};w()});/* un appui très bref compte aussi */
/* bloque le défilement élastique de Safari */
document.addEventListener("touchmove",e=>{if(PN.running&&!G.menu)e.preventDefault()},{passive:false});
o.lab=(a,b,v)=>{[["#fA",a],["#fB",b],["#fV",v]].forEach(q=>{if(G.chaos&&q[0]==="#fV")$("#fV").style.display=window.MONDE&&MONDE.crs?"none":"";const s=$(q[0]+" small");if(s.textContent!==q[1])s.textContent=q[1]})};
/* taille : le dessin prend exactement l'écran visible */
const cv=document.getElementById("cv");const CAD=(()=>{let c;try{c=self!==top}catch(e){c=true}return c&&!window.DC&&mobileFS()})();let w=0,h=0,BUD=mobileFS()?(window.DC?230e3:window.VITE?(+sessionStorage.getItem("ur_chutes")?260e3:430e3):260e3):o.pc?1500e3:620e3,slow=0,fr=0;
function mobileFS(){return matchMedia("(pointer:coarse)").matches}
o.fit=()=>{const r=cv.parentNode.getBoundingClientRect(),nw=Math.round(r.width),nh=Math.round(r.height);if(!nw||!nh)return;const cs=getComputedStyle(el),px=v=>parseFloat(v)||0;w=nw;h=nh;o.P=h>w;const pt=o.P&&h<w*1.45&&h<620&&CAD;document.documentElement.classList.toggle("pt",!!pt);o.W=o.P?(pt?690:500):Math.round(460*w/h);o.H=o.P?Math.round(o.W*h/w):460;if(!o.P&&o.W<620){o.W=620;o.H=Math.round(620*h/w)}
 const u=o.W/w;o.u=u;o.ix=px(cs.paddingLeft)*u;o.ir=px(cs.paddingRight)*u;o.it=px(cs.paddingTop)*u;o.cH=((pt?142:192)+px(cs.paddingBottom))*u;o.jW=(window.DC&&!document.documentElement.classList.contains("dcG")?4:176)*u;PN.W=o.W;PN.H=o.H;const k=Math.min(2,w*Math.min(2,devicePixelRatio||1)/o.W);cv.width=Math.round(o.W*k);cv.height=Math.round(o.H*k);cv.getContext("2d").setTransform(cv.width/o.W,0,0,cv.height/o.H,0,0);
 const a=w/h;o.rh=Math.round(Math.sqrt(BUD/a)/2)*2;o.rw=Math.round(o.rh*a/2)*2;PN.fov=o.P?20:a>1.8?-5:0};
/* si le téléphone a vidé la mémoire du dessin, l'échelle repasse à zéro et les textes restent collés à l'écran : on répare aussitôt */
const g2=cv.getContext("2d");o.tick=dt=>{if(g2.getTransform&&Math.abs(g2.getTransform().a-cv.width/o.W)>.02){o.fit();o.rep=(o.rep||0)+1}const off=G.menu||G.over||!PN.running;if(el.classList.contains("off")!==off){el.classList.toggle("off",off);if(off)rel()}
 ar[3].style.visibility=G.chaos&&!((o.pc||window.VITE)&&G.veh>=5)?"hidden":"";if(okInit&&(cvs3.width!==o.rw||cvs3.height!==o.rh)){ren.setSize(o.rw,o.rh,false);cam.aspect=o.rw/o.rh;cam.updateProjectionMatrix()}
 /* téléphone qui peine : image un peu moins fine plutôt qu'un jeu au ralenti */
 if(okInit&&!off&&dt){fr++;if(fr>120){slow=dt>(BUD>620e3?.024:.036)?slow+1:Math.max(0,slow-1);if(slow>70&&BUD>140e3){BUD*=.72;slow=0;fr=0;o.fit()}}}};
setInterval(()=>{const m=document.getElementById("dlOv");document.body.classList.toggle("menu",!!(m&&m.style.display==="flex"));const r=cv.parentNode;if(r.clientWidth!==w||r.clientHeight!==h)o.fit();const f=G.menu||G.over||!PN.running;if(f)o.tick(0)},200);
addEventListener("resize",()=>o.fit());addEventListener("orientationchange",()=>setTimeout(o.fit,250));o.fit();
/* où poser chaque morceau d'affichage */
o.pos=F=>{const M=F?168:104,W=o.W,H=o.H;if(o.P)return{W,H,CX:W/2,rx:58+o.ix-16,ry:o.it,hy:o.it+(F||G.zen?168:128),bx:0,by:H-o.cH-12-422,ey:H-o.cH+8-434,cy:H*.4-232,mx:W-M-10,my:o.it+12,low:1};
 return{W,H,CX:W/2,rx:58*o.u+o.ix-10,ry:0,hy:0,bx:o.ix+o.jW,by:H-460,ey:H-460,cy:(H-460)*.5,mx:W-M-10-o.ir,my:12,low:1}};
o.free=c=>{const f=G.veh>=5;o.lab(f?"UP":G.veh===2?"JUMP":G.veh===3?"RUN":"NITRO","VEHICLE","DOWN");$("#fV").style.display=f?"":"none";if(o.P){const s=o.W/720;c.translate(0,o.it+95);c.scale(s,s)}else{c.translate(o.W/2-295,4);c.scale(.82,.82)}};
window.FSON=true;return o})();
