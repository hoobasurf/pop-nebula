/* L'ENVOL : l'iPhone interdit tout son avant le premier toucher. La pièce posée attend donc un doigt (4 s au plus), puis : lancer, lasers, BOUM, vitesse lumière. Sons fabriqués ici, rien d'emprunté */
(function(){
/* k : contexte audio, t : départ. Renvoie le moment (en s) où la pièce retombe */
function sons(k,t,dest){var out=k.createDynamicsCompressor(),vol=k.createGain();vol.gain.value=.9;out.connect(vol);vol.connect(dest||k.destination);
var nb=k.createBuffer(1,k.sampleRate*2,k.sampleRate),d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
function os(ty,a,b,w,l,v,at){var o=k.createOscillator(),g=k.createGain();o.type=ty;o.frequency.setValueAtTime(a,t+w);o.frequency.exponentialRampToValueAtTime(b,t+w+l);g.gain.setValueAtTime(.0001,t+w);g.gain.linearRampToValueAtTime(v,t+w+(at||.006));g.gain.exponentialRampToValueAtTime(.0008,t+w+l);o.connect(g);g.connect(out);o.start(t+w);o.stop(t+w+l+.03);return o}
function br(ty,a,b,q,w,l,v,at){var s=k.createBufferSource(),f=k.createBiquadFilter(),g=k.createGain();s.buffer=nb;s.loop=true;f.type=ty;f.Q.value=q;f.frequency.setValueAtTime(a,t+w);f.frequency.exponentialRampToValueAtTime(b,t+w+l);g.gain.setValueAtTime(.0001,t+w);g.gain.linearRampToValueAtTime(v,t+w+(at||.01));g.gain.exponentialRampToValueAtTime(.0008,t+w+l);s.connect(f);f.connect(g);g.connect(out);s.start(t+w);s.stop(t+w+l+.03)}
/* le lancer : lame d'énergie qui vibre */
br("bandpass",350,3600,1.2,0,.5,.5,.12);[92,93.6,184].forEach(function(f,i){var o=os("sawtooth",f,f*1.7,0,.62,i<2?.16:.08,.05),l=k.createOscillator(),a=k.createGain();l.frequency.value=27;a.gain.value=9;l.connect(a);a.connect(o.frequency);l.start(t);l.stop(t+.65)});
/* lasers, avec leur écho */
[.1,.24,.38,.5].forEach(function(w,i){var h=2300-i*190;[0,.085,.17].forEach(function(e,j){var v=[.3,.1,.04][j];os("sawtooth",h,190,w+e,.15,v);os("sine",h*1.5,260,w+e,.12,v*.7)})});
/* PAF */
var P=.66;os("sine",170,30,P,.85,1.1);os("triangle",95,38,P,.4,.5);br("lowpass",3200,80,.7,P,.55,.95);[523,790,1444,2093].forEach(function(f,i){os("square",f,f*.985,P,.5-i*.07,.07)});
/* vitesse lumière : ça monte… et ça claque */
br("bandpass",180,7000,.9,P+.16,.62,.75,.5);os("sawtooth",48,760,P+.16,.6,.2,.45);os("sawtooth",50,790,P+.16,.6,.2,.45);os("sine",220,26,P+.78,1.5,1.1);br("lowpass",5200,60,.6,P+.78,1.5,.8);br("highpass",6500,1500,.8,P+.78,.5,.3);return P}
window.nbEnvolSons=sons;
window.nbEnvol=function(s,fini){var en=window.NBL==="en",e=document.createElement("div"),fait=0;e.setAttribute("data-nt","");e.textContent=en?"TAP!":"TOUCHE !";e.style.cssText="position:absolute;left:0;right:0;top:calc(50% + 150px);text-align:center;font:400 46px/1 PopTitre,Impact,sans-serif;color:#fff;-webkit-text-stroke:.14em #0a0316;paint-order:stroke fill;text-shadow:3px 4px 0 #ff2f7a;pointer-events:none";s.appendChild(e);e.animate([{transform:"skewX(-7deg) scale(.96)"},{transform:"skewX(-7deg) scale(1.1)"}],{duration:420,iterations:1/0,direction:"alternate",easing:"ease-in-out"});
var b=s.querySelector("i");if(b)b.style.visibility="hidden";var tm=setTimeout(function(){if(!fait){fait=1;e.remove();fini()}},4000);
s.onclick=function(){if(fait)return;fait=1;clearTimeout(tm);e.remove();var M=window.PNM,k=null;
try{if(!(M&&M.muted)){if(M&&M.init&&M.init())k=M.ctx;if(!k){var C=window.AudioContext||window.webkitAudioContext;k=new C()}var go=function(){sons(k,k.currentTime+.02)};if(k.state==="running")go();else{var g=0,f=function(){if(!g&&k.state==="running"){g=1;go()}};k.resume().then(f).catch(function(){});setTimeout(f,120)}}}catch(x){}
var pc=s.querySelector(".pc"),pi=s.querySelector(".pi"),n=s.querySelector(".on"),H=Math.min(innerHeight*.36,330);
pc.getAnimations&&pc.getAnimations().forEach(function(a){a.cancel()});
pc.animate([{transform:"none",easing:"cubic-bezier(.15,.7,.5,1)"},{transform:"translateY(-"+H+"px) rotateX(-900deg) rotateZ(12deg)",offset:.5,easing:"cubic-bezier(.5,0,.85,.3)"},{transform:"rotateX(-1800deg)"}],{duration:660,fill:"both"});
n&&n.animate([{opacity:1,transform:"scale(.5)"},{opacity:0,transform:"scale(4)"}],{duration:420,delay:660,easing:"ease-out"});
s.animate([{transform:"none"},{transform:"translateY(13px)"},{transform:"translateY(-8px)"},{transform:"translateY(4px)"},{transform:"none"}],{duration:230,delay:660});
/* les étoiles s'étirent */
var c=document.createElement("canvas"),w=c.width=innerWidth,h=c.height=innerHeight,x=c.getContext("2d"),E=[],t0=performance.now()+780,cx=w/2,cy=h/2-30,R=Math.hypot(w,h)/2;c.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none";s.insertBefore(c,s.firstChild);for(var i=0;i<130;i++)E.push([Math.random()*6.283,30+Math.random()*R*.8,.5+Math.random(),["#fff","#9fe8ff","#ffd978","#ff8ac4"][i%4]]);
s.style.boxShadow="0 0 0 40px #120833";(function d(){if(!c.isConnected)return;var t=(performance.now()-t0)/640;if(t>=0){x.clearRect(0,0,w,h);x.lineCap="round";E.forEach(function(q){var v=Math.pow(Math.min(t,1.2),2)*R*1.7*q[2],a=q[1]+v,z=q[1]+v*.25;x.strokeStyle=q[3];x.globalAlpha=Math.min(1,t*3);x.lineWidth=1.5+t*2.5;x.beginPath();x.moveTo(cx+Math.cos(q[0])*z,cy+Math.sin(q[0])*z);x.lineTo(cx+Math.cos(q[0])*a+1,cy+Math.sin(q[0])*a);x.stroke()})}requestAnimationFrame(d)})();
pi.animate([{transform:"none",opacity:1},{transform:"scale(.8)",opacity:1,offset:.45,easing:"cubic-bezier(.7,0,1,.5)"},{transform:"scale(7)",opacity:0}],{duration:640,delay:820,fill:"both"});var bb=s.querySelector("b");bb&&bb.animate([{opacity:1},{opacity:0,transform:"scale(1.6)"}],{duration:300,delay:1100,fill:"both"});
setTimeout(function(){var f=document.createElement("div");f.style.cssText="position:absolute;inset:0;background:#fff";s.appendChild(f);f.animate([{opacity:0},{opacity:.95}],{duration:130,fill:"both"});setTimeout(fini,130)},1360)}}})();
