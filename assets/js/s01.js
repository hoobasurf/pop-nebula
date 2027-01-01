

// --- Atelier de dessin manuel Canvas 2D : traits au feutre + crayons colorés ---
function handDraw(canvas){
 const ctx=canvas.getContext("2d"); if(!ctx)return;
 const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);
 const ink="#17121d",violet="#6d22a4",violet2="#b35be0",gold="#e2b83f",paper="#fff9ee";
 let seed=(canvas.dataset.art||"nebula").split("").reduce((a,c)=>a+c.charCodeAt(0),17);
 const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
 function stroke(points,color=ink,width=5,repeat=2){
   for(let k=0;k<repeat;k++){ctx.beginPath();points.forEach((p,i)=>{let x=p[0]+(rnd()-.5)*3,y=p[1]+(rnd()-.5)*3;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.strokeStyle=color;ctx.lineWidth=width*(.72+rnd()*.42);ctx.lineCap="round";ctx.lineJoin="round";ctx.globalAlpha=.72+rnd()*.25;ctx.stroke()}
   ctx.globalAlpha=1;
 }
 function fill(points,color){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=color;ctx.globalAlpha=.76;ctx.fill();ctx.globalAlpha=1}
 function hatch(x,y,ww,hh,color,spacing=8,n=1){
   ctx.save();ctx.beginPath();ctx.rect(x,y,ww,hh);ctx.clip();
   for(let k=0;k<n;k++){ctx.strokeStyle=color;ctx.globalAlpha=.55;ctx.lineWidth=2;
    for(let i=-hh;i<ww+hh;i+=spacing){ctx.beginPath();ctx.moveTo(x+i,y+hh);ctx.lineTo(x+i+hh*.55,y);ctx.stroke()}}
   ctx.restore();ctx.globalAlpha=1;
 }
 function roughRect(x,y,ww,hh,r=12,color=ink,lw=5){
   const pts=[[x+r,y],[x+ww-r,y+1],[x+ww,y+r],[x+ww-1,y+hh-r],[x+ww-r,y+hh],[x+r,y+hh-1],[x,y+hh-r],[x+1,y+r],[x+r,y]];
   stroke(pts,color,lw,3);
 }
 function circle(x,y,r,color=ink,lw=5){
   for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(x+(rnd()-.5)*2,y+(rnd()-.5)*2,r*(1+(rnd()-.5)*.035),r*(1+(rnd()-.5)*.035),0,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=lw*(.8+rnd()*.3);ctx.globalAlpha=.8;ctx.stroke()}ctx.globalAlpha=1;
 }
 function text(t,x,y,size,color=ink,align="center"){
   ctx.font=`bold ${size}px Trebuchet MS, sans-serif`;ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(t,x,y);
 }
 const art=canvas.dataset.art;
 if(art==="gamecart"){
   const sym=canvas.dataset.symbol||"star",title=canvas.dataset.name||"PoP";
   // Physical vintage cartridge, individually inked and coloured for each game.
   const id=Number(canvas.dataset.gameid)||1;
   const palette=["#54206f","#3c1a58","#68248b","#43204e","#5c2677"];
   const shell=palette[id%palette.length];
   fill([[66,18],[174,18],[190,35],[187,158],[174,174],[66,174],[52,158],[50,35]],shell);
   hatch(57,28,124,135,violet2,8,2);
   stroke([[66,18],[174,18],[190,35],[187,158],[174,174],[66,174],[52,158],[50,35],[66,18]],ink,7,3);
   stroke([[72,25],[169,25],[181,39],[179,151],[169,164],[71,164],[60,151],[61,39],[72,25]],gold,3,2);
   // Label panel, hand-coloured with a distinct game emblem.
   fill([[72,39],[168,39],[168,119],[72,119]],"#21132f");
   roughRect(70,37,100,84,5,gold,3);
   hatch(76,43,88,68,violet,7,1);
   const cx=120,cy=80;
   if(sym==="runner"){stroke([[83,104],[112,67],[126,85],[153,54]],gold,5,3);stroke([[112,67],[108,51],[130,55],[126,85]],violet2,4,2)}
   else if(sym==="shield"||sym==="mecha"){fill([[cx,49],[151,60],[145,91],[cx,108],[89,91],[84,60]],violet);stroke([[cx,49],[151,60],[145,91],[cx,108],[89,91],[84,60],[cx,49]],gold,4,3);stroke([[103,79],[116,91],[139,68]],paper,4,2)}
   else if(sym==="cube"){stroke([[cx,50],[151,67],[cx,87],[89,67],[cx,50],[cx,87],[151,67],[151,99],[cx,117],[89,99],[89,67]],gold,4,2);stroke([[cx,87],[cx,117]],violet2,4,2)}
   else if(sym==="temple"){stroke([[85,100],[cx,52],[155,100],[85,100]],gold,4,3);[101,120,139].forEach(x=>stroke([[x,83],[x,105]],paper,3,2))}
   else if(sym==="sun"||sym==="star"||sym==="eclipse"){circle(cx,82,18,gold,4);for(let a=0;a<8;a++){let an=a*Math.PI/4;stroke([[cx+Math.cos(an)*24,cy+Math.sin(an)*24],[cx+Math.cos(an)*32,cy+Math.sin(an)*32]],violet2,3,2)}}
   else{circle(cx,82,22,gold,4);stroke([[cx,58],[cx+8,82],[cx,106],[cx-8,82],[cx,58]],violet2,4,2)}
   // Name plate and connector pins.
   fill([[67,124],[173,124],[170,151],[70,151]],"#fff2d1");
   roughRect(66,123,108,29,3,ink,3);
   let label=title.length>17?title.slice(0,16)+"…":title;
   text(label,120,142,Math.min(12,Math.max(8,150/Math.max(8,label.length))),ink);
   for(let x=78;x<=162;x+=12)stroke([[x,174],[x-1,185]],gold,4,2);
   stroke([[81,10],[159,10]],violet2,3,2);
 }else if(art==="console"){
   // Portrait console: angular hand-inked shell, screen, joystick, d-pad and action keys.
   fill([[75,25],[445,25],[490,75],[500,535],[450,590],[70,590],[20,535],[30,75]],"#261034");
   hatch(35,65,450,500,violet,10,2);hatch(35,65,450,500,gold,23,1);
   stroke([[75,25],[445,25],[490,75],[500,535],[450,590],[70,590],[20,535],[30,75],[75,25]],ink,11,3);
   stroke([[83,38],[438,38],[476,82],[482,526],[444,570],[76,570],[38,526],[44,82],[83,38]],gold,4,2);
   // top cartridge slot
   fill([[205,0],[315,0],[325,48],[195,48]],"#35144a");roughRect(198,2,124,50,5,ink,6);hatch(205,5,110,40,gold,9,1);
   // screen bezel and screen
   fill([[120,100],[400,100],[420,130],[420,440],[400,465],[120,465],[100,440],[100,130]],"#170d21");
   roughRect(94,90,332,390,18,ink,9);roughRect(105,102,310,365,13,violet2,5);
   fill([[119,116],[401,116],[401,452],[119,452]],"#160d22");
   ctx.save();ctx.strokeStyle="#392344";ctx.lineWidth=1;for(let x=135;x<400;x+=28){ctx.beginPath();ctx.moveTo(x,125);ctx.lineTo(x,443);ctx.stroke()}for(let y=140;y<445;y+=28){ctx.beginPath();ctx.moveTo(125,y);ctx.lineTo(395,y);ctx.stroke()}ctx.restore();
   // left d-pad and analog
   circle(67,205,36,violet2,7);circle(67,205,28,ink,4);hatch(42,180,50,50,violet2,7,2);
   fill([[57,265],[77,265],[77,290],[103,290],[103,310],[77,310],[77,337],[57,337],[57,310],[30,310],[30,290],[57,290]],"#311345");
   stroke([[57,265],[77,265],[77,290],[103,290],[103,310],[77,310],[77,337],[57,337],[57,310],[30,310],[30,290],[57,290],[57,265]],ink,7,3);
   // right action keys and stick
   [[350,190,"△"],[385,230,"○"],[350,270,"×"],[315,230,"□"]].forEach(([x,y,t])=>{circle(x,y,19,violet2,6);circle(x,y,14,ink,3);text(t,x,y+7,20,paper)});
   circle(350,365,48,gold,6);circle(350,365,36,ink,6);hatch(319,334,62,62,violet,8,2);
   // screws, hand marks and labels
   [[58,82],[462,82],[58,520],[462,520]].forEach(([x,y])=>{circle(x,y,9,gold,4);stroke([[x-4,y-4],[x+4,y+4]],ink,3,2);stroke([[x+4,y-4],[x-4,y+4]],ink,3,2)});
   text("POP NEBULA",260,555,20,gold);text("EXPLORATION SYSTEM",260,578,10,paper);
 }else if(art==="boxsleeve"){
   // Vintage 1980s/90s cardboard game sleeve, top hanger flap and cartridge peeking out.
   fill([[45,55],[260,55],[285,85],[278,335],[250,365],[42,365],[18,335],[18,88]],"#3a1455");
   hatch(28,78,245,270,violet2,10,2);hatch(28,78,245,270,gold,25,1);
   stroke([[45,55],[260,55],[285,85],[278,335],[250,365],[42,365],[18,335],[18,88],[45,55]],ink,8,3);
   fill([[58,4],[248,4],[262,65],[45,65]],"#48175f");
   roughRect(55,7,190,57,8,ink,6);hatch(65,13,170,42,violet,10,1);
   // hang slot
   ctx.beginPath();ctx.roundRect(112,25,78,17,9);ctx.fillStyle=paper;ctx.fill();stroke([[112,34],[190,34]],ink,3,2);
   fill([[30,100],[270,100],[270,250],[30,250]],"#27103d");hatch(35,105,230,138,violet2,9,2);
   text("PoP",150,178,57,gold);text("NEBULA",150,208,20,paper);
   stroke([[34,236],[267,236]],gold,7,2);
   // Cartridge visibly tucked into the lower open sleeve
   fill([[83,255],[217,255],[229,333],[70,333]],"#51445f");roughRect(72,250,156,92,9,ink,6);
   fill([[92,265],[208,265],[208,314],[92,314]],"#29133e");roughRect(90,263,120,54,4,violet2,3);
   text("PoP",150,300,24,gold);
   for(let x=94;x<208;x+=13)stroke([[x,334],[x,352]],gold,4,2);
   stroke([[26,88],[8,110],[20,132]],gold,3,2);stroke([[278,95],[300,115],[286,138]],gold,3,2);
 }else if(art==="cartridge"){
   fill([[45,10],[255,10],[275,35],[270,320],[250,345],[50,345],[30,320],[25,35]],"#30123f");
   hatch(35,25,230,305,violet2,9,2);roughRect(25,10,250,335,14,ink,8);
   roughRect(48,42,204,238,8,gold,5);fill([[58,53],[242,53],[242,267],[58,267]],"#1a1025");
   hatch(60,55,180,210,violet,11,2);
   // central nebula sigil
   stroke([[150,90],[170,145],[150,202],[130,145],[150,90]],gold,5,3);
   circle(150,145,8,violet2,2);
   stroke([[90,145],[120,120],[150,112],[180,120],[210,145],[180,170],[150,178],[120,170],[90,145]],gold,3,2);
   text("NEBULA",150,305,25,gold);text("CARTRIDGE SERIES",150,328,10,paper);
   for(let x=70;x<235;x+=18){stroke([[x,345],[x,358]],gold,4,2)}
 }else if(art==="emblem"||art==="spark"){
   stroke([[w/2,h*.08],[w*.62,h*.42],[w*.94,h/2],[w*.62,h*.58],[w/2,h*.92],[w*.38,h*.58],[w*.06,h/2],[w*.38,h*.42],[w/2,h*.08]],ink,5,3);
   stroke([[w/2,h*.08],[w*.62,h*.42],[w*.94,h/2],[w*.62,h*.58],[w/2,h*.92]],gold,3,2);
   fill([[w/2,h*.32],[w*.58,h/2],[w/2,h*.68],[w*.42,h/2]],violet);
   circle(w/2,h/2,w*.09,violet2,2);
 }else if(art==="album"){
   roughRect(15,9,w-30,h-18,5,ink,5);stroke([[25,25],[w-25,25],[w-25,40],[25,40],[25,25]],violet,3,2);
   [53,68,83].forEach(y=>stroke([[27,y],[w-25,y]],gold,3,2));
 }else if(art==="trade"){
   stroke([[10,25],[w-14,25],[w-25,13]],violet,5,3);stroke([[w-10,48],[14,48],[25,60]],gold,5,3);
 }else if(art==="shop"){
   stroke([[12,25],[w-12,25],[w-16,62],[16,62],[12,25]],ink,5,3);stroke([[25,25],[25,16],[w-25,16],[w-25,25]],violet,4,3);
 }else if(art==="gamepad"){
   stroke([[12,24],[w-12,24],[w-6,43],[w-16,58],[w*.58,48],[w*.42,48],[16,58],[6,43],[12,24]],ink,5,3);
   stroke([[23,30],[23,47]],violet,4,2);stroke([[15,38],[31,38]],violet,4,2);circle(w-25,34,4,gold,2);circle(w-15,44,4,violet2,2);
 }else if(art==="profile"){
   circle(w/2,23,10,ink,4);stroke([[12,65],[15,52],[25,45],[w-25,45],[w-15,52],[w-12,65]],violet,5,3);
 }else{
   // Hand-inked collectible illustrations, selected by game symbol.
   const cx=w/2,cy=h/2;
   if(art==="runner"){stroke([[30,h-20],[cx-8,cy-5],[cx+18,cy+5],[w-25,h-30]],gold,7,3);stroke([[cx-8,cy-5],[cx-24,cy-35],[cx+2,cy-28],[cx+18,cy+5]],violet,6,3);circle(cx-18,cy-42,9,ink,4)}
   else if(art==="shield"){fill([[cx,20],[w-35,45],[w-42,cy+35],[cx,h-15],[35,cy+35],[28,45]],"#321743");hatch(35,35,w-70,h-60,violet,8,2);stroke([[cx,20],[w-35,45],[w-42,cy+35],[cx,h-15],[35,cy+35],[28,45],[cx,20]],ink,6,3);stroke([[cx-28,cy],[cx-5,cy+25],[cx+35,cy-28]],gold,6,3)}
   else if(art==="cube"){stroke([[cx,20],[w-35,55],[w-35,h-50],[cx,h-15],[35,h-50],[35,55],[cx,20],[cx,cy],[w-35,55]],ink,6,3);stroke([[35,55],[cx,cy],[w-35,55],[cx,h-15]],violet,5,2)}
   else if(art==="sun"||art==="star"||art==="eclipse"){circle(cx,cy,34,gold,5);for(let a=0;a<8;a++){let an=a*Math.PI/4;stroke([[cx+Math.cos(an)*43,cy+Math.sin(an)*43],[cx+Math.cos(an)*65,cy+Math.sin(an)*65]],violet,4,2)}}
   else if(art==="temple"){stroke([[25,cy-25],[cx,25],[w-25,cy-25],[25,cy-25]],gold,5,3);[45,90,135,180].forEach(x=>stroke([[x,cy-18],[x,cy+55]],ink,5,2));stroke([[20,cy+60],[w-20,cy+60]],violet,6,3)}
   else{roughRect(35,25,w-70,h-50,10,ink,6);circle(cx,cy,35,violet,5);stroke([[cx,cy-28],[cx+10,cy],[cx,cy+28],[cx-10,cy],[cx,cy-28]],gold,4,3)}
 }
}
function drawAllHandArt(root=document){
 root.querySelectorAll("canvas.handdraw").forEach(handDraw);
}

const rarity=[
 {name:"COURANT",color:"#a99ab9",value:1},{name:"UNIQUE",color:"#65bd8b",value:2},{name:"RARE",color:"#70a9e8",value:5},{name:"ÉPIQUE",color:"#bb83ed",value:12},
 {name:"LÉGENDAIRE",color:"#d5b66e",value:30},{name:"MYTHIQUE",color:"#ee596c",value:80},{name:"OR",color:"#e5bc45",value:250},{name:"PLATINE DIAMANT",color:"#e5e9f4",value:500}
];
const seedGames=[
 {id:1,name:"Nebula Runner",family:"Course",genre:"Course · Arcade",rarity:4,desc:"Traverse les champs d’étoiles.",symbol:"runner"},
 {id:2,name:"Void Keeper",family:"Défis",genre:"Défense · Défis",rarity:3,desc:"Protège le noyau galactique.",symbol:"shield"},
 {id:3,name:"Pixel Forge",family:"Puzzle",genre:"Puzzle · Réflexion",rarity:2,desc:"Assemble les fragments d’énergie.",symbol:"cube"},
 {id:4,name:"Solar Drift",family:"Course",genre:"Course · Futuriste",rarity:5,desc:"Fonce vers l’horizon solaire.",symbol:"sun"},
 {id:5,name:"Cryptic Temple",family:"Plateforme & exploration",genre:"Exploration · Aventure",rarity:1,desc:"Explore un temple oublié.",symbol:"temple"},
 {id:6,name:"Mecha Clash",family:"Combat",genre:"Combat · Arcade",rarity:6,desc:"Entre dans l’arène mécanique.",symbol:"mecha"},
 {id:7,name:"Star Garden",family:"Stratégie",genre:"Stratégie · Création",rarity:0,desc:"Fais pousser ton jardin stellaire.",symbol:"star"},
 {id:8,name:"Eclipse 64",family:"Arcade",genre:"Rétro · Plateforme",rarity:7,desc:"Une édition collector ultime.",symbol:"eclipse"},
 {id:9,name:"Les Ruines de Nebula",family:"Labyrinthes",genre:"Exploration · Labyrinthe",rarity:4,desc:"Explore les ruines anciennes, active les mécanismes et retrouve le cœur de Nebula.",symbol:"temple",isReference:true},
 ];
const gameFamilies=[
 {name:"Arcade",genres:["Arcade","Survie","Score attack"],verbs:["Étoiles","Comètes","Nébuleuses","Portails","Cristaux","Astéroïdes","Orbes","Éclats","Balises","Fragments"],places:["Cosmiques","Perdus","Interdits","Jumeaux","Anciens","Instables","Secrets","Lumineux","Oubliés","Sauvages"],mechanics:["enchaîner les combos","éviter les obstacles mobiles","collecter les orbes","tenir le plus longtemps possible","activer les portails dans l’ordre"],objectives:["battre le record","survivre 3 manches","collecter 50 éclats","enchaîner 10 combos","atteindre la sortie"],obstacles:["météores","barrières laser","trous gravitationnels","drones","zones instables"],symbol:"star"},
 {name:"Course",genres:["Course","Contre-la-montre","Rallye spatial"],verbs:["Circuit","Grand Prix","Rallye","Turbo","Drift","Sprint","Piste","Vortex","Trajectoire","Comète"],places:["Lunaire","Solaire","Galactique","Violet","Stellaire","Cosmique","Nébulaire","Plasma","Orbital","Quantique"],mechanics:["drifter dans les virages","gérer l'accélération","franchir les anneaux","éviter les météores","choisir les raccourcis"],objectives:["finir sur le podium","battre le chrono","ramasser les 3 médailles","terminer sans collision","débloquer le circuit secret"],obstacles:["virages serrés","champs d'astéroïdes","portiques mobiles","zones de ralentissement","rivaux"],symbol:"runner"},
 {name:"Puzzle",genres:["Puzzle","Logique","Réflexion"],verbs:["Matrice","Fragments","Prismes","Glyphes","Modules","Énigmes","Cristaux","Signaux","Constellations","Cubes"],places:["de Nebula","Oubliés","Chromatiques","Anciens","En cascade","Miroirs","Jumeaux","Cachés","Instables","Sacrés"],mechanics:["relier les symboles identiques","faire pivoter les modules","reconstituer le motif","activer les cases dans l’ordre","combiner les couleurs"],objectives:["résoudre en moins de 20 coups","finir 12 tableaux","obtenir 3 étoiles","trouver la combinaison secrète","ne faire aucun mouvement inutile"],obstacles:["cases verrouillées","tuiles mouvantes","compte à rebours","pièges de couleur","pièces gelées"],symbol:"cube"},
 {name:"Plateforme & exploration",genres:["Plateforme","Exploration","Aventure"],verbs:["Ruines","Sanctuaire","Passage","Temple","Citadelle","Cavernes","Jardin","Frontière","Observatoire","Monde"],places:["de Nebula","des Brumes","Oublié","Suspendu","Souterrain","Cristallin","Interdit","Perdu","Ancien","Écarlate"],mechanics:["sauter entre les plateformes","explorer les salles secrètes","activer les mécanismes","récupérer les fragments","ouvrir les passages cachés"],objectives:["atteindre le sanctuaire","trouver 5 reliques","sortir sans tomber","ouvrir la porte ancienne","découvrir la salle secrète"],obstacles:["plateformes mobiles","ponts effondrés","pièges anciens","créatures gardiennes","zones obscures"],symbol:"temple"},
 {name:"Réflexes",genres:["Réflexes","Rythme","Précision"],verbs:["Impulsion","Flash","Tempo","Réaction","Signal","Éclair","Pulsation","Synchro","Impact","Fréquence"],places:["Violet","Extrême","Cosmique","Nébulaire","Lumineux","Instable","Turbo","Prismatique","Stellaire","Ultime"],mechanics:["toucher au bon signal","enchaîner les séquences","suivre le rythme","éviter les faux signaux","réagir avant la fin du chrono"],objectives:["réussir 30 signaux","faire une série parfaite","ne rater aucune séquence","passer 5 vitesses","battre le temps cible"],obstacles:["faux départs","signaux inversés","accélérations soudaines","séquences doubles","écrans trompeurs"],symbol:"spark"},
 {name:"Stratégie",genres:["Stratégie","Gestion","Tactique"],verbs:["Colonie","Empire","Avant-poste","Flotte","Conseil","Frontière","Base","Alliance","Noyau","Expédition"],places:["de Nebula","des Sept Lunes","Oublié","Stellaire","Violet","Lointain","Perdu","Orbital","Cristallin","Ancien"],mechanics:["gérer les ressources","placer les unités","développer la base","défendre les secteurs","choisir les alliances"],objectives:["tenir 10 cycles","conquérir 4 secteurs","protéger le noyau","atteindre 100 ressources","gagner sans perdre de base"],obstacles:["ressources limitées","attaques rivales","pannes énergétiques","zones contestées","événements imprévus"],symbol:"shield"},
 {name:"Combat",genres:["Combat","Arène","Duel"],verbs:["Arène","Mecha","Gladiateurs","Sentinelles","Titans","Duel","Escouade","Rixe","Colosse","Légion"],places:["de Nebula","Plasma","Stellaire","des Ombres","Galactique","Violet","Quantique","Ancien","Suprême","Infernal"],mechanics:["enchaîner les attaques","parer au bon moment","esquiver les charges","combiner les pouvoirs","gérer l'énergie"],objectives:["vaincre 3 adversaires","gagner sans être touché","réussir un combo parfait","survivre à la vague finale","remporter le tournoi"],obstacles:["boucliers ennemis","attaques chargées","arènes mouvantes","vagues de drones","boss à phases"],symbol:"mecha"},
 {name:"Labyrinthes",genres:["Labyrinthe","Exploration","Orientation"],verbs:["Dédale","Couloirs","Miroirs","Galerie","Catacombes","Passages","Cryptes","Dédale","Tunnel","Enceinte"],places:["de Nebula","des Anciens","Inversé","Sans fin","Oublié","Vivant","Cristallin","Souterrain","Maudit","Secret"],mechanics:["trouver la sortie","mémoriser les embranchements","activer les balises","éviter les sentinelles","récupérer les clés"],objectives:["sortir avant le temps limite","trouver les 4 clés","découvrir le passage secret","ne pas revenir sur ses pas","ouvrir la salle centrale"],obstacles:["portes verrouillées","murs mobiles","fausses sorties","brume","gardiens"],symbol:"temple"},
 {name:"Adresse",genres:["Adresse","Habileté","Précision"],verbs:["Équilibre","Lancer","Cibles","Ricochet","Empilement","Trajectoire","Pichenette","Prisme","Jonglage","Atelier"],places:["de Nebula","Extrême","Solaire","Violet","Cosmique","Instable","Précis","Stellaire","Turbo","Ultime"],mechanics:["viser les cibles","doser la puissance","enchaîner les rebonds","équilibrer les pièces","maîtriser la trajectoire"],objectives:["toucher toutes les cibles","réussir 10 tirs parfaits","terminer sans chute","faire le meilleur score","réussir le parcours expert"],obstacles:["cibles mobiles","vent latéral","plateformes étroites","rebonds imprévus","temps limité"],symbol:"sun"},
 {name:"Défis",genres:["Défi","Survie","Épreuves"],verbs:["Épreuve","Mission","Épreuve des étoiles","Dernier Signal","Protocole","Défi","Tournoi","Expédition","Épreuve du Noyau","Marathon"],places:["de Nebula","Impossible","des Anciens","Violet","Ultime","Galactique","Secret","Légendaire","Instable","Suprême"],mechanics:["enchaîner plusieurs épreuves","gérer trois vies","choisir un bonus","respecter une contrainte","combiner plusieurs compétences"],objectives:["terminer les 5 manches","garder toutes ses vies","obtenir le rang S","finir sans bonus","débloquer le défi caché"],obstacles:["règles qui changent","temps réduit","vies limitées","obstacles combinés","boss final"],symbol:"eclipse"}
];
const games=[...seedGames];
const usedNames=new Set(games.map(g=>g.name.toLowerCase()));
function hashGame(n){let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function makeGameName(f,n){
 const a=f.verbs[n%f.verbs.length],b=f.places[Math.floor(n/f.verbs.length)%f.places.length];
 let name=a+" "+b;
 if(usedNames.has(name.toLowerCase()))name+=" "+String(n+1).padStart(2,"0");
 usedNames.add(name.toLowerCase());return name;
}
function buildCatalog(){
 const counts=Object.fromEntries(gameFamilies.map(f=>[f.name,0]));
 seedGames.forEach(g=>counts[g.family]=(counts[g.family]||0)+1);
 let id=10;
 gameFamilies.forEach((f,fi)=>{
  let made=counts[f.name]||0;
  while(made<100){
   const n=made+fi*100, h=hashGame(id);
   const pick=a=>a[Math.floor(hashGame(id*3+a.length)*a.length)];
   const level=1+(n%10), mechanic=pick(f.mechanics), objective=pick(f.objectives), obstacle=pick(f.obstacles);
   const rarityRoll=hashGame(id*7);
   const rarityIndex=rarityRoll<.36?0:rarityRoll<.56?1:rarityRoll<.75?2:rarityRoll<.88?3:rarityRoll<.95?4:rarityRoll<.985?5:rarityRoll<.997?6:7;
   games.push({id,name:makeGameName(f,n),family:f.name,genre:pick(f.genres)+" · "+f.name,rarity:rarityIndex,desc:mechanic+". Objectif : "+objective+".",symbol:f.symbol,
    engine:f.name,config:{level,mechanic,objective,obstacle,seed:id,world:f.places[n%f.places.length],recordTarget:100+level*25}});
   id++;made++;
  }
 });
}
buildCatalog();
const suppliedCartridgeMetadata = [{"name": "Les Ruines de Nebula", "rarity": 4}, {"name": "Océan Mystéria", "rarity": 2}, {"name": "Dragon Vallée", "rarity": 5}, {"name": "Forêt Éclatante", "rarity": 1}, {"name": "Galaxie Racer", "rarity": 7}, {"name": "Pirates de Nebula", "rarity": 4}, {"name": "Magic Quest", "rarity": 3}, {"name": "Turbo Circuit", "rarity": 2}, {"name": "Frost Peak", "rarity": 7}, {"name": "Volcan X", "rarity": 4}, {"name": "Pixel Forest", "rarity": 1}, {"name": "Robot Arena", "rarity": 3}, {"name": "Éclipse Stellaire", "rarity": 4}, {"name": "Trésor d’Atlantis", "rarity": 2}, {"name": "Manoir Hanté", "rarity": 3}, {"name": "Sables d’Azur", "rarity": 0}, {"name": "Temple du Jaguar", "rarity": 2}, {"name": "Cristaux de Givre", "rarity": 1}, {"name": "Aerovia Chrono", "rarity": 7}, {"name": "Portail Infini", "rarity": 5}, {"name": "Manoir Hanté", "rarity": 3}, {"name": "Frost Peak", "rarity": 7}, {"name": "Volcan X", "rarity": 4}, {"name": "Esprits de la Forêt", "rarity": 1}, {"name": "Turbo Circuit", "rarity": 2}, {"name": "Pirates de Nebula", "rarity": 4}, {"name": "Trésor d’Atlantis", "rarity": 2}, {"name": "Aerovia Chrono", "rarity": 7}, {"name": "Portail Infini", "rarity": 5}, {"name": "Temple du Jaguar", "rarity": 2}, {"name": "Galaxie Racer", "rarity": 7}, {"name": "Magic Quest", "rarity": 3}, {"name": "Pixel Forest", "rarity": 1}, {"name": "Éclipse Stellaire", "rarity": 4}, {"name": "Dragon Vallée", "rarity": 5}, {"name": "Robot Arena", "rarity": 3}, {"name": "Sables d’Azur", "rarity": 0}, {"name": "Cristaux de Givre", "rarity": 1}, {"name": "Les Ruines de Nebula", "rarity": 4}, {"name": "Trésor d’Azteria", "rarity": 1}, {"name": "Chevaliers de l’Ombre", "rarity": 3}, {"name": "Cyber Wolf", "rarity": 2}, {"name": "Rallye Extrême", "rarity": 5}, {"name": "Île Perdue", "rarity": 1}, {"name": "Station Orbitale", "rarity": 4}, {"name": "Abysses de Nebula", "rarity": 2}, {"name": "Dino World", "rarity": 7}, {"name": "Grimoire Ancien", "rarity": 3}, {"name": "Vallée Féérique", "rarity": 0}, {"name": "Nova Strike", "rarity": 5}, {"name": "Temples Oubliés", "rarity": 4}, {"name": "Gardiens Nature", "rarity": 1}, {"name": "Speed Nebula", "rarity": 2}, {"name": "Mines de Cristal", "rarity": 3}, {"name": "Citadelle de Glace", "rarity": 7}, {"name": "Planète Terra", "rarity": 0}, {"name": "Cieux Mécaniques", "rarity": 3}, {"name": "Chrono Voyage", "rarity": 7}, {"name": "L’Ère des Titans", "rarity": 5}, {"name": "Nexus Galactique", "rarity": 2}, {"name": "Samouraï de Nebula", "rarity": 3}, {"name": "Neon City", "rarity": 2}, {"name": "Le Kraken", "rarity": 4}, {"name": "Wild West", "rarity": 0}, {"name": "Dragon de Glace", "rarity": 5}, {"name": "Chroniques Steampunk", "rarity": 7}, {"name": "Manoir des Spectres", "rarity": 3}, {"name": "Atlantis Révélée", "rarity": 2}, {"name": "Bataille Spatiale", "rarity": 4}, {"name": "Temples Doubles", "rarity": 1}, {"name": "Street Racing", "rarity": 2}, {"name": "Monsters Collect", "rarity": 0}, {"name": "Portail des Mondes", "rarity": 5}, {"name": "Super Football", "rarity": 1}, {"name": "Pirates des Îles Oubliées", "rarity": 3}, {"name": "L’Arbre Éternel", "rarity": 4}, {"name": "Mecha Arena", "rarity": 7}, {"name": "Phénix de Lumière", "rarity": 5}, {"name": "Expédition Polaire", "rarity": 2}, {"name": "Caverne des Cristaux", "rarity": 1}];
for(let i=0;i<80;i++){const g=games.find(x=>x.id===i+1);if(g){g.name=suppliedCartridgeMetadata[i].name;g.rarity=suppliedCartridgeMetadata[i].rarity;g.desc="Cartouche illustrée PoP Nebula — visuel original de la collection.";g.isSuppliedArtwork=true;}}
const rarityColor=i=>rarity[i].color;
const TEST_UNLIMITED_BOXES=false; // Mode de test : 5 affichées, ouvertures illimitées.
let state=JSON.parse(localStorage.getItem("popNebulaState")||"null")||{coins:500,inventory:{},packs:5,lastPack:0,trades:[],name:""};
state.inventory=state.inventory||{};state.trades=state.trades||[];state.packs=Math.max(0,Number(state.packs??5));
/* Restauration unique du stock de démonstration après les anciens essais.
   Une fois ce marqueur posé, les ouvertures suivantes ne rechargent jamais le stock. */
if(!localStorage.getItem("popNebulaBoxTestUnlimitedV1")){
 state.packs=5;
 localStorage.setItem("popNebulaBoxTestUnlimitedV1","1");
}
if(TEST_UNLIMITED_BOXES) state.packs=5;
state.selectedBox=state.selectedBox||"vintage";state.pendingOpening=null;localStorage.setItem("popNebulaState",JSON.stringify(state));
const $=id=>document.getElementById(id);
function persist(){localStorage.setItem("popNebulaState",JSON.stringify(state));updateUI()}
function qty(id){return state.inventory[id]||(window.__demoId===id?1:0)||(window.__avId===id?1:0)||(id===25&&nbTrial()?1:0)}
/* Ultimate Race : offerte à l’essai 7 jours à tout le monde (7 jours de pause si raté, puis nouvelle chance) */
/* trouvée dans une boîte ? (sans compte : la boîte d’essai déjà ouverte avant compte aussi) */
function nbFound(){if(window.NB&&NB.online)return !!(window.__ult&&window.__ult.found);try{const d=JSON.parse(localStorage.getItem('cc_ultime'))||{};return !!(d.t0||d.won||localStorage.getItem('cc_found')||+localStorage.getItem('nbGuestBox')>0)}catch(e){return false}}
window.nbFound=nbFound;
function nbTrial(){if(state.inventory[25]||!nbFound())return null;const V=window.__ult;if(V&&window.NB&&NB.online){if(V.own||V.locked)return null;return{left:V.left,txt:V.left+" JOUR"+(V.left>1?"S":""),sum:V.loot}}let d={};try{d=JSON.parse(localStorage.getItem("cc_ultime"))||{}}catch(e){}if(d.won)return{won:1,txt:"À TOI"};if(!d.t0)return{left:7,txt:"7 JOURS"};const e=(Date.now()-d.t0)/864e5;if(e>=14)return{left:7,txt:"7 JOURS"};if(e>=7)return null;const l=Math.ceil(7-e);return{left:l,txt:l+" JOUR"+(l>1?"S":"")}}
window.nbTrial=nbTrial;
function total(){return Object.values(state.inventory).reduce((a,b)=>a+b,0)}
function ownedUnique(){return Object.keys(state.inventory).filter(k=>state.inventory[k]>0&&!nbDefi(+k)).length}
function cartUrl(id,gold){return "assets/carts/cart-"+String(id).padStart(3,"0")+(gold==="plat"?"-plat":gold?"-or":"")+".svg"+(gold?"?v=3":"")}
/* cartouche à gagner : on y joue 7 jours, elle est à soi quand le défi est réussi */
function nbDefi(id){try{return ((window.NB&&NB.S&&NB.S.defis)||[]).find(d=>d.id===id)||null}catch(e){return null}}
function nbDefiTxt(d){const n=d.but;return d.id===27?"Bats "+n+" gardiens":d.id===28?"Finis "+n+" ciels":d.id===29?"Bats "+n+" rois":"Trouve "+n+" "+NEB20[d.id-1][1].toLowerCase()}
const nbJ=d=>d.j+" JOUR"+(d.j>1?"S":"");window.nbDefi=nbDefi;window.nbDefiTxt=nbDefiTxt;window.nbJ=nbJ;
function svgArt(g){const n=Number(g.id);if(Number.isInteger(n)&&n>=1&&n<=80){const src=cartUrl(n,isGold(n));return `<img class="real-cartridge-art" src="${src}" loading="lazy" alt="Cartouche PoP Nebula ${g.name}">`}return `<canvas class="handdraw card-sketch" data-art="gamecart" data-symbol="${g.symbol||"star"}" data-name="${g.name.replace(/&/g,"&amp;").replace(/"/g,"&quot;")}" data-gameid="${g.id}" width="240" height="190" aria-label="Cartouche : ${g.name}"></canvas>`}
function cardHTML(g,owned=false){let r=rarity[g.rarity];const art=`assets/carts/cart-${String(g.id).padStart(3,"0")}.svg`;return `<article class="cart real-cart" style="--rar:${r.color}"><div class="cart-top"><span>NEBULA / ${String(g.id).padStart(3,"0")}</span><span>${owned?"× "+qty(g.id):"CARTRIDGE"}</span></div><div class="cart-art real-cart-art"><img src="${art}" alt="${g.name}" loading="lazy" onerror="this.src='assets/carts/cart-${String(g.id).padStart(3,"0")}.svg'"></div><h3>${g.name}</h3><div class="rarity">${r.name}</div><p>${g.genre}</p>${owned?`<button class="btn small" style="width:100%" onclick="launchGame(${g.id})">Insérer dans la console</button>`:`<div class="row between"><span class="count">${r.value} PoP’s</span><button class="btn small" onclick="buyGame(${g.id})">Acheter</button></div>`}</article>`}
/* ===== Console v2 : manette fermée (portrait) → console ouverte (paysage) + dock glisser-déposer ===== */
let pcInserted=null,pcOpen=false,pcOpenTimer=null,pcDragState=null;
const PC_OPEN_RATIO=1752/820,PC_CLOSED_RATIO=1004/856;
function pcIsLandscape(){return window.matchMedia?window.matchMedia("(orientation: landscape)").matches:window.innerWidth>window.innerHeight}
function pcLayout(){
 const wrap=$("pcStage");if(!wrap)return;
 const w=wrap.clientWidth,h=wrap.clientHeight;if(!w||!h)return;
 const land=pcIsLandscape();
 const imm=!!($("console")&&$("console").classList.contains("pc-immersive"));const f=imm?.995:.97;
 const ow=Math.min(w*f,h*f*PC_OPEN_RATIO);
 let cw;
 if(land){cw=ow/PC_OPEN_RATIO*.92*PC_CLOSED_RATIO}
 else{cw=Math.min(w*.5,h*.34*PC_CLOSED_RATIO)}
 wrap.style.setProperty("--ow",Math.round(ow)+"px");
 wrap.style.setProperty("--cw",Math.round(cw)+"px");
}
function pcUpdateHint(){
 const t=$("pcHintText"),chip=$("pcChip");if(!t)return;
 const g=games.find(x=>x.id===pcInserted);
 t.textContent=g?g.name+" est insérée — tourne ton téléphone pour jouer (rotation verrouillée ? déverrouille-la)":"1. Glisse une cartouche vers la console — 2. Tourne ton téléphone (rotation verrouillée ? déverrouille-la)";
 if(chip)chip.textContent=g?"Cartouche insérée : "+g.name:"";
}
function syncConsoleOrientation(initial){
 const section=$("console"),stage=$("pcStage");
 if(!section||!stage||!section.classList.contains("console-fullscreen"))return;
 pcLayout();
 const land=pcIsLandscape();
 clearTimeout(pcOpenTimer);
 if(land){
  if(pcOpen)return;
  pcOpenTimer=setTimeout(()=>{pcOpen=true;stage.classList.add("is-open");pcGamePost({t:"visible",v:true});
   /* d'abord la console finit de s'ouvrir et se dessine, ENSUITE le jeu se charge : sinon l'iPhone reste bloqué sur une console invisible avec le son */
   setTimeout(()=>{if(!pcOpen)return;pcPose();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(pcOpen&&pcAttend){const a=pcAttend;pcAttend=0;if(a===pcInserted)pcDansConsole(a)}}))},560)},initial===true?500:180);
 }else{
  pcOpen=false;stage.classList.remove("is-open","pose");pcGamePost({t:"visible",v:false});
 }
}
/* console ouverte : plus aucune animation dessus, et on oblige le téléphone à la redessiner */
function pcPose(){
 const st=$("pcStage"),o=$("pcOpen");if(!st||!o||!pcOpen)return;
 pcLayout();st.classList.add("pose");
 o.style.transform="translateZ(0)";requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transform=""}));
}
["orientationchange","resize","pageshow"].forEach(e=>window.addEventListener(e,()=>[400,1200,3000].forEach(t=>setTimeout(pcPose,t))));
document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(pcPose,200)});
function openConsoleExperience(){
 const section=$("console"),stage=$("pcStage");
 const already=section.classList.contains("console-fullscreen");
 section.classList.add("console-fullscreen");
 document.body.classList.add("console-experience-active");
 if(!already){pcOpen=false;stage.classList.remove("is-open","pose","dragging","hover");}
 try{
  if(!document.fullscreenElement&&section.requestFullscreen){const r=section.requestFullscreen();if(r&&r.catch)r.catch(()=>{});}
 }catch(e){}
 pcRefreshScreen();pcUpdateHint();
 requestAnimationFrame(()=>syncConsoleOrientation(!already));
}
function closeConsoleExperience(){
 const section=$("console");pcUnlock();
 pcCancelDrag();stopMiniGame();
 section.classList.remove("console-fullscreen");
 document.body.classList.remove("console-experience-active");
 if(document.fullscreenElement&&document.exitFullscreen){const p=document.exitFullscreen();if(p&&p.catch)p.catch(()=>{});}
 if(window.nbBack)nbBack();else go("home");
}
window.addEventListener("orientationchange",()=>setTimeout(syncConsoleOrientation,150));
window.addEventListener("resize",()=>{if($("console")?.classList.contains("console-fullscreen"))syncConsoleOrientation();});
if(window.matchMedia){
 const oq=window.matchMedia("(orientation: landscape)");
 if(oq.addEventListener)oq.addEventListener("change",()=>syncConsoleOrientation());
 else if(oq.addListener)oq.addListener(()=>syncConsoleOrientation());
}
if(window.ResizeObserver&&$("pcStage"))new ResizeObserver(()=>pcLayout()).observe($("pcStage"));

