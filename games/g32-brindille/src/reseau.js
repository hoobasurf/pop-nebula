/* Les autres joueurs en direct. Aucun texte ne circule : seulement des positions, des numéros de gestes et de bulles.
   Le pseudo affiché vient du serveur (compte PoP) ; sans compte, un surnom tiré au hasard dans une liste. */
const U='https://xhlbeaqntiejtvecmpxc.supabase.co',K='sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3',Q=new URLSearchParams(location.search),LOC=Q.has('local');
const A1=['Noisette','Brocoli','Escargot','Marmotte','Trèfle','Radis','Pissenlit','Caillou','Moustache','Tartine','Crapaud','Mirabelle','Chausson','Citrouille','Bourdon'],A2=['cosmique','turbo','ninja','de feu','du dimanche','atomique','sauvage','en folie','magique','électrique','bizarre','à réaction','des bois','à plumes'];
export const id=[...crypto.getRandomValues(new Uint8Array(6))].map(v=>v.toString(16).padStart(2,'0')).join('');
export const net={n:0,ok:false,salle:'',js:{}};
let ch=null,sb=null,cb=()=>{},moi={},num=1,prive='',dern=0,ex='',noms={},att=null;
export const surnom=s=>(A1[s%A1.length]||A1[0])+' '+(A2[Math.floor(s/16)%A2.length]||A2[0]);
export const graine=Math.floor(Math.random()*224);
const jeton=()=>{try{const s=JSON.parse(localStorage.getItem('sb-xhlbeaqntiejtvecmpxc-auth-token'));return s&&s.access_token&&s.expires_at*1000>Date.now()+5000?s.access_token:''}catch(e){return''}};
const rpc=(n,b)=>{const j=jeton();return fetch(U+'/rest/v1/rpc/'+n,{method:'POST',headers:Object.assign({'Content-Type':'application/json',apikey:K},j?{Authorization:'Bearer '+j}:{}),body:JSON.stringify(b||{})}).then(r=>r.ok?r.json():null).catch(()=>null)};
export const connecte=()=>!!jeton();
function script(){return new Promise((ok,non)=>{if(window.supabase)return ok();const s=document.createElement('script');s.src='../../assets/supabase.js';s.onload=()=>window.supabase?ok():non();s.onerror=non;document.head.appendChild(s)})}
export function envoyer(t,m={}){if(!ch||!net.ok)return;const p={...m,t,i:id};try{LOC?ch.postMessage(p):ch.send({type:'broadcast',event:'m',payload:p})}catch(e){}}
const nb=(v,a,b)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):0};
function recevoir(p){if(!p||typeof p.i!=='string'||p.i.length>20||p.i===id)return;let j=net.js[p.i];if(p.t==='bye'){if(j){delete net.js[p.i];cb('parti',j)}compte();return}
 if(!j){if(Object.keys(net.js).length>=24)return;j=net.js[p.i]={id:p.i,x:0,y:0,z:0,a:0,v:0,vu:0,nom:'',neuf:true};if(p.t!=='l')envoyer('q',{a:p.i})}j.vu=performance.now();
 if(p.t==='q'){if(!p.a||p.a===id)look();return}
 if(p.t==='l'){const l=p.l||{};j.l={c:nb(l.c,0,6)|0,t:nb(l.t,0,7)|0,h:nb(l.h,0,5)|0,p:nb(l.p,0,4)|0,k:nb(l.k,0,5)|0};j.s=nb(p.s,0,223)|0;j.x=nb(p.x,-400,400);j.y=nb(p.y,-100,200);j.z=nb(p.z,-400,400);j.nom=noms[p.i]||surnom(j.s);if(p.c&&!noms[p.i])demande(p.i);cb('look',j);compte();return}
 if(p.t==='p'){j.x=nb(p.x,-400,400);j.y=nb(p.y,-100,200);j.z=nb(p.z,-400,400);j.a=nb(p.a,-50,50);j.v=nb(p.v,0,12);j.e=p.e?1:0;j.f=p.f?1:0;j.an=p.n?1:0;j.gr=p.g?1:0;j.b=nb(p.b,-2,2);return}
 if(p.t==='g'||p.t==='c'||p.t==='r'){const t=performance.now();if(t-(j['d'+p.t]||0)<(p.t==='c'?120:700))return;j['d'+p.t]=t;cb(p.t,j,nb(p.k,0,20)|0)}}
