/* Première partie : le but en 3 images, puis une consigne à la fois (comme Ultimate Race) */
import {h,R,W,$,ptr} from './jeu.js';import {F} from './folie.js';
const lu=k=>{try{return localStorage.getItem('qc_tuto_'+k)==='1'}catch(e){return lu[k]}},note=k=>{lu[k]=1;try{localStorage.setItem('qc_tuto_'+k,'1')}catch(e){}};
const V=(s,f='')=>`<svg viewBox="0 0 60 54" aria-hidden="true" ${f}>${s}</svg>`,B=(c,b,s)=>V(`<rect x="10" y="7" width="40" height="40" rx="7" fill="${c}" stroke="${b}" stroke-width="5"/>${s}`);
const ETO='<path d="M30 12l4.6 9.6 10.4 1.2-7.7 7.2 2 10.4L30 35.200l-9.300 5.200 2-10.400-7.700-7.200 10.400-1.200z" fill="#fff3a0" stroke="#a04a00" stroke-width="2"/>';
const I={doigts:V('<circle cx="17" cy="30" r="14" fill="#ffffff30" stroke="#fff" stroke-width="3"/><circle cx="21" cy="26" r="7" fill="#fff"/><circle cx="46" cy="30" r="12" fill="#ff8f4a" stroke="#fff" stroke-width="3"/><path d="M46 36V24m-5 5l5-6 5 6" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>'),
 tourne:V('<rect x="21" y="13" width="18" height="29" rx="4" fill="#7cc8f2" stroke="#fff" stroke-width="3"/><path d="M9 34a22 22 0 0 1 9-23m33 9a22 22 0 0 1-9 23" fill="none" stroke="#ffd257" stroke-width="4.500" stroke-linecap="round"/><path d="M11 9l9 1-3 9zM49 45l-9-1 3-9z" fill="#ffd257"/>'),
 geant:V('<path d="M12 46V24q0-15 18-15t18 15v22z" fill="#7a66b8" stroke="#fff" stroke-width="3"/><circle cx="23" cy="24" r="4.500" fill="#ffd23a"/><circle cx="37" cy="24" r="4.500" fill="#ffd23a"/><path d="M19 34h22v7l-4-4-3.500 4-3.500-4-3.500 4-3.500-4-4 4z" fill="#ff7a2a"/>'),
 violet:B('#8a4af0','#ffcf3a','<text x="30" y="38" text-anchor="middle" font-family="Titre,sans-serif" font-size="30" fill="#fff">?</text>'),or:B('#ff9a1a','#4fd85a',ETO),
 arbre:V('<path d="M27 50l1-20h5l2 20z" fill="#7a5a86" stroke="#fff" stroke-width="2"/><circle cx="19" cy="23" r="11" fill="#ff7ad0"/><circle cx="41" cy="23" r="11" fill="#b48cff"/><circle cx="30" cy="15" r="13" fill="#ff9ae0"/><path d="M15 33v7m30-7v7" stroke="#4ff5e0" stroke-width="3" stroke-linecap="round"/>'),
 coupe:V('<path d="M18 9h24v12q0 13-12 13T18 21z" fill="#ffd23a" stroke="#fff" stroke-width="3"/><path d="M18 13H9q0 13 11 13m22-13h9q0 13-11 13" fill="none" stroke="#ffd23a" stroke-width="4"/><path d="M30 34v7m-10 5h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')};
const CN=/[?&]console=1/.test(location.search);
const P={normal:{t:'TON BUT',l:[[I.doigts,'AVANCE ET SAUTE',CN?'La croix : bouger. A : sauter.':'Pouce gauche : bouger. Bouton orange : sauter.'],[I.tourne,'L’ÉCRAN TOURNE','4 vues à traverser jusqu’au grand arbre rose.'],[I.geant,'À LA FIN, COURS !','Un géant de pierre te poursuit.']],p:'Si tu tombes, l’oiseau te rattrape.'},
 folie:{t:'LES CAISSES',l:[[I.violet,'CAISSE VIOLETTE',CN?'Un pouvoir à lancer. Appuie sur B.':'Un pouvoir à lancer. Appuie sur le bouton violet.'],[I.or,'CAISSE DORÉE','Un pouvoir pour toi. Il part tout seul.'],[I.arbre,'DÉGOMME LES MONSTRES','Et va jusqu’au grand arbre rose.']],p:'Ton pouvoir dure 25 secondes. Après, trouve une autre caisse.'}};
P.potes={t:'AVEC TES POTES',l:[P.folie.l[0],P.folie.l[1],[I.coupe,'LE PREMIER ARRIVÉ GAGNE','En équipe, vous avancez tous ensemble.']],p:'Les attaques entre joueurs ne font jamais perdre de cœur.'};
/* montre la carte si elle n'a jamais été vue, puis continue */
export function carte(k,go,force){if(!force&&lu(k)){go();return}const p=P[k],e=$('tuto');e.innerHTML='';const c=document.createElement('div');c.className='tu';c.innerHTML=`<h2>${p.t}</h2><ol>${p.l.map(a=>`<li>${a[0]}<div><b>${a[1]}</b><span>${a[2]}</span></div></li>`).join('')}</ol><p>${p.p}</p>`;const b=document.createElement('button');b.type='button';b.className='gr';b.textContent=force==='suite'?'SUITE':force?'COMPRIS':'C’EST PARTI !';b.onclick=()=>{e.hidden=true;note(k);go()};c.append(b);e.append(c);e.hidden=false}
export function aide(){carte('normal',()=>carte('potes',()=>{},'fin'),'suite')}
/* consignes en jeu : chacune disparaît dès que c'est fait */
const fait={};let vu='';
export function consignes(){const e=$('cons');let t='';if(R.et==='jeu'&&F.dep<=0&&!F.gal&&!R.cd&&!R.rot){const f=F.on;
  if(Math.abs(ptr.x)>.3)fait.bouge=1;if(h.vy>5)fait.saut=1;
  if(R.vue===0){if(!fait.bouge&&!lu('bouge'))t=CN?'LA CROIX ▶ : AVANCE':'👈 POUCE GAUCHE : AVANCE';else if(!fait.saut&&!lu('saut'))t=CN?'BOUTON A : SAUTE':'BOUTON ORANGE : SAUTE 👉';
   else if(f&&!lu('caisse')&&!F.pv&&!F.soi)t='SAUTE DANS UNE CAISSE';
   else if(!f&&!lu('monstre')){const m=W.mon.find(m=>m.vie&&m.x>h.x&&m.x-h.x<7&&Math.abs(m.y-h.y)<2);if(m)t='SAUTE SUR LE MONSTRE !';if(W.mon.some(m=>!m.vie)){note('monstre')}}
   if(!t&&!lu('plane')&&h.x>49&&h.x<61){t='SAUTE ET GARDE LE DOIGT APPUYÉ : TU PLANES';fait.pl=1}if(fait.pl&&h.x>61.5&&h.sol)note('plane')}
  if(fait.bouge)note('bouge');if(fait.saut)note('saut');if(f&&(F.pv||F.soi))note('caisse');
  if(f&&!t&&F.pv&&!lu('lance'))t=CN?'BOUTON B : LANCE !':'BOUTON VIOLET : LANCE !';if(f&&F.pv&&F.re>.5)note('lance')}
 if(t!==vu){vu=t;e.textContent=t;e.className=t?'on':''}}