/* --- cartouche insérée / écran --- */
function pcCartSrc(id){return "assets/carts/cart-"+String(id).padStart(3,"0")+".svg"}
function pcRefreshScreenCore(){
 const screen=$("pcScreen"),stage=$("pcStage");if(!screen)return;
 const g=games.find(x=>x.id===pcInserted);
 if(!g||!qty(g.id)){pcInserted=null;screen.classList.remove("on");screen.innerHTML="";stage.classList.remove("has-cart");return}
 screen.innerHTML=`<img class="pc-scart" src="${pcCartSrc(g.id)}" alt="" onerror="this.src='assets/carts/cart-${String(g.id).padStart(3,"0")}.svg'"><b>${g.name}</b><small>${g.genre}</small><button class="pc-play" type="button" onclick="startGame(${g.id})">▶ LANCER LA PARTIE</button><button class="pc-eject" type="button" onclick="ejectCartridge()">⏏ RETIRER</button>`;
 screen.classList.add("on");stage.classList.add("has-cart");
}
function pcRefreshScreen(){
 pcRefreshScreenCore();
 const sec=$("console");if(sec)sec.classList.toggle("pc-immersive",!!pcInserted);
 pcLayout();requestAnimationFrame(pcLayout);setTimeout(pcLayout,150);
 if(pcInserted)pcGoFullscreen();else pcUnlock();
}
function pcGoFullscreen(){
 const sec=$("console");
 try{if(!document.fullscreenElement&&sec&&sec.requestFullscreen){const r=sec.requestFullscreen();if(r&&r.catch)r.catch(()=>{});}}catch(e){}
 try{const o=window.screen&&window.screen.orientation;if(o&&o.lock){const p=o.lock("landscape");if(p&&p.catch)p.catch(()=>{});}}catch(e){}
}
function pcUnlock(){try{const o=window.screen&&window.screen.orientation;if(o&&o.unlock)o.unlock()}catch(e){}}
/* --- insertion : clic, secousse, démarrage de l’écran (sons générés par le code, aucun fichier) --- */
let pcAudio=null;
function pcTone(f,t0,d,type,v){
 try{
  pcAudio=pcAudio||new(window.AudioContext||window.webkitAudioContext)();
  const a=pcAudio;if(a.state==="suspended")a.resume();
  const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;
  o.type=type;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02);
 }catch(e){}
}
function pcBoot(){
 const sc=$("pcScreen");if(!sc)return;
 const old=sc.querySelector(".pc-boot");if(old)old.remove();
 const o=document.createElement("div");o.className="pc-boot";o.innerHTML="<b>PoP</b><span>NEBULA</span><i></i>";
 sc.appendChild(o);
 pcTone(140,0,.09,"square",.18);pcTone(70,.02,.12,"triangle",.25);
 pcTone(523,.45,.18,"sine",.14);pcTone(659,.58,.18,"sine",.14);pcTone(784,.71,.3,"sine",.16);
 setTimeout(()=>o.remove(),1500);
}
const PC_PRE={22:{base:"games/course/m/",files:["Bush_1_A.glb", "Bush_1_D.glb", "Bush_2_A.glb", "Bush_3_A.glb", "Bush_4_A.glb", "Grass_1_A.glb", "Grass_2_A.glb", "Rock_1_A.glb", "Rock_1_H.glb", "Rock_2_A.glb", "Rock_3_A.glb", "Rock_3_H.glb", "Tree_1_A.glb", "Tree_1_B.glb", "Tree_1_C.glb", "Tree_2_A.glb", "Tree_2_B.glb", "Tree_2_C.glb", "Tree_3_A.glb", "Tree_3_B.glb", "Tree_4_A.glb", "Tree_4_B.glb", "Tree_Bare_1_A.glb", "Tree_Bare_2_A.glb", "arrow.glb", "barrel.glb", "character-oozi.glb", "crate.glb", "fence-straight.glb", "flag.glb", "flowers-tall.glb", "flowers.glb", "hedge.glb", "mushrooms.glb", "n_cactus_short.glb", "n_cactus_tall.glb", "n_campfire_logs.glb", "n_campfire_stones.glb", "n_flower_purpleA.glb", "n_flower_redA.glb", "n_flower_yellowA.glb", "n_grass_large.glb", "n_log.glb", "n_log_large.glb", "n_plant_bushLarge.glb", "n_rock_tallA.glb", "n_rock_tallB.glb", "n_statue_obelisk.glb", "n_stone_largeA.glb", "n_tent_detailedClosed.glb", "n_tent_smallClosed.glb", "n_tree_default.glb", "n_tree_fat.glb", "n_tree_oak.glb", "n_tree_palm.glb", "n_tree_palmBend.glb", "n_tree_palmDetailedTall.glb", "n_tree_palmTall.glb", "n_tree_pineRoundA.glb", "n_tree_pineTallA.glb", "n_tree_thin.glb", "plant.glb", "rocks.glb", "spring.glb", "star.glb", "stones.glb", "tree-pine-snow.glb", "tree-pine.glb", "tree-snow.glb", "tree.glb"]}},pcPreDone={};
function pcPrefetch(id){const d=PC_PRE[id];if(!d||pcPreDone[id])return;pcPreDone[id]=1;let i=0;const next=()=>{if(i>=d.files.length)return;const u=d.base+d.files[i++];fetch(u,{cache:"force-cache"}).then(r=>r.arrayBuffer()).catch(()=>{}).then(next)};next();next();next()}
function insertCartridge(id){try{pcPrefetch(id)}catch(e){}
 const g=games.find(x=>x.id===id);
 if(!g||!qty(id))return toast("Cette cartouche n’est pas dans ton album.");
 stopMiniGame();
 pcInserted=id;
 renderDock();pcRefreshScreen();pcUpdateHint();
 const stage=$("pcStage"),screen=$("pcScreen");
 $("nowPlaying").textContent=g.name+" insérée.";
 stage.classList.remove("bump");void stage.offsetWidth;stage.classList.add("bump");
 screen.classList.remove("pop");void screen.offsetWidth;screen.classList.add("pop");
 if(navigator.vibrate)try{navigator.vibrate([18,40,10])}catch(e){}
 pcBoot();
}
function ejectCartridge(){
 stopMiniGame();window.__avId=0;pcInserted=null;pcAttend=0;
 renderDock();pcRefreshScreen();pcUpdateHint();
 $("nowPlaying").textContent="Cartouche retirée de la console.";
}
function pcIdleTap(){toast(pcInserted?"Touche « Lancer la partie » sur l’écran.":"Glisse d’abord une cartouche du dock vers la console.")}