let aD=[];function demande(k){aD.push(k);clearTimeout(att);att=setTimeout(async()=>{const l=aD.splice(0,20),r=await rpc('nebula_vapeur_noms',{p:l});if(r)for(const k in r){noms[k]=String(r[k]).slice(0,20);const j=net.js[k];if(j){j.nom=noms[k];cb('nom',j)}}},500)}
function compte(){net.n=Object.keys(net.js).length;cb('n')}
export function look(){envoyer('l',{l:moi.l,s:graine,c:connecte()?1:0,...moi.pos()})}
export function setLook(l){moi.l=l;look()}
export function bouge(p){const t=performance.now(),s=[p.x,p.y,p.z,p.a].map(v=>v.toFixed(1)).join()+p.e+p.n+p.g;if(s===ex?t-dern<2500:t-dern<(net.n>9?300:net.n?190:900))return;dern=t;ex=s;const r=v=>Math.round(v*100)/100;envoyer('p',{x:r(p.x),y:r(p.y),z:r(p.z),a:r(p.a),v:r(p.v),e:p.e?1:0,f:p.f?1:0,n:p.n?1:0,g:p.g?1:0,b:r(p.b||0)})}
let mon='';export async function entrer(l,pos,f,code,mn){mon=mn>1?mn+'-':'';moi={l,pos};cb=f;prive=code||'';num=1;if(connecte())rpc('nebula_vapeur_entrer',{p:id});await brancher().catch(()=>{});setInterval(()=>{const t=performance.now();for(const k in net.js)if(t-net.js[k].vu>9000){const j=net.js[k];delete net.js[k];cb('parti',j);compte()}},2000)}
async function brancher(){debrancher();net.salle=mon+(prive||String(num));if(LOC){ch=new BroadcastChannel('bri-'+net.salle);ch.onmessage=e=>recevoir(e.data);net.ok=true;envoyer('q');look();return}
 await script();if(!sb)sb=window.supabase.createClient(U,K,{auth:{persistSession:false,autoRefreshToken:false,storageKey:'brindille'},realtime:{params:{eventsPerSecond:20}}});
 const c=ch=sb.channel('brindille-'+net.salle,{config:{broadcast:{self:false,ack:false},presence:{key:id}}});
 c.on('broadcast',{event:'m'},p=>{if(c===ch)recevoir(p.payload)}).on('presence',{event:'sync'},()=>{if(c!==ch||c.vu)return;c.vu=1;const n=Object.keys(c.presenceState()).filter(k=>k!==id).length;/* ville pleine : on passe à la suivante */if(n>=16&&!prive&&num<20){num++;brancher().catch(()=>{});return}c.track({v:1})}).subscribe(s=>{if(c!==ch)return;if(s==='SUBSCRIBED'){net.ok=true;envoyer('q');look();setTimeout(()=>{if(c===ch&&!c.vu){c.vu=1;c.track({v:1})}},1200)}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){net.ok=false;setTimeout(()=>{if(c===ch)brancher().catch(()=>{})},4000)}})}
function debrancher(){const c=ch;net.ok=false;ch=null;for(const k in net.js){cb('parti',net.js[k]);delete net.js[k]}if(!c)return;try{LOC?c.close():sb.removeChannel(c)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(LOC||!moi.l)return;if(document.hidden){envoyer('bye')}else brancher().catch(()=>{})});addEventListener('pagehide',()=>envoyer('bye'));
export const code=()=>{let s='';for(let i=0;i<5;i++)s+='ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)];return s};
