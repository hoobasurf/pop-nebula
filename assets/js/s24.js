(function(){
var css='#nbGate{position:fixed;inset:0;z-index:99990;background:radial-gradient(circle at 50% 20%,#2b1362,#0a0420 70%);color:#e9e2ff;overflow:auto;padding:calc(env(safe-area-inset-top) + 28px) 22px calc(env(safe-area-inset-bottom) + 24px);font:15px/1.5 system-ui,sans-serif}#nbGate .gt{max-width:420px;margin:0 auto;text-align:center}#nbGate h1{font-size:28px;margin:10px 0 4px;color:#ffd978}#nbGate p{color:#cfc4f5;margin:6px 0 16px}#nbGate input{display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:14px;border-radius:14px;border:2px solid #4b2fa0;background:#120a30;color:#fff;font-size:16px}#nbGate button{width:100%;padding:14px;border:0;border-radius:14px;font-weight:900;font-size:16px;margin-top:10px;background:linear-gradient(#ffe08a,#f0b429);color:#2b1362}#nbGate button.g2{background:transparent;color:#ffd978;border:2px solid #ffd978}#nbGate .gm{min-height:22px;color:#ffb3b3;font-size:13px}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var mode="",el=null,wanted=/[?&]compte=1/.test(location.search);window.nbOpenGate=function(){wanted=true};
function $(i){return document.getElementById(i)}
function em(p){p=String(p).trim();if(p.indexOf("@")>0)return p;var k=p.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");return (k||"x")+"@pop-nebula.app"}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function open(m){
 if(!el){el=document.createElement("div");el.id="nbGate";document.body.appendChild(el);document.body.classList.add("nb-lock")}
 if(mode===m)return;mode=m;
 var h='<div class="gt"><img src="assets/console-open.svg" alt="" style="width:min(78vw,300px);display:block;margin:0 auto 6px;filter:drop-shadow(0 0 18px rgba(255,217,120,.35))"><h1>PoP Nebula</h1>';
 if(m==="off")h+='<p>Un compte est obligatoire pour jouer. Impossible de joindre le serveur : vérifie ta connexion internet.</p><button type="button" id="gtR">Réessayer</button>';
 else if(m==="pseudo")h+='<p>Dernière étape : choisis ton pseudo (pas de vrai nom, 3 à 20 caractères).</p><input id="gtPs" maxlength="60" placeholder="Pseudo"><div class="gm" id="gtM"></div><button type="button" id="gtPo">Valider</button><button type="button" class="g2" id="gtOut">Changer de compte</button>';
 else h+='<div class="pitch"><b>PoP Nebula</b> est une console rétro gratuite : tu gagnes des cartouches, tu joues à des mini-jeux et tu complètes ta collection. Le compte sert à garder tes cartouches. Pas besoin d’e-mail.</div><p>Choisis un pseudo et un mot de passe : ta progression et tes cartouches sont enregistrées. Note bien ton mot de passe !</p><input id="gtPs" maxlength="60" autocomplete="username" autocapitalize="none" placeholder="Pseudo"><input id="gtPw" type="password" autocomplete="current-password" placeholder="Mot de passe (8 caractères min.)"><input id="gtRf" autocapitalize="characters" placeholder="Code Ambassadeur (facultatif)" value="'+esc(function(){try{return localStorage.getItem("nbRef")||""}catch(e){return ""}}())+'"><label id="gtLg" style="display:flex;gap:12px;align-items:center;text-align:left;margin:12px 0 4px;font-size:14px;line-height:1.4;color:#fff"><input type="checkbox" id="gtCg" style="display:block!important;width:26px!important;height:26px!important;min-height:0!important;flex:none;margin:0!important;padding:0!important;accent-color:#f0b429;-webkit-appearance:auto!important;appearance:auto!important;box-shadow:none!important"><span>Pour créer un compte : j’accepte les <a href="#" id="gtCgu" style="color:#ffd978;font-weight:800">règles et la confidentialité</a>, et j’ai 15 ans ou plus, ou l’accord d’un parent.</span></label><div class="gm" id="gtM"></div><button type="button" id="gtIn">Se connecter</button><button type="button" class="g2" id="gtUp">Créer un compte</button><button type="button" class="g2" id="gtLater" style="border-color:transparent;opacity:.8">Plus tard</button>';
 if(window.nbAmbCand&&m!=="off"&&m!=="pseudo")h=h.replace("<h1>PoP Nebula</h1>",'<h1>PoP Nebula</h1><p style="color:#ffd978;font-weight:700">🚀 Crée ton compte pour envoyer ta candidature d’ambassadeur. Les ambassadeurs sont sélectionnés.</p>');
 el.innerHTML=h+'</div>';
 if(/[?&]compte=1/.test(location.search)&&$("gtUp")&&$("gtIn")){$("gtIn").before($("gtUp"));$("gtUp").className="";$("gtIn").className="g2"} /* vient d’Ultimate Race : créer d’abord */
 if(m!=="off"&&m!=="pseudo"&&window.nbTrack)nbTrack("account_view");
 var M=function(t){var x=$("gtM");if(x)x.textContent=t};
 if($("gtR"))$("gtR").onclick=function(){location.reload()};
 if($("gtCgu"))$("gtCgu").onclick=function(e){e.preventDefault();nbLegal(true)};
 if($("gtLater"))$("gtLater").onclick=function(){wanted=false;close()};
 if($("gtOut"))$("gtOut").onclick=function(){NB.sb.auth.signOut()};
 if($("gtPo"))$("gtPo").onclick=async function(){var p=$("gtPs").value.trim();if(p.length<3)return M("Trop court.");
  var bad=["admin","modo","fuck","nazi","hitler"];if(bad.some(function(w){return p.toLowerCase().indexOf(w)>=0}))return M("Pseudo refusé.");
  var r=await NB.sb.from("profiles").insert({id:NB.user.id,username:p});if(r.error)return M(/duplicate|unique/i.test(r.error.message)?"Pseudo déjà pris.":r.error.message);
  localStorage.setItem("nbPendingPseudo",p);await NB.sb.auth.refreshSession().catch(function(){});location.reload()};
 if($("gtIn"))$("gtIn").onclick=async function(){var r=await NB.sb.auth.signInWithPassword({email:em($("gtPs").value),password:$("gtPw").value});M(r.error?"Connexion refusée : "+r.error.message:"")};
 if($("gtUp"))$("gtUp").onclick=async function(){if(window.nbTrack)nbTrack("signup_try");var p=$("gtPs").value.trim();if(p.length<3)return M("Choisis un pseudo (3 caractères min.).");if(p.length>20||p.indexOf("@")>=0)return M("Pseudo : 20 caractères max, sans @.");var pw=$("gtPw").value;if(pw.length<8)return M("Mot de passe : 8 caractères minimum.");if(!$("gtCg").checked){$("gtLg").style.outline="3px solid #ff5a7a";$("gtLg").style.borderRadius="10px";return M("Coche la case pour accepter les règles.")}try{var la=+localStorage.getItem("nbSignupAt")||0;if(Date.now()-la<90000)return M("Patiente "+Math.ceil((90000-(Date.now()-la))/1000)+" s avant de créer un autre compte.")}catch(e){}
  try{var rf=$("gtRf").value.trim();if(rf)localStorage.setItem("nbRef",rf.slice(0,40))}catch(e){}localStorage.setItem("nbPendingPseudo",p);var r=await NB.sb.auth.signUp({email:em(p),password:$("gtPw").value,options:{data:{username:p,cgu_at:new Date().toISOString()}}});if(!r.error&&window.nbLegalOk)nbLegalOk();if(!r.error)try{localStorage.setItem("nbSignupAt",String(Date.now()))}catch(e){}
  if(r.error)return M(/already|registered/i.test(r.error.message)?"Ce pseudo est déjà pris.":r.error.message);if(!r.data.session){$("gtM").style.color="#bfffd0";M("Compte créé. Confirme ton e-mail puis connecte-toi.")}}
}
function close(){if(el){el.remove();el=null;mode="";document.body.classList.remove("nb-lock")}}
setInterval(function(){
 if(typeof NB==="undefined"||!NB.sbDone)return;
 {var gb=document.getElementById("nbGuestBar");if(gb){if(NB.online){if(gb.innerHTML)gb.innerHTML=""}else if(!gb.innerHTML){gb.innerHTML='<div class="panel" style="display:flex;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px;margin:8px 0"><span class="smalltxt" style="margin:0">Tu joues sans compte : ta progression reste sur cet appareil.</span><button class="btn small" type="button" id="nbGuestUp">Créer un compte</button></div>';document.getElementById("nbGuestUp").onclick=function(){wanted=true}}}}
if(NB.online){wanted=false;close();return}
 if(NB.sb&&NB.user&&!NB.pseudo){open("pseudo");return}
 if(wanted&&NB.sb)open("login");else close()
},400);
window.nbWantLogin=function(){wanted=true};
/* message personnel pour Neela (une seule fois) */
setInterval(function(){
 try{if(typeof NB==="undefined"||!NB.online||!NB.user||NB.user.id!=="aa77171c-5b01-455e-b19d-04346b553292")return;
 if(localStorage.getItem("nbMsgNeela1")||document.getElementById("nbMsgN"))return;
 var o=document.createElement("div");o.id="nbMsgN";o.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(40,10,80,.72);display:flex;align-items:center;justify-content:center;padding:22px";
 o.innerHTML='<div style="background:linear-gradient(160deg,#fff7fd,#efe4ff);border:3px solid #fff;border-radius:22px;padding:26px 22px;max-width:340px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.4);font-family:inherit"><div style="font-size:44px">🦄🌈</div><h2 style="margin:8px 0 10px;color:#6b2fb3;font-size:22px">Pour Neela</h2><p style="color:#4a2a7a;font-size:17px;line-height:1.45;margin:0 0 18px;font-weight:700">Voilà, mon cœur, ton jeu est dans ton application. Tu peux jouer avec.<br>Je t’aime fort. 💜</p><button type="button" id="nbMsgNok" style="background:linear-gradient(#ffd34d,#ff9f1a);border:3px solid #fff;border-radius:16px;padding:11px 28px;font-size:18px;font-weight:900;color:#5a2a00;cursor:pointer">Merci ❤</button></div>';
 document.body.appendChild(o);document.getElementById("nbMsgNok").onclick=function(){try{localStorage.setItem("nbMsgNeela1","1")}catch(e){}o.remove()}}catch(e){}
},1500);
})()