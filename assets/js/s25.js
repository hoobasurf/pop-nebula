/* Boutique premium : cartouches Or / Diamant, essai 3 min, achat en poussière */
(function(){
 var PR={23:{name:"Duo Obby",tier:"gold",price:800,tag:"COOP 3D"},21:{name:"Dawn Quest",tier:"gold",price:800,tag:"AVENTURE"},18:{name:"Duel",tier:"diamond",price:1500,tag:"COMBAT"}};
 window.NB_PREMIUM=PR;
 function pad(n){return String(n).padStart(3,"0")}
 function owned(id){var c=((window.NB&&NB.S&&NB.S.carts)||[]).find(function(x){return x.game_id===id});if(!c)return false;return PR[id].tier==="diamond"?!!c.plat:!!(c.is_gold||c.gold)}
 window.nbPremium=function(el){
  var old=document.getElementById("nbPrem");if(old)old.remove();
  var dust=(NB.S&&NB.S.player&&NB.S.player.star_dust)||0;
  var h='<div class="nb-panel" id="nbPrem"><h2>✨ Cartouches Premium</h2><span class="smalltxt">Rares, brillantes, à part : elles ne sortent pas des boîtes. Essaie-les 3 minutes gratuitement, puis débloque-les avec ta poussière ✦.</span><div class="prm-row">';
  [23,21,18].forEach(function(id){var p=PR[id],own=owned(id),dia=p.tier==="diamond";
   h+='<div class="prm '+(dia?"dia":"gold")+(own?" own":"")+'"><div class="prm-art"><i class="prm-sh"></i><img src="assets/carts/cart-'+pad(id)+'-or.svg" alt=""><em class="s1">✦</em><em class="s2">✦</em><em class="s3">✦</em></div><b class="prm-n">'+p.name+'</b><span class="prm-t">'+(dia?"💎 DIAMANT":"🏆 OR")+' · '+p.tag+'</span>'+
   (own?'<button class="btn gold prm-b" type="button" data-pplay="'+id+'">✓ POSSÉDÉE · JOUER</button>':'<button class="btn ghost prm-b" type="button" data-ptry="'+id+'">▶ ESSAYER 3 min</button><button class="btn gold prm-b" type="button" data-pbuy="'+id+'">DÉBLOQUER · '+p.price+' ✦'+(dust<p.price?" 🔒":"")+'</button>')+'</div>'});
  h+='</div></div>';
  el.insertAdjacentHTML("afterbegin",h);
  var r=document.getElementById("nbPrem");
  r.querySelectorAll("[data-ptry]").forEach(function(b){b.onclick=function(){window.nbDemo(+b.dataset.ptry)}});
  r.querySelectorAll("[data-pplay]").forEach(function(b){b.onclick=function(){go("console");setTimeout(function(){insertCartridge(+b.dataset.pplay)},300)}});
  r.querySelectorAll("[data-pbuy]").forEach(function(b){b.onclick=async function(){
   var id=+b.dataset.pbuy,p=PR[id];
   if(!NB.online)return toast("Crée ton compte (Mon QG › Mon compte) pour débloquer une cartouche premium.");
   if(dust<p.price)return toast("Il te faut "+p.price+" ✦ (tu en as "+dust+"). Gagne de la poussière avec le bonus du jour, les missions et la roue.");
   if(window.nbAsk&&!(await nbAsk("Débloquer "+p.name+" pour "+p.price+" ✦ ?")))return;
   try{var res=await NB.sb.rpc("nebula_buy_premium",{p_game:id});if(res.error)throw res.error;toast("🎉 "+p.name+" débloquée !");await NB.refresh()}catch(e){toast(e.message||"Erreur")}}});
 };
})();
