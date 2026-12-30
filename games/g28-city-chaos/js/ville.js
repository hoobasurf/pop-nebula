"use strict";
function initGL(){
 const c2=document.getElementById("cv");if(!c2||!T)return false;wrapEl=c2.parentNode;
 cvs3=document.createElement("canvas");cvs3.width=mobile?480:576;cvs3.height=mobile?306:368;cvs3.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;z-index:0";wrapEl.insertBefore(cvs3,c2);c2.style.position="relative";c2.style.zIndex="1";
 ren=new T.WebGLRenderer({canvas:cvs3,antialias:!mobile,alpha:false,powerPreference:"high-performance"});ren.setPixelRatio(1);ren.setSize(cvs3.width,cvs3.height,false);
 scene=new T.Scene();scene.background=new T.Color("#5b3a8e");scene.fog=new T.Fog("#d6bcc0",130,420);cam=new T.PerspectiveCamera(62,720/460,1,1800);
 const hemi=new T.HemisphereLight("#fff4ea","#8f8c9a",1.8);window.NB_HEMI=hemi;scene.add(hemi);const sun=new T.DirectionalLight("#ffe9c0",1.7);window.NB_SUN=sun;sun.position.set(-60,120,40);scene.add(sun);
 
 /* mer, ponts, îles */
 {const sea=new T.Mesh(new T.PlaneGeometry(7000,7000),new T.MeshLambertMaterial({color:"#2f6fb0"}));sea.rotation.x=-Math.PI/2;sea.position.y=-.9;scene.add(sea);{const bs=new T.Mesh(new T.PlaneGeometry((LIM+10)*2,(LIM+10)*2),new T.MeshBasicMaterial({color:"#77757f"}));bs.rotation.x=-Math.PI/2;bs.position.y=-.3;scene.add(bs)}
 const slab=(x0,x1,z0,z1,col,y,h)=>{const m=box(x1-x0,h,z1-z0,col);m.position.set((x0+x1)/2,y,(z0+z1)/2);scene.add(m);return m};
 const bridge=(x0,x1,z0,z1)=>{slab(x0,x1,z0,z1,"#8e8c94",-.3,.6);const L=Math.max(x1-x0,z1-z0),alongX=(x1-x0)>(z1-z0);for(let t=0;t<=L;t+=40){const px=alongX?x0+t:(x0+x1)/2,pz=alongX?(z0+z1)/2:z0+t;const p=box(alongX?4:(x1-x0)*.8,9,alongX?(z1-z0)*.8:4,"#6c6a72");p.position.set(px,-4.8,pz);scene.add(p)}
  if(alongX){slab(x0,x1,z0,z0+.8,"#c9c6d0",.7,1.4);slab(x0,x1,z1-.8,z1,"#c9c6d0",.7,1.4)}else{slab(x0,x0+.8,z0,z1,"#c9c6d0",.7,1.4);slab(x1-.8,x1,z0,z1,"#c9c6d0",.7,1.4)}};
 bridge(LIM-2,LIM+262,-11,11);bridge(-11,11,-BNZ-2,-LIM+2);bridge(-11,11,LIM-2,LIM+262);bridge(-LIM-262,-LIM+2,-11,11);
 const isle=(x0,x1,z0,z1)=>{slab(x0-6,x1+6,z0-6,z1+6,"#d8c690",-.5,.9);slab(x0,x1,z0,z1,"#6aa356",-.4,.8)};
 isle(IE.x0,IE.x1,IE.z0,IE.z1);isle(IN.x0,IN.x1,IN.z0,IN.z1);isle(IS.x0,IS.x1,IS.z0,IS.z1);
 /* ===== monuments en code : pont rouge, statue, tour ===== */
 {const MC={};const mat=c=>MC[c]||(MC[c]=new T.MeshLambertMaterial({color:c}));
  const bm=(g,w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);g.add(m);return m};
  const beam=(g,ax,ay,az,bx,by,bz,t,c)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,L=Math.hypot(dx,dy,dz);if(L<.01)return;const m=new T.Mesh(new T.BoxGeometry(t,t,L),mat(c));m.position.set((ax+bx)/2,(ay+by)/2,(az+bz)/2);m.rotation.order="YXZ";m.rotation.y=Math.atan2(dx,dz);m.rotation.x=-Math.asin(dy/L);g.add(m)};
  const mk=(cx,cz,r)=>{const g=new T.Group();scene.add(g);(window.CULL=window.CULL||[]).push({g,x:cx,z:cz,r});return g};
  /* PONT ROUGE (type suspendu) sur le pont nord */
  {const g=mk(0,-LIM-110,820),RED="#c0392b",RED2="#d94a32",Za=-LIM-50,Zb=-LIM-170,H=95;
   [Za,Zb].forEach(z=>{[-14,14].forEach(x=>bm(g,4.4,H,4.4,RED,x,H/2,z));[38,64,90].forEach(y=>bm(g,32,3.6,3.2,RED2,0,y,z));beam(g,-14,0,z,14,H*.4,z,1.4,RED2);beam(g,14,0,z,-14,H*.4,z,1.4,RED2)});
   [-12.5,12.5].forEach(x=>{bm(g,1.2,3,LIM_B(),RED,x,2.2,-LIM-110);
    const cab=(za,zb,f)=>{let pz=za,py=f(0);for(let k=1;k<=14;k++){const t=k/14,z=za+(zb-za)*t,y=f(t);beam(g,x*1.1,py,pz,x*1.1,y,z,.9,RED);pz=z;py=y}};
    cab(Za,Zb,t=>8+(H-6-8)*Math.pow(2*t-1,2));cab(-LIM,Za,t=>3+(H-8)*Math.pow(t,1.7));cab(Zb,-BNZ,t=>H-3-(H-8)*Math.pow(t,.6));
    for(let z=Zb+9;z<Za-5;z+=9){const t=(z-Za)/(Zb-Za),y=8+(H-14)*Math.pow(2*t-1,2);beam(g,x*1.1,3,z,x*1.1,y,z,.35,"#e8d2c8")}});
   function LIM_B(){return BNZ-LIM}}
  /* STATUE (grande dame verte sur piédestal) au centre de l'île nord */
  {const SX=0,SZ=-(BNZ+110),g=mk(SX,SZ,1000),K=2.4,ST="#a9a59c",GR="#62b9a3",GD="#4fa08b";
   for(let k=PR.length-1;k>=0;k--)if(Math.hypot(PR[k].x-SX,PR[k].z-SZ)<40)PR.splice(k,1);
   bm(g,40,5,40,ST,SX,2.5,SZ);bm(g,30,22,30,"#bdb8ad",SX,16,SZ);bm(g,34,4,34,ST,SX,29,SZ);bm(g,22,5,22,"#b3aea3",SX,33,SZ);
   const NB0=g.children.length;
   const y0=35.5;bm(g,13,26,10,GR,SX,y0+13,SZ);bm(g,16,12,12,GD,SX,y0+6,SZ);bm(g,9,10,8,GR,SX,y0+31,SZ);
   const hd=new T.Mesh(new T.SphereGeometry(3.4,10,8),mat(GR));hd.position.set(SX,y0+39,SZ);g.add(hd);
   for(let k=0;k<7;k++){const a=-1.2+k*.4;beam(g,SX+Math.sin(a)*2.5,y0+41,SZ-Math.cos(a)*2.5+2.4,SX+Math.sin(a)*8,y0+42+Math.cos(a*2)*1.5,SZ-Math.cos(a)*8+2.4+3,.9,GD)}
   beam(g,SX+4,y0+34,SZ,SX+7,y0+60,SZ,3,GR);const fl=new T.Mesh(new T.SphereGeometry(3.2,8,6),new T.MeshBasicMaterial({color:"#ffd34d"}));fl.position.set(SX+7.5,y0+64,SZ);g.add(fl);bm(g,6,2,6,"#d9a21d",SX+7,y0+60.5,SZ);
   bm(g,3,9,7,GD,SX-8,y0+27,SZ+2);bm(g,1.6,10,6,"#52a892",SX-9.5,y0+27,SZ+4);
   const NB1=g.children.length;
   getM(CITY+"liberty/statue.glb",o=>{try{const m=fitTo(o,72,"y"),w=new T.Group();m.traverse(q=>{if(q.material){q.material.vertexColors=false;if(q.material.color)q.material.color.setHex(0x62b9a3);if(q.material.emissive)q.material.emissive.setHex(0x0c1f1a)}});w.add(m);w.position.set(SX,35.5,SZ);w.rotation.y=Math.PI;g.add(w);for(let k=NB0;k<NB1;k++)g.children[k].visible=false;window.NBstat=w}catch(e){window.NBerr=String(e)}});
   g.scale.set(K,K,K);g.position.set(SX*(1-K),0,SZ*(1-K));builds.push({x0:SX-21*K,x1:SX+21*K,z0:SZ-21*K,z1:SZ+21*K,h:80})}
  /* TOUR EIFFEL au centre de l'île sud */
  {const EX=0,EZ=(IS.z0+IS.z1)/2,g=mk(EX,EZ,900),IR="#7b6a58",IR2="#8e7b66";
   for(let k=PR.length-1;k>=0;k--)if(Math.hypot(PR[k].x-EX,PR[k].z-EZ)<75)PR.splice(k,1);
   const Y=[0,40,80,120,160,200,245,290,330],W=[56,43,32,23,16,11,6.5,3.4,1.6],Q=[[-1,-1],[1,-1],[1,1],[-1,1]];
   for(let k=0;k<Y.length-1;k++){Q.forEach((q,i)=>{const n=Q[(i+1)%4];beam(g,EX+q[0]*W[k],Y[k],EZ+q[1]*W[k],EX+q[0]*W[k+1],Y[k+1],EZ+q[1]*W[k+1],k<3?3.4:2.4,IR);
     beam(g,EX+q[0]*W[k+1],Y[k+1],EZ+q[1]*W[k+1],EX+n[0]*W[k+1],Y[k+1],EZ+n[1]*W[k+1],1.5,IR2);
     if(k<6)beam(g,EX+q[0]*W[k],Y[k],EZ+q[1]*W[k],EX+n[0]*W[k+1],Y[k+1],EZ+n[1]*W[k+1],1.1,IR2)})}
   [[0,-1],[1,0],[0,1],[-1,0]].forEach(d=>{const x=d[0]?d[0]*W[0]:0,z=d[1]?d[1]*W[0]:0,ex=d[0]?0:1,ez=d[1]?0:1;beam(g,EX+x-ex*W[0],0,EZ+z-ez*W[0],EX+x-ex*14,22,EZ+z-ez*14,3,IR);beam(g,EX+x-ex*14,22,EZ+z-ez*14,EX+x+ex*14,22,EZ+z+ez*14,3,IR);beam(g,EX+x+ex*14,22,EZ+z+ez*14,EX+x+ex*W[0],0,EZ+z+ez*W[0],3,IR)});
   bm(g,52,3,52,IR2,EX,60,EZ);bm(g,34,3,34,IR2,EX,122,EZ);bm(g,14,6,14,IR2,EX,270,EZ);bm(g,5,5,5,"#6a5c4d",EX,292,EZ);
   const an=new T.Mesh(new T.CylinderGeometry(.4,.9,26,6),mat("#555"));an.position.set(EX,337,EZ);g.add(an);
   builds.push({x0:EX-60,x1:EX-48,z0:EZ-60,z1:EZ-48,h:20},{x0:EX+48,x1:EX+60,z0:EZ-60,z1:EZ-48,h:20},{x0:EX+48,x1:EX+60,z0:EZ+48,z1:EZ+60,h:20},{x0:EX-60,x1:EX-48,z0:EZ+48,z1:EZ+60,h:20})}
   getM(CITY+"eiffel/scene.gltf",o0=>{try{const o=o0.clone(true),rm=[];o.traverse(n=>{if(n.isMesh&&n.material&&/^(FrontColor|Google_Earth_Snapshot1|Google_Earth_Snapshot1_1)$/.test(n.material.name))rm.push(n)});rm.forEach(n=>n.parent&&n.parent.remove(n));const m=fitTo(o,330,"y"),mg=new T.Group();mg.add(m);const EZ2=(IS.z0+IS.z1)/2;mg.position.set(0,0,EZ2);scene.add(mg);const cu=CULL.find(c=>c.x===0&&Math.abs(c.z-EZ2)<1);if(cu){cu.g.visible=false;cu.g=mg;cu.r=mobile?600:900}{const bb=bbox(mg),hx=Math.max(20,(bb.mx[0]-bb.mn[0])/2*.9),hz=Math.max(20,(bb.mx[2]-bb.mn[2])/2*.9);{const lw=Math.min(hx,hz)*.2;[-1,1].forEach(sx=>[-1,1].forEach(sz=>{const xc=sx*(hx-lw),zc=EZ2+sz*(hz-lw);builds.push({x0:xc-lw,x1:xc+lw,z0:zc-lw,z1:zc+lw,h:bb.mx[1]-6})}))}window.NBeifc=[hx,hz]}window.NBeif=mg}catch(e){window.NBerr=String(e)}})
 }
 /* ===== LAS VEGAS DE NUIT (île du désert, tout en code) ===== */
 {isle(IW.x0,IW.x1,IW.z0,IW.z1);const sandM=slab(IW.x0,IW.x1,IW.z0,IW.z1,"#c79a58",-.35,.8);
  const MC={},mat=c=>MC[c]||(MC[c]=new T.MeshLambertMaterial({color:c})),bas=c=>MC["b"+c]||(MC["b"+c]=new T.MeshBasicMaterial({color:c}));
  const g=new T.Group();scene.add(g);const CX=(IW.x0+IW.x1)/2,CZ=0;(window.CULL=window.CULL||[]).push({g,x:CX,z:CZ,r:560});
  const bx=(w,h,d,m,x,y,z)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);g.add(q);return q};
  const col=(b,x0,z0,x1,z1,h)=>builds.push({x0,x1,z0,z1,h});
  const nTex=(k)=>{const c=document.createElement("canvas");c.width=64;c.height=128;const x=c.getContext("2d");x.fillStyle="#17143a";x.fillRect(0,0,64,128);for(let r=0;r<16;r++)for(let q=0;q<8;q++){if(hs(r*13+q*7+k)>.4){x.fillStyle=hs(r*3+q+k)>.55?"#ffd878":hs(r+q*5+k)>.5?"#9fe8ff":"#ff9ad0";x.fillRect(q*8+1.5,r*8+1.5,5,5)}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
  const NT=[nTex(1),nTex(5),nTex(9)];
  const tower=(x,z,w,h,d,k,neon)=>{const geo=new T.BoxGeometry(w,h,d),uv=geo.attributes.uv;for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*Math.max(w,d)/20,uv.getY(q)*h/20);const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:NT[k%3]}));m.position.set(x,h/2,z);g.add(m);bx(w+2,2.4,d+2,bas(neon),x,h+1.2,z);bx(w+.6,1.2,d+.6,bas(neon),x,h*.5,z);col(0,x-w/2,z-d/2,x+w/2,z+d/2,h)};
  const sign=(x,y,z,w,h,txt,bg,fg,face)=>{const c=document.createElement("canvas");c.width=256;c.height=Math.round(256*h/w);const q=c.getContext("2d");q.fillStyle=bg;q.fillRect(0,0,c.width,c.height);q.strokeStyle=fg;q.lineWidth=6;q.strokeRect(5,5,c.width-10,c.height-10);q.fillStyle=fg;q.font="bold "+Math.round(c.height*.52)+"px sans-serif";q.textAlign="center";q.textBaseline="middle";q.fillText(txt,c.width/2,c.height/2+3);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(c)}));m.position.set(x,y,z);m.rotation.y=face;g.add(m)};
  const beam=(ax,ay,az,bx2,by,bz,t,c)=>{const dx=bx2-ax,dy=by-ay,dz=bz-az,L=Math.hypot(dx,dy,dz);if(L<.01)return;const m=new T.Mesh(new T.BoxGeometry(t,t,L),c);m.position.set((ax+bx2)/2,(ay+by)/2,(az+bz)/2);m.rotation.order="YXZ";m.rotation.y=Math.atan2(dx,dz);m.rotation.x=-Math.asin(dy/L);g.add(m)};
  /* route : le Strip (nord-sud) + avenue d'accès (est-ouest) */
  const rd=(x0,x1,z0,z1)=>{const m=new T.Mesh(new T.BoxGeometry(x1-x0,.3,z1-z0),mat("#6e675c"));m.position.set((x0+x1)/2,.1,(z0+z1)/2);g.add(m)};
  rd(CX-13,CX+13,IW.z0+10,IW.z1-10);rd(IW.x0+10,IW.x1,-11,11);
  for(let z=IW.z0+16;z<IW.z1-14;z+=14)bx(.7,.1,6,bas("#ffd24d"),CX,.35,z);for(let x=IW.x0+20;x<IW.x1-4;x+=14)if(Math.abs(x-CX)>16)bx(6,.1,.7,bas("#ffffff"),x,.35,0);
  /* grands casinos de chaque côté (thèmes génériques, sans marque) */
  const NEON=["#ff2d95","#2de2ff","#ffd24d","#7cff4d","#b05bff","#ff7a2d"];let i=0;
  for(const side of[-1,1])for(let z=IW.z0+48;z<IW.z1-40;z+=64,i++){if(Math.abs(z)<28||Math.abs(z-(side<0?IW.z1-70:IW.z0+52))<58)continue;const k=(i*5+(side>0?3:0))%8,x=CX+side*(52+(k%3)*6),face=side>0?-Math.PI/2:Math.PI/2,N=NEON[i%6];
   if(k===0||k===5)tower(x,z,34,150+hs(i)*70,34,i,N);
   else if(k===1){const py=new T.Mesh(new T.CylinderGeometry(0,40,66,4),new T.MeshLambertMaterial({color:"#2b2a4a"}));py.position.set(x,33,z);py.rotation.y=.785;g.add(py);const bm2=new T.Mesh(new T.CylinderGeometry(3,3,320,8),new T.MeshBasicMaterial({color:"#aef4ff",transparent:true,opacity:.35}));bm2.position.set(x,200,z);g.add(bm2);bx(6,3,6,bas("#ffe9a0"),x,67,z);col(0,x-28,z-28,x+28,z+28,40);sign(x-side*28,16,z,26,10,"LUXOR CASINO".slice(0,0)+"PYRAMIDE",N,"#fff",face)}
   else if(k===2){const dm=new T.Mesh(new T.SphereGeometry(26,16,10),new T.MeshBasicMaterial({color:"#35b5ff"}));dm.position.set(x,10,z);g.add(dm);bx(54,12,54,mat("#3a3250"),x,6,z);const ba=new T.Mesh(new T.CylinderGeometry(9.5,9.5,.6,20),new T.MeshBasicMaterial({color:"#2a8fd8"}));ba.position.set(x-side*37,.5,z);g.add(ba);for(let q=0;q<9;q++){const a=q*.7;bx(.8,10+hs(q+i)*8,.8,bas("#dff6ff"),x-side*37+Math.cos(a)*6,6,z+Math.sin(a)*6)}col(0,x-28,z-28,x+28,z+28,22)}
   else if(k===3){bx(40,40,40,mat("#6a5a8a"),x,20,z);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(q=>{const t=new T.Mesh(new T.CylinderGeometry(6,6,60,10),mat("#8e6ad0"));t.position.set(x+q[0]*24,30,z+q[1]*24);g.add(t);const r=new T.Mesh(new T.ConeGeometry(8,16,10),new T.MeshBasicMaterial({color:N}));r.position.set(x+q[0]*24,68,z+q[1]*24);g.add(r)});col(0,x-30,z-30,x+30,z+30,60)}
   else if(k===4){tower(x,z,60,46,40,i,N);sign(x-side*21,30,z,40,12,"JACKPOT 777","#2b0a3a","#ffd24d",face)}
   else if(k===6){const ne=new T.Mesh(new T.CylinderGeometry(4,6,160,8),mat("#cfd2e6"));ne.position.set(x,80,z);g.add(ne);const di=new T.Mesh(new T.CylinderGeometry(20,10,12,12),new T.MeshBasicMaterial({color:N}));di.position.set(x,150,z);g.add(di);bx(1,50,1,bas("#ff3a3a"),x,200,z);col(0,x-8,z-8,x+8,z+8,60)}
   else{const R=40;[0,1,2,3,4,5,6,7,8,9,10,11].forEach(q=>{const a=q/12*6.283,x2=x+Math.cos(a)*R,y2=R+6+Math.sin(a)*R;beam(x,R+6,z,x2,y2,z,.8,bas("#ffffff"));const gd=new T.Mesh(new T.SphereGeometry(2.6,6,5),new T.MeshBasicMaterial({color:NEON[q%6]}));gd.position.set(x2,y2,z);g.add(gd)});for(let q=0;q<24;q++){const a=q/24*6.283,a2=(q+1)/24*6.283;beam(x+Math.cos(a)*R,R+6+Math.sin(a)*R,z,x+Math.cos(a2)*R,R+6+Math.sin(a2)*R,z,.7,bas("#9fe8ff"))}beam(x-18,0,z,x,R+6,z,1.6,mat("#aaa"));beam(x+18,0,z,x,R+6,z,1.6,mat("#aaa"));col(0,x-20,z-6,x+20,z+6,10)}
   sign(x-side*(k===0||k===5?18:k===4?21:30),22+(i%3)*6,z+(i%2?-12:12),24,9,["CASINO","HÔTEL","SHOW","BAR","VEGAS","LIVE","POKER","SPA"][i%8],"#140a30",N,face)}
  /* vrais modèles (Quaternius CC0) derrière le Strip */
  {const VML=[["q/b4p.glb",62,"xz"],["q/b6red.glb",96,"y"],["q/b4p.glb",58,"xz"],["q/b6light.glb",110,"y"],["q/b4y.glb",64,"y"],["q/b3g.glb",54,"y"],["q/b4b.glb",66,"y"],["q/b4p.glb",58,"xz"]];let vi=0;
   /* la couleur du modèle éclaire elle-même, sinon tout est violet la nuit */
   const eclaire=(m,c)=>m.traverse(q=>{const t=q.material;if(t&&t.emissive&&t.map){t.emissiveMap=t.map;t.emissive.setHex(c);t.needsUpdate=true}});
   for(const side of[-1,1])for(let z=IW.z0+46;z<IW.z1-40;z+=(mobile?58:46),vi++){if(Math.abs(z)<30||Math.abs(z-(side<0?IW.z1-70:IW.z0+52))<72)continue;const v=VML[(vi*3+(side>0?2:0))%VML.length],x=CX+side*(108+(vi%2)*26),zz=z+(vi%3-1)*4,rot=side>0?-Math.PI/2:Math.PI/2;
    getM(CITY+"vegas/"+v[0],o=>{const m=fitTo(o,v[1],v[2]),w=new T.Group();eclaire(m,0x8a84a8);w.add(m);w.position.set(x,0,zz);w.rotation.y=rot;const b=bbox(w);g.add(w);col(0,b.mn[0]+1,b.mn[2]+1,b.mx[0]-1,b.mx[2]-1,b.mx[1])})}
   for(const [hx,hz] of [[CX-70,IW.z1-70],[CX+70,IW.z0+52]])getM(CITY+"vegas/hotel.glb",o=>{const m=fitTo(o,120,"y"),w=new T.Group();/* le modèle vient avec son propre bout de rue : on l'enterre et on retire ses lampadaires, sinon il recouvre le Strip */const rm=[];m.traverse(q=>{const n=/^Cube[._]?0?(\d\d)(_|$)/.exec(q.name||(q.parent&&q.parent.name)||"");if(n&&+n[1]>=7&&+n[1]<=20)rm.push(q)});rm.forEach(q=>q.parent&&q.parent.remove(q));eclaire(m,0x8a84a8);w.add(m);w.position.set(hx,-5.2,hz);g.add(w);col(0,hx-36,hz-38,hx+38,hz+36,114)})}
  /* lampadaires lumineux + palmiers */
  for(let z=IW.z0+30;z<IW.z1-20;z+=26)for(const sd of[-1,1]){bx(.6,9,.6,mat("#777"),CX+sd*16,4.5,z);const ln=new T.Mesh(new T.SphereGeometry(1.5,6,5),new T.MeshBasicMaterial({color:z%52?"#ffe6a8":"#ff8ad6"}));ln.position.set(CX+sd*16,9.5,z);g.add(ln)}
  const palm=(x,z)=>{const h=9+hs(x*.3+z)*4;const tr=new T.Mesh(new T.CylinderGeometry(.5,.8,h,6),mat("#7a5a35"));tr.position.set(x,h/2,z);g.add(tr);for(let q=0;q<5;q++){const a=q*1.257;beam(x,h,z,x+Math.cos(a)*5,h-2,z+Math.sin(a)*5,.9,mat("#3a8f4a"))}};
  for(let z=IW.z0+40;z<IW.z1-30;z+=(mobile?46:30))for(const sd of[-1,1])if(Math.abs(z)>20)palm(CX+sd*20,z);
  for(let x=IW.x0+30;x<CX-70;x+=(mobile?60:36))if(x<CX-80)for(const sd of[-1,1])palm(x,sd*16);
  /* désert : cactus, rochers, dunes */
  for(let q=0;q<(mobile?30:60);q++){const x=IW.x0+12+hs(q*7+1)*(IW.x1-IW.x0-24),z=IW.z0+12+hs(q*13+2)*(IW.z1-IW.z0-24);if(Math.abs(x-CX)<90&&Math.abs(z)<300)continue;if(Math.abs(z)<18)continue;
   if(q%3===0){const c1=new T.Mesh(new T.CylinderGeometry(.9,.9,7,6),mat("#4f9a55"));c1.position.set(x,3.5,z);g.add(c1);const a1=new T.Mesh(new T.CylinderGeometry(.6,.6,3.4,6),mat("#4f9a55"));a1.position.set(x+1.6,4.4,z);g.add(a1)}
   else if(q%3===1){const rk=new T.Mesh(new T.SphereGeometry(2+hs(q)*2.5,6,5),mat("#a08060"));rk.position.set(x,1,z);rk.scale.y=.6;g.add(rk)}
   else{const dn=new T.Mesh(new T.SphereGeometry(14+hs(q)*8,10,6),mat("#d4a862"));dn.position.set(x,-6,z);dn.scale.y=.45;g.add(dn)}}
  /* arche d'entrée */
  {const ax=IW.x1-18;bx(3,22,3,bas("#ff2d95"),ax,11,-16);bx(3,22,3,bas("#ff2d95"),ax,11,16);bx(3,6,38,bas("#2de2ff"),ax,23,0);sign(ax-2,23,0,34,5.5,"BIENVENUE À LAS VEGAS","#0b0720","#ffd24d",Math.PI/2);sign(ax+2,23,0,34,5.5,"BIENVENUE À LAS VEGAS","#0b0720","#ffd24d",-Math.PI/2)}
 }
 /* piste */
 slab(IE.x0+30,IE.x1-20,52,88,"#3b3b44",.1,.3);for(let x=IE.x0+40;x<IE.x1-30;x+=24)slab(x,x+11,69,71,"#f1f1f1",.3,.2);
 slab(IE.x0+30,IE.x0+34,52,88,"#f1f1f1",.3,.2);slab(IE.x1-24,IE.x1-20,52,88,"#f1f1f1",.3,.2);
 const hg=box(46,18,30,"#8a8f99");hg.position.set(IE.x0+80,9,-70);scene.add(hg);const hr=box(48,2,32,"#555a64");hr.position.set(IE.x0+80,19,-70);scene.add(hr);
 const tw=box(9,34,9,"#a9adb8");tw.position.set(IE.x0+150,17,20);scene.add(tw);const tt=box(14,6,14,"#4a8fd0");tt.position.set(IE.x0+150,37,20);scene.add(tt);
 /* parc de l'île nord */
 const TR2=["nat2/CommonTree_1","nat2/CommonTree_3","nat2/CommonTree_5","nat2/Pine_1","nat2/Pine_3","nat2/CommonTree_3","nat/tree_oak"];
 for(let q=0;q<46;q++){const px=IN.x0+14+hs(q*7+1)*(IN.x1-IN.x0-28),pz=IN.z0+14+hs(q*11+3)*(IN.z1-IN.z0-28);PR.push({n:TR2[q%7],az:"y",sz:10+hs(q)*6,x:px,z:pz,r:hs(q*5)*6.28})}
 for(let q=0;q<16;q++){const px=IN.x0+14+hs(q*13+5)*(IN.x1-IN.x0-28),pz=IN.z0+14+hs(q*3+9)*(IN.z1-IN.z0-28);PR.push({n:["nat2/Bush_Common_Flowers","nat2/Bush_Common","nat2/Rock_Medium_1","urb/detail-bench"][q%4],az:q%4===3?"xz":"y",sz:q%4===3?4.6:2.6,x:px,z:pz,r:hs(q)*6.28})}
 for(let k=PR.length-1;k>=0;k--)if(Math.hypot(PR[k].x,PR[k].z+(BNZ+110))<40)PR.splice(k,1);
 }
 /* bateau / hélico / avion */
 const mkV=(url,len,y0,cb)=>{const g=new T.Group();scene.add(g);g.visible=false;getM(CITY+"veh/"+url,o=>{const m=fitTo(o,len,"z");m.position.y+=y0;g.add(m)});return g};
 boatG=mkV("boat.glb",12,.2);heliG=mkV("heli.glb",13,1.2);planeG=mkV("plane.glb",15,1.0);

 if(new URLSearchParams(location.search).get("style")!=="toon"){{const RW=mobile?480:768,RH=Math.round(RW*244/384);cvs3.width=RW;cvs3.height=RH;ren.setSize(RW,RH,false)}cvs3.style.imageRendering="auto";cvs3.style.filter="saturate(1.06) contrast(1.13) brightness(1.04)";scene.background=new T.Color("#8cc8f2");scene.fog=new T.Fog("#c4e2f6",160,760)}
 /* ciel */
 if(!GTA){ const moon=new T.Mesh(new T.SphereGeometry(30,20,14),new T.MeshBasicMaterial({color:"#ffe7ff",fog:false}));moon.position.set(-250,220,-600);scene.add(moon);
 const stm=new T.MeshBasicMaterial({color:"#ffffff",fog:false});for(let i=0;i<110;i++){const a=hs(i)*6.28,e=.12+hs(i+9)*1.1,m=new T.Mesh(new T.SphereGeometry(1.6+hs(i+3)*1.4,4,3),stm);m.position.set(Math.cos(a)*700*Math.cos(e),Math.sin(e)*600+40,Math.sin(a)*700*Math.cos(e));scene.add(m)}}
 else{
  const skyC=document.createElement("canvas");skyC.width=8;skyC.height=256;const sx=skyC.getContext("2d"),gr2=sx.createLinearGradient(0,0,0,256);gr2.addColorStop(0,"#2a78d4");gr2.addColorStop(.3,"#5aa8ea");gr2.addColorStop(.5,"#cfe9f8");gr2.addColorStop(1,"#cfe9f8");sx.fillStyle=gr2;sx.fillRect(0,0,8,256);
  skyDome=new T.Mesh(new T.SphereGeometry(1500,16,12),new T.MeshBasicMaterial({map:new T.CanvasTexture(skyC),side:T.BackSide,fog:false,depthWrite:false}));skyDome.renderOrder=-10;scene.add(skyDome);
  const sunM=new T.Mesh(new T.SphereGeometry(46,16,12),new T.MeshBasicMaterial({color:"#fff8d0",fog:false,depthWrite:false}));sunM.position.set(520,430,-900);skyDome.add(sunM);
  const sunH=new T.Mesh(new T.SphereGeometry(80,16,12),new T.MeshBasicMaterial({color:"#fff3b0",fog:false,transparent:true,opacity:.28,depthWrite:false}));sunH.position.copy(sunM.position);skyDome.add(sunH);window.NB_SUNM=[sunM,sunH];{const sg=new T.Group(),sm=new T.MeshBasicMaterial({color:"#ffffff",fog:false,depthWrite:false});for(let q=0;q<110;q++){const a=hs(q*3+1)*6.283,e=.08+hs(q*7+2)*1.2,m=new T.Mesh(new T.SphereGeometry(3+hs(q)*3,4,3),sm);m.position.set(Math.cos(a)*Math.cos(e)*1400,Math.sin(e)*1400,Math.sin(a)*Math.cos(e)*1400);sg.add(m)}sg.visible=false;skyDome.add(sg);window.NB_STARS=sg;const mo=new T.Mesh(new T.SphereGeometry(55,16,12),new T.MeshBasicMaterial({color:"#f4f1dc",fog:false,depthWrite:false}));mo.position.set(-500,520,-900);sg.add(mo)}
  const cm=new T.MeshBasicMaterial({color:"#ffffff",fog:false,transparent:true,opacity:.96});
  for(let i=0;i<(mobile?16:44);i++){const g=new T.Group(),n=4+Math.floor(hs(i*3)*4);for(let k=0;k<n;k++){const q=new T.Mesh(new T.SphereGeometry(16+hs(i*7+k)*16,8,6),cm);q.position.set((k-n/2)*20+hs(k+i)*10,hs(k*5+i)*8,(hs(k*9+i)-.5)*22);q.scale.y=.55;g.add(q)}
   g.position.set((hs(i*13+1)-.5)*2600,110+hs(i*17+2)*190,(hs(i*19+3)-.5)*2600);g.scale.setScalar(1.3+hs(i)*1.7);scene.add(g);clouds.push(g)}
  /* hélicoptères et avions qui survolent la ville */
  const mkAir=(url,len,y0)=>{const g=new T.Group();scene.add(g);getM(CITY+"veh/"+url,o=>{const m=fitTo(o,len,"z");m.position.y+=y0;g.add(m)});return g};
  for(let i=0;i<(mobile?2:4);i++)air.push({k:"h",g:mkAir("heli.glb",13,1.2),cx:(hs(i*5+1)-.5)*500,cz:(hs(i*5+2)-.5)*500,r:80+hs(i*5+3)*130,w:(.16+hs(i*5+4)*.1)*(i%2?1:-1),ph:hs(i*7)*6.28,y:70+hs(i*11)*80});
  for(let i=0;i<(mobile?1:3);i++)air.push({k:"p",g:mkAir("plane.glb",15,1),ax:i%2,off:(hs(i*3+5)-.5)*900,s:(hs(i*9+2)-.5)*3000,v:70+hs(i*13)*30,dir:i%2?1:-1,y:200+hs(i*17)*90})
 }
 /* immeubles, maisons, parcs */
 const wt=GTA?mkFacade():mkWinTex();let id=0;
