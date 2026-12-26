/* Salles entre amis : jusqu'à 5 joueurs, un code de 4 lettres, rien n'est stocké.
   Pas de discussion et pas de nom libre : on tire un surnom au hasard. */
const Q=new URLSearchParams(location.search),LOC=Q.has('local');
const A1=['Poulet','Patate','Cornichon','Crevette','Banane','Pingouin','Croquette','Biscotte','Raviole','Hamster','Radis','Moustache','Tartine','Lama','Navet'],A2=['cosmique','turbo','ninja','en slip','de feu','du dimanche','atomique','sauvage','en folie','magique','électrique','bizarre','de l’espace','à réaction'];
export const surnom=()=>A1[Math.floor(Math.random()*A1.length)]+' '+A2[Math.floor(Math.random()*A2.length)];
let ch=null,sb=null,ecoute=null,bat=0,etat='';const id=Math.random().toString(36).slice(2,8);
export const net={id,on:false,hote:false,code:'',mode:'duel',js:[],moi:{id,n:'',c:0},vu:{},enJeu:false,trouve:false};
function charger(){return new Promise((ok,non)=>{if(window.supabase)return ok();const s=document.createElement('script');s.src='../../assets/supabase.js';s.onload=()=>window.supabase?ok():non();s.onerror=non;document.head.appendChild(s)})}
export function envoyer(m){if(!ch)return;m.i=id;try{if(LOC)ch.postMessage(m);else ch.send({type:'broadcast',event:'m',payload:m})}catch(e){}}
function recevoir(m){if(!m||!m.i||m.i===id||!net.on)return;net.vu[m.i]=performance.now();
 if(m.t==='ici'){if(net.hote){let j=net.js.find(q=>q.id===m.i);if(!j){if(net.js.length>=5){envoyer({t:'non',a:m.i,p:'plein'});return}if(net.enJeu){envoyer({t:'non',a:m.i,p:'jeu'});return}j={id:m.i};net.js.push(j)}j.n=String(m.n||'').slice(0,26);j.c=m.c|0;liste()}return}
 if(m.t==='liste'){if(net.hote)return;net.trouve=net.js.length===0||net.trouve;net.trouve=true;net.js=m.l.slice(0,5);net.mode=m.m;net.chef=m.i;ecoute({t:'liste'});return}
 if(m.t==='non'){if(m.a===id)ecoute({t:'non',p:m.p});return}
 if(m.t==='bye'){net.js=net.js.filter(q=>q.id!==m.i);if(net.hote)liste();ecoute({t:'parti',i:m.i,chef:m.i===net.chef});return}
 ecoute(m)}
export function liste(){if(!net.hote)return;envoyer({t:'liste',l:net.js,m:net.mode});ecoute({t:'liste'})}
async function brancher(){debrancher();const mine=net.code;if(LOC){ch=new BroadcastChannel('qc-'+mine);ch.onmessage=e=>recevoir(e.data);etat='ok';return}
 await charger();if(!sb)sb=window.supabase.createClient('https://xhlbeaqntiejtvecmpxc.supabase.co','sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3',{auth:{persistSession:false,autoRefreshToken:false},realtime:{params:{eventsPerSecond:30}}});if(!net.on||net.code!==mine)return;
 const c=ch=sb.channel('ciel-'+mine,{config:{broadcast:{self:false,ack:false}}});etat='';c.on('broadcast',{event:'m'},p=>{if(c===ch)recevoir(p.payload)}).subscribe(s=>{if(c!==ch)return;if(s==='SUBSCRIBED'){etat='ok';signe()}else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT'){etat='';ecoute({t:'souci'});setTimeout(()=>{if(c===ch&&net.on)brancher().catch(()=>{})},2500)}})}
function debrancher(){const c=ch;ch=null;if(!c)return;try{LOC?c.close():sb.removeChannel(c)}catch(e){}}
function signe(){if(net.hote)liste();else envoyer({t:'ici',n:net.moi.n,c:net.moi.c})}
export async function entrer(code,hote,moi,cb){quitter();ecoute=cb;Object.assign(net,{on:true,hote,code:code.toUpperCase(),js:hote?[{id,...moi}]:[],vu:{},enJeu:false,trouve:hote,chef:hote?id:null});net.moi={id,...moi};clearInterval(bat);bat=setInterval(()=>{if(!net.on)return;const t=performance.now(),max=net.enJeu?14000:75000;if(net.hote||net.enJeu)for(const j of[...net.js])if(j.id!==id&&t-(net.vu[j.id]||(net.vu[j.id]=t))>max){net.js=net.js.filter(q=>q!==j);if(net.hote)liste();ecoute({t:'parti',i:j.id})}if(!net.enJeu)signe()},1500);await brancher();signe()}
export function quitter(){if(net.on)envoyer({t:'bye'});net.on=false;net.enJeu=false;net.js=[];clearInterval(bat);const c=ch;ch=null;if(c)setTimeout(()=>{try{LOC?c.close():sb.removeChannel(c)}catch(e){}},300)}
export const nouveau=()=>{let s='';for(let i=0;i<4;i++)s+='ABCDEFGHJKLMNPQRSTUVWXYZ'[Math.floor(Math.random()*24)];return s};
/* au retour dans la page (après avoir envoyé l'invitation), on se rebranche */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&net.on&&!LOC){const t=performance.now();for(const k in net.vu)net.vu[k]=t;brancher().catch(()=>{})}});
addEventListener('pagehide',()=>{if(net.on&&!net.hote)envoyer({t:'bye'})});
