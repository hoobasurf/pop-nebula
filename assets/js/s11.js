
(function(){
function hid(){try{return localStorage.getItem("nbHowHide")==="1"}catch(e){return false}}
function draw(){var e=document.getElementById("nbHow");if(!e)return;if(hid()){e.innerHTML="";return}
 e.innerHTML='<div class="how"><h2>Ouvre ta première boîte !</h2><p class="hl">Collectionne des cartouches de jeux rétro et défie tes amis en ligne. Chaque boîte te donne une cartouche : un vrai mini-jeu, gratuit.</p>'
 +'<button type="button" id="nbHowGo">OUVRIR MA PREMIÈRE BOÎTE</button>'
 +'<details><summary>C’est quoi ? Comment ça marche ?</summary><h3>POURQUOI Y JOUER ?</h3><ul><li>Des mini-jeux rapides, sans rien installer.</li><li>Plus de 20 jeux à collectionner, avec une version OR très rare.</li><li>Plusieurs jeux se jouent à deux, en ligne, avec un ami.</li></ul>'
 +'<h3>COMMENT FAIRE ?</h3><ol><li>Ouvre une boîte : tu reçois une cartouche (3 boîtes toutes les 20 minutes).</li><li>Mets-la dans ta console. Sur téléphone, tourne l’écran à l’horizontale.</li><li>Joue ! À 500 points ou plus, tu trouves un objet de collection.</li></ol></details>'
 +'<button type="button" class="g" id="nbHowOk">J’ai compris, masquer</button></div>';
 document.getElementById("nbHowGo").onclick=function(){if(window.go)go("home")};
 document.getElementById("nbHowOk").onclick=function(){try{localStorage.setItem("nbHowHide","1")}catch(x){}e.innerHTML=""}}
draw();
})();
