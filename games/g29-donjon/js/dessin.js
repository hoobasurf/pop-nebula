"use strict";
/* Fabrique toutes les images au démarrage, pixel par pixel */
const mkc=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v;
const seedR=s=>()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
function whiten(c,col){const o=mkc(c.width,c.height),x=o.getContext("2d");x.drawImage(c,0,0);x.globalCompositeOperation="source-in";x.fillStyle=col||"#fff";x.fillRect(0,0,c.width,c.height);return o}
function flip(c){const o=mkc(c.width,c.height),x=o.getContext("2d");x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0);return o}
function pix(rows,pal){const w=rows[0].length,c=mkc(w,rows.length),x=c.getContext("2d");rows.forEach((l,j)=>[...l].forEach((ch,i)=>{if(ch===".")return;x.fillStyle=ch==="1"?pal[0]:ch==="2"?pal[1]:ch==="3"?pal[2]:COL[ch]||"#f0f";x.fillRect(i,j,1,1)}));return c}
const mir=rows=>rows.map(l=>l+[...l].reverse().join(""));
const pack=c=>({n:c,f:flip(c),w:whiten(c),i:whiten(c,"#a8e6ff"),fw:flip(whiten(c))});
/* contour sombre automatique autour d'une forme dessinée librement */
function forme(w,h,fn,out){const c=mkc(w,h),x=c.getContext("2d");fn({r:(a,b,u,v,k)=>{x.fillStyle=k;x.fillRect(a,b,u,v)},d:(a,b,r,k,sy)=>{x.fillStyle=k;sy=sy||1;for(let j=-Math.round(r*sy);j<=Math.round(r*sy);j++){const q=Math.floor(Math.sqrt(Math.max(0,r*r-(j/sy)*(j/sy)+r*.3)));x.fillRect(Math.round(a)-q,Math.round(b)+j,q*2+1,1)}},p:(a,b,k)=>{x.fillStyle=k;x.fillRect(a,b,1,1)}});
 const im=x.getImageData(0,0,w,h),D=im.data,al=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&D[(j*w+i)*4+3]>0,L=[];
 for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!al(i,j)&&(al(i-1,j)||al(i+1,j)||al(i,j-1)||al(i,j+1)))L.push([i,j]);
 x.fillStyle=out||COL.k;L.forEach(p=>x.fillRect(p[0],p[1],1,1));return c}
