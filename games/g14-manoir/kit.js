/* Maisons modulaires (Kenney Fantasy Town Kit, CC0) */
window.KIT=(function(){
 const S=7;
 function build(T,get,o){/* o:{cw,cd,floors,roof:"red"|"teal"|"point",wood,door:true} origin = milieu du bord avant */
  const g=new T.Group(),cw=o.cw,cd=o.cd,fl=o.floors||1,wp=o.wood?"wall-wood":"wall";
  const put=(n,x,y,z,ry,sc)=>{const m=get(n);if(!m)return;const w=new T.Group();w.add(m);w.scale.setScalar(sc||S);w.rotation.y=ry||0;w.position.set(x,y,z);g.add(w)};
  const X=i=>-cw*S/2+(i+.5)*S,Z=j=>-cd*S+(j+.5)*S;
  const ROT={E:0,W:Math.PI,S:-Math.PI/2,N:Math.PI/2};
  const corner={ // coin: rotation à tester
   FL:-Math.PI/2,FR:0,BR:Math.PI/2,BL:Math.PI};
  {const inner=new T.Mesh(new T.BoxGeometry(cw*S-.8,fl*S,cd*S-.8),new T.MeshLambertMaterial({color:'#5a4638'}));inner.position.set(0,fl*S/2,-cd*S/2);g.add(inner)}
  for(let f=0;f<fl;f++){const y=f*S;
   for(let i=0;i<cw;i++)for(let j=0;j<cd;j++){
    const edge=i===0||i===cw-1||j===0||j===cd-1;if(!edge)continue;
    const cx=X(i),cz=Z(j);
    const isC=(i===0||i===cw-1)&&(j===0||j===cd-1);
    if(isC){const k=(j===cd-1?"F":"B")+(i===0?"L":"R");put(o.wood?"wall-wood-corner":"wall-corner",cx,y,cz,corner[k]);continue}
    if(j===cd-1){const mid=(cw-1)/2;let n=wp;if(f===0&&i===mid)n=o.wood?"wall-wood-door":"wall-door";else if(i%2===1||cw<=3&&f>0)n=o.wood?"wall-wood-window-shutters":"wall-window-shutters";put(n,cx,y,cz,ROT.S)}
    if(j===0)put((i%2===1||f>0)?"wall-window-small":wp,cx,y,cz,ROT.N);
    if(i===0)put(j%2===0&&cd>2?"wall-window-small":wp,cx,y,cz,ROT.W);
    if(i===cw-1)put(j%2===0&&cd>2?"wall-window-small":wp,cx,y,cz,ROT.E)}}
  const top=fl*S;
  if(o.roof==="point"){put("roof-point",0,top,-cd*S/2,0,Math.max(cw,cd)*S*1.02)}
  else{const hi=o.roof==="red",R=hi?"roof-high":"roof",RC=hi?"roof-high-corner":"roof-corner";
   for(let i=0;i<cw;i++){
    for(let j=0;j<cd;j+=1){const front=j>=cd/2;const cx=X(i),cz=Z(j);const endc=(i===0||i===cw-1);
     if(endc){const k=(front?"F":"B")+(i===0?"L":"R");put(RC,cx,top,cz,{FL:0,FR:Math.PI/2,BR:Math.PI,BL:-Math.PI/2}[k])}
     else put(R,cx,top,cz,front?Math.PI/2:-Math.PI/2)}}
   put("chimney",X(cw-2)+.5,top+S*.3,Z(0)+.2,0)}
  return g}
 return{build,S}})();
