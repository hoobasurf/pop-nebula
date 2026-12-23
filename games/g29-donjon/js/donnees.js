"use strict";
/* LE DONJON OUBLIÉ — palettes, dessins en pixels et plan des salles. Tout est dessiné en code. */
const T=16,RW=11,RH=9,HUD=16,W=RW*T,H=RH*T+HUD;
/* f sol, F sol foncé, w mur, W mur foncé, L mur clair, h/H vide-lave-eau, a accent, nu nuit (0 à 1) */
const ZONES=[
 {n:"Les Caves Humides",mu:"mystere",f:"#4a6a6e",F:"#3c575e",w:"#2f8f8a",W:"#174a55",L:"#7fe0c8",h:"#0d1a24",H:"#152a36",a:"#a6f08a",nu:.5},
 {n:"Les Mines d'Ambre",mu:"aventure",f:"#8a6540",F:"#745234",w:"#c98a35",W:"#6b3f1e",L:"#ffd27a",h:"#1d110b",H:"#2c1a10",a:"#ffe28a",nu:.52},
 {n:"La Tour du Vent",mu:"ciel",f:"#7a6fae",F:"#675c98",w:"#a88be6",W:"#4b3a86",L:"#e6d6ff",h:"#7cc4f2",H:"#a9ddff",a:"#ffffff",nu:.18},
 {n:"La Forge de Braise",mu:"chasse",f:"#5b3a44",F:"#4a2d38",w:"#a63a3a",W:"#551c28",L:"#ff8f5a",h:"#f2621f",H:"#ffc23d",a:"#ffd23d",nu:.4},
 {n:"Le Jardin d'Épines",mu:"foret",f:"#6d8a4a",F:"#5b773f",w:"#3f8f4a",W:"#1d4d33",L:"#a9e06a",h:"#1a2a1c",H:"#24402a",a:"#ff8fc0",nu:.34},
 {n:"Le Palais de Glace",mu:"neon",f:"#8fb4d6",F:"#7ba0c6",w:"#5a7fd0",W:"#2c3f8a",L:"#dff4ff",h:"#141a44",H:"#1f2a63",a:"#ffd86a",nu:.26},
 {n:"Le Grand Hall",mu:"mystere",f:"#6a5a80",F:"#594a6e",w:"#8a5fc0",W:"#3d2468",L:"#d9a8ff",h:"#120a20",H:"#1c1030",a:"#ffd86a",nu:.3}
];
const COL={k:"#160d22",w:"#fff6e4",r:"#f0405a",y:"#ffd23d",s:"#ffcfa0",a:"#c3cee6",A:"#76829f",b:"#4aa8ff",g:"#5fd66a",o:"#ff8a2a",p:"#c06aff"};
/* moitié gauche du dessin (l'autre moitié est le miroir) */
const HALF={
 heros:["........",".....kkk","...kk333","..k33111","..k31111",".k311222",".k31kkkk",".k3ksssk",".k3kskss","..kkssss","..kkyyyy",".k11kyyy",".k131kkk",".ks31111","..kk2222","...kkkkk"],
 herosDos:["........",".....kkk","...kk333","..k33111","..k31111",".k311111",".k311111",".k311112",".k311122","..k11222","..kkyyyy",".k111111",".k131111",".ks31111","..kk2222","...kkkkk"],
 gelee:["........",".....kkk","...kk333","..k33111",".k311111",".k311111","k311wk11","k311kk11","k1111111","k11111kk","k2111111",".k222222","..kkkkkk"],
 chauveA:["k.......","1k....k.","11k..k1k","111kkk11","2111111r",".2k1111k","..kk2111","....k2ww",".....kkk"],
 chauveB:["........","......k.",".....k1k","..kkkk11","kk11111r","k111111k","k11k2111","k1k.k2ww","kk...kkk"],
 squelette:["....kkkk","...kwwww","..kwwwww","..kwkkww","..kwkrww","..kwwwwk","...kwkwk","..kkkkkk",".kwwkwww",".kwkkwkw",".kkkkwww","....kwkw","...kwwkk","...kkkk."],
 archer:[".....kkk","...kk333","..k33111",".k311222",".k31kkkk",".k31kykk","..k31kkk",".kkk1222","k3k11111","k3k12111",".kk12111","..k22222","..kkkkkk"],
 fantome:["....kkkk","..kk3333",".k331111",".k1kk111","k11kr111","k1111111","k11111kk","k11111kk","k1111111","k2111211","k2k2k121",".k.k.k.k"],
 diablotin:["k.......","kk...kkk","k1k.k333",".k1kk111","..k11111","..k1yk11","..k1yk11","..k11111",".kk1kwkw","k31k1111","kkk22222","...k22kk","...kkk.."],
 chevalier:[".....kkr","...kkaaa","..kaaaaw","..kaaaaa","..kAkkkk","..kAkykk","..kaAAkk",".kkkaaaa","kaakAAAA","kaAkArrA","kkkkArrA","..kkAAAA","...kAAkk","...kkkk."],
 marchand:[".....kkk","...kk333","..k31111",".k311111",".k11kkkk",".k1kssss",".k1kksss",".k1kswww",".kk1wwww","k311kwww","k3111kww","k3111111","k2111111",".k222222","..kkkkkk"]
};
const SIDE={heros:["................",".....kkkkk......","...kk33333kk....","..k3311111kk....","..k31111111kk...",".k3111112222k...",".k31111kkkkkk...",".k3111kssskk....",".k3111ksskss....","..k11kksssss....","..kkkyyyyyk.....","...kk1yykk......","...k131111k.....","...k1311ssk.....","....k22222k.....",".....kkkkk......"]};
const PAL={heros:["#3f7bff","#264fb8","#8fc0ff"],gelee:["#4fd672","#2a9a58","#b8ffb0"],geleeR:["#ff7a5a","#c0394a","#ffd0a0"],chauve:["#8a5ad6","#55309a","#c8a0ff"],squelette:["#fff","#ccc","#fff"],archer:["#3f9a5a","#22603c","#8fe08a"],fantome:["#e6ecff","#a9b4e6","#ffffff"],diablotin:["#ff5a3a","#b0263a","#ffb05a"],chevalier:["#c3cee6","#76829f","#fff"],marchand:["#b0506a","#743050","#ff9ab0"]};