function mkTower(cx,cz,free,i,j){const hh=300+hs(i*7+j*3+5)*170,w=free*.8,cols=["#b9c7d6","#cfc3b0","#aab6c2","#c8ccd2"],col=cols[((i*3+j*5)%4+4)%4];
  const mk=(bw,bh,c2)=>{const g=new T.BoxGeometry(bw,bh,bw),uv=g.attributes.uv;for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*bw/10,uv.getY(q)*bh/14);const m=new T.Mesh(g,new T.MeshLambertMaterial({map:wt,color:c2}));m.position.set(cx,bh/2,cz);scene.add(m);builds.push({x0:cx-bw/2,x1:cx+bw/2,z0:cz-bw/2,z1:cz+bw/2,h:bh})};
  mk(w,hh*.36,col);mk(w*.72,hh*.74,col);mk(w*.46,hh,col);
  const cap=new T.Mesh(new T.BoxGeometry(w*.46+1.4,2,w*.46+1.4),new T.MeshLambertMaterial({color:"#3b4350"}));cap.position.set(cx,hh+1,cz);scene.add(cap);
  const an=new T.Mesh(new T.BoxGeometry(.9,46,.9),new T.MeshLambertMaterial({color:"#8d949e"}));an.position.set(cx,hh+25,cz);scene.add(an);
  const lt=new T.Mesh(new T.BoxGeometry(2.4,2.4,2.4),new T.MeshBasicMaterial({color:"#ff3a30"}));lt.position.set(cx,hh+49,cz);scene.add(lt)}
 function parkBlock(B){const cx=(B.x0+B.x1)/2*CELL,cz=(B.z0+B.z1)/2*CELL,fw=(B.x1-B.x0)*CELL-ROAD-8,fd=(B.z1-B.z0)*CELL-ROAD-8,cells=(B.x1-B.x0)*(B.z1-B.z0);
  const TR=["nat2/CommonTree_1","nat2/CommonTree_3","nat2/CommonTree_5","nat2/Pine_1","nat2/Pine_3","nat2/CommonTree_3","nat2/CommonTree_5","nat/tree_oak","nat/tree_fat","nat/tree_oak"],BU=["nat2/Bush_Common","nat2/Bush_Common_Flowers","nat2/Bush_Common","nat2/Bush_Common","nat/plant_bushLarge"],FL=["nat2/Bush_Common","nat2/Bush_Common","nat/plant_bush","nat/flower_yellowA"],GR=["nat2/Grass_Common_Tall","nat2/Bush_Common"];
  {const lw=box(fw+4,.12,fd+4,B.t===1?"#6aa550":"#86b868",0);lw.position.set(cx,.07,cz);scene.add(lw)}
  if(B.t===1){const fm=new T.MeshLambertMaterial({color:"#8a6a42"}),hx=fw/2-4,hz=fd/2-4,GP=9,posts=[],FGp=new T.Group();scene.add(FGp);(window.CULL=window.CULL||[]).push({g:FGp,x:cx,z:cz,r:280});
   const seg=(ax,az,len,alongX)=>{const b1=new T.Mesh(new T.BoxGeometry(alongX?len:.35,.3,alongX?.35:len),fm),b2=b1.clone();b1.position.set(ax,.9,az);b2.position.set(ax,1.5,az);FGp.add(b1);if(!mobile)FGp.add(b2);for(let t=-len/2+1;t<=len/2;t+=(mobile?24:12))posts.push(alongX?[ax+t,az]:[ax,az+t]);
    builds.push({x0:alongX?ax-len/2:ax-.6,x1:alongX?ax+len/2:ax+.6,z0:alongX?az-.6:az-len/2,z1:alongX?az+.6:az+len/2,h:1.8})};
   [-1,1].forEach(sg=>{const lx=(hx-GP)/2,lz=(hz-GP)/2;seg(cx-(GP+lx),cz+sg*hz,lx*2,true);seg(cx+(GP+lx),cz+sg*hz,lx*2,true);seg(cx+sg*hx,cz-(GP+lz),lz*2,false);seg(cx+sg*hx,cz+(GP+lz),lz*2,false)});
   {const pg=new T.BoxGeometry(.7,2,.7);posts.forEach(q=>{const m=new T.Mesh(pg,fm);m.position.set(q[0],1,q[1]);FGp.add(m)})}
   for(let q=0;q<18*cells;q++){id++;const px=cx+(hs(id*5)-.5)*fw*.94,pz=cz+(hs(id*9)-.5)*fd*.94,h=hs(id*13),k=q%14;if(Math.hypot((px-cx)/(fw*.2),(pz-cz)/(fd*.2))<1.3)continue;if(Math.abs(px-cx)<4||Math.abs(pz-cz)<4)continue;
    const it=k<5?[TR[Math.floor(h*10)],"y",9+hs(id*3)*6]:k<8?[BU[Math.floor(h*5)],"y",2.8+hs(id)*1.8]:k<10?[FL[Math.floor(h*4)],"y",2.2]:k<13?[GR[Math.floor(h*2)],"y",2.6]:["nat2/Rock_Medium_1","y",2.6];PR.push({n:it[0],az:it[1],sz:it[2],x:px,z:pz,r:hs(id*7)*6.28})}}
  else{const R=Math.min(fw,fd)*.14+9;for(let q=0;q<22*cells;q++){id++;const ang=hs(id*3)*6.283,rr=R*(1.05+hs(id*5)*1.6),px=cx+Math.cos(ang)*rr*(fw/Math.min(fw,fd)),pz=cz+Math.sin(ang)*rr*(fd/Math.min(fw,fd)),k=q%6;PR.push(k<2?{n:"urb/detail-bench",az:"xz",sz:4.6,x:px,z:pz,r:ang+1.57}:k<4?{n:BU[q%5],az:"y",sz:3.4,x:px,z:pz,r:ang}:k<5?{n:"nat2/Bush_Common",az:"y",sz:4.2,x:px,z:pz,r:0}:{n:FL[q%4],az:"y",sz:2.4,x:px,z:pz,r:0})}
   for(let q=0;q<24*cells;q++){id++;const sd=q%4,t=(hs(id*5)-.5)*.9;const px=sd<2?cx+t*fw:cx+(sd===2?-1:1)*(fw/2-9),pz=sd<2?cz+(sd===0?-1:1)*(fd/2-9):cz+t*fd;PR.push({n:q%3?TR[Math.floor(hs(id*13)*10)]:"nat2/CommonTree_1",az:"y",sz:q%3?9+hs(id*3)*5:13,x:px,z:pz,r:hs(id*7)*6.28})}
   for(let q=0;q<6;q++){const a=q*1.0472;PR.push({n:"urb/detail-bench",az:"xz",sz:4.6,x:cx+Math.cos(a)*R,z:cz+Math.sin(a)*R,r:-a+1.5708})}}}
 function buildCell(i,j){id=(Math.abs(i*7919+j*104729)%1000003)*7;const cx=i*CELL+CELL/2,cz=j*CELL+CELL/2,free=CELL-ROAD-8,di=rang(i,j);
  const B=blk(i,j);const ind=usine(i,j);if(parkAt(i,j)){const TR=["nat2/CommonTree_1","nat2/CommonTree_3","nat2/CommonTree_5","nat2/Pine_1","nat2/Pine_3","nat2/CommonTree_3","nat2/CommonTree_5","nat/tree_oak","nat/tree_fat","nat/tree_oak"],BU=["nat2/Bush_Common","nat2/Bush_Common_Flowers","nat2/Bush_Common","nat2/Bush_Common","nat/plant_bushLarge"],FL=["nat2/Bush_Common","nat2/Bush_Common","nat/plant_bush","nat/flower_yellowA"],GR=["nat2/Grass_Common_Tall","nat2/Bush_Common"];
  for(let q=0;q<14;q++){id++;const px=cx+(hs(id*5)-.5)*free*.92,pz=cz+(hs(id*9)-.5)*free*.92,h=hs(id*13);const it=q<4?[TR[Math.floor(h*10)],"y",9+hs(id*3)*6]:q<8?[BU[Math.floor(h*5)],"y",2.8+hs(id)*1.8]:q<10?[FL[Math.floor(h*4)],"y",2.2]:q<13?[GR[Math.floor(h*2)],"y",2.6]:["nat2/Rock_Medium_1","y",2.6];PR.push({n:it[0],az:it[1],sz:it[2],x:px,z:pz,r:hs(id*7)*6.28})}return}
  if(!ind&&!B&&di<9&&di>1.2&&hs(i*53+j*29+11)>.52){mkTower(cx,cz,free,i,j);return}const alley=(()=>{const q=blk(i,j);return !!q&&q.t===0})(),sub=(di>6.4||alley)&&!ind,n=ind?1:sub?4:1+Math.floor(hs(i*31+j*17)*3.3);
  for(let k=0;k<n;k++){id++;let bw,bz,x,z,h;
   if(sub){bw=bz=free/2-.2;x=cx+(k%2?1:-1)*free/4;z=cz+(k>1?1:-1)*free/4;h=12+hs(id*3)*4}
   else{const w=n===1?free:free/2-.3;bw=n===2?free/2-.3:w;bz=n===2?free:w;const ox=n===1?0:(k%2?1:-1)*(free/4),oz=n===1?0:(k>1?1:-1)*(free/4);x=cx+ox;z=cz+(n>2?oz:0);h=(di<(GTA?3.4:2.6)?(GTA?55:36):(GTA?26:18))+hs(id*3)*(di<(GTA?3.4:2.6)?(GTA?110:80):(GTA?60:46))}
   const col=COLS[id%COLS.length];const g=new T.BoxGeometry(bw,h,bz);const uv=g.attributes.uv;for(let q=0;q<uv.count;q++)uv.setXY(q,uv.getX(q)*bw/(GTA?10:14),uv.getY(q)*h/(GTA?14:16));
   const m=new T.Mesh(g,new T.MeshLambertMaterial({map:wt,color:GTA?["#e6d5c0","#d2bfa6","#c4b4a2","#b9c0c4","#d0b8a6","#aeb4a8"][id%6]:"#9a9ec8"}));m.position.set(x,h/2,z);scene.add(m);BL.push({kind:ind?"i":sub?"s":"c",x,z,bw,bz,h,id,ms:[m]});
   const roof=GTA?box(bw+.4,.8,bz+.4,"#4d4944",0):box(bw+.6,.8,bz+.6,col,1);roof.position.set(x,h+.4,z);scene.add(roof);BL[BL.length-1].ms.push(roof);
   if(!sub&&!ind){const bb=BL[BL.length-1];bb.sh=bb.sh||[];const AW=["#d6403a","#2d7fd3","#e0a526","#2da36b","#8a4fc9","#e8e0d0"],sd=[[0,1],[0,-1],[1,0],[-1,0]];sd.forEach((q,u)=>{if(n>1){const ex=k%2?1:-1,ez=k>1?1:-1;if(q[0]&&q[0]!==ex)return;if(q[1]&&(n<3||q[1]!==ez))return}const alx=q[1]!==0,L=(alx?bw:bz)*.86,dx=q[0]*(bw/2+.15),dz=q[1]*(bz/2+.15);
     const gl=box(alx?L:.5,3.4,alx?.5:L,["#8fd6ff","#ffe29a","#b9f0d0"][(id+u)%3],1);gl.position.set(x+dx,2.1,z+dz);scene.add(gl);bb.sh.push(gl);
     const aw=box(alx?L+1:2.4,.5,alx?2.4:L+1,AW[(id+u*2)%6],0);aw.position.set(x+q[0]*(bw/2+1.2),4.2,z+q[1]*(bz/2+1.2));scene.add(aw);bb.sh.push(aw);
     const sg=box(alx?L*.5:.3,.9,alx?.3:L*.5,"#ffffff",1);sg.position.set(x+q[0]*(bw/2+.3),5.4,z+q[1]*(bz/2+.3));scene.add(sg);bb.sh.push(sg)})}
   if(h>12){const sh=new T.Mesh(new T.PlaneGeometry(bw*1.12+h*.12,bz*1.12+h*.12),new T.MeshBasicMaterial({color:"#000000",transparent:true,opacity:.3,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.set(x+Math.min(14,h*.2),.1,z-Math.min(10,h*.14));scene.add(sh)}builds.push(BL[BL.length-1].bd={x0:x-bw/2-.8,x1:x+bw/2+.8,z0:z-bz/2-.8,z1:z+bz/2+.8,h:h})}if(!sub&&!ind){const GP=["urb/detail-dumpster-closed","nat2/Bush_Common","urb/detail-bench","nat2/Bush_Common","nat2/Bush_Common_Flowers","nat2/CommonTree_1"];for(let q=0;q<18;q++){id++;const it=GP[q%6];PR.push({n:it,az:it.indexOf("tree-park")>0?"y":it.indexOf("bench")>0||it.indexOf("dump")>0?"xz":"y",sz:it.indexOf("tree-park")>0?12:it.indexOf("bench")>0?4.6:it.indexOf("dump")>0?5:3.4,x:cx+(hs(id*3)-.5)*free,z:cz+(hs(id*7)-.5)*free,r:hs(id*5)*6.28})}}
 if(sub){const lw=box(free-.6,.12,free-.6,"#8c9088",0);lw.position.set(cx,.06,cz);scene.add(lw)}
 if(sub){const TY=["nat2/CommonTree_1","nat2/Bush_Common_Flowers","nat2/Pine_1","nat/tree_oak","nat2/Bush_Common"];for(let q=0;q<30;q++){id++;PR.push({n:TY[q%5],az:"y",sz:q%5===1||q%5===4?3:9+hs(id)*4,x:cx+(hs(id*3)-.5)*free,z:cz+(hs(id*7)-.5)*free,r:hs(id*5)*6.28})}}
 {const q2=blk(i,j);if(q2&&q2.t===0){if(i>q2.x0)PR.push({n:"nat2/CommonTree_1",az:"y",sz:12,x:i*CELL,z:cz,r:0});if(j>q2.z0)PR.push({n:i%2?"urb/detail-bench":"nat2/Bush_Common",az:i%2?"xz":"y",sz:i%2?4.6:4,x:cx,z:j*CELL,r:0})}}}
 /* voiture du joueur */
 carG=mkCar("#00f0ff","#ff3fd0");scene.add(carG);wheels=carG.userData.wheels;
 scG=new T.Group();{const d=box(1.3,.35,5.2,"#1b1f3a");d.position.y=1.1;scG.add(d);const m=box(.25,3.4,.25,"#cfd6ff");m.position.set(0,2.8,2.1);scG.add(m);const h=box(2.6,.25,.3,"#7cff6a",1);h.position.set(0,4.5,2.1);scG.add(h);[2,-2].forEach(z=>{const w=new T.Mesh(new T.CylinderGeometry(.8,.8,.5,12),new T.MeshLambertMaterial({color:"#0a0a12"}));w.rotation.z=Math.PI/2;w.position.set(0,.85,z);scG.add(w)});const r=new T.Mesh(new T.SphereGeometry(.9,10,8),new T.MeshLambertMaterial({color:"#ff3fd0"}));r.position.set(0,3.2,-.5);const b2=box(1.5,2.2,1,"#ff3fd0");b2.position.set(0,3,-.7);scG.add(b2);const hd=new T.Mesh(new T.SphereGeometry(.85,10,8),new T.MeshLambertMaterial({color:"#ffd9b0"}));hd.position.set(0,4.7,-.7);scG.add(hd);const g2=box(2.2,.1,5.6,"#7cff6a",1);g2.position.y=.2;g2.material.transparent=true;g2.material.opacity=.4;scG.add(g2)}scG.visible=false;scene.add(scG);
 taxiSign=box(1.8,.6,1,"#fff7a0",1);taxiSign.position.set(0,3.8,-.6);taxiSign.visible=false;carG.add(taxiSign);
 glow=new T.Mesh(new T.PlaneGeometry(6,10),new T.MeshBasicMaterial({color:"#00f0ff",transparent:true,opacity:.35,depthWrite:false}));glow.rotation.x=-Math.PI/2;glow.position.y=.15;carG.add(glow);
 nitroFx=new T.Mesh(new T.ConeGeometry(1,7,10),new T.MeshBasicMaterial({color:"#ffb84a",transparent:true,opacity:.85}));nitroFx.rotation.x=-Math.PI/2;nitroFx.position.set(0,1.5,-8);nitroFx.visible=false;carG.add(nitroFx);
 /* marqueur de mission */
 beamM=new T.MeshBasicMaterial({color:"#00f0ff",transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide});beam=new T.Mesh(new T.CylinderGeometry(5,5,160,20,1,true),beamM);beam.position.y=80;scene.add(beam);
 ring=new T.Mesh(new T.CylinderGeometry(9,9,1.2,28,1,true),beamM);ring.position.y=1;scene.add(ring);
 /* orbes */
 const om=new T.MeshBasicMaterial({color:"#ffe14a"});
 for(let i=0;i<90;i++){const o=new T.Mesh(new T.SphereGeometry(1.7,8,6),om);scene.add(o);orbs.push(o)}
 /* trafic */
 for(let i=0;i<(mobile?VITE?30:20:56);i++){const col=["#ff7a3a","#a06bff","#7dff6a","#ffe14a","#ff3f5a","#9ad6ff"][i%6];const g=mkCar(col,"#222");scene.add(g);traffic.push({g,axis:i%2,r:RP(hs(i*5)),s:(hs(i*11)-.5)*2*NR*CELL,dir:hs(i*3)>.5?1:-1,v:18+hs(i*7)*14,x:0,z:0,hit:0})}

const RFC={};
function roofTint(m,v){m.traverse(n=>{if(!n.isMesh||!n.material)return;const ms=Array.isArray(n.material)?n.material:[n.material],out=ms.map(mt=>{if(!mt.map||!mt.map.image)return mt;const key=mt.uuid+"_"+v;if(RFC[key])return RFC[key];try{const im=mt.map.image,W=im.width,H=im.height;if(!W)return mt;const cv=document.createElement("canvas");cv.width=W;cv.height=H;const cx=cv.getContext("2d");cx.drawImage(im,0,0);const d=cx.getImageData(0,0,W,H),a=d.data;for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],bl=a[i+2];if(g>r+18&&g>bl+10&&g>90){const L=(r+g+bl)/3;a[i]=Math.min(255,L*(v===0?1.0:v===1?1.3:1.25));a[i+1]=L*(v===0?.6:v===1?.7:.38);a[i+2]=L*(v===0?.42:v===1?.32:.36)}}cx.putImageData(d,0,0);const nm2=mt.clone();nm2.map=mt.map.clone();nm2.map.image=cv;nm2.map.needsUpdate=true;RFC[key]=nm2;return nm2}catch(e){return mt}});n.material=Array.isArray(n.material)?out:out[0]})}
 /* habillage avec les modèles Kenney */
 const SK=["a","b","c","d","e"],BN="abcdefghijklmn",SU="abcdefghijklmnopqrstu";
 const DIM={};function fitBd(b,key){if(!b.bd||!b.m)return;let d=DIM[key];if(!d){const q=bbox(b.m);d=DIM[key]=[q.mn[0]-b.x,q.mx[0]-b.x,q.mn[2]-b.z,q.mx[2]-b.z]}b.bd.x0=b.x+d[0];b.bd.x1=b.x+d[1];b.bd.z0=b.z+d[2];b.bd.z1=b.z+d[3]}
 function loadBL(b){const ch=b.ch;{if(b.ld)return;b.ld=1;let nm,sz;if(b.kind==="t"){nm="sub/tree-"+(b.id%3?"large":"small");sz=b.bw}else if(b.kind==="i"){nm="ind/building-"+"abcdefghijklmnopqrst"[b.id%20];sz=Math.max(b.bw,b.bz)*.96}else if(b.kind==="s"){nm="sub/building-type-"+SU[b.id%21];sz=Math.min(b.bw,b.bz)*1.0}else{nm="bld/"+(b.h>58?"building-skyscraper-"+SK[b.id%5]:"building-"+BN[b.id%14]);sz=Math.min(b.bw,b.bz)*.96}
  if(b.kind==="c"&&b.h>40&&b.id%5===0){getM(CITY+"mk/"+(b.id%2?"Building_Large_2":"Building_Medium_2_001")+".glb",o=>{if(ch.dead)return;try{const c=o.clone(true),bb=bbox(c),sx=bb.mx[0]-bb.mn[0],sy=bb.mx[1]-bb.mn[1],sz2=bb.mx[2]-bb.mn[2],k=Math.min(b.h*1.25/sy,Math.min(b.bw,b.bz)*.98/Math.max(sx,sz2)),w=new T.Group();c.position.set(-(bb.mn[0]+bb.mx[0])/2,-bb.mn[1],-(bb.mn[2]+bb.mx[2])/2);w.add(c);w.scale.set(k,k,k);const m=new T.Group();m.add(w);m.userData.h=sy*k;{const q=bbox(w);w.position.x-=(q.mn[0]+q.mx[0])/2;w.position.z-=(q.mn[2]+q.mx[2])/2;w.position.y-=q.mn[1]}m.position.set(b.x,0,b.z);m.rotation.y=(b.id%4)*Math.PI/2;ch.g.add(m);b.m=m;if(b.bd)b.bd.h=sy*k;fitBd(b,(b.id%2?"mk":"lp")+b.id%60+"|"+Math.round(b.bw)+"|"+Math.round(b.bz)+"|"+Math.round(b.h));b.ms.forEach(q=>q.visible=false)}catch(e){window.NBmkErr=String(e)}});return}
  if(b.kind==="c"&&b.h>58){getM(CITY+"lpc/scene.gltf",o=>{if(ch.dead)return;try{let root=o;while(root.children.length===1)root=root.children[0];const GI=[1,3,4,5,7,10,12,14,18,0,9,19],src=root.children[GI[b.id%GI.length]],c=src.clone(true),bb=bbox(c),sx=bb.mx[0]-bb.mn[0],sy=bb.mx[1]-bb.mn[1],sz2=bb.mx[2]-bb.mn[2],k=Math.min(b.h*1.6/sy,Math.min(b.bw,b.bz)*.98/Math.max(sx,sz2)),w=new T.Group();c.position.set(-(bb.mn[0]+bb.mx[0])/2,-bb.mn[1],-(bb.mn[2]+bb.mx[2])/2);w.add(c);w.scale.set(k,k,k);const m=new T.Group();m.add(w);m.userData.h=sy*k;const PC=["#b9b2a6","#a9b4bf","#c4a98f","#9fa8a0"],ph=7+(b.id%3)*2,pd=box((b.id%2?b.bz:b.bw)*.96,ph,(b.id%2?b.bw:b.bz)*.96,PC[b.id%4],0);pd.position.set(0,ph/2,0);const pt=box((b.id%2?b.bz:b.bw)*.99,.6,(b.id%2?b.bw:b.bz)*.99,"#555a60",0);pt.position.set(0,ph+.3,0);m.add(pd);m.add(pt);for(let q=0;q<4;q++){const bx=box(2.2,.9,.8,"#7a5a3a",0);bx.position.set((q%2?1:-1)*b.bw*.3,.5,(q<2?1:-1)*b.bz*.5+(q<2?1.5:-1.5));m.add(bx)}{const q=bbox(w);w.position.x-=(q.mn[0]+q.mx[0])/2;w.position.z-=(q.mn[2]+q.mx[2])/2;w.position.y-=q.mn[1]}m.position.set(b.x,0,b.z);m.rotation.y=(b.id%4)*Math.PI/2;ch.g.add(m);b.m=m;if(b.bd)b.bd.h=sy*k;fitBd(b,(b.id%2?"mk":"lp")+b.id%60+"|"+Math.round(b.bw)+"|"+Math.round(b.bz)+"|"+Math.round(b.h));b.ms.forEach(q=>q.visible=false)}catch(e){window.NBlpcErr=String(e)}});return}
  getM(CITY+nm+".glb",o=>{if(ch.dead)return;const m=fitTo(o,sz,"xz");if(b.kind==="s")roofTint(m,b.id%3);m.position.set(b.x,0,b.z);m.rotation.y=(b.id%4)*Math.PI/2;ch.g.add(m);b.m=m;if(b.bd&&m.userData&&m.userData.h>3)b.bd.h=m.userData.h;fitBd(b,nm+"|"+sz.toFixed(1)+"|"+b.id%4);b.ms.forEach(q=>q.visible=false)})}}
 function loadPR(p){const ch=p.ch;{if(p.m||p.ld)return;p.ld=1;getM(CITY+p.n+(p.n.indexOf("nat2/")===0?".gltf":".glb"),o=>{if(ch&&ch.dead)return;const m=fitTo(o,p.sz,p.az);m.position.set(p.x,p.y||0,p.z);m.rotation.y=p.r;(ch?ch.g:scene).add(m);p.m=m;m.visible=false})}}
 window.NBlb=loadBL;window.NBlp=loadPR;
 carG.children.forEach(ch=>{if([glow,nitroFx,taxiSign].indexOf(ch)<0)ch.visible=false});
/* BERSERK : voiture noire à pointes rouges, clin d'œil au premier joueur qui a donné son avis */
 const BK=m=>{const h=m.userData.h,sp=new T.MeshBasicMaterial({color:"#ff1f2e"}),bl=new T.MeshLambertMaterial({color:"#17171c"});
  m.traverse(n=>{if(!n.isMesh||!n.material||n.material.name!=="metallic")return;n.material=n.material.clone();const w=/wheel/i.test(n.name+(n.parent?n.parent.name:""));if(w)n.material.color.set("#ff5a5a");else{n.material.color.set("#4a4a55")}});
  const c=(x,y,z,s,ax,ay)=>{const k=new T.Mesh(new T.ConeGeometry(.3*s,1.5*s,6),sp);k.position.set(x,y,z);k.rotation.x=ax;k.rotation.z=ay;m.add(k)};
  [-.9,0,.9].forEach(x=>c(x,h+.35,-1.1,.9,-.6,-x*.25));[-1.7,1.7].forEach(x=>{c(x,h*.86,-3.1,1.25,-.9,-x*.2)});
  const w=new T.Mesh(new T.BoxGeometry(4.2,.16,1),bl);w.position.set(0,h*.98,-3.7);m.add(w);[-1.5,1.5].forEach(x=>{const p=new T.Mesh(new T.BoxGeometry(.16,h*.4,.5),bl);p.position.set(x,h*.8,-3.7);m.add(p)});
  const r=new T.Mesh(new T.BoxGeometry(4.25,.17,.22),sp);r.position.set(0,h*.99,-4.15);m.add(r)};
 window.setCarModel=function(name,bk){G.carName=name;getM(name.indexOf("/")>0?CITY+name:CITY+"cars/"+name+".glb",o=>{if(carG.userData.cur)carG.remove(carG.userData.cur);const m=fitTo(o,/truck/.test(name)?10.6:8.6,"z");if(bk)BK(m);carG.add(m);carG.userData.cur=m})};
 setCarModel("c_coupe");
 const TN=["c_mobil","c_jeep","c_van","c_rally","c_armor","c_kamaro","c_police","c_lamb","c_coupe","c_ghini"];traffic.forEach((t,i)=>dress(t.g,TN[i%TN.length],8.6));
 rivals=[];[["#ff3f5a","c_kamaro"],["#ffb23a","c_ghini"]].forEach((q,i)=>{const g=mkCar(q[0],"#222");g.visible=false;scene.add(g);dress(g,q[1],8.6);rivals.push({g,x:(i?1:-1)*CELL*2,z:(i?-3:3)*CELL,axis:1,dir:1,v:24,sc:0,tx:0,tz:0,hasT:false,n:0,hit:0})});
 /* mobilier urbain (Retro Urban Kit) */
 function buildFurn(i,j){{const B2=blk(i,j);if(B2&&B2.t>0)return}const x0=i*CELL+ROAD/2+2,x1=(i+1)*CELL-ROAD/2-2,z0=j*CELL+ROAD/2+2,z1=(j+1)*CELL-ROAD/2-2;
  [[x0,z0,0],[x1,z0,1],[x0,z1,2],[x1,z1,3]].forEach((c,q)=>PR.push({n:"urb/detail-light-single",az:"y",sz:9,x:c[0],z:c[1],r:c[2]*Math.PI/2}));
  PR.push({n:"nat2/CommonTree_1",az:"y",sz:12,x:x0+(x1-x0)*.28,z:z0-.5,r:0},{n:"nat2/Bush_Common",az:"y",sz:4,x:x0+(x1-x0)*.72,z:z1+.5,r:0});{const SD=[["nat2/CommonTree_1","y",12],["nat2/Bush_Common","y",4],["nat2/Bush_Common_Flowers","y",3],["nat2/CommonTree_1","y",13],["urb/detail-bench","xz",4.6],["nat2/Bush_Common","y",3.2]];for(let q=0;q<7;q++){const M6=v=>SD[((v%6)+6)%6],t=(q+.5)/7,it=M6(i*3+j*5+q),ox=x0+(x1-x0)*t,oz=z0+(z1-z0)*t;PR.push({n:it[0],az:it[1],sz:it[2],x:ox,z:z0-1.5,r:0},{n:M6(q+2+i)[0],az:M6(q+2+i)[1],sz:M6(q+2+i)[2],x:ox,z:z1+1.5,r:Math.PI},{n:M6(q+1+j)[0],az:M6(q+1+j)[1],sz:M6(q+1+j)[2],x:x0-1.5,z:oz,r:1.57},{n:M6(q+4+i+j)[0],az:M6(q+4+i+j)[1],sz:M6(q+4+i+j)[2],x:x1+1.5,z:oz,r:-1.57})}}
  if(hs(i*5+j*11)>.4)return;const h=hs(i*19+j*7+1),it=h<.25?["urb/detail-bench","xz",4.6]:h<.5?["urb/detail-dumpster-closed","xz",5]:h<.75?["nat2/CommonTree_1","y",13]:["nat2/Bush_Common","y",4];
  PR.push({n:it[0],az:it[1],sz:it[2],x:(x0+x1)/2+(hs(i+j*3)-.5)*20,z:z0-.5,r:0});PR.push({n:it[0],az:it[1],sz:it[2],x:(x0+x1)/2+(hs(j+i*5)-.5)*20,z:z1+.5,r:Math.PI})}
  /* ronds-points */
 function buildRb(a,b){if(!rbAt(a,b))return;const x=a*CELL,z=b*CELL;const d=new T.Mesh(new T.CylinderGeometry(7.6,7.6,.7,24),new T.MeshLambertMaterial({color:"#6fbf63"}));d.position.set(x,.35,z);scene.add(d);islands.push({x,z,r:8.2,m:d});
  PR.push({n:"nat/tree_oak",az:"y",sz:11,x:x,z:z,y:.7,r:a});[0,2.1,4.2].forEach((q,k)=>PR.push({n:"nat/plant_bushLarge",az:"y",sz:3,x:x+Math.cos(q)*4.6,z:z+Math.sin(q)*4.6,y:.7,r:q}));PR.push({n:"nat/flower_yellowA",az:"y",sz:2,x:x+3,z:z-3,y:.7,r:0})}

 /* métro aérien : 2 lignes sur viaduc, trains qui circulent */
 {const LN=[{ax:0,r:2,y:15,sp:26,st:0},{ax:1,r:-3,y:23,sp:30,st:60}];const dk=new T.MeshLambertMaterial({color:"#8a8f98"}),pl=new T.MeshLambertMaterial({color:"#6c7078"});window.TRAINS=[];
  LN.forEach(L=>{const len=1300,al=L.ax===0;const E=(a,y,b,w,h,d,mt)=>{const m=new T.Mesh(new T.BoxGeometry(al?w:d,h,al?d:w),mt||dk);m.position.set(al?a:L.r*CELL,y,al?L.r*CELL:a);scene.add(m);return m};
   E(0,L.y,0,len,1.4,7.4);E(0,L.y+1.1,3.5,len,.9,.35,pl);E(0,L.y+1.1,-3.5,len,.9,.35,pl);
   window.CULL=window.CULL||[];for(let a=-640;a<=640;a+=(mobile?52:26)){CULL.push({g:E(a,L.y/2-.7,0,2.4,L.y-1.4,2.4,pl),x:al?a:L.r*CELL,z:al?L.r*CELL:a,r:420});builds.push(al?{x0:a-1.4,x1:a+1.4,z0:L.r*CELL-1.4,z1:L.r*CELL+1.4,h:L.y}:{x0:L.r*CELL-1.4,x1:L.r*CELL+1.4,z0:a-1.4,z1:a+1.4,h:L.y})}
   const sa=L.st;E(sa,L.y+.9,0,34,.5,11,new T.MeshLambertMaterial({color:"#c9ccd2"}));E(sa,L.y+6.5,0,34,.6,11,new T.MeshLambertMaterial({color:"#d2483c"}));[-15,15].forEach(o=>[-4.6,4.6].forEach(q=>{const m=new T.Mesh(new T.BoxGeometry(.5,5.6,.5),pl);m.position.set(al?sa+o:L.r*CELL+q,L.y+3.7,al?L.r*CELL+q:sa+o);scene.add(m)}));
   const tr=new T.Group();for(let c=0;c<3;c++){const w=new T.Group(),bd=new T.Mesh(new T.BoxGeometry(5.4,3.6,15),new T.MeshLambertMaterial({color:"#eef2f6"})),st=new T.Mesh(new T.BoxGeometry(5.5,.9,15.1),new T.MeshLambertMaterial({color:"#2a7de1"})),wn=new T.Mesh(new T.BoxGeometry(5.55,1.1,13),new T.MeshLambertMaterial({color:"#1c2a3a"}));bd.position.y=2.9;st.position.y=1.4;wn.position.y=3.5;w.add(bd,st,wn);w.position.z=(c-1)*16.2;tr.add(w)}
   getM(CITY+"metro/scene.gltf",o=>{try{const unit=fitTo(o,15,"z");tr.clear();for(let c=0;c<3;c++){const w2=unit.clone(true);w2.position.z=(c-1)*16.2;tr.add(w2)}}catch(e){window.NBerr=String(e)}});
   const gp=al?{x:L.st,z:L.r*CELL+14}:{x:L.r*CELL+14,z:L.st},pp=al?{x:L.st+12,z:L.r*CELL}:{x:L.r*CELL,z:L.st+12},ph=L.y+1.15;window.STN=window.STN||[];STN.push({gp,pp,ph,L});
   const dm=new T.MeshBasicMaterial({color:"#3df0ff"});[[gp,.25],[pp,ph+.15]].forEach(q=>{const d=new T.Mesh(new T.CylinderGeometry(3.4,3.4,.3,20),dm);d.position.set(q[0].x,q[1],q[0].z);scene.add(d)});
   {const cv=document.createElement("canvas");cv.width=128;cv.height=64;const x=cv.getContext("2d");x.fillStyle="#e23b3b";x.fillRect(0,0,128,64);x.fillStyle="#fff";x.font="900 34px system-ui";x.textAlign="center";x.fillText("MÉTRO",64,44);const sm=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),side:T.DoubleSide}));sm.position.set(gp.x+(al?0:2),10,gp.z+(al?2:0));sm.rotation.y=al?0:Math.PI/2;sm.material.side=0;scene.add(sm);{const s2=sm.clone();s2.rotation.y+=Math.PI;scene.add(s2)}const pole=new T.Mesh(new T.BoxGeometry(.5,10,.5),pl);pole.position.set(sm.position.x,5,sm.position.z);scene.add(pole)}
   scene.add(tr);TRAINS.push({g:tr,L:L,al:al,p:L.ax===0?-150:120,d:1,w:0,done:false,lim:620})})}
 /* véhicules garés */
 addParked("taxi","taxi",13,-4,0);addParked("sc","",-12,-4,0.3);addParked("car","c_fenyr",13,16,0);addParked("car","c_italia",-13,18,0);
 const PN2=["c_mobil","c_jeep","c_rally","c_coupe","c_armor","c_van","c_kamaro","c_lamb","taxi","c_police"];
 function chunkParked(i0,i1,j0,j1,seed){const nq=Math.round((i1-i0)*(j1-j0)/3);for(let q=0;q<nq;q++){const ax=q%2,H=k=>hs(seed*13+q*k+.3),side=H(3)>.5?1:-1,off=side*(ROAD/2-2.6);const kind=q%10===3?"taxi":q%10===7?"sc":"car",nm=kind==="taxi"?"taxi":PN2[(Math.floor(H(5)*10))%PN2.length];
  const ls=RL.filter(k=>ax===0?(k>=i0&&k<=i1):(k>=j0&&k<=j1));if(!ls.length)continue;const r=ls[Math.floor(H(7)*ls.length)%ls.length];
  if(ax===0){const sp=j0*CELL+20+H(11)*((j1-j0)*CELL-40);addParked(kind,nm,r*CELL+off,sp,0)}else{const sp=i0*CELL+20+H(11)*((i1-i0)*CELL-40);addParked(kind,nm,sp,r*CELL+off,Math.PI/2)}}}
 /* passants */
 for(let i=0;i<(mobile?VITE?14:8:64);i++){const p={axis:i%2,r:RP(hs(i*17+4)),s:(hs(i*5+8)-.5)*2*NR*CELL,dir:hs(i*3+6)>.5?1:-1,side:hs(i*11+9)>.5?1:-1,v:2.6+hs(i*2)*1.6,g:new T.Group(),mix:null,hop:0,x:0,z:0};scene.add(p.g);peds.push(p);loadChar(i,gl=>{const w=fitChar(gl.scene);p.g.add(w);setupAnim(p,gl)});placePed(p)}
 {const CH=new Map(),rm=(arr,items)=>{const st=new Set(items);for(let k=arr.length-1;k>=0;k--)if(st.has(arr[k]))arr.splice(k,1)};window.CULL=window.CULL||[];let fr=0;
  function genChunk(a,b){const i0=CBL[a],i1=CBL[a+1],j0=CBL[b],j1=CBL[b+1],ch={a,b,g:new T.Group(),dead:false},n0=[BL.length,PR.length,builds.length,parked.length,islands.length,CULL.length];
   scene.add=function(){for(const o of arguments)ch.g.add(o);return this};
   try{const W=(i1-i0)*CELL,H=(j1-j0)*CELL;ch.tex=mkChunkTex(i0,i1,j0,j1);const gm=new T.Mesh(new T.PlaneGeometry(W,H),new T.MeshBasicMaterial({map:ch.tex}));gm.rotation.x=-Math.PI/2;gm.position.set(i0*CELL+W/2,0,j0*CELL+H/2);scene.add(gm);
    for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++){buildCell(i,j);buildFurn(i,j)}for(let i=i0;i<i1;i++)for(let j=j0;j<j1;j++)buildRb(i,j);chunkParked(i0,i1,j0,j1,a*31+b*17+5)}finally{delete scene.add}
   scene.add(ch.g);{const g0=ch.g,up=g0.updateMatrixWorld;g0.matrixAutoUpdate=false;let n=-1,t=0,n0t=performance.now();g0.updateMatrixWorld=function(f){const w=performance.now();if(n!==this.children.length||w>t){n=this.children.length;t=w+(VITE&&w-n0t>14000?6000:900)+Math.random()*500;up.call(this,true)}}}ch.bl=BL.slice(n0[0]);ch.pr=PR.slice(n0[1]);ch.bd=builds.slice(n0[2]);ch.pk=parked.slice(n0[3]);ch.is=islands.slice(n0[4]);ch.cu=CULL.slice(n0[5]);ch.bl.forEach(q=>q.ch=ch);ch.pr.forEach(q=>q.ch=ch);CH.set(a+","+b,ch);return ch}
  function dropChunk(k,ch){ch.dead=true;scene.remove(ch.g);rm(BL,ch.bl);rm(PR,ch.pr);rm(builds,ch.bd);rm(parked,ch.pk);rm(islands,ch.is);rm(CULL,ch.cu);try{ch.g.traverse(o=>{if(o.isMesh&&o.geometry&&/^(Box|Plane|Sphere|Cylinder|Cone)Geometry$/.test(o.geometry.type))o.geometry.dispose()});ch.tex.dispose();ch.tex.image.width=ch.tex.image.height=1}catch(e){}CH.delete(k)}
  window.NBstream=function(px,pz,force){if(!force&&(++fr%5))return;const R=mobile?250:540,wants=[];for(let a=0;a<CBL.length-1;a++)for(let b=0;b<CBL.length-1;b++){const cx=(CBL[a]+CBL[a+1])*CELL/2,cz=(CBL[b]+CBL[b+1])*CELL/2,hw=(CBL[a+1]-CBL[a])*CELL/2,hh=(CBL[b+1]-CBL[b])*CELL/2,dx=Math.max(0,Math.abs(px-cx)-hw),dz=Math.max(0,Math.abs(pz-cz)-hh),d=Math.hypot(dx,dz);wants.push([d,a,b])}
   wants.sort((q,w)=>q[0]-w[0]);let made=0;for(const [d,a,b] of wants){if(d>R)break;if(!CH.has(a+","+b)){genChunk(a,b);made++;if(!force&&made>=(d<260?2:1))break}}
   if(!force)CH.forEach((ch,k)=>{const cx=(CBL[ch.a]+CBL[ch.a+1])*CELL/2,cz=(CBL[ch.b]+CBL[ch.b+1])*CELL/2,hw=(CBL[ch.a+1]-CBL[ch.a])*CELL/2,hh=(CBL[ch.b+1]-CBL[ch.b])*CELL/2,d=Math.hypot(Math.max(0,Math.abs(px-cx)-hw),Math.max(0,Math.abs(pz-cz)-hh));if(d>R+(mobile?70:160))dropChunk(k,ch)})};
  window.NBchunks=CH;window.NBstream(0,0,true)}
 pedP=new T.Group();scene.add(pedP);pedP.visible=false;let PCH=5;try{const v=parseInt(localStorage.getItem("crch2"));if(v>=0&&v<6)PCH=v}catch(e){}
 const setPCh=i=>{PCH=i;try{localStorage.setItem("crch2",String(i))}catch(e){}loadChar(i,gl=>{pedP.clear();pedP.add(fitChar(gl.scene));const o={mix:null};setupAnim(o,gl);pedP.userData.o=o})};window.NBch=()=>{setPCh((PCH+1)%6);say(["Mage","Rôdeur","Voleur","Clerc","Guerrier","Moine"][PCH],1.6)};setPCh(PCH);
 return true}
