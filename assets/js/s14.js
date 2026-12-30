
(function(){
var $=function(i){return document.getElementById(i)};
var D='stroke="#120726" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
var IC={
gift:'<svg class="hb-ic" viewBox="0 0 64 64"><rect x="10" y="27" width="44" height="29" rx="3" fill="#ffd35a" '+D+'/><rect x="6" y="18" width="52" height="12" rx="3" fill="#ff4f8b" '+D+'/><rect x="28" y="18" width="8" height="38" fill="#fff" '+D+'/><path d="M32 18C24 4 12 12 22 18M32 18C40 4 52 12 42 18" fill="none" '+D+'/></svg>',
star:'<svg class="hb-ic" viewBox="0 0 64 64"><path d="M32 5l8 17 18 2-13 13 4 18-17-9-17 9 4-18L6 24l18-2z" fill="#ffd35a" '+D+'/><circle cx="32" cy="32" r="6" fill="#ff4f8b" '+D+'/></svg>',
sun:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6" fill="none"/><circle cx="32" cy="32" r="14" fill="#ffd35a"/></g></svg>',
target:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><circle cx="30" cy="34" r="24" fill="#fff"/><circle cx="30" cy="34" r="17" fill="#ff2d6f"/><circle cx="30" cy="34" r="10" fill="#fff"/><circle cx="30" cy="34" r="4" fill="#ff2d6f"/><path d="M30 34L56 8M50 6l6 2-2 6" fill="none"/></g></svg>',
wheel:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><circle cx="32" cy="34" r="26" fill="#fff"/><path d="M32 34V8a26 26 0 0 1 18 7z" fill="#ff4f8b"/><path d="M32 34l18-19a26 26 0 0 1 8 19z" fill="#ffd35a"/><path d="M32 34h26a26 26 0 0 1-8 19z" fill="#27c3c0"/><path d="M32 34l18 19a26 26 0 0 1-26 4z" fill="#b45cff"/><circle cx="32" cy="34" r="6" fill="#120726"/><path d="M32 2l-5 9h10z" fill="#ffd35a"/></g></svg>',
book:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M8 12h22a4 4 0 0 1 4 4v38a4 4 0 0 0-4-4H8z" fill="#ffd35a"/><path d="M56 12H34a4 4 0 0 0-4 4v38a4 4 0 0 1 4-4h22z" fill="#fff"/><path d="M14 22h14M14 30h14M40 22h10M40 30h10" fill="none"/></g></svg>',
chat:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M6 10h40a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H26l-10 10V42H10a4 4 0 0 1-4-4z" fill="#fff"/><circle cx="18" cy="26" r="3" fill="#120726"/><circle cx="28" cy="26" r="3" fill="#120726"/><circle cx="38" cy="26" r="3" fill="#120726"/><path d="M54 24h4a2 2 0 0 1 2 2v20l-8-6" fill="#ffd35a"/></g></svg>',
screen:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><rect x="6" y="8" width="52" height="36" rx="4" fill="#27c3c0"/><rect x="12" y="14" width="40" height="24" rx="2" fill="#fff"/><path d="M24 44l-4 10h24l-4-10" fill="#ffd35a"/><path d="M20 28l8-8 8 8 6-5 4 5" fill="none"/></g></svg>',
friends:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><circle cx="22" cy="22" r="9" fill="#ffd35a"/><path d="M6 54c0-12 7-18 16-18s16 6 16 18z" fill="#ff4f8b"/><circle cx="44" cy="26" r="8" fill="#fff"/><path d="M34 54c0-10 5-15 10-15s14 5 14 15z" fill="#27c3c0"/></g></svg>',
coins:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><ellipse cx="32" cy="48" rx="22" ry="8" fill="#e8a317"/><path d="M10 40v8c0 4 10 8 22 8s22-4 22-8v-8z" fill="#ffd35a"/><ellipse cx="32" cy="38" rx="22" ry="8" fill="#ffe27a"/><path d="M10 28v10c0 4 10 8 22 8s22-4 22-8V28z" fill="#ffd35a"/><ellipse cx="32" cy="26" rx="22" ry="8" fill="#fff3b0"/></g></svg>',
cup:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M16 8h32v16a16 16 0 0 1-32 0z" fill="#ffd35a"/><path d="M16 14H6c0 12 4 16 11 18M48 14h10c0 12-4 16-11 18" fill="none"/><path d="M26 40h12l2 10H24z" fill="#e8a317"/><rect x="18" y="50" width="28" height="8" rx="2" fill="#ff4f8b"/></g></svg>',
user:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M32 4l22 8v18c0 14-10 24-22 30C20 54 10 44 10 30V12z" fill="#b45cff"/><circle cx="32" cy="26" r="8" fill="#ffd35a"/><path d="M18 46c2-8 8-12 14-12s12 4 14 12" fill="#fff"/></g></svg>',
frame:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><rect x="6" y="8" width="52" height="46" rx="3" fill="#ffd35a"/><rect x="13" y="15" width="38" height="32" fill="#27c3c0"/><circle cx="26" cy="27" r="5" fill="#fff"/><path d="M13 47l12-12 9 8 8-9 9 13z" fill="#56b36a"/></g></svg>',
crown:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M8 46L4 16l16 14 12-20 12 20 16-14-4 30z" fill="#ffd35a"/><rect x="8" y="46" width="48" height="10" rx="2" fill="#ff4f8b"/><circle cx="32" cy="22" r="3" fill="#fff"/></g></svg>',
gear:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><circle cx="32" cy="32" r="18" fill="#d9d0e8"/><circle cx="32" cy="32" r="30" fill="none" stroke-dasharray="9 8"/><circle cx="32" cy="32" r="9" fill="#120726"/></g></svg>',
scroll:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M14 8h34a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z" fill="#fff"/><path d="M22 20h22M22 28h22M22 36h14" fill="none"/><path d="M14 8a6 6 0 0 0-6 6c0 3 2 4 6 4" fill="#ffd35a"/></g></svg>',
scales:'<svg class="hb-ic" viewBox="0 0 64 64"><g '+D+'><path d="M32 6v48M20 56h24M10 18h44" fill="none"/><path d="M10 18l-6 18h16zM54 18l-6 18h16z" fill="#ffd35a"/><path d="M4 36a8 6 0 0 0 16 0zM44 36a8 6 0 0 0 16 0z" fill="#fff"/></g></svg>'
};
window.NBIC=IC;
var DECO={
boxes:'<svg class="hb-deco" viewBox="0 0 390 150" preserveAspectRatio="none"><path d="M0 150V96h30V70h40v26h20V80h34V60h36v36h24V76h30V90h40V54h36v42h26V84h30V66h44v84z" fill="#12051f"/></svg>',
trades:'<svg class="hb-deco" viewBox="0 0 390 150" preserveAspectRatio="none"><path d="M0 150V100Q40 60 90 100T190 96T290 100T390 88V150z" fill="#031615"/></svg>',
profile:'<svg class="hb-deco" viewBox="0 0 390 150" preserveAspectRatio="none"><path d="M0 150V90h24V60h6V40h4v20h6v30h30V70h28V30h4v40h20v30h34V80h30V50h5V28h4v22h5v30h40V94h30V70h26V90h30V76h28v74z" fill="#0b0420"/></svg>'
};
function build(view,cls,title,sub,tiles,decoK){
 var v=$(view);if(!v||v.querySelector(":scope>.hub"))return;v.setAttribute("data-hub",view);
 var h=document.createElement("div");h.className="hub "+cls;
 h.innerHTML='<div class="hb-sky"></div><div class="hb-rays"></div><div class="hb-dots"></div>'+DECO[decoK]+'<div class="hb-head"><div class="hb-title">'+title+'</div><br><span class="hb-sub">'+sub+'</span></div><div class="hb-grid">'+tiles.map(function(t,i){return '<button type="button" class="hb-t'+(t.wide?' wide':'')+'" data-i="'+i+'" style="--a:'+t.a+';--b:'+t.b+'">'+IC[t.ic]+'<span class="hb-n">'+t.n+'</span><i class="hb-b" data-b="'+(t.bid||"")+'"></i></button>'}).join("")+'</div>';
 v.insertBefore(h,v.firstChild);
 h.querySelectorAll(".hb-t").forEach(function(b){b.onclick=function(){tiles[+b.dataset.i].f(tiles[+b.dataset.i])}});
}
function backSalon(){var sa=$("nbSalon"),tr=$("trades");if(window.__keepSalon||!sa||!tr||sa.parentNode===tr)return;sa.removeAttribute("data-k");tr.insertBefore(sa,$("nbFriends"))}
function closeAll(){backSalon();
 document.querySelectorAll(".view.nb-w").forEach(function(v){v.classList.remove("nb-w");v.removeAttribute("data-w");v.querySelectorAll(":scope>[data-keep]").forEach(function(e){e.removeAttribute("data-keep")})});
 document.body.classList.remove("nb-win");
}
function openWin(view,keepSel,label,w){
 var v=$(view);closeAll();
 v.querySelectorAll(":scope>"+keepSel.split(",").join(",:scope>")).forEach(function(e){e.setAttribute("data-keep","1")});
 if(w)v.setAttribute("data-w",w);
 v.classList.add("nb-w");document.body.classList.add("nb-win");$("nbWinBack").textContent="← "+label;
 v.scrollTop=0;
}
$("nbWinBack").onclick=closeAll;
/* plus de page intermédiaire : Amis et Mon compte s’ouvrent directement */
var LB={serv:"SERVEURS",salon:"CONSOLES",amis:"AMIS",mkt:"MARCHÉ",rank:"CLASSEMENT"};
var _g=window.go;window.go=function(id){closeAll();if(id==="trades"&&!LB[NB.tab])NB.tab="amis";var r=_g.apply(this,arguments);
 if(id==="trades"){openWin("trades","#nbDuo,#nbServ,#nbSalon,#nbFriends,#nbMkt,#nbRank",LB[NB.tab],"t-"+NB.tab);duo()}
 if(id==="profile")openWin("profile","[data-k=acc],[data-k=set],#nbLiens","ACCUEIL","p-acc");return r};
function duo(){var d=$("nbDuo"),v=$("trades");if(!d){d=document.createElement("div");d.id="nbDuo";d.innerHTML='<button type="button" data-t="amis">'+IC.friends+'Mes amis</button><button type="button" data-t="mkt">'+IC.coins+'Marché</button>';v.insertBefore(d,v.firstChild);d.querySelectorAll("button").forEach(function(b){b.onclick=function(){tab(b.dataset.t,LB[b.dataset.t])()}})}
 var on=NB.tab==="amis"||NB.tab==="mkt";d.style.display=on?"":"none";if(on)d.setAttribute("data-keep","1");d.querySelectorAll("button").forEach(function(b){b.classList.toggle("on",b.dataset.t===NB.tab)})}
var _nb=window.nbBack;window.nbBack=function(){if(document.body.classList.contains("nb-win")){var w=document.querySelector(".view.nb-w"),k=w&&w.getAttribute("data-w")||"";if(k==="p-rul"||k==="p-amb")return go("profile");closeAll();if(k.charAt(1)==="-")go("home");return}return _nb&&_nb.apply(this,arguments)};
function S(){return window.NB&&NB.S&&NB.S.player?NB.S:null}
function T(m){window.toast&&toast(m)}
/* BOITES */
build("boxes","h-boxes","CADEAUX","1 boîte = 1 surprise",[
 {n:"CARTOUCHE",ic:"gift",a:"#ffb02e",b:"#e0457b",bid:"cart",f:function(){if(window.nbGuestMax&&nbGuestMax("cart"))return nbGuestEnd();var s=S();if(s&&s.player.cart_stock<1)return T("Plus de boîte cartouche pour l’instant.");if(window.openPack)openPack()}},
 {n:"STICKERS",ic:"star",a:"#b45cff",b:"#5a2bb0",bid:"st",f:function(){if(window.nbGuestMax&&nbGuestMax("st"))return nbGuestEnd();var s=S();if(s&&s.player.sticker_stock<1)return T("Plus de boîte stickers pour l’instant.");var b=$("nbOpenSt");if(b)b.click()}},
 {n:"BONUS DU JOUR",ic:"sun",a:"#ffd35a",b:"#f08a10",bid:"daily",f:function(){openWin("boxes","#nbBoxes","CADEAUX","daily")}},
 {n:"MISSIONS",ic:"target",a:"#27c3c0",b:"#1a6fd0",f:function(){openWin("boxes","#nbBoxes","CADEAUX","mis")}},
 {n:"ROUE",ic:"wheel",a:"#ff4f8b",b:"#8d1f6a",f:function(){openWin("boxes","#nbBoxes","CADEAUX","wheel")}},
 {n:"PACTOLE",ic:"coins",a:"#56b36a",b:"#1f7a6a",f:function(){window.nbPactole&&nbPactole()}}
],"boxes");
/* CERCLE */
function tab(k,label){return function(){NB.tab=k;NB.srv=null;NB.sub=null;go("trades")}}
window.nbClassement=tab("rank","CLASSEMENT");
window.nbCandidat=function(){NB.tab="serv";NB.srv=null;NB.sub={t:"apply"};go("trades");openWin("trades","#nbServ,#nbSalon,#nbFriends,#nbMkt,#nbRank","AMBASSADEUR","t-serv")};
build("trades","h-trades","ÉCHANGES","Amis, serveurs, marché",[
 {n:"SERVEURS",ic:"chat",a:"#27c3c0",b:"#0a6f66",f:tab("serv","SERVEURS")},
 {n:"AMIS",ic:"friends",a:"#ff9a3c",b:"#d9442b",f:tab("amis","AMIS")},
 {n:"MARCHÉ",wide:1,ic:"coins",a:"#ffd35a",b:"#b8791a",f:tab("mkt","MARCHÉ")},
 {n:"CLASSEMENT",ic:"cup",a:"#ff4f8b",b:"#8d1f6a",wide:1,f:tab("rank","CLASSEMENT")}
],"trades");
/* MON QG */
(function(){
 var v=$("profile");if(!v)return;
 [].forEach.call(v.children,function(e){var k="";
  if(e.id==="nbHero"||e.id==="nbAccount"||e.id==="nbAdmin")k="acc";
  else if(e.id==="nbCustom")k="cus";
  else if(/Ambassadeur/.test(e.textContent)&&e.classList.contains("panel")&&!e.id)k="amb";
  else if(e.classList.contains("nb-set"))k="set";
  else if(e.querySelector&&e.querySelector("#rarityRules"))k="rul";
  else if(e.classList&&e.classList.contains("panel")&&/À propos/.test(e.textContent))k="rul";
  if(k)e.setAttribute("data-k",k)});
 function w(k,l){return function(){openWin("profile","[data-k="+k+"]",l,"p-"+k)}}
 window.nbRegles=w("rul","MON COMPTE");
 var li=document.createElement("div");li.id="nbLiens";li.innerHTML='<button type="button">🥇 Fondateurs</button><button type="button">👑 Ambassadeur</button><button type="button">📜 Règles</button><button type="button">⚖️ Mentions légales</button>';v.appendChild(li);
 [function(){nbMur()},function(){nbAmbVue()},function(){nbRegles()},function(){window.nbLegal&&nbLegal(true)}].forEach(function(f,i){li.children[i].onclick=f});
 window.nbCouleurs=function(){hubs[1].f()};
 var hubs;build("profile","h-profile","MON COMPTE","Ton compte et ta console",hubs=[
  {n:"MON COMPTE",ic:"user",a:"#b45cff",b:"#5a2bb0",f:w("acc","MON COMPTE")},
  {n:"MA CONSOLE",ic:"frame",a:"#27c3c0",b:"#1a6fd0",f:function(){NB.tab="salon";NB.srv=null;NB.sub=null;go("trades");go("profile");var sa=$("nbSalon"),pr=$("profile");if(sa&&pr){pr.appendChild(sa);sa.setAttribute("data-k","cus");sa.style.display=""}window.__keepSalon=true;openWin("profile","[data-k=cus]","MON COMPTE","p-cus");window.__keepSalon=false}},
  {n:"AMBASSADEUR",ic:"crown",a:"#ffd35a",b:"#b8791a",f:w("amb","MON COMPTE")},
  {n:"RÉGLAGES",ic:"gear",a:"#8e8aa6",b:"#3b3560",f:w("set","MON COMPTE")},
  {n:"RÈGLES",ic:"scroll",a:"#ff9a3c",b:"#d9442b",f:w("rul","MON COMPTE")},
  {n:"MENTIONS LÉGALES",ic:"scales",a:"#56b36a",b:"#1f7a6a",f:function(){window.nbLegal&&nbLegal(true)}}
 ],"profile");
})();
/* BOUTIQUE : bannière */
(function(){var v=$("shop");if(!v||v.querySelector(".shop-banner"))return;var d=document.createElement("div");d.className="shop-banner";
 d.innerHTML='<b>BOUTIQUE</b><span id="shDust">✦ 0</span>'+IC.coins.replace('class="hb-ic"','').replace('<svg','<svg style="position:absolute;right:6px;top:10px;height:130px"');v.insertBefore(d,v.firstChild)})();
function upd(){
 var s=S(),p=s&&s.player;
 var set=function(id,t,on){var e=document.querySelector('.hb-b[data-b="'+id+'"]');if(e){e.textContent=t;e.classList.toggle("on",!!on)}};
 if(p){set("cart",p.cart_stock+"/3",p.cart_stock>0);set("st",p.sticker_stock+"/3",p.sticker_stock>0);
  var dr=s.daily_ready!==undefined?s.daily_ready:true;set("daily","!",dr);var sd=$("shDust");if(sd)sd.textContent="✦ "+p.star_dust}
}
setInterval(upd,600);
})();
