
(function(){var el=document.getElementById("nbFeat"),last=0;
function E(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function AV(u,n){return u?'<span class="st-avc" style="background-image:url(\''+E(u)+'\')"></span>':'<span class="st-avc">'+E((n||"?").slice(0,1).toUpperCase())+'</span>'}
async function load(){if(typeof NB==="undefined"||!NB.online||!NB.sb||!el||Date.now()-last<60000)return;last=Date.now();
 var l=[];try{var r=await NB.sb.rpc("nebula_streamer_list");if(r.error)return;l=r.data||[]}catch(e){return}
 if(!l.length){el.innerHTML="";return}
 el.innerHTML='<div class="ft"><h3>🌟 AMBASSADEURS À LA UNE</h3><div class="st-row">'+l.map(function(x){return '<button class="st-av '+(x.live?"live":"")+'" type="button" data-st="'+E(x.uid)+'">'+AV(x.avatar,x.name)+'<b>'+E(x.name)+'</b>'+(x.live?"<i>EN LIVE</i>":"<small>"+E(x.carts)+" 🎮</small>")+'</button>'}).join("")+'</div></div>';
 el.querySelectorAll("[data-st]").forEach(function(b){b.onclick=function(){NB.tab="serv";NB.srv=null;NB.sub={t:"st",uid:b.dataset.st};go("trades")}})}
setInterval(load,1500);
})();