const S={};
(function(){
 S.heros={d:pack(pix(mir(HALF.heros),PAL.heros)),u:pack(pix(mir(HALF.herosDos),PAL.heros)),l:pack(pix(SIDE.heros,PAL.heros))};S.heros.r={n:S.heros.l.f,w:S.heros.l.fw,i:S.heros.l.i};
 [["s","gelee"],["bA","chauveA","chauve"],["bB","chauveB","chauve"],["k","squelette"],["a","archer"],["g","fantome"],["i","diablotin"],["n","chevalier"],["M","marchand"]].forEach(q=>S[q[0]]=pack(pix(mir(HALF[q[1]]),PAL[q[2]||q[1]])));
 S.m=pack(forme(18,18,o=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;o.r(Math.round(8+Math.cos(a)*7),Math.round(8+Math.sin(a)*7),2,2,"#e8eefc")}o.d(8.5,8.5,5,"#8d99b8");o.d(8,8,3,"#c3cee6");o.d(8.5,8.5,1.6,"#f0405a")}));
 /* objets */
 S.coeur=pack(pix([".kk.kk.","krrkrrk","krwrrrk","krrrrrk",".krrrk.","..krk..","...k..."],["","",""]));
 S.coeurV=pack(pix([".kk.kk.","k22k22k","k22222k","k22222k",".k222k.","..k2k..","...k..."],["","#4a3a5e",""]));
 S.coeurD=pack(pix([".kk.kk.","krrk22k","krwr22k","krrr22k",".krr2k.","..kr k..".replace(" ",""),"...k..."],["","#4a3a5e",""]));
 S.piece=pack(pix([".kkkk.","kyyyok","kywyok","kyyyok","kyyyok",".kkkk."],["","",""]));
 S.cle=pack(pix([".kkk....","kyyyk...","kykykkkk","kyyyyyyk","kyyykkyk",".kkk..kk"],["","",""]));
 S.cleB=pack(pix(["kkkkkk....","krrrrk....","krwkrkkkkk","krkkrrrrrk","krrrrkrkrk","kkkkkkkkkk"],["","",""]));
 S.potion=pack(forme(12,14,o=>{o.r(4,1,4,3,"#c08a5a");o.d(5.5,8,4,"#f0405a");o.r(3,6,2,2,"#ffb0b8")}));
 S.bombe=pack(forme(14,15,o=>{o.d(6,8,5,"#2f3a5e");o.r(3,5,2,3,"#8fa0d8");o.r(6,1,2,3,"#c08a5a");o.r(8,1,2,1,"#ffd23d")}));
 S.disque=pack(forme(13,13,o=>{o.d(6,6,5,"#ffe9a0");o.d(6,6,2.4,"#7a5cff");o.p(3,3,"#fff");o.p(4,3,"#fff")}));
 S.cape=pack(forme(14,15,o=>{o.r(4,1,6,2,"#ffd23d");for(let j=0;j<10;j++)o.r(4-Math.floor(j/3),3+j,6+Math.floor(j/3)*2,1,j%4===3?"#b8a020":"#ffe45a");o.r(6,5,2,3,"#fff");o.r(5,7,3,1,"#fff");o.r(6,8,1,3,"#fff")}));
 S.feu=pack(forme(15,16,o=>{for(let i=0;i<9;i++)o.r(2+i,13-i,2,2,"#a0623a");o.d(10.5,4,3,"#ff6a2a");o.d(10.5,4.4,1.5,"#ffe45a")}));
 S.glace=pack(forme(15,16,o=>{for(let i=0;i<9;i++)o.r(2+i,13-i,2,2,"#6a7fd0");o.r(10,1,2,8,"#bff2ff");o.r(7,4,8,2,"#bff2ff");o.r(10,4,2,2,"#fff")}));
 S.epee=pack(forme(16,16,o=>{for(let i=0;i<9;i++)o.r(5+i,9-i,2,2,i%3?"#eef4ff":"#c3cee6");o.r(2,8,3,2,"#ffd23d");o.r(5,11,2,3,"#ffd23d");o.r(2,12,2,2,"#a0623a")}));
 S.coeurG=pack(forme(16,15,o=>{o.d(4.5,5,3.4,"#f0405a");o.d(10.5,5,3.4,"#f0405a");for(let j=0;j<7;j++)o.r(1+j,6+j,14-j*2,1,"#f0405a");o.r(3,3,2,2,"#fff")}));
 /* gardiens */
 S.B=[
  forme(40,34,o=>{o.d(19.5,20,17,"#3fc46a",.72);o.d(19.5,18,15,"#5fe08a",.7);o.d(12,11,4,"#c8ffcf");o.r(11,17,5,7,"#160d22");o.r(24,17,5,7,"#160d22");o.r(12,18,2,2,"#fff");o.r(25,18,2,2,"#fff");o.r(15,27,10,2,"#160d22");o.r(12,2,16,5,"#ffd23d");o.r(12,0,3,3,"#ffd23d");o.r(18,0,4,3,"#ffd23d");o.r(25,0,3,3,"#ffd23d");o.r(19,3,2,2,"#f0405a")}),
  forme(42,40,o=>{o.r(10,5,22,28,"#c98a35");o.r(10,5,22,4,"#ffd27a");o.r(1,12,8,16,"#a96f28");o.r(33,12,8,16,"#a96f28");o.r(1,25,8,6,"#7d4d1c");o.r(33,25,8,6,"#7d4d1c");o.r(11,33,8,6,"#7d4d1c");o.r(23,33,8,6,"#7d4d1c");o.r(13,11,16,7,"#2a160c");o.r(15,13,4,3,"#ffe45a");o.r(23,13,4,3,"#ffe45a");o.d(21,25,4,"#ff8a2a");o.d(21,25,2,"#ffe9a0");o.r(12,20,3,2,"#8a5a22");o.r(28,28,3,2,"#8a5a22")}),
  forme(40,36,o=>{o.d(19.5,18,16,"#5a3fae");o.d(18,16,13,"#7a5cd6");o.d(19.5,18,10,"#fff6e4");o.d(19.5,18,6,"#f0405a");o.d(19.5,18,3,"#160d22");o.r(17,14,2,2,"#fff");[[4,4],[33,4],[2,28],[35,28]].forEach(q=>o.d(q[0],q[1],2.4,"#c8a0ff"))}),
  forme(34,32,o=>{o.d(16.5,16,13,"#d6452f");o.d(15,14,10,"#ff7a3d");o.r(3,1,4,8,"#ffe0a0");o.r(27,1,4,8,"#ffe0a0");o.r(8,12,6,5,"#ffe45a");o.r(20,12,6,5,"#ffe45a");o.r(11,13,2,4,"#160d22");o.r(21,13,2,4,"#160d22");o.r(8,22,18,4,"#160d22");for(let i=0;i<5;i++)o.r(9+i*4,22,2,2,"#fff")}),
  forme(44,40,o=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;o.d(21.5+Math.cos(a)*13,17+Math.sin(a)*12,6.4,i%2?"#ff6aa8":"#ff9ac8")}o.d(21.5,17,9,"#ffe45a");o.r(16,13,4,5,"#160d22");o.r(24,13,4,5,"#160d22");o.r(17,14,1,1,"#fff");o.r(25,14,1,1,"#fff");o.r(18,21,8,2,"#a03050");o.r(18,31,8,8,"#3f8f4a");o.r(10,34,24,5,"#2a6b3a")}),
  forme(36,42,o=>{for(let j=0;j<26;j++)o.r(9-Math.floor(j/4),14+j,18+Math.floor(j/4)*2,1,j%7===6?"#2a1a55":"#40297a");o.r(11,14,14,14,"#6a7fb8");o.r(11,14,14,3,"#c3cee6");o.r(17,17,2,11,"#ffd23d");o.d(17.5,9,7,"#eae4ff");o.r(13,8,3,3,"#160d22");o.r(20,8,3,3,"#160d22");o.r(14,9,1,1,"#7af0ff");o.r(21,9,1,1,"#7af0ff");o.r(15,13,6,1,"#160d22");o.r(10,1,16,4,"#ffd23d");[10,17,24].forEach(x=>o.r(x,0,2,2,"#ffd23d"));o.r(17,2,2,2,"#f0405a")})
 ].map(pack);
 S.oeilF=pack(forme(40,36,o=>{o.d(19.5,18,16,"#5a3fae");o.d(18,16,13,"#7a5cd6");o.d(19.5,18,10,"#9a80ea");o.r(10,18,20,2,"#2a1a55");[13,19,25].forEach(x=>o.r(x,20,2,2,"#2a1a55"));[[4,4],[33,4],[2,28],[35,28]].forEach(q=>o.d(q[0],q[1],2.4,"#c8a0ff"))}));
 S.anneau=pack(forme(22,20,o=>{o.d(10.5,9.5,8,"#a8331f");o.d(9.5,8.5,6,"#e85a30");o.r(8,2,5,3,"#ffb05a")}));
 S.bulbe=pack(forme(20,20,o=>{o.d(9.5,11,7,"#3f8f4a");o.d(8.5,10,5,"#6fd06a");o.r(8,1,3,5,"#ff6aa8");o.r(4,14,3,2,"#1d4d33");o.r(13,12,3,2,"#1d4d33")}));
})();
/* tuiles d'une zone */
const TU=[];
function tuiles(z){if(TU[z])return TU[z];const Z=ZONES[z],R=seedR(z*97+13),t={},one=fn=>{const c=mkc(T,T),x=c.getContext("2d");fn((a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a,b,w,h)},x);return c};
 t.f=[0,1,2,3].map(v=>one(r=>{r(0,0,16,16,Z.f);if(v===0){r(0,15,16,1,Z.F);r(15,0,1,16,Z.F)}else if(v===1){r(0,15,16,1,Z.F);r(15,0,1,16,Z.F);r(3,4,3,1,Z.F);r(6,5,1,3,Z.F)}else if(v===2){r(0,7,16,1,Z.F);r(7,0,1,7,Z.F);r(3,8,1,8,Z.F);r(0,15,16,1,Z.F)}else{r(0,15,16,1,Z.F);r(15,0,1,16,Z.F);for(let i=0;i<5;i++)r(R()*14|0,R()*13|0,2,1,Z.F)}}));
 t.wall=one(r=>{r(0,0,16,16,Z.w);r(0,0,16,2,Z.L);[[0,2],[8,2],[4,7],[12,7],[0,12],[8,12]].forEach(q=>r(q[0],q[1],1,5,Z.W));[6,11,15].forEach(y=>r(0,y,16,1,Z.W))});
 t.top=one(r=>{r(0,0,16,16,Z.W);r(1,1,14,14,Z.w);r(3,3,10,10,Z.W);r(5,5,6,6,Z.w)});
 t.pil=one(r=>{r(0,0,16,16,Z.W);r(1,0,14,10,Z.w);r(1,0,14,2,Z.L);r(1,0,2,10,Z.L);r(4,4,8,3,Z.W);r(1,11,14,4,Z.W);r(2,11,5,3,Z.w);r(9,11,5,3,Z.w)});
 t.pot=one(r=>{r(4,14,9,1,"#0004");r(4,2,8,2,"#ffcf9a");r(3,4,10,9,"#c8683a");r(3,4,2,8,"#ef9a5e");r(12,5,1,7,"#8a3a20");r(5,13,6,1,"#8a3a20");r(3,7,10,1,"#ffe0a0");r(5,3,6,1,"#4a2014")});
 t.roc=one(r=>{r(1,5,14,9,"#5a5470");r(3,2,10,12,"#6e6888");r(4,3,6,4,"#a09ac0");r(2,6,3,4,"#8a84a8");r(8,6,1,3,"#2c2740");r(9,8,3,1,"#2c2740");r(6,9,1,4,"#2c2740");r(2,14,12,1,"#2c2740")});
 t.ronce=one(r=>{r(2,3,12,11,"#1d5a34");r(4,2,8,12,"#2f8f46");[[3,5],[8,3],[11,7],[5,10],[9,11]].forEach(q=>{r(q[0],q[1],3,3,"#6fd06a");r(q[0]+1,q[1]+1,1,1,"#ff6aa8")});r(1,8,1,1,"#c8ffcf");r(14,5,1,1,"#c8ffcf");r(7,1,1,1,"#c8ffcf")});
 t.torche=on=>one(r=>{r(5,9,6,6,"#3a2a4a");r(6,8,4,6,"#7a6a90");r(4,7,8,2,"#a090b8");if(on){r(5,2,6,5,"#ff8a2a");r(6,0,3,6,"#ffd23d");r(7,3,2,3,"#fff6e4")}else r(6,5,4,2,"#2c2038")});t.t0=t.torche(0);t.t1=t.torche(1);
 t.q=on=>one(r=>{r(4,12,8,3,"#4a3a6a");const a=on?"#fff6a0":"#7a5cff",b=on?"#ffd23d":"#4a2fb0",c="#fff";r(6,1,4,11,a);r(4,4,8,6,a);r(9,3,2,8,b);r(6,3,1,5,c);r(5,5,1,2,c)});t.q0=t.q(0);t.q1=t.q(1);
 t.pic=on=>one(r=>{r(1,1,14,14,Z.F);[[3,3],[10,3],[3,10],[10,10]].forEach(q=>{if(on){r(q[0]+1,q[1]-2,1,5,"#fff");r(q[0],q[1],3,3,"#c3cee6");r(q[0]+2,q[1],1,3,"#76829f")}else r(q[0],q[1]+1,3,1,"#160d22")})});t.p0=t.pic(0);t.p1=t.pic(1);
 t.cof=on=>one(r=>{r(1,3,14,12,"#160d22");r(2,4,12,10,"#a0582a");r(2,4,12,3,on?"#3a1a10":"#d6863f");r(2,8,12,1,"#160d22");r(7,7,2,4,"#ffd23d");r(3,4,1,10,"#ffd23d");r(12,4,1,10,"#ffd23d")});t.c0=t.cof(0);t.c1=t.cof(1);
 t.esc=one(r=>{r(0,0,16,16,"#0c0716");for(let i=0;i<5;i++){r(1+i,1+i*3,14-i*2,2,i<2?Z.L:Z.w)}});
 t.font=one(r=>{r(1,4,14,10,"#76829f");r(2,3,12,9,"#c3cee6");r(3,5,10,6,"#4aa8ff");r(5,6,3,1,"#dff4ff");r(9,8,3,1,"#dff4ff");r(7,0,2,7,"#dff4ff")});
 t.glace=one(r=>{r(0,0,16,16,"#bfeaff");r(0,15,16,1,"#7ab8e0");r(15,0,1,16,"#7ab8e0");r(3,3,4,1,"#fff");r(2,4,2,1,"#fff");r(9,10,4,1,"#fff")});
 return TU[z]=t}