/* --- dock + glisser-déposer (souris et tactile) --- */
function renderDock(){
 const _mx=window.NB_GAMES?Math.max(...Object.keys(window.NB_GAMES).map(Number)):23;
 const owned=games.filter(g=>qty(g.id)>0&&g.id<=_mx).sort((a,b)=>(b.id===25)-(a.id===25)),_tr=nbTrial();
 $("dockCount").textContent=owned.length+" CARTOUCHE"+(owned.length>1?"S":"");
 $("dockList").innerHTML=owned.length?owned.map(g=>{const n=String(g.id).padStart(3,"0");return `<div class="pc-cart${g.id===pcInserted?" inserted":""}" data-id="${g.id}" role="button" tabindex="0" aria-label="Insérer ${g.name}"><b class="pc-qty">${g.id===25&&_tr?_tr.txt:nbDefi(g.id)?nbDefi(g.id).prog+"/"+nbDefi(g.id).but+" · "+nbDefi(g.id).j+" J":"×"+qty(g.id)}</b><img src="${cartUrl(g.id,isGold(g.id))}" alt="" draggable="false"><span>${g.name}</span></div>`}).join(""):`<div class="pc-empty">Aucune cartouche pour le moment. Ouvre une boîte ou récupère des jeux dans le shop.</div>`;
 $("tradeOffer").innerHTML=owned.filter(g=>state.inventory[g.id]>0).map(g=>`<option value="${g.id}">${g.name} (×${qty(g.id)})</option>`).join("");
 $("tradeWant").innerHTML=games.map(g=>`<option value="${g.id}">${g.name}</option>`).join("");
}
function pcMoveGhost(e){
 const s=pcDragState;if(!s||!s.ghost)return;
 s.ghost.style.transform=`translate(${e.clientX-60}px,${e.clientY-58}px) scale(1.1) rotate(-4deg)`;
 const r=$("pcStage").getBoundingClientRect();
 const over=e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-10&&e.clientY<=r.bottom;
 s.hover=over;$("pcStage").classList.toggle("hover",over);
}
function pcStartDrag(e){
 const s=pcDragState;s.drag=true;
 const img=s.el.querySelector("img");
 const ghost=document.createElement("div");ghost.className="pc-ghost";ghost.innerHTML=`<img src="${img?img.src:""}" alt="">`;
 document.body.appendChild(ghost);s.ghost=ghost;
 s.el.classList.add("lifted");
 try{s.el.setPointerCapture(e.pointerId)}catch(err){}
 $("pcStage").classList.add("dragging");
 if(navigator.vibrate)try{navigator.vibrate(8)}catch(err){}
 pcMoveGhost(e);
}
function pcCancelDrag(){
 const s=pcDragState;if(!s)return;
 if(s.ghost)s.ghost.remove();
 if(s.el)s.el.classList.remove("lifted");
 const st=$("pcStage");if(st)st.classList.remove("dragging","hover");
 pcDragState=null;
}
function pcEndDrag(e){
 const s=pcDragState;if(!s)return;
 const stage=$("pcStage");
 if(!s.drag){ // simple toucher : insère la cartouche
  const moved=Math.hypot(e.clientX-s.x,e.clientY-s.y);
  pcDragState=null;
  if(moved<10&&!s.scrolled)openCart3D(s.id);
  return;
 }
 const ghost=s.ghost,el=s.el,id=s.id;
 pcDragState=null;
 stage.classList.remove("dragging","hover");
 const cur=ghost.style.transform;
 if(s.hover){
  const target=(pcOpen?$("pcOpen"):$("pcClosed")).getBoundingClientRect();
  const tx=target.left+target.width/2-60,ty=target.top+target.height/2-58;
  const a=ghost.animate([{transform:cur,opacity:1},{transform:`translate(${tx}px,${ty}px) scale(.42) rotate(0deg)`,opacity:.15}],{duration:380,easing:"cubic-bezier(.5,0,.75,.4)",fill:"forwards"});
  a.onfinish=()=>{ghost.remove();el.classList.remove("lifted");insertCartridge(id)};
 }else{
  const r=el.getBoundingClientRect();
  const a=ghost.animate([{transform:cur,opacity:1},{transform:`translate(${r.left+r.width/2-60}px,${r.top+r.height/2-58}px) scale(.9) rotate(0deg)`,opacity:.3}],{duration:260,easing:"ease-out",fill:"forwards"});
  a.onfinish=()=>{ghost.remove();el.classList.remove("lifted")};
 }
}
(function(){
 const list=$("dockList");if(!list)return;
 list.addEventListener("pointerdown",e=>{
  const c=e.target.closest(".pc-cart");if(!c||pcDragState)return;
  pcDragState={id:+c.dataset.id,el:c,x:e.clientX,y:e.clientY,pid:e.pointerId,type:e.pointerType,drag:false,hover:false};
 });
 list.addEventListener("keydown",e=>{
  if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("pc-cart")){e.preventDefault();insertCartridge(+e.target.dataset.id)}
 });
 list.addEventListener("dragstart",e=>e.preventDefault());
 window.addEventListener("pointermove",e=>{
  const s=pcDragState;if(!s||e.pointerId!==s.pid)return;
  if(!s.drag){
   const dx=e.clientX-s.x,dy=e.clientY-s.y;
   const up=dy<-8&&Math.abs(dy)>Math.abs(dx)*.8&&!list.classList.contains("grid");
   const mouse=s.type==="mouse"&&Math.hypot(dx,dy)>6;
   if(up||mouse)pcStartDrag(e);
   else if(s.type!=="mouse"&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){const L=$("dockList");if(L){L.scrollLeft-=e.clientX-(s.lx==null?s.x:s.lx);s.scrolled=true}}
   s.lx=e.clientX;
  }
  if(s.drag){e.preventDefault();pcMoveGhost(e)}
 },{passive:false});
 window.addEventListener("pointerup",e=>{const s=pcDragState;if(s&&e.pointerId===s.pid)pcEndDrag(e)});
 window.addEventListener("pointercancel",e=>{const s=pcDragState;if(s&&e.pointerId===s.pid){if(s.drag&&s.hover)pcEndDrag(e);else pcCancelDrag()}});
})();

