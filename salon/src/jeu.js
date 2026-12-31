/* LA SALLE : caméra, toucher, réseau, écran */
import * as T from 'three';import {RealtimeClient} from '@supabase/realtime-js';import {batis,bouge,choses,sols,hauteur,JEUX,NOMS,W,D,M} from './salle.js';import {HEROS,P,pret,ajoute,retire,habille,bulle,geste,depart,chemin,avance} from './gens.js';import {bloc} from './outils.js';
const $=i=>document.getElementById(i),URL0='https://xhlbeaqntiejtvecmpxc.supabase.co',CLE=window.NB_CLE,LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const moi={id:Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),name:(LS.g('pn_salon_name')||'').slice(0,14),hero:HEROS[LS.g('pn_salon_hero')]?LS.g('pn_salon_hero'):'knight',acc:0};
/* image */
const cv=$('cv');let R;/* appareil sans 3D : on garde la discussion */const plat2=!(()=>{try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});return 1}catch(e){R={setPixelRatio(){},getPixelRatio:()=>1,setSize(){},shadowMap:{},render(){},compile(){}};document.body.classList.add('sans3d');return 0}})();R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.toneMapping=T.NoToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene;S.background=new T.Color(0x12062e);const cam=new T.OrthographicCamera(-1,1,1,-1,-40,190),vue=new T.Vector3(15,1,15);let zoom=1;
S.add(new T.HemisphereLight(0xd8c8ff,0x7a3a8a,2.1));const so=new T.DirectionalLight(0xffe6c8,2.3);so.position.set(W/2+12,34,D/2+19);so.target.position.set(W/2,0,D/2);so.castShadow=true;so.shadow.mapSize.set(2048,2048);Object.assign(so.shadow.camera,{left:-33,right:33,top:30,bottom:-30,near:1,far:95});so.shadow.bias=-.001;so.shadow.normalBias=.05;S.add(so,so.target);
const DIR=new T.Vector3(1,.86,1).normalize();
function cadre(){const w=innerWidth,h=innerHeight;R.setSize(w,h,false);const v=(w<h?11.5:8.6)/zoom;cam.top=v;cam.bottom=-v;cam.right=v*w/h;cam.left=-cam.right;cam.updateProjectionMatrix()}addEventListener('resize',cadre);cadre();
/* compte */
function session(){try{const e=JSON.parse(LS.g('sb-xhlbeaqntiejtvecmpxc-auth-token')),t=e.access_token,u=e.user&&e.user.id;return!t||!u||e.expires_at&&e.expires_at*1e3<Date.now()-1e3?null:{tok:t,uid:u}}catch(e){return null}}
async function compte(){const s=session();if(!s)return null;try{const r=await fetch(URL0+'/rest/v1/profiles?select=username&id=eq.'+s.uid,{headers:{apikey:CLE,Authorization:'Bearer '+s.tok}}),j=await r.json();if(j[0]&&j[0].username)return{...s,name:j[0].username}}catch(e){}return null}
/* mots */
const GROS=/(?:\b|^)(?:con+(?:ne|ard|nard)?s?|connasse|putain|pute|salop\w*|encul\w*|merde|nique\w*|ntm|fdp|pd|tg|bite|couille\w*|batard|bâtard|chienne|negr\w*|nègre|nazi|suicide|viol\w*)(?:\b|$)/gi;
const filtre=n=>String(n).replace(/https?:\/\/\S+|www\.\S+|\S+\.(?:com|fr|net|org|io|gg|tv)\b\S*/gi,'***').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'***').replace(/(?:\+?\d[\s.\-]?){8,}/g,'***').replace(GROS,'***').slice(0,80);
function ligne(n,t,c){const d=document.createElement('div');d.innerHTML='<b></b> <span></span>';d.firstChild.textContent=n;d.lastChild.textContent=t;if(c)d.className='i';else d.setAttribute('data-nt','');const l=$('log');l.appendChild(d);while(l.children.length>60)l.firstChild.remove();l.scrollTop=l.scrollHeight;clearTimeout(d.t);setTimeout(()=>d.classList.add('vieux'),14000)}
const dit=(n,t)=>{if(t){bulle(n,t);ligne(n.name+' :',t)}};
/* message privé */
let cible=null,dernier=null;function prive(id){const e=id&&P[id];cible=e?id:null;$('cm').textContent=e?'🔒':'🌍';$('ci').placeholder=e?'Privé à '+e.name+'…':'Écris un message…'}
$('cm').onclick=()=>{cible?prive(null):dernier&&P[dernier]?prive(dernier):ligne('ℹ️','Touche un joueur puis « Message privé ».',1)};
/* réseau */
let net={send(){}},enLigne=false,essai=0;
const etat=chem=>{const e=P[moi.id];e&&net.send('st',{id:moi.id,name:moi.name,hero:moi.hero,x:+e.x.toFixed(2),z:+e.z.toFixed(2),a:e.act?'sit':null,ay:e.act?e.act.y:0,ar:e.act?+e.act.r.toFixed(2):0,acc:moi.acc,path:chem?e.path.slice(0,90).map(t=>[+t[0].toFixed(2),+t[1].toFixed(2)]):null})};
const acte=(e,n)=>{if(n.a){e.act={y:Math.max(0,Math.min(7,+n.ay||0)),r:+n.ar||0};e.x=+n.x;e.z=+n.z;e.path=[]}else e.act=null;e.acc=n.acc?1:0};
const SUR={st(n){if(n.id===moi.id||!isFinite(n.x)||!isFinite(n.z))return;const e=P[n.id],nom=String(n.name||'?');if(e){e.last=Date.now();e.nom=nom.slice(0,20);e.name=nom.slice(0,14);if(e.el.textContent!==e.name)e.el.textContent=e.name;acte(e,n);if(HEROS[n.hero]&&n.hero!==e.hero)habille(e,n.hero);if(!e.act){if(Array.isArray(n.path)){e.vise=null;e.path=n.path.slice(0,90).filter(p=>isFinite(p[0])&&isFinite(p[1]));if(Math.hypot(e.x-n.x,e.z-n.z)>5){e.x=n.x;e.z=n.z}}else if(!e.path.length&&Math.hypot(e.x-n.x,e.z-n.z)>.6)e.path=[[n.x,n.z]]}}
  else if(Object.keys(P).length<40){ajoute(S,{id:n.id,name:filtre(nom).slice(0,14),hero:HEROS[n.hero]?n.hero:'knight',x:n.x,z:n.z}).then(t=>{t.nom=nom.slice(0,20);acte(t,n);compteur()});ligne('👋',filtre(nom).slice(0,14)+' est dans la salle',1);etat(false)}},
 bye(n){if(n.id!==moi.id){retire(S,n.id);compteur()}},chat(n){const e=P[n.id];e&&n.id!==moi.id&&dit(e,filtre(n.t||''))},
 fx(n){const e=P[n.id];if(!e||n.id===moi.id)return;if(isFinite(n.a))e.vise=+n.a;const t=filtre(n.e||'').slice(0,24);bulle(e,t,2500);if(n.b){ballon(e,n.b===1);geste(e,'throw')}else geste(e,'use')},
 em(n){const e=P[n.id];e&&n.id!==moi.id&&geste(e,String(n.e))},dm(n){const e=P[n.id];e&&n.to===moi.id&&window.__mp&&window.__mp(e.id)}};
