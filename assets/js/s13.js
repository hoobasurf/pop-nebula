
(function(){
var last="";
function pad(n){return ("00"+n).slice(-3)}
function render(){
 var A=document.getElementById("album");if(!A||!A.classList.contains("active")||document.body.classList.contains("nb-det"))return;
 var S=window.NB&&NB.S,carts=(S&&S.carts)||[],N=window.NB_GAMES?Object.keys(window.NB_GAMES).length:23,names=window.NEB20||[];
 var own={};carts.forEach(function(c){own[c.game_id]=own[c.game_id]&&own[c.game_id].gold?own[c.game_id]:c});
 var tr=window.nbTrial&&nbTrial(),key=(tr?tr.txt:"-")+JSON.stringify(Object.keys(own).map(function(k){return k+(own[k].gold?"g":"")}))+N;
 if(key===last)return;last=key;
 var g=document.getElementById("cpGrid"),h="";
 var ids=window.NB_GAMES?Object.keys(window.NB_GAMES).map(Number).sort(function(a,b){return (b===25)-(a===25)||a-b}):[];for(var q=0;q<ids.length;q++){var i=ids[q];var c=own[i];h+='<button type="button" class="cp-t'+(c||(i===25&&tr)?"":" off")+'" data-id="'+i+'" aria-label="'+((names[i-1]&&names[i-1][0])||("Cartouche "+i))+'"><img src="assets/carts/cart-'+pad(i)+(c&&c.gold?"-or":"")+'.svg" alt=""><b'+(i===25&&tr?' style="width:auto;padding:0 7px;border-radius:9px;background:#e01a12;color:#fff;white-space:nowrap"':'')+'>'+(i===25&&tr?tr.txt:i)+'</b></button>'}
 h+='<button type="button" class="cp-t cp-more" id="cpMore">DÉTAILS<br>& FORGE</button>';
 g.innerHTML=h;g.style.gridTemplateRows="repeat("+Math.max(6,Math.ceil(g.children.length/4))+",1fr)";
 document.getElementById("cpCount").textContent=Object.keys(own).length+"/"+N;
 g.querySelectorAll("[data-id]").forEach(function(b){b.onclick=function(){var id=+b.dataset.id;if(window.nbOpenItem)nbOpenItem("cart",id,own[id]?{view:1}:undefined)}});
 document.getElementById("cpMore").onclick=function(){document.body.classList.add("nb-det");window.scrollTo(0,0)};
}
setInterval(render,400);
document.getElementById("nbDetBack").onclick=function(){document.body.classList.remove("nb-det");last=""};
})();
