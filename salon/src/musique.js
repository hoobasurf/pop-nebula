/* Musique de la Salle. Ouverte depuis l'accueil, elle passe par le son déjà lancé de l'accueil : elle démarre toute seule. Un bouton pour couper, le choix est gardé. */
const LS=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}},S=['disco','house','funk'],CLE='nbSalleSon2';
let on=LS(CLE)!=='0',n=Math.floor(Math.random()*3),a=null,pret=false,partie=false;const P={},H=(()=>{try{return parent!==window&&parent.__salle||null}catch(e){return null}})();
/* par le son de l'accueil */
let src=null,g=null,num=0;const ctx=()=>{const c=H&&H.ctx&&H.ctx();return c&&c.state==='running'?c:null};
async function joueCtx(c){if(src)return;const k=++num,piste=S[n%3];src={stop(){}};try{const b=await new Promise((ok,ko)=>fetch('son/'+piste+'.mp3?v=1').then(r=>r.arrayBuffer()).then(x=>c.decodeAudioData(x,ok,ko)).catch(ko));if(k!==num)return;g=c.createGain();g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(.5,c.currentTime+.9);g.connect(c.destination);src=c.createBufferSource();src.buffer=b;src.connect(g);src.onended=()=>{if(k!==num)return;coupe();n++;va()};src.start()}catch(e){if(k===num){src=null;H&&(rate=1);va()}}}
let rate=0;function coupe(){num++;if(src){try{src.onended=null;src.stop()}catch(e){}src=null}if(g){try{g.disconnect()}catch(e){}g=null}}
/* sinon, par un lecteur ordinaire */
const prend=k=>{if(!P[k]){const x=P[k]=new Audio('son/'+k+'.mp3?v=1');x.preload='none';x.volume=.6;x.onended=()=>{n++;va()}}return P[k]};
function va(){const c=rate?null:ctx(),ok=on&&!document.hidden&&!partie&&!window.__attend&&(!H||H.ouverte);if(!ok){coupe();a&&a.pause();return}if(c){a&&a.pause();joueCtx(c);return}if(!pret)return;const x=prend(S[n%3]);if(a&&a!==x)a.pause();a=x;if(x.paused)x.play().catch(()=>{pret=false})}
/* les téléphones demandent un toucher avant de jouer un son */
['pointerup','touchend','keydown'].forEach(e=>addEventListener(e,()=>{if(!pret){pret=true;va()}},{passive:true,capture:true}));document.addEventListener('visibilitychange',va);addEventListener('pagehide',()=>{partie=true;va()});window.__son=va;if(H)setTimeout(va,300);
export const sonOn=()=>on,bascule=()=>{on=!on;LS(CLE,on?'1':'0');pret=true;va();return on},finSon=()=>{partie=true;va()};
