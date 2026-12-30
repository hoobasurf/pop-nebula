
(function(){
var last="";
function pad(n){return ("00"+n).slice(-3)}
function render(){
 var A=document.getElementById("album");if(!A||!A.classList.contains("active")||document.body.classList.contains("nb-det"))return;
 var S=window.NB&&NB.S,carts=(S&&S.carts)||[],N=window.NB_GAMES?Object.keys(window.NB_GAMES).length:23,names=window.NEB20||[];
 var own={};carts.forEach(function(c){own[c.game_id]=own[c.game_id]&&own[c.game_id].gold?own[c.game_id]:c});
 var tr=window.nbTrial&&nbTrial(),key=(tr?tr.txt:"-")+JSON.stringify(Object.keys(own).map(function(k){return k+(own[k].plat?"p":own[k].gold?"g":"")}))+JSON.stringify((S&&S.defis)||0)+N;
 if(key===last)return;last=key;
 var g=document.getElementById("cpGrid"),h="";
 /* rangée par famille : les grandes aventures en grand tout en haut, puis les mini-jeux ; dans chaque famille, celles qu'on a passent devant */
 var ids=window.NB_GAMES?Object.keys(window.NB_GAMES).map(Number):[],mis={};
 var FAM=[["GRANDES AVENTURES","#ffc62e",[25,28,27],"gr"],["EXPLORATION","#ffb347",[1,2,9,10,14,15,21,26]],["COURSE","#ff6f91",[3,12,13,16,22,24]],["ACTION","#ff5a4a",[5,6,11,18,23]],["RÉFLEXION","#38d6a8",[4,7,8,19,20]]];
 FAM.forEach(function(f){f[2].forEach(function(i){mis[i]=1})});var reste=ids.filter(function(i){return !mis[i]});if(reste.length)FAM.push(["AUTRES","#b48cff",reste]);
 var DF=function(i){return own[i]?null:window.nbDefi&&nbDefi(i)},a=function(i){return !!own[i]||(i===25&&tr)||!!DF(i)};
 var nm=function(i){var g0=typeof games!=="undefined"&&games.find(function(x){return x.id===i});return (g0&&g0.name)||(names[i-1]&&names[i-1][0])||("Cartouche "+i)};
 /* les trésors : platine puis or, en grand, tout en haut */
 var LX=ids.filter(function(i){return own[i]&&own[i].gold}).sort(function(x,y){return (own[y].plat?1:0)-(own[x].plat?1:0)||x-y});
 if(LX.length){h+='<section class="cp-f tz" style="--c:#ffd23f"><h3>MES TRÉSORS<span>'+LX.length+' / '+ids.length+'</span></h3><div class="cp-r">';LX.forEach(function(i){var p=own[i].plat;h+='<button type="button" class="cp-t" data-id="'+i+'" aria-label="'+nm(i)+(p?", platine":", or")+'"><span class="lx '+(p?"pl":"or")+'"><img src="'+cartUrl(i,p?"plat":true)+'" alt="" loading="lazy"></span></button>'});h+='</div></section>'}
 FAM.forEach(function(f){var l=f[2].filter(function(i){return ids.indexOf(i)>=0});if(!l.length)return;var n=l.filter(function(i){return !!own[i]}).length,nt=l.length;l=l.filter(function(i){return LX.indexOf(i)<0});if(!l.length)return;l=l.map(function(i,k){return[i,k]}).sort(function(x,y){return a(y[0])-a(x[0])||x[1]-y[1]});
  h+='<section class="cp-f '+(f[3]||"")+'" style="--c:'+f[1]+'"><h3>'+f[0]+'<span>'+n+' / '+nt+'</span></h3><div class="cp-r">';
  l.forEach(function(q){var i=q[0],c=own[i],g0=typeof games!=="undefined"&&games.find(function(x){return x.id===i}),nom=(g0&&g0.name)||(names[i-1]&&names[i-1][0])||("Cartouche "+i);
   h+='<button type="button" class="cp-t'+(a(i)?"":" off")+'" data-id="'+i+'" aria-label="'+nom+(a(i)?"":", pas encore trouvée")+'"><span><img src="assets/carts/cart-'+pad(i)+'.svg" alt="" loading="lazy">'+(i===25&&tr?'<b>'+tr.txt+'</b>':DF(i)?'<b class="df">À GAGNER</b><u>'+DF(i).prog+'/'+DF(i).but+' · '+DF(i).j+' J</u>':"")+'</span><small>'+nom+'</small></button>'});h+='</div></section>'});
 h+='<button type="button" class="cp-more" id="cpMore">DÉTAILS &amp; FORGE</button>';
 g.innerHTML=h;
 document.getElementById("cpCount").textContent=Object.keys(own).length+"/"+N;
 g.querySelectorAll("[data-id]").forEach(function(b){b.onclick=function(){var id=+b.dataset.id;if(window.nbOpenItem)nbOpenItem("cart",id,own[id]?{view:1}:undefined)}});
 document.getElementById("cpMore").onclick=function(){document.body.classList.add("nb-det");window.scrollTo(0,0)};
}
setInterval(render,400);
document.getElementById("nbDetBack").onclick=function(){document.body.classList.remove("nb-det");last=""};
})();

