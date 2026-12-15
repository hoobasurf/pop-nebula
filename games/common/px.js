/* PoP Nebula — bibliothèque pixel art (écran 180x115 agrandi x4). Tout est dessiné en code. */
(function(){"use strict";
const BW=180,BH=115,buf=document.createElement("canvas");buf.width=BW;buf.height=BH;const b=buf.getContext("2d");
const PAL={o:"#1b1030",w:"#ffffff",k:"#000000",r:"#e8374f",R:"#8f2f15",y:"#f6c94e",Y:"#c4872a",g:"#38d6a8",G:"#1d9479",l:"#8bd450",L:"#3f8f2f",b:"#2a6fe0",B:"#16409a",c:"#7cf0ff",p:"#8a4fd0",P:"#4b2a8a",n:"#8a5a2e",N:"#4e2f18",s:"#f5d58a",i:"#ff8fb8",a:"#b9c4e0",A:"#6a7396",e:"#f08a30"};
const HEART=[".rr.rr.","rrrrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."];
const PX=window.PX={BW,BH,b,PAL,lives:-1,flash:0,msg:"",top:"",key:{up:0,down:0}};
PX.spr=(rows,x,y,flip,pal)=>{const w=rows[0].length;x=Math.round(x);y=Math.round(y);for(let j=0;j<rows.length;j++)for(let i=0;i<w;i++){const ch=rows[j][flip?w-1-i:i];if(ch==="."||ch===undefined)continue;b.fillStyle=(pal&&pal[ch])||PAL[ch];b.fillRect(x+i,y+j,1,1)}};
PX.rect=(x,y,w,h,c)=>{b.fillStyle=c;b.fillRect(Math.round(x),Math.round(y),w,h)};
PX.disc=(x,y,r,c,g)=>{g=g||b;g.fillStyle=c;x=Math.round(x);y=Math.round(y);for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j+r*.3));g.fillRect(x-w,y+j,w*2+1,1)}};
PX.sky=cols=>{const h=BH/cols.length;cols.forEach((c,i)=>{b.fillStyle=c;b.fillRect(0,Math.floor(i*h),BW,Math.ceil(h)+1)})};
PX.hurt=msg=>{PX.lives--;PX.flash=.25;if(PX.lives<=0)PN.over(msg||"Perdu !")};
PX.init=function(cfg){const ud=cfg.onDraw,os=cfg.onStart,uu=cfg.onUpdate;
 cfg.onStart=function(){PX.flash=0;PX.msg="";PX.top="";PX.lives=-1;os()};
 cfg.onUpdate=function(dt){PX.flash-=dt;uu(dt)};
 cfg.onDraw=function(c,dt){ud(b,dt);if(PX.lives>=0)for(let i=0;i<3;i++)PX.spr(HEART,4+i*9,4,0,i<PX.lives?null:{r:"#4a3a5a"});
  c.imageSmoothingEnabled=false;c.drawImage(buf,0,0,PN.W,PN.H);c.textAlign="right";c.font="bold 30px 'Courier New',monospace";c.fillStyle="#1b1030";c.fillText(String(PN.score),PN.W-14,43);c.fillStyle="#fff";c.fillText(String(PN.score),PN.W-16,41);
  c.textAlign="center";c.font="bold 22px 'Courier New',monospace";if(PX.top){c.fillStyle="#1b1030";c.fillText(PX.top,PN.W/2+2,36);c.fillStyle="#fff";c.fillText(PX.top,PN.W/2,34)}
  if(PX.msg){c.font="bold 20px 'Courier New',monospace";c.fillStyle="#1b1030";c.fillText(PX.msg,PN.W/2+2,PN.H-12);c.fillStyle="#ffd978";c.fillText(PX.msg,PN.W/2,PN.H-14)}
  c.textAlign="left";if(PX.flash>0){c.fillStyle="rgba(224,40,60,"+PX.flash*1.2+")";c.fillRect(0,0,PN.W,PN.H)}};
 PN.init(cfg)};
PX.edge=(name,v)=>{const r=v&&!PX.key[name];PX.key[name]=v;return r};
})();