/* --- croix et boutons de la console (pilotent le jeu affiché sur l’écran) --- */
(function(){
 document.querySelectorAll("#pcOpen .pc-hot[data-move],#pcOpen .pc-hot[data-btn]").forEach(b=>{
  const dir=b.dataset.move,btn=b.dataset.btn;
  const down=e=>{e.preventDefault();b.classList.add("pressed");if(navigator.vibrate)try{navigator.vibrate(6)}catch(x){}
   if(realGame(activeGame)){if(dir)pcGamePost({t:"dir",dir,down:true});else gameAction(btn)}
   else if(btn)gameAction(btn)};
  const up=()=>{b.classList.remove("pressed");if(realGame(activeGame)){if(dir)pcGamePost({t:"dir",dir,down:false});else pcGamePost({t:"rel",btn})}};
  b.addEventListener("pointerdown",down);
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,up));
 });
})();
/* --- croix <-> joystick (bouton discret à côté de la croix) --- */
let pcStickMode=false;
try{pcStickMode=localStorage.getItem("pcStickMode")==="1"}catch(e){}
const pcDirs={up:false,down:false,left:false,right:false};
function pcSetDir(d,on){
 if(pcDirs[d]===on)return;pcDirs[d]=on;
 if(realGame(activeGame))pcGamePost({t:"dir",dir:d,down:on});
}
function pcStickReset(){
 Object.keys(pcDirs).forEach(d=>pcSetDir(d,false));
 const z=$("pcStick"),k=$("pcKnob");
 if(z)z.classList.remove("active");
 if(k)k.style.transform="translate(-50%,-50%)";
}
function pcApplyMode(){
 const st=$("pcStage"),b=$("pcMode");
 if(st)st.classList.toggle("stick-mode",pcStickMode);
 if(b){b.setAttribute("aria-pressed",pcStickMode?"true":"false");b.title=pcStickMode?"Passer à la croix":"Passer au joystick"}
 pcStickReset();
 document.querySelectorAll("#pcOpen .pc-hot.pressed").forEach(x=>x.classList.remove("pressed"));
}
function pcToggleMode(){
 pcStickMode=!pcStickMode;
 try{localStorage.setItem("pcStickMode",pcStickMode?"1":"0");localStorage.setItem("cc_croix",pcStickMode?"0":"1")}catch(e){}
 pcApplyMode();
 if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}
}
(function(){
 const zone=$("pcStick"),knob=$("pcKnob");if(!zone||!knob)return;
 let pid=null,zr=null,ox=0,oy=0;
 function update(e){
  const r=zr||(zr=zone.getBoundingClientRect());
  const R=r.width/2,dx=e.clientX-ox,dy=e.clientY-oy;
  const dist=Math.hypot(dx,dy),max=R*.42,k=dist>max?max/dist:1;
  knob.style.transform=`translate(-50%,-50%) translate(${dx*k}px,${dy*k}px)`;
  const nx=dist?dx/dist:0,ny=dist?dy/dist:0,moved=dist>R*.2;
  pcSetDir("left",moved&&nx<-.4);pcSetDir("right",moved&&nx>.4);
  pcSetDir("up",moved&&ny<-.55);pcSetDir("down",moved&&ny>.55);
 }
 zone.addEventListener("pointerdown",e=>{
  if(pid!==null&&!e.isPrimary)return;/* premier doigt posé = l'ancien n'existe plus, même si l'iPhone ne l'a pas dit */
  if(pid!==null)pcStickReset();e.preventDefault();pid=e.pointerId;
  try{zone.setPointerCapture(pid)}catch(x){}
  zr=zone.getBoundingClientRect();ox=e.clientX;oy=e.clientY;zone.classList.add("active");update(e);
  if(navigator.vibrate)try{navigator.vibrate(6)}catch(x){}
 });
 zone.addEventListener("pointermove",e=>{if(e.pointerId===pid){e.preventDefault();update(e)}});
 const end=e=>{if(e.pointerId!==pid)return;pid=null;zr=null;pcStickReset()};
 ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>zone.addEventListener(ev,end));
 const libre=()=>{if(pid===null)return;pid=null;zr=null;pcStickReset()};["touchend","touchcancel"].forEach(ev=>window.addEventListener(ev,e=>{if(!e.touches.length)libre()},true));window.addEventListener("blur",()=>setTimeout(()=>{if(document.hidden)libre()},50));document.addEventListener("visibilitychange",libre);window.addEventListener("orientationchange",libre);
 pcApplyMode();
})();
/* --- lancement du jeu --- */
function launchGame(id){ // appelé depuis l’album : ouvre la console et insère la cartouche
 const g=games.find(x=>x.id===id);
 if(!g||!qty(id))return toast("Cette cartouche n’est pas dans ton album.");
 go("console");insertCartridge(id);
}
window.NB_GAMES={1:"002-ocean-mysteria",2:"003-corsaires",3:"004-turbo-circuit",4:"005-atelier-robot",5:"006-soucoupes",10:"010-pyramide-perdue",6:"g06-gravite",9:"g21-nova3d",12:"g12-neige",15:"g15-tresor",19:"g19-verger",7:"g07-gemmes",8:"g24-rembobine",11:"g11-citadelle",13:"g13-express",14:"g14-manoir",16:"g16-neon",18:"g18-duel",20:"g20-quatuor",21:"aventure",22:"course",23:"g23-coop-obby",24:"g25-neon-drive",25:"g28-city-chaos",26:"g27-licornia",27:"g29-donjon",28:"g30-quatre-ciels",29:"g32-brindille"};
function realGame(id){return !!(window.NB_GAMES&&window.NB_GAMES[id])}
function pcGamePost(msg){const f=$("pcGame");if(f&&f.contentWindow){try{const w=f.contentWindow;if(w.PNM&&w.PNM.ensure)w.PNM.ensure()}catch(e){}try{f.contentWindow.postMessage(msg,"*")}catch(e){}}}
/* ---------- jeux jouables dans la console ou en plein écran (leur propre page) ---------- */
const PC_DEUX={25:"◀ ▶ tourner · A nitro · B pouvoir · X véhicule",27:"A épée · B pouvoir · X changer · Y carte",28:"A sauter · B pouvoir · Y vue du ciel",29:"A sauter · B frapper · X parler, ouvrir · Y carnet"};
let pcMode="",pcAttend=0;
function pcPlein(id){try{stopMiniGame()}catch(e){}if(window.nbTrack)nbTrack("play");location.href="games/"+NB_GAMES[id]+"/index.html?pop=1"+(id===25&&state.inventory[25]?"&own=1":"")}
function pcDansConsole(id){
 const av=$("nbAv");if(av)av.hidden=true;try{sessionStorage.removeItem("nbAvR")}catch(e){}/* sinon la page Grandes aventures reste par-dessus la console */
 if($("console")&&!$("console").classList.contains("active"))go("console");
 if(!qty(id)&&PC_DEUX[id])window.__avId=id;/* le début des grandes aventures est gratuit : la console les accepte sans la cartouche */
 if(pcInserted!==id)insertCartridge(id);
 if(!pcOpen){pcAttend=id;return toast("Tourne ton téléphone à l’horizontale : le jeu démarre tout seul.")}
 pcAttend=0;pcMode="console";startGame(id);
}
function pcChoix(id){
 const old=$("pcChoix");if(old)old.remove();
 const g=games.find(x=>x.id===id),o=document.createElement("div");o.id="pcChoix";o.setAttribute("role","dialog");o.setAttribute("aria-label","Où veux-tu jouer ?");
 o.innerHTML='<div class="cx"><h2>'+g.name+'</h2><p>Où veux-tu jouer ?</p><button type="button" class="cx-c">🎮 DANS LA CONSOLE<small>avec la croix et les boutons</small></button><button type="button" class="cx-p">⛶ EN PLEIN ÉCRAN<small>le jeu en grand</small></button><button type="button" class="cx-x">Annuler</button></div>';
 const ferme=()=>o.remove();
 o.onclick=e=>{if(e.target===o)ferme()};
 o.querySelector(".cx-x").onclick=ferme;
 o.querySelector(".cx-p").onclick=()=>{ferme();pcPlein(id)};
 o.querySelector(".cx-c").onclick=()=>{ferme();pcDansConsole(id)};
 (document.fullscreenElement||document.body).appendChild(o);
}
/* un gros jeu peut faire recharger la page sur un vieux téléphone : on le dit au retour, au lieu de laisser le joueur perdu */
function pcLourd(id){try{id?sessionStorage.setItem("pcLourd",id):sessionStorage.removeItem("pcLourd")}catch(e){}}
try{const l=+sessionStorage.getItem("pcLourd");if(l){pcLourd(0);setTimeout(()=>toast("Ce jeu est trop lourd dans la console sur ton téléphone. Joue-le en plein écran."),1200)}}catch(e){}
addEventListener("pagehide",()=>pcLourd(0));
function startGame(id){
 const g=games.find(x=>x.id===id);
 if(!g||!qty(id))return toast("Cette cartouche n’est pas dans ton album.");
 if(PC_DEUX[id]&&pcMode!=="console")return pcChoix(id); /* ces jeux se jouent dans la console OU en plein écran : on demande */
 pcMode="";
 if(!pcOpen)return toast("Tourne ton téléphone à l’horizontale pour jouer.");
 stopMiniGame();
 if(window.nbTrack)nbTrack("play");
 activeGame=id;
 $("pcQuit").style.display="block";if($("pcBig"))$("pcBig").style.display="block";
 if(realGame(id)){ // le jeu s’affiche DANS l’écran de la console : croix = déplacement, A = remonter / démarrer
  $("nowPlaying").textContent=g.name+" en cours.";
  const f=$("pcGame");f.src="games/"+NB_GAMES[id]+(id===25?"/index.html?dc=1"+(state.inventory[25]?"&own=1":""):"/index.html?console=1"+(window.NB&&NB.legend?"&legend=1":""));f.style.display="block";
  f.onload=()=>{setTimeout(pcPose,60);setTimeout(pcPose,1500)};f.classList.remove("demi");f.classList.toggle("demi",(id===28||id===25||id===29)&&f.offsetWidth<620);f.classList.toggle("d25",id===25);$("pcStage").classList.toggle("d25",id===25);
  if(PC_DEUX[id]){pcLourd(id);if(id!==25)toast(PC_DEUX[id])}
 }else{
  $("nowPlaying").textContent=g.name+" — mini-jeu de démonstration.";
  $("gameCanvas").style.display="block";
  startMiniGame();
 }
}
function pcBigToggle(){const st=$("pcStage");if(!st)return;const on=st.classList.toggle("pc-big"),b=$("pcBig");if(b){b.textContent=on?"⤡ Réduire":"⤢ Plein écran";b.setAttribute("aria-label",on?"Réduire (vue console)":"Plein écran du jeu")}document.body.classList.toggle("pc-big-on",on);pcGamePost({t:"grand",v:on});setTimeout(()=>window.dispatchEvent(new Event("resize")),60)}
function stopMiniGame(){
 if(gameLoop){cancelAnimationFrame(gameLoop);gameLoop=null}
 const c=$("gameCanvas"),q=$("pcQuit"),f=$("pcGame");
 if(c)c.style.display="none";if(q)q.style.display="none";if($("pcBig"))$("pcBig").style.display="none";if($("pcStage")&&$("pcStage").classList.contains("pc-big"))pcBigToggle();
 if(f&&f.style.display!=="none"){f.style.display="none";f.src="about:blank"}
 activeGame=null;pcLourd(0);
}
function exitOceanGame(){stopMiniGame()}
/* le jeu prévient que la puce graphique du téléphone est pleine : on libère la console et on propose la suite */
addEventListener("message",e=>{const f=$("pcGame");if(!f||e.source!==f.contentWindow||!e.data||e.data.t!=="sature")return;const id=activeGame;stopMiniGame();const old=$("pcChoix");if(old)old.remove();
 const o=document.createElement("div");o.id="pcChoix";o.setAttribute("role","dialog");o.setAttribute("aria-label","Mémoire pleine");
 o.innerHTML='<div class="cx"><h2>Ton téléphone sature</h2><p>Ferme les autres onglets, ou continue en plein écran : c’est plus léger pour lui.</p><button type="button" class="cx-p">⛶ CONTINUER EN PLEIN ÉCRAN</button><button type="button" class="cx-x">Plus tard</button></div>';
 o.querySelector(".cx-x").onclick=()=>o.remove();o.querySelector(".cx-p").onclick=()=>{o.remove();pcPlein(id)};(document.fullscreenElement||document.body).appendChild(o)});
