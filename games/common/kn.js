/* Personnages Kenney (CC0) + mascotte Quaternius (CC0). Les animations reçoivent les noms KayKit utilisés par les jeux. */
(function(){const B=(document.currentScript&&document.currentScript.src||location.href).replace(/[^\/]*$/,"")+"kn/";
const KN=window.KN={B};
const gl=(T,u,n)=>new Promise(r=>{n=n||0;const fail=()=>{if(n<4)setTimeout(()=>gl(T,u+(u.indexOf("?")<0?"?":"&")+"r="+n,n+1).then(r),1200*(n+1));else r(null)};try{new T.GLTFLoader().load(u,g=>r(g),undefined,fail)}catch(e){fail()}});
const img=(u,n)=>new Promise(r=>{n=n||0;const i=new Image();i.onload=()=>r(i);i.onerror=()=>{if(n<4)setTimeout(()=>img(u.split("?")[0]+"?r="+n,n+1).then(r),1200*(n+1));else r(null)};i.src=u});
let cc=null;
KN.clips=function(T){if(cc)return cc;
  const map={Idle_A:"idle",Running_A:"run",Jump_Idle:"jump",Jump_Start:"jump",Hit_A:"crouch",Throw:"punch",Walking_A:"walk"};
  const files=["idle","run","jump","crouch","punch","kick","attack","death","walk"];
  return cc=Promise.all(files.map(f=>gl(T,B+"a-"+f+".glb"))).then(a=>{
    const by={};a.forEach((g,i)=>{if(!g)return;const c=g.animations.find(x=>!/Targeting/.test(x.name));if(c)by[files[i]]=c});
    const out=[];for(const k in map){const c=by[map[k]];if(c){const d=c.clone();d.name=k;out.push(d)}}
    for(const f in by){const d=by[f].clone();d.name="K_"+f;out.push(d)}
    return{animations:out,by}})};
KN.model=function(T,model,skin){
  if(/^(Male|Female)_/.test(model))return KN.human(T,model,skin);
  return Promise.all([gl(T,B+"character-"+model+".glb"),img(B+"s-"+skin+".png")]).then(([g,im])=>{
    if(!g)return null;if(im){const c=document.createElement("canvas");c.width=im.width;c.height=im.height;c.getContext("2d").drawImage(im,0,0);const t=new T.CanvasTexture(c);t.flipY=false;if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;
      g.scene.traverse(m=>{if(m.isMesh){try{delete m.geometry.attributes.color;delete m.geometry.attributes.color_1}catch(e){}m.material=new T.MeshLambertMaterial({map:t,color:0xffffff})}})}
    return g})};
KN.mascot=function(T){return gl(T,B+"mascot.glb").then(g=>{if(!g)return null;
  const map={Idle_A:"Idle",Running_A:"Run",Jump_Idle:"Jump_Idle",Jump_Start:"Jump",Hit_A:"HitReact",Throw:"Punch"};const out=[];
  for(const k in map){const c=g.animations.find(x=>x.name===map[k]);if(c){const d=c.clone();d.name=k;out.push(d)}}
  g.animations=out;return g})};

/* Humains (Modular Character Outfits Fantasy + Universal Animation Library, CC0) */
let hc=null;
KN.hclips=function(T){if(hc)return hc;
  const map={Idle_A:"Idle_Loop",Running_A:"Jog_Fwd_Loop",Jump_Idle:"Jump_Loop",Jump_Start:"Jump_Start",Hit_A:"Hit_Chest",Throw:"Punch_Jab",Walking_A:"Walk_Loop",
   K_idle:"Idle_Loop",K_run:"Jog_Fwd_Loop",K_jump:"Jump_Loop",K_crouch:"Crouch_Idle_Loop",K_punch:"Punch_Jab",K_kick:"Melee_Hook",K_attack:"Sword_Regular_A",K_death:"Death01",K_walk:"Walk_Loop",K_hit:"Hit_Knockback",K_block:"Sword_Block",K_dash:"Sword_Dash",K_cross:"Punch_Cross"};
  return hc=gl(T,B+"h-anims.glb").then(g=>{const out=[];if(g){for(const k in map){const c=g.animations.find(x=>x.name===map[k]);if(c){const d=c.clone();d.name=k;out.push(d)}}}return{animations:out,by:{}}})};
/* nom: Male_Ranger | Female_Ranger | Male_Peasant | Female_Peasant ; tex: ranger1..3 / peasant1..3 */
KN.human=function(T,name,tex){const F=/^Female/.test(name);
  const mk=im=>{if(!im)return null;const c=document.createElement("canvas");c.width=im.width;c.height=im.height;c.getContext("2d").drawImage(im,0,0);const t=new T.CanvasTexture(c);t.flipY=false;if(T.SRGBColorSpace)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t};
  return Promise.all([gl(T,B+"h-"+name+".glb"),img(B+"h-"+tex+".webp"),img(B+(F?"h-skinF":"h-skinM")+".webp"),img(B+"h-eye.webp"),img(B+(F?"h-hair2":"h-hair1")+".webp")]).then(([g,im,sk,ey,ha])=>{
    if(!g)return null;const tt={o:mk(im),s:mk(sk),e:mk(ey),h:mk(ha)};
    g.scene.traverse(m=>{if(!m.isMesh)return;try{delete m.geometry.attributes.color}catch(e){}
      const n=(m.material&&m.material.name)||m.name||"";const k=/Skin/.test(n)?"s":/Eyes/.test(n)?"e":/Hair/.test(n)?"h":"o";
      const o={map:tt[k],color:0xffffff};if(k==="h"){o.transparent=true;o.alphaTest=.4;o.color=({1:0x5a3a22,2:0xd2a85a,3:0x241912})[+(tex.slice(-1))]||0x5a3a22}
      m.material=new T.MeshLambertMaterial(o)});
    return g})};

/* Mini Characters Kenney (CC0) : tous partagent le même squelette et les mêmes animations */
let mc=null;
KN.mclips=function(T){if(mc)return mc;
  const map={Idle_A:"idle",Running_A:"sprint",Jump_Idle:"fall",Jump_Start:"jump",Hit_A:"crouch",Throw:"attack-melee-right",Walking_A:"walk"};
  return mc=gl(T,B+"mini-male-a.glb").then(g=>{const out=[];if(g){for(const k in map){const c=g.animations.find(x=>x.name===map[k]);if(c){const d=c.clone();d.name=k;out.push(d)}}}return{animations:out,by:{}}})};
KN.mini=function(T,name){return gl(T,B+"mini-"+name+".glb")};
})();