/* Objets trouvés sur les gardiens */
const ITEMS=[
 {id:"bombe",n:"LES BOMBES",t:"Pose-les avec B. Elles cassent les rochers et les murs fissurés."},
 {id:"disque",n:"LE DISQUE DE LUNE",t:"Lance-le avec B. Il étourdit, revient, et allume les cristaux de loin."},
 {id:"cape",n:"LA CAPE ÉCLAIR",t:"B pour foncer. Rien ne te touche, et tu passes au-dessus du vide."},
 {id:"feu",n:"LE BÂTON DE FEU",t:"B pour tirer. Il brûle les ronces et allume les torches."},
 {id:"glace",n:"LE SCEPTRE DE GLACE",t:"B pour tirer. Il gèle les monstres, et l'eau devient un chemin."}
];
/* . sol  # pilier  o pot  ~ vide  w eau  r rocher  x ronce  t torche  q cristal  ^ pics  c coffre  u escalier
   s gelée  b chauve-souris  k squelette  a archer  m lame  g fantôme  i diablotin  n chevalier
   k: ce qui ouvre les portes (e monstres, t torches, q cristaux)  c: K clé, Z clé du gardien, H cœur, $ pièces, S épée royale */
const DJ=[
 {rooms:{
  a:{p:[1,3],m:".........|.o.....o.|...s.....|....u....|.....s...|.o.....o.|........."},
  b:{p:[1,2],k:"e",m:".........|.#.....#.|..s...s..|.........|..s...s..|.#.....#.|........."},
  c:{p:[0,2],c:"K",m:"##.....##|#..b....#|.........|...c.....|.........|#....b..#|##.....##"},
  d:{p:[2,2],c:"$",m:"o.......o|...#.#...|.k..c....|...#.#...|......k..|...#.#...|o.......o"},
  e:{p:[1,1],m:".........|.^^...^^.|.^.b...^.|...^.^...|.^...b.^.|.^^...^^.|........."},
  f:{p:[2,1],k:"e",c:"Z",m:"o.......o|..k...k..|.........|....c....|.........|..k...k..|o.......o"},
  g:{p:[0,1],c:"$",m:".........|.oo...oo.|.o.....o.|....s....|.o..s..o.|.oo.c.oo.|........."},
  s:{p:[0,0],c:"H",m:"#.......#|..o...o..|.........|....c....|.........|..o...o..|#.......#"},
  x:{p:[1,0],boss:0,m:".........|.........|.........|.........|.........|.........|........."}},
  links:"a-b b-c b-d b-e:L e-f e-g g-s:C e-x:B"},
 {rooms:{
  a:{p:[2,3],m:"r.......r|...k.....|.........|....u....|.........|.....k...|r.......r"},
  b:{p:[1,3],c:"K",m:"rrr.k.rrr|rr.....rr|r..r.r..r|...rcr...|r..r.r..r|rr.....rr|rrr.k.rrr"},
  c:{p:[2,2],m:"..#...#..|.........|m.......m|.........|.........|..#.k.#..|........."},
  d:{p:[3,2],c:"K",m:"rr.....rr|r.......r|...rrr...|...rcr...|...rrr...|r..a.a..r|rr.....rr"},
  e:{p:[1,2],k:"e",m:"o...n...o|.........|.........|...#.#...|.........|.........|o...k...o"},
  f:{p:[1,1],m:".a.....a.|.#.....#.|.........|....^....|.........|.#.....#.|.a.....a."},
  g:{p:[2,1],m:"rrrr.rrrr|r..k.k..r|r.......r|.........|r.......r|r..k.k..r|rrrr.rrrr"},
  h:{p:[3,1],k:"e",c:"Z",m:"n.......n|..#...#..|.........|....c....|.........|..#...#..|o.......o"},
  s:{p:[0,2],c:"H",m:"#.......#|...ooo...|..o...o..|..o.c.o..|..o...o..|...ooo...|#.......#"},
  x:{p:[2,0],boss:1,m:".........|.........|.........|.........|.........|.........|........."}},
  links:"a-b:C a-c:L c-d:C c-e e-s:C e-f:L f-g g-h:C g-x:B"},
 {rooms:{
  a:{p:[1,4],m:".........|.~~...~~.|.~.....~.|....u....|.~..g..~.|.~~...~~.|........."},
  b:{p:[1,3],m:".........|.b.....b.|...~~~...|...~#~...|...~~~...|.b.....b.|........."},
  c:{p:[0,3],k:"q",c:"K",m:"~~~...~~~|~q~...~q~|~~~...~~~|....c....|~~~...~~~|~~~.g.~~~|~~~...~~~"},
  d:{p:[2,3],k:"e",m:"~.......~|..a...g..|.........|...~~~...|.........|..g...a..|~.......~"},
  e:{p:[2,2],c:"K",m:"~~.....~~|~.k...k.~|.........|...^c^...|.........|~.......~|~~..k..~~"},
  t:{p:[2,1],c:"H",m:"~...c...~|~.......~|~.......~|~~~~~~~~~|~~~~~~~~~|...o.o...|........."},
  f:{p:[1,2],m:".........|.n.....n.|...###...|...###...|...###...|.........|........."},
  g:{p:[0,2],k:"q",c:"Z",m:"q~.....~q|~~.....~~|..b...b..|....c....|.........|~~.....~~|q~.....~q"},
  h:{p:[1,1],m:"~~~...~~~|~a~...~a~|~~~...~~~|.........|~~~...~~~|~a~.g.~a~|~~~...~~~"},
  x:{p:[1,0],boss:2,m:".........|.........|.........|.........|.........|.........|........."}},
  links:"a-b b-c b-d d-e e-t b-f:L f-g f-h:L h-x:B"},
 {rooms:{
  a:{p:[0,3],m:"...~~....|...~~..i.|...~~....|.u.~~....|...~~....|...~~..i.|...~~...."},
  b:{p:[1,3],k:"e",m:"~.......~|..i...i..|.........|...~~~...|.........|..k...k..|~.......~"},
  c:{p:[2,3],c:"K",m:"...~~....|...~~..b.|.k.~~...#|...~~..c.|.k.~~...#|...~~..b.|...~~...."},
  d:{p:[1,2],m:"~~.....~~|~.......~|m.......m|.........|m.......m|~...i...~|~~.....~~"},
  e:{p:[2,2],c:"K",m:"~~~~~~~~~|~~~~~~~~~|..~~..~~.|..~~.c~~.|..~~..~~.|~~b~~~b~~|~~~~~~~~~"},
  f:{p:[0,2],k:"e",c:"Z",m:"n.......n|.~~...~~.|.........|....c....|.........|.~~...~~.|i.......i"},
  s:{p:[0,1],c:"H",m:"xxxxxxxxx|x...c...x|x.......x|xxxxxxxxx|xxxx.xxxx|...k.k...|........."},
  g:{p:[1,1],m:"~~~...~~~|~~~...~~~|~~~...~~~|~~~...~~~|~~~~~~~~~|~~~~~~~~~|~~~...~~~"},
  x:{p:[1,0],boss:3,m:".........|.........|.........|.........|.........|.........|........."}},
  links:"a-b b-c b-d:L d-e d-f f-s d-g:L g-x:B"},
 {rooms:{
  a:{p:[1,3],m:"x.......x|..x...x..|..s......|....u....|......s..|..x...x..|x.......x"},
  b:{p:[1,2],k:"t",m:"t.......t|.xx...xx.|.x.....x.|....s....|.x.....x.|.xx...xx.|t.......t"},
  c:{p:[0,2],c:"K",m:"xxxxxx...|xcx..xx..|x.xx..x..|xx..x....|x.xx..x..|xxx..xx..|xxxxxx..."},
  d:{p:[2,2],k:"e",m:"..x...x..|.k..k..k.|x.......x|.........|x.......x|.a.....a.|..x...x.."},
  e:{p:[2,1],k:"t",c:"K",m:"t..~~~..t|...~~~...|..g......|....c....|......g..|.........|t.......t"},
  f:{p:[1,1],m:".x.x.x.x.|x.x.x.x.x|.x.x.x.x.|....g....|.x.x.x.x.|x.x.x.x.x|.x.x.x.x."},
  g:{p:[0,1],k:"e",c:"Z",m:"n..x.x..n|.........|x.......x|....c....|x.......x|.........|i..x.x..i"},
  s:{p:[0,0],c:"H",m:"w...c...w|w.......w|wwwwwwwww|wwwwwwwww|wwwwwwwww|.........|........."},
  x:{p:[1,0],boss:4,m:".........|.........|.........|.........|.........|.........|........."}},
  links:"a-b b-c b-d d-e b-f:L f-g:L g-s f-x:B"},
 {rooms:{
  a:{p:[1,3],m:"wwwwwwwww|wwwwwwwww|wwwwwwwww|..k.u.k..|.........|..o...o..|........."},
  b:{p:[1,2],k:"e",m:"n.......n|..#...#..|.........|.........|.........|..#...#..|i.......i"},
  c:{p:[0,2],c:"K",m:"wwwwwwwww|wwwwwwwww|..c.wwww.|....wwww.|....wwww.|wwwwwwwww|wwwwwwwww"},
  d:{p:[2,2],k:"q",m:"q~~...~~q|~~.....~~|...g.g...|.........|.........|~~.....~~|q~~...~~q"},
  e:{p:[3,2],c:"K",m:"xxxx~~...|xxxx~~.i.|.x.x~~...|.x.x~~.c.|.x.x~~...|xxxx~~.i.|xxxx~~..."},
  f:{p:[2,1],k:"t",c:"Z",m:"t..www..t|.........|.k.....k.|....c....|.k.....k.|.........|t.......t"},
  g:{p:[1,1],m:"rrrwwwrrr|rrrwwwrrr|rrrwwwrrr|.........|rrr.n.rrr|rrr...rrr|rrr...rrr"},
  h:{p:[1,0],m:".a.^^^.a.|.........|.n.....n.|...^^^...|.........|.#.....#.|.#.....#."},
  s:{p:[0,1],k:"t",c:"S",m:"#.......#|.........|...t.t...|....c....|...t.t...|.........|#.......#"},
  x:{p:[2,0],boss:5,m:".........|.........|.........|.........|.........|.........|........."}},
  links:"a-b b-c b-d d-e d-f b-g:L g-s:C g-h:L h-x:B"},
 {rooms:{a:{p:[0,0],m:".........|.0..1..2.|.........|....f....|.........|.3..4..5.|.....$..."}},links:""}
];
const HUB=6,NBOSS=["ROI GELÉE","LE GOLEM D'AMBRE","L'ŒIL DU VIDE","LE VER DE BRAISE","LA REINE D'ÉPINES","LE ROI OUBLIÉ"];
const DIRS={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]},OPP={u:"d",d:"u",l:"r",r:"l"};
/* portes de chaque salle, déduites des positions */
DJ.forEach((z,zi)=>{for(const k in z.rooms){const r=z.rooms[k];r.id=k;r.z=zi;r.doors={};r.g=r.m.split("|")}
 z.links.split(" ").filter(Boolean).forEach(l=>{const[ab,ty]=l.split(":"),[a,b]=ab.split("-"),A=z.rooms[a],B=z.rooms[b],dx=B.p[0]-A.p[0],dy=B.p[1]-A.p[1],d=dx===1?"r":dx===-1?"l":dy===1?"d":"u";
  if(Math.abs(dx)+Math.abs(dy)!==1)throw Error("salles non voisines "+zi+l);
  const id=zi+ab;A.doors[d]={to:b,ty:ty||"D",id};B.doors[OPP[d]]={to:a,ty:ty||"D",id}})});
const NSALLES=DJ.reduce((n,z)=>n+Object.keys(z.rooms).length,0);