/* ---------- essai gratuit des cartouches premium (3 min) ---------- */
window.nbDemo=function(id){window.__demoId=id;window.__demoEnd=0;go("console");setTimeout(function(){insertCartridge(id)},300)};
(function(){
 const bar=document.createElement("div");bar.id="nbDemoBar";bar.style.display="none";document.body.appendChild(bar);
 function end(d){window.__demoId=0;window.__demoEnd=0;bar.style.display="none";try{renderDock()}catch(e){}
  const P=(window.NB_PREMIUM||{})[d];if(!P||document.getElementById("nbDemoEnd"))return;
  const o=document.createElement("div");o.id="nbDemoEnd";o.innerHTML='<div class="de-b"><h2>Essai terminé</h2><p>Tu as aimé <b>'+P.name+'</b> ? Débloque la cartouche '+(P.tier==="diamond"?"Diamant":"Or")+' pour <b>'+P.price+' ✦</b> et rejoue quand tu veux.</p><button class="btn gold" type="button" id="deBuy">Voir dans la boutique</button><button class="btn ghost" type="button" id="deX">Plus tard</button></div>';
  document.body.appendChild(o);document.getElementById("deX").onclick=function(){o.remove()};document.getElementById("deBuy").onclick=function(){o.remove();go("shop")}}
 setInterval(function(){const d=window.__demoId;if(!d){bar.style.display="none";return}
  if(activeGame===d){if(!window.__demoEnd)window.__demoEnd=Date.now()+180000;const r=Math.max(0,Math.ceil((window.__demoEnd-Date.now())/1000));
   bar.style.display="block";bar.textContent="ESSAI "+Math.floor(r/60)+":"+String(r%60).padStart(2,"0");
   if(r<=0){stopMiniGame();ejectCartridge();end(d)}}
  else if(window.__demoEnd&&pcInserted!==d){end(d)}
  else if(!window.__demoEnd&&pcInserted!==d&&Date.now()-(window.__demoT0||(window.__demoT0=Date.now()))>20000){window.__demoId=0;window.__demoT0=0}
 },500);
})();


