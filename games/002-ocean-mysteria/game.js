(()=>{const c=document.getElementById('scene'),x=c.getContext('2d'),$=id=>document.getElementById(id);let running=false,score=0,oxygen=100,level=1,player={x:95,y:230},pearls=[],jellies=[],bubbles=[],tick=0,last=0,raf=0;
function rand(a,b){return a+Math.random()*(b-a)}
function spawn(){pearls=Array.from({length:8+level*2},()=>({x:rand(170,690),y:rand(55,420),r:rand(7,11),got:false,phase:rand(0,6)}));jellies=Array.from({length:3+level},()=>({x:rand(210,690),y:rand(70,410),r:rand(15,23),phase:rand(0,6),speed:rand(.7,1.3)}));bubbles=Array.from({length:5},()=>({x:rand(170,700),y:rand(70,420),r:rand(5,9),got:false}));}
function draw(){tick++;const T=tick/60,c=x;c.save();c.scale(4,4);
ART.fillBG(c,180,115,['#2aa0c8','#0c6a98','#06406a','#031e3c']);
for(let i=0;i<4;i++){c.save();c.globalAlpha=.07;c.fillStyle='#fff';c.beginPath();const bx=30+i*48+Math.sin(T*.4+i)*6;c.moveTo(bx,0);c.lineTo(bx+14,0);c.lineTo(bx+34,115);c.lineTo(bx+6,115);c.fill();c.restore()}
for(let i=0;i<28;i++){let bx=((i*97+tick*.28)%760)/4,by=((i*61+Math.sin(tick*.02+i)*14)%460)/4;ART.ell(c,bx,by,.5+(i%3)*.3,.5+(i%3)*.3,'rgba(190,245,250,.3)')}
ART.hills(c,104,3,'#0e5a78',2,.05);
for(let i=0;i<7;i++){const bx=(i*115-20)/4+14,col=['#ff7aa8','#ffb04a','#b07aff'][i%3];c.strokeStyle='#0a3a52';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(bx,115);c.quadraticCurveTo(bx+Math.sin(T+i)*3,106,bx+Math.sin(T+i)*5,98);c.stroke();c.strokeStyle=col;c.lineWidth=1.6;c.stroke();ART.ell(c,bx+Math.sin(T+i)*5,98,1.6,1.6,col,'#0a3a52',.4)}
pearls.forEach(p=>{if(p.got)return;let py=(p.y+Math.sin(tick*.04+p.phase)*4)/4,px=p.x/4,r=p.r/4*1.15;ART.glow(c,px,py,r*3,'rgba(255,240,170,A)',.5);ART.ell(c,px,py,r,r,ART.rg(c,px-r*.3,py-r*.3,0,r*1.2,['#ffffff','#ffe9a6','#e8b84a']),'#9a6a10',.4);ART.ell(c,px-r*.35,py-r*.4,r*.28,r*.2,'#fff')});
bubbles.forEach(b=>{if(b.got)return;const bx=b.x/4,by=(b.y+Math.sin(tick*.03)*5)/4,r=b.r/4*1.2;ART.ell(c,bx,by,r,r,'rgba(160,230,255,.35)','#c8f4ff',.5);ART.ell(c,bx-r*.35,by-r*.35,r*.25,r*.18,'rgba(255,255,255,.9)')});
jellies.forEach(j=>{j.x+=Math.sin(tick*.015+j.phase)*j.speed;j.y+=Math.cos(tick*.018+j.phase)*.55;const jx=j.x/4,jy=j.y/4,r=j.r/4,w=Math.sin(T*4+j.phase);c.save();c.translate(jx,jy);ART.glow(c,0,2,r*2.6,'rgba(210,120,255,A)',.35);c.strokeStyle='rgba(230,150,255,.8)';c.lineWidth=.7;c.lineCap='round';for(let k=0;k<4;k++){const xx=-r*.7+k*r*.47;c.beginPath();c.moveTo(xx,0);c.quadraticCurveTo(xx+w*1.4,r*1.2,xx-w*1.2,r*2.4);c.stroke()}
c.beginPath();c.moveTo(-r,0);c.bezierCurveTo(-r,-r*1.5,r,-r*1.5,r,0);c.quadraticCurveTo(0,r*.5+w*.3,-r,0);c.fillStyle=ART.lg(c,0,-r*1.4,0,r*.5,['rgba(240,170,255,.95)','rgba(170,90,230,.9)']);c.fill();c.lineWidth=.6;c.strokeStyle='#5a1a8a';c.stroke();ART.ell(c,-r*.35,-r*.8,r*.3,r*.15,'rgba(255,255,255,.6)',null,0,-.5);ART.eye(c,-r*.35,-r*.25,r*.2,0);ART.eye(c,r*.35,-r*.25,r*.2,0);c.restore()});
/* plongeur */c.save();c.translate(player.x/4,player.y/4);const sw=Math.sin(T*6);ART.glow(c,0,0,14,'rgba(255,255,160,A)',.12);
c.strokeStyle='#5a3a1a';c.lineWidth=.5;
ART.poly(c,[[-6,-1],[-12,-3+sw*1.5],[-12,3+sw*1.5],[-6,1.2]],'#ff9a3a','#7a3a0a',.45);
ART.rr(c,-6.4,-2.6,3.2,5.2,1.4,'#7ac0e0','#1a4a6a',.5);
ART.ell(c,0,0,5.6,4.2,ART.lg(c,0,-4,0,4,['#ffcf4a','#e8981a']),'#6a3a00',.55);
ART.ell(c,2.6,-.4,3.4,2.8,ART.lg(c,0,-3,0,2,['#d8fbff','#6ac0e8']),'#1a4a6a',.5);ART.ell(c,1.6,-1.2,.9,.6,'rgba(255,255,255,.9)');ART.eye(c,3.4,-.3,.9,.6);
ART.ell(c,1,3.2,3.6,1.6,'#ff6a3a','#6a1a08',.4);
for(let k=0;k<2;k++)ART.ell(c,-8-((T*10+k*4)%8),-2+k*3+Math.sin(T*5+k)*1,.7,.7,'rgba(220,250,255,.6)');
c.restore();
c.restore();
$('score').textContent=score;$('oxygen').textContent=Math.ceil(oxygen)+'%';$('level').textContent=level;}
function finish(win){try{parent.postMessage({t:'over',score:score,win:!!win},'*')}catch(e){}running=false;cancelAnimationFrame(raf);$('overlay').classList.remove('hidden');$('messageTitle').textContent=win?'NIVEAU TERMINÉ !':'PLUS D’OXYGÈNE';$('message').textContent=win?`Tu as retrouvé ${score} perles. Les profondeurs suivantes t’attendent.`:`Tu as récupéré ${score} perles. Recharge tes bouteilles et retente la plongée.`;$('start').textContent=win?'NIVEAU SUIVANT':'RECOMMENCER';}
function loop(t){if(!running)return;let dt=Math.min(40,t-last||16);last=t;oxygen-=dt*(.0035+level*.0004)*(/legend=1/.test(location.search)?1.7:1);if(oxygen<=0){oxygen=0;draw();finish(false);return}jellies.forEach(j=>{if(Math.hypot(j.x-player.x,j.y-player.y)<j.r+12){oxygen-=.18}});pearls.forEach(p=>{if(!p.got&&Math.hypot(p.x-player.x,p.y-player.y)<p.r+15){p.got=true;score++;if(score>0&&score%8===0){level++;oxygen=Math.min(100,oxygen+28);spawn()}}});bubbles.forEach(b=>{if(!b.got&&Math.hypot(b.x-player.x,b.y-player.y)<b.r+14){b.got=true;oxygen=Math.min(100,oxygen+12)}});draw();raf=requestAnimationFrame(loop)}
function start(){score=0;oxygen=100;level=1;player={x:95,y:230};spawn();$('overlay').classList.add('hidden');running=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function move(d){if(!running)return;let v=13;if(d==='up')player.y=Math.max(24,player.y-v);if(d==='down')player.y=Math.min(436,player.y+v);if(d==='left')player.x=Math.max(24,player.x-v);if(d==='right')player.x=Math.min(696,player.x+v);draw()}
document.querySelectorAll('[data-dir]').forEach(b=>{let timer;const d=b.dataset.dir;const down=e=>{e.preventDefault();move(d);timer=setInterval(()=>move(d),95)},up=()=>clearInterval(timer);b.addEventListener('pointerdown',down);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,up))});
$('surface').onclick=()=>{if(running){oxygen=Math.min(100,oxygen+8);player.y=Math.max(30,player.y-45)}};$('start').onclick=start;draw();
/* ---- Mode console : le jeu s'affiche dans l'écran de la console PoP et se pilote avec sa croix / ses boutons ---- */
if(/[?&]console=1/.test(location.search)){document.documentElement.classList.add('console-mode');$('message').innerHTML='Ramasse <b>8 perles</b>, évite les méduses.<br>Croix = bouger · <b>A</b> = remonter / plonger';}
const holdT={};let pausedByParent=false;
function holdDir(d,on){clearInterval(holdT[d]);holdT[d]=0;if(on){move(d);holdT[d]=setInterval(()=>move(d),95)}}
function releaseAll(){['up','down','left','right'].forEach(d=>holdDir(d,false))}
function act(){if(running){$('surface').click()}else if(!$('overlay').classList.contains('hidden')){start()}}
window.addEventListener('message',e=>{if(e.source!==window.parent)return;const m=e.data;if(!m||typeof m!=='object')return;
 if(m.t==='dir')holdDir(m.dir,!!m.down);
 else if(m.t==='act')act();
 else if(m.t==='visible'){
  if(!m.v){if(running){pausedByParent=true;running=false;cancelAnimationFrame(raf)}releaseAll()}
  else if(pausedByParent){pausedByParent=false;running=true;last=performance.now();raf=requestAnimationFrame(loop)}
 }});
const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'};
window.addEventListener('keydown',e=>{if(e.repeat)return;if(KEYS[e.key]){e.preventDefault();holdDir(KEYS[e.key],true)}else if(e.key===' '||e.key==='Enter'){e.preventDefault();act()}});
window.addEventListener('keyup',e=>{if(KEYS[e.key])holdDir(KEYS[e.key],false)});
window.addEventListener('blur',releaseAll);
})();