const recu=(t,m)=>{try{m&&SUR[t]&&SUR[t](m)}catch(e){}};
async function branche(){let ok=false;try{const c=new RealtimeClient(URL0.replace('https','wss')+'/realtime/v1',{params:{apikey:CLE}}),k=c.channel('pn-salle',{config:{broadcast:{self:false,ack:false}}});for(const e in SUR)k.on('broadcast',{event:e},({payload:p})=>recu(e,p));ok=await new Promise(r=>{const t=setTimeout(()=>r(false),7000);k.subscribe(s=>{if(s==='SUBSCRIBED'){clearTimeout(t);enLigne=true;compteur();r(true);etat(false)}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'||s==='CLOSED'){enLigne=false;compteur()}})});net={send:(e,p)=>{k.send({type:'broadcast',event:e,payload:p})}}}catch(e){}
 essai=1;if(!ok){const b=new BroadcastChannel('pn-salle-local');b.onmessage=t=>recu(t.data.e,t.data.m);const v=net.send;net={send:(e,m)=>{b.postMessage({e,m});try{v(e,m)}catch(q){}}}}}
function compteur(){const n=Object.keys(P).length;$('cnt').textContent=n+(n>1?' joueurs':' joueur');$('mode').textContent=enLigne||!essai?'':'· hors ligne';$('inv').classList.toggle('seul',n<2)}
/* ballon de basket */
const BA=[];function ballon(n,ok){const b=bloc(.26,.26,.26,0xff7a1a,0,0,0,{sans:1});b.children[0].geometry=new T.SphereGeometry(.24,14,10);const c=n.vise??Math.PI,sx=Math.sin(c),sz=Math.cos(c);S.add(b);BA.push({b,t:-.35,x:n.x,z:n.z,ex:n.x+sx*(ok?3.1:3.5),ez:n.z+sz*(ok?3.1:3.5),ok})}
/* fiche d'une borne */
let jeuOuvert=0;const aMoi=id=>{try{return(JSON.parse(LS.g('nbTous')||'[]')).includes(id)}catch(e){return false}};
function fiche(id){jeuOuvert=id;const f={25:'_race',27:'_donjon',28:'_ciel'}[id]||id;$('bImg').src='../assets/aventures/a'+f+'.webp?v=2';$('bNom').textContent=NOMS[id];const b=id>=25&&id!==26||aMoi(id);$('bJ').textContent=b?'▶ JOUER':'🎁 L’OBTENIR';$('bTx').textContent=b?'':'Cette cartouche est dans les boîtes ou la boutique.';$('borne').style.display='flex'}
$('bJ').onclick=()=>{part('../index.html?jouer='+jeuOuvert)};$('bA').onclick=()=>{$('borne').style.display='none';liste()};$('bX').onclick=()=>{$('borne').style.display='none'};
/* tous les jeux : la salle garde peu de machines, la liste peut grandir */
function liste(){const l=$('jeux');if(!l.children.length)for(const id of[25,28,27,...JEUX.filter(i=>i<25||i===26)]){const f={25:'_race',27:'_donjon',28:'_ciel'}[id]||id,b=document.createElement('button');b.type='button';b.innerHTML='<img loading="lazy" alt="" src="../assets/aventures/a'+f+'.webp?v=2"><b>'+NOMS[id]+'</b>';b.onclick=()=>{$('tous').style.display='none';fiche(id)};l.appendChild(b)}$('tous').style.display='flex'}$('tX').onclick=()=>{$('tous').style.display='none'};
/* ce que fait chaque chose */
const ASTUCES=['Touche une borne pour jouer !','Monte l’escalier : il y a un jacuzzi géant.','La vieille télé est en haut, prends un coussin.','Va sur la piste, tu danses tout seul.','Panier ! Touche le jeu de basket.','Ici, on ne donne jamais son vrai nom.','Appuie sur INVITER pour faire venir un ami.','Les machines à boules donnent des boîtes.'];let ast=0,serie=0;
function fait(n,c){const env=(e,b)=>{bulle(n,e,2500);net.send('fx',{id:moi.id,e,a:+(n.vise??0).toFixed(2),b:b||0})};
 if(c.k==='borne'){geste(n,'use');net.send('fx',{id:moi.id,e:'🕹️ '+NOMS[c.jeu],a:+c.a.toFixed(2)});fiche(c.jeu)}
 else if(c.k==='tele'){geste(n,'use');env('📺');liste()}
 else if(c.k==='dj'){geste(n,'danse');env('🎧')}
 else if(c.k==='auto'){geste(n,'danse');env('😎')}
 else if(c.k==='basket'){const ok=Math.random()<.6;serie=ok?serie+1:0;geste(n,'throw');ballon(n,ok);setTimeout(()=>env(ok?serie>1?'🏀 '+serie+' de suite !':'🏀 Panier !':'Raté…',ok?1:2),900)}
 else if(c.k==='boite'){geste(n,'use');env('🎁');$('boite').style.display='flex'}
 else if(c.k==='tickets'){geste(n,'use');env('🎟️')}
 else if(c.k==='table'){geste(n,'throw');env(c.e)}
 else if(c.k==='juke'){geste(n,'use');env('🎵')}
 else if(c.k==='gerant'){geste(n,'wave');ligne('🧢 Le gérant :',ASTUCES[ast++%ASTUCES.length],1)}
 else if(c.k==='assis'){n.x=c.sx;n.z=c.sz;n.act={y:c.sy+.02,r:c.a};if(c.eau){bulle(n,'💦',2000)}etat(false)}}
$('oJ').onclick=()=>part('../index.html?boite=1');$('oX').onclick=()=>{$('boite').style.display='none'};
function va(x,z,puis,a){const n=P[moi.id];if(!n||!n.mx)return;n.act=null;n.busy=0;n.vise=a??null;n.path=chemin(n.x,n.z,x,z);n.arrive=puis||null;etat(true)}
/* toucher */
const ray=new T.Raycaster,xy=new T.Vector2,sol=new T.Plane(new T.Vector3(0,1,0),0),pt=new T.Vector3,doigts=new Map;let deb=null,ecart=0;
cv.addEventListener('pointerdown',e=>{doigts.set(e.pointerId,[e.clientX,e.clientY]);if(doigts.size===1)deb=[e.clientX,e.clientY];else{deb=null;const[a,b]=[...doigts.values()];ecart=Math.hypot(a[0]-b[0],a[1]-b[1])}document.activeElement&&document.activeElement.blur&&document.activeElement.blur()});
cv.addEventListener('pointermove',e=>{if(!doigts.has(e.pointerId))return;doigts.set(e.pointerId,[e.clientX,e.clientY]);if(doigts.size===2){const[a,b]=[...doigts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);zoom=Math.max(.55,Math.min(1.7,zoom*d/(ecart||d)));ecart=d;cadre()}});
cv.addEventListener('wheel',e=>{zoom=Math.max(.55,Math.min(1.7,zoom*(e.deltaY>0?.92:1.08)));cadre()},{passive:true});
const fin=e=>{doigts.delete(e.pointerId)};cv.addEventListener('pointercancel',fin);
cv.addEventListener('pointerup',e=>{fin(e);if(!deb||Math.hypot(e.clientX-deb[0],e.clientY-deb[1])>14)return;deb=null;const n=P[moi.id];if(!n)return;xy.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(xy,cam);
 /* un joueur ? */let m=null,md=34;for(const id in P){const q=P[id];if(q.me)continue;const s=ecran(q.x,q.grp.position.y+1.1,q.z),d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<md){md=d;m=q}}if(m){joueur(m);return}
 const h=ray.intersectObjects(choses,false)[0];if(h){const c=h.object.userData.c;if(c.k==='assis'&&Object.values(P).some(q=>q!==n&&q.act&&Math.hypot(q.x-c.sx,q.z-c.sz)<.7)){bulle(n,'Occupé !',2000);return}va(c.x,c.z,()=>fait(n,c),c.a);marque(c.x,c.z);return}
 const hs=ray.intersectObjects(sols,false)[0];if(hs?pt.copy(hs.point):ray.ray.intersectPlane(sol,pt)){const x=Math.max(.7,Math.min(W-.5,pt.x)),z=Math.max(.7,Math.min(D-.5,pt.z));va(x,z);marque(x,z)}});
const mk=new T.Mesh(new T.RingGeometry(.28,.42,28),new T.MeshBasicMaterial({color:0xffcf3f,transparent:true,depthTest:false}));mk.rotation.x=-Math.PI/2;mk.renderOrder=5;mk.visible=false;S.add(mk);let mt=0;function marque(x,z){mk.position.set(x,hauteur(x,z)+.14,z);mk.visible=true;mt=.6}
const v3=new T.Vector3;function ecran(x,y,z){v3.set(x,y,z).project(cam);return[(v3.x*.5+.5)*innerWidth,(.5-v3.y*.5)*innerHeight]}
/* carte d'un joueur */
function joueur(n){$('pn').textContent=n.name;$('pi').textContent=n.acc?'Joueur avec compte':'Invité';$('pm').textContent='';const c=$('pcard');c.dataset.id=n.id;$('pf').style.display=n.acc?'block':'none';c.style.display='flex'}
$('pxc').onclick=()=>$('pcard').style.display='none';$('pw').onclick=()=>{const n=P[moi.id];geste(n,'wave');net.send('em',{id:moi.id,e:'wave'});$('pcard').style.display='none'};
let cpt=null;$('pf').onclick=async()=>{const n=P[$('pcard').dataset.id];if(!n)return;const m=$('pm');if(!cpt){m.textContent='Il faut un compte pour ajouter des amis.';return}m.textContent='…';try{const r=await fetch(URL0+'/rest/v1/rpc/nebula_friend_request',{method:'POST',headers:{apikey:CLE,Authorization:'Bearer '+(session()||cpt).tok,'Content-Type':'application/json'},body:JSON.stringify({pseudo:n.nom||n.name})});if(r.ok)m.textContent='Demande envoyée ✓';else{const j=await r.json().catch(()=>null);m.textContent=j&&j.message||'Impossible pour le moment.'}}catch(e){m.textContent='Pas de connexion.'}};
/* barre */
$('cs').onclick=()=>window.__envoi&&window.__envoi();$('ci').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('cs').onclick()};
document.querySelectorAll('[data-em]').forEach(b=>b.onclick=()=>{const n=P[moi.id];if(!n)return;n.act=null;geste(n,b.dataset.em);net.send('em',{id:moi.id,e:b.dataset.em})});
$('inv').onclick=async()=>{const u=location.origin+location.pathname.replace(/index\.html$/,'')+'?de=ami',t=window.NBL==='en'?'Join me in the PoP Nebula arcade!':'Rejoins-moi dans la Salle PoP Nebula !';try{if(navigator.share){await navigator.share({title:'PoP Nebula',text:t,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(u);ligne('✅','Lien copié. Envoie-le à un ami.',1)}catch(e){ligne('🔗',u,1)}};
let parti=0;function part(u){if(parti)return;parti=1;try{net.send('bye',{id:moi.id})}catch(e){}$('load').style.display='flex';setTimeout(()=>{window.__freeGl&&window.__freeGl();location.href=u},90)}
$('quit').onclick=()=>part('../index.html');
/* héros */
function choix(premier){const h=$('heroes');h.innerHTML='';for(const k in HEROS){const b=document.createElement('button');b.type='button';b.className='hb'+(k===moi.hero?' on':'');b.innerHTML='<img src="portraits/'+k+'.webp" alt=""><b>'+HEROS[k].n+'</b>';b.onclick=()=>{moi.hero=k;[...h.children].forEach(q=>q.classList.remove('on'));b.classList.add('on')};h.appendChild(b)}$('nm').value=moi.name;$('nm').disabled=!!cpt;$('acc').textContent=cpt?'Ton pseudo est celui de ton compte.':'';$('err').textContent='';$('login').style.display='flex'}
$('chg').onclick=()=>choix();$('go').onclick=async()=>{const v=($('nm').value||'').replace(/[^\p{L}\p{N} _\-]/gu,'').trim().slice(0,14);if(!cpt){if(v.length<2){$('err').textContent='Choisis un pseudo (2 lettres minimum).';return}if(filtre(v).includes('***')){$('err').textContent='Ce pseudo n’est pas autorisé.';return}moi.name=v}LS.s('pn_salon_name',moi.name);LS.s('pn_salon_hero',moi.hero);$('login').style.display='none';const n=P[moi.id];if(n){n.name=moi.name;n.el.textContent=moi.name;await habille(n,moi.hero);etat(false)}};
/* boucle */
let der=performance.now(),tps=0,lent=0;function tourne(t){requestAnimationFrame(tourne);if(parti)return;const dt=Math.min(.05,(t-der)/1e3);lent=lent*.96+(t-der)*.04;der=t;tps+=dt;if(tps>6&&lent>34&&R.getPixelRatio()>1.05){R.setPixelRatio(Math.max(1,R.getPixelRatio()-.5));lent=20;cadre()}
 bouge(tps,dt);for(const id in P){const n=P[id];avance(n,dt);const s=ecran(n.grp.position.x,n.grp.position.y+2.75,n.grp.position.z);n.el.style.transform=`translate(-50%,-100%) translate(${s[0]|0}px,${s[1]|0}px)`;n.bb.style.transform=`translate(-50%,-100%) translate(${s[0]|0}px,${(s[1]|0)-24}px)`;if(!n.me&&Date.now()-n.last>9e3){retire(S,id);compteur()}}
 for(let i=BA.length;i--;){const b=BA[i];b.t+=dt*1.25;const u=Math.max(0,b.t);b.b.visible=b.t>0;if(u<=1)b.b.position.set(b.x+(b.ex-b.x)*u,1.9+(b.ok?.45:.6)*u+2.2*4*u*(1-u)*.55,b.z+(b.ez-b.z)*u);else b.b.position.y-=dt*(4+u*5);if(u>1.45){S.remove(b.b);BA.splice(i,1)}}
 if(mk.visible){mt-=dt;mk.scale.setScalar(1+(.6-mt)*1.2);mk.material.opacity=Math.max(0,mt/.6);if(mt<=0)mk.visible=false}
 const m=P[moi.id];if(m){const k=1-Math.exp(-dt*4);vue.x+=(m.x-vue.x)*k;vue.z+=(m.z-vue.z)*k;vue.y+=(hauteur(m.x,m.z)-vue.y)*k}
 const vy=vue.y+2.2,vx=Math.max(5,Math.min(W-5,vue.x)),vz=Math.max(5,Math.min(D-3,vue.z));cam.position.set(vx,vy,vz).addScaledVector(DIR,60);cam.lookAt(vx,vy,vz);R.render(S,cam)}
async function va0(){const pol=document.fonts?document.fonts.load('40px PopTitre').catch(()=>{}):0;const c=compte();await pol;const t0=plat2?0:Promise.all([batis(S),pret()]);cpt=await c;if(cpt){moi.name=cpt.name;moi.acc=1}else if(moi.name.length<2)moi.name='Joueur'+Math.floor(1e3+Math.random()*9e3);await t0;
 const n=await ajoute(S,{id:moi.id,name:moi.name,hero:moi.hero,...depart()},true);n.grp.rotation.y=Math.PI/4;vue.set(n.x,hauteur(n.x,n.z),n.z);R.shadowMap.needsUpdate=true;R.compile(S,cam);if(plat2){$('fond').style.display='flex';setInterval(()=>{for(const id in P)if(!P[id].me&&Date.now()-P[id].last>9e3){retire(S,id);compteur()}},3000)}else requestAnimationFrame(t=>{der=t;tourne(t)});compteur();document.body.classList.add('pret');setTimeout(()=>$('load').style.display='none',120);await branche();etat(false);compteur();
 setInterval(()=>{document.hidden||etat(false)},2500);addEventListener('pagehide',()=>net.send('bye',{id:moi.id}));document.addEventListener('visibilitychange',()=>{document.hidden?net.send('bye',{id:moi.id}):etat(false)})}
window.__salon={cle:CLE,jeton(){const s=session();return s&&s.tok},ligne,filtre,bulle:dit,prive,cible:()=>cible,piece:()=>'salle',dernier(id){dernier=id;const c=$('cm');c.style.outline='3px solid #f5c';setTimeout(()=>c.style.outline='',2500)},P,me:moi,net:()=>net,va,choses,cam};
va0().catch(e=>{console.error(e);$('load').textContent='Impossible d’ouvrir la salle. Réessaie.'});