function go(id){
 if(id==="hall"){openSalon();return}
 document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));
 document.body.classList.toggle("home-active",id==="home");
 document.querySelectorAll(".dock button").forEach(b=>b.classList.toggle("active",b.dataset.go===id));
 if(id==="album")renderAlbum();
 if(id==="console"){renderDock();openConsoleExperience();}
 else if($("console")){$("console").classList.remove("console-fullscreen");document.body.classList.remove("console-experience-active");}
 if(id==="trades")renderTrades();if(id==="shop")renderShop();if(id==="boxes")selectBoxVisualOnly();
 requestAnimationFrame(()=>drawAllHandArt(document.getElementById(id)));
 window.scrollTo(0,0);
}
document.querySelectorAll(".dock button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
document.querySelectorAll(".art-hotspot[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
const boxHotspot=document.querySelector(".art-box");
if(boxHotspot) boxHotspot.addEventListener("click",ev=>{ev.preventDefault();openPack()});
function updateUI(){
 if($("catalogCount"))$("catalogCount").textContent="Plus de 20 jeux";
 const remaining=TEST_UNLIMITED_BOXES?5:Math.max(0,Number(state.packs)||0);
 if($("boxesCount"))$("boxesCount").textContent=TEST_UNLIMITED_BOXES?"5 boîtes · TEST ∞":remaining+" boîtes restantes";
 if($("boxesRemaining"))$("boxesRemaining").textContent=TEST_UNLIMITED_BOXES?"5 boîtes affichées · ouvertures illimitées en mode test":remaining?`${remaining} boîtes disponibles · 1 cartouche par boîte`:"Plus aucune boîte disponible";
 if($("openBoxPage"))$("openBoxPage").disabled=(!TEST_UNLIMITED_BOXES&&remaining<=0)||boxOpeningLock;
 $("coins").textContent=state.coins;$("ownedStat").textContent=total();$("uniqueStat").textContent=ownedUnique();$("boîteStat").textContent=TEST_UNLIMITED_BOXES?"∞":remaining;
 $("profileOwned").textContent=total();$("profilePops").textContent=state.coins;
 if($("playerName"))$("playerName").value=state.name||"";
 $("featured").innerHTML=games.slice(0,2).map(g=>cardHTML(g,qty(g.id)>0)).join("");
 $("boîteInfo").textContent=TEST_UNLIMITED_BOXES?"Ouvertures illimitées · mode test":remaining?`${remaining} ouvertures disponibles · 1 cartouche par boîte`:"Plus de boîte disponible";
 if($("openPack"))$("openPack").disabled=(!TEST_UNLIMITED_BOXES&&remaining<=0)||boxOpeningLock;
 selectBoxVisualOnly();renderRarity();drawAllHandArt();homeStats();
}
function homeStats(){
 const r=TEST_UNLIMITED_BOXES?5:Math.max(0,Number(state.packs)||0),set=(i,v)=>{const e=$(i);if(e)e.textContent=v};
 set("homeCoins",state.coins);set("homeOwned",total());set("homeUnique",ownedUnique());set("homeBoxes",TEST_UNLIMITED_BOXES?"∞":r);
}
function selectBoxVisualOnly(){
 document.querySelectorAll(".box-choice").forEach(el=>{
  const selected=el.id==="boxChoiceVintage"&&state.selectedBox==="vintage";
  el.classList.toggle("selected",selected);el.setAttribute("aria-pressed",selected?"true":"false");
 });
}
const SHELF=[["Aventure","#ffb347",[1,2,9,10,15,26]],["Course & Vol","#ff6f91",[3,12,13,24,25]],["Espace","#7c8cff",[5,6,20]],["Puzzle & Réflexion","#38d6a8",[4,7,8]],["Combat & Défense","#e8374f",[11,18]],["Arcade & Mystère","#c47bff",[14,16,19]],["Quêtes & Coop","#ffd24d",[21,22,23,27,28,29]]];
let shelfF="all";
function isPlat(id){try{return !!((window.NB&&NB.S&&NB.S.carts)||[]).find(c=>c.game_id===id&&c.plat)}catch(e){return false}}
function isGold(id){try{const c=((window.NB&&NB.S&&NB.S.carts)||[]).find(c=>c.game_id===id);return c?c.plat?"plat":!!(c.is_gold||c.gold):false}catch(e){return false}}
function renderAlbum(){const el=$("nbShelf");if(!el)return;const q=($("searchCart").value||"").trim().toLowerCase();
 const ok=g=>{const own=qty(g.id)>0;if(shelfF==="own"&&!own)return false;if(shelfF==="miss"&&own)return false;if(shelfF==="duo"&&g.id===1)return false;
  if(q){const row=SHELF.find(r=>r[2].includes(g.id));const t=(g.name+" "+g.genre+" "+(row?row[0]:"")).toLowerCase();if(!t.includes(q))return false}return true};
 let shown=0;const rows=SHELF.map(([name,col,ids])=>{const list=ids.map(i=>games.find(g=>g.id===i)).filter(g=>g&&ok(g));if(!list.length)return"";shown+=list.length;
  const have=ids.filter(i=>qty(i)>0).length;
  return `<section class="nb-rail" style="--rc:${col}"><div class="nb-sign"><b>${name}</b><span>${have}/${ids.length}</span></div><div class="nb-scroll">${list.map(g=>{const own=qty(g.id)>0,gold=isGold(g.id),art=cartUrl(g.id,own&&gold);
   return `<button class="nb-shc ${own?"own":"miss"} ${gold?"gold":""}" data-g="${g.id}" type="button"><span class="nb-shimg"><img src="${art}" alt="" loading="lazy">${own&&qty(g.id)>1?`<b class="nb-qty">×${qty(g.id)}</b>`:""}${own?"":'<i>?</i>'}${gold?'<em>'+(gold==="plat"?"PLATINE":"OR")+'</em>':nbDefi(g.id)?'<em class="df">À GAGNER</em>':""}</span><small>${own?g.name:"???"}</small></button>`}).join("")}</div><div class="nb-plank"></div></section>`}).join("");
 el.innerHTML=rows||'<div class="nb-panel"><p class="smalltxt">Aucun jeu ne correspond.</p></div>';
 $("albumCount").textContent=`${ownedUnique()} / ${SHELF.reduce((a,r)=>a+r[2].length,0)} jeux sur l’étagère`;
 document.querySelectorAll("#shelfChips .nb-chip").forEach(b=>{b.classList.toggle("on",b.dataset.f===shelfF);b.onclick=()=>{shelfF=b.dataset.f;renderAlbum()}});
 el.querySelectorAll(".nb-shc").forEach(b=>b.onclick=()=>openCart3D(+b.dataset.g))}
function openShelfSheet(id){const g=games.find(x=>x.id===id),sh=$("nbSheet"),own=qty(id)>0,r=rarity[g.rarity],gold=isGold(id),art="assets/carts/cart-"+String(id).padStart(3,"0")+".svg";
 sh.style.display="flex";sh.innerHTML=`<div class="nb-sheetbox"><button class="nb-x" type="button" id="shX">×</button><div class="nb-sheetart ${own?"":"miss"}"><img src="${art}" alt="">${own?"":"<i>?</i>"}</div><h2>${own?g.name:"Cartouche inconnue"}${own&&qty(id)>1?` <small style="color:#ffd978">×${qty(id)}</small>`:""}</h2><p class="nb-sub">${own?g.genre:"Ouvre des boîtes pour la trouver."} · <b style="color:${r.color}">${r.name}</b>${gold?" · <b style='color:#ffd978'>GOLD</b>":""}</p>${own?`<p class="smalltxt" style="margin:6px 0 12px">${g.desc}</p>`:""}
  <div class="nb-shbtns">${own?`<button class="btn gold" type="button" id="shPlay">Insérer dans la console</button><p class="smalltxt">${id===1?"Solo uniquement.":"Solo, ou « À deux en ligne » depuis l’écran de départ du jeu."}</p>`:'<p class="smalltxt">Tu ne l’as pas encore.</p>'}</div></div>`;
 const close=()=>{sh.style.display="none";sh.innerHTML=""};$("shX").onclick=close;sh.onclick=e=>{if(e.target===sh)close()};
 const pl=$("shPlay");if(pl)pl.onclick=()=>{close();launchGame(id)}}
let shopPage=1;
function renderShop(){
 const q=($("shopSearch")?.value||"").toLowerCase(),family=$("shopFamily")?.value||"";
 if($("shopFamily")&&$("shopFamily").options.length===1)gameFamilies.forEach(f=>$("shopFamily").add(new Option(f.name,f.name)));
 const list=games.filter(g=>(!q||(g.name+" "+g.genre+" "+g.desc).toLowerCase().includes(q))&&(!family||g.family===family));
 const shown=list.slice(0,shopPage*40);
 if($("shopGrid"))$("shopGrid").innerHTML=shown.map(g=>cardHTML(g,false)).join("");
 if($("shopCount"))$("shopCount").textContent=`${shown.length} / ${list.length} jeux affichés`;
 if($("shopMore"))$("shopMore").style.display=shown.length<list.length?"block":"none";
}
function renderTrades(){renderDock();$("tradeList").innerHTML=state.trades.length?state.trades.map(t=>`<div class="itemline"><div><b>${t.offer}</b><div class="smalltxt">contre ${t.want}</div></div><span class="tag">À PROPOSER</span></div>`).join(""):"Aucune proposition pour le moment."}
function renderRarity(){$("rarityRules").innerHTML=rarity.map(r=>`<div class="itemline"><span style="color:${r.color};font-weight:800">${r.name}</span><span class="smalltxt">${r.value} PoP’s</span></div>`).join("")}
let pendingBoxDraw=[];
let boxOpeningLock=false;
function selectBox(boxId){
 if(boxId!=="vintage")return;
 state.selectedBox=boxId;persist();
 document.querySelectorAll(".box-choice").forEach(el=>{
  const selected=el.id==="boxChoiceVintage";
  el.classList.toggle("selected",selected);el.setAttribute("aria-pressed",selected?"true":"false");
 });
 const title=$("revealBoxTitle");if(title)title.textContent="OUVERTURE DE BOÎTE PoP — SÉRIE CARTON VINTAGE";
}
function commitBoxOpening(){
 if(!state.pendingOpening||state.pendingOpening.committed)return false;
 const g=games.find(x=>x.id===Number(state.pendingOpening.gameId));
 if(!g)return false;
 if(!window.__nbTrialDraw)state.inventory[g.id]=(state.inventory[g.id]||0)+1;
 state.pendingOpening.committed=true;
 state.pendingOpening=null;
 persist();renderAlbum();renderDock();
 return true;
}

let mangaAudioContext=null;
function playMangaSound(kind){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  if(!mangaAudioContext)mangaAudioContext=new AC();
  const c=mangaAudioContext;
  if(c.state==="suspended")c.resume();
  const now=c.currentTime;
  const osc=c.createOscillator(),gain=c.createGain();
  osc.connect(gain);gain.connect(c.destination);
  if(kind==="shake"){
   osc.type="square";osc.frequency.setValueAtTime(115,now);
   osc.frequency.exponentialRampToValueAtTime(72,now+.12);
   gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.055,now+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,now+.16);osc.start(now);osc.stop(now+.17);
  }else if(kind==="crack"){
   osc.type="sawtooth";osc.frequency.setValueAtTime(520,now);
   osc.frequency.exponentialRampToValueAtTime(95,now+.19);
   gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.09,now+.008);
   gain.gain.exponentialRampToValueAtTime(.0001,now+.22);osc.start(now);osc.stop(now+.23);
  }else{
   osc.type="sine";osc.frequency.setValueAtTime(145,now);
   osc.frequency.exponentialRampToValueAtTime(38,now+.42);
   gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.19,now+.018);
   gain.gain.exponentialRampToValueAtTime(.0001,now+.46);osc.start(now);osc.stop(now+.47);
   const pop=c.createOscillator(),pg=c.createGain();pop.type="triangle";pop.frequency.setValueAtTime(880,now+.02);pop.frequency.exponentialRampToValueAtTime(230,now+.14);pop.connect(pg);pg.connect(c.destination);pg.gain.setValueAtTime(.0001,now+.02);pg.gain.exponentialRampToValueAtTime(.07,now+.035);pg.gain.exponentialRampToValueAtTime(.0001,now+.16);pop.start(now+.02);pop.stop(now+.17);
  }
 }catch(e){}
}
function showMangaWord(word,kind){
 const layer=$("mangaSfx");if(!layer)return;
 const el=document.createElement("span");
 el.className="manga-word "+(kind||"");
 el.textContent=word;layer.appendChild(el);
 requestAnimationFrame(()=>el.classList.add("show"));
 setTimeout(()=>el.remove(),760);
}
function openPack(){}
function __openPackAnim(g){
 if(boxOpeningLock)return;
 boxOpeningLock=true;
 playMangaSound("shake");showMangaWord("BRR…","shake-word");
 state.pendingOpening={boxId:state.selectedBox,gameId:g.id,startedAt:Date.now(),committed:false};
 localStorage.setItem("popNebulaState",JSON.stringify(state));
 pendingBoxDraw=[g];
 if(!commitBoxOpening()){boxOpeningLock=false;state.pendingOpening=null;return toast("L’ouverture n’a pas pu être validée.");}
 const openToken=(window.__openSeq=(window.__openSeq||0)+1);
 const stale=()=>window.__openSeq!==openToken||!$("boxReveal").classList.contains("open");
 $("openBoxPage").disabled=true;$("openPack").disabled=true;
 $("revealItems").innerHTML="";
 $("revealCaption").textContent="Ta boîte tremble… le rabat va s’ouvrir !";
 $("revealContinue").style.display="none";
 $("boxReveal").classList.remove("result");
 $("revealBox").classList.remove("opened");
 $("revealBox").classList.add("shaking");
 $("boxReveal").classList.add("open");$("boxReveal").setAttribute("aria-hidden","false");
 const box=$("revealBox");
 setTimeout(()=>{
   if(stale())return;
   box.classList.remove("shaking");box.classList.add("opened");
   playMangaSound("crack");showMangaWord("KRAK !","open-word");$("revealCaption").textContent="Le rabat s’ouvre…";
   $("revealBoxArt").src="assets/boxes/boite_pop_ouverte.svg";
   $("revealBoxArt").alt="Boîte PoP vintage ouverte, rabat soulevé";
 },850);
 setTimeout(()=>{
   if(stale())return;
   $("revealBoxArt").src="assets/boxes/boite_pop_ouverte.svg";
   $("revealBoxArt").alt="Boîte PoP vintage ouverte";
   $("revealFlyingCartridge").innerHTML=`<img class="ejected-real-cartridge" src="assets/carts/cart-${String(g.id).padStart(3,"0")}.svg" alt="${g.name}">`;
   drawAllHandArt($("revealFlyingCartridge"));
   $("revealFlyingCartridge").classList.remove("launch");
   void $("revealFlyingCartridge").offsetWidth;
   $("revealFlyingCartridge").classList.add("launch");
   playMangaSound("boom");showMangaWord("BOOOOM !","boom-word");$("revealCaption").textContent="La cartouche jaillit de la boîte !";
 },1250);
 setTimeout(()=>{
   if(stale())return;
   const committed=true;
   if(!committed){
    boxOpeningLock=false;state.pendingOpening=null;localStorage.setItem("popNebulaState",JSON.stringify(state));
    $("revealCaption").textContent="L’ouverture n’a pas pu être validée. Ta boîte n’a pas été consommée.";
    $("revealContinue").style.display="block";updateUI();return;
   }
   $("boxReveal").classList.add("result");$("revealItems").innerHTML=`<div class="reveal-item reveal-single"><img class="revealed-real-cartridge" src="assets/carts/cart-${String(g.id).padStart(3,"0")}.svg" alt="${g.name}"><b>${g.name}</b><small>${g.family} · ${rarity[g.rarity].name}</small><p>${g.desc}</p></div>`;
   drawAllHandArt($("revealItems"));
   $("revealCaption").textContent="Voici la cartouche que tu as obtenue !";
   $("revealContinue").style.display="block";
   updateUI();
 },3400);
}
function closeBoxReveal(){
 if(state.pendingOpening&&!state.pendingOpening.committed){
  state.pendingOpening=null;localStorage.setItem("popNebulaState",JSON.stringify(state));
 }
 boxOpeningLock=false;pendingBoxDraw=null;
 updateUI();$("boxReveal").classList.remove("open");$("boxReveal").classList.remove("result");$("boxReveal").setAttribute("aria-hidden","true");
 $("revealBox").classList.remove("opened","shaking");$("revealBoxArt").src="assets/boxes/boite_pop_fermee.svg";$("revealBoxArt").alt="Boîte PoP vintage fermée";$("revealFlyingCartridge").classList.remove("launch");$("revealFlyingCartridge").innerHTML="";$("mangaSfx").innerHTML="";$("revealItems").innerHTML="";
 $("boîteInfo").textContent=TEST_UNLIMITED_BOXES?"Ouvertures illimitées · mode test":state.packs?`${state.packs} boîtes restantes · 1 cartouche par boîte`:"Plus de boîte disponible";
}
function buyPack(){if(state.coins<120)return toast("Pas assez de PoP’s.");state.coins-=120;state.packs+=5;persist();toast("5 boîtes ajoutées à ta réserve.")}
function buyGame(id){let g=games.find(x=>x.id===id),price=rarity[g.rarity].value;if(state.coins<price)return toast("Pas assez de PoP’s.");state.coins-=price;state.inventory[id]=(state.inventory[id]||0)+1;persist();renderShop();toast(g.name+" ajouté à ton album.")}
function createTrade(){let a=games.find(g=>g.id==$("tradeOffer").value),b=games.find(g=>g.id==$("tradeWant").value);if(!a||!b)return toast("Il te faut une cartouche pour proposer un échange.");if(a.id===b.id)return toast("Choisis deux jeux différents.");state.trades.unshift({offer:a.name,want:b.name});persist();renderTrades();toast("Proposition enregistrée localement.")}
let activeGame=null,player={x:260,y:150},targets=[],score=0,gameLoop=null;
const canvas=$("gameCanvas"),ctx=canvas.getContext("2d");
function startMiniGame(){if(gameLoop)cancelAnimationFrame(gameLoop);player={x:260,y:150};score=0;targets=Array.from({length:5},()=>({x:30+Math.random()*460,y:25+Math.random()*250,r:5+Math.random()*5}));function frame(){ctx.fillStyle="#080d1a";ctx.fillRect(0,0,520,300);for(let i=0;i<65;i++){ctx.fillStyle=i%4?"#5c4d80":"#e4d18f";ctx.globalAlpha=.3+(i%5)*.12;ctx.fillRect((i*83)%520,(i*47)%300,2,2)}ctx.globalAlpha=1;ctx.strokeStyle="#4c3a72";ctx.beginPath();ctx.arc(260,150,95,0,Math.PI*2);ctx.stroke();targets.forEach((t,i)=>{ctx.fillStyle="#d6b76e";ctx.beginPath();ctx.arc(t.x,t.y,t.r,0,Math.PI*2);ctx.fill();ctx.fillStyle="#9e70ed";ctx.beginPath();ctx.arc(t.x,t.y,t.r+4,0,Math.PI*2);ctx.stroke()});ctx.fillStyle="#c49aff";ctx.beginPath();ctx.moveTo(player.x,player.y-10);ctx.lineTo(player.x-9,player.y+9);ctx.lineTo(player.x+9,player.y+9);ctx.closePath();ctx.fill();ctx.fillStyle="#eee2ff";ctx.font="14px system-ui";ctx.fillText("ÉNERGIES : "+score,14,22);gameLoop=requestAnimationFrame(frame)}frame()}
function movePlayer(dir){if(!activeGame||realGame(activeGame))return;let d=10;if(dir==="up")player.y=Math.max(15,player.y-d);if(dir==="down")player.y=Math.min(285,player.y+d);if(dir==="left")player.x=Math.max(10,player.x-d);if(dir==="right")player.x=Math.min(510,player.x+d);targets=targets.filter(t=>{if(Math.hypot(t.x-player.x,t.y-player.y)<t.r+12){score++;return false}return true});if(!targets.length){targets=Array.from({length:5},()=>({x:30+Math.random()*460,y:25+Math.random()*250,r:6}));toast("Noyau récolté ! Score : "+score)}}
document.querySelectorAll("[data-move]").forEach(b=>{let timer;const start=()=>{movePlayer(b.dataset.move);timer=setInterval(()=>movePlayer(b.dataset.move),120)},stop=()=>clearInterval(timer);b.addEventListener("pointerdown",e=>{e.preventDefault();start()});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,stop))});
function gameAction(btn){if(!activeGame)return;if(realGame(activeGame)){pcGamePost({t:"act",btn:btn||"A"});return}toast("Action "+(btn||"A")+" · "+(games.find(g=>g.id===activeGame)?.name||"jeu"))}
function saveName(){state.name=$("playerName").value.trim();persist();toast("Pseudo enregistré sur cet appareil.")}
async function resetDemo(){if(await nbAsk("Effacer la partie sans compte enregistrée sur cet appareil ? Un compte, lui, n’est pas touché.")){localStorage.removeItem("popNebulaState");try{localStorage.removeItem("nebV11Local")}catch(e){}if(window.NB&&NB.refresh)setTimeout(()=>NB.refresh(),50);state={coins:500,inventory:{},packs:5,lastPack:0,trades:[],name:"",selectedBox:"vintage",pendingOpening:null};boxOpeningLock=false;pendingBoxDraw=null;activeGame=null;$("gameOverlay").style.display="grid";$("nowPlaying").textContent="Aucun jeu inséré.";persist();go("home")}}
function toast(msg){let n=document.querySelector(".notice");if(n)n.remove();n=document.createElement("div");n.className="notice";n.textContent=msg;document.body.appendChild(n);setTimeout(()=>n.remove(),2600)}
renderShop();updateUI();renderAlbum();renderDock();selectBoxVisualOnly();
drawAllHandArt();
requestAnimationFrame(()=>drawAllHandArt(document.getElementById("boxes")));
new MutationObserver(()=>drawAllHandArt()).observe(document.getElementById("app"),{childList:true,subtree:true});

/* ===== Aide premier lancement (parcours nouveau joueur) ===== */
(function(){
 function played(){try{return localStorage.getItem("nbPlayed")==="1"}catch(e){return false}}
 try{
  if(typeof startGame==="function"){const _s=startGame;window.startGame=startGame=function(id){try{localStorage.setItem("nbPlayed","1")}catch(e){}const t=document.getElementById("nbFirstTip");if(t)t.remove();return _s.apply(this,arguments)}}
 }catch(e){}
})();
