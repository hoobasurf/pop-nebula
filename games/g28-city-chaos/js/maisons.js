"use strict";
/* ARGENT + MAISONS (gardés sur l'appareil) */
const MZ=(()=>{const o={},sfx=n=>{try{PNM.sfx(n)}catch(e){}};
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let bank=ld("cc_bank",0),owned=ld("cc_homes",[]),home=ld("cc_home",-1);
o.bank=()=>bank;
const HOMES=(()=>{const c=[];for(let i=-10;i<10;i++)for(let j=-10;j<10;j++){const B=blk(i,j),di=Math.max(Math.abs(i+.5),Math.abs(j+.5));if(B||di<=6.4||(i>=7&&j>=7))continue;if(di<9&&hs(i*53+j*29+11)>.52)continue;if(!RS.has(i)||rbAt(i,j)||rbAt(i,j+1)||[2,-3].includes(i))continue;c.push([i,j])}
 const near=(x,z)=>c.slice().sort((a,b)=>Math.hypot(a[0]-x,a[1]-z)-Math.hypot(b[0]-x,b[1]-z))[0]||[0,0];
 const D=[["Petite maison du sud",300,2,8],["Maison du parc",800,-8,4],["Villa de l’est",1800,8,-4],["Manoir du nord",3500,-3,-8]].map(q=>{const p=near(q[2],q[3]),cx=p[0]*CELL+CELL/2,cz=p[1]*CELL+CELL/2,f=CELL-ROAD-8;return{n:q[0],c:q[1],x:cx-f/4,z:cz+f/4,h:17,sx:p[0]*CELL+5,sz:cz+f/4,a:0}});
 D.push({n:"Suite à Las Vegas",c:6000,x:IW.x0+230,z:IW.z1-70,h:124,sx:(IW.x0+IW.x1)/2-5,sz:IW.z1-70,a:Math.PI});return D})();
let signs=[];
const label=(t,bg,fg)=>{const c=document.createElement("canvas");c.width=256;c.height=96;const x=c.getContext("2d");x.fillStyle=bg;x.strokeStyle=fg;x.lineWidth=8;x.beginPath();x.rect(6,6,244,84);x.fill();x.stroke();x.fillStyle=fg;x.font="900 38px system-ui";x.textAlign="center";x.textBaseline="middle";x.fillText(t,128,50,226);return new T.CanvasTexture(c)};
o.mkSigns=()=>{signs.forEach(s=>scene.remove(s));signs=HOMES.map((h,i)=>{const own=owned.includes(i),s=new T.Sprite(new T.SpriteMaterial({map:own?label("CHEZ MOI","#1f9d55","#fff"):label("À VENDRE "+h.c+" €","#12082a","#ffd24d"),fog:false}));s.scale.set(16,6,1);s.position.set(h.x,h.h+6,h.z);scene.add(s);return s})};
o.signs=()=>{if(!signs.length)o.mkSigns();signs.forEach(s=>s.visible=!G.chaos&&Math.hypot(s.position.x-car.x,s.position.z-car.z)<330)};
o.homes=()=>{const row=(h,i)=>{const ow=owned.includes(i);return '<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;width:300px;max-width:86vw"><span style="font:800 15px system-ui;text-align:left">'+h.n+'</span><button data-h="'+i+'" '+(!ow&&bank<h.c?'disabled ':'')+'style="min-width:112px;padding:8px 10px;'+(ow?(home===i?'background:#1f9d55;border-color:#1f9d55;color:#fff':''):bank<h.c?'opacity:.45':'background:#ffd24d;border-color:#ffd24d')+'">'+(ow?(home===i?'Chez moi':'Y habiter'):h.c+' €')+'</button></div>'};
 const e=menuHTML('<h1>MES MAISONS</h1><p>Tu as <b>'+bank+' €</b>. Le butin du mode chaos sert à acheter.<br>En ville libre, tu démarres devant chez toi.</p>'+HOMES.map(row).join("")+'<button class="g" id="hB">Retour</button>');
 e.querySelector("#hB").onclick=showMenu;e.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{const i=+b.dataset.h;if(!owned.includes(i)){if(bank<HOMES[i].c)return;bank-=HOMES[i].c;owned.push(i);sv("cc_bank",bank);sv("cc_homes",owned);sfx("life")}home=i;sv("cc_home",home);signs.forEach(s=>scene.remove(s));signs=[];o.homes()})};
o.home=()=>home>=0&&owned.includes(home)&&HOMES[home];
o.gain=v=>{bank+=v;sv("cc_bank",bank);return bank};
return o})();
