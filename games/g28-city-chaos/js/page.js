"use strict";
/* POUSSIÈRE D'ÉTOILES gagnée dans l'espace : comptée par le serveur (300 par jour au plus, tous jeux confondus).
   Sans compte, elle attend sur l'appareil et part sur le compte dès qu'il existe. */
const POU=window.POU=(()=>{const o={jour:0,total:null,plein:0},U="https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/nebula_espace_poussiere",A="sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",K="ur_pous";
const jeton=()=>{try{const s=JSON.parse(localStorage.getItem("sb-xhlbeaqntiejtvecmpxc-auth-token"));return s&&s.access_token&&s.expires_at*1000>Date.now()+5000?s.access_token:""}catch(e){return""}};
o.compte=()=>{try{return!!localStorage.getItem("sb-xhlbeaqntiejtvecmpxc-auth-token")}catch(e){return false}};
let att=0,occ=0,der=0,affi=0;try{att=Math.max(0,Math.min(300,+localStorage.getItem(K)||0))}catch(e){}const garde=()=>{try{localStorage.setItem(K,att)}catch(e){}};
o.attente=()=>att;
const appel=n=>fetch(U,{method:"POST",keepalive:true,headers:{"Content-Type":"application/json",apikey:A,Authorization:"Bearer "+jeton()},body:JSON.stringify({p_n:n})}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(r=>{if(r.jour!=null)o.jour=r.jour;if(r.total!=null)o.total=r.total;o.plein=o.jour>=300;return r});
o.lis=()=>jeton()?appel(0).catch(()=>null):Promise.resolve(null);
async function envoie(){if(occ||att<=0||!jeton()||Date.now()-der<16500)return;occ=1;der=Date.now();const n=Math.min(150,att);try{const r=await appel(n);if(r.ok){att=Math.max(0,att-n);if(r.dust<n){att=0;if(window.CH&&CH.toastMsg)CH.toastMsg("300 ✦ aujourd’hui : maximum atteint, reviens demain !","#ffd35a")}garde();pose()}}catch(e){}occ=0}
const p=document.createElement("div");p.id="pou";document.body.appendChild(p);const st=document.createElement("style");st.textContent=`#pou{position:fixed;right:calc(8px + env(safe-area-inset-right));top:calc(160px + env(safe-area-inset-top));z-index:70;display:none;font:900 16px system-ui;color:#ffe07a;background:#12082ad9;border:2px solid #ffd35a;border-radius:20px;padding:4px 11px;pointer-events:none}#pou.b{animation:pouB .35s}@keyframes pouB{40%{transform:scale(1.35);background:#5a3a00}}`;document.head.appendChild(st);
let gagne=0;const pose=()=>{p.textContent="✦ +"+gagne};pose();
/* n étoiles gagnées tout de suite à l'écran */
o.gagne=n=>{if(!(n>0)||o.plein)return 0;gagne+=n;att=Math.min(300,att+n);garde();pose();p.classList.remove("b");void p.offsetWidth;p.classList.add("b");return n};
o.txt=n=>o.plein?"":" +"+n+" ✦";
setInterval(()=>{const v=!!(window.MONDE&&(MONDE.ici||MONDE.vol)&&PN.running&&!G.menu);if(v!==affi){affi=v;p.style.display=v?"block":"none"}envoie()},400);setTimeout(o.lis,2500);
addEventListener("pagehide",()=>{der=0;envoie()});return o})();

/* LES GRANDES PAGES DE CHOIX, façon affiche. Les images sont de vraies vues du jeu, passées en dessin (aplats et encre) par un filtre. */
const PAGE=window.PAGE=(()=>{const o={},d=document.createElement("div");d.id="pgV";document.body.appendChild(d);const st=document.createElement("style");
st.textContent=`@font-face{font-family:PopTitre;src:url(../../assets/titre.woff2) format("woff2");font-display:swap}
#pgV{position:fixed;inset:0;z-index:93;display:none;flex-direction:column;overflow:hidden;background:#07020f;color:#fff;font-family:system-ui;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box;user-select:none;-webkit-user-select:none}
#pgV .hd{position:relative;z-index:3;display:flex;align-items:center;gap:10px;padding:10px 14px 8px}
#pgV h1{flex:1;text-align:left;margin:0;font:400 clamp(30px,10.5vw,54px)/.95 PopTitre,Impact,sans-serif;letter-spacing:.5px;color:#fff;transform:skewX(-7deg);transform-origin:0 100%;text-shadow:3px 3px 0 #ff2f7a;white-space:nowrap}
#pgV h1 small{display:block;font:800 13px/1.2 system-ui;letter-spacing:.2px;color:#ffd35a;text-shadow:none;margin-top:5px;white-space:normal}
#pgV .ds{flex:none;font:900 16px system-ui;color:#201000;background:#ffcf3f;padding:7px 12px;transform:skewX(-10deg);box-shadow:3px 3px 0 #000}
#pgV .pz{flex:1;min-height:0;display:flex;flex-direction:column}
#pgV .pz button,#pgV .pf button{all:unset;box-sizing:border-box;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#pgV .pz button{position:relative;flex:1 1 0;min-height:0;overflow:hidden;margin:-6px 0;clip-path:polygon(0 20px,100% 0,100% calc(100% - 20px),0 100%);background:#160a2c;animation:pgE .42s cubic-bezier(.2,.9,.25,1) both}
#pgV .pz button:nth-child(even){--x:60vw}#pgV .pz button:nth-child(2){animation-delay:.07s}#pgV .pz button:nth-child(3){animation-delay:.14s}
@keyframes pgE{from{transform:translateX(var(--x,-60vw));opacity:0}}
#pgV .pz i{position:absolute;inset:0;background-size:cover;background-position:50% 55%;animation:pgZ 16s ease-in-out infinite alternate}@keyframes pgZ{to{transform:scale(1.13) translateX(-1.5%)}}
#pgV .pz button:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#07020fb8 0,#07020f38 42%,#07020f00 65%)}
#pgV .pz span{position:absolute;z-index:2;left:16px;bottom:26px;right:14px;transform:skewX(-7deg);transform-origin:0 100%}
#pgV .pz b{display:block;font:400 clamp(27px,9vw,46px)/.95 PopTitre,Impact,sans-serif;color:#fff;text-shadow:0 0 6px #000,3px 3px 0 #000}
#pgV .pz em{display:inline-block;font:800 14px/1.25 system-ui;font-style:normal;color:#fff;background:#000c;padding:4px 9px;margin-top:7px}#pgV .pz em u{text-decoration:none;color:#ffd35a}
#pgV .pz button:active i{filter:brightness(1.35)}
#pgV .pl{flex:none;position:relative;z-index:3;display:flex;gap:4px;overflow-x:auto;padding:12px 12px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}#pgV .pl::-webkit-scrollbar{display:none}
#pgV .pl button{all:unset;cursor:pointer;flex:none;width:92px;text-align:center;font:900 12px/1.25 system-ui;touch-action:manipulation}
#pgV .pl s{display:block;position:relative;width:64px;height:64px;margin:5px auto 8px;border-radius:50%;background-size:200% 100%;text-decoration:none;box-shadow:0 0 16px var(--h)}
#pgV .pl s.t{animation:pgT 22s linear infinite}@keyframes pgT{to{background-position:200% 0}}
#pgV .pl s.t:before,#pgV .pl s.o:before{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:inset -13px -9px 17px #000c,inset 4px 3px 8px #fff5}
#pgV .pl s.a:after{content:"";position:absolute;left:-16px;right:-16px;top:23px;height:18px;border:5px solid #e8cf9acc;border-radius:50%;transform:rotate(-16deg);clip-path:polygon(0 38%,17% 38%,17% 62%,83% 62%,83% 38%,100% 38%,100% 100%,0 100%)}
#pgV .pl small{display:block;font:800 12px system-ui;color:#ffd35a;margin-top:2px}
#pgV .pf{position:relative;z-index:3;display:flex;align-items:center;gap:12px;padding:8px 14px 12px}
#pgV .pf button{font:400 20px/1 PopTitre,Impact,sans-serif;color:#201000;background:#ffcf3f;padding:12px 18px;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a;white-space:nowrap}
#pgV .pf p{margin:0;font:700 12px/1.3 system-ui;color:#d9cbff}#pgV .pf a{color:#ffd35a}
@media(orientation:landscape){#pgV .pz{flex-direction:row}#pgV .pz button{margin:0 -11px;clip-path:polygon(34px 0,100% 0,calc(100% - 34px) 100%,0 100%)}#pgV .pz button:first-child{margin-left:0;clip-path:polygon(0 0,100% 0,calc(100% - 34px) 100%,0 100%)}#pgV .pz button:last-child{margin-right:0;clip-path:polygon(34px 0,100% 0,100% 100%,0 100%)}#pgV .pz span{left:26px;right:40px;bottom:16px}#pgV .pz button:after{background:linear-gradient(0deg,#07020fe0 0,#07020f55 45%,#07020f00 70%)}#pgV h1{font-size:clamp(26px,8vh,54px)}#pgV .pz b{font-size:clamp(22px,3.7vw,46px)}}
@media(orientation:landscape) and (max-height:460px){#pgV .hd{padding:6px 14px 5px}#pgV h1 small{display:inline;margin-left:12px}#pgV .pl{padding:5px 12px 2px}#pgV .pl s{width:42px;height:42px;margin:3px auto 4px}#pgV .pl s.a:after{top:13px;height:10px;left:-11px;right:-11px;border-width:4px}#pgV .pl button{width:80px;font-size:11px}#pgV .pf{padding:5px 14px 7px}#pgV .pf button{padding:8px 14px;font-size:17px}}
@media(prefers-reduced-motion:reduce){#pgV *{animation:none!important}}
#zP{background:linear-gradient(#0a0314c8,#0a0314f2),url(img/v-course.webp) center/cover!important}#zP b{font-size:44px!important;color:#fff!important;text-shadow:3px 3px 0 #ff2f7a}#zP button{border:0!important;border-radius:0!important;transform:skewX(-8deg);font:400 22px/1 PopTitre,Impact,sans-serif!important;box-shadow:3px 3px 0 #000}#zP #cR{background:#ffcf3f!important;color:#201000!important}#zP #cB{background:#ffffff26!important}
#zV{border:0!important;border-radius:0!important;background:#ffcf3f!important;color:#201000!important;font:400 18px/1 PopTitre,Impact,sans-serif!important;padding:11px 14px!important;transform:skewX(-10deg);box-shadow:3px 3px 0 #ff2f7a}`;document.head.appendChild(st);
const im=n=>"img/v-"+n+".webp?v=1";["ville","espace","course","defi"].forEach(n=>setTimeout(()=>{new Image().src=im(n)},4000));
const ISS='<svg viewBox="0 0 64 64" width="64" height="64" style="position:absolute;inset:0"><g transform="rotate(-18 32 32)"><g fill="#3f62d8" stroke="#a9c0ff" stroke-width="1.4"><path d="M3 12h9v17H3zM15 12h9v17h-9zM3 35h9v17H3zM15 35h9v17h-9zM40 12h9v17h-9zM52 12h9v17h-9zM40 35h9v17h-9zM52 35h9v17h-9z"/></g><path d="M3 32h58" stroke="#fff" stroke-width="3"/><rect x="27" y="18" width="10" height="29" rx="4" fill="#eef2ff"/><rect x="21" y="27" width="22" height="9" rx="4" fill="#cfd8ee"/></g></svg>';
o.ferme=()=>{d.style.display="none"};
/* q : {t titre, s phrase, c cartes [{i image, t, s, e étoiles, f action}], pl planètes ?, r retour} */
o.ouvre=q=>{G.menu=true;d.textContent="";const el=(n,c,t)=>{const e=document.createElement(n);if(c)e.className=c;if(t!=null)e.textContent=t;return e},H=el("div","hd"),h=el("h1","",q.t);if(q.s)h.appendChild(el("small","",q.s));H.appendChild(h);
 if(window.VITE){const s=el("div","ds"),m=()=>{const t=(POU.total||0)+POU.attente();s.textContent="✦ "+String(t).replace(/\B(?=(\d{3})+$)/g,"\u202f")};m();POU.lis().then(m);H.appendChild(s)}d.appendChild(H);
 const go=f=>()=>{o.ferme();G.menu=false;f&&f()};
 if(q.pl){const l=el("div","pl");[["base","LA BASE",()=>MONDE.va(MONDE.ROC)],...MONDE.PLA.map(p=>[p.k,p.n,()=>MONDE.va(p),p])].forEach(p=>{const b=el("button"),s=el("s"),k=p[0];b.type="button";s.style.setProperty("--h",k==="base"?"#8d7bb8":MONDE.teinte(k));if(k==="iss"){s.innerHTML=ISS;s.style.boxShadow="none"}else if(k==="soleil")s.style.background="radial-gradient(circle at 40% 36%,#fff3b0,#ffb21f 45%,#f0520c 85%)";else if(k==="base"){s.className="o";s.style.background="radial-gradient(circle at 62% 30%,#5b5276 0 12%,#0000 13%),radial-gradient(circle at 30% 60%,#5b5276 0 15%,#0000 16%),#a79bc4"}else{s.className="t"+(k==="saturne"?" a":"");s.style.backgroundImage="url(../common/space/p/"+k+".jpg)"}b.append(s,p[1]);b.appendChild(el("small","",p[3]?MONDE.vues[k]?"✓ visitée".replace("visitée",k==="soleil"?"visité":"visitée"):POU.plein?"à visiter":"+10 ✦":"rentrer"));b.onclick=go(p[2]);l.appendChild(b)});d.appendChild(l)}
 const z=el("div","pz");q.c.forEach(c=>{const b=el("button"),i=el("i"),s=el("span"),e=el("em","",c.s);b.type="button";i.style.backgroundImage="url("+im(c.i)+")";if(c.p)i.style.backgroundPosition=c.p;if(c.e&&!POU.plein)e.appendChild(el("u",""," "+c.e));s.append(el("b","",c.t),e);b.append(i,s);b.onclick=go(c.f);z.appendChild(b)});d.appendChild(z);
 const f=el("div","pf"),r=el("button","","‹ RETOUR");r.type="button";r.onclick=()=>{o.ferme();q.r?q.r():G.menu=false};f.appendChild(r);const p=el("p");p.append(q.n||"✦ = poussière d’étoiles, pour la boutique de PoP Nebula."+(POU.plein?" Maximum du jour atteint.":""));if(!POU.compte()){const a=el("a","","Crée ton compte pour la garder.");a.href="../../index.html?compte=1";p.append(" ",a)}f.appendChild(p);d.appendChild(f);d.style.display="flex"};
/* AFFRONTEMENT : en ville ou dans l'espace, seul ou à deux */
const accroche=()=>{const e=document.getElementById("dlOv"),k=e&&e.querySelector("#dK"),dd=e&&e.querySelector("#dD");if(!k||k.closest(".tu")||PN.consoleMode||k.dataset.pg)return;k.dataset.pg=1;const men=()=>{hideMenu();G.menu=true},ret=()=>showMenu();
 const f=k.onclick;if(!document.getElementById("dfM")&&!ARV.first())k.onclick=ev=>{if(ev&&ev.isTrusted===false&&!window.PG_TEST){f.call(k,ev);return}o.ouvre({t:"AFFRONTEMENT",s:"Tu veux te battre où ?",r:ret,c:[{i:"ville",t:"EN VILLE",s:"Coffres d’or, chaos, pièges",f:()=>{G.menu=true;f.call(k,ev)}},{i:"course",t:"DANS L’ESPACE",s:"Course sur la route de verre",e:"1er : 60 ✦",f:()=>{men();COURSE.solo()}}]})};
 if(dd){const g=dd.onclick;dd.onclick=ev=>o.ouvre({t:"À DEUX",s:"Chacun sur son téléphone. Où ?",r:ret,c:[{i:"ville",t:"EN VILLE",s:"Même ville, même chaos",f:()=>{G.menu=true;g.call(dd,ev)}},{i:"defi",t:"DANS L’ESPACE",s:"Appelle un joueur ou un ami",e:"1er : 60 ✦",f:()=>{men();COURSE.appelle()}}]})}};
const m0=window.showMenu;window.showMenu=function(){m0.apply(this,arguments);o.ferme();accroche()};accroche();
return o})();
