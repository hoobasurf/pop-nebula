/* Musique : la même dans la salle et dans le jardin. Un bouton pour couper, le choix est gardé. */
const LS=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch(e){return null}},S=['disco','house','funk'];
let on=LS('nbSalleSon')!=='0',lieu='salle',n=Math.floor(Math.random()*3),a=null,pret=false,partie=false;const P={};
const piste=()=>S[n%3],prend=k=>{if(!P[k]){const x=P[k]=new Audio('son/'+k+'.mp3?v=1');x.preload='none';x.loop=k==='iles';x.volume=.6;x.onended=()=>{n++;va()}}return P[k]};
function va(){if(!on||!pret||document.hidden||partie){a&&a.pause();return}const x=prend(piste());if(a&&a!==x)a.pause();a=x;if(x.paused)x.play().catch(()=>{pret=false})}
/* les téléphones demandent un toucher avant de jouer un son */
['pointerup','touchend','keydown'].forEach(e=>addEventListener(e,()=>{if(!pret){pret=true;va()}},{passive:true,capture:true}));document.addEventListener('visibilitychange',va);
export const lieuSon=l=>{if(l!==lieu){lieu=l;va()}},sonOn=()=>on,bascule=()=>{on=!on;LS('nbSalleSon',on?'1':'0');pret=true;va();return on},finSon=()=>{partie=true;va()};