(function(){var c=document.createElement("style");c.textContent=`#nbColP #cpGrid.cp-grid{display:block!important;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:2px 2px 26px;max-width:620px!important;-webkit-mask:linear-gradient(#0000,#000 10px,#000 calc(100% - 22px),#0000);mask:linear-gradient(#0000,#000 10px,#000 calc(100% - 22px),#0000)}
#nbColP .cp-f{margin:8px 0 16px;padding:10px 10px 12px;border-radius:18px;background:#06122bb8;border:2px solid color-mix(in srgb,var(--c) 55%,#06122b)}
#nbColP .cp-f h3{margin:0 2px 9px;display:flex;justify-content:space-between;align-items:center;font:400 21px/1 PopTitre,Impact,sans-serif;letter-spacing:.5px;color:var(--c)}#nbColP .cp-f h3 span{font-size:15px;color:#06122b;background:var(--c);border-radius:99px;padding:4px 11px}
#nbColP .cp-r{display:grid;grid-template-columns:repeat(4,1fr);gap:10px 7px}#nbColP .gr .cp-r{grid-template-columns:repeat(3,1fr);gap:8px}
#nbColP .cp-r .cp-t{display:flex;flex-direction:column;align-items:center;gap:4px;height:auto}#nbColP .cp-r .cp-t span{position:relative;display:block;width:100%;aspect-ratio:120/146}#nbColP .cp-r .cp-t img{display:block;width:100%;height:100%}
#nbColP .cp-r .cp-t small{font:600 12px/1.15 system-ui,sans-serif;color:#fff;text-align:center;overflow-wrap:anywhere}#nbColP .gr .cp-t small{font-size:14px}#nbColP .cp-r .cp-t.off small{color:#b9c6e6}
#nbColP .cp-r .cp-t.off img{filter:brightness(.42) saturate(.25)!important}#nbColP .cp-r .cp-t.off:after{content:none}#nbColP .cp-r .cp-t.off span:after{content:"?";position:absolute;inset:0;display:grid;place-items:center;font:400 34px PopTitre,Impact,sans-serif;color:#fff;text-shadow:0 2px 0 #06122b,0 0 10px #000}
#nbColP .cp-r .cp-t b{left:0;top:0;background:#e01a12;color:#fff;font-size:12px;padding:2px 7px}
#nbColP .cp-more{display:block;width:100%;min-height:50px;font:400 18px PopTitre,Impact,sans-serif!important}
@media(orientation:landscape){#nbColP #cpGrid.cp-grid{max-width:none!important;right:14px!important;padding-bottom:86px}#nbColP .cp-r{grid-template-columns:repeat(8,1fr)}#nbColP .gr .cp-r{grid-template-columns:repeat(5,1fr)}}`;document.head.appendChild(c)})();
