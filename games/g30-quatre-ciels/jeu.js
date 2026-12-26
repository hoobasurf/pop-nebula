(()=>{var Yg=Object.defineProperty;var jg=(i,e)=>{for(var t in e)Yg(i,t,{get:e[t],enumerable:!0})};var Zg=0,Xd=1,Kg=2;var cm=1,ku=2,ji=3,ri=0,Sn=1,Wt=2,Ls=0,Jr=1,aa=2,qd=3,Yd=4,Vu=5,cr=100,Jg=101,$g=102,Qg=103,e0=104,t0=200,Gu=201,n0=202,i0=203,Rh=204,ca=205,s0=206,r0=207,o0=208,a0=209,c0=210,l0=211,h0=212,u0=213,f0=214,Ch=0,Ih=1,Ph=2,to=3,Lh=4,Dh=5,Nh=6,Uh=7,Hu=0,d0=1,p0=2,Ds=0,m0=1,g0=2,x0=3,_0=4,v0=5,y0=6,M0=7,jd="attached",b0="detached",lm=300,no=301,io=302,Oh=303,Fh=304,fl=306,Qi=1e3,Ki=1001,la=1002,Tn=1003,Wu=1004;var Yr=1005;var Fn=1006,ia=1007;var Li=1008;var es=1009,hm=1010,um=1011,ha=1012,Xu=1013,hr=1014,_i=1015,va=1016,qu=1017,Yu=1018,so=1020,fm=35902,dm=1021,pm=1022,si=1023,mm=1024,gm=1025,$r=1026,ro=1027,ju=1028,Zu=1029,xm=1030,Ku=1031;var Ju=1033,Pc=33776,Lc=33777,Dc=33778,Nc=33779,Bh=35840,zh=35841,kh=35842,Vh=35843,Gh=36196,Hh=37492,Wh=37496,Xh=37808,qh=37809,Yh=37810,jh=37811,Zh=37812,Kh=37813,Jh=37814,$h=37815,Qh=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,Uc=36492,ru=36494,ou=36495,_m=36283,au=36284,cu=36285,lu=36286,pr=2200,S0=2201,T0=2202,oo=2300,ao=2301,Zl=2302,jr=2400,Zr=2401,Oc=2402,$u=2500,w0=2501,vm=0,dl=1,ya=2,A0=3200,E0=3201;var Qu=0,R0=1,Cs="",pn="srgb",wn="srgb-linear",pl="linear",Rt="srgb";var Rr=7680;var Zd=519,C0=512,I0=513,P0=514,ym=515,L0=516,D0=517,N0=518,U0=519,hu=35044;var Kd="300 es",Ji=2e3,Fc=2001,ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,sa=Math.PI/180,co=180/Math.PI;function vi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function xn(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function O0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function F0(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function B0(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function z0(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function k0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function V0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function G0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function H0(i,e){return i+Math.random()*(e-i)}function W0(i){return i*(.5-Math.random())}function X0(i){i!==void 0&&(Jd=i);let e=Jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function q0(i){return i*sa}function Y0(i){return i*co}function j0(i){return(i&i-1)===0&&i!==0}function Z0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function K0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function J0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mm={DEG2RAD:sa,RAD2DEG:co,generateUUID:vi,clamp:xn,euclideanModulo:ef,mapLinear:O0,inverseLerp:F0,lerp:ra,damp:B0,pingpong:z0,smoothstep:k0,smootherstep:V0,randInt:G0,randFloat:H0,randFloatSpread:W0,seededRandom:X0,degToRad:q0,radToDeg:Y0,isPowerOfTwo:j0,ceilPowerOfTwo:Z0,floorPowerOfTwo:K0,setQuaternionFromProperEuler:J0,normalize:Tt,denormalize:xi},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],y=s[0],m=s[3],p=s[6],M=s[1],w=s[4],b=s[7],L=s[2],C=s[5],v=s[8];return r[0]=o*y+a*M+c*L,r[3]=o*m+a*w+c*C,r[6]=o*p+a*b+c*v,r[1]=l*y+u*M+h*L,r[4]=l*m+u*w+h*C,r[7]=l*p+u*b+h*v,r[2]=f*y+d*M+g*L,r[5]=f*m+d*w+g*C,r[8]=f*p+d*b+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Qe;function bm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $0(){let i=ua("canvas");return i.style.display="block",i}var $d={};function ta(i){i in $d||($d[i]=!0,console.warn(i))}function Q0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ex(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function tx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ot={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Rt&&(i.r=$i(i.r),i.g=$i(i.g),i.b=$i(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Rt&&(i.r=Qr(i.r),i.g=Qr(i.g),i.b=Qr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cs?pl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qd=[.64,.33,.3,.6,.15,.06],ep=[.2126,.7152,.0722],tp=[.3127,.329],np=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ot.define({[wn]:{primaries:Qd,whitePoint:tp,transfer:pl,toXYZ:np,fromXYZ:ip,luminanceCoefficients:ep,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:Qd,whitePoint:tp,transfer:Rt,toXYZ:np,fromXYZ:ip,luminanceCoefficients:ep,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}});var Cr,uu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cr===void 0&&(Cr=ua("canvas")),Cr.width=e.width,Cr.height=e.height;let n=Cr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Cr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},nx=0,lo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ix=0,mn=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Fn,o=Li,a=si,c=es,l=i.DEFAULT_ANISOTROPY,u=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=vi(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=lm;mn.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,b=(d+1)/2,L=(p+1)/2,C=(u+f)/4,v=(h+y)/4,S=(g+m)/4;return w>b&&w>L?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=v/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=C/s,r=S/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=v/r,s=S/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-y)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends ts{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new lo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Bc=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var du=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*y,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let L=Math.sqrt(w),C=Math.atan2(L,p*M);m=Math.sin(m*C)/L,a=Math.sin(a*C)/L}let b=a*M;if(c=c*m+f*b,l=l*m+d*b,u=u*m+g*b,h=h*m+y*b,m===1-a){let L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $l.copy(this).projectOnVector(e),this.sub($l)}reflect(e){return this.sub($l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new D,sp=new nn,Bn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),nc.subVectors(this.max,Wo),Ir.subVectors(e.a,Wo),Pr.subVectors(e.b,Wo),Lr.subVectors(e.c,Wo),Ss.subVectors(Pr,Ir),Ts.subVectors(Lr,Pr),tr.subVectors(Ir,Lr);let t=[0,-Ss.z,Ss.y,0,-Ts.z,Ts.y,0,-tr.z,tr.y,Ss.z,0,-Ss.x,Ts.z,0,-Ts.x,tr.z,0,-tr.x,-Ss.y,Ss.x,0,-Ts.y,Ts.x,0,-tr.y,tr.x,0];return!Ql(t,Ir,Pr,Lr,nc)||(t=[1,0,0,0,1,0,0,0,1],!Ql(t,Ir,Pr,Lr,nc))?!1:(ic.crossVectors(Ss,Ts),t=[ic.x,ic.y,ic.z],Ql(t,Ir,Pr,Lr,nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gi=[new D,new D,new D,new D,new D,new D,new D,new D],pi=new D,tc=new Bn,Ir=new D,Pr=new D,Lr=new D,Ss=new D,Ts=new D,tr=new D,Wo=new D,nc=new D,ic=new D,nr=new D;function Ql(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){nr.fromArray(i,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=e.dot(nr),l=t.dot(nr),u=n.dot(nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var sx=new Bn,Xo=new D,eh=new D,Zn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(eh)),this.expandByPoint(Xo.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hi=new D,th=new D,sc=new D,ws=new D,nh=new D,rc=new D,ih=new D,ho=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){th.copy(e).add(t).multiplyScalar(.5),sc.copy(t).sub(e).normalize(),ws.copy(this.origin).sub(th);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sc),a=ws.dot(this.direction),c=-ws.dot(sc),l=ws.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(th).addScaledVector(sc,f),d}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){nh.subVectors(t,e),rc.subVectors(n,e),ih.crossVectors(nh,rc);let o=this.direction.dot(ih),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ws.subVectors(this.origin,e);let c=a*this.direction.dot(rc.crossVectors(ws,rc));if(c<0)return null;let l=a*this.direction.dot(nh.cross(ws));if(l<0||c+l>o)return null;let u=-a*ws.dot(ih);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,g,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,y,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,y=l*h;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,y=l*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+y,t[1]=c*h,t[5]=y*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rx,e,ox)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),As.crossVectors(n,Yn),As.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),As.crossVectors(n,Yn)),As.normalize(),oc.crossVectors(Yn,As),s[0]=As.x,s[4]=oc.x,s[8]=Yn.x,s[1]=As.y,s[5]=oc.y,s[9]=Yn.y,s[2]=As.z,s[6]=oc.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],y=n[6],m=n[10],p=n[14],M=n[3],w=n[7],b=n[11],L=n[15],C=s[0],v=s[4],S=s[8],x=s[12],_=s[1],R=s[5],P=s[9],F=s[13],N=s[2],U=s[6],B=s[10],$=s[14],q=s[3],ee=s[7],ae=s[11],me=s[15];return r[0]=o*C+a*_+c*N+l*q,r[4]=o*v+a*R+c*U+l*ee,r[8]=o*S+a*P+c*B+l*ae,r[12]=o*x+a*F+c*$+l*me,r[1]=u*C+h*_+f*N+d*q,r[5]=u*v+h*R+f*U+d*ee,r[9]=u*S+h*P+f*B+d*ae,r[13]=u*x+h*F+f*$+d*me,r[2]=g*C+y*_+m*N+p*q,r[6]=g*v+y*R+m*U+p*ee,r[10]=g*S+y*P+m*B+p*ae,r[14]=g*x+y*F+m*$+p*me,r[3]=M*C+w*_+b*N+L*q,r[7]=M*v+w*R+b*U+L*ee,r[11]=M*S+w*P+b*B+L*ae,r[15]=M*x+w*F+b*$+L*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+y*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],m=e[14],p=e[15],M=h*m*l-y*f*l+y*c*d-a*m*d-h*c*p+a*f*p,w=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,b=u*y*l-g*h*l+g*a*d-o*y*d-u*a*p+o*h*p,L=g*h*c-u*y*c-g*a*f+o*y*f+u*a*m-o*h*m,C=t*M+n*w+s*b+r*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/C;return e[0]=M*v,e[1]=(y*f*r-h*m*r-y*s*d+n*m*d+h*s*p-n*f*p)*v,e[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*p+n*c*p)*v,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*v,e[4]=w*v,e[5]=(u*m*r-g*f*r+g*s*d-t*m*d-u*s*p+t*f*p)*v,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*v,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*v,e[8]=b*v,e[9]=(g*h*r-u*y*r-g*n*d+t*y*d+u*n*p-t*h*p)*v,e[10]=(o*y*r-g*a*r+g*n*l-t*y*l-o*n*p+t*a*p)*v,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*v,e[12]=L*v,e[13]=(u*y*s-g*h*s+g*n*f-t*y*f-u*n*m+t*h*m)*v,e[14]=(g*a*s-o*y*s-g*n*c+t*y*c+o*n*m-t*a*m)*v,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*v,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,y=o*u,m=o*h,p=a*h,M=c*l,w=c*u,b=c*h,L=n.x,C=n.y,v=n.z;return s[0]=(1-(y+p))*L,s[1]=(d+b)*L,s[2]=(g-w)*L,s[3]=0,s[4]=(d-b)*C,s[5]=(1-(f+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+w)*v,s[9]=(m-M)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Dr.set(s[0],s[1],s[2]).length(),o=Dr.set(s[4],s[5],s[6]).length(),a=Dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let l=1/r,u=1/o,h=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,t.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ji){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),d,g;if(a===Ji)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fc)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ji){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,d=(n+s)*u,g,y;if(a===Ji)g=(o+r)*h,y=-2*h;else if(a===Fc)g=r*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=y,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new D,mi=new De,rx=new D(0,0,0),ox=new D(1,1,1),As=new D,oc=new D,Yn=new D,rp=new De,op=new nn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return op.setFromEuler(this),this.setFromQuaternion(op,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var zc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ax=0,ap=new D,Nr=new nn,Wi=new De,ac=new D,qo=new D,cx=new D,lx=new nn,cp=new D(1,0,0),lp=new D(0,1,0),hp=new D(0,0,1),up={type:"added"},hx={type:"removed"},Ur={type:"childadded",child:null},sh={type:"childremoved",child:null},Vt=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new _n,n=new nn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Qe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(e,t){return Nr.setFromAxisAngle(e,t),this.quaternion.premultiply(Nr),this}rotateX(e){return this.rotateOnAxis(cp,e)}rotateY(e){return this.rotateOnAxis(lp,e)}rotateZ(e){return this.rotateOnAxis(hp,e)}translateOnAxis(e,t){return ap.copy(e).applyQuaternion(this.quaternion),this.position.add(ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cp,e)}translateY(e){return this.translateOnAxis(lp,e)}translateZ(e){return this.translateOnAxis(hp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ac.copy(e):ac.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(qo,ac,this.up):Wi.lookAt(ac,qo,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(Wi),this.quaternion.premultiply(Nr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(up),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hx),sh.child=e,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(up),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Vt.DEFAULT_UP=new D(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new D,Xi=new D,rh=new D,qi=new D,Or=new D,Fr=new D,fp=new D,oh=new D,ah=new D,ch=new D,lh=new gt,hh=new gt,uh=new gt,Is=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gi.subVectors(s,t),Xi.subVectors(n,t),rh.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Xi),c=gi.dot(rh),l=Xi.dot(Xi),u=Xi.dot(rh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return lh.setScalar(0),hh.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,n),uh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(lh,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(uh,r.z),o}static isFrontFacing(e,t,n,s){return gi.subVectors(n,t),Xi.subVectors(e,t),gi.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Fr.subVectors(r,n),oh.subVectors(e,n);let c=Or.dot(oh),l=Fr.dot(oh);if(c<=0&&l<=0)return t.copy(n);ah.subVectors(e,s);let u=Or.dot(ah),h=Fr.dot(ah);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Or,o);ch.subVectors(e,r);let d=Or.dot(ch),g=Fr.dot(ch);if(g>=0&&d<=g)return t.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Fr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return fp.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(fp,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(Or,o).addScaledVector(Fr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},cc={h:0,s:0,l:0};function fh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=ef(e,1),t=xn(t,0,1),n=xn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=fh(o,r,e+1/3),this.g=fh(o,r,e),this.b=fh(o,r,e-1/3)}return ot.toWorkingColorSpace(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){let n=Sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return ot.fromWorkingColorSpace(bn.copy(this),e),Math.round(xn(bn.r*255,0,255))*65536+Math.round(xn(bn.g*255,0,255))*256+Math.round(xn(bn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=pn){ot.fromWorkingColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(cc);let n=ra(Es.h,cc.h,t),s=ra(Es.s,cc.s,t),r=ra(Es.l,cc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ce;Ce.NAMES=Sm;var ux=0,Pn=class extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=vi(),this.name="",this.blending=Jr,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=ca,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rh&&(n.blendSrc=this.blendSrc),this.blendDst!==ca&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gt=class extends Pn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new D,lc=new Le,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hu,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXY(t,lc.x,lc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hu&&(e.usage=this.usage),e}};var kc=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vc=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},fx=0,ii=new De,dh=new Vt,Br=new D,jn=new Bn,Yo=new Bn,dn=new D,It=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bm(e)?Vc:kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yo.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(jn.min,Yo.min),jn.expandByPoint(dn),dn.addVectors(jn.max,Yo.max),jn.expandByPoint(dn)):(jn.expandByPoint(Yo.min),jn.expandByPoint(Yo.max))}jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(Br.fromBufferAttribute(e,l),dn.add(Br)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new D,c[S]=new D;let l=new D,u=new D,h=new D,f=new Le,d=new Le,g=new Le,y=new D,m=new D;function p(S,x,_){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,_),f.fromBufferAttribute(r,S),d.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[S].add(y),a[x].add(y),a[_].add(y),c[S].add(m),c[x].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let S=0,x=M.length;S<x;++S){let _=M[S],R=_.start,P=_.count;for(let F=R,N=R+P;F<N;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let w=new D,b=new D,L=new D,C=new D;function v(S){L.fromBufferAttribute(s,S),C.copy(L);let x=a[S];w.copy(x),w.sub(L.multiplyScalar(L.dot(x))).normalize(),b.crossVectors(C,x);let R=b.dot(c[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,R)}for(let S=0,x=M.length;S<x;++S){let _=M[S],R=_.start,P=_.count;for(let F=R,N=R+P;F<N;F+=3)v(e.getX(F+0)),v(e.getX(F+1)),v(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new kt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=new De,ir=new ho,hc=new Zn,pp=new D,uc=new D,fc=new D,dc=new D,ph=new D,pc=new D,mp=new D,mc=new D,Re=class extends Vt{constructor(e=new It,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(ph.fromBufferAttribute(h,e),o?pc.addScaledVector(ph,u):pc.addScaledVector(ph.sub(t),u))}t.add(pc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(hc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(hc,pp)===null||ir.origin.distanceToSquared(pp)>(e.far-e.near)**2))&&(dp.copy(r).invert(),ir.copy(e.ray).applyMatrix4(dp),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,L=w;b<L;b+=3){let C=a.getX(b),v=a.getX(b+1),S=a.getX(b+2);s=gc(this,p,e,n,l,u,h,C,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=a.getX(m),w=a.getX(m+1),b=a.getX(m+2);s=gc(this,o,e,n,l,u,h,M,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let b=M,L=w;b<L;b+=3){let C=b,v=b+1,S=b+2;s=gc(this,p,e,n,l,u,h,C,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let M=m,w=m+1,b=m+2;s=gc(this,o,e,n,l,u,h,M,w,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dx(i,e,t,n,s,r,o,a){let c;if(e.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ri,a),c===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(mc);return l<t.near||l>t.far?null:{distance:l,point:mc.clone(),object:i}}function gc(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,uc),i.getVertexPosition(c,fc),i.getVertexPosition(l,dc);let u=dx(i,e,t,n,uc,fc,dc,mp);if(u){let h=new D;Is.getBarycoord(mp,uc,fc,dc,h),s&&(u.uv=Is.getInterpolatedAttribute(s,a,c,l,h,new Le)),r&&(u.uv1=Is.getInterpolatedAttribute(r,a,c,l,h,new Le)),o&&(u.normal=Is.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Is.getNormal(uc,fc,dc,f.normal),u.face=f,u.barycoord=h}return u}var xt=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function g(y,m,p,M,w,b,L,C,v,S,x){let _=b/v,R=L/S,P=b/2,F=L/2,N=C/2,U=v+1,B=S+1,$=0,q=0,ee=new D;for(let ae=0;ae<B;ae++){let me=ae*R-F;for(let Oe=0;Oe<U;Oe++){let Ke=Oe*_-P;ee[y]=Ke*M,ee[m]=me*w,ee[p]=N,l.push(ee.x,ee.y,ee.z),ee[y]=0,ee[m]=0,ee[p]=C>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Oe/v),h.push(1-ae/S),$+=1}}for(let ae=0;ae<S;ae++)for(let me=0;me<v;me++){let Oe=f+me+U*ae,Ke=f+me+U*(ae+1),J=f+(me+1)+U*(ae+1),te=f+(me+1)+U*ae;c.push(Oe,Ke,te),c.push(Ke,J,te),q+=6}a.addGroup(d,q,x),d+=q,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function uo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=uo(i[t]);for(let s in n)e[s]=n[s]}return e}function px(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var mx={clone:uo,merge:In},gx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends Pn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gc=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ji}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new D,gp=new Le,xp=new Le,on=class extends Gc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,gp,xp),t.subVectors(xp,gp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zr=-90,kr=1,pu=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(zr,kr,e,t);s.layers=this.layers,this.add(s);let r=new on(zr,kr,e,t);r.layers=this.layers,this.add(r);let o=new on(zr,kr,e,t);o.layers=this.layers,this.add(o);let a=new on(zr,kr,e,t);a.layers=this.layers,this.add(a);let c=new on(zr,kr,e,t);c.layers=this.layers,this.add(c);let l=new on(zr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hc=class extends mn{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:no,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends ns{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xt(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ls});r.uniforms.tEquirect.value=t;let o=new Re(s,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Fn),new pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mh=new D,_x=new D,vx=new Qe,Zi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mh.subVectors(n,t).cross(_x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vx.getNormalMatrix(e),s=this.coplanarPoint(mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Zn,xc=new D,fa=class{constructor(e=new Zi,t=new Zi,n=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ji){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],d=s[8],g=s[9],y=s[10],m=s[11],p=s[12],M=s[13],w=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,m-d,b-p).normalize(),n[1].setComponents(c+r,f+l,m+d,b+p).normalize(),n[2].setComponents(c+o,f+u,m+g,b+M).normalize(),n[3].setComponents(c-o,f-u,m-g,b-M).normalize(),n[4].setComponents(c-a,f-h,m-y,b-w).normalize(),t===Ji)n[5].setComponents(c+a,f+h,m+y,b+w).normalize();else if(t===Fc)n[5].setComponents(a,h,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xc.x=s.normal.x>0?e.max.x:e.min.x,xc.y=s.normal.y>0?e.max.y:e.min.y,xc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yx(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ur=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let M=p*f-o;for(let w=0;w<l;w++){let b=w*h-r;g.push(b,-M,0),y.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let w=M+l*p,b=M+l*(p+1),L=M+1+l*(p+1),C=M+1+l*p;d.push(w,b,C),d.push(b,L,C)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ix=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ux=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,p_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,__=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,v_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,M_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,I_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ev=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,rv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,av=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ev=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ov=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Xv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$v=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:Mx,alphahash_pars_fragment:bx,alphamap_fragment:Sx,alphamap_pars_fragment:Tx,alphatest_fragment:wx,alphatest_pars_fragment:Ax,aomap_fragment:Ex,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Ix,begin_vertex:Px,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Nx,bumpmap_pars_fragment:Ux,clipping_planes_fragment:Ox,clipping_planes_pars_fragment:Fx,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:zx,color_fragment:kx,color_pars_fragment:Vx,color_pars_vertex:Gx,color_vertex:Hx,common:Wx,cube_uv_reflection_fragment:Xx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Yx,displacementmap_vertex:jx,emissivemap_fragment:Zx,emissivemap_pars_fragment:Kx,colorspace_fragment:Jx,colorspace_pars_fragment:$x,envmap_fragment:Qx,envmap_common_pars_fragment:e_,envmap_pars_fragment:t_,envmap_pars_vertex:n_,envmap_physical_pars_fragment:d_,envmap_vertex:i_,fog_vertex:s_,fog_pars_vertex:r_,fog_fragment:o_,fog_pars_fragment:a_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:l_,lights_lambert_fragment:h_,lights_lambert_pars_fragment:u_,lights_pars_begin:f_,lights_toon_fragment:p_,lights_toon_pars_fragment:m_,lights_phong_fragment:g_,lights_phong_pars_fragment:x_,lights_physical_fragment:__,lights_physical_pars_fragment:v_,lights_fragment_begin:y_,lights_fragment_maps:M_,lights_fragment_end:b_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:w_,logdepthbuf_vertex:A_,map_fragment:E_,map_pars_fragment:R_,map_particle_fragment:C_,map_particle_pars_fragment:I_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:L_,morphinstance_vertex:D_,morphcolor_vertex:N_,morphnormal_vertex:U_,morphtarget_pars_vertex:O_,morphtarget_vertex:F_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:k_,normal_pars_vertex:V_,normal_vertex:G_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:Y_,opaque_fragment:j_,packing:Z_,premultiplied_alpha_fragment:K_,project_vertex:J_,dithering_fragment:$_,dithering_pars_fragment:Q_,roughnessmap_fragment:ev,roughnessmap_pars_fragment:tv,shadowmap_pars_fragment:nv,shadowmap_pars_vertex:iv,shadowmap_vertex:sv,shadowmask_pars_fragment:rv,skinbase_vertex:ov,skinning_pars_vertex:av,skinning_vertex:cv,skinnormal_vertex:lv,specularmap_fragment:hv,specularmap_pars_fragment:uv,tonemapping_fragment:fv,tonemapping_pars_fragment:dv,transmission_fragment:pv,transmission_pars_fragment:mv,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:_v,worldpos_vertex:vv,background_vert:yv,background_frag:Mv,backgroundCube_vert:bv,backgroundCube_frag:Sv,cube_vert:Tv,cube_frag:wv,depth_vert:Av,depth_frag:Ev,distanceRGBA_vert:Rv,distanceRGBA_frag:Cv,equirect_vert:Iv,equirect_frag:Pv,linedashed_vert:Lv,linedashed_frag:Dv,meshbasic_vert:Nv,meshbasic_frag:Uv,meshlambert_vert:Ov,meshlambert_frag:Fv,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:kv,meshnormal_frag:Vv,meshphong_vert:Gv,meshphong_frag:Hv,meshphysical_vert:Wv,meshphysical_frag:Xv,meshtoon_vert:qv,meshtoon_frag:Yv,points_vert:jv,points_frag:Zv,shadow_vert:Kv,shadow_frag:Jv,sprite_vert:$v,sprite_frag:Qv},fe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Pi={basic:{uniforms:In([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:In([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:In([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:In([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:In([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:In([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:In([fe.points,fe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:In([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:In([fe.common,fe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:In([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:In([fe.sprite,fe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:In([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:In([fe.lights,fe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pi.physical={uniforms:In([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var _c={r:0,b:0,g:0},rr=new _n,ey=new De;function ty(i,e,t,n,s,r,o){let a=new Ce(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?t:e).get(w)),w}function y(M){let w=!1,b=g(M);b===null?p(a,c):b&&b.isColor&&(p(b,1),w=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,w){let b=g(w);b&&(b.isCubeTexture||b.mapping===fl)?(u===void 0&&(u=new Re(new xt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:uo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rr.copy(w.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(rr)),u.material.toneMapped=ot.getTransfer(b.colorSpace)!==Rt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Re(new ur(2,2),new jt({name:"BackgroundMaterial",uniforms:uo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(b.colorSpace)!==Rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,w){M.getRGB(_c,Tm(i)),n.buffers.color.setClear(_c.r,_c.g,_c.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:y,addToRenderList:m}}function ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(_,R,P,F,N){let U=!1,B=h(F,P,R);r!==B&&(r=B,l(r.object)),U=d(_,F,P,N),U&&g(_,F,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(_,R,P,F),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,R,P){let F=P.wireframe===!0,N=n[_.id];N===void 0&&(N={},n[_.id]=N);let U=N[R.id];U===void 0&&(U={},N[R.id]=U);let B=U[F];return B===void 0&&(B=f(c()),U[F]=B),B}function f(_){let R=[],P=[],F=[];for(let N=0;N<t;N++)R[N]=0,P[N]=0,F[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:F,object:_,attributes:{},index:null}}function d(_,R,P,F){let N=r.attributes,U=R.attributes,B=0,$=P.getAttributes();for(let q in $)if($[q].location>=0){let ae=N[q],me=U[q];if(me===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(me=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(me=_.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function g(_,R,P,F){let N={},U=R.attributes,B=0,$=P.getAttributes();for(let q in $)if($[q].location>=0){let ae=U[q];ae===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor));let me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),N[q]=me,B++}r.attributes=N,r.attributesNum=B,r.index=F}function y(){let _=r.newAttributes;for(let R=0,P=_.length;R<P;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){let P=r.newAttributes,F=r.enabledAttributes,N=r.attributeDivisors;P[_]=1,F[_]===0&&(i.enableVertexAttribArray(_),F[_]=1),N[_]!==R&&(i.vertexAttribDivisor(_,R),N[_]=R)}function M(){let _=r.newAttributes,R=r.enabledAttributes;for(let P=0,F=R.length;P<F;P++)R[P]!==_[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function w(_,R,P,F,N,U,B){B===!0?i.vertexAttribIPointer(_,R,P,N,U):i.vertexAttribPointer(_,R,P,F,N,U)}function b(_,R,P,F){y();let N=F.attributes,U=P.getAttributes(),B=R.defaultAttributeValues;for(let $ in U){let q=U[$];if(q.location>=0){let ee=N[$];if(ee===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(ee=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(ee=_.instanceColor)),ee!==void 0){let ae=ee.normalized,me=ee.itemSize,Oe=e.get(ee);if(Oe===void 0)continue;let Ke=Oe.buffer,J=Oe.type,te=Oe.bytesPerElement,Te=J===i.INT||J===i.UNSIGNED_INT||ee.gpuType===Xu;if(ee.isInterleavedBufferAttribute){let ue=ee.data,Ne=ue.stride,He=ee.offset;if(ue.isInstancedInterleavedBuffer){for(let Ze=0;Ze<q.locationSize;Ze++)p(q.location+Ze,ue.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ze=0;Ze<q.locationSize;Ze++)m(q.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let Ze=0;Ze<q.locationSize;Ze++)w(q.location+Ze,me/q.locationSize,J,ae,Ne*te,(He+me/q.locationSize*Ze)*te,Te)}else{if(ee.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)p(q.location+ue,ee.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ue=0;ue<q.locationSize;ue++)m(q.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Ke);for(let ue=0;ue<q.locationSize;ue++)w(q.location+ue,me/q.locationSize,J,ae,me*te,me/q.locationSize*ue*te,Te)}}else if(B!==void 0){let ae=B[$];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(q.location,ae);break;case 3:i.vertexAttrib3fv(q.location,ae);break;case 4:i.vertexAttrib4fv(q.location,ae);break;default:i.vertexAttrib1fv(q.location,ae)}}}}M()}function L(){S();for(let _ in n){let R=n[_];for(let P in R){let F=R[P];for(let N in F)u(F[N].object),delete F[N];delete R[P]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let P in R){let F=R[P];for(let N in F)u(F[N].object),delete F[N];delete R[P]}delete n[_.id]}function v(_){for(let R in n){let P=n[R];if(P[_.id]===void 0)continue;let F=P[_.id];for(let N in F)u(F[N].object),delete F[N];delete P[_.id]}}function S(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function iy(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*f[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==si&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==es&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==_i&&!S)}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:L,maxSamples:C}}function ry(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zi,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,w=M*4,b=p.clippingState||null;c.value=b,b=u(g,f,w,d);for(let L=0;L!==w;++L)b[L]=t[L];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,b=d;w!==y;++w,b+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function oy(i){let e=new WeakMap;function t(o,a){return a===Oh?o.mapping=no:a===Fh&&(o.mapping=io),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oh||a===Fh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mu(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var fo=class extends Gc{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kr=4,_p=[.125,.215,.35,.446,.526,.582],lr=20,gh=new fo,vp=new Ce,xh=null,_h=0,vh=0,yh=!1,ar=(1+Math.sqrt(5))/2,Vr=1/ar,yp=[new D(-ar,Vr,0),new D(ar,Vr,0),new D(-Vr,0,ar),new D(Vr,0,ar),new D(0,ar,-Vr),new D(0,ar,Vr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){xh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xh,_h,vh),this._renderer.xr.enabled=yh,e.scissorTest=!1,vc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===no||e.mapping===io?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:va,format:si,colorSpace:wn,depthBuffer:!1},s=Mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ay(r)),this._blurMaterial=cy(r,e,t)}return s}_compileMaterial(e){let t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,gh)}_sceneToCubeUV(e,t,n,s){let a=new on(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(vp),u.toneMapping=Ds,u.autoClear=!1;let d=new Gt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),g=new Re(new xt,d),y=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,y=!0):(d.color.copy(vp),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let w=this._cubeSize;vc(s,M*w,p>2?w:0,w,w),u.setRenderTarget(s),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===no||e.mapping===io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;vc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yp[(s-r-1)%yp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Re(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let p=[],M=0;for(let v=0;v<lr;++v){let S=v/y,x=Math.exp(-S*S/2);p.push(x),v===0?M+=x:v<m&&(M+=2*x)}for(let v=0;v<p.length;v++)p[v]=p[v]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let b=this._sizeLods[s],L=3*b*(s>w-Kr?s-w+Kr:0),C=4*(this._cubeSize-b);vc(t,L,C,3*b,2*b),c.setRenderTarget(t),c.render(h,gh)}};function ay(i){let e=[],t=[],n=[],s=i,r=i-Kr+1+_p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Kr?c=_p[o-i+Kr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,m=2,p=1,M=new Float32Array(y*g*d),w=new Float32Array(m*g*d),b=new Float32Array(p*g*d);for(let C=0;C<d;C++){let v=C%3*2/3-1,S=C>2?0:-1,x=[v,S,0,v+2/3,S,0,v+2/3,S+1,0,v,S,0,v+2/3,S+1,0,v,S+1,0];M.set(x,y*g*C),w.set(f,m*g*C);let _=[C,C,C,C,C,C];b.set(_,p*g*C)}let L=new It;L.setAttribute("position",new kt(M,y)),L.setAttribute("uv",new kt(w,m)),L.setAttribute("faceIndex",new kt(b,p)),e.push(L),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mp(i,e,t){let n=new ns(i,e,t);return n.texture.mapping=fl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function cy(i,e,t){let n=new Float32Array(lr),s=new D(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function bp(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function Sp(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ls,depthTest:!1,depthWrite:!1})}function tf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ly(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Oh||c===Fh,u=c===no||c===io;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wc(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Wc(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function hy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function uy(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],i.ARRAY_BUFFER)}}function l(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let M=d.array;y=d.version;for(let w=0,b=M.length;w<b;w+=3){let L=M[w+0],C=M[w+1],v=M[w+2];f.push(L,C,C,v,v,L)}}else if(g!==void 0){let M=g.array;y=g.version;for(let w=0,b=M.length/3-1;w<b;w+=3){let L=w+0,C=w+1,v=w+2;f.push(L,C,C,v,v,L)}}else return;let m=new(bm(f)?Vc:kc)(f,1);m.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function fy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,y,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*y[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function dy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function py(i,e,t){let n=new WeakMap,s=new gt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let x=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),y===!0&&(w=3);let b=a.attributes.position.count*w,L=1;b>e.maxTextureSize&&(L=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*L*4*h),v=new Bc(C,b,L,h);v.type=_i,v.needsUpdate=!0;let S=w*4;for(let _=0;_<h;_++){let R=m[_],P=p[_],F=M[_],N=b*L*4*_;for(let U=0;U<R.count;U++){let B=U*S;d===!0&&(s.fromBufferAttribute(R,U),C[N+B+0]=s.x,C[N+B+1]=s.y,C[N+B+2]=s.z,C[N+B+3]=0),g===!0&&(s.fromBufferAttribute(P,U),C[N+B+4]=s.x,C[N+B+5]=s.y,C[N+B+6]=s.z,C[N+B+7]=0),y===!0&&(s.fromBufferAttribute(F,U),C[N+B+8]=s.x,C[N+B+9]=s.y,C[N+B+10]=s.z,C[N+B+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new Le(b,L)},n.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function my(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Xc=class extends mn{constructor(e,t,n,s,r,o,a,c,l,u=$r){if(u!==$r&&u!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===$r&&(n=hr),n===void 0&&u===ro&&(n=so),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Tn,this.minFilter=c!==void 0?c:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Am=new mn,Tp=new Xc(1,1),Em=new Bc,Rm=new du,Cm=new Hc,wp=[],Ap=[],Ep=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ml(i,e){let t=Ap[e];t===void 0&&(t=new Int32Array(e),Ap[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),cn(t,n)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),cn(t,n)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,n))return;Ep.set(n),i.uniformMatrix4fv(this.addr,!1,Ep),cn(t,n)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tp.compareFunction=ym,r=Tp):r=Am,t.setTexture2D(e||r,s)}function Ly(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rm,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cm,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Em,s)}function Uy(i){switch(i){case 5126:return gy;case 35664:return xy;case 35665:return _y;case 35666:return vy;case 35674:return yy;case 35675:return My;case 35676:return by;case 5124:case 35670:return Sy;case 35667:case 35671:return Ty;case 35668:case 35672:return wy;case 35669:case 35673:return Ay;case 5125:return Ey;case 36294:return Ry;case 36295:return Cy;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}function Oy(i,e){i.uniform1fv(this.addr,e)}function Fy(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function By(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function zy(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function ky(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gy(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hy(i,e){i.uniform1iv(this.addr,e)}function Wy(i,e){i.uniform2iv(this.addr,e)}function Xy(i,e){i.uniform3iv(this.addr,e)}function qy(i,e){i.uniform4iv(this.addr,e)}function Yy(i,e){i.uniform1uiv(this.addr,e)}function jy(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function Ky(i,e){i.uniform4uiv(this.addr,e)}function Jy(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Am,r[o])}function $y(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rm,r[o])}function Qy(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Cm,r[o])}function e1(i,e,t){let n=this.cache,s=e.length,r=ml(t,s);an(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Em,r[o])}function t1(i){switch(i){case 5126:return Oy;case 35664:return Fy;case 35665:return By;case 35666:return zy;case 35674:return ky;case 35675:return Vy;case 35676:return Gy;case 5124:case 35670:return Hy;case 35667:case 35671:return Wy;case 35668:case 35672:return Xy;case 35669:case 35673:return qy;case 5125:return Yy;case 36294:return jy;case 36295:return Zy;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Jy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Qy;case 36289:case 36303:case 36311:case 36292:return e1}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Uy(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;function Ip(i,e){i.seq.push(e),i.map[e.id]=e}function n1(i,e,t){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),o=Mh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ip(t,l===void 0?new gu(a,i,e):new xu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new _u(a),Ip(t,h)),t=h}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);n1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i1=37297,s1=0;function r1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lp=new Qe;function o1(i){ot._getMatrix(Lp,ot.workingColorSpace,i);let e=`mat3( ${Lp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case pl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+r1(i.getShaderSource(e),o)}else return s}function a1(i,e){let t=o1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c1(i,e){let t;switch(e){case m0:t="Linear";break;case g0:t="Reinhard";break;case x0:t="Cineon";break;case _0:t="ACESFilmic";break;case y0:t="AgX";break;case M0:t="Neutral";break;case v0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new D;function l1(){ot.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function u1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function na(i){return i!==""}function Np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(i){return i.replace(d1,m1)}var p1=new Map;function m1(i,e){let t=nt[e];if(t===void 0){let n=p1.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vu(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Op(i){return i.replace(g1,x1)}function x1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ku?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function v1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case no:case io:e="ENVMAP_TYPE_CUBE";break;case fl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function y1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===io&&(e="ENVMAP_MODE_REFRACTION"),e}function M1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hu:e="ENVMAP_BLENDING_MULTIPLY";break;case d0:e="ENVMAP_BLENDING_MIX";break;case p0:e="ENVMAP_BLENDING_ADD";break}return e}function b1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function S1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=_1(t),l=v1(t),u=y1(t),h=M1(t),f=b1(t),d=h1(t),g=u1(r),y=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),p.length>0&&(p+=`
`)):(m=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),p=[Fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ds?"#define TONE_MAPPING":"",t.toneMapping!==Ds?nt.tonemapping_pars_fragment:"",t.toneMapping!==Ds?c1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,a1("linearToOutputTexel",t.outputColorSpace),l1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=vu(o),o=Np(o,t),o=Up(o,t),a=vu(a),a=Np(a,t),a=Up(a,t),o=Op(o),a=Op(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=M+m+o,b=M+p+a,L=Pp(s,s.VERTEX_SHADER,w),C=Pp(s,s.FRAGMENT_SHADER,b);s.attachShader(y,L),s.attachShader(y,C),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function v(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(y).trim(),F=s.getShaderInfoLog(L).trim(),N=s.getShaderInfoLog(C).trim(),U=!0,B=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,L,C);else{let $=Dp(s,L,"vertex"),q=Dp(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+$+`
`+q)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||N==="")&&(B=!1);B&&(R.diagnostics={runnable:U,programLog:P,vertexShader:{log:F,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(L),s.deleteShader(C),S=new eo(s,y),x=f1(s,y)}let S;this.getUniforms=function(){return S===void 0&&v(this),S};let x;this.getAttributes=function(){return x===void 0&&v(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,i1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=C,this}var T1=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function w1(i,e,t,n,s,r,o){let a=new zc,c=new yu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,R,P,F){let N=P.fog,U=F.geometry,B=x.isMeshStandardMaterial?P.environment:null,$=(x.isMeshStandardMaterial?t:e).get(x.envMap||B),q=$&&$.mapping===fl?$.image.height:null,ee=g[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let ae=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,me=ae!==void 0?ae.length:0,Oe=0;U.morphAttributes.position!==void 0&&(Oe=1),U.morphAttributes.normal!==void 0&&(Oe=2),U.morphAttributes.color!==void 0&&(Oe=3);let Ke,J,te,Te;if(ee){let St=Pi[ee];Ke=St.vertexShader,J=St.fragmentShader}else Ke=x.vertexShader,J=x.fragmentShader,c.update(x),te=c.getVertexShaderID(x),Te=c.getFragmentShaderID(x);let ue=i.getRenderTarget(),Ne=i.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Ze=F.isBatchedMesh===!0,Ut=!!x.map,lt=!!x.matcap,Ht=!!$,G=!!x.aoMap,Xn=!!x.lightMap,ht=!!x.bumpMap,st=!!x.normalMap,ke=!!x.displacementMap,Ot=!!x.emissiveMap,Be=!!x.metalnessMap,I=!!x.roughnessMap,A=x.anisotropy>0,X=x.clearcoat>0,se=x.dispersion>0,oe=x.iridescence>0,ne=x.sheen>0,Ie=x.transmission>0,ge=A&&!!x.anisotropyMap,Me=X&&!!x.clearcoatMap,dt=X&&!!x.clearcoatNormalMap,le=X&&!!x.clearcoatRoughnessMap,be=oe&&!!x.iridescenceMap,Ve=oe&&!!x.iridescenceThicknessMap,Xe=ne&&!!x.sheenColorMap,Se=ne&&!!x.sheenRoughnessMap,ut=!!x.specularMap,tt=!!x.specularColorMap,Lt=!!x.specularIntensityMap,z=Ie&&!!x.transmissionMap,pe=Ie&&!!x.thicknessMap,K=!!x.gradientMap,re=!!x.alphaMap,ve=x.alphaTest>0,xe=!!x.alphaHash,Je=!!x.extensions,qt=Ds;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(qt=i.toneMapping);let yn={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ke,fragmentShader:J,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ze,batchingColor:Ze&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:wn,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:lt,envMap:Ht,envMapMode:Ht&&$.mapping,envMapCubeUVHeight:q,aoMap:G,lightMap:Xn,bumpMap:ht,normalMap:st,displacementMap:f&&ke,emissiveMap:Ot,normalMapObjectSpace:st&&x.normalMapType===R0,normalMapTangentSpace:st&&x.normalMapType===Qu,metalnessMap:Be,roughnessMap:I,anisotropy:A,anisotropyMap:ge,clearcoat:X,clearcoatMap:Me,clearcoatNormalMap:dt,clearcoatRoughnessMap:le,dispersion:se,iridescence:oe,iridescenceMap:be,iridescenceThicknessMap:Ve,sheen:ne,sheenColorMap:Xe,sheenRoughnessMap:Se,specularMap:ut,specularColorMap:tt,specularIntensityMap:Lt,transmission:Ie,transmissionMap:z,thicknessMap:pe,gradientMap:K,opaque:x.transparent===!1&&x.blending===Jr&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ve,alphaHash:xe,combine:x.combine,mapUv:Ut&&y(x.map.channel),aoMapUv:G&&y(x.aoMap.channel),lightMapUv:Xn&&y(x.lightMap.channel),bumpMapUv:ht&&y(x.bumpMap.channel),normalMapUv:st&&y(x.normalMap.channel),displacementMapUv:ke&&y(x.displacementMap.channel),emissiveMapUv:Ot&&y(x.emissiveMap.channel),metalnessMapUv:Be&&y(x.metalnessMap.channel),roughnessMapUv:I&&y(x.roughnessMap.channel),anisotropyMapUv:ge&&y(x.anisotropyMap.channel),clearcoatMapUv:Me&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:dt&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Se&&y(x.sheenRoughnessMap.channel),specularMapUv:ut&&y(x.specularMap.channel),specularColorMapUv:tt&&y(x.specularColorMap.channel),specularIntensityMapUv:Lt&&y(x.specularIntensityMap.channel),transmissionMapUv:z&&y(x.transmissionMap.channel),thicknessMapUv:pe&&y(x.thicknessMap.channel),alphaMapUv:re&&y(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(st||A),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Ut||re),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ne,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Oe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ot&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yn.vertexUv1s=l.has(1),yn.vertexUv2s=l.has(2),yn.vertexUv3s=l.has(3),l.clear(),yn}function p(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(M(_,x),w(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function M(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function w(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function b(x){let _=g[x.type],R;if(_){let P=Pi[_];R=mx.clone(P.uniforms)}else R=x.uniforms;return R}function L(x,_){let R;for(let P=0,F=u.length;P<F;P++){let N=u[P];if(N.cacheKey===_){R=N,++R.usedTimes;break}}return R===void 0&&(R=new S1(i,_,x,r),u.push(R)),R}function C(x){if(--x.usedTimes===0){let _=u.indexOf(x);u[_]=u[u.length-1],u.pop(),x.destroy()}}function v(x){c.remove(x)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:L,releaseProgram:C,releaseShaderCache:v,programs:u,dispose:S}}function A1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,g,y,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=m),e++,p}function a(h,f,d,g,y,m){let p=o(h,f,d,g,y,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,g,y,m){let p=o(h,f,d,g,y,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||E1),n.length>1&&n.sort(f||Bp),s.length>1&&s.sort(f||Bp)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function R1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new zp,i.set(n,[o])):s>=r.length?(o=new zp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function C1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function I1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var P1=0;function L1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D1(i){let e=new C1,t=I1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new De,o=new De;function a(l){let u=0,h=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,M=0,w=0,b=0,L=0,C=0,v=0;l.sort(L1);for(let x=0,_=l.length;x<_;x++){let R=l[x],P=R.color,F=R.intensity,N=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*F,h+=P.g*F,f+=P.b*F;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],F);v++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,q=t.get(R);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=B,d++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(P).multiplyScalar(F),B.distance=N,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[y]=B;let $=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,$.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[y]=$.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=U,b++}y++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(P).multiplyScalar(F),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=B,m++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let $=R.shadow,q=t.get(R);q.shadowIntensity=$.intensity,q.shadowBias=$.bias,q.shadowNormalBias=$.normalBias,q.shadowRadius=$.radius,q.shadowMapSize=$.mapSize,q.shadowCameraNear=$.camera.near,q.shadowCameraFar=$.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=B,g++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(F),B.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let S=n.hash;(S.directionalLength!==d||S.pointLength!==g||S.spotLength!==y||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==M||S.numPointShadows!==w||S.numSpotShadows!==b||S.numSpotMaps!==L||S.numLightProbes!==v)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=v,S.directionalLength=d,S.pointLength=g,S.spotLength=y,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=M,S.numPointShadows=w,S.numSpotShadows=b,S.numSpotMaps=L,S.numLightProbes=v,n.version=P1++)}function c(l,u){let h=0,f=0,d=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let w=l[p];if(w.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(w.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function kp(i){let e=new D1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function N1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new kp(i),e.set(s,[a])):r>=o.length?(a=new kp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var bu=class extends Pn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Su=class extends Pn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function F1(i,e,t){let n=new fa,s=new Le,r=new Le,o=new gt,a=new bu({depthPacking:E0}),c=new Su,l={},u=t.maxTextureSize,h={[ri]:Sn,[Sn]:ri,[Wt]:Wt},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:U1,fragmentShader:O1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new It;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cm;let p=this.type;this.render=function(C,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ls),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=p!==ji&&this.type===ji,N=p===ji&&this.type!==ji;for(let U=0,B=C.length;U<B;U++){let $=C[U],q=$.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ee=q.getFrameExtents();if(s.multiply(ee),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,q.mapSize.y=r.y)),q.map===null||F===!0||N===!0){let me=this.type!==ji?{minFilter:Tn,magFilter:Tn}:{};q.map!==null&&q.map.dispose(),q.map=new ns(s.x,s.y,me),q.map.texture.name=$.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let ae=q.getViewportCount();for(let me=0;me<ae;me++){let Oe=q.getViewport(me);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),P.viewport(o),q.updateMatrices($,me),n=q.getFrustum(),b(v,S,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===ji&&M(q,S),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,R)};function M(C,v){let S=e.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ns(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(v,null,S,d,y,null)}function w(C,v,S,x){let _=null,R=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)_=R;else if(_=S.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0){let P=_.uuid,F=v.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let U=N[F];U===void 0&&(U=_.clone(),N[F]=U,v.addEventListener("dispose",L)),_=U}if(_.visible=v.visible,_.wireframe=v.wireframe,x===ji?_.side=v.shadowSide!==null?v.shadowSide:v.side:_.side=v.shadowSide!==null?v.shadowSide:h[v.side],_.alphaMap=v.alphaMap,_.alphaTest=v.alphaTest,_.map=v.map,_.clipShadows=v.clipShadows,_.clippingPlanes=v.clippingPlanes,_.clipIntersection=v.clipIntersection,_.displacementMap=v.displacementMap,_.displacementScale=v.displacementScale,_.displacementBias=v.displacementBias,_.wireframeLinewidth=v.wireframeLinewidth,_.linewidth=v.linewidth,S.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=S}return _}function b(C,v,S,x,_){if(C.visible===!1)return;if(C.layers.test(v.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===ji)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let F=e.update(C),N=C.material;if(Array.isArray(N)){let U=F.groups;for(let B=0,$=U.length;B<$;B++){let q=U[B],ee=N[q.materialIndex];if(ee&&ee.visible){let ae=w(C,ee,x,_);C.onBeforeShadow(i,C,v,S,F,ae,q),i.renderBufferDirect(S,null,F,ae,C,q),C.onAfterShadow(i,C,v,S,F,ae,q)}}}else if(N.visible){let U=w(C,N,x,_);C.onBeforeShadow(i,C,v,S,F,U,null),i.renderBufferDirect(S,null,F,U,C,null),C.onAfterShadow(i,C,v,S,F,U,null)}}let P=C.children;for(let F=0,N=P.length;F<N;F++)b(P[F],v,S,x,_)}function L(C){C.target.removeEventListener("dispose",L);for(let S in l){let x=l[S],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var B1={[Ch]:Ih,[Ph]:Nh,[Lh]:Uh,[to]:Dh,[Ih]:Ch,[Nh]:Ph,[Uh]:Lh,[Dh]:to};function z1(i,e){function t(){let z=!1,pe=new gt,K=null,re=new gt(0,0,0,0);return{setMask:function(ve){K!==ve&&!z&&(i.colorMask(ve,ve,ve,ve),K=ve)},setLocked:function(ve){z=ve},setClear:function(ve,xe,Je,qt,yn){yn===!0&&(ve*=qt,xe*=qt,Je*=qt),pe.set(ve,xe,Je,qt),re.equals(pe)===!1&&(i.clearColor(ve,xe,Je,qt),re.copy(pe))},reset:function(){z=!1,K=null,re.set(-1,0,0,0)}}}function n(){let z=!1,pe=!1,K=null,re=null,ve=null;return{setReversed:function(xe){if(pe!==xe){let Je=e.get("EXT_clip_control");pe?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let qt=ve;ve=null,this.setClear(qt)}pe=xe},getReversed:function(){return pe},setTest:function(xe){xe?ue(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(xe){K!==xe&&!z&&(i.depthMask(xe),K=xe)},setFunc:function(xe){if(pe&&(xe=B1[xe]),re!==xe){switch(xe){case Ch:i.depthFunc(i.NEVER);break;case Ih:i.depthFunc(i.ALWAYS);break;case Ph:i.depthFunc(i.LESS);break;case to:i.depthFunc(i.LEQUAL);break;case Lh:i.depthFunc(i.EQUAL);break;case Dh:i.depthFunc(i.GEQUAL);break;case Nh:i.depthFunc(i.GREATER);break;case Uh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=xe}},setLocked:function(xe){z=xe},setClear:function(xe){ve!==xe&&(pe&&(xe=1-xe),i.clearDepth(xe),ve=xe)},reset:function(){z=!1,K=null,re=null,ve=null,pe=!1}}}function s(){let z=!1,pe=null,K=null,re=null,ve=null,xe=null,Je=null,qt=null,yn=null;return{setTest:function(St){z||(St?ue(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(St){pe!==St&&!z&&(i.stencilMask(St),pe=St)},setFunc:function(St,fi,ki){(K!==St||re!==fi||ve!==ki)&&(i.stencilFunc(St,fi,ki),K=St,re=fi,ve=ki)},setOp:function(St,fi,ki){(xe!==St||Je!==fi||qt!==ki)&&(i.stencilOp(St,fi,ki),xe=St,Je=fi,qt=ki)},setLocked:function(St){z=St},setClear:function(St){yn!==St&&(i.clearStencil(St),yn=St)},reset:function(){z=!1,pe=null,K=null,re=null,ve=null,xe=null,Je=null,qt=null,yn=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,w=null,b=null,L=null,C=null,v=new Ce(0,0,0),S=0,x=!1,_=null,R=null,P=null,F=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=$>=2);let ee=null,ae={},me=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Ke=new gt().fromArray(me),J=new gt().fromArray(Oe);function te(z,pe,K,re){let ve=new Uint8Array(4),xe=i.createTexture();i.bindTexture(z,xe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<K;Je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(pe+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return xe}let Te={};Te[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(to),ht(!1),st(Xd),ue(i.CULL_FACE),G(Ls);function ue(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Ne(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function He(z,pe){return h[z]!==pe?(i.bindFramebuffer(z,pe),h[z]=pe,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ze(z,pe){let K=d,re=!1;if(z){K=f.get(pe),K===void 0&&(K=[],f.set(pe,K));let ve=z.textures;if(K.length!==ve.length||K[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Je=ve.length;xe<Je;xe++)K[xe]=i.COLOR_ATTACHMENT0+xe;K.length=ve.length,re=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,re=!0);re&&i.drawBuffers(K)}function Ut(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let lt={[cr]:i.FUNC_ADD,[Jg]:i.FUNC_SUBTRACT,[$g]:i.FUNC_REVERSE_SUBTRACT};lt[Qg]=i.MIN,lt[e0]=i.MAX;let Ht={[t0]:i.ZERO,[Gu]:i.ONE,[n0]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[c0]:i.SRC_ALPHA_SATURATE,[o0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[i0]:i.ONE_MINUS_SRC_COLOR,[ca]:i.ONE_MINUS_SRC_ALPHA,[a0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[l0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[f0]:i.ONE_MINUS_CONSTANT_ALPHA};function G(z,pe,K,re,ve,xe,Je,qt,yn,St){if(z===Ls){y===!0&&(Ne(i.BLEND),y=!1);return}if(y===!1&&(ue(i.BLEND),y=!0),z!==Vu){if(z!==m||St!==x){if((p!==cr||b!==cr)&&(i.blendEquation(i.FUNC_ADD),p=cr,b=cr),St)switch(z){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,w=null,L=null,C=null,v.set(0,0,0),S=0,m=z,x=St}return}ve=ve||pe,xe=xe||K,Je=Je||re,(pe!==p||ve!==b)&&(i.blendEquationSeparate(lt[pe],lt[ve]),p=pe,b=ve),(K!==M||re!==w||xe!==L||Je!==C)&&(i.blendFuncSeparate(Ht[K],Ht[re],Ht[xe],Ht[Je]),M=K,w=re,L=xe,C=Je),(qt.equals(v)===!1||yn!==S)&&(i.blendColor(qt.r,qt.g,qt.b,yn),v.copy(qt),S=yn),m=z,x=!1}function Xn(z,pe){z.side===Wt?Ne(i.CULL_FACE):ue(i.CULL_FACE);let K=z.side===Sn;pe&&(K=!K),ht(K),z.blending===Jr&&z.transparent===!1?G(Ls):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let re=z.stencilWrite;a.setTest(re),re&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ot(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function st(z){z!==Zg?(ue(i.CULL_FACE),z!==R&&(z===Xd?i.cullFace(i.BACK):z===Kg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),R=z}function ke(z){z!==P&&(B&&i.lineWidth(z),P=z)}function Ot(z,pe,K){z?(ue(i.POLYGON_OFFSET_FILL),(F!==pe||N!==K)&&(i.polygonOffset(pe,K),F=pe,N=K)):Ne(i.POLYGON_OFFSET_FILL)}function Be(z){z?ue(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+U-1),ee!==z&&(i.activeTexture(z),ee=z)}function A(z,pe,K){K===void 0&&(ee===null?K=i.TEXTURE0+U-1:K=ee);let re=ae[K];re===void 0&&(re={type:void 0,texture:void 0},ae[K]=re),(re.type!==z||re.texture!==pe)&&(ee!==K&&(i.activeTexture(K),ee=K),i.bindTexture(z,pe||Te[z]),re.type=z,re.texture=pe)}function X(){let z=ae[ee];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xe(z){Ke.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Ke.copy(z))}function Se(z){J.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function ut(z,pe){let K=l.get(pe);K===void 0&&(K=new WeakMap,l.set(pe,K));let re=K.get(z);re===void 0&&(re=i.getUniformBlockIndex(pe,z.name),K.set(z,re))}function tt(z,pe){let re=l.get(pe).get(z);c.get(pe)!==re&&(i.uniformBlockBinding(pe,re,z.__bindingPointIndex),c.set(pe,re))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,ae={},h={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,M=null,w=null,b=null,L=null,C=null,v=new Ce(0,0,0),S=0,x=!1,_=null,R=null,P=null,F=null,N=null,Ke.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ne,bindFramebuffer:He,drawBuffers:Ze,useProgram:Ut,setBlending:G,setMaterial:Xn,setFlipSided:ht,setCullFace:st,setLineWidth:ke,setPolygonOffset:Ot,setScissorTest:Be,activeTexture:I,bindTexture:A,unbindTexture:X,compressedTexImage2D:se,compressedTexImage3D:oe,texImage2D:be,texImage3D:Ve,updateUBOMapping:ut,uniformBlockBinding:tt,texStorage2D:dt,texStorage3D:le,texSubImage2D:ne,texSubImage3D:Ie,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:Xe,viewport:Se,reset:Lt}}function Vp(i,e,t,n){let s=k1(n);switch(t){case dm:return i*e;case mm:return i*e;case gm:return i*e*2;case ju:return i*e/s.components*s.byteLength;case Zu:return i*e/s.components*s.byteLength;case xm:return i*e*2/s.components*s.byteLength;case Ku:return i*e*2/s.components*s.byteLength;case pm:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case Ju:return i*e*4/s.components*s.byteLength;case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dc:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zh:case Vh:return Math.max(i,16)*Math.max(e,8)/4;case Bh:case kh:return Math.max(i,8)*Math.max(e,8)/2;case Gh:case Hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uc:case ru:case ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _m:case au:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cu:case lu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k1(i){switch(i){case es:case hm:return{byteLength:1,components:1};case ha:case um:case va:return{byteLength:2,components:1};case qu:case Yu:return{byteLength:2,components:4};case hr:case Xu:case _i:return{byteLength:4,components:1};case fm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function V1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):ua("canvas")}function y(I,A,X){let se=1,oe=Be(I);if((oe.width>X||oe.height>X)&&(se=X/Math.max(oe.width,oe.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ne=Math.floor(se*oe.width),Ie=Math.floor(se*oe.height);h===void 0&&(h=g(ne,Ie));let ge=A?g(ne,Ie):h;return ge.width=ne,ge.height=Ie,ge.getContext("2d").drawImage(I,0,0,ne,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ne+"x"+Ie+")."),ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,A,X,se,oe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ne=A;if(A===i.RED&&(X===i.FLOAT&&(ne=i.R32F),X===i.HALF_FLOAT&&(ne=i.R16F),X===i.UNSIGNED_BYTE&&(ne=i.R8)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.R8UI),X===i.UNSIGNED_SHORT&&(ne=i.R16UI),X===i.UNSIGNED_INT&&(ne=i.R32UI),X===i.BYTE&&(ne=i.R8I),X===i.SHORT&&(ne=i.R16I),X===i.INT&&(ne=i.R32I)),A===i.RG&&(X===i.FLOAT&&(ne=i.RG32F),X===i.HALF_FLOAT&&(ne=i.RG16F),X===i.UNSIGNED_BYTE&&(ne=i.RG8)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RG8UI),X===i.UNSIGNED_SHORT&&(ne=i.RG16UI),X===i.UNSIGNED_INT&&(ne=i.RG32UI),X===i.BYTE&&(ne=i.RG8I),X===i.SHORT&&(ne=i.RG16I),X===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),X===i.UNSIGNED_INT&&(ne=i.RGB32UI),X===i.BYTE&&(ne=i.RGB8I),X===i.SHORT&&(ne=i.RGB16I),X===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),X===i.UNSIGNED_INT&&(ne=i.RGBA32UI),X===i.BYTE&&(ne=i.RGBA8I),X===i.SHORT&&(ne=i.RGBA16I),X===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),A===i.RGBA){let Ie=oe?pl:ot.getTransfer(se);X===i.FLOAT&&(ne=i.RGBA32F),X===i.HALF_FLOAT&&(ne=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ne=Ie===Rt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function b(I,A){let X;return I?A===null||A===hr||A===so?X=i.DEPTH24_STENCIL8:A===_i?X=i.DEPTH32F_STENCIL8:A===ha&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hr||A===so?X=i.DEPTH_COMPONENT24:A===_i?X=i.DEPTH_COMPONENT32F:A===ha&&(X=i.DEPTH_COMPONENT16),X}function L(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tn&&I.minFilter!==Fn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function C(I){let A=I.target;A.removeEventListener("dispose",C),S(A),A.isVideoTexture&&u.delete(A)}function v(I){let A=I.target;A.removeEventListener("dispose",v),_(A)}function S(I){let A=n.get(I);if(A.__webglInit===void 0)return;let X=I.source,se=f.get(X);if(se){let oe=se[A.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&x(I),Object.keys(se).length===0&&f.delete(X)}n.remove(I)}function x(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let X=I.source,se=f.get(X);delete se[A.__cacheKey],o.memory.textures--}function _(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(A.__webglFramebuffer[se]))for(let oe=0;oe<A.__webglFramebuffer[se].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[se][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[se]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[se])}else{if(Array.isArray(A.__webglFramebuffer))for(let se=0;se<A.__webglFramebuffer.length;se++)i.deleteFramebuffer(A.__webglFramebuffer[se]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let se=0;se<A.__webglColorRenderbuffer.length;se++)A.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[se]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let X=I.textures;for(let se=0,oe=X.length;se<oe;se++){let ne=n.get(X[se]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(X[se])}n.remove(I)}let R=0;function P(){R=0}function F(){let I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function N(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function U(I,A){let X=n.get(I);if(I.isVideoTexture&&ke(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let se=I.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(X,I,A);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function B(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){J(X,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function $(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){J(X,I,A);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function q(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){te(X,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let ee={[Qi]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},ae={[Tn]:i.NEAREST,[Wu]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[ia]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},me={[C0]:i.NEVER,[U0]:i.ALWAYS,[I0]:i.LESS,[ym]:i.LEQUAL,[P0]:i.EQUAL,[N0]:i.GEQUAL,[L0]:i.GREATER,[D0]:i.NOTEQUAL};function Oe(I,A){if(A.type===_i&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Fn||A.magFilter===ia||A.magFilter===Yr||A.magFilter===Li||A.minFilter===Fn||A.minFilter===ia||A.minFilter===Yr||A.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ee[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ee[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ee[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,me[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tn||A.minFilter!==Yr&&A.minFilter!==Li||A.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ke(I,A){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C));let se=A.source,oe=f.get(se);oe===void 0&&(oe={},f.set(se,oe));let ne=N(A);if(ne!==I.__cacheKey){oe[ne]===void 0&&(oe[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[ne].usedTimes++;let Ie=oe[I.__cacheKey];Ie!==void 0&&(oe[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&x(A)),I.__cacheKey=ne,I.__webglTexture=oe[ne].texture}return X}function J(I,A,X){let se=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(se=i.TEXTURE_3D);let oe=Ke(I,A),ne=A.source;t.bindTexture(se,I.__webglTexture,i.TEXTURE0+X);let Ie=n.get(ne);if(ne.version!==Ie.__version||oe===!0){t.activeTexture(i.TEXTURE0+X);let ge=ot.getPrimaries(ot.workingColorSpace),Me=A.colorSpace===Cs?null:ot.getPrimaries(A.colorSpace),dt=A.colorSpace===Cs||ge===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let le=y(A.image,!1,s.maxTextureSize);le=Ot(A,le);let be=r.convert(A.format,A.colorSpace),Ve=r.convert(A.type),Xe=w(A.internalFormat,be,Ve,A.colorSpace,A.isVideoTexture);Oe(se,A);let Se,ut=A.mipmaps,tt=A.isVideoTexture!==!0,Lt=Ie.__version===void 0||oe===!0,z=ne.dataReady,pe=L(A,le);if(A.isDepthTexture)Xe=b(A.format===ro,A.type),Lt&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Xe,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Xe,le.width,le.height,0,be,Ve,null));else if(A.isDataTexture)if(ut.length>0){tt&&Lt&&t.texStorage2D(i.TEXTURE_2D,pe,Xe,ut[0].width,ut[0].height);for(let K=0,re=ut.length;K<re;K++)Se=ut[K],tt?z&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Se.width,Se.height,be,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,K,Xe,Se.width,Se.height,0,be,Ve,Se.data);A.generateMipmaps=!1}else tt?(Lt&&t.texStorage2D(i.TEXTURE_2D,pe,Xe,le.width,le.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,be,Ve,le.data)):t.texImage2D(i.TEXTURE_2D,0,Xe,le.width,le.height,0,be,Ve,le.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){tt&&Lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Xe,ut[0].width,ut[0].height,le.depth);for(let K=0,re=ut.length;K<re;K++)if(Se=ut[K],A.format!==si)if(be!==null)if(tt){if(z)if(A.layerUpdates.size>0){let ve=Vp(Se.width,Se.height,A.format,A.type);for(let xe of A.layerUpdates){let Je=Se.data.subarray(xe*ve/Se.data.BYTES_PER_ELEMENT,(xe+1)*ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,xe,Se.width,Se.height,1,be,Je)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Se.width,Se.height,le.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Xe,Se.width,Se.height,le.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Se.width,Se.height,le.depth,be,Ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,Xe,Se.width,Se.height,le.depth,0,be,Ve,Se.data)}else{tt&&Lt&&t.texStorage2D(i.TEXTURE_2D,pe,Xe,ut[0].width,ut[0].height);for(let K=0,re=ut.length;K<re;K++)Se=ut[K],A.format!==si?be!==null?tt?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,K,Xe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?z&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Se.width,Se.height,be,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,K,Xe,Se.width,Se.height,0,be,Ve,Se.data)}else if(A.isDataArrayTexture)if(tt){if(Lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Xe,le.width,le.height,le.depth),z)if(A.layerUpdates.size>0){let K=Vp(le.width,le.height,A.format,A.type);for(let re of A.layerUpdates){let ve=le.data.subarray(re*K/le.data.BYTES_PER_ELEMENT,(re+1)*K/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,le.width,le.height,1,be,Ve,ve)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,Ve,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Xe,le.width,le.height,le.depth,0,be,Ve,le.data);else if(A.isData3DTexture)tt?(Lt&&t.texStorage3D(i.TEXTURE_3D,pe,Xe,le.width,le.height,le.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,Ve,le.data)):t.texImage3D(i.TEXTURE_3D,0,Xe,le.width,le.height,le.depth,0,be,Ve,le.data);else if(A.isFramebufferTexture){if(Lt)if(tt)t.texStorage2D(i.TEXTURE_2D,pe,Xe,le.width,le.height);else{let K=le.width,re=le.height;for(let ve=0;ve<pe;ve++)t.texImage2D(i.TEXTURE_2D,ve,Xe,K,re,0,be,Ve,null),K>>=1,re>>=1}}else if(ut.length>0){if(tt&&Lt){let K=Be(ut[0]);t.texStorage2D(i.TEXTURE_2D,pe,Xe,K.width,K.height)}for(let K=0,re=ut.length;K<re;K++)Se=ut[K],tt?z&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,be,Ve,Se):t.texImage2D(i.TEXTURE_2D,K,Xe,be,Ve,Se);A.generateMipmaps=!1}else if(tt){if(Lt){let K=Be(le);t.texStorage2D(i.TEXTURE_2D,pe,Xe,K.width,K.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ve,le)}else t.texImage2D(i.TEXTURE_2D,0,Xe,be,Ve,le);m(A)&&p(se),Ie.__version=ne.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function te(I,A,X){if(A.image.length!==6)return;let se=Ke(I,A),oe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let ne=n.get(oe);if(oe.version!==ne.__version||se===!0){t.activeTexture(i.TEXTURE0+X);let Ie=ot.getPrimaries(ot.workingColorSpace),ge=A.colorSpace===Cs?null:ot.getPrimaries(A.colorSpace),Me=A.colorSpace===Cs||Ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let dt=A.isCompressedTexture||A.image[0].isCompressedTexture,le=A.image[0]&&A.image[0].isDataTexture,be=[];for(let re=0;re<6;re++)!dt&&!le?be[re]=y(A.image[re],!0,s.maxCubemapSize):be[re]=le?A.image[re].image:A.image[re],be[re]=Ot(A,be[re]);let Ve=be[0],Xe=r.convert(A.format,A.colorSpace),Se=r.convert(A.type),ut=w(A.internalFormat,Xe,Se,A.colorSpace),tt=A.isVideoTexture!==!0,Lt=ne.__version===void 0||se===!0,z=oe.dataReady,pe=L(A,Ve);Oe(i.TEXTURE_CUBE_MAP,A);let K;if(dt){tt&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ut,Ve.width,Ve.height);for(let re=0;re<6;re++){K=be[re].mipmaps;for(let ve=0;ve<K.length;ve++){let xe=K[ve];A.format!==si?Xe!==null?tt?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve,0,0,xe.width,xe.height,Xe,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve,ut,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve,0,0,xe.width,xe.height,Xe,Se,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve,ut,xe.width,xe.height,0,Xe,Se,xe.data)}}}else{if(K=A.mipmaps,tt&&Lt){K.length>0&&pe++;let re=Be(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,pe,ut,re.width,re.height)}for(let re=0;re<6;re++)if(le){tt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,be[re].width,be[re].height,Xe,Se,be[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ut,be[re].width,be[re].height,0,Xe,Se,be[re].data);for(let ve=0;ve<K.length;ve++){let Je=K[ve].image[re].image;tt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve+1,0,0,Je.width,Je.height,Xe,Se,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve+1,ut,Je.width,Je.height,0,Xe,Se,Je.data)}}else{tt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Xe,Se,be[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ut,Xe,Se,be[re]);for(let ve=0;ve<K.length;ve++){let xe=K[ve];tt?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve+1,0,0,Xe,Se,xe.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ve+1,ut,Xe,Se,xe.image[re])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ne.__version=oe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Te(I,A,X,se,oe,ne){let Ie=r.convert(X.format,X.colorSpace),ge=r.convert(X.type),Me=w(X.internalFormat,Ie,ge,X.colorSpace),dt=n.get(A),le=n.get(X);if(le.__renderTarget=A,!dt.__hasExternalTextures){let be=Math.max(1,A.width>>ne),Ve=Math.max(1,A.height>>ne);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ne,Me,be,Ve,A.depth,0,Ie,ge,null):t.texImage2D(oe,ne,Me,be,Ve,0,Ie,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),st(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,oe,le.__webglTexture,0,ht(A)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,oe,le.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let se=A.depthTexture,oe=se&&se.isDepthTexture?se.type:null,ne=b(A.stencilBuffer,oe),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=ht(A);st(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,ne,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let se=A.textures;for(let oe=0;oe<se.length;oe++){let ne=se[oe],Ie=r.convert(ne.format,ne.colorSpace),ge=r.convert(ne.type),Me=w(ne.internalFormat,Ie,ge,ne.colorSpace),dt=ht(A);X&&st(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Me,A.width,A.height):st(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Me,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Me,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(A.depthTexture);se.__renderTarget=A,(!se.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let oe=se.__webglTexture,ne=ht(A);if(A.depthTexture.format===$r)st(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(A.depthTexture.format===ro)st(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function He(I){let A=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),se){let oe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,se.removeEventListener("dispose",oe)};se.addEventListener("dispose",oe),A.__depthDisposeCallback=oe}A.__boundDepthTexture=se}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ne(A.__webglFramebuffer,I)}else if(X){A.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[se]),A.__webglDepthbuffer[se]===void 0)A.__webglDepthbuffer[se]=i.createRenderbuffer(),ue(A.__webglDepthbuffer[se],I,!1);else{let oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ne)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ue(A.__webglDepthbuffer,I,!1);else{let se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(I,A,X){let se=n.get(I);A!==void 0&&Te(se.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&He(I)}function Ut(I){let A=I.texture,X=n.get(I),se=n.get(A);I.addEventListener("dispose",v);let oe=I.textures,ne=I.isWebGLCubeRenderTarget===!0,Ie=oe.length>1;if(Ie||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=A.version,o.memory.textures++),ne){X.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer[ge]=[];for(let Me=0;Me<A.mipmaps.length;Me++)X.__webglFramebuffer[ge][Me]=i.createFramebuffer()}else X.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){X.__webglFramebuffer=[];for(let ge=0;ge<A.mipmaps.length;ge++)X.__webglFramebuffer[ge]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ge=0,Me=oe.length;ge<Me;ge++){let dt=n.get(oe[ge]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&st(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let Me=oe[ge];X.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ge]);let dt=r.convert(Me.format,Me.colorSpace),le=r.convert(Me.type),be=w(Me.internalFormat,dt,le,Me.colorSpace,I.isXRRenderTarget===!0),Ve=ht(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,be,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,X.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,A);for(let ge=0;ge<6;ge++)if(A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)Te(X.__webglFramebuffer[ge][Me],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else Te(X.__webglFramebuffer[ge],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ge=0,Me=oe.length;ge<Me;ge++){let dt=oe[ge],le=n.get(dt);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),Oe(i.TEXTURE_2D,dt),Te(X.__webglFramebuffer,I,dt,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),m(dt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),Oe(ge,A),A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)Te(X.__webglFramebuffer[Me],I,A,i.COLOR_ATTACHMENT0,ge,Me);else Te(X.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ge,0);m(A)&&p(ge),t.unbindTexture()}I.depthBuffer&&He(I)}function lt(I){let A=I.textures;for(let X=0,se=A.length;X<se;X++){let oe=A[X];if(m(oe)){let ne=M(I),Ie=n.get(oe).__webglTexture;t.bindTexture(ne,Ie),p(ne),t.unbindTexture()}}}let Ht=[],G=[];function Xn(I){if(I.samples>0){if(st(I)===!1){let A=I.textures,X=I.width,se=I.height,oe=i.COLOR_BUFFER_BIT,ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),ge=A.length>1;if(ge)for(let Me=0;Me<A.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Me=0;Me<A.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let dt=n.get(A[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,X,se,0,0,X,se,oe,i.NEAREST),c===!0&&(Ht.length=0,G.length=0,Ht.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ht.push(ne),G.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<A.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let dt=n.get(A[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,dt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ht(I){return Math.min(s.maxSamples,I.samples)}function st(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ke(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Ot(I,A){let X=I.colorSpace,se=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==wn&&X!==Cs&&(ot.getTransfer(X)===Rt?(se!==si||oe!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),A}function Be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=q,this.rebindTextures=Ze,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Xn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=st}function G1(i,e){function t(n,s=Cs){let r,o=ot.getTransfer(s);if(n===es)return i.UNSIGNED_BYTE;if(n===qu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hm)return i.BYTE;if(n===um)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===Xu)return i.INT;if(n===hr)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===va)return i.HALF_FLOAT;if(n===dm)return i.ALPHA;if(n===pm)return i.RGB;if(n===si)return i.RGBA;if(n===mm)return i.LUMINANCE;if(n===gm)return i.LUMINANCE_ALPHA;if(n===$r)return i.DEPTH_COMPONENT;if(n===ro)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===Zu)return i.RED_INTEGER;if(n===xm)return i.RG;if(n===Ku)return i.RG_INTEGER;if(n===Ju)return i.RGBA_INTEGER;if(n===Pc||n===Lc||n===Dc||n===Nc)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bh||n===zh||n===kh||n===Vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gh||n===Hh||n===Wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gh||n===Hh)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xh||n===qh||n===Yh||n===jh||n===Zh||n===Kh||n===Jh||n===$h||n===Qh||n===eu||n===tu||n===nu||n===iu||n===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$h)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===iu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===ru||n===ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_m||n===au||n===cu||n===lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Tu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Yt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},H1={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new mn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,y=new wu,m=t.getContextAttributes(),p=null,M=null,w=[],b=[],L=new Le,C=null,v=new on;v.viewport=new gt;let S=new on;S.viewport=new gt;let x=[v,S],_=new Tu,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let te=w[J];return te===void 0&&(te=new oa,w[J]=te),te.getTargetRaySpace()},this.getControllerGrip=function(J){let te=w[J];return te===void 0&&(te=new oa,w[J]=te),te.getGripSpace()},this.getHand=function(J){let te=w[J];return te===void 0&&(te=new oa,w[J]=te),te.getHandSpace()};function F(J){let te=b.indexOf(J.inputSource);if(te===-1)return;let Te=w[te];Te!==void 0&&(Te.update(J.inputSource,J.frame,l||o),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let J=0;J<w.length;J++){let te=b[J];te!==null&&(b[J]=null,w[J].disconnect(te))}R=null,P=null,y.reset(),e.setRenderTarget(p),d=null,f=null,h=null,s=null,M=null,Ke.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ns(d.framebufferWidth,d.framebufferHeight,{format:si,type:es,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,Te=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?ro:$r,Te=m.stencil?so:hr);let Ne={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ns(f.textureWidth,f.textureHeight,{format:si,type:es,depthTexture:new Xc(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ke.setContext(s),Ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(J){for(let te=0;te<J.removed.length;te++){let Te=J.removed[te],ue=b.indexOf(Te);ue>=0&&(b[ue]=null,w[ue].disconnect(Te))}for(let te=0;te<J.added.length;te++){let Te=J.added[te],ue=b.indexOf(Te);if(ue===-1){for(let He=0;He<w.length;He++)if(He>=b.length){b.push(Te),ue=He;break}else if(b[He]===null){b[He]=Te,ue=He;break}if(ue===-1)break}let Ne=w[ue];Ne&&Ne.connect(Te)}}let B=new D,$=new D;function q(J,te,Te){B.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(Te.matrixWorld);let ue=B.distanceTo($),Ne=te.projectionMatrix.elements,He=Te.projectionMatrix.elements,Ze=Ne[14]/(Ne[10]-1),Ut=Ne[14]/(Ne[10]+1),lt=(Ne[9]+1)/Ne[5],Ht=(Ne[9]-1)/Ne[5],G=(Ne[8]-1)/Ne[0],Xn=(He[8]+1)/He[0],ht=Ze*G,st=Ze*Xn,ke=ue/(-G+Xn),Ot=ke*-G;if(te.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ot),J.translateZ(ke),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ne[10]===-1)J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Be=Ze+ke,I=Ut+ke,A=ht-Ot,X=st+(ue-Ot),se=lt*Ut/I*Be,oe=Ht*Ut/I*Be;J.projectionMatrix.makePerspective(A,X,se,oe,Be,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ee(J,te){te===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(te.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let te=J.near,Te=J.far;y.texture!==null&&(y.depthNear>0&&(te=y.depthNear),y.depthFar>0&&(Te=y.depthFar)),_.near=S.near=v.near=te,_.far=S.far=v.far=Te,(R!==_.near||P!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,P=_.far),v.layers.mask=J.layers.mask|2,S.layers.mask=J.layers.mask|4,_.layers.mask=v.layers.mask|S.layers.mask;let ue=J.parent,Ne=_.cameras;ee(_,ue);for(let He=0;He<Ne.length;He++)ee(Ne[He],ue);Ne.length===2?q(_,v,S):_.projectionMatrix.copy(v.projectionMatrix),ae(J,_,ue)};function ae(J,te,Te){Te===null?J.matrix.copy(te.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(te.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(te.projectionMatrix),J.projectionMatrixInverse.copy(te.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=co*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let me=null;function Oe(J,te){if(u=te.getViewerPose(l||o),g=te,u!==null){let Te=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ue=!1;Te.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let He=0;He<Te.length;He++){let Ze=Te[He],Ut=null;if(d!==null)Ut=d.getViewport(Ze);else{let Ht=h.getViewSubImage(f,Ze);Ut=Ht.viewport,He===0&&(e.setRenderTargetTextures(M,Ht.colorTexture,f.ignoreDepthValues?void 0:Ht.depthStencilTexture),e.setRenderTarget(M))}let lt=x[He];lt===void 0&&(lt=new on,lt.layers.enable(He),lt.viewport=new gt,x[He]=lt),lt.matrix.fromArray(Ze.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Ze.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),He===0&&(_.matrix.copy(lt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(lt)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let He=h.getDepthInformation(Te[0]);He&&He.isValid&&He.texture&&y.init(e,He,s.renderState)}}for(let Te=0;Te<w.length;Te++){let ue=b[Te],Ne=w[Te];ue!==null&&Ne!==void 0&&Ne.update(ue,te,l||o)}me&&me(J,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ke=new wm;Ke.setAnimationLoop(Oe),this.setAnimationLoop=function(J){me=J},this.dispose=function(){}}},or=new _n,q1=new De;function Y1(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tm(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,w,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),w=M.envMap,b=M.envMapRotation;w&&(m.envMap.value=w,or.copy(b),or.x*=-1,or.y*=-1,or.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(or)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let b=w.program;n.uniformBlockBinding(M,b)}function l(M,w){let b=s[M.id];b===void 0&&(g(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",m));let L=w.program;n.updateUBOMapping(M,L);let C=e.render.frame;r[M.id]!==C&&(f(M),r[M.id]=C)}function u(M){let w=h();M.__bindingPointIndex=w;let b=i.createBuffer(),L=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let w=s[M.id],b=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,v=b.length;C<v;C++){let S=Array.isArray(b[C])?b[C]:[b[C]];for(let x=0,_=S.length;x<_;x++){let R=S[x];if(d(R,C,x,L)===!0){let P=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],N=0;for(let U=0;U<F.length;U++){let B=F[U],$=y(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,P+N,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,w,b,L){let C=M.value,v=w+"_"+b;if(L[v]===void 0)return typeof C=="number"||typeof C=="boolean"?L[v]=C:L[v]=C.clone(),!0;{let S=L[v];if(typeof C=="number"||typeof C=="boolean"){if(S!==C)return L[v]=C,!0}else if(S.equals(C)===!1)return S.copy(C),!0}return!1}function g(M){let w=M.uniforms,b=0,L=16;for(let v=0,S=w.length;v<S;v++){let x=Array.isArray(w[v])?w[v]:[w[v]];for(let _=0,R=x.length;_<R;_++){let P=x[_],F=Array.isArray(P.value)?P.value:[P.value];for(let N=0,U=F.length;N<U;N++){let B=F[N],$=y(B),q=b%L,ee=q%$.boundary,ae=q+ee;b+=ee,ae!==0&&L-ae<$.storage&&(b+=L-ae),P.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=$.storage}}}let C=b%L;return C>0&&(b+=L-C),M.__size=b,M.__cache={},this}function y(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){let w=M.target;w.removeEventListener("dispose",m);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var qc=class{constructor(e={}){let{canvas:t=$0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=Ds,this.toneMappingExposure=1;let b=this,L=!1,C=0,v=0,S=null,x=-1,_=null,R=new gt,P=new gt,F=null,N=new Ce(0),U=0,B=t.width,$=t.height,q=1,ee=null,ae=null,me=new gt(0,0,B,$),Oe=new gt(0,0,B,$),Ke=!1,J=new fa,te=!1,Te=!1,ue=new De,Ne=new De,He=new D,Ze=new gt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Ht(){return S===null?q:1}let G=n;function Xn(E,V){return t.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",xe,!1),G===null){let V="webgl2";if(G=Xn(V,E),G===null)throw Xn(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ht,st,ke,Ot,Be,I,A,X,se,oe,ne,Ie,ge,Me,dt,le,be,Ve,Xe,Se,ut,tt,Lt,z;function pe(){ht=new hy(G),ht.init(),tt=new G1(G,ht),st=new sy(G,ht,e,tt),ke=new z1(G,ht),st.reverseDepthBuffer&&f&&ke.buffers.depth.setReversed(!0),Ot=new dy(G),Be=new A1,I=new V1(G,ht,ke,Be,st,tt,Ot),A=new oy(b),X=new ly(b),se=new yx(G),Lt=new ny(G,se),oe=new uy(G,se,Ot,Lt),ne=new my(G,oe,se,Ot),Xe=new py(G,st,I),le=new ry(Be),Ie=new w1(b,A,X,ht,st,Lt,le),ge=new Y1(b,Be),Me=new R1,dt=new N1(ht),Ve=new ty(b,A,X,ke,ne,d,c),be=new F1(b,ne,st),z=new j1(G,Ot,st,ke),Se=new iy(G,ht,Ot),ut=new fy(G,ht,Ot),Ot.programs=Ie.programs,b.capabilities=st,b.extensions=ht,b.properties=Be,b.renderLists=Me,b.shadowMap=be,b.state=ke,b.info=Ot}pe();let K=new Au(b,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(B,$,!1))},this.getSize=function(E){return E.set(B,$)},this.setSize=function(E,V,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,$=V,t.width=Math.floor(E*q),t.height=Math.floor(V*q),Y===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(B*q,$*q).floor()},this.setDrawingBufferSize=function(E,V,Y){B=E,$=V,q=Y,t.width=Math.floor(E*Y),t.height=Math.floor(V*Y),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,V,Y,j){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,V,Y,j),ke.viewport(R.copy(me).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Oe)},this.setScissor=function(E,V,Y,j){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,V,Y,j),ke.scissor(P.copy(Oe).multiplyScalar(q).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){ke.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(E=!0,V=!0,Y=!0){let j=0;if(E){let H=!1;if(S!==null){let he=S.texture.format;H=he===Ju||he===Ku||he===Zu}if(H){let he=S.texture.type,_e=he===es||he===hr||he===ha||he===so||he===qu||he===Yu,we=Ve.getClearColor(),Ae=Ve.getClearAlpha(),qe=we.r,$e=we.g,Ee=we.b;_e?(g[0]=qe,g[1]=$e,g[2]=Ee,g[3]=Ae,G.clearBufferuiv(G.COLOR,0,g)):(y[0]=qe,y[1]=$e,y[2]=Ee,y[3]=Ae,G.clearBufferiv(G.COLOR,0,y))}else j|=G.COLOR_BUFFER_BIT}V&&(j|=G.DEPTH_BUFFER_BIT),Y&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Me.dispose(),dt.dispose(),Be.dispose(),A.dispose(),X.dispose(),ne.dispose(),Lt.dispose(),z.dispose(),Ie.dispose(),K.dispose(),K.removeEventListener("sessionstart",Fd),K.removeEventListener("sessionend",Bd),er.stop()};function re(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=Ot.autoReset,V=be.enabled,Y=be.autoUpdate,j=be.needsUpdate,H=be.type;pe(),Ot.autoReset=E,be.enabled=V,be.autoUpdate=Y,be.needsUpdate=j,be.type=H}function xe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Je(E){let V=E.target;V.removeEventListener("dispose",Je),qt(V)}function qt(E){yn(E),Be.remove(E)}function yn(E){let V=Be.get(E).programs;V!==void 0&&(V.forEach(function(Y){Ie.releaseProgram(Y)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Y,j,H,he){V===null&&(V=Ut);let _e=H.isMesh&&H.matrixWorld.determinant()<0,we=Wg(E,V,Y,j,H);ke.setMaterial(j,_e);let Ae=Y.index,qe=1;if(j.wireframe===!0){if(Ae=oe.getWireframeAttribute(Y),Ae===void 0)return;qe=2}let $e=Y.drawRange,Ee=Y.attributes.position,pt=$e.start*qe,Dt=($e.start+$e.count)*qe;he!==null&&(pt=Math.max(pt,he.start*qe),Dt=Math.min(Dt,(he.start+he.count)*qe)),Ae!==null?(pt=Math.max(pt,0),Dt=Math.min(Dt,Ae.count)):Ee!=null&&(pt=Math.max(pt,0),Dt=Math.min(Dt,Ee.count));let Ft=Dt-pt;if(Ft<0||Ft===1/0)return;Lt.setup(H,j,we,Y,Ae);let On,vt=Se;if(Ae!==null&&(On=se.get(Ae),vt=ut,vt.setIndex(On)),H.isMesh)j.wireframe===!0?(ke.setLineWidth(j.wireframeLinewidth*Ht()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(H.isLine){let Pe=j.linewidth;Pe===void 0&&(Pe=1),ke.setLineWidth(Pe*Ht()),H.isLineSegments?vt.setMode(G.LINES):H.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else H.isPoints?vt.setMode(G.POINTS):H.isSprite&&vt.setMode(G.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)vt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Pe=H._multiDrawStarts,Vi=H._multiDrawCounts,yt=H._multiDrawCount,di=Ae?se.get(Ae).bytesPerElement:1,Er=Be.get(j).currentProgram.getUniforms();for(let qn=0;qn<yt;qn++)Er.setValue(G,"_gl_DrawID",qn),vt.render(Pe[qn]/di,Vi[qn])}else if(H.isInstancedMesh)vt.renderInstances(pt,Ft,H.count);else if(Y.isInstancedBufferGeometry){let Pe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Vi=Math.min(Y.instanceCount,Pe);vt.renderInstances(pt,Ft,Vi)}else vt.render(pt,Ft)};function St(E,V,Y){E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=Sn,E.needsUpdate=!0,ec(E,V,Y),E.side=ri,E.needsUpdate=!0,ec(E,V,Y),E.side=Wt):ec(E,V,Y)}this.compile=function(E,V,Y=null){Y===null&&(Y=E),p=dt.get(Y),p.init(V),w.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==Y&&E.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let j=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let he=H.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let we=he[_e];St(we,Y,H),j.add(we)}else St(he,Y,H),j.add(he)}),w.pop(),p=null,j},this.compileAsync=function(E,V,Y=null){let j=this.compile(E,V,Y);return new Promise(H=>{function he(){if(j.forEach(function(_e){Be.get(_e).currentProgram.isReady()&&j.delete(_e)}),j.size===0){H(E);return}setTimeout(he,10)}ht.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let fi=null;function ki(E){fi&&fi(E)}function Fd(){er.stop()}function Bd(){er.start()}let er=new wm;er.setAnimationLoop(ki),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(E){fi=E,K.setAnimationLoop(E),E===null?er.stop():er.start()},K.addEventListener("sessionstart",Fd),K.addEventListener("sessionend",Bd),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(V),V=K.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,V,S),p=dt.get(E,w.length),p.init(V),w.push(p),Ne.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),J.setFromProjectionMatrix(Ne),Te=this.localClippingEnabled,te=le.init(this.clippingPlanes,Te),m=Me.get(E,M.length),m.init(),M.push(m),K.enabled===!0&&K.isPresenting===!0){let he=b.xr.getDepthSensingMesh();he!==null&&jl(he,V,-1/0,b.sortObjects)}jl(E,V,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ee,ae),lt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,lt&&Ve.addToRenderList(m,E),this.info.render.frame++,te===!0&&le.beginShadows();let Y=p.state.shadowsArray;be.render(Y,E,V),te===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let he=V.cameras;if(H.length>0)for(let _e=0,we=he.length;_e<we;_e++){let Ae=he[_e];kd(j,H,E,Ae)}lt&&Ve.render(E);for(let _e=0,we=he.length;_e<we;_e++){let Ae=he[_e];zd(m,E,Ae,Ae.viewport)}}else H.length>0&&kd(j,H,E,V),lt&&Ve.render(E),zd(m,E,V);S!==null&&(I.updateMultisampleRenderTarget(S),I.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(b,E,V),Lt.resetDefaultState(),x=-1,_=null,w.pop(),w.length>0?(p=w[w.length-1],te===!0&&le.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function jl(E,V,Y,j){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){j&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);let _e=ne.update(E),we=E.material;we.visible&&m.push(E,_e,we,Y,Ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let _e=ne.update(E),we=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ze.copy(_e.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(we)){let Ae=_e.groups;for(let qe=0,$e=Ae.length;qe<$e;qe++){let Ee=Ae[qe],pt=we[Ee.materialIndex];pt&&pt.visible&&m.push(E,_e,pt,Y,Ze.z,Ee)}}else we.visible&&m.push(E,_e,we,Y,Ze.z,null)}}let he=E.children;for(let _e=0,we=he.length;_e<we;_e++)jl(he[_e],V,Y,j)}function zd(E,V,Y,j){let H=E.opaque,he=E.transmissive,_e=E.transparent;p.setupLightsView(Y),te===!0&&le.setGlobalState(b.clippingPlanes,Y),j&&ke.viewport(R.copy(j)),H.length>0&&Qa(H,V,Y),he.length>0&&Qa(he,V,Y),_e.length>0&&Qa(_e,V,Y),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function kd(E,V,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ns(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?va:es,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let he=p.state.transmissionRenderTarget[j.id],_e=j.viewport||R;he.setSize(_e.z,_e.w);let we=b.getRenderTarget();b.setRenderTarget(he),b.getClearColor(N),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear(),lt&&Ve.render(Y);let Ae=b.toneMapping;b.toneMapping=Ds;let qe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),te===!0&&le.setGlobalState(b.clippingPlanes,j),Qa(E,Y,j),I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he),ht.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ee=0,pt=V.length;Ee<pt;Ee++){let Dt=V[Ee],Ft=Dt.object,On=Dt.geometry,vt=Dt.material,Pe=Dt.group;if(vt.side===Wt&&Ft.layers.test(j.layers)){let Vi=vt.side;vt.side=Sn,vt.needsUpdate=!0,Vd(Ft,Y,j,On,vt,Pe),vt.side=Vi,vt.needsUpdate=!0,$e=!0}}$e===!0&&(I.updateMultisampleRenderTarget(he),I.updateRenderTargetMipmap(he))}b.setRenderTarget(we),b.setClearColor(N,U),qe!==void 0&&(j.viewport=qe),b.toneMapping=Ae}function Qa(E,V,Y){let j=V.isScene===!0?V.overrideMaterial:null;for(let H=0,he=E.length;H<he;H++){let _e=E[H],we=_e.object,Ae=_e.geometry,qe=j===null?_e.material:j,$e=_e.group;we.layers.test(Y.layers)&&Vd(we,V,Y,Ae,qe,$e)}}function Vd(E,V,Y,j,H,he){E.onBeforeRender(b,V,Y,j,H,he),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(b,V,Y,j,E,he),H.transparent===!0&&H.side===Wt&&H.forceSinglePass===!1?(H.side=Sn,H.needsUpdate=!0,b.renderBufferDirect(Y,V,j,H,E,he),H.side=ri,H.needsUpdate=!0,b.renderBufferDirect(Y,V,j,H,E,he),H.side=Wt):b.renderBufferDirect(Y,V,j,H,E,he),E.onAfterRender(b,V,Y,j,H,he)}function ec(E,V,Y){V.isScene!==!0&&(V=Ut);let j=Be.get(E),H=p.state.lights,he=p.state.shadowsArray,_e=H.state.version,we=Ie.getParameters(E,H.state,he,V,Y),Ae=Ie.getProgramCacheKey(we),qe=j.programs;j.environment=E.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(E.isMeshStandardMaterial?X:A).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",Je),qe=new Map,j.programs=qe);let $e=qe.get(Ae);if($e!==void 0){if(j.currentProgram===$e&&j.lightsStateVersion===_e)return Hd(E,we),$e}else we.uniforms=Ie.getUniforms(E),E.onBeforeCompile(we,b),$e=Ie.acquireProgram(we,Ae),qe.set(Ae,$e),j.uniforms=we.uniforms;let Ee=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=le.uniform),Hd(E,we),j.needsLights=qg(E),j.lightsStateVersion=_e,j.needsLights&&(Ee.ambientLightColor.value=H.state.ambient,Ee.lightProbe.value=H.state.probe,Ee.directionalLights.value=H.state.directional,Ee.directionalLightShadows.value=H.state.directionalShadow,Ee.spotLights.value=H.state.spot,Ee.spotLightShadows.value=H.state.spotShadow,Ee.rectAreaLights.value=H.state.rectArea,Ee.ltc_1.value=H.state.rectAreaLTC1,Ee.ltc_2.value=H.state.rectAreaLTC2,Ee.pointLights.value=H.state.point,Ee.pointLightShadows.value=H.state.pointShadow,Ee.hemisphereLights.value=H.state.hemi,Ee.directionalShadowMap.value=H.state.directionalShadowMap,Ee.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ee.spotShadowMap.value=H.state.spotShadowMap,Ee.spotLightMatrix.value=H.state.spotLightMatrix,Ee.spotLightMap.value=H.state.spotLightMap,Ee.pointShadowMap.value=H.state.pointShadowMap,Ee.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=$e,j.uniformsList=null,$e}function Gd(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=eo.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Hd(E,V){let Y=Be.get(E);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Wg(E,V,Y,j,H){V.isScene!==!0&&(V=Ut),I.resetTextureUnits();let he=V.fog,_e=j.isMeshStandardMaterial?V.environment:null,we=S===null?b.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:wn,Ae=(j.isMeshStandardMaterial?X:A).get(j.envMap||_e),qe=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ee=!!Y.morphAttributes.position,pt=!!Y.morphAttributes.normal,Dt=!!Y.morphAttributes.color,Ft=Ds;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ft=b.toneMapping);let On=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=On!==void 0?On.length:0,Pe=Be.get(j),Vi=p.state.lights;if(te===!0&&(Te===!0||E!==_)){let ni=E===_&&j.id===x;le.setState(j,E,ni)}let yt=!1;j.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Vi.state.version||Pe.outputColorSpace!==we||H.isBatchedMesh&&Pe.batching===!1||!H.isBatchedMesh&&Pe.batching===!0||H.isBatchedMesh&&Pe.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Pe.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Pe.instancing===!1||!H.isInstancedMesh&&Pe.instancing===!0||H.isSkinnedMesh&&Pe.skinning===!1||!H.isSkinnedMesh&&Pe.skinning===!0||H.isInstancedMesh&&Pe.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Pe.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Pe.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Pe.instancingMorph===!1&&H.morphTexture!==null||Pe.envMap!==Ae||j.fog===!0&&Pe.fog!==he||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==le.numPlanes||Pe.numIntersection!==le.numIntersection)||Pe.vertexAlphas!==qe||Pe.vertexTangents!==$e||Pe.morphTargets!==Ee||Pe.morphNormals!==pt||Pe.morphColors!==Dt||Pe.toneMapping!==Ft||Pe.morphTargetsCount!==vt)&&(yt=!0):(yt=!0,Pe.__version=j.version);let di=Pe.currentProgram;yt===!0&&(di=ec(j,V,H));let Er=!1,qn=!1,Go=!1,Bt=di.getUniforms(),Ii=Pe.uniforms;if(ke.useProgram(di.program)&&(Er=!0,qn=!0,Go=!0),j.id!==x&&(x=j.id,qn=!0),Er||_!==E){ke.buffers.depth.getReversed()?(ue.copy(E.projectionMatrix),ex(ue),tx(ue),Bt.setValue(G,"projectionMatrix",ue)):Bt.setValue(G,"projectionMatrix",E.projectionMatrix),Bt.setValue(G,"viewMatrix",E.matrixWorldInverse);let Ms=Bt.map.cameraPosition;Ms!==void 0&&Ms.setValue(G,He.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&Bt.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Bt.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,qn=!0,Go=!0)}if(H.isSkinnedMesh){Bt.setOptional(G,H,"bindMatrix"),Bt.setOptional(G,H,"bindMatrixInverse");let ni=H.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),Bt.setValue(G,"boneTexture",ni.boneTexture,I))}H.isBatchedMesh&&(Bt.setOptional(G,H,"batchingTexture"),Bt.setValue(G,"batchingTexture",H._matricesTexture,I),Bt.setOptional(G,H,"batchingIdTexture"),Bt.setValue(G,"batchingIdTexture",H._indirectTexture,I),Bt.setOptional(G,H,"batchingColorTexture"),H._colorsTexture!==null&&Bt.setValue(G,"batchingColorTexture",H._colorsTexture,I));let Ho=Y.morphAttributes;if((Ho.position!==void 0||Ho.normal!==void 0||Ho.color!==void 0)&&Xe.update(H,Y,di),(qn||Pe.receiveShadow!==H.receiveShadow)&&(Pe.receiveShadow=H.receiveShadow,Bt.setValue(G,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ii.envMap.value=Ae,Ii.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(Ii.envMapIntensity.value=V.environmentIntensity),qn&&(Bt.setValue(G,"toneMappingExposure",b.toneMappingExposure),Pe.needsLights&&Xg(Ii,Go),he&&j.fog===!0&&ge.refreshFogUniforms(Ii,he),ge.refreshMaterialUniforms(Ii,j,q,$,p.state.transmissionRenderTarget[E.id]),eo.upload(G,Gd(Pe),Ii,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(eo.upload(G,Gd(Pe),Ii,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Bt.setValue(G,"center",H.center),Bt.setValue(G,"modelViewMatrix",H.modelViewMatrix),Bt.setValue(G,"normalMatrix",H.normalMatrix),Bt.setValue(G,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ni=j.uniformsGroups;for(let Ms=0,bs=ni.length;Ms<bs;Ms++){let Wd=ni[Ms];z.update(Wd,di),z.bind(Wd,di)}}return di}function Xg(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function qg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(E,V,Y){Be.get(E.texture).__webglTexture=V,Be.get(E.depthTexture).__webglTexture=Y;let j=Be.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Y===void 0,j.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){let Y=Be.get(E);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,Y=0){S=E,C=V,v=Y;let j=!0,H=null,he=!1,_e=!1;if(E){let Ae=Be.get(E);if(Ae.__useDefaultFramebuffer!==void 0)ke.bindFramebuffer(G.FRAMEBUFFER,null),j=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Ae.__hasExternalTextures)I.rebindTextures(E,Be.get(E.texture).__webglTexture,Be.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ee=E.depthTexture;if(Ae.__boundDepthTexture!==Ee){if(Ee!==null&&Be.has(Ee)&&(E.width!==Ee.image.width||E.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(_e=!0);let $e=Be.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[V])?H=$e[V][Y]:H=$e[V],he=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?H=Be.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?H=$e[Y]:H=$e,R.copy(E.viewport),P.copy(E.scissor),F=E.scissorTest}else R.copy(me).multiplyScalar(q).floor(),P.copy(Oe).multiplyScalar(q).floor(),F=Ke;if(ke.bindFramebuffer(G.FRAMEBUFFER,H)&&j&&ke.drawBuffers(E,H),ke.viewport(R),ke.scissor(P),ke.setScissorTest(F),he){let Ae=Be.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ae.__webglTexture,Y)}else if(_e){let Ae=Be.get(E.texture),qe=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.__webglTexture,Y||0,qe)}x=-1},this.readRenderTargetPixels=function(E,V,Y,j,H,he,_e){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){ke.bindFramebuffer(G.FRAMEBUFFER,we);try{let Ae=E.texture,qe=Ae.format,$e=Ae.type;if(!st.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-j&&Y>=0&&Y<=E.height-H&&G.readPixels(V,Y,j,H,tt.convert(qe),tt.convert($e),he)}finally{let Ae=S!==null?Be.get(S).__webglFramebuffer:null;ke.bindFramebuffer(G.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(E,V,Y,j,H,he,_e){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Be.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_e!==void 0&&(we=we[_e]),we){let Ae=E.texture,qe=Ae.format,$e=Ae.type;if(!st.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-j&&Y>=0&&Y<=E.height-H){ke.bindFramebuffer(G.FRAMEBUFFER,we);let Ee=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ee),G.bufferData(G.PIXEL_PACK_BUFFER,he.byteLength,G.STREAM_READ),G.readPixels(V,Y,j,H,tt.convert(qe),tt.convert($e),0);let pt=S!==null?Be.get(S).__webglFramebuffer:null;ke.bindFramebuffer(G.FRAMEBUFFER,pt);let Dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Q0(G,Dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ee),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,he),G.deleteBuffer(Ee),G.deleteSync(Dt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,Y=0){E.isTexture!==!0&&(ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);let j=Math.pow(2,-Y),H=Math.floor(E.image.width*j),he=Math.floor(E.image.height*j),_e=V!==null?V.x:0,we=V!==null?V.y:0;I.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,_e,we,H,he),ke.unbindTexture()},this.copyTextureToTexture=function(E,V,Y=null,j=null,H=0){E.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],V=arguments[2],H=arguments[3]||0,Y=null);let he,_e,we,Ae,qe,$e,Ee,pt,Dt,Ft=E.isCompressedTexture?E.mipmaps[H]:E.image;Y!==null?(he=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,we=Y.isBox3?Y.max.z-Y.min.z:1,Ae=Y.min.x,qe=Y.min.y,$e=Y.isBox3?Y.min.z:0):(he=Ft.width,_e=Ft.height,we=Ft.depth||1,Ae=0,qe=0,$e=0),j!==null?(Ee=j.x,pt=j.y,Dt=j.z):(Ee=0,pt=0,Dt=0);let On=tt.convert(V.format),vt=tt.convert(V.type),Pe;V.isData3DTexture?(I.setTexture3D(V,0),Pe=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(I.setTexture2DArray(V,0),Pe=G.TEXTURE_2D_ARRAY):(I.setTexture2D(V,0),Pe=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Vi=G.getParameter(G.UNPACK_ROW_LENGTH),yt=G.getParameter(G.UNPACK_IMAGE_HEIGHT),di=G.getParameter(G.UNPACK_SKIP_PIXELS),Er=G.getParameter(G.UNPACK_SKIP_ROWS),qn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ft.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ft.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ae),G.pixelStorei(G.UNPACK_SKIP_ROWS,qe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$e);let Go=E.isDataArrayTexture||E.isData3DTexture,Bt=V.isDataArrayTexture||V.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Ii=Be.get(E),Ho=Be.get(V),ni=Be.get(Ii.__renderTarget),Ms=Be.get(Ho.__renderTarget);ke.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ms.__webglFramebuffer);for(let bs=0;bs<we;bs++)Go&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Be.get(E).__webglTexture,H,$e+bs),E.isDepthTexture?(Bt&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Be.get(V).__webglTexture,H,Dt+bs),G.blitFramebuffer(Ae,qe,he,_e,Ee,pt,he,_e,G.DEPTH_BUFFER_BIT,G.NEAREST)):Bt?G.copyTexSubImage3D(Pe,H,Ee,pt,Dt+bs,Ae,qe,he,_e):G.copyTexSubImage2D(Pe,H,Ee,pt,Dt+bs,Ae,qe,he,_e);ke.bindFramebuffer(G.READ_FRAMEBUFFER,null),ke.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Bt?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Pe,H,Ee,pt,Dt,he,_e,we,On,vt,Ft.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Pe,H,Ee,pt,Dt,he,_e,we,On,Ft.data):G.texSubImage3D(Pe,H,Ee,pt,Dt,he,_e,we,On,vt,Ft):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,H,Ee,pt,he,_e,On,vt,Ft.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,H,Ee,pt,Ft.width,Ft.height,On,Ft.data):G.texSubImage2D(G.TEXTURE_2D,H,Ee,pt,he,_e,On,vt,Ft);G.pixelStorei(G.UNPACK_ROW_LENGTH,Vi),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yt),G.pixelStorei(G.UNPACK_SKIP_PIXELS,di),G.pixelStorei(G.UNPACK_SKIP_ROWS,Er),G.pixelStorei(G.UNPACK_SKIP_IMAGES,qn),H===0&&V.generateMipmaps&&G.generateMipmap(Pe),ke.unbindTexture()},this.copyTextureToTexture3D=function(E,V,Y=null,j=null,H=0){return E.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,j=arguments[1]||null,E=arguments[2],V=arguments[3],H=arguments[4]||0),ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,Y,j,H)},this.initRenderTarget=function(E){Be.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),ke.unbindTexture()},this.resetState=function(){C=0,v=0,S=null,ke.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Yc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jc=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hu,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Cn=new D,fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),s=Tt(s,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mo=class extends Pn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gr,jo=new D,Hr=new D,Wr=new D,Xr=new Le,Zo=new Le,Im=new De,Mc=new D,Ko=new D,bc=new D,Gp=new Le,bh=new Le,Hp=new Le,da=class extends Vt{constructor(e=new mo){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new po(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new fr(n,3,0,!1)),Gr.setAttribute("uv",new fr(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new Le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),Im.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Sc(Mc.set(-.5,-.5,0),Wr,o,Hr,s,r),Sc(Ko.set(.5,-.5,0),Wr,o,Hr,s,r),Sc(bc.set(.5,.5,0),Wr,o,Hr,s,r),Gp.set(0,0),bh.set(1,0),Hp.set(1,1);let a=e.ray.intersectTriangle(Mc,Ko,bc,!1,jo);if(a===null&&(Sc(Ko.set(-.5,.5,0),Wr,o,Hr,s,r),bh.set(0,1),a=e.ray.intersectTriangle(Mc,bc,Ko,!1,jo),a===null))return;let c=e.ray.origin.distanceTo(jo);c<e.near||c>e.far||t.push({distance:c,point:jo.clone(),uv:Is.getInterpolation(jo,Mc,Ko,bc,Gp,bh,Hp,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Sc(i,e,t,n,s,r){Xr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zo.x=r*Xr.x-s*Xr.y,Zo.y=s*Xr.x+r*Xr.y):Zo.copy(Xr),i.copy(e),i.x+=Zo.x,i.y+=Zo.y,i.applyMatrix4(Im)}var Wp=new D,Xp=new gt,qp=new gt,Z1=new D,Yp=new De,Tc=new D,Sh=new Zn,jp=new De,Th=new ho,Zc=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jd,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sh.copy(this.boundingSphere),Sh.applyMatrix4(s),e.ray.intersectsSphere(Sh)!==!1&&(jp.copy(s).invert(),Th.copy(e.ray).applyMatrix4(jp),!(this.boundingBox!==null&&Th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===jd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===b0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Xp.fromBufferAttribute(s.attributes.skinIndex,e),qp.fromBufferAttribute(s.attributes.skinWeight,e),Wp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=qp.getComponent(r);if(o!==0){let a=Xp.getComponent(r);Yp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z1.copy(Wp).applyMatrix4(Yp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},pa=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kc=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Tn,u=Tn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zp=new De,K1=new De,Jc=class i{constructor(e=[],t=[]){this.uuid=vi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:K1;Zp.multiplyMatrices(a,t[r]),Zp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Kc(t,e,e,si,_i);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new pa),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Kn=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new De,Kp=new De,wc=[],Jp=new Bn,J1=new De,Jo=new Re,$o=new Zn,Di=class extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Jp.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),$o.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union($o)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jo.geometry=this.geometry,Jo.material=this.material,Jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$o.copy(this.boundingSphere),$o.applyMatrix4(n),e.ray.intersectsSphere($o)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Kp.multiplyMatrices(n,qr),Jo.matrixWorld=Kp,Jo.raycast(e,wc);for(let o=0,a=wc.length;o<a;o++){let c=wc[o];c.instanceId=r,c.object=this,t.push(c)}wc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kc(new Float32Array(s*this.count),s,this.count,ju,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ma=class extends Pn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new D,Qc=new D,$p=new De,Qo=new ho,Ac=new Zn,wh=new D,Qp=new D,go=class extends Vt{constructor(e=new It,t=new ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$c.fromBufferAttribute(t,s-1),Qc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$c.distanceTo(Qc);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ac.copy(n.boundingSphere),Ac.applyMatrix4(s),Ac.radius+=r,e.ray.intersectsSphere(Ac)===!1)return;$p.copy(s).invert(),Qo.copy(e.ray).applyMatrix4($p);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=l){let p=u.getX(y),M=u.getX(y+1),w=Ec(this,e,Qo,c,p,M);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(d),p=Ec(this,e,Qo,c,y,m);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,m=g-1;y<m;y+=l){let p=Ec(this,e,Qo,c,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=Ec(this,e,Qo,c,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ec(i,e,t,n,s,r){let o=i.geometry.attributes.position;if($c.fromBufferAttribute(o,s),Qc.fromBufferAttribute(o,r),t.distanceSqToSegment($c,Qc,wh,Qp)>n)return;wh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wh);if(!(c<e.near||c>e.far))return{distance:c,point:Qp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var em=new D,tm=new D,el=class extends go{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)em.fromBufferAttribute(t,s),tm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+em.distanceTo(tm);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},tl=class extends go{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ga=class extends Pn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nm=new De,Eu=new ho,Rc=new Zn,Cc=new D,Ns=class extends Vt{constructor(e=new It,t=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;nm.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(nm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=l.getX(g);Cc.fromBufferAttribute(h,m),im(Cc,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,y=d;g<y;g++)Cc.fromBufferAttribute(h,g),im(Cc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function im(i,e,t,n,s,r,o){let a=Eu.distanceSqToPoint(i);if(a<t){let c=new D;Eu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var is=class extends mn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nl=class i extends It{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xn(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new D,f=new Le,d=new D,g=new D,y=new D,m=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:m=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let M=0;M<=t;M++){let w=n+M*u*s,b=Math.sin(w),L=Math.cos(w);for(let C=0;C<=e.length-1;C++){h.x=e[C].x*b,h.y=e[C].y,h.z=e[C].x*L,o.push(h.x,h.y,h.z),f.x=M/t,f.y=C/(e.length-1),a.push(f.x,f.y);let v=c[3*C+0]*b,S=c[3*C+1],x=c[3*C+0]*L;l.push(v,S,x)}}for(let M=0;M<t;M++)for(let w=0;w<e.length-1;w++){let b=w+M*e.length,L=b,C=b+e.length,v=b+e.length+1,S=b+1;r.push(L,C,S),r.push(v,S,C)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var il=class i extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,u=new Le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class i extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,y=[],m=n/2,p=0;M(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(d,2));function M(){let b=new D,L=new D,C=0,v=(t-e)/n;for(let S=0;S<=r;S++){let x=[],_=S/r,R=_*(t-e)+e;for(let P=0;P<=s;P++){let F=P/s,N=F*c+a,U=Math.sin(N),B=Math.cos(N);L.x=R*U,L.y=-_*n+m,L.z=R*B,h.push(L.x,L.y,L.z),b.set(U,v,B).normalize(),f.push(b.x,b.y,b.z),d.push(F,1-_),x.push(g++)}y.push(x)}for(let S=0;S<s;S++)for(let x=0;x<r;x++){let _=y[x][S],R=y[x+1][S],P=y[x+1][S+1],F=y[x][S+1];(e>0||x!==0)&&(u.push(_,R,F),C+=3),(t>0||x!==r-1)&&(u.push(R,P,F),C+=3)}l.addGroup(p,C,0),p+=C}function w(b){let L=g,C=new Le,v=new D,S=0,x=b===!0?e:t,_=b===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let R=g;for(let P=0;P<=s;P++){let N=P/s*c+a,U=Math.cos(N),B=Math.sin(N);v.x=x*B,v.y=m*_,v.z=x*U,h.push(v.x,v.y,v.z),f.push(0,_,0),C.x=U*.5+.5,C.y=B*.5*_+.5,d.push(C.x,C.y),g++}for(let P=0;P<s;P++){let F=L+P,N=R+P;b===!0?u.push(N,N+1,F):u.push(N+1,N,F),S+=3}l.addGroup(p,S,b===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mt=class i extends Nt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sl=class i extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let w=new D,b=new D,L=new D;for(let C=0;C<t.length;C+=3)d(t[C+0],w),d(t[C+1],b),d(t[C+2],L),c(w,b,L,M)}function c(M,w,b,L){let C=L+1,v=[];for(let S=0;S<=C;S++){v[S]=[];let x=M.clone().lerp(b,S/C),_=w.clone().lerp(b,S/C),R=C-S;for(let P=0;P<=R;P++)P===0&&S===C?v[S][P]=x:v[S][P]=x.clone().lerp(_,P/R)}for(let S=0;S<C;S++)for(let x=0;x<2*(C-S)-1;x++){let _=Math.floor(x/2);x%2===0?(f(v[S][_+1]),f(v[S+1][_]),f(v[S][_])):(f(v[S][_+1]),f(v[S+1][_+1]),f(v[S+1][_]))}}function l(M){let w=new D;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(M),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function u(){let M=new D;for(let w=0;w<r.length;w+=3){M.x=r[w+0],M.y=r[w+1],M.z=r[w+2];let b=m(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;o.push(b,1-L)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let w=o[M+0],b=o[M+2],L=o[M+4],C=Math.max(w,b,L),v=Math.min(w,b,L);C>.9&&v<.1&&(w<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),L<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,w){let b=M*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function g(){let M=new D,w=new D,b=new D,L=new D,C=new Le,v=new Le,S=new Le;for(let x=0,_=0;x<r.length;x+=9,_+=6){M.set(r[x+0],r[x+1],r[x+2]),w.set(r[x+3],r[x+4],r[x+5]),b.set(r[x+6],r[x+7],r[x+8]),C.set(o[_+0],o[_+1]),v.set(o[_+2],o[_+3]),S.set(o[_+4],o[_+5]),L.copy(M).add(w).add(b).divideScalar(3);let R=m(L);y(C,_+0,M,R),y(v,_+2,w,R),y(S,_+4,b,R)}}function y(M,w,b,L){L<0&&M.x===1&&(o[w]=M.x-1),b.x===0&&b.z===0&&(o[w]=L/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ln=class i extends sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yi=class i extends sl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var We=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,f=new D,d=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],w=p/n,b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){let C=L/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),m.push(C+b,1-w),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let w=u[p][M+1],b=u[p][M],L=u[p+1][M],C=u[p+1][M+1];(p!==0||o>0)&&d.push(w,b,C),(p!==n-1||c<Math.PI)&&d.push(b,L,C)}this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pt=class i extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xo=class extends Pn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jn=class extends xo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sn=class extends Pn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ic(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Q1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function sm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Pm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ru=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jr,endingEnd:jr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zr:r=e,a=2*t-n;break;case Oc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zr:o=e,c=2*n-t;break;case Oc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,M=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*y+.5*g,b=d*m-d*y;for(let L=0;L!==a;++L)r[L]=p*o[u+L]+M*o[l+L]+w*o[c+L]+b*o[h+L];return r}},rl=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Cu=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ic(t,this.TimeBufferType),this.values=Ic(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ic(e.times,Array),values:Ic(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ru(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&$1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=ao;var Os=class extends oi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=oo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends oi{};ol.prototype.ValueTypeName="color";var ss=class extends oi{};ss.prototype.ValueTypeName="number";var Iu=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},rs=class extends oi{InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends oi{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=oo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends oi{};os.prototype.ValueTypeName="vector";var _o=class{constructor(e="",t=-1,n=[],s=$u){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=vi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(tM(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Q1(c);c=sm(c,1,u),l=sm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ss(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,y){if(d.length!==0){let m=[],p=[];Pm(d,m,p,g),m.length!==0&&y.push(new h(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let y=0;y<f[g].morphTargets.length;y++)d[f[g].morphTargets[y]]=-1;for(let y in d){let m=[],p=[];for(let M=0;M!==f[g].morphTargets.length;++M){let w=f[g];m.push(w.time),p.push(w.morphTarget===y?1:0)}s.push(new ss(".morphTargetInfluence["+y+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(os,d+".position",f,"pos",s),n(rs,d+".quaternion",f,"rot",s),n(os,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function eM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return ol;case"quaternion":return rs;case"bool":case"boolean":return Os;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function tM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=eM(i.type);if(i.times===void 0){let t=[],n=[];Pm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ps={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Pu=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},nM=new Pu,as=class{constructor(e){this.manager=e!==void 0?e:nM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi={},Lu=class extends Error{constructor(e,t){super(e),this.response=t}},xa=class extends as{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ps.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Yi[e]!==void 0){Yi[e].push({onLoad:t,onProgress:n,onError:s});return}Yi[e]=[],Yi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Yi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,y=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:w,value:b})=>{if(w)p.close();else{y+=b.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:d});for(let C=0,v=u.length;C<v;C++){let S=u[C];S.onProgress&&S.onProgress(L)}p.enqueue(b),M()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Lu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ps.add(e,l);let u=Yi[e];delete Yi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Yi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Yi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Du=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ps.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ua("img");function c(){u(),Ps.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var al=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new mn,o=new Du(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},vo=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cl=class extends vo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ah=new De,rm=new D,om=new D,_a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fa,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),om.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(om),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nu=class extends _a{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=co*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ll=class extends vo{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},am=new De,ea=new D,Eh=new D,Uu=class extends _a{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ea.setFromMatrixPosition(e.matrixWorld),n.position.copy(ea),Eh.copy(n.position),Eh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Eh),n.updateMatrixWorld(),s.makeTranslation(-ea.x,-ea.y,-ea.z),am.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(am)}},hl=class extends vo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ou=class extends _a{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends vo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Ou}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Mo=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ul=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ps.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ps.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ps.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ps.add(e,c),r.manager.itemStart(e)}};var Fu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){nn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;nn.multiplyQuaternionsFlat(e,o,e,t,e,n),nn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},nf="\\[\\]\\.:\\/",iM=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",sM="[^"+nf.replace("\\.","")+"]",rM=/((?:WC+[\/:])*)/.source.replace("WC",sf),oM=/(WCOD+)?/.source.replace("WCOD",sM),aM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),cM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),lM=new RegExp("^"+rM+oM+aM+cM+"$"),hM=["material","materials","bones","map"],Bu=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(iM,"")}static parseTrackName(e){let t=lM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Bu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:jr,endingEnd:jr};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=S0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case w0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case $u:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===T0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===pr){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Zr,s.endingEnd=Zr):(e?s.endingStart=this.zeroSlopeAtStart?Zr:jr:s.endingStart=Oc,t?s.endingEnd=this.zeroSlopeAtEnd?Zr:jr:s.endingEnd=Oc)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},uM=new Float32Array(1),dr=class extends ts{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let y=t&&t._propertyBindings[h].binding.parsedPath;g=new Fu(Ct.create(n,d,y),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rl(new Float32Array(2),new Float32Array(2),1,uM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?_o.findByName(s,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=$u),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new zu(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?_o.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function rf(i,e){if(e===vm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ya||e===dl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ya)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gl=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new Af(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Bs.extractUrlBase(e);o=Bs.resolveURL(l,this.path)}else o=Bs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Om){try{o[rt.KHR_BINARY_GLTF]=new Ef(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Nf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new hf;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Rf(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Cf;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new If;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},lf=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],wn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yo(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new hl(u),l.distance=h;break;case"spot":l=new ll(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,cs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},hf=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pn))}return Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ff=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(r)}},df=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},mf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],wn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},gf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],wn),Promise.all(r)}},_f=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],wn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pn)),Promise.all(r)}},yf=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Mf=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Jn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},bf=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Sf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Tf=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},wf=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Af=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ai.TRIANGLES&&l.mode!==ai.TRIANGLE_STRIP&&l.mode!==ai.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let g of h){let y=new De,m=new D,p=new nn,M=new D(1,1,1),w=new Di(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,b),c.SCALE&&M.fromBufferAttribute(c.SCALE,b),w.setMatrixAt(b,y.compose(m,p,M));for(let b in c)if(b==="_COLOR_0"){let L=c[b];w.instanceColor=new Kn(L.array,L.itemSize,L.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);Vt.prototype.copy.call(w,g),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Om="glTF",Ma=12,Lm={JSON:1313821514,BIN:5130562},Ef=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ma,r=new DataView(e,Ma),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Lm.JSON){let l=new Uint8Array(e,Ma+o,a);this.content=n.decode(l)}else if(c===Lm.BIN){let l=Ma+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Lf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Lf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=To[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let y=d.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}h(d)},a,l,wn,f)})})}},Cf=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},If=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},xl=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*l,y=g-l,m=-2*d+3*f,p=d-f,M=1-m,w=p-f+h;for(let b=0;b!==a;b++){let L=o[y+b+a],C=o[y+b+c]*u,v=o[g+b+a],S=o[g+b]*u;r[b]=M*L+w*C+m*v+p*S}return r}},dM=new nn,Pf=class extends xl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dM.fromArray(r).normalize().toArray(r),r}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},To={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dm={9728:Tn,9729:Fn,9984:Wu,9985:ia,9986:Yr,9987:Li},Nm={33071:Ki,33648:la,10497:Qi},of={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pM={CUBICSPLINE:void 0,LINEAR:ao,STEP:oo},af={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function mM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ri})),i.DefaultMaterial}function mr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function xM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _M(i){let e,t=i.extensions&&i.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cf(t.attributes):e=i.indices+":"+cf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cf(i.targets[n]);return e}function cf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Df(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yM=new De,Nf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new al(this.options.manager):this.textureLoader=new ul(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return mr(r,a,s),cs(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=of[s.type],a=To[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new kt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=of[s.type],l=To[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(d&&d!==h){let p=Math.floor(f/d),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,w=t.cache.get(M);w||(y=new l(a,p*d,s.count*d/u),w=new po(y,d/u),t.cache.add(M,w)),m=new fr(w,c,f%d/u,g)}else a===null?y=new l(s.count*c):y=new l(a,f,s.count*c),m=new kt(y,c,g);if(s.sparse!==void 0){let p=of.SCALAR,M=To[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,L=new M(o[1],w,s.sparse.count*p),C=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,S=L.length;v<S;v++){let x=L[v];if(m.setX(x,C[v*c]),c>=2&&m.setY(x,C[v*c+1]),c>=3&&m.setZ(x,C[v*c+2]),c>=4&&m.setW(x,C[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Dm[f.magFilter]||Fn,u.minFilter=Dm[f.minFilter]||Li,u.wrapS=Nm[f.wrapS]||Qi,u.wrapT=Nm[f.wrapT]||Qi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Tn&&u.minFilter!==Fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(y){let m=new mn(y);m.needsUpdate=!0,f(m)}),t.load(Bs.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),cs(h,o),h.userData.mimeType=o.mimeType||vM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ga,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ma,Pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xo}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],wn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,pn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let u=r.alphaMode||af.OPAQUE;if(u===af.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===af.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gt){let h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],wn)}return r.emissiveTexture!==void 0&&o!==Gt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pn)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),cs(h,r),t.associations.set(h,{materials:e}),r.extensions&&mr(s,h,r),h})}createUniqueName(e){let t=Ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Um(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=_M(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Um(new It,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?mM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let y=u[d],m=o[d],p,M=l[d];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Zc(y,M):new Re(y,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ai.TRIANGLE_STRIP?p.geometry=rf(p.geometry,dl):m.mode===ai.TRIANGLE_FAN&&(p.geometry=rf(p.geometry,ya));else if(m.mode===ai.LINES)p=new el(y,M);else if(m.mode===ai.LINE_STRIP)p=new go(y,M);else if(m.mode===ai.LINE_LOOP)p=new tl(y,M);else if(m.mode===ai.POINTS)p=new Ns(y,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&xM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),cs(p,r),m.extensions&&mr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&mr(s,h[0],r),h[0];let f=new Yt;r.extensions&&mr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(Mm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new fo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new De;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jc(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],y=d.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],y=h[3],m=h[4],p=[];for(let M=0,w=f.length;M<w;M++){let b=f[M],L=d[M],C=g[M],v=y[M],S=m[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let x=n._createAnimationTracks(b,L,C,v,S);if(x)for(let _=0;_<x.length;_++)p.push(x[_])}return new _o(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,yM)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new pa:l.length>1?u=new Yt:l.length===1?u=l[0]:u=new Vt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),cs(u,r),r.extensions&&mr(n,u,r),r.matrix!==void 0){let h=new De;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Yt;n.name&&(r.name=s.createUniqueName(n.name)),cs(r,n),n.extensions&&mr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Pn||f instanceof mn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];zs[r.path]===zs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(zs[r.path]){case zs.weights:l=ss;break;case zs.rotation:l=rs;break;case zs.position:case zs.scale:l=os;break;default:n.itemSize===1?l=ss:l=os;break}let u=s.interpolation!==void 0?pM[s.interpolation]:ao,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+zs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Df(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof rs?Pf:xl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MM(i,e,t){let n=e.attributes,s=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=Df(To[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let y=Df(To[f.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Zn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Um(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Lf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ot.workingColorSpace!==wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),cs(i,e),MM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gM(i,e.targets,t):i})}function _l(i){let e=new Map,t=new Map,n=i.clone();return Fm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Fm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Fm(i.children[n],e.children[n],t)}var ft=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),at=(i,e,t)=>i+(e-i)*t,wo=i=>i*i*(3-2*i),ce=(i,e=0,t=0)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},k=i=>new Ce(i),wt={rim:{value:k("#bfe9ff")},rk:{value:.5},t:{value:0},glow:{value:.2}};function gn(i,e=1){return i.onBeforeCompile=t=>{t.uniforms.uRim=wt.rim,t.uniforms.uRk=wt.rk,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRim;uniform float uRk;`).replace("#include <opaque_fragment>",`{float r=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=uRim*r*uRk*${e.toFixed(2)}*(.35+.65*diffuseColor.rgb);}
#include <opaque_fragment>`)},i}var vl=()=>gn(new sn({vertexColors:!0,flatShading:!0})),Ao=()=>gn(new sn({vertexColors:!0})),ct=class{constructor(){this.p=[],this.c=[]}tri(e,t,n,s,r,o){this.p.push(...e,...t,...n),r=r||s,o=o||s,this.c.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b)}quad(e,t,n,s,r,o){this.tri(e,t,n,r,r,o||r),this.tri(e,n,s,r,o||r,o||r)}add(e,t,n){e=e.index?e.toNonIndexed():e;let s=e.attributes.position,r=new D;for(let o=0;o<s.count;o++){r.fromBufferAttribute(s,o);let a=typeof n=="function"?n(r.x,r.y,r.z,o):n;r.applyMatrix4(t),this.p.push(r.x,r.y,r.z),this.c.push(a.r,a.g,a.b)}return this}geo(){let e=new It;return e.setAttribute("position",new et(this.p,3)),e.setAttribute("color",new et(this.c,3)),e.computeVertexNormals(),e}mesh(e,t=1,n=1){let s=new Re(this.geo(),e||vl());return s.castShadow=!!t,s.receiveShadow=!!n,s}},bM=new nn,SM=new _n,W=(i,e,t,n=1,s=n,r=n,o=0,a=0,c=0)=>new De().compose(new D(i,e,t),bM.setFromEuler(SM.set(o,a,c)).clone(),new D(n,s,r)),TM=k("#7fd957"),wM=k("#3fae5a"),AM=k("#b6ee6b"),EM=k("#2f8a55"),RM=k("#b79f8f"),CM=k("#7f6f86"),zm=k("#54506f");function Eo(i,e,t,n,s,r,o,a,c={}){let l=(e+t)/2,u=(n+s)/2,h=(t-e)/2,f=(s-n)/2,d=Math.max(26,Math.min(120,Math.round((h+f)*3.4))),g=c.h1||TM,y=c.h2||wM,m=c.h3||AM,p=[];for(let v=0;v<d;v++){let S=v/d*Math.PI*2,x=Math.cos(S),_=Math.sin(S),R=6,P=1/Math.pow(Math.pow(Math.abs(x),R)+Math.pow(Math.abs(_),R),1/R);p.push([x*P,_*P,ce(v,a),ce(v,a,3)])}let M=(v,S,x,_)=>{let R=p[(v+d)%d],P=(_||0)*(R[2]-.3);return[l+R[0]*(h*S+P),x,u+R[1]*(f*S+P)]},w=(v,S,x)=>v.clone().lerp(S,ft(x)),b=[0,.45,.8,1],L=(v,S)=>w(w(g,y,ce(v>>1,S,a)*.5),m,ce(v>>2,S,a+1)>.7?.4:.08);for(let v=0;v<d;v++){i.tri([l,r,u],M(v+1,.45,r),M(v,.45,r),L(v>>2,0));for(let S=1;S<3;S++)i.quad(M(v,b[S],r,S===3?.6:0),M(v+1,b[S],r),M(v+1,b[S+1],r,S===2?.55:0),M(v,b[S+1],r,S===2?.55:0),L(v,S),L(v+9,S))}for(let v=0;v<d;v++){let S=.3+Math.pow(ce(v,a,3),2)*1.1,x=.3+Math.pow(ce((v+1)%d,a,3),2)*1.1;i.quad(M(v,1,r,.55),M(v+1,1,r,.55),M(v+1,1,r-x,.7),M(v,1,r-S,.7),y,EM)}let C=[[.985,-.2],[.93,-.16],[.8,-.34],[.6,-.56],[.36,-.8],[.12,-1]];for(let v=0;v<C.length-1;v++)for(let S=0;S<d;S++){let x=(R,P)=>{let F=(R+d)%d,N=C[P][0]*(1+(P?(ce(F,P,a+5)-.5)*.3:0)),U=r+(P?C[P][1]*o*(1+(ce(F>>1,P,a)-.5)*.35):-.25);return M(F,N,U,P?.4:.2)},_=w(w(RM,CM,v/3),zm,(v-2)/3).multiplyScalar(.82+.36*ce(S,v,a+8));i.quad(x(S,v),x(S+1,v),x(S+1,v+1),x(S,v+1),_)}{let v=S=>{let x=(S+d)%d;return M(x,.12*(1+(ce(x,5,a+5)-.5)*.3),r-o*(1+(ce(x>>1,5,a)-.5)*.35),.4)};for(let S=0;S<d;S++)i.tri(v(S),v(S+1),[l,r-o*1.25,u],zm)}}function zn(i,e=.35){let t=i.attributes.position,n=i.attributes.normal,s={},r=[];for(let a=0;a<t.count;a++){let c=[t.getX(a),t.getY(a),t.getZ(a)].map(l=>Math.round(l*400)).join();r.push(c),(s[c]=s[c]||[]).push(a)}let o=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let c=[n.getX(a),n.getY(a),n.getZ(a)],l=0,u=0,h=0;for(let d of s[r[a]]){let g=[n.getX(d),n.getY(d),n.getZ(d)];c[0]*g[0]+c[1]*g[1]+c[2]*g[2]>e&&(l+=g[0],u+=g[1],h+=g[2])}let f=Math.hypot(l,u,h)||1;o.set([l/f,u/f,h/f],a*3)}return i.setAttribute("normal",new kt(o,3)),i}function km(i=256){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createImageData(i,i),s=(o,a,c,l)=>{let u=Math.floor(o),h=Math.floor(a),f=wo(o-u),d=wo(a-h),g=(y,m)=>ce((y+c)%c,(m+c)%c,l);return at(at(g(u,h),g(u+1,h),f),at(g(u,h+1),g(u+1,h+1),f),d)};for(let o=0;o<i;o++)for(let a=0;a<i;a++){let c=0,l=.5,u=4;for(let f=0;f<6;f++)c+=l*s(a/i*u,o/i*u,u,f+2),l*=.5,u*=2;let h=(o*i+a)*4;n.data[h]=n.data[h+1]=n.data[h+2]=c*255,n.data[h+3]=255}t.putImageData(n,0,0);let r=new is(e);return r.wrapS=r.wrapT=Qi,r}var Vm=[{h:"#1f6fd0",m:"#7cc8f2",b:"#ffe7bd",s:"#fff2cf",f:"#b9e0f2",l:2.7,sol:"#fff0d2",c1:"#d4ecff",c2:"#a9a48c",e:0,g:.12,d:[.35,.38,-1],n:"#ffffff",o:"#9dbfe6",rim:"#dff4ff"},{h:"#1a7fc9",m:"#74dbe6",b:"#fff0c8",s:"#fffbe0",f:"#b4ecee",l:2.6,sol:"#fff3d8",c1:"#cdf2ff",c2:"#a0a890",e:0,g:.2,d:[1,.34,-.16],n:"#ffffff",o:"#8fcbe0",rim:"#e2fbff"},{h:"#2a2470",m:"#a1569f",b:"#ffb27c",s:"#ffd9a0",f:"#8d5f9d",l:2.4,sol:"#ffd0a8",c1:"#c8b0ff",c2:"#8d76a8",e:.35,g:.75,d:[.9,.2,.5],n:"#ffc9b8",o:"#7a4f9c",rim:"#ffc0e6"},{h:"#120a38",m:"#4a2380",b:"#ff6a4d",s:"#ffb46a",f:"#4d2a72",l:2.3,sol:"#e6c8ff",c1:"#a99cff",c2:"#7a5aa8",e:1,g:1,d:[-1,.17,.1],n:"#c98fd0",o:"#36205f",rim:"#7fe8ff"},{h:"#2560b8",m:"#8fb9f5",b:"#ffd0a8",s:"#fff0c8",f:"#b9c4ee",l:2.4,sol:"#ffe6c4",c1:"#b9d2ff",c2:"#7d8fa0",e:.15,g:.6,d:[-1,.3,.3],n:"#fff0ec",o:"#9aa6dc",rim:"#fff0d8"}];function Gm(i){let e={h:{value:k(0)},m:{value:k(0)},b:{value:k(0)},s:{value:k(0)},d:{value:new D},e:{value:0},t:wt.t,f:{value:k(0)},n:{value:k(0)},o:{value:k(0)},x:{value:new D},nz:{value:km()}},t=new Re(new We(420,40,24),new jt({side:Sn,depthWrite:!1,fog:!1,uniforms:e,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 h,m,b,s,d;uniform float e,t;uniform sampler2D nz;
 float hs(vec3 p){return fract(sin(dot(p,vec3(12.99,78.2,37.7)))*43758.5);}
 void main(){vec3 r=normalize(v);float y=r.y;vec3 c=mix(b,m,smoothstep(-.02,.24,y));c=mix(c,h,smoothstep(.16,.75,y));
 float q=max(dot(r,normalize(d)),0.);c+=s*(pow(q,7.)*.24+pow(q,60.)*.4);c=mix(c,vec3(1.,.97,.88)*1.25,smoothstep(.9935,.9952,q));
 vec2 w=r.xz/(abs(y)+.25);float n=texture2D(nz,w*.16+t*.0012).r*texture2D(nz,w*.4-t*.001).r;c=mix(c,mix(s,vec3(1.),.4),smoothstep(.24,.42,n)*.38*smoothstep(.05,.3,y));
 vec3 g=floor(r*150.);float z=step(.9955,hs(g))*smoothstep(.12,.4,y)*e;vec3 cc=(g+.5)/150.;z*=smoothstep(.0048,.001,length(r-cc))*(.6+.4*sin(t*2.+hs(g+3.)*40.));c+=z*1.6;
 float a=sin(w.x*2.2+t*.12+texture2D(nz,w*.1).r*7.)*.5+.5;c+=vec3(.1,.9,.75)*pow(a,5.)*e*.24*smoothstep(.2,.5,y)*(1.-smoothstep(.6,.95,y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));t.renderOrder=-10,t.frustumCulled=!1,i.add(t);let n=new Re(new ur(900,900,1,1).rotateX(-Math.PI/2),new jt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;uniform vec3 f,n,o,b,m,x;uniform float t;uniform sampler2D nz;void main(){vec2 p=w.xz*.0085;float a=texture2D(nz,p+vec2(t*.0025,0.)).r,c=texture2D(nz,p*2.7-vec2(t*.004,t*.002)).r,a2=texture2D(nz,p+vec2(t*.0025+.018,.018)).r;float k=a*.72+c*.28;float li=clamp((a-a2)*7.+.5,0.,1.);
 vec3 q=mix(o,n,clamp(smoothstep(.34,.62,k)*.75+li*.4-.1,0.,1.));float d=length(w.xz-x.xz);q=mix(q,mix(b,m,.25),smoothstep(60.,330.,d));gl_FragColor=vec4(q,1.);
 #include <colorspace_fragment>
 }`}));n.position.y=-34,n.renderOrder=-9,n.frustumCulled=!1,i.add(n);let s=document.createElement("canvas");s.width=768,s.height=256;let r=s.getContext("2d");for(let m=0;m<3;m++){r.save(),r.beginPath(),r.rect(m*256,0,256,256),r.clip();let p=[];for(let M=0;M<26;M++){let w=ce(M,m)*2-1,b=(1-w*w*.75)*(24+ce(M,m,2)*30);p.push([m*256+128+w*78,158-ce(M,m,4)*66*(1-w*w),b*.86])}for(let M of[0,1])for(let[w,b,L]of p){let C=r.createRadialGradient(w-(M?L*.18:0),b-(M?L*.32:-8),0,w,b+(M?0:8),L);M?(C.addColorStop(0,"rgba(255,255,255,.95)"),C.addColorStop(.55,"rgba(255,255,255,.55)"),C.addColorStop(1,"rgba(255,255,255,0)")):(C.addColorStop(0,"rgba(120,120,120,.9)"),C.addColorStop(.6,"rgba(120,120,120,.55)"),C.addColorStop(1,"rgba(120,120,120,0)")),r.fillStyle=C,r.fillRect(w-L-9,b-L-9,L*2+18,L*2+18)}r.restore()}let o=new is(s),a=150,c=new Mo,l=new ur(1,1);c.index=l.index,c.setAttribute("position",l.attributes.position),c.setAttribute("uv",l.attributes.uv);let u=[],h=[];for(let m=0;m<a;m++){let p=-70+ce(m,1)*620,M,w,b=ce(m,2);p<112||b<.5?(M=-(22+ce(m,3)*110),p>112&&ce(m,9)>.5&&(M=-M)):M=(ce(m,3)>.5?1:-1)*(20+ce(m,4)*90),w=-26+ce(m,5)*(Math.abs(M)>50?66:26);let L=16+ce(m,6)*26+Math.abs(M)*.18;u.push(p,w,M),h.push(L,Math.floor(ce(m,7)*3),ce(m,8)>.5?1:-1,ce(m,10))}c.setAttribute("o",new Kn(new Float32Array(u),3)),c.setAttribute("k",new Kn(new Float32Array(h),4)),c.instanceCount=a;let f=new Re(c,new jt({transparent:!0,depthWrite:!1,uniforms:{...e,tx:{value:o}},vertexShader:"attribute vec3 o;attribute vec4 k;varying vec2 v;varying float d,a;uniform float t;void main(){vec3 p=o;p.x+=sin(t*.05+k.w*9.)*6.;vec4 q=viewMatrix*vec4(p,1.);d=-q.z;a=smoothstep(9.,26.,d);q.xy+=position.xy*vec2(k.x*k.z,k.x*.72);v=vec2((uv.x+k.y)/3.,uv.y);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec2 v;varying float d,a;uniform sampler2D tx;uniform vec3 n,o,f,b;void main(){vec4 q=texture2D(tx,v);float l=smoothstep(.45,1.,q.r);vec3 c=mix(o,n,l);c=mix(c,mix(f,b,.4),smoothstep(50.,190.,d)*.7);gl_FragColor=vec4(c,q.a*a*.92);
 #include <colorspace_fragment>
 }`}));f.frustumCulled=!1,f.renderOrder=1,i.add(f);let d={...g(Vm[0])};function g(m){let p={};for(let M in m)p[M]=typeof m[M]=="string"?k(m[M]):Array.isArray(m[M])?new D(...m[M]):m[M];return p}let y=Vm.map(g);return{u:e,A:d,va(m,p){let M=y[m];for(let w in M)M[w].isColor||M[w].isVector3?d[w].lerp(M[w],p):d[w]=at(d[w],M[w],p)},maj(m,p,M,w,b){for(let L of["h","m","b","s","f","n","o"])e[L].value.copy(d[L]);e.d.value.copy(d.d),e.e.value=d.e,e.x.value.copy(m.position),t.position.copy(m.position),n.position.x=m.position.x,n.position.z=m.position.z,p.fog.color.copy(d.f),M.color.copy(d.sol),M.intensity=d.l,w.color.copy(d.c1),w.groundColor.copy(d.c2),wt.rim.value.copy(d.rim),wt.glow.value=d.g}}}function Hm(i,e){let t=new It,n=[],s=[],r=[];e.forEach(([a,c,l,u,h,f],d)=>{let g=Math.cos(f||0)*u/2,y=Math.sin(f||0)*u/2,m=6;for(let p=0;p<m;p++){let M=p/m,w=(p+1)/m,b=v=>1+v*.5,L=v=>Math.sqrt(v)*1.2,C=(v,S)=>[a+v*g*b(S)-Math.sin(f||0)*L(S),c-h*S,l+v*y*b(S)+Math.cos(f||0)*L(S)];n.push(...C(-1,M),...C(-1,w),...C(1,w),...C(-1,M),...C(1,w),...C(1,M)),s.push(0,M*h,0,w*h,u,w*h,0,M*h,u,w*h,u,M*h);for(let v=0;v<6;v++)r.push([M,w,w,M,w,M][v],u,h)}}),t.setAttribute("position",new et(n,3)),t.setAttribute("uv",new et(s,2)),t.setAttribute("q",new et(r,3));let o=new Re(t,new jt({transparent:!0,depthWrite:!1,side:Wt,uniforms:{t:wt.t,nz:{value:i.userData.nz},g:wt.glow},vertexShader:"attribute vec3 q;varying vec2 v;varying vec3 k;void main(){v=uv;k=q;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;varying vec3 k;uniform float t,g;uniform sampler2D nz;void main(){float a=texture2D(nz,vec2(v.x*.16,v.y*.03-t*.42)).r,b=texture2D(nz,vec2(v.x*.4+.3,v.y*.06-t*.7)).r;float e=min(v.x,k.y-v.x)/k.y;float s=smoothstep(.36,.62,a*.6+b*.4);vec3 c=mix(vec3(.25,.68,.92),vec3(.96,1.,1.),s);c=mix(c,vec3(.25,1.,.95),g*.35);float al=(.55+.45*s)*smoothstep(0.,.14,e+a*.06)*(1.-smoothstep(.55,1.,k.x+a*.25-.1));gl_FragColor=vec4(c,al);
 #include <colorspace_fragment>
 }`}));o.renderOrder=2,o.frustumCulled=!1,i.add(o)}function Wm(i){let t=new It,n=new Float32Array(520*3),s=new Float32Array(520*4),r=[];for(let u=0;u<520;u++)r.push({l:0,v:[0,0,0]});t.setAttribute("position",new kt(n,3)),t.setAttribute("k",new kt(s,4));let o=new Ns(t,new jt({transparent:!0,depthWrite:!1,blending:Vu,blendSrc:Gu,blendDst:ca,premultipliedAlpha:!0,uniforms:{h:{value:800}},vertexShader:"attribute vec4 k;varying vec3 c;varying float o;uniform float h;void main(){c=k.rgb;o=step(0.,k.a);vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=abs(k.a)*h/-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.),b=smoothstep(1.,.45,d);gl_FragColor=o>.5?vec4(c*b+a*a*.3,b):vec4(c*a+a*a*a*.6,0.);
#include <colorspace_fragment>
}`}));o.frustumCulled=!1,o.renderOrder=5,i.add(o);let a=0,c=110,l=[];for(let u=0;u<c;u++)l.push([ce(u,1)*60-30,ce(u,2)*16-5,ce(u,3)*36-22,ce(u,4)*9]);return{mat:o.material,jet(u,h,f,d,g,y=5,m=.35,p=9,M=.7){let w=k(g);for(let b=0;b<d;b++){let L=c+a;a=(a+1)%(520-c);let C=r[L],v=Math.random()*6.28,S=Math.random()*2-1,x=y*(.4+Math.random()*.6);C.l=C.m=M*(.6+Math.random()*.6),C.g=p,C.s=m,C.v=[Math.cos(v)*x*Math.sqrt(1-S*S),S*x+y*.35,Math.sin(v)*x*Math.sqrt(1-S*S)],n.set([u,h,f],L*3),C.c=w}},maj(u,h,f){let d=wt.t.value;for(let g=0;g<c;g++){let y=l[g],m=60,p=h.x-30+((y[0]-h.x)%m+m)%m;n.set([p+Math.sin(d*.6+y[3])*1.2,h.y+y[1]+Math.sin(d*.8+y[3]*2)*1.1,y[2]+Math.cos(d*.5+y[3])*1.1],g*3);let M=(.3+.7*Math.pow(.5+.5*Math.sin(d*2.2+y[3]*5),2))*(.25+f*.75);s.set(g%3?[.25*M,.95*M,.8*M,-.42]:[1*M,.75*M,.35*M,-.36],g*4)}for(let g=c;g<520;g++){let y=r[g];if(y.l>0){y.l-=u,y.v[1]-=y.g*u,n[g*3]+=y.v[0]*u,n[g*3+1]+=y.v[1]*u,n[g*3+2]+=y.v[2]*u;let m=ft(y.l/y.m);s.set([y.c.r,y.c.g,y.c.b,y.s*.8*Math.min(1,m*1.6)],g*4)}else s[g*4+3]=0}t.attributes.position.needsUpdate=t.attributes.k.needsUpdate=!0}}}var Kt=2.5,Ln=2.2,ls=k("#e4d9c6"),Ni=k("#c3b5a8"),ba=k("#9a8c94"),gr=k("#6fbf6a"),Sa=k("#3f9a68"),_t=k("#4ff5e0"),zt=k("#ff7ad0"),Uf=k("#ffd257"),IM=[[-12,14,0,-5,3.2,9],[17.5,25,1.2,-4,3,6],[27.5,30.5,2.8,-2,2,4],[33,36,4.3,-2,2,4],[38.5,54,5,-9,3.2,9],[61,72,2,-4.6,3,7],[80,98,4,-5,5,9]],kn=i=>(i-6)*2,PM=["######I######","  #.......#S#","  #.##.####.#","  #.#...#o#.#","  #.#.#.#.#.#","  #o.....g#.#","  ###.#.###g#","  #g..#...#.#","  #.#.#.#.#.#","  #.#g.g#.F.#","  #.##.##.#.#","  #g.....o#g#","######E######"],qm=["=g= =g= ggg","g== g== =g=","==g ==g =g=","R== R=g ==g","==R g=R g==","=R= gR= g==","R=R =g= =g=","=.= =.= g=g",".== .=g .=g","==. g=. g=.","..= ..g ==g ===","=.. g.. g== ===","... ===","... ... === ggg","g=P ==P ===","P== P=g ===","=P= gPg gPg","P=P PgP PgP","=J= === g=g","J== =g= =g=","==J =g= =g=","J=J =g= ===","LLL === =g= =g=","LLL === === === LLL === ==="],LM=["ggg ccc ===","cJc === ===","=cc gcc g=. ==="],DM=new URLSearchParams(location.search).get("jour"),Of=new Date,Ea=DM||Of.getFullYear()+"-"+String(Of.getMonth()+1).padStart(2,"0")+"-"+String(Of.getDate()).padStart(2,"0"),Aa=0;for(let i of Ea)Aa=Aa*31+i.charCodeAt(0)>>>0;var Xm=()=>{Aa=Aa+1831565813>>>0;let i=Aa;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};function Ym(i,e){let t=["===","===","===","===","=g="],n=[];for(;t.length<i-7;){let s=Math.floor(Xm()*e.length);if(n.includes(s))continue;n=[...n,s].slice(-6);let r=e[s].split(" ");if(t.length+r.length>i-6)break;t.push(...r,"==="),Xm()<.45&&t.push("===")}for(;t.length<i;)t.push("===");return t.slice(0,i)}var Ta=Ym(68,[...qm,...LM]),wa=Ym(66,qm),hs=98,Ue=hs+Ta.length*Kt+6,$n=Ue+34,Zt=$n+wa.length*Kt+6;function jm(i,e){let t={sol:[],dal:[],obs:[],gem:[],mon:[],cri:[],hal:[],R2:Ta.length,R4:wa.length},n=(v,S,x,_,R,P,F)=>{let N={x0:v,x1:S,y0:x,y1:_,z0:R,z1:P,...F};return t.sol.push(N),N},s=new ct,r=new ct,o=new ct,a=[],c=[[],[],[],[],[],[],[],[],[]],l=[],u=(v,S,x,_,R,P)=>{let F=(S-v)*(_-x)*P;for(let N=0;N<F;N++){let U=Math.random();l.push(at(v,S,Math.random()),R,at(x,_,Math.random()),.5+Math.random()*.7,U)}},h=(v,S,x,_,R,P)=>c[v].push([S,x,_,R,P===void 0?ce(S,_)*6:P]),f=(v,S,x,_,R,P,F,N=0,U=0)=>r.add(new xt(1,1,1),W(v,S,x,_,R,P,0,N,U),(B,$,q)=>F.clone().multiplyScalar($>0?1.08:.82)),d=(v,S,x,_,R)=>{r.add(new Nt(.08,.13,.8,6),W(v,S+.4*_,x,_),ls),o.add(new We(.42,10,5,0,6.3,0,1.6),W(v,S+.72*_,x,_,_*.8,_),(P,F)=>R.clone().multiplyScalar(.45+F*1.6)),t.hal.push([v,S+.9*_,x,1.5*_,R])},g=(v,S,x,_,R)=>{for(let P=0;P<9;P++){let F=P*.75,N=.34*(1-P/10);o.add(new ln(.15*(1-P/13),0),W(v+Math.cos(F)*N*_,S+(.2+P*.2)*_,x+Math.sin(F)*N*_,_),R.clone().multiplyScalar(.45+P*.08))}s.add(new Nt(.04,.09,1.9,5),W(v,S+.95*_,x,_),Sa),t.hal.push([v,S+1.4*_,x,1.7*_,R])},y=(v,S,x,_,R)=>{for(let P=0;P<R;P++){let F=at(v,S,ce(P,v)),N=1+ce(P,v,2)*3.2;s.add(new Nt(.03,.02,N,4),W(F,_-.5-N/2,x+.35),m),o.add(new ln(.11,0),W(F,_-.5-N,x+.35),P%3?_t:zt),P%2===0&&t.hal.push([F,_-.5-N,x+.35,.7,P%3?_t:zt])}},m=k("#2f7f55");IM.forEach(([v,S,x,_,R,P],F)=>{Eo(s,v,S,_,R,x,P,F+1),n(v,S,x-P*.45,x,_,R),u(v+.3,S-.3,_+.4,R-.3,x,F===4?6:9),y(v+.6,S-.6,R,x,Math.round((S-v)/1.7))}),[[1,-9.5,0,-3.6,1.5],[0,-4,0,-3.9,1.25],[3,4.2,0,-4,1.3],[2,12.6,0,-3.4,1.3],[4,1,0,-4.3,1.1],[0,19,1.2,-3.1,1.2],[3,24,1.2,-3,1],[2,40,5,-4.5,1.3],[1,53,5,-6.4,1.05],[0,39.6,5,-7.6,1.2],[1,62.4,2,-3.6,1.3],[3,70.6,2,-3.5,1.2],[2,66,2,-4,1],[0,81.6,4,-4,1.3],[1,86,4,-4.4,1.35],[3,95.6,4,-4,1.2]].forEach(v=>h(...v)),[[5,-6.4,0,-2.6,1.3],[6,7,0,-3,1.2],[5,22,1.2,-2.7,1],[6,54,5,-3,1],[5,64.6,2,-3,1.1],[6,84,4,-3.2,1.2],[7,10,0,-3.6,1],[8,69,2,-3.4,1],[7,90,4,-3.7,1.2],[5,-7.6,0,2.2,.9],[6,-10.6,0,1.9,.8]].forEach(v=>h(...v)),[[-2,0,-2,.9,_t],[6,0,2.3,.55,zt],[13,0,2,.6,_t],[21,1.2,-2.4,.8,zt],[34.8,4.3,-1.2,.7,_t],[42,5,2.3,.6,zt],[53,5,1.9,.7,_t],[63.6,2,2.1,.55,_t],[71,2,-2.4,.9,zt],[88,4,2.9,.7,_t],[96,4,3,.8,zt],[-11,0,.5,1,zt]].forEach(v=>d(...v)),[[2.4,0,-3,1.2,zt],[23.4,1.2,-2.6,1.1,_t],[29.8,2.8,-1.3,.8,zt],[52,5,-4,1.4,_t],[65.4,2,-3.2,1.1,zt],[82.8,4,3.4,1,_t],[93,4,-3.6,1.4,zt]].forEach(v=>g(...v)),a.push([10.8,-.15,3.75,2.2,17,0],[43,4.85,3.75,2.4,19,0],[63,1.85,3.55,1.7,15,0],[84,3.85,5.5,2.4,17,0]);for(let v=0;v<8;v++)for(let S=0;S<5;S++){if(S>=[4,5,5,4,5,5,4,3][v])continue;let x=S%2*.45;f(42.6+v*1.02+x,5.45+S*.92,-3.1+ce(v,S)*.12,1,.9,.95,[ls,Ni,ba][Math.floor(ce(v,S,3)*2.6)])}for(let v=0;v<9;v++)s.add(new xt(1,1,1),W(42.8+v*.95,5+[4,4.5,4.9,4.8,4.1,4.9,4.9,4,3.1][v]*.92,-3.1,1.05,.22,1.1),gr);for(let[v,S]of[[41.4,3.4],[51,5.4]]){for(let x=0;x<S;x++)r.add(new Nt(.55,.6,.95,9),W(v,5.45+x*.95,-3.1,1,1,1,0,x*.4),x%2?ls:Ni);f(v,5+Math.ceil(S)*.95+.2,-3.1,1.5,.4,1.5,ls)}for(let v=0;v<5;v++)o.add(new Pt(.2,.045,4,10,4.6),W(44+v*1.6,7.2+ce(v)*.8,-2.55),_t);t.cri.push({x:46.5,y:6.1,z:-6.3,n:0,vu:1});for(let v=0;v<6;v++)t.gem.push([42.8+v*1.5,5.9,-5+v%2*-2.4]);h(8,49.5,5,-7.6,1.2),t.bou={x:-9.2,y:0,z:0,on:0},t.mar=[[17.6,3.3],[21,5.3],[24.4,7.3],[28,9.1]].map(([v,S])=>n(v-1.1,v+1.1,S-.3,S,-1.2,1.2,{off:1})),t.cri.push({x:28,y:10.2,z:0,n:1,off:1}),t.mv=n(74.2,77.6,2,3,-1.7,1.7),[[4,1.1],[5.4,1.1],[6.8,1.1],[14.6,2.6],[15.8,3.3],[17,3.2],[29,4],[34.5,5.5],[31.8,6],[40.6,6.1],[55.3,7.6],[57,7.2],[58.7,6.4],[60.2,5.2],[62.6,3.1],[68,3.1],[69.4,3.1],[75.9,7.4],[75.9,8.6],[81.6,5.1],[83,5.1]].forEach(([v,S])=>t.gem.push([v,S,0])),t.oeil={x:39.8,y:6.2,z:0,on:0};let p=(v,S,x,_)=>t.mon.push({x:v,y:S,z:x,x0:v,y0:S,z0:x,t:ce(v,x)*9,vie:1,..._});p(9,0,0,{a:7.6,b:12.6,v:1.8,s:1}),p(21,1.2,0,{a:19,b:24,v:1.6,s:1}),p(48,5,0,{a:44.6,b:52,v:2.2,s:1}),p(65,2,0,{a:63,b:66.4,v:1.7,s:1}),p(69,2,0,{a:67.4,b:71.2,v:-1.9,s:1});let M=(v,S,x)=>v.forEach((_,R)=>{for(let P=0;P<3;P++){let F=_[P],N=S+(R+.5)*Kt,U=(P-1)*Ln,B=4;F!=="."&&(t.dal.push({x:N,y:B,z:U,s:x,i:R,j:P,c:F==="c"?1:0,e:0,t:0,d:0}),F==="g"&&t.gem.push([N,5.1,U]),F==="R"&&t.obs.push({x:N,y:B,z:U,s:x,k:"R",h:1.05,w:1.1}),F==="P"&&t.obs.push({x:N,y:B,z:U,s:x,k:"P",h:3.4,w:1.1}),F==="J"&&p(N,4.7,U,{j:1,s:x}),F==="L"&&P===1&&t.obs.push({x:N,y:B,z:U,s:x,k:"L",h:.95,w:3.6}))}});M(Ta,hs,2),M(wa,$n,4),t.fin2=hs+Ta.length*Kt,t.fin4=$n+wa.length*Kt;let w=t.fin2-.4,b=$n+.2;Eo(s,w,b,-13.5,13.5,4,13,33,{h1:k("#58c98a"),h2:k("#2f9a86"),h3:k("#9fe07a")}),n(w,b,2.6,4,-13.5,13.5),u(w+.4,Ue-1.4,-12.5,12.5,4,3.2),u(Ue+25.6,b-.6,-12.5,12.5,4,3.2),u(Ue,Ue+24,-13,-10.4,4,3),t.pla=[],PM.forEach((v,S)=>{for(let x=0;x<13;x++){let _=v[x],R=Ue+S*2,P=kn(x);if(_!==" "){if(_==="#"||_==="F"){let F=_==="F",N=2.5+(ce(S,x)>.82?.35:0);F||n(R-1,R+1,4,6.6,P-1,P+1);let U=F?k("#8fb0a8"):[ls,Ni][Math.floor(ce(S,x,2)*2)];f(R,4+N*.25,P,1.98,N*.5,1.98,U.clone().multiplyScalar(.86)),f(R,4+N*.74,P,1.9,N*.48,1.9,U),F?(o.add(new Pt(.42,.07,4,14,4.9),W(R,4+N+.06,P,1,1,1,-1.57),_t),t.hal.push([R,6.9,P,1.4,_t])):s.add(new xt(1,1,1),W(R,4+N+.05,P,1.86,.16,1.86),(B,$,q)=>ce(S,x,7)>.45?gr:Sa)}else{let F=(S+x&1?k("#c9bcc4"):k("#b3a3b6")).multiplyScalar(.92+ce(S,x)*.14);r.add(new xt(1,1,1),W(R,4.02,P,1.9,.1,1.9),F)}_==="o"&&t.pla.push({x:R,y:4,z:P,on:0}),_==="g"&&t.gem.push([R,5,P]),_==="S"&&t.cri.push({x:R,y:5,z:P,n:2}),_==="E"&&(t.por=n(R-.7,R+.7,4,7,P-1,P+1))}}}),t.gem.push([Ue+6,5,kn(11)],[Ue+10,5,kn(11)],[Ue+16,5,kn(11)]),p(Ue+10,4,0,{az:kn(4),bz:kn(8),v:2.6,s:3}),p(Ue+14,4,kn(8),{az:kn(7),bz:kn(9),v:2,s:3}),p(Ue+22,4,0,{az:kn(4),bz:kn(8),v:-2.4,s:3}),p(Ue+2,4,kn(4),{az:kn(3),bz:kn(5),v:1.8,s:3});for(let[v,S]of[[Ue,-13],[Ue,13],[Ue+24,-13],[Ue+24,13]]){for(let x=0;x<4;x++)f(v,4.6+x*1.15,S,1.7-x*.12,1.12,1.7-x*.12,x%2?ls:Ni,x*.12);o.add(new yi(.6),W(v,9.5,S),_t),t.hal.push([v,9.5,S,3,_t])}[[0,Ue-4,4,-10.6,1.4],[1,Ue-3,4,11,1.3],[3,Ue+31.4,4,-10.4,1.3],[2,Ue+31,4,10.6,1.4],[1,Ue+14,4,-12.2,1.2],[4,Ue+21,4,-12.2,1.1],[0,Ue+5,4,-12.3,1.1]].forEach(v=>h(...v)),[[Ue-2.6,4,-6,1.1,zt],[Ue-3.4,4,6.4,1,_t],[Ue+30.4,4,-6,1,_t],[Ue+31,4,6,1.2,zt],[Ue+8,4,-12,.9,_t],[Ue+18,4,-11.6,1,zt]].forEach(v=>d(...v)),[[Ue-3,4,-3.6,1.2,_t],[Ue+30,4,3.8,1.3,_t],[Ue+12,4,-11.4,1.2,zt]].forEach(v=>g(...v)),a.push([w-.3,3.8,-9,3,18,Math.PI/2],[w-.3,3.8,9,3,18,Math.PI/2],[b+.4,3.8,-9.5,3.4,20,-Math.PI/2],[b+.4,3.8,9.5,3.4,20,-Math.PI/2]),Eo(s,Zt,Zt+27,-15,12,4,14,44,{h1:k("#4fc7a0"),h2:k("#2a8f8a"),h3:k("#a0f0a0")}),n(Zt,Zt+27,2.6,4,-15,12),u(Zt+.5,Zt+26.5,-14.5,11.5,4,3.4);{let v=Zt+13,S=-10;for(let x=0;x<7;x++){let _=x/7*6.28;s.add(new Nt(.35,1.1,9,6),W(v+Math.cos(_)*.9,8,S+Math.sin(_)*.9,1,1,1,Math.sin(_)*.12,_,-Math.cos(_)*.12),k("#7a5a86").multiplyScalar(.8+ce(x)*.4))}for(let x=0;x<20;x++){let _=x*2.4,R=1+Math.sqrt(x)*1.35;o.add(new ln(1.7+ce(x)*1.2,1),W(v+Math.cos(_)*R,13.4+ce(x,2)*3-R*.25,S+Math.sin(_)*R,1,.72,1,ce(x),ce(x,3)*6),(P,F)=>(x%3?zt:k("#b48cff")).clone().multiplyScalar(.36+ft(F*.22+.35)*.62))}for(let x=0;x<34;x++){let _=x*2.1,R=1.5+ce(x,5)*5,P=1.5+ce(x,6)*4,F=12.4-R*.2;o.add(new Nt(.03,.05,P,4),W(v+Math.cos(_)*R,F-P/2,S+Math.sin(_)*R),(x%2?zt:_t).clone().multiplyScalar(.8)),x%2&&t.hal.push([v+Math.cos(_)*R,F-P,S+Math.sin(_)*R,1,x%2?zt:_t])}t.hal.push([v,14,S,20,k("#a050c0")])}[[Zt+4,4,5,1,_t],[Zt+9,4,7.6,1.4,zt],[Zt+17,4,6,1.2,_t],[Zt+20,4,-3,1,zt],[Zt+6,4,-6,1.1,zt]].forEach(v=>d(...v)),[[Zt+7,4,9,1.5,_t],[Zt+21,4,8,1.4,zt],[Zt+3,4,-9,1.4,_t]].forEach(v=>g(...v)),a.push([Zt+8,3.8,12.6,3.4,20,0]);for(let v=0;v<30;v++){let S=-30+v*18+ce(v,1)*12,_=(S>108&&v%2?1:-1)*(24+ce(v,2)*58);S>Ue-14&&S<$n+4&&Math.abs(_)<34&&(_=Math.sign(_)*40);let R=4+ce(v,3)*8,P=-14+ce(v,4)*30+(Math.abs(_)-24)*.12;Eo(s,S-R,S+R,_-R*.6,_+R*.6,P,R*(1.1+ce(v,5)*.8),60+v);let F=2+Math.floor(ce(v,6)*4);for(let N=0;N<F;N++)h(N%5,S+(ce(v,N,1)-.5)*R*1.4,P,_+(ce(v,N,2)-.5)*R*.7,1.4+ce(v,N)*1);if(ce(v,7)>.35&&a.push([S+(ce(v,8)-.5)*R,P-.2,_+R*.6+.6,1.6+R*.18,16+ce(v,9)*14,0]),ce(v,11)>.55){let N=R*.5;for(let U=0;U<13;U++){let B=U/12*Math.PI;f(S+Math.cos(B)*N,P+Math.sin(B)*N*1.25,_,N*.3,N*.36,N*.32,ba,0,B)}}}t.ann=[];for(let v of[91.5,t.fin2+2.4,$n-3.4]){let S=new ct,x=new ct;for(let F=0;F<18;F++){let N=F/18*6.283,U=4.5;F>11&&F<16||(S.add(new xt(1.3,1.35,1.5),W(v,4+3.5+Math.sin(N)*U,Math.cos(N)*U,1,1,1,-N),(B,$)=>(F%2?ls:Ni).clone().multiplyScalar($<0?.85:1.05)),F%2&&x.add(new Pt(.24,.06,4,8,4.4),W(v-.7,7.5+Math.sin(N)*U,Math.cos(N)*U,1,1,1,0,-1.57),_t))}let _=new Yt;i.add(_),_.add(S.mesh());let R=x.mesh(new Gt({vertexColors:!0}),0,0);_.add(R);let P=new Re(new il(3.95,40).rotateY(-Math.PI/2),new jt({transparent:!0,depthWrite:!1,side:Wt,blending:aa,uniforms:{t:wt.t,k:{value:1},nz:{value:i.userData.nz}},vertexShader:"varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float t,k;uniform sampler2D nz;void main(){float r=length(v)*2.,a=atan(v.y,v.x);float n=texture2D(nz,vec2(a*.318+t*.05,r*.35-t*.12)).r;float q=(smoothstep(.45,.75,n)*.5+smoothstep(.75,1.,r)*.8)*k;gl_FragColor=vec4(vec3(.2,.95,.85)*q,q*.6);}"}));P.position.set(v,7.5,0),P.renderOrder=3,_.add(P),t.ann.push({x:v,d:P,gr:_}),v<100&&t.hal.push([v,7.5,0,9,k("#1f8f88")])}let L=vl();i.add(s.mesh(L),r.mesh(L)),t.lum=o.mesh(new Gt({vertexColors:!0}),0,0),i.add(t.lum),Hm(i,a);let C=["#fff3c0","#a8f5ff","#e8ffb0","#9ff0e8","#ffb0d8","#ffffff","#d0fff0","#ffffff","#ffffff"];["Tree_1_A","Tree_1_C","Tree_2_B","Tree_3_A","Tree_4_A","Bush_1_A","Bush_3_A","Rock_3_A","Rock_1_H"].forEach((v,S)=>{let x=c[S];x.length&&e[v].scene.traverse(_=>{if(!_.isMesh)return;let R=new Di(_.geometry,gn(new sn({map:_.material.map,color:k(C[S]).multiplyScalar(S<7?1.5:1.1)})),x.length);x.forEach(([P,F,N,U,B],$)=>R.setMatrixAt($,W(P,F-.06,N,U*.95,U*.95,U*.95,0,B).multiply(_.matrixWorld))),R.castShadow=R.receiveShadow=!0,R.frustumCulled=!1,i.add(R)})});{let v=l.length/5,S=new Mo;S.setAttribute("position",new et([-.07,0,0,.07,0,0,.045,.32,.03,-.07,0,0,.045,.32,.03,-.045,.32,.03,-.045,.32,.03,.045,.32,.03,0,.62,.13],3));let x=new Float32Array(v*3),_=new Float32Array(v*2);for(let R=0;R<v;R++)x.set(l.slice(R*5,R*5+3),R*3),_.set([l[R*5+3],l[R*5+4]],R*2);S.setAttribute("o",new Kn(x,3)),S.setAttribute("k",new Kn(_,2)),S.instanceCount=v,t.her=new Re(S,new jt({side:Wt,uniforms:{t:wt.t,so:{value:k("#fff")},f:{value:k("#fff")},h:{value:new D},g:wt.glow},vertexShader:"attribute vec3 o;attribute vec2 k;varying float y,d,r;uniform float t;uniform vec3 h;void main(){float a=k.y*6.28;vec3 p=position*vec3(1.15,k.x,1.);p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;y=position.y/.62;r=fract(k.y*7.);float w=sin(t*1.7+o.x*.5+o.z*.35)*.5+sin(t*3.1+o.x*1.3)*.2;p.x+=w*y*y*.24;vec3 q=o+p;vec2 e=q.xz-h.xz;float z=smoothstep(1.,.2,length(e))*step(abs(o.y-h.y),.9);q.xz+=normalize(e+.001)*z*y*.5;q.y-=z*y*.24;vec4 c=viewMatrix*vec4(q,1.);d=-c.z;gl_Position=projectionMatrix*c;}",fragmentShader:`varying float y,d,r;uniform vec3 so,f;uniform float g;void main(){vec3 c=mix(vec3(.03,.27,.12),mix(vec3(.3,.72,.17),vec3(.62,.9,.25),r),y);c*=so;c+=vec3(.05,.7,.6)*g*g*pow(y,3.)*step(.72,r)*.8;c=mix(c,f,smoothstep(45.,170.,d)*.6);gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`})),t.her.frustumCulled=!1,i.add(t.her)}{let v=t.hal.length,S=new It,x=[],_=[];for(let[R,P,F,N,U]of t.hal)x.push(R,P,F),_.push(U.r,U.g,U.b,N);S.setAttribute("position",new et(x,3)),S.setAttribute("k",new et(_,4)),t.halo=new Ns(S,new jt({transparent:!0,depthWrite:!1,blending:aa,uniforms:{h:{value:800},g:wt.glow},vertexShader:"attribute vec4 k;varying vec3 c;uniform float h,g;void main(){vec4 q=modelViewMatrix*vec4(position,1.);c=k.rgb*(.12+g*.5);gl_PointSize=min(k.a*h*1.5/-q.z,900.);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 c;void main(){float a=pow(max(1.-length(gl_PointCoord-.5)*2.,0.),2.2);gl_FragColor=vec4(c*a,a);
#include <colorspace_fragment>
}`})),t.halo.frustumCulled=!1,t.halo.renderOrder=4,i.add(t.halo)}{let v=new ct;v.add(new xt(Kt-.1,.5,Ln-.1),W(0,-.25,0),(x,_)=>_>0?ls:Ni),v.add(new Nt(.62,.12,.9,7),W(0,-.9,0,1.5,1,1.3),ba);for(let x=0;x<4;x++)v.add(new xt(1,1,1),W(x<2?0:x===2?-1.12:1.12,.02,x<2?x?-.98:.98:0,x<2?Kt-.3:.22,.08,x<2?.2:Ln-.3),x%2?gr:Sa);v.add(new Pt(.42,.05,3,12).rotateX(1.57),W(0,.01,0),k("#7fd8cc")),t.im=new Di(v.geo(),L,t.dal.length),t.im.castShadow=t.im.receiveShadow=!0,t.im.frustumCulled=!1,i.add(t.im);let S=new Ce;t.dal.forEach((x,_)=>{S.setScalar(.86+ce(_)*.22),x.c&&S.setRGB(1.05,.62,.5),t.im.setColorAt(_,S)}),t.dal.forEach((x,_)=>{x.n=_,t.im.setMatrixAt(_,W(x.x,x.y,x.z))}),t.gri={2:Ta.map(()=>[]),4:wa.map(()=>[])},t.dal.forEach(x=>t.gri[x.s][x.i][x.j]=x)}{let v=new ct;for(let B=0;B<4;B++)v.add(new ln(.62-B*.09,0),W([0,.55,-.5,.1][B],[.5,.3,.32,.85][B],[0,.35,-.3,.1][B],1,1,1,B,B*2),($,q)=>[ba,Ni,Ni,ba][B]);v.add(new ln(.4,0),W(.05,1.02,.08,1.3,.35,1.3),gr);let S=v.geo(),x=new ct;for(let B=0;B<4;B++)x.add(new xt(1.5-B*.07,.86,1.5-B*.07),W(0,.43+B*.86,0,1,1,1,0,B*.16),($,q)=>(B%2?ls:Ni).clone().multiplyScalar(q<0?.84:1.05));x.add(new xt(1.8,.3,1.8),W(0,3.55,0),gr);let _=x.geo(),R=new ct;R.add(new Nt(.48,.52,Ln*3+.3,9).rotateX(1.57),W(0,.48,0),(B,$,q)=>k("#8a5f4a").multiplyScalar(.8+ce(Math.round(q*3),Math.round($*4))*.4));for(let B of[-1,1])R.add(new Nt(.4,.4,.06,9).rotateX(1.57),W(0,.48,B*(Ln*1.5+.17)),k("#e0b890"));for(let B=0;B<7;B++)R.add(new ln(.3,0),W(ce(B)*.4-.2,.92,-3+B,1.3,.4,1.3),B%2?gr:Sa);let P=R.geo();t.obs.forEach(B=>{B.m=new Re({R:S,P:_,L:P}[B.k],L),B.m.position.set(B.x,B.y,B.z),B.m.castShadow=B.m.receiveShadow=!0,B.vie=1,B.k==="R"&&(B.m.rotation.y=B.x),i.add(B.m)});let F=new ct;for(let B=0;B<2;B++)for(let $ of[-1,1])F.add(new xt(.75,.03,.2),W(-B*.55,.05,$*.24,1,1,1,0,$*.7),k("#ff4a4a"));let N=F.geo(),U=new Gt({vertexColors:!0,transparent:!0});t.alm=U,t.obs.forEach(B=>{if(B.s===4)for(let $ of B.k==="L"?[-Ln,0,Ln]:[B.z]){let q=new Re(N,U);q.position.set(B.x-3.6,B.y+.03,$),i.add(q),(B.al=B.al||[]).push(q)}})}{let v=new ct;v.add(new yi(.36),W(0,0,0,.85,1.2,.85),(_,R,P,F)=>k(["#2fe6c8","#7dfbe6","#19b8b0","#c0fff4"][Math.floor(F/3)%4])),t.gm=new Di(v.geo(),gn(new sn({vertexColors:!0,emissive:k("#1fae9c"),emissiveIntensity:.55}),1.6),t.gem.length),t.gm.frustumCulled=!1,t.gm.castShadow=!0,i.add(t.gm),t.gem=t.gem.map(([_,R,P])=>({x:_,y:R,z:P,p:0}));let S=new ct;S.add(new yi(.62),W(0,0,0,.8,1.35,.8),(_,R,P,F)=>k(["#ff8ad8","#ffc4ee","#d94fb8","#fff0fb"][Math.floor(F/3)%4]));for(let _=0;_<3;_++)S.add(new yi(.2),W(Math.cos(_*2.1)*.85,-.3,Math.sin(_*2.1)*.85,1,1.5,1),Uf);let x=S.geo();t.cri.forEach(_=>{_.m=new Re(x,gn(new sn({vertexColors:!0,emissive:k("#d03fa8"),emissiveIntensity:.5}),1.6)),_.m.position.set(_.x,_.y,_.z),_.m.visible=!_.off,i.add(_.m)})}{let v=(U,B)=>{let $=new ct;return $.add(new Nt(.85,1,.24,8),W(0,.12,0),Ni),$.add(new Nt(.6,.66,.26,8),W(0,.3,0),U),$.add(new Pt(.33,.06,4,10).rotateX(1.57),W(0,.44,0),B),$.geo()},S=v(k("#ff8f4a"),Uf),x=v(k("#2fd8c0"),k("#d8fff8"));t.bou.m=new Re(S,L),t.bou.m.position.set(t.bou.x,t.bou.y,t.bou.z),t.bou.g1=x,i.add(t.bou.m),t.pla.forEach(U=>{U.m=new Re(S,L),U.g0=S,U.g1=x,U.m.position.set(U.x,U.y+.06,U.z),U.m.scale.set(.92,.6,.92),i.add(U.m)});let _=new ct;for(let U=0;U<3;U++)_.add(new xt(1.2,.96,1.96),W(0,.5+U,0),U%2?k("#7f94b8"):k("#93a8c8"));for(let U=0;U<3;U++)_.add(new Pt(.24,.06,4,10).rotateY(1.57),W(-.64,.6+U*.9,0),_t);t.por.m=_.mesh(L),t.por.m.position.set(Ue+24,4,0),i.add(t.por.m);let R=new ct;Eo(R,-1.8,1.8,-1.7,1.7,0,2.6,91),t.mv.m=R.mesh(L),i.add(t.mv.m);let P=new xt(2.2,.24,2.2),F=new Gt({color:k("#7ffff0"),transparent:!0,opacity:.75});t.mar.forEach(U=>{U.m=new Re(P,F),U.m.position.set((U.x0+U.x1)/2,U.y1-.12,0),U.m.visible=!1,i.add(U.m)});let N=new ct;N.add(new We(.42,14,10),W(0,0,0),k("#fffdf0")),N.add(new We(.24,12,8),W(0,0,.25),k("#2fb8ff")),N.add(new We(.13,8,6),W(0,0,.4),k("#10204a")),N.add(new Pt(.66,.07,5,20),W(0,0,0),Uf),t.oeil.m=N.mesh(Ao()),t.oeil.m.position.set(t.oeil.x,t.oeil.y,0),i.add(t.oeil.m)}{let v=new ct,S=k("#8a5cf0"),x=k("#4fd0c8");v.add(new ln(.72,3),W(0,.66,0,1.08,.9,1),(U,B,$)=>{let q=S.clone().lerp(x,ft(.5-B*.7));return ce(Math.round(U*3),Math.round(B*3),Math.round($*3))>.86?k("#e6ffb0"):q}),v.add(new We(.4,10,8),W(0,.42,.42,1.1,.72,.7),k("#d8f7ee"));for(let U of[-1,1])v.add(new We(.22,12,9),W(U*.27,.86,.55,1,1.15,.7),k("#ffffff")),v.add(new We(.115,8,7),W(U*.25,.84,.71,1,1.2,.6),k("#1a1038")),v.add(new xt(.4,.09,.12),W(U*.28,1.13,.6,1,1,1,0,0,U*.4),k("#3a2080")),v.add(new mt(.17,.55,6),W(U*.42,1.4,0,1,1,1,0,0,-U*.45),k("#ffd257")),v.add(new We(.24,8,6),W(U*.34,.12,.1,1,.6,1.4),k("#5a34b8")),v.add(new mt(.05,.13,4),W(U*.13,.42,.7,1,1,1,3.14),k("#ffffff"));for(let U=0;U<3;U++)v.add(new mt(.2,.62,4),W((U-1)*.2,1.42+(U===1?.12:0),-.12,1,1,.45,-.3,0,(1-U)*.45),gr);let _=zn(v.geo()),R=Ao(),P=new ct;P.add(new We(.85,14,7,0,6.3,0,1.6),W(0,0,0,1,.85,1),(U,B)=>zt.clone().lerp(k("#ffe0ff"),ft(B*1.2))),P.add(new Nt(.85,.7,.14,14),W(0,-.04,0),k("#ffd0f4"));for(let U=0;U<7;U++){let B=U/7*6.28;for(let $=0;$<4;$++)P.add(new ln(.12-$*.018,0),W(Math.cos(B)*.5,-.3-$*.28,Math.sin(B)*.5),$%2?_t:zt)}for(let U of[-1,1])P.add(new We(.17,9,7),W(-.72,.2,U*.3,.6,1.1,1),k("#fff")),P.add(new We(.09,7,6),W(-.83,.2,U*.29,.6,1.2,1),k("#1a1038"));let F=zn(P.geo()),N=gn(new sn({vertexColors:!0,transparent:!0,opacity:.92,emissive:k("#b03a90"),emissiveIntensity:.35}),1.8);t.mon.forEach(U=>{U.m=new Re(U.j?F:_,U.j?N:R),U.m.castShadow=!0,i.add(U.m)})}{let v=new Yt,S=new ct,x=new ct,_=[k("#8d80ad"),k("#a99ac2"),k("#746a96")],R=(N,U,B,$,q=$,ee=$,ae=0,me=S)=>me.add(new ln(1,1),W(N,U,B,$,q,ee,ae,ae*1.7,ae*.6),(Oe,Ke,J)=>Ke>.55&&ce(Math.round(Oe*2),ae)>.3?Sa:_[Math.floor(ce(Math.round(Oe*3),Math.round(Ke*3),Math.round(J*3)+ae)*3)]);R(0,3.4,-.6,3.3,3,2.4,1),R(-1.9,1.3,-.3,1.6,1.5,1.6,2),R(1.9,1.3,-.3,1.6,1.5,1.6,3),R(0,6.4,.2,2.35,1.75,1.9,4),R(-2.6,5.2,-.3,1.5,1.4,1.4,5),R(2.6,5.2,-.3,1.5,1.4,1.4,6);for(let N=0;N<5;N++)S.add(new mt(.5,2.2,5),W((N-2)*.95,8.1-Math.abs(N-2)*.35,-.2,1,1,1,-.2,0,(2-N)*.28),N%2?k("#8fd8c8"):k("#6fb8b8"));S.add(new xt(4,.7,.9),W(0,7.42,1.75,1,1,1,.3),_[2]);for(let N of[-1,1])x.add(new We(.42,12,8),W(N*.95,6.6,2.2,1.25,.85,.6,0,0,N*.3),k("#ffcf3a").multiplyScalar(1.5));x.add(new xt(2.7,1.15,.3),W(0,4.95,2.1),k("#ff5a1f")),x.add(new xt(2.1,.7,.32),W(0,4.95,2.13),k("#ffb03a").multiplyScalar(1.3));for(let N=0;N<5;N++)S.add(new mt(.27,.72,4),W(-1.1+N*.55,5.38,2.34,1,1,1,3.14),k("#efe6d8")),N<4&&S.add(new mt(.25,.62,4),W(-.82+N*.55,4.55,2.34),k("#efe6d8"));for(let N=0;N<4;N++)x.add(new Pt(.42,.09,4,12,4.6),W((N-1.5)*1.05,3+N%2*.7,2.05,1,1,1,0,0,N),_t);let P=vl();P.emissive=k("#3a2a68"),v.add(S.mesh(P));let F=new Re(x.geo(),new Gt({vertexColors:!0}));v.add(F),t.go={g:v,b:[]};for(let N of[-1,1]){let U=new ct;R(0,-1.1,.2,.95,1.5,.95,7,U),R(0,-3,1,1.35,1.25,1.35,8,U);let B=U.mesh(P);B.position.set(N*3.7,5.3,0),v.add(B),t.go.b.push(B)}v.rotation.y=Math.PI/2,v.scale.setScalar(.92),v.visible=!1,i.add(v)}{let v=new Yt,S=k("#123f8f"),x=k("#1f8fe0"),_=k("#5fe0ea"),R=k("#fffaf0"),P=k("#ffc23d"),F=Ao(),N=(ee,ae,me)=>ee.clone().lerp(ae,ft(me));F.side=Wt,F.emissive=k("#1c4a70"),F.emissiveIntensity=.35;let U=new ct,B=[[0,-2],[.13,-1.8],[.36,-1.35],[.62,-.75],[.76,-.1],[.72,.45],[.54,.95],[.4,1.3],[.36,1.6],[.42,1.85],[.45,2.1],[.38,2.38],[.2,2.58],[0,2.64]].map(([ee,ae])=>new Le(ee,ae));U.add(new nl(B,20),new De().makeRotationZ(-Math.PI/2),()=>R);for(let ee=0;ee<U.p.length;ee+=3){let ae=U.p[ee],me=ft((ae-.5)/1.6),Oe=U.p[ee+1];U.p[ee+1]=Oe*.92+me*me*1.05,U.p[ee]=ae-me*me*.35;let Ke=ft(Oe*1.5+.42),J=N(R,N(x,S,(-ae+.3)/2.2),Ke*1.25);ae>1.45&&(J=N(J,N(_,x,Oe+.4),.55*Ke)),U.c.splice(ee,3,J.r,J.g,J.b)}U.add(new mt(.15,.62,8),W(2.5,1,0,1,1,.8,0,0,-1.75),P),U.add(new mt(.1,.3,7),W(2.36,.87,0,1,1,.8,0,0,-1.95),k("#f08a2a"));for(let ee of[-1,1]){U.add(new We(.155,12,9),W(1.93,1.2,ee*.33,1,1.1,.55),R),U.add(new We(.115,10,8),W(1.96,1.2,ee*.385,1,1.15,.5),k("#101a38")),U.add(new We(.04,6,5),W(2,1.26,ee*.435),k("#ffffff")),U.add(new We(.1,8,6),W(1.86,.96,ee*.35,1.2,.7,.4),k("#ff9aa8")),U.add(new Nt(.05,.04,.55,6),W(-.1,-.85,ee*.24),P);for(let ae=0;ae<3;ae++)U.add(new mt(.05,.28,5),W(.02,-1.14,ee*.24+(ae-1)*.1,1,1,1,(ae-1)*-.5,0,-2.4),P)}let $=(ee,ae,me,Oe,Ke,J,te,Te,ue,Ne=0,He)=>ee.add(new We(1,10,6),new De().multiplyMatrices(W(ae,me,Oe,1,1,1,0,ue,Ne),W(-Ke/2,0,0,Ke/2,.045,J)),Ze=>He&&Ze<-.62?He:N(te,Te,.5-Ze*.5));for(let ee=0;ee<4;ee++)$(U,1.62-ee*.1,1.36+ee*.02,0,.42+ee*.1,.06,P,k("#ff7a4a"),0,-.45-ee*.27);for(let ee=0;ee<5;ee++)$(U,-1.35,.1,(ee-2)*.1,2.5-Math.abs(ee-2)*.38,.17,x,_,(ee-2)*.17,.1,ee%2?R:P);let q=ee=>{let ae=zn(ee.geo(),.2),me=new Re(ae,F);return me.castShadow=!0,me};v.add(q(U)),t.ois={g:v,a:[],b:[]};for(let ee of[-1,1]){let ae=new ct,me=new ct,Oe=(te,Te,ue,Ne,He,Ze,Ut,lt,Ht=0,G)=>te.add(new We(1,10,6),new De().multiplyMatrices(W(Te,Ht,ue*ee,1,1,1,0,ee*lt,0),W(0,0,ee*Ne/2,He,.05,Ne/2)),(Xn,ht,st)=>G&&st*ee>.66?G:N(Ze,Ut,.5+st*ee*.5));for(let te=0;te<6;te++)Oe(ae,.62-te*.24,.1,1.75-te*.04,.26,te?x:S,_,-.1-te*.07,.05-te*.02);for(let te=0;te<4;te++)Oe(ae,.55-te*.24,0,1.1,.24,S,x,-.1,.13-te*.02);for(let te=0;te<7;te++)Oe(me,.38-te*.17,-.1,2.35-te*.2,.17,x,_,-.18-te*.17,.04-te*.015,te%2?R:k("#dffcff"));for(let te=0;te<4;te++)Oe(me,.36-te*.2,-.1,1,.2,S,x,-.15-te*.12,.1-te*.02);let Ke=q(ae),J=q(me);Ke.position.set(.25,.42,ee*.45),J.position.set(-.05,0,ee*1.62),Ke.add(J),v.add(Ke),t.ois.a.push(Ke),t.ois.b.push(J)}v.scale.setScalar(1.05),v.visible=!1,i.add(v)}return t.ind=[{n:1,x:t.bou.x,y:.9,z:0},{n:0,x:46.5,y:9.4,z:-3.1},{n:2,x:Ue+18,y:5.6,z:6.7}],t}var Et,At,Vn,Ra=0,Dn=0,ks=!0,Ca=0,zf,hn={get on(){return ks},go(){if(Et){Et.resume();return}try{Et=new(window.AudioContext||window.webkitAudioContext),At=Et.createGain(),At.gain.value=ks?.9:0;let i=Et.createDynamicsCompressor();At.connect(i),i.connect(Et.destination),Vn=Et.createGain(),Vn.gain.value=.55;let e=Et.createDelay(1),t=Et.createGain();e.delayTime.value=.33,t.gain.value=.36,Vn.connect(At),Vn.connect(e),e.connect(t),t.connect(e),t.connect(At),zf=Et.createBuffer(1,Et.sampleRate,Et.sampleRate);let n=zf.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;Dn=Et.currentTime+.1,Et.resume()}catch{}},bascule(){return ks=!ks,At&&(At.gain.value=ks?.9:0),ks},pause(i){Et&&(i?Et.suspend():Et.resume())},niveau(i){Ca=i}};function it(i,e,t,n,s="sine",r=At,o){let a=Et.createOscillator(),c=Et.createGain();a.type=s,a.frequency.setValueAtTime(i,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+t),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(n,e+.008),c.gain.exponentialRampToValueAtTime(8e-4,e+t),a.connect(c),c.connect(r),a.start(e),a.stop(e+t+.05)}function An(i,e,t,n,s=1,r,o=At){let a=Et.createBufferSource(),c=Et.createGain(),l=Et.createBiquadFilter();a.buffer=zf,a.loop=!0,l.type="bandpass",l.Q.value=s,l.frequency.setValueAtTime(n,i),r&&l.frequency.exponentialRampToValueAtTime(r,i+e),c.gain.setValueAtTime(t,i),c.gain.exponentialRampToValueAtTime(8e-4,i+e),a.connect(l),l.connect(c),c.connect(o),a.start(i,Math.random()),a.stop(i+e+.05)}var Ff=0,Zm=0;function ze(i){if(!Et||!ks)return;let e=Et.currentTime;({saut(){it(300,e,.22,.16,"triangle",At,640),An(e,.15,.08,1400)},plane(){An(e,.6,.16,500,1.2,1300)},gemme(){Ff=e-Zm<.8?Math.min(Ff+1,9):0,Zm=e;let t=[659,740,880,988,1109,1319,1480,1760,1976,2217][Ff];it(t,e,.35,.13),it(t*2,e+.03,.25,.05)},boum(){it(180,e,.25,.35,"sine",At,60),An(e,.18,.25,900,.8,200)},pop(){it(520,e,.16,.22,"square",At,120),it(880,e+.05,.2,.12)},aie(){it(330,e,.3,.2,"sawtooth",At,110),An(e,.2,.2,600)},bouton(){[523,659,784,1047].forEach((t,n)=>it(t,e+n*.07,.5,.14,"triangle"))},cristal(){[784,988,1175,1568,1976].forEach((t,n)=>it(t,e+n*.09,.9,.13))},bip(){it(660,e,.16,.22,"triangle")},vire(){it(1047,e,.5,.2,"triangle"),An(e,1.1,.5,300,.8,3e3)},cri(){[70,93,61].forEach(t=>{it(t*1.6,e,1.4,.3,"sawtooth",At,t*.7)}),An(e,1.5,.7,420,.7,120)},pas(){it(62,e,.32,.4,"sine",At,34),An(e,.22,.22,240,.8,90)},cot(){[0,.09,.2].forEach((t,n)=>{it(n===2?760:520,e+t,n===2?.22:.07,.16,"square",At,n===2?430:400)})},boing(){it(150,e,.3,.28,"sine",At,620),it(300,e+.03,.25,.12,"triangle",At,1100)},gel(){[1800,2300,2900,3600].forEach((t,n)=>it(t,e+n*.035,.3,.09))},glisse(){it(1300,e,.5,.16,"sine",At,220)},prout(){for(let t=0;t<9;t++)it(95+Math.random()*50,e+t*.055,.07,.3,"sawtooth",At,60);An(e,.5,.18,260,1,140)},feu(){An(e,.45,.55,500,.8,1900),it(220,e,.35,.16,"sawtooth",At,90)},explo(){An(e,.75,.95,900,.5,90),it(120,e,.6,.5,"sine",At,32),An(e+.05,.3,.4,2600,.7,500)},brise(){[2600,3300,2100,3900,2900].forEach((t,n)=>it(t,e+n*.03,.22,.09,"triangle",At,t*.7)),An(e,.3,.35,5200,1.2,2600)},rayon(){it(1500,e,.5,.13,"square",At,180),it(1900,e+.05,.45,.08,"sawtooth",At,240)},bulle(){[300,420,600,820].forEach((t,n)=>it(t,e+n*.06,.16,.16,"sine",At,t*1.7))},etoile(){[784,988,1175,1568,1175,1568,1976].forEach((t,n)=>it(t,e+n*.075,.24,.13,"square"))},oiseau(){it(1500,e,.18,.12,"sine",At,2300),it(1900,e+.16,.25,.12,"sine",At,1300),An(e+.1,.7,.2,500,1,900)},porte(){An(e,1.2,.5,160,.8,90),it(98,e,1.1,.25,"triangle",At,65)},gagne(){[523,659,784,1047,1319,1568].forEach((t,n)=>{it(t,e+n*.13,1.1,.16,"triangle"),it(t/2,e+n*.13,1.2,.1)})}}[i]||(()=>{}))()}var Km=[0,2,4,7,9],Bf=[[0,7,16],[-3,4,12],[5,12,21],[-5,2,14]],NM=[4,2,5,7,-1,4,2,1,0,-1,2,4,5,-1,7,9,8,7,5,-1,4,5,2,-1,1,2,4,2,0,-1,-1,-1];function Jm(){if(!Et||!ks||Et.state!=="running")return;let i=Ca===1||Ca===3,e=i?.152:.21;for(;Dn<Et.currentTime+.18;){let t=Ra%16,n=Math.floor(Ra/16)%4,s=Ca>=2?-2:0,r=o=>261.6*Math.pow(2,(o+s)/12);if(t===0&&Bf[n].forEach((o,a)=>{it(r(o-12),Dn,e*17,.05,"triangle",Vn),it(r(o)*1.003,Dn,e*16,.028,"sine",Vn)}),t%2===0){let o=NM[Ra/2%32];o>=0&&(it(r(Km[o%5]+12*Math.floor(o/5)),Dn,.55,.11,"sine",Vn),it(r(Km[o%5]+12*Math.floor(o/5)+12),Dn,.2,.03,"sine",Vn))}t%4===2&&it(r(Bf[n][Ra%3]+12),Dn,.3,.035,"triangle",Vn),i?(t%4===0&&it(130,Dn,.18,.34,"sine",Vn,45),t%8===4&&An(Dn,.12,.16,1800,.8,900,Vn),t%2&&An(Dn,.04,.05,7e3,1,7e3,Vn),t%2===0&&it(r(Bf[n][0]-24),Dn,.18,.13,Ca===3?"sawtooth":"triangle",Vn)):t%8===0&&it(110,Dn,.25,.16,"sine",Vn,55),Ra++,Dn+=e}Dn<Et.currentTime-.5&&(Dn=Et.currentTime+.05)}var vd={};jg(vd,{F:()=>O,PV:()=>bt,am:()=>Mt,arrivee:()=>xd,brancherBoutons:()=>_d,copain:()=>pd,dalle:()=>md,ecran:()=>xs,galerie:()=>Ul,gravite:()=>ud,image:()=>dd,lancer:()=>Ba,manette:()=>ld,monstreMort:()=>gd,multi:()=>Gn,ouvrirSalle:()=>Ol,pose:()=>Al,poser3:()=>Zf,pourSoi:()=>cd,preparer:()=>od,rebond:()=>fd,solide:()=>Nl,subir:()=>xr,tableau:()=>Bo,testF:()=>rb,tuer:()=>wl,utiliser:()=>Dl,vitesse:()=>hd});var UM=new URLSearchParams(location.search),Pa=UM.has("local"),$m=["Poulet","Patate","Cornichon","Crevette","Banane","Pingouin","Croquette","Biscotte","Raviole","Hamster","Radis","Moustache","Tartine","Lama","Navet"],Qm=["cosmique","turbo","ninja","en slip","de feu","du dimanche","atomique","sauvage","en folie","magique","\xE9lectrique","bizarre","de l\u2019espace","\xE0 r\xE9action"],Gf=()=>$m[Math.floor(Math.random()*$m.length)]+" "+Qm[Math.floor(Math.random()*Qm.length)],Qn=null,Ia=null,Vs=null,kf=0,yl="",us=Math.random().toString(36).slice(2,8),ie={id:us,on:!1,hote:!1,code:"",mode:"duel",js:[],moi:{id:us,n:"",c:0},vu:{},enJeu:!1,trouve:!1};function OM(){return new Promise((i,e)=>{if(window.supabase)return i();let t=document.createElement("script");t.src="../../assets/supabase.js",t.onload=()=>window.supabase?i():e(),t.onerror=e,document.head.appendChild(t)})}function Jt(i){if(Qn){i.i=us;try{Pa?Qn.postMessage(i):Qn.send({type:"broadcast",event:"m",payload:i})}catch{}}}function eg(i){if(!(!i||!i.i||i.i===us||!ie.on)){if(ie.vu[i.i]=performance.now(),i.t==="ici"){if(ie.hote){let e=ie.js.find(t=>t.id===i.i);if(!e){if(ie.js.length>=5){Jt({t:"non",a:i.i,p:"plein"});return}if(ie.enJeu){Jt({t:"non",a:i.i,p:"jeu"});return}e={id:i.i},ie.js.push(e)}e.n=String(i.n||"").slice(0,26),e.c=i.c|0,Ro()}return}if(i.t==="liste"){if(ie.hote)return;ie.trouve=ie.js.length===0||ie.trouve,ie.trouve=!0,ie.js=i.l.slice(0,5),ie.mode=i.m,ie.chef=i.i,Vs({t:"liste"});return}if(i.t==="non"){i.a===us&&Vs({t:"non",p:i.p});return}if(i.t==="bye"){ie.js=ie.js.filter(e=>e.id!==i.i),ie.hote&&Ro(),Vs({t:"parti",i:i.i,chef:i.i===ie.chef});return}Vs(i)}}function Ro(){ie.hote&&(Jt({t:"liste",l:ie.js,m:ie.mode}),Vs({t:"liste"}))}async function Hf(){FM();let i=ie.code;if(Pa){Qn=new BroadcastChannel("qc-"+i),Qn.onmessage=t=>eg(t.data),yl="ok";return}if(await OM(),Ia||(Ia=window.supabase.createClient("https://xhlbeaqntiejtvecmpxc.supabase.co","sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3",{auth:{persistSession:!1,autoRefreshToken:!1},realtime:{params:{eventsPerSecond:30}}})),!ie.on||ie.code!==i)return;let e=Qn=Ia.channel("ciel-"+i,{config:{broadcast:{self:!1,ack:!1}}});yl="",e.on("broadcast",{event:"m"},t=>{e===Qn&&eg(t.payload)}).subscribe(t=>{e===Qn&&(t==="SUBSCRIBED"?(yl="ok",Vf()):(t==="CHANNEL_ERROR"||t==="TIMED_OUT")&&(yl="",Vs({t:"souci"}),setTimeout(()=>{e===Qn&&ie.on&&Hf().catch(()=>{})},2500)))})}function FM(){let i=Qn;if(Qn=null,!!i)try{Pa?i.close():Ia.removeChannel(i)}catch{}}function Vf(){ie.hote?Ro():Jt({t:"ici",n:ie.moi.n,c:ie.moi.c})}async function Wf(i,e,t,n){Co(),Vs=n,Object.assign(ie,{on:!0,hote:e,code:i.toUpperCase(),js:e?[{id:us,...t}]:[],vu:{},enJeu:!1,trouve:e,chef:e?us:null}),ie.moi={id:us,...t},clearInterval(kf),kf=setInterval(()=>{if(!ie.on)return;let s=performance.now(),r=ie.enJeu?14e3:75e3;if(ie.hote||ie.enJeu)for(let o of[...ie.js])o.id!==us&&s-(ie.vu[o.id]||(ie.vu[o.id]=s))>r&&(ie.js=ie.js.filter(a=>a!==o),ie.hote&&Ro(),Vs({t:"parti",i:o.id}));ie.enJeu||Vf()},1500),await Hf(),Vf()}function Co(){ie.on&&Jt({t:"bye"}),ie.on=!1,ie.enJeu=!1,ie.js=[],clearInterval(kf);let i=Qn;Qn=null,i&&setTimeout(()=>{try{Pa?i.close():Ia.removeChannel(i)}catch{}},300)}var tg=()=>{let i="";for(let e=0;e<4;e++)i+="ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random()*24)];return i};document.addEventListener("visibilitychange",()=>{if(!document.hidden&&ie.on&&!Pa){let i=performance.now();for(let e in ie.vu)ie.vu[e]=i;Hf().catch(()=>{})}});addEventListener("pagehide",()=>{ie.on&&!ie.hote&&Jt({t:"bye"})});var un={},Io,Xf,ng,ds=[],bl=[],Ml=[],BM=0;function ig(){Io=gn(new sn({vertexColors:!0}),1.4),Xf=new Gt({vertexColors:!0});let i=()=>new ct,e=k("#ffffff"),t;t=i(),t.add(new ln(.42,1),W(0,0,0),(n,s,r)=>k("#fff3a0").lerp(k("#ffb020"),ce(Math.round(n*9),Math.round(s*9))));for(let n=0;n<16;n++){let s=n*2.4,r=1-n/7.5,o=Math.sqrt(Math.max(0,1-r*r));t.add(new mt(.2,.75,5),W(Math.cos(s)*o*.42-.1,r*.42,Math.sin(s)*o*.42,1,1,1,Math.sin(s)*o*1.5,0,-Math.cos(s)*o*1.5+(r<0?3.14:0)),(a,c)=>k(["#ff3a10","#ff6a10","#ff9a18"][n%3]).lerp(k("#ffe060"),ft(.4-c)))}for(let n=0;n<4;n++)t.add(new mt(.34-n*.05,1.1,6),W(-.55-n*.32,Math.sin(n*2)*.08,Math.cos(n*2)*.08,1,1,1,0,0,1.57),k(["#ffb020","#ff7a10","#ff4a10","#c82a10"][n]));un.feu=[t.geo(),Xf],t=i(),t.add(new yi(.42),W(0,0,0),k("#eafcff"));for(let n=0;n<14;n++){let s=n*2.4,r=1-n/6.5,o=Math.sqrt(Math.max(0,1-r*r));t.add(new mt(.13,.8,4),W(Math.cos(s)*o*.5,r*.5,Math.sin(s)*o*.5,1,1,1,Math.sin(s)*1.57*o,0,-Math.cos(s)*1.57*o+(r<0&&o<.6?3.14:0)),n%2?k("#8fe4ff"):k("#4fb8f0"))}un.glace=[t.geo(),Io],t=i(),t.add(new We(.46,16,12),W(0,0,0,.85,1.12,.85),(n,s,r)=>Math.sin(n*16)*Math.sin(s*14)*Math.sin(r*16+1)>.32?k("#ff9a3a"):k("#fff8ea")),un.poule=[zn(t.geo()),Io],t=i(),t.add(new ln(.3,2),W(0,0,0),k("#f0c8ff"));for(let n=0;n<4;n++)t.add(new Pt(.62-n*.13,.055,6,20),W(-.05-n*.34,0,0,1,1,1,0,1.57),k(["#c060ff","#9a4aff","#e08aff","#ffffff"][n]));un.mini=[t.geo(),Xf],un.bulle=new We(1,24,16),ng=new jt({transparent:!0,depthWrite:!1,uniforms:{t:wt.t},vertexShader:"varying vec3 n,v;uniform float t;void main(){vec3 p=position*(1.+.05*sin(t*5.+position.y*4.)+.04*cos(t*7.+position.x*5.));vec4 q=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 n,v;uniform float t;void main(){float f=1.-abs(dot(n,v));vec3 c=.5+.5*cos(6.28*(f*1.4+n.y*.35+t*.12+vec3(0.,.33,.67)));float s=pow(max(dot(n,normalize(vec3(.4,.8,.5))),0.),26.);gl_FragColor=vec4(mix(vec3(.75,.93,1.),c,.6)+s,.14+pow(f,1.8)*.72+s);
#include <colorspace_fragment>
}`}),t=i(),t.add(new Pt(.42,.15,8,14,2.5),W(0,0,0,1,1,1,0,0,.32),k("#ffe23a")),t.add(new We(.1,7,5),W(.4,.13,0),k("#6a4a1a")),t.add(new We(.08,7,5),W(-.42,.13,0),k("#5a8a2a")),un.banane=[zn(t.geo()),Io],un.onde=new Pt(1,.1,6,36).rotateX(1.57),un.eclat=new ln(1,2),t=i();for(let n=0;n<13;n++){let s=n*2.4,r=.25+Math.sqrt(n)*.36,o=1.7-r*.75;t.add(new mt(.24-r*.05,o,5),W(Math.cos(s)*r,o*.42,Math.sin(s)*r,1,1,1,Math.sin(s)*r*.42,0,-Math.cos(s)*r*.42),n%3?k("#9fe8ff"):k("#f0fdff"))}un.pics=[t.geo(),Io],t=i();for(let n=0;n<3;n++)t.add(new mt(.13,.5-n*.1,4),W(n*.2-.2,.2,ce(n)*.4-.2,1,1,1,ce(n,1)-.5,0,ce(n,2)-.5),k("#c8f4ff"));un.trace=[t.geo(),Io]}var La=i=>{let e=new Re(un.bulle,ng);return e.scale.setScalar(i),e.renderOrder=7,e},zM=i=>i==="levit"?La(.6):new Re(...un[i]);function kM(i,e){let t=null,n=1e9,s=(r,o,a,c,l)=>{let u=r-T.x,h=a-T.z,f=Math.hypot(u,h);if(f<.6||f>26||Math.abs(o-T.y)>6)return;let d=(u*i+h*e)/f;if(d<.78)return;let g=f*(1.6-d)-(l||0);g<n&&(n=g,t=c)};if(O.mode==="duel")for(let r in Mt)Mt[r].vu&&!Mt[r].fin&&s(Mt[r].x,Mt[r].y,Mt[r].z,{a:Mt[r]},5);return Q.mon.forEach(r=>{r.vie&&s(r.x,r.y,r.z,{m:r})}),t}function Yf(i,e){let t=Math.sin(T.r),n=Math.cos(T.r);if(!e){if(ye.vue===0&&!ye.oeil)t=t<0?-1:1,n=0;else if(ye.vue===1)t=1,n=0;else if(ye.vue===3){let c=0;if(O.mode==="duel")for(let u in Mt)Mt[u].x>T.x&&Mt[u].x<T.x+24&&(c=1);let l=Q.obs.some(u=>u.vie&&u.x>T.x&&u.x<T.x+9&&Math.abs(u.z-T.z)<1.5);t=c||l?1:-1,n=0}}let s=e?null:kM(t,n),r=Math.max(0,T.vx*t+T.vz*n),o=e?3.3:(i==="levit"?15:i==="mini"?22:18)+r;if(s){let c=s.a||s.m,l=c.x-T.x,u=c.z-T.z,h=Math.hypot(l,u)||1;n=at(n,u/h,.9),t=at(t,l/h,.9)}let a={k:i,x:T.x+t*.7,y:T.y+1.05,z:T.z+n*.7,vx:t*o,vy:i==="levit"||i==="mini"?.4:3.2,vz:n*o,n:ie.id+BM++,moi:!e,c:s,vis:e};jf(a),Gn()&&!e&&Jt({t:"jet",j:{k:i,x:a.x,y:a.y,z:a.z,vx:a.vx,vy:a.vy,vz:a.vz,n:a.n}}),ze({feu:"feu",glace:"gel",poule:"cot",mini:"rayon",levit:"bulle",banane:"glisse"}[i]),e||ye.geste(),Fe.jet(a.x,a.y,a.z,12,bt[i].c,5,.45,2,.35),i==="feu"&&(ye.bat=.22)}function jf(i,e){i.t=0,i.reb=0,i.de=e,i.m=zM(i.k),i.m.position.set(i.x,i.y,i.z),i.m.castShadow=i.k!=="levit",Ye.add(i.m),ds.push(i)}function sg(i,e,t,n){let s=ds.find(r=>r.n===i);s&&(s.x=e,s.y=t,s.z=n,fs(s))}function fs(i,e){i.fini=1,Ye.remove(i.m),e||Sl(i.k,i.x,i.y,i.z,i.vis?.42:1)}function qf(i,e,t){let n=new Re(i,new Gt({color:k(e),transparent:!0,depthWrite:!1,opacity:t}));return n.renderOrder=6,Ye.add(n),n}function Sl(i,e,t,n,s=1){let r=bt[i],o=Math.abs(e-T.x)<30,a={k:i,x:e,y:t,z:n,t:0,s,o:qf(un.onde,r.c,.95),e:qf(un.eclat,i==="feu"?"#ffd060":r.c,.7),l:[]};if(i==="glace"){let c=new Re(...un.pics);c.position.set(e,t-.9,n),Ye.add(c),a.q=c}if(i==="feu")for(let c=0;c<7;c++){let l=c/7*6.28,u=new Re(...un.feu);Ye.add(u),a.l.push([u,Math.cos(l)*7,5+ce(c,e)*4,Math.sin(l)*7])}if(i==="poule")for(let c=0;c<5;c++){let l=c/5*6.28;Zf("poussin",e,t,n,Math.cos(l)*4,6+ce(c)*3,Math.sin(l)*3)}if(i==="levit")for(let c=0;c<9;c++){let l=La(.16+ce(c,e)*.28);Ye.add(l),a.l.push([l,(ce(c,1)-.5)*7,2+ce(c,2)*4,(ce(c,3)-.5)*7])}if(i==="banane")for(let c=0;c<4;c++){let l=c*1.57+.4,u=new Re(...un.banane);u.scale.setScalar(.6),Ye.add(u),a.l.push([u,Math.cos(l)*5,7,Math.sin(l)*5])}if(i==="mini")for(let c=0;c<4;c++){let l=qf(un.onde,["#c060ff","#ffffff","#e08aff","#9a4aff"][c],.9);a.l.push([l,0,0,0,c])}bl.push(a),Fe.jet(e,t,n,34,r.c,10,.75,7,.75),Fe.jet(e,t,n,14,"#ffffff",6,.5,2,.5),o&&(ye.bat=i==="feu"?.75:.5,ze({feu:"explo",glace:"brise",poule:"cot",mini:"rayon",levit:"bulle",banane:"boum"}[i]))}function rg(i){let e=wt.t.value;for(let t of[...ds]){if(t.fini){ds.splice(ds.indexOf(t),1);continue}t.t+=i;let n=Math.max(1,Math.ceil(i*60)),s=i/n;for(let a=0;a<n&&!t.fini;a++)VM(t,s);if(t.fini){ds.splice(ds.indexOf(t),1);continue}let r=t.m;r.position.set(t.x,t.y,t.z);let o=Math.atan2(-t.vz,t.vx);if(t.k==="feu")r.rotation.set(e*16,o,Math.atan2(t.vy,Math.hypot(t.vx,t.vz))*.5,"YZX"),r.scale.setScalar(1.05+.18*Math.sin(e*40)),Fe.jet(t.x,t.y,t.z,2,Math.random()<.5?"#ff6a10":"#ffc83a",1.8,.8,-2,.4);else if(t.k==="glace"){if(r.rotation.set(e*7,e*13,0),Fe.jet(t.x,t.y,t.z,2,Math.random()<.5?"#c8f4ff":"#ffffff",1.6,.5,2,.5),t.tr=(t.tr||0)+i,t.tr>.055){t.tr=0;let a=ye.sol(t.y+.4,t);if(a>t.y-2.2){let c=new Re(...un.trace);c.position.set(t.x,a,t.z),c.rotation.y=e*9,Ye.add(c),Ml.push({m:c,t:1.3})}}}else t.k==="poule"||t.k==="banane"?(r.rotation.set(e*9,o,e*14),Fe.jet(t.x,t.y,t.z,1,t.k==="poule"?"#fff4d8":"#ffe23a",1.4,.45,2,.4)):t.k==="mini"?(r.rotation.set(0,o,0),r.scale.setScalar(1+.22*Math.sin(e*30)),Fe.jet(t.x,t.y,t.z,2,Math.random()<.5?"#c060ff":"#f0c8ff",1.2,.5,0,.4)):(r.scale.setScalar(.6+.08*Math.sin(e*14)),Math.random()<.5&&Fe.jet(t.x,t.y,t.z,1,"#c8f0ff",1.2,.35,-1,.5))}for(let t of[...bl]){t.t+=i;let n=t.t/.62,s=Math.max(0,1-n),r=1-Math.pow(1-ft(n),3);t.o.position.set(t.x,t.y-.55,t.z),t.o.scale.set(.4+r*4.2*t.s,1+s*2,.4+r*4.2*t.s),t.o.material.opacity=s,t.e.position.set(t.x,t.y,t.z),t.e.scale.setScalar((.5+r*1.7)*t.s),t.e.material.opacity=.7*Math.pow(s,1.7),t.q&&t.q.scale.setScalar(t.t<.12?t.t/.12*1.25:t.t<.9?1.15:Math.max(.01,1.15-(t.t-.9)*4));for(let o of t.l){let a=o[0];if(t.k==="mini"){let c=ft(t.t/.6-o[4]*.13);a.position.set(t.x,t.y-1+o[4]*.55,t.z),a.scale.setScalar(Math.max(.01,2.6*(1-c))),a.material.opacity=.95*(c<1?1:0);continue}a.position.set(t.x+o[1]*t.t,t.y+o[2]*t.t-(t.k==="levit"?-1.5:11)*t.t*t.t,t.z+o[3]*t.t),t.k!=="levit"?(a.rotation.set(e*9,e*11,0),t.k==="feu"&&a.scale.setScalar(Math.max(.01,.62*(1-t.t/1.1)))):t.t>.95&&a.scale.setScalar(.01)}t.t>1.15&&(Ye.remove(t.o,t.e),t.o.material.dispose(),t.e.material.dispose(),t.q&&Ye.remove(t.q),t.l.forEach(o=>{Ye.remove(o[0]),t.k==="mini"&&o[0].material.dispose()}),bl.splice(bl.indexOf(t),1))}for(let t of[...Ml])t.t-=i,t.m.scale.setScalar(t.t<.35?Math.max(.01,t.t/.35):Math.min(1,(1.3-t.t)*9)),t.t<=0&&(Ye.remove(t.m),Ml.splice(Ml.indexOf(t),1))}function VM(i,e){let t=i.c&&(i.c.a||i.c.m);if(t&&(i.c.m?t.vie:!t.fin)){let a=t.x-i.x,c=t.z-i.z,l=Math.hypot(a,c),u=Math.hypot(i.vx,i.vz);if(l>.8&&a*i.vx+c*i.vz>0){let h=1-Math.exp(-e*5);i.vx=at(i.vx,a/l*u,h),i.vz=at(i.vz,c/l*u,h)}(i.k==="levit"||i.k==="mini")&&(i.vy+=((t.y+.9-i.y)*5-i.vy)*Math.min(1,e*8))}else(i.k==="levit"||i.k==="mini")&&(i.vy*=1-e*2);i.k!=="levit"&&i.k!=="mini"&&(i.vy-=24*e);let n=i.y;i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let s=ye.sol(n,i),r=.42;if(i.vy<=0&&i.y-r<s&&(i.y=s+r,i.k==="glace"?i.vy=0:i.k==="mini"||i.k==="levit"?i.vy=.5:(i.vy=i.k==="feu"?8:6.6,i.reb++,Fe.jet(i.x,s+.1,i.z,7,bt[i.k].c,3,.4,4,.35),i.reb===1&&Math.abs(i.x-T.x)<25&&ze("boing"))),i.vis){i.t>.8&&fs(i);return}if(ye.mur(i.x,i.y,i.z)){fs(i);return}if(i.t>(i.k==="levit"?1.9:1.7)||i.reb>5||i.y<T.y-14){if(i.k==="banane"&&i.moi&&s>i.y-2.5&&s>-50){let a={x:i.x,y:s,z:i.z,d:ie.id};Al(a),Gn()&&Jt({t:"ban",b:a}),fs(i,1)}else fs(i,i.y<T.y-14);return}if(i.moi){for(let a=0;a<Q.mon.length;a++){let c=Q.mon[a];if(c.vie&&Math.abs(c.x-i.x)<1.25&&Math.abs(c.z-i.z)<1.2&&i.y>c.y-1&&i.y<c.y+2.1){fs(i),Q.mon.forEach((l,u)=>{l.vie&&Math.hypot(l.x-i.x,l.z-i.z)<2.6&&Math.abs(l.y-i.y)<3&&(wl(u,i.k),O.mode==="equipe"&&Gn()&&Jt({t:"mon",n:u,k:i.k}))}),Gn()&&Jt({t:"hit",n:i.n,x:i.x,y:i.y,z:i.z});return}}if(ye.vue===3&&i.vx<0&&i.x<Q.go.g.position.x+2.6&&ye.gap<30){i.y=Math.max(i.y,6.5),fs(i),Sl(i.k,i.x+.5,9.5,i.z*.5,1.7),ye.gap=Math.min(ye.gap+3,14),ye.choc(i.k);return}}for(let a of Q.obs)if(a.vie&&Math.abs(a.x-i.x)<1&&Math.abs(a.z-i.z)<a.w&&i.y<a.y+a.h+.2){a.vie=0,a.m.visible=!1,(a.al||[]).forEach(c=>c.visible=!1),Fe.jet(a.x,a.y+.8,a.z,18,"#cbb8c8",7,.55),fs(i);return}!i.moi&&O.mode==="duel"&&ye.et==="jeu"&&!O.fini&&Math.hypot(i.x-T.x,i.z-T.z)<1.25*(O.ech||1)&&i.y>T.y-.5&&i.y<T.y+2.2*(O.ech||1)&&(fs(i),Jt({t:"hit",n:i.n,x:i.x,y:i.y,z:i.z}),xr(i.k,i.de))}function Tl(){ds.forEach(i=>Ye.remove(i.m)),ds=[]}var ps=i=>{try{return localStorage.getItem("qc_tuto_"+i)==="1"}catch{return ps[i]}},_r=i=>{ps[i]=1;try{localStorage.setItem("qc_tuto_"+i,"1")}catch{}},Po=(i,e="")=>`<svg viewBox="0 0 60 54" aria-hidden="true" ${e}>${i}</svg>`,og=(i,e,t)=>Po(`<rect x="10" y="7" width="40" height="40" rx="7" fill="${i}" stroke="${e}" stroke-width="5"/>${t}`),GM='<path d="M30 12l4.6 9.6 10.4 1.2-7.7 7.2 2 10.4L30 35.200l-9.300 5.200 2-10.400-7.700-7.200 10.400-1.200z" fill="#fff3a0" stroke="#a04a00" stroke-width="2"/>',vr={doigts:Po('<circle cx="17" cy="30" r="14" fill="#ffffff30" stroke="#fff" stroke-width="3"/><circle cx="21" cy="26" r="7" fill="#fff"/><circle cx="46" cy="30" r="12" fill="#ff8f4a" stroke="#fff" stroke-width="3"/><path d="M46 36V24m-5 5l5-6 5 6" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>'),tourne:Po('<rect x="21" y="13" width="18" height="29" rx="4" fill="#7cc8f2" stroke="#fff" stroke-width="3"/><path d="M9 34a22 22 0 0 1 9-23m33 9a22 22 0 0 1-9 23" fill="none" stroke="#ffd257" stroke-width="4.500" stroke-linecap="round"/><path d="M11 9l9 1-3 9zM49 45l-9-1 3-9z" fill="#ffd257"/>'),geant:Po('<path d="M12 46V24q0-15 18-15t18 15v22z" fill="#7a66b8" stroke="#fff" stroke-width="3"/><circle cx="23" cy="24" r="4.500" fill="#ffd23a"/><circle cx="37" cy="24" r="4.500" fill="#ffd23a"/><path d="M19 34h22v7l-4-4-3.500 4-3.500-4-3.500 4-3.500-4-4 4z" fill="#ff7a2a"/>'),violet:og("#8a4af0","#ffcf3a",'<text x="30" y="38" text-anchor="middle" font-family="Titre,sans-serif" font-size="30" fill="#fff">?</text>'),or:og("#ff9a1a","#4fd85a",GM),arbre:Po('<path d="M27 50l1-20h5l2 20z" fill="#7a5a86" stroke="#fff" stroke-width="2"/><circle cx="19" cy="23" r="11" fill="#ff7ad0"/><circle cx="41" cy="23" r="11" fill="#b48cff"/><circle cx="30" cy="15" r="13" fill="#ff9ae0"/><path d="M15 33v7m30-7v7" stroke="#4ff5e0" stroke-width="3" stroke-linecap="round"/>'),coupe:Po('<path d="M18 9h24v12q0 13-12 13T18 21z" fill="#ffd23a" stroke="#fff" stroke-width="3"/><path d="M18 13H9q0 13 11 13m22-13h9q0 13-11 13" fill="none" stroke="#ffd23a" stroke-width="4"/><path d="M30 34v7m-10 5h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')},El={normal:{t:"TON BUT",l:[[vr.doigts,"AVANCE ET SAUTE","Pouce gauche : bouger. Bouton orange : sauter."],[vr.tourne,"L\u2019\xC9CRAN TOURNE","4 vues \xE0 traverser jusqu\u2019au grand arbre rose."],[vr.geant,"\xC0 LA FIN, COURS !","Un g\xE9ant de pierre te poursuit."]],p:"Si tu tombes, l\u2019oiseau te rattrape."},folie:{t:"LES CAISSES",l:[[vr.violet,"CAISSE VIOLETTE","Un pouvoir \xE0 lancer. Appuie sur le bouton violet."],[vr.or,"CAISSE DOR\xC9E","Un pouvoir pour toi. Il part tout seul."],[vr.arbre,"D\xC9GOMME LES MONSTRES","Et va jusqu\u2019au grand arbre rose."]],p:"Ton pouvoir dure 25 secondes. Apr\xE8s, trouve une autre caisse."}};El.potes={t:"AVEC TES POTES",l:[El.folie.l[0],El.folie.l[1],[vr.coupe,"LE PREMIER ARRIV\xC9 GAGNE","En \xE9quipe, vous avancez tous ensemble."]],p:"Les attaques entre joueurs ne font jamais perdre de c\u0153ur."};function Hs(i,e,t){if(!t&&ps(i)){e();return}let n=El[i],s=Z("tuto");s.innerHTML="";let r=document.createElement("div");r.className="tu",r.innerHTML=`<h2>${n.t}</h2><ol>${n.l.map(a=>`<li>${a[0]}<div><b>${a[1]}</b><span>${a[2]}</span></div></li>`).join("")}</ol><p>${n.p}</p>`;let o=document.createElement("button");o.type="button",o.className="gr",o.textContent=t==="suite"?"SUITE":t?"COMPRIS":"C\u2019EST PARTI !",o.onclick=()=>{s.hidden=!0,_r(i),e()},r.append(o),s.append(r),s.hidden=!1}function cg(){Hs("normal",()=>Hs("potes",()=>{},"fin"),"suite")}var Gs={},ag="";function lg(){let i=Z("cons"),e="";if(ye.et==="jeu"&&O.dep<=0&&!O.gal&&!ye.cd&&!ye.rot){let t=O.on;Math.abs($t.x)>.3&&(Gs.bouge=1),T.vy>5&&(Gs.saut=1),ye.vue===0&&(!Gs.bouge&&!ps("bouge")?e="\u{1F448} POUCE GAUCHE : AVANCE":!Gs.saut&&!ps("saut")?e="BOUTON ORANGE : SAUTE \u{1F449}":t&&!ps("caisse")&&!O.pv&&!O.soi?e="SAUTE DANS UNE CAISSE":!t&&!ps("monstre")&&(Q.mon.find(s=>s.vie&&s.x>T.x&&s.x-T.x<7&&Math.abs(s.y-T.y)<2)&&(e="SAUTE SUR LE MONSTRE !"),Q.mon.some(s=>!s.vie)&&_r("monstre")),!e&&!ps("plane")&&T.x>49&&T.x<61&&(e="SAUTE ET GARDE LE DOIGT APPUY\xC9 : TU PLANES",Gs.pl=1),Gs.pl&&T.x>61.5&&T.sol&&_r("plane")),Gs.bouge&&_r("bouge"),Gs.saut&&_r("saut"),t&&(O.pv||O.soi)&&_r("caisse"),t&&!e&&O.pv&&!ps("lance")&&(e="BOUTON VIOLET : LANCE !"),t&&O.pv&&O.re>.5&&_r("lance")}e!==ag&&(ag=e,i.textContent=e,i.className=e?"on":"")}var O={on:0,mode:"normal",dep:0,ef:"",eft:0,soi:"",soit:0,pv:null,re:0,touche:0,evt:"",evtt:0,t:0,fini:0},bt={feu:{n:"Boule de feu",e:"\u{1F525}",c:"#ff7a1a",a:2.8,q:"t\u2019a mis le feu aux fesses"},glace:{n:"\xC9toile de glace",e:"\u2744\uFE0F",c:"#7fdcff",a:2.4,q:"t\u2019a gel\xE9 sur place"},poule:{n:"\u0152uf magique",e:"\u{1F414}",c:"#fff0d0",a:5,q:"t\u2019a chang\xE9 en poule"},mini:{n:"Rayon minuscule",e:"\u{1F41C}",c:"#c060ff",a:6,q:"t\u2019a rendu minuscule"},levit:{n:"Bulle",e:"\u{1FAE7}",c:"#a8e8ff",a:3.2,q:"t\u2019a mis dans une bulle"},banane:{n:"Banane",e:"\u{1F34C}",c:"#ffe23a",a:1.4,q:"t\u2019a fait glisser"},geant:{n:"G\xE9ant",e:"\u{1F996}",c:"#a0ff6a",a:7},invin:{n:"Invincible",e:"\u2B50",c:"#ffe04a",a:8},turbo:{n:"Prout turbo",e:"\u{1F4A8}",c:"#c8ff7a",a:3.5},echange:{n:"\xC9change",e:"\u{1F500}",c:"#4affb0",a:0},ecrase:{n:"\xC9cras\xE9",e:"\u{1F9B6}",c:"#c0ff9a",a:2,q:"t\u2019a \xE9cras\xE9 comme une cr\xEApe"}},Qf={feu:["Rebondit, explose et met le feu aux fesses.",[150,20,0],[255,150,30]],glace:["Glisse sur le sol et enferme dans un gla\xE7on.",[40,110,170],[205,242,255]],poule:["Explose en poussins et transforme en poule.",[175,160,150],[255,255,250]],mini:["Rend minuscule. Il suffit alors de marcher dessus !",[80,20,130],[205,120,255]],levit:["Enferme dans une bulle qui flotte en l\u2019air.",[60,110,160],[190,235,255]],banane:["Fait glisser sur le dos. Si tu rates, elle reste par terre.",[150,100,0],[255,226,60]],geant:["Tu deviens \xE9norme et tu \xE9crases tout.",[20,80,20],[125,222,70]],invin:["Rien ne t\u2019arr\xEAte : tu brilles et tu renverses tout.",[190,120,0],[255,240,130]],turbo:["Tu fonces dans un nuage vert.",[70,90,10],[196,245,90]],echange:["Tu prends la place du premier ! (affrontement)",[10,90,60],[110,255,180]]},Fo=["feu","glace","poule","mini","levit","banane"],ed=["geant","invin","turbo"],td=[["lune","GRAVIT\xC9 DE LUNE","Tu sautes super haut !"],["tetes","GROSSES T\xCATES","Tr\xE8s s\xE9rieux comme jeu."],["tramp","SOL TRAMPOLINE","Boing ! Boing !"],["mini","TOUT PETITS","Mais o\xF9 es-tu ?"],["pluie","PLUIE DE POULES","Cot cot codec !"]],Pl=["#ff7a58","#46beff","#78ffcd","#b48cff","#ffd85a"],Mt={},br=null,Uo,gg,Rl,bi={},Fi=[],Na=[],No=1,Kf=0,En=[],Ui=null,Da=0,Mr,Xs,Ua,Jf=()=>{No=No+1831565813>>>0;let i=Math.imul(No^No>>>15,No|1);return i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296},fn={},Mi,$f;var Lo,hg=1;function HM(i){let e=new D;i.updateWorldMatrix(!0,!0),i.getObjectByName("head").getWorldPosition(e);let n=new D;i.getWorldPosition(n);let s=i.getWorldScale(new D).y;hg=(1.75-(e.y-n.y))/s,Mi=gn(new sn({vertexColors:!0,side:Wt})),$f=new Gt({vertexColors:!0,transparent:!0,opacity:.62,side:Wt,depthWrite:!1}),Lo=new Gt({vertexColors:!0});let r=hg,o=()=>new ct,a=k("#ffffff"),c;c=o();for(let l=0;l<9;l++){let u=l/9*6.283,h=l%2?.62:.95;c.add(new mt(.13,h,5),W(Math.cos(u)*.52,r+h*.32,Math.sin(u)*.52,1,1,1,Math.sin(u)*.35,0,-Math.cos(u)*.35),l%2?k("#7fdcff"):k("#e6fbff"))}c.add(new Pt(.53,.1,6,18).rotateX(1.57),W(0,r-.02,0),k("#58c4f5"));for(let l of[-1,1])c.add(new mt(.06,.4,5),W(l*.35,r*.32,.62,1,1,1,3.14),k("#d8f6ff"));fn.glace=[c.geo(),Mi],c=o();for(let l=0;l<13;l++){let u=l*2.4,h=.11+Math.sqrt(l)*.13,f=1.35-h*1.25;c.add(new mt(.24,f,6),W(Math.cos(u)*h,r+f*.36,Math.sin(u)*h,1,1,1,Math.sin(u)*h*.55,0,-Math.cos(u)*h*.55),(d,g)=>k(["#ff3a10","#ff7a10","#ffb020"][l%3]).lerp(k("#fff08a"),ft(.5-g)))}fn.feu=[c.geo(),Lo],c=o();for(let l=0;l<4;l++)c.add(new We(.2,10,8),W(0,r+.12-Math.abs(l-1.3)*.07,.42-l*.26,.55,1.25,1),k("#ff3a3a"));c.add(new mt(.17,.5,8),W(0,r*.42,.88,1,.9,1,1.57),k("#ffae1a")),c.add(new We(.1,8,6),W(0,r*.22,.75,.8,1.6,.8),k("#ff3a3a"));for(let l=0;l<5;l++)c.add(new We(1,8,6),W((l-2)*.2,-.5+(2-Math.abs(l-2))*.16,-.75,.13,.5,.1,-.75,0,(2-l)*.28),l%2?a:k("#ffe9d8"));fn.poule=[zn(c.geo()),Mi],c=o();for(let l=0;l<7;l++)c.add(new Pt(.32+l*.11,.05,4,18,5.3).rotateX(1.57),W(Math.sin(l)*.08,r+.1+l*.17,Math.cos(l*2)*.08,1,1,1,.08,l*1.1,.06),l%2?a:k("#a9bcff"));fn.tornade=[c.geo(),$f],c=o();for(let l=0;l<3;l++)c.add(new Pt(.62,.16,7,14,2.1),W((l-1)*.36,r-.12,0,1,1,1,0,1.57+(l-1)*.45,.52),l===1?k("#ffe23a"):k("#ffd21a"));c.add(new Nt(.09,.13,.34,6),W(0,r+.62,0),k("#7a5a1a")),fn.banane=[zn(c.geo()),Mi],c=o();for(let l of[0,3.14])c.add(new Pt(1.05,.09,5,20,2.4).rotateX(1.57),W(0,-.1,0,1,1,1,0,l),k("#4affb0")),c.add(new mt(.26,.5,6),W(Math.cos(l+.25)*1.05,-.1,-Math.sin(l+.25)*1.05,1,1,1,0,l+.1,0).multiply(new De().makeRotationX(1.57)),k("#d0ffe8"));fn.echange=[c.geo(),Lo],c=o();for(let l=0;l<5;l++)c.add(new mt(.2-Math.abs(l-1)*.02,.52,4),W(0,r+.1-l*l*.1,.28-l*.27,1,1,.7,-l*.42),k("#ffe04a"));for(let l of[-1,1])c.add(new We(.2,10,8),W(l*.36,r-.06,.42),a),c.add(new We(.1,8,6),W(l*.37,r-.03,.58),k("#1a2a10"));for(let l=0;l<5;l++)c.add(new mt(.08,.22,4),W((l-2)*.19,r*.72,.68-Math.abs(l-2)*.05,1,1,1,3.14),a);c.add(new mt(.3,1.3,6),W(0,-.95,-.95,1,1,1,-2),k("#7fdc4a")),fn.geant=[c.geo(),Mi],c=o();for(let l of[-1,1])c.add(new Nt(.19,.19,.75,10),W(l*.25,-.35,-.62),k("#e8f0d8")),c.add(new We(.19,10,6),W(l*.25,.03,-.62),k("#ff5a4a")),c.add(new Nt(.13,.22,.22,8),W(l*.25,-.82,-.62),k("#5a6a4a"));for(let l of[-1,1])c.add(new Pt(.24,.06,6,14),W(l*.26,r*.5,.72),k("#3a4a2a"));c.add(new Pt(.66,.05,5,20).rotateX(1.57),W(0,r*.5,0),k("#3a4a2a")),fn.turbo=[c.geo(),Mi],c=o();for(let l=0;l<4;l++){let u=l*1.57;c.add(new yi(.15),W(Math.cos(u)*.75,r+.25,Math.sin(u)*.75),l%2?k("#ffe04a"):a)}c.add(new Pt(.75,.035,4,24).rotateX(1.57),W(0,r+.25,0),k("#ff9af0")),fn.envers=[c.geo(),Lo],c=o(),c.add(new We(.5,14,8,0,6.3,0,1.5),W(0,r-.2,0,1.05,.75,1.05),(l,u,h)=>Math.floor((Math.atan2(h,l)+3.15)/1.05)%2?k("#c060ff"):k("#fff0ff"));for(let l of[-1,1])c.add(new Nt(.03,.03,.6,5),W(l*.25,r+.4,.1,1,1,1,0,0,-l*.45),k("#5a2a8a")),c.add(new We(.12,8,6),W(l*.39,r+.7,.1),k("#ffe04a"));c.add(new Nt(.04,.04,.35,5),W(0,r+.3,0),a);for(let l=0;l<3;l++)c.add(new xt(.75,.05,.17),W(Math.cos(l*2.09)*.33,r+.48,-Math.sin(l*2.09)*.33,1,1,1,.25,l*2.09),k(["#ff5a7a","#ffe04a","#5fd8ff"][l]));fn.mini=[c.geo(),Mi],c=o(),c.add(new Pt(.5,.07,6,20).rotateX(1.57),W(0,r+.3,0),a);for(let l=0;l<6;l++){let u=l*1.05;c.add(new We(.17+l%2*.08,12,8),W(Math.cos(u)*.5,r+.32,Math.sin(u)*.5),l%2?k("#a8e8ff"):k("#ffc8f4"))}fn.levit=[zn(c.geo()),Mi],c=o();for(let l=0;l<5;l++){let u=l/5*6.283,h=Math.cos(u)*.52,f=Math.sin(u)*.52;for(let d=0;d<5;d++){let g=d/5*6.283+1.57;c.add(new mt(.09,.3,4),W(h+Math.cos(g)*.13*-Math.sin(u),r+.3+Math.sin(g)*.13,f+Math.cos(g)*.13*Math.cos(u),1,1,1,0,-u+1.57,g-1.57),k("#ffe04a"))}c.add(new We(.12,8,6),W(h,r+.3,f),k("#fff6b0"))}c.add(new Pt(.5,.08,6,20).rotateX(1.57),W(0,r+.08,0),k("#ffc21a")),fn.invin=[c.geo(),Lo],c=o();for(let l=0;l<11;l++)c.add(new Pt(.35+l*.13,.075,4,22,5.4).rotateX(1.57),W(Math.sin(l*1.3)*.1,l*.31,Math.cos(l*1.7)*.1,1,1,1,.05,l*.9,.05),l%2?a:k("#9fb4ff"));fn.tour=[c.geo(),$f],c=o();for(let l=0;l<9;l++){let u=l*2.4,h=.12+Math.sqrt(l)*.1,f=1.2-h;c.add(new mt(.22,f,6),W(Math.cos(u)*h,f*.4,Math.sin(u)*h),(d,g)=>k(["#ff3a10","#ff8a10","#ffc020"][l%3]).lerp(k("#fff6a0"),ft(.5-g)))}fn.flamme=[c.geo(),Lo],c=o();for(let l=0;l<11;l++){let u=l/10;c.add(new ln(.3+u*.42,1),W(Math.sin(l*2.2)*(.15+u*.5),.75+Math.cos(l*1.7)*(.1+u*.4),-.7-u*2.3),k(["#a8e84a","#c8f56a","#8fd63a"][l%3]))}fn.nuage=[zn(c.geo()),Mi],c=o(),c.add(new ln(.55,1),W(0,0,0),k("#c8f2ff"));for(let l=0;l<10;l++){let u=l*2.4,h=1-l/4.5,f=Math.sqrt(Math.max(0,1-h*h));c.add(new mt(.12,.5,4),W(Math.cos(u)*f*.55,h*.55,Math.sin(u)*f*.55,1,1,1,Math.sin(u)*1.5,0,-Math.cos(u)*1.5),a)}fn.boule=[c.geo(),Mi]}var yr=i=>{let e=new Re(...fn[i]);return e.castShadow=fn[i][1]===Mi,e};function Cl(i,e){if(i.ck===e)return;i.ck=e,i.cm&&(i.cm.parent.remove(i.cm),i.cm=null),e&&fn[e]&&(i.cm=yr(e),i.tete.add(i.cm));let t=e?za("p_"+e,{a:Qf[e][1],b:Qf[e][2]}):i.base();i.g.traverse(n=>{n.isSkinnedMesh&&(n.material.map=t,n.material.emissiveMap=t)})}function ug(i,e,t,n,s,r){if(i.cm){let o=i.cm;if(o.rotation.y=t==="invin"||t==="levit"?s*4:0,t==="feu"?o.scale.set(1+.1*Math.sin(s*19),1+.22*Math.sin(s*23),1+.1*Math.cos(s*17)):t==="levit"&&o.scale.setScalar(1+.08*Math.sin(s*5)),Math.random()<.16){let a=e.position;Fe.jet(a.x+(Math.random()-.5)*1.1,a.y+1.4*r+Math.random()*.7,a.z+(Math.random()-.5)*1.1,1,bt[t].c,1.2,.5,t==="glace"?3:-2,.7)}}if(i.to||(i.to=yr("tour"),i.fl=yr("flamme"),e.add(i.to,i.fl),i.et=yr("envers"),i.nu=yr("nuage"),i.ec2=yr("echange"),e.add(i.et,i.nu,i.ec2)),i.nu.visible=i.soi()==="turbo",i.nu.visible&&(i.nu.rotation.y=i.rot(),i.nu.scale.set(1+.12*Math.sin(s*15),1+.12*Math.cos(s*18),1+.2*Math.sin(s*11))),i.ec2.visible=n==="echange",i.ec2.position.y=1,i.ec2.rotation.y=s*12,i.ec2.scale.setScalar(1.3),i.bu||(i.bu=La(1.35),i.bu.position.y=1,e.add(i.bu)),i.to.visible=!1,i.bu.visible=n==="levit",i.soi()==="invin"){let o=e.position,a=["#ff5a6a","#ffd23a","#6fe85a","#5fc8ff","#c07aff"];for(let c=0;c<2;c++)Fe.jet(o.x+(Math.random()-.5)*1.2,o.y+Math.random()*2,o.z+(Math.random()-.5)*1.2,1,a[Math.floor(Math.random()*5)],1.6,.75,-1,.6);i.g.traverse(c=>{c.isSkinnedMesh&&(c.material.color.setHSL(s*1.6%1,.85,.68),i.arc=1)})}else i.arc&&(i.arc=0,i.g.traverse(o=>{o.isSkinnedMesh&&o.material.color.set("#fff")}));if(i.fl.visible=n==="feu",i.fl.visible){let o=i.rot();i.fl.position.set(-Math.sin(o)*.45,.45,-Math.cos(o)*.45),i.fl.scale.set(1+.15*Math.sin(s*21),1.1+.3*Math.sin(s*27),1+.15*Math.cos(s*19))}i.et.visible=n==="banane"||n==="ecrase"||n==="mini",i.et.position.y=n==="ecrase"?-.6:-.1,i.et.rotation.y=s*7}function od(i,e){br=i,i.hero.traverse(a=>{a.isSkinnedMesh&&(a.t0=a.material.map)});let t=new ct,n=k("#ffffff"),s=k("#ff4a4a"),r=k("#ffb02a");t.add(new We(.5,14,10),W(0,.62,0,.95,.9,1.15),(a,c)=>n.clone().multiplyScalar(.86+ft(c+.4)*.2)),t.add(new We(.27,12,9),W(0,1.16,.38),n),t.add(new mt(.09,.26,6),W(0,1.12,.74,1,1,1,1.57),r);for(let a=0;a<3;a++)t.add(new We(.1,8,6),W(0,1.42-Math.abs(a-1)*.06,.5-a*.13),s);t.add(new We(.07,7,5),W(0,.97,.62,1,1.5,1),s);for(let a of[-1,1])t.add(new We(.05,7,5),W(a*.16,1.22,.58),k("#1a1420")),t.add(new We(.3,10,7),W(a*.47,.68,-.02,.3,.75,1.05),k("#f0ece4")),t.add(new Nt(.035,.035,.3,5),W(a*.17,.12,0),r),t.add(new xt(.17,.04,.24),W(a*.17,.02,.07),r);for(let a=0;a<3;a++)t.add(new mt(.13,.55,5),W((a-1)*.14,.98,-.62,1,1,.5,-.75,0,(1-a)*.3),n);Uo=zn(t.geo()),bi.p=Ao();let o=new ct;o.add(new Pt(.42,.13,7,12,2.5),W(0,.05,0,1,1,1,.25,0,.3),k("#ffe04a")),o.add(new We(.09,6,5),W(.4,.17,.06),k("#6a4a1a")),gg=zn(o.geo()),Rl=new xt(1.35,2.05,1.35),bi.g=gn(new sn({color:k("#9fe8ff"),transparent:!0,opacity:.55,emissive:k("#3fb0e0"),emissiveIntensity:.35}),1.6),Mr=new Re(Rl,bi.g),Xs=new Re(Uo,bi.p),Xs.castShadow=!0;for(let a of[Mr,Xs])a.visible=!1,Ye.add(a);Ua=e.getObjectByName("head"),Ui=new Di(Uo,bi.p,44),Ui.frustumCulled=!1,Ui.visible=!1,Ye.add(Ui),HM(e),ig(),Oi={g:e,tete:Ua,ck:"",base:()=>Il<0?e.children[0]&&WM():za(Il),rot:()=>T.r,soi:()=>O.soi},Ws=new Yt,Ye.add(Ws)}var Oi=null,Ws=null,Oo=[],WM=()=>{let i=null;return br.hero.traverse(e=>{e.isMesh&&e.t0&&(i=i||e.t0)}),i};function XM(i,e){let t=document.createElement("canvas");t.width=384,t.height=72;let n=t.getContext("2d");n.font="30px Titre,sans-serif";let s=Math.min(376,n.measureText(i).width+34);n.fillStyle=e,n.beginPath(),n.roundRect(192-s/2,8,s,54,18),n.fill(),n.fillStyle="#10204a",n.textAlign="center",n.textBaseline="middle",n.fillText(i,192,37,350);let r=new da(new mo({map:new is(t),depthTest:!1,transparent:!0}));return r.scale.set(4.3,.81,1),r.position.y=2.5,r.renderOrder=20,r}function qM(i,e){let t=_l(br.hero),n=za(i.c);t.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),h.material.map=n,h.material.emissiveMap=n,h.material.color.set("#fff"),i.c===5&&h.material.color.set("#ffd0f0"),gn(h.material,.8),h.castShadow=!0,h.frustumCulled=!1)});let s=new Yt,r=new Yt;r.add(t),s.add(r);let o=XM(i.n,Pl[e]);s.add(o);let a=new Re(Rl,bi.g),c=new Re(Uo,bi.p);a.position.y=1,a.visible=c.visible=!1,c.castShadow=!0,s.add(a,c),Ye.add(s);let l=new dr(t),u={};for(let h of["Running_A","Idle_A","Jump_Idle"])u[h]=l.clipAction(br.clips[h]);return u.Lance=l.clipAction(br.clips.Lance),u.Lance.setLoop(pr),u.Idle_A.play(),{j:i,k:e,G:s,co:r,g:t,e:o,gl:a,po:c,mx:l,an:u,cur:"Idle_A",tete:t.getObjectByName("head"),ck:"",base:()=>n,pv:"",rot(){return this.r},soi(){return this.so},x:0,y:0,z:0,r:0,vx:0,vy:0,vz:0,q:performance.now(),v:0,ef:"",so:"",vu:0}}var Il=-1;function fg(i){if(Oi&&Cl(Oi,""),i<0&&Il<0)return;Il=i;let e=za(i<0?Ge.c:i);br&&br.hero.traverse(t=>{if(t.isMesh){let n=i<0?t.t0:e;t.material.map=n,t.material.emissiveMap=n}})}function nd(){for(let i in Mt)Ye.remove(Mt[i].G),Mt[i].e.material.map.dispose();Mt={},Fi.forEach(i=>Ye.remove(i.m)),Fi=[],Tl(),Oo.forEach(i=>Ye.remove(i.m)),Oo=[]}function Ba(i,e){nd(),Object.assign(O,{on:i!=="normal"?1:0,mode:i,dep:i==="duel"||i==="equipe"?3.2:0,ef:"",eft:0,soi:"",soit:0,re:2.5,touche:0,evt:"",evtt:0,t:0,fini:0}),En=[],No=(e||Math.random()*1e9)>>>0,Na=[];let t=11+Jf()*5,n=-1;for(let r=0;r<24;r++){let o=Math.floor(Jf()*td.length);o===n&&(o=(o+1)%td.length),n=o,Na.push([t,o]),t+=16+Jf()*7}if(O.pv=null,ie.on&&O.dep){let r=new Set;ie.js.forEach((o,a)=>{let c=o.c;for(let l=0;r.has(c);l++)c=l;r.add(c),o.id!==ie.id?Mt[o.id]=qM({...o,c},a):fg(c)})}else fg(-1);let s=i==="duel"||i==="equipe";Z("piste").hidden=!s,Mg(),Mr.visible=Xs.visible=Ui.visible=!1,Z("pv").hidden=!O.on,O.gr=(e||Math.floor(Math.random()*1e6))%1e6,JM(O.on),Ll()}var Gn=()=>ie.on&&(O.mode==="duel"||O.mode==="equipe"),ad=25,YM=1.2,Fa=[],xg,_g,vg,yg=[],id=[];function jM(){id.length||([0,1].forEach(i=>{let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(t.lineJoin="round",t.lineWidth=16,i){t.beginPath();for(let n=0;n<10;n++){let s=n*Math.PI/5-1.571,r=n%2?23:54;t[n?"lineTo":"moveTo"](64+Math.cos(s)*r,68+Math.sin(s)*r)}t.closePath(),t.strokeStyle="#a04a00",t.fillStyle="#fff3a0",t.stroke(),t.fill()}else t.font="112px Titre,sans-serif",t.textAlign="center",t.textBaseline="middle",t.strokeStyle="#3a1a90",t.fillStyle="#fff",t.strokeText("?",64,70),t.fillText("?",64,70);id.push(new mo({map:new is(e),transparent:!0,depthWrite:!1})),yg.push(gn(new sn({color:k(i?"#ffb01a":"#9a5cff"),transparent:!0,opacity:.62,emissive:k(i?"#ff8a00":"#7a3ff0"),emissiveIntensity:.35,depthWrite:!1}),1.8))}),[xg,_g]=["#ffcf3a","#4fd85a"].map(i=>{let e=new ct,t=k("#ffffff"),n=k(i),s=.58;for(let r of[-s,s])for(let o of[-s,s]){e.add(new xt(1.3,.14,.14),W(0,r,o),n),e.add(new xt(.14,1.3,.14),W(r,0,o),n),e.add(new xt(.14,.14,1.3),W(r,o,0),n);for(let a of[-s,s])e.add(new xt(.25,.25,.25),W(r,o,a),t)}return e.geo()}),vg=gn(new sn({vertexColors:!0})))}function ZM(){jM(),[[3.6,0,0],[12.4,0,0],[22.4,1.2,1],[34.5,4.3,0],[45,5,1],[63.4,2,0],[69.6,2,0],[83,4,1]].forEach(([e,t,n])=>Do(e,t+2.9,0,n));let i=(e,t,n)=>{let s=Q.gri[e],r=c=>[0,1,2].every(l=>s[c]&&s[c][0]&&s[c][1]&&s[c][2]&&!s[c][l].c)&&!Q.obs.some(l=>l.s===e&&Math.abs(l.x-(t+(c+.5)*Kt))<Kt*.9)&&!Q.mon.some(l=>l.s===e&&Math.abs(l.x0-(t+(c+.5)*Kt))<Kt*.9),o=-9,a=0;for(let c of n){let l=null;for(let u=0;u<8&&l===null;u++)for(let h of[c+u,c-u])if(h>o+5&&r(h)&&r(h+1)){l=h;break}if(l!==null){o=l;for(let u=0;u<3;u++)Do(t+(l+.5)*Kt,5.15,(u-1)*Ln,u===a%3?1:0);a++}}};i(2,hs,[3,18,33,48]);for(let e=0;e<3;e++)Do(Ue-3,5.15,(e-1)*3,e===2?1:0);Do(Ue+10,5.15,0,0),Do(Ue+2,5.15,-6,1),Do(Ue+22,5.15,-2,0),i(4,$n,[4,19,34,49])}var KM=new xt(1.1,1.1,1.1);function Do(i,e,t,n){let s={x:i,y:e,z:t,q:n,t:0,m:new Yt,f:new Re(n?_g:xg,vg),c:new Re(KM,yg[n])},r=new da(id[n]);r.scale.setScalar(1.02),r.renderOrder=6,s.f.castShadow=!0,s.m.add(s.f,s.c,r),s.m.position.set(i,e,t),Ye.add(s.m),Fa.push(s)}function JM(i){i&&!Fa.length&&ZM();for(let e of Fa)e.t=0,e.m.visible=!1}function $M(i){let e=wt.t.value;for(let t of Fa){t.t>0&&(t.t-=i);let n=O.on&&t.t<=0&&Math.abs(t.x-T.x)<62;if(t.m.visible=n,!n)continue;let s=t.y+Math.sin(e*2.6+t.x)*.1;t.m.position.y=s,t.f.rotation.y=t.c.rotation.y=Math.sin(e*1.1+t.x)*.35,t.m.scale.setScalar(Math.min(1,(t.m.scale.x||1)+i*4)),!(ye.et!=="jeu"||O.dep>0||O.fini||O.ef==="poule"||Math.abs(t.x-T.x)>1||Math.abs(t.z-T.z)>1.05||T.y>s+.75||T.y+1.85*(O.ech||1)<s-.6)&&(t.t=7,t.m.scale.setScalar(.05),Fe.jet(t.x,s,t.z,16,t.q?"#ffd23a":"#9a5cff",8,.45),T.vy>0&&ye.vue===0&&(T.vy=Math.min(T.vy,2)),t.q?cd():QM())}}function QM(i){i=i||Fo.filter(e=>e!==O.pv)[Math.floor(Math.random()*(O.pv?5:6))],O.pv=i,O.vie=ad,O.re=.2,ze("bouton"),Ll(),Xt(bt[i].e+" "+bt[i].n+" : appuie pour lancer !","rose",2300)}function eb(){let i=null;for(let e in Mt){let t=Mt[e];t.vu&&!t.fin&&t.x>T.x+3&&t.x<Zt-20&&(!i||t.x>i.x)&&(i=t)}return i}function cd(i){let e=O.mode==="duel"?eb():null,t=e?[...ed,"echange","echange"]:ed;i=i||t[Math.floor(Math.random()*t.length)],i==="echange"&&!e&&(i="invin");let n=bt[i];if(O.ef="",O.eft=0,Fe.jet(T.x,T.y+1.2,T.z,26,n.c,7,.6),Xt(n.e+" "+n.n+" !","rose",1700),i==="echange"){Jt({t:"pv",a:e.j.id,k:i,x:T.x,y:T.y,z:T.z});let s=[e.v,e.x,e.y+.6,e.z];sd(T,e,n.c),Sl("levit",T.x,T.y+1,T.z),ye.sauter(...s),ze("vire"),Xt("\u{1F500} Tu prends la place de "+e.j.n+" !","rose",2e3);return}O.soi=i,O.soit=n.a,ye.bat=.6,ze({turbo:"prout",invin:"etoile",geant:"cri"}[i])}function ms(){let i=Z("pv"),e=Math.max(0,Math.ceil(O.vie/ad*60)),t=O.re>.15?1:0;e!==ms.v&&(ms.v=e,i.style.setProperty("--v",e/60*360+"deg")),t!==ms.r&&(ms.r=t,i.classList.toggle("vide",t>0),i.lastChild.textContent=O.pv?bt[O.pv].n:"")}function Ll(){ms.v=ms.r=-1,Z("pv").style.setProperty("--v","0deg");let i=Z("pv");i.classList.toggle("vide",!O.pv),i.firstChild.textContent=O.pv?bt[O.pv].e:"\u{1F4E6}",i.lastChild.textContent=O.pv?bt[O.pv].n:"Prends une caisse",O.pv&&ms()}function Dl(){!O.on||!O.pv||O.re>0||O.dep>0||O.fini||O.ef==="glace"||O.ef==="levit"||O.ef==="poule"||ye.et!=="jeu"||(O.re=YM,Yf(O.pv),ms())}function sd(i,e,t){for(let n=0;n<26;n++){let s=n/25;Fe.jet(at(i.x,e.x,s),at(i.y,e.y,s)+1+Math.sin(s*3.14)*2,at(i.z,e.z,s),1,t,1.2,.7,1,.4+s*.5)}}function Zf(i,e,t,n,s,r,o){let a=new Re(Uo,bi.p);a.position.set(e,t,n),a.scale.setScalar(.34),Ye.add(a),Fi.push({m:a,v:r,vx:s,vz:o,t:1.5,po:1})}function wl(i,e){let t=Q.mon[i];if(!t||!t.vie)return;t.vie=0,t.w=.25;let n=e&&bt[e]?bt[e].c:"#a07aff";if(Fe.jet(t.x,t.y+.7,t.z,18,n,7,.55),e==="glace"||e==="levit"||e==="feu"||e==="mini"||e==="banane"){t.vie=0,t.w=0,t.m.visible=!1;let s=new Yt,r=new Re(t.m.geometry,t.m.material);if(r.rotation.y=t.m.rotation.y,s.add(r),e==="glace"){let o=new Re(Rl,bi.g);o.position.y=.85,o.scale.set(1.35,.95,1.35),s.add(o)}else if(e==="feu"){let o=yr("flamme");o.position.y=.5,o.scale.setScalar(1.35),s.add(o),s.b=o}else if(e==="levit"){let o=La(1.25);o.position.y=.7,s.add(o)}s.position.set(t.x,t.y+(t.j?.4:0),t.z),Ye.add(s),Oo.push({m:s,k:e,t:e==="levit"?2.6:1.5,x:t.x,y:s.position.y,z:t.z})}if(e==="poule"){t.m.visible=!1,t.w=0;let s=new Re(Uo,bi.p);s.position.set(t.x,t.y,t.z),Ye.add(s),Fi.push({m:s,v:5+Math.random()*3,t:2.6,po:1})}e&&Math.abs(t.x-T.x)<30&&ze(e==="poule"?"cot":"pop")}function Al(i){let e=new Re(gg,bi.p);e.position.set(i.x,i.y+.1,i.z),e.castShadow=!0,Ye.add(e),Fi.push({...i,m:e,t:22})}function xr(i,e){if(O.fini||ye.et!=="jeu")return;let t=bt[i];if(O.soi==="geant"||O.soi==="invin"){Xt(bt[O.soi].e+" M\xEAme pas mal !","rose",1200);return}O.ef=i,O.eft=t.a,O.touche=t.a+2.5,ye.bat=.45,Fe.jet(T.x,T.y+1,T.z,26,t.c,6,.6),ze({glace:"gel",feu:"aie",poule:"cot",banane:"glisse",mini:"rayon",levit:"bulle"}[i]||"boum"),i==="levit"&&(O.ly=T.y+2.6,T.sol=0),Xt(`${t.e} ${e||"Quelqu\u2019un"} ${t.q} !`,"",1900)}function ld(i,e,t){if(!O.on)return[i,e];let n=wt.t.value;if(O.ef==="glace"||O.ef==="levit")return t&&(O.eft-=.35),[0,0];if(O.ef==="banane")return[Math.sin(n*13)*.8,Math.cos(n*13)*.8];if(O.ef==="feu"){let s=Math.sin(n*9)*.55;return ye.vue===0&&!ye.oeil?[i||1,0]:[ft(i+s,-1,1),ye.vue===2?ft(e+Math.cos(n*7)*.5,-1,1):e]}return[i,e]}var hd=()=>O.on?O.ef==="glace"||O.ef==="levit"?0:O.ef==="mini"?.75:(O.ef==="feu"?1.4:O.ef==="poule"||O.ef==="banane"?.8:O.ef==="ecrase"?.6:1)*(O.soi==="turbo"?1.65:O.soi==="geant"?1.08:O.soi==="invin"?1.25:1):1,ud=()=>O.on?(O.evt==="lune"?.42:1)*(O.ef==="levit"?0:O.ef==="poule"?.5:1):1,Nl=()=>O.on&&(O.soi==="geant"||O.soi==="turbo"||O.soi==="invin"||O.ef==="levit");function fd(i,e){return!O.on||O.ef==="glace"||O.ef==="levit"?0:O.ef==="poule"&&i?6.4:e&&O.ef==="feu"?ye.vue===2?5.5:8:e&&O.evt==="tramp"?ye.vue===2?7.5:12.5:0}var dg=new De,tb=new D,nb=new D,ib=new nn,pg=new _n;function dd(i,e){let t=wt.t.value,n=Gn();if(O.on&&ye.et==="jeu"&&O.dep<=0){if(O.t+=i,O.touche-=i,O.eft>0&&(O.eft-=i,O.eft<=0&&(O.ef==="glace"&&(Fe.jet(T.x,T.y+1,T.z,26,"#bff2ff",8,.5),ze("brise")),O.ef==="levit"&&(Fe.jet(T.x,T.y+1,T.z,22,"#c8f0ff",7,.4),ze("pop"),T.vy=0),O.ef="")),O.soit>0&&(O.soit-=i,O.soit<=0&&(O.soi="")),O.ef==="levit"&&(T.vy=(O.ly+Math.sin(t*2.4)*.35-T.y)*2.6,T.sol=0),O.pv)if(O.re-=i,O.vie-=i,O.vie<=0&&!O.soi){let s=O.pv;O.pv=null,Fe.jet(T.x,T.y+1.3,T.z,14,bt[s].c,4,.4),ze("pop"),Xt(bt[s].e+" "+bt[s].n+", c\u2019est fini ! Trouve une autre caisse.","",1900),Ll()}else ms();if(Na.length&&O.t>Na[0][0]&&!ye.cd&&!ye.rot){let s=td[Na.shift()[1]];O.evt=s[0],O.evtt=8.5,_s(s[1],s[2]),ze("bouton"),Da=0}O.evtt>0&&(O.evtt-=i,O.evtt<=0&&(O.evt=""))}{let s=O.gal?O.gal.k:O.on&&O.dep<=0&&ye.et==="jeu"&&(O.soi||O.pv)||"";Oi&&(O.on||O.gal||Oi.ck)?(Cl(Oi,O.gal&&O.gal.s&&!O.soi?"":s),Ws.position.set(T.x,T.y,T.z),Ws.visible=!0,ug(Oi,Ws,Oi.ck,O.ef,t,O.ech||1)):Ws&&(Ws.visible=!1)}O.gal&&sb(i),Fa.length&&$M(i),rg(i);for(let s of[...Oo]){s.t-=i;let r=1.5-s.t;if(s.k==="glace")s.m.position.x=s.x+Math.sin(t*46)*.05;else if(s.k==="feu")s.m.position.x=s.x+r*5,s.m.position.y=s.y+Math.abs(Math.sin(r*11))*.9,s.m.rotation.y=1.57,s.m.children[0].rotation.y=0,Math.random()<.5&&Fe.jet(s.m.position.x,s.m.position.y+1,s.z,1,"#ffb020",2,.6,-3,.5);else if(s.k==="levit")s.m.position.y=s.y+Math.min(3.4,r*2.2)+Math.sin(t*3)*.2,s.m.children[0].rotation.set(Math.sin(t*1.7)*.6,t*1.4,Math.cos(t*1.3)*.6),s.m.children[0].position.y=.1;else if(s.k==="mini"){let o=Math.max(.2,1-r*2.4);s.m.scale.setScalar(o),r>.5&&(s.m.position.x=s.x+(r-.5)*7,s.m.position.y=s.y+Math.abs(Math.sin(r*22))*.25,s.m.children[0].rotation.y=1.57)}else s.m.position.set(s.x+r*8,s.y+r*7-r*r*8,s.z),s.m.children[0].rotation.set(r*14,0,r*9),s.m.children[0].position.y=.4;s.m.b&&(s.m.b.rotation.y=t*15),s.t<=0&&(Ye.remove(s.m),Oo.splice(Oo.indexOf(s),1),s.k==="glace"?(Fe.jet(s.x,s.y+1,s.z,34,"#c8f4ff",8,.6),Math.abs(s.x-T.x)<30&&ze("brise")):Fe.jet(s.m.position.x,s.m.position.y+.5,s.z,14,bt[s.k].c,5,.45))}if(O.on||O.gal){let s=O.evt==="mini"?.52:1,r=O.soi==="geant"?2.15:O.ef==="mini"?.34:s;O.ech=at(O.ech||1,r,1-Math.exp(-i*9)),e.scale.multiplyScalar(O.ech),O.ef==="ecrase"&&(e.scale.y*=.18,e.scale.x*=1.5,e.scale.z*=1.5),O.ef==="banane"?(e.rotation.set(-1.45,t*13,0),e.position.y+=.35):e.rotation.x=0,O.gal&&O.ef==="mini"&&(e.position.y+=.55),O.ef==="levit"&&(e.rotation.set(Math.sin(t*1.6)*.55,T.r+t*.9,Math.cos(t*1.3)*.55),O.gal&&(e.position.y+=.9+Math.sin(t*2.4)*.25,Ws.position.y=e.position.y)),Ua.scale.setScalar(O.evt==="tetes"?2.7:1);let o=O.ef==="poule";o&&(e.visible=!1),Xs.visible=o,o&&(Xs.position.set(T.x,T.y,T.z),Xs.rotation.set(Math.sin(t*22)*.12,T.r,Math.sin(t*17)*.16),Xs.scale.setScalar(O.ech*1.05)),Mr.visible=O.ef==="glace",Mr.visible&&(e.visible=!0,Mr.position.set(T.x+Math.sin(t*40)*.03,T.y+1,T.z),Mr.rotation.y=T.r),O.ef==="feu"&&Fe.jet(T.x-Math.sin(T.r)*.4,T.y+.7,T.z-Math.cos(T.r)*.4,2,Math.random()<.5?"#ff7a1a":"#ffd23a",2.2,.75,-3,.5),O.soi==="turbo"&&Fe.jet(T.x-Math.sin(T.r)*.6,T.y+.7,T.z-Math.cos(T.r)*.6,3,["#b8ff6a","#7ae05a","#ffe27a"][Math.floor(Math.random()*3)],2,1,-.6,.8)}else Ua&&Ua.scale.setScalar(1);for(let s of[...Fi])s.t-=i,s.po?(s.v-=14*i,s.m.position.y+=s.v*i,s.m.position.x+=i*(s.vx||4),s.m.position.z+=i*(s.vz||0),s.m.rotation.y+=i*9):(s.m.rotation.y+=i*1.5,ye.et==="jeu"&&!O.fini&&Math.abs(s.x-T.x)<.95&&Math.abs(s.z-T.z)<.95&&Math.abs(s.y-T.y)<1&&(s.d!==ie.id||s.t<20)&&(s.t=0,xr("banane","La banane"),Jt({t:"bx",x:s.x,z:s.z}))),s.t<=0&&(Ye.remove(s.m),Fi.splice(Fi.indexOf(s),1));if(O.evt==="pluie"||Da>0&&O.evtt>-2&&Ui.visible){Ui.visible=!0,Da+=i;for(let s=0;s<44;s++){let r=(Da*.75+ce(s,3)*2.2)%2.2,o=T.x-9+ce(s,1)*26,a=(ce(s,2)-.5)*(ye.vue===0?7:14);pg.set(Math.sin(t*9+s)*.4,s+t*3,Math.sin(t*12+s)*.5),dg.compose(tb.set(o,T.y+15-r*r*6.5,a-(ye.vue===0?1.2:0)),ib.setFromEuler(pg),nb.setScalar(.75+ce(s)*.5)),Ui.setMatrixAt(s,dg)}Ui.instanceMatrix.needsUpdate=!0,Math.random()<i*2.5&&ze("cot")}else Ui.visible=!1;if(n){Kf-=i,Kf<=0&&ye.et!=="menu"&&(Kf=.15,Jt({t:"p",p:[+T.x.toFixed(2),+T.y.toFixed(2),+T.z.toFixed(2),+T.r.toFixed(2),ye.vue,T.sol?1:0,O.ef,O.soi,+T.vx.toFixed(1),+T.vz.toFixed(1),ye.ngem,O.soi||O.pv||""]}));for(let s in Mt){let r=Mt[s];if(!r.vu){r.G.visible=!1;continue}let o=Math.min(.35,(performance.now()-r.q)/1e3),a=r.tx+r.vx*o,c=r.tz+r.vz*o,l=1-Math.exp(-i*12);Math.abs(a-r.x)>9&&(r.x=a,r.z=c,r.y=r.ty),r.x+=(a-r.x)*l,r.y+=(r.ty-r.y)*l,r.z+=(c-r.z)*l;let u=(r.tr-r.r+Math.PI*3)%(Math.PI*2)-Math.PI;if(r.r+=u*l,r.G.visible=Math.abs(r.x-T.x)<75,r.G.position.set(r.x,r.y,r.z),!r.G.visible)continue;let h=Math.hypot(r.vx,r.vz),f=r.sol?h>.8?"Running_A":"Idle_A":"Jump_Idle";f!==r.cur&&(r.an[f].reset().fadeIn(.12).play(),r.an[r.cur].fadeOut(.12),r.cur=f),r.mx.update(r.ef==="glace"?0:i),r.ec=at(r.ec||1,r.so==="geant"?2.15:r.ef==="mini"?.34:O.evt==="mini"?.52:1,l),r.co.scale.setScalar(r.ec),r.ef==="ecrase"&&r.co.scale.set(r.ec*1.5,.2,r.ec*1.5),r.co.rotation.set(r.ef==="banane"?-1.45:0,r.ef==="levit"?t*.9:r.ef==="banane"?t*13:r.r,r.ef==="levit"?Math.cos(t*1.3)*.55:0),r.co.position.y=r.ef==="banane"?.35:0,r.gst&&(r.gst=0,r.an.Lance.reset().setEffectiveWeight(9).play(),r.an.Lance.fadeOut(.55)),Cl(r,r.ef==="poule"?"":r.pv),ug(r,r.G,r.ck,r.ef,t,r.ec),r.tete.scale.setScalar(O.evt==="tetes"?2.7:1),r.co.visible=r.ef!=="poule",r.po.visible=r.ef==="poule",r.po.visible&&r.po.rotation.set(Math.sin(t*22)*.12,r.r,Math.sin(t*17)*.16),r.gl.visible=r.ef==="glace",r.e.position.y=2.35*Math.max(1,r.ec);let d=[1,1.15,1.1,1.2,1][ye.vue]||1;if(r.e.scale.set(4.3*d,.81*d,1),r.ef==="feu"&&Fe.jet(r.x,r.y+.7,r.z,2,Math.random()<.5?"#ff7a1a":"#ffd23a",2.2,.75,-3,.5),r.so==="turbo"&&Fe.jet(r.x-.5,r.y+.7,r.z,2,"#b8ff6a",2,1,-.6,.7),O.mode==="duel"&&ye.et==="jeu"&&!O.soi&&O.ef!=="ecrase"){let g=Math.hypot(r.x-T.x,r.z-T.z),y=Math.abs(r.y-T.y)<2.5;y&&g<1.9&&(r.so==="geant"||r.so==="invin")&&!O.ef?xr(r.so==="geant"?"ecrase":"banane",r.j.n):y&&g<1&&O.ef==="mini"&&!r.ef&&xr("ecrase",r.j.n)}}(O.pt=(O.pt||0)-i)<=0&&(O.pt=.25,Mg())}}function Mg(){let i=Z("piste");if(i.hidden)return;let e=ie.js.map((t,n)=>({j:t,k:n,x:t.id===ie.id?T.x:Mt[t.id]?Mt[t.id].x:0}));if(i.innerHTML="",e.forEach(t=>{let n=document.createElement("i");n.style.left=ft(t.x/(Zt+5))*100+"%",n.style.background=Pl[t.k],t.j.id===ie.id&&(n.className="moi"),i.append(n)}),O.mode==="duel"){let t=e.filter(s=>s.j.id!==ie.id&&(s.x>T.x||En.some(r=>r.i===s.j.id))).length+1,n=document.createElement("span");n.textContent=t===1?"1er":t+"e",i.append(n)}}function pd(){let i=null,e=1e9;for(let t in Mt){let n=Mt[t];if(!n.vu||n.fin||!n.sol||n.y<-1&&n.v>0)continue;let s=Math.abs(n.x-T.x)-(n.x>T.x?20:0);s<e&&(e=s,i=n)}return i}function md(i){O.mode==="equipe"&&Gn()&&Jt({t:"dal",n:i})}function gd(i){O.mode==="equipe"&&Gn()&&Jt({t:"mon",n:i,k:""})}function xd(){O.fini=1,O.ef=O.soi="",Z("pv").hidden=!0;let i=+ye.tps.toFixed(1);En.some(e=>e.i===ie.id)||En.push({i:ie.id,s:i,g:ye.ngem}),Jt({t:"fin",s:i,g:ye.ngem}),Bo()}function Bo(){let i=Z("cla");i.innerHTML="",En.sort((r,o)=>r.s-o.s);let e=En.findIndex(r=>r.i===ie.id),t=ie.js.every(r=>En.some(o=>o.i===r.id));Z("fit").textContent=O.mode==="equipe"?t?"EN \xC9QUIPE, BRAVO !":"ARRIV\xC9 !":e===0?"TU GAGNES !":e+1+"e !";let n=(r,o,a)=>{let c=document.createElement("div"),l=document.createElement("b"),u=document.createElement("span");l.textContent=a+r.n+(r.id===ie.id?" (toi)":""),u.textContent=o;let h=ie.js.indexOf(r);c.style.borderLeftColor=Pl[h]||"#fff",c.append(l,u),i.append(c)};En.forEach((r,o)=>{let a=ie.js.find(c=>c.id===r.i);a&&n(a,ka(r.s),O.mode==="duel"?["\u{1F947} ","\u{1F948} ","\u{1F949} "][o]||"":"\u2713 ")}),ie.js.forEach(r=>{En.some(o=>o.i===r.id)||n(r,"court encore\u2026","")});let s=En.reduce((r,o)=>r+(o.g||0),0);Z("clt").textContent=O.mode==="equipe"?`Diamants de l\u2019\xE9quipe : ${s}`:"",Z("rem").hidden=!ie.hote,Z("att").hidden=ie.hote}function Ul(i){if(hn.go(),i){O.gal={k:"feu",t:0,s:0},xs("gal");let e=Z("gli");e.innerHTML="",[...Fo,...ed,"echange"].forEach(t=>{let n=document.createElement("button");n.type="button",n.textContent=bt[t].e,n.setAttribute("aria-label",bt[t].n),n.onclick=()=>{O.gal={k:t,t:0,s:0},ze("gemme"),Tl(),mg()},n.dataset.k=t,e.append(n)}),mg()}else O.gal=null,O.ef=O.soi="",Tl(),Oi&&Cl(Oi,""),ye.menu()}function mg(){let i=O.gal,e=i.k,t=bt[e],n=Fo.includes(e);Z("gn").textContent=t.e+" "+t.n,Z("gc").textContent=n?"\xC0 LANCER \xB7 caisse violette":"POUR TOI \xB7 caisse dor\xE9e",Z("gc").className=n?"":"or",Z("gt").textContent=Qf[e][0],document.querySelectorAll("#gli button").forEach(s=>s.className=(s.dataset.k===e?"on":"")+(Fo.includes(s.dataset.k)?"":" or"))}function sb(i){let e=O.gal,t=e.t;e.t+=i;let n=e.t%5.6,s=Fo.includes(e.k);s&&n>=1&&t%5.6<1&&(Yf(e.k,1),ye.geste());let r=n>2.6?1:0;r!==e.s&&(e.s=r,r&&(ze({glace:"gel",poule:"cot",turbo:"prout",banane:"glisse",mini:"rayon",levit:"bulle",invin:"etoile",geant:"cri"}[e.k]||"vire"),Fe.jet(T.x,T.y+1,T.z,24,bt[e.k].c,7,.6))),O.ef=r&&s?e.k:"",O.soi=r&&!s&&e.k!=="echange"?e.k:"",r&&e.k==="echange"&&(O.ef="echange")}var Oa={n:Gf()};function xs(i){for(let e of["menu","caps","salle","fin","finm","gal"])Z(e).hidden=e!==i;document.body.classList.toggle("bravo",i==="finm")}function Ol(i){hn.go(),xs("salle"),Z("salle").classList.remove("serre"),Z("ath").hidden=!0,Z("sal1").hidden=!1,Z("sal2").hidden=!0,Z("nom").textContent=Oa.n,Z("sinf").textContent="",i&&rd(i)}var gs=i=>{Z("sinf").textContent=i};function qs(){Z("sal1").hidden=!0,Z("sal2").hidden=!1,Z("salle").classList.add("serre"),Z("scode").textContent=ie.code;let i=Z("sli");i.innerHTML="";for(let e=0;e<5;e++){let t=ie.js[e],n=document.createElement("div");n.textContent=t?t.n+(t.id===ie.id?" (toi)":""):"Place libre",n.className=t?"":"li",n.style.borderLeftColor=t?Pl[e]:"#ffffff40",i.append(n)}Z("md").className=ie.mode==="duel"?"on":"",Z("me").className=ie.mode==="equipe"?"on":"",Z("md").disabled=Z("me").disabled=!ie.hote,Z("mex").textContent=ie.mode==="duel"?"Le premier arriv\xE9 gagne. Tu peux emb\xEAter les autres, mais personne ne perd de c\u0153ur \xE0 cause d\u2019un copain.":"Vous jouez ensemble : les pouvoirs ne touchent que les monstres.",Z("sgo").hidden=!ie.hote,Z("sgo").disabled=ie.js.length<2,Z("sgo").textContent=ie.js.length<2?"ON ATTEND TES POTES":"C\u2019EST PARTI !",Z("satt").hidden=ie.hote,Z("satt").textContent=ie.trouve?"Le chef de la salle va lancer la partie.":"On cherche la salle\u2026 Le chef doit garder sa page ouverte."}function bg(i){if(i.t==="liste"){Z("salle").hidden||qs();return}if(i.t==="souci"){gs("Connexion difficile, on r\xE9essaie\u2026");return}if(i.t==="non"){Co(),Z("sal1").hidden=!1,Z("sal2").hidden=!0,gs(i.p==="plein"?"Cette salle est pleine (5 joueurs).":"La partie est d\xE9j\xE0 lanc\xE9e. R\xE9essaie \xE0 la fin.");return}if(i.t==="parti"){let t=Mt[i.i];t&&(Xt(t.j.n+" est parti.","",1600),Ye.remove(t.G),delete Mt[i.i]),En=En.filter(n=>n.i!==i.i||n.s),Z("salle").hidden||qs(),Z("finm").hidden||Bo(),i.chef&&!ie.enJeu&&(Co(),Z("sal1").hidden=!1,Z("sal2").hidden=!0,gs("Le chef a ferm\xE9 la salle."));return}if(i.t==="go"){ie.js=i.l,ie.mode=i.m,Sg(i.g);return}if(i.t==="retour"){ie.enJeu=!1,ye.menu(),xs("salle"),qs();return}if(!ie.enJeu)return;let e=Mt[i.i];if(e)if(i.t==="p"){let t=i.p;e.tx=t[0],e.ty=t[1],e.tz=t[2],e.tr=t[3],e.v=t[4],e.sol=t[5],t[6]&&t[6]!==e.ef&&Math.abs(e.x-T.x)<40&&Fe.jet(t[0],t[1]+1,t[2],20,(bt[t[6]]||bt.feu).c,6,.6),e.ef=t[6],e.so=t[7],e.vx=t[8],e.vz=t[9],e.dm=t[10],e.pv=t[11]&&bt[t[11]]?t[11]:"",e.q=performance.now(),e.vu||(e.vu=1,e.x=t[0],e.y=t[1],e.z=t[2])}else if(i.t==="pv")if(i.a===ie.id&&O.mode==="duel"){if(O.fini)return;sd(e,T,bt.echange.c),ye.sauter(0,+i.x,+i.y+.6,+i.z),O.touche=3,ze("vire"),Xt("\u{1F500} "+e.j.n+" prend ta place !","",2200)}else{let t=Mt[i.a];t&&sd(e,t,bt.echange.c)}else if(i.t==="jet"){let t=i.j;if(!t||!Fo.includes(t.k))return;jf({...t,moi:0},e.j.n),e.gst=1,Math.abs(e.x-T.x)<30&&ze(t.k==="feu"?"feu":"glisse")}else if(i.t==="hit")sg(i.n,i.x,i.y,i.z);else if(i.t==="ban")Al(i.b);else if(i.t==="bx"){let t=Fi.find(n=>!n.po&&Math.abs(n.x-i.x)<.1&&Math.abs(n.z-i.z)<.1);t&&(t.t=0)}else i.t==="mon"&&O.mode==="equipe"?wl(i.n,i.k):i.t==="dal"&&O.mode==="equipe"?ye.dalle(i.n):i.t==="fin"&&(e.fin=1,En.some(t=>t.i===i.i)||En.push({i:i.i,s:i.s,g:i.g}),O.fini||Xt((O.mode==="duel"&&En.length===1?"\u{1F947} ":"")+e.j.n+" est arriv\xE9 !","rose",2200),Z("finm").hidden||Bo())}function Sg(i){ie.enJeu=!0;let e=performance.now();ie.js.forEach(t=>ie.vu[t.id]=e),xs(""),ye.partie(ie.mode,i)}function rd(i){if(i=i.toUpperCase().replace(/[^A-Z]/g,""),i.length!==4){gs("Le code fait 4 lettres.");return}gs(""),Wf(i,!1,{n:Oa.n,c:Ge.c},bg).catch(()=>gs("Pas de connexion. V\xE9rifie Internet et r\xE9essaie.")),qs()}function _d(){Z("po").onclick=()=>{hn.go(),Hs("potes",()=>Ol())},Z("de").onclick=()=>{hn.go(),Hs("folie",()=>ye.partie("folie"))},Z("snom").onclick=()=>{Oa.n=Gf(),Z("nom").textContent=Oa.n,ze("gemme")},Z("scr").onclick=()=>{gs(""),Wf(tg(),!0,{n:Oa.n,c:Ge.c},bg).catch(()=>gs("Pas de connexion. V\xE9rifie Internet et r\xE9essaie.")),qs()},Z("srj").onclick=()=>rd(Z("sin").value),Z("sin").onkeydown=t=>{t.stopPropagation(),t.key==="Enter"&&rd(Z("sin").value)},Z("sinv").onclick=()=>{let t=location.origin+location.pathname+"?salle="+ie.code,n={title:"Quatre Ciels",text:"Viens jouer avec moi ! Code : "+ie.code,url:t};navigator.share?navigator.share(n).catch(()=>{}):navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{Z("sinv").textContent="LIEN COPI\xC9"}).catch(()=>{})};let i=t=>()=>{ie.mode=t,Ro(),qs()};Z("md").onclick=i("duel"),Z("me").onclick=i("equipe");let e=()=>{if(!ie.hote||ie.js.length<2)return;let t=Math.floor(Math.random()*1e9);Jt({t:"go",l:ie.js,m:ie.mode,g:t}),Sg(t)};Z("sgo").onclick=e,Z("rem").onclick=()=>{ie.js.length<2?(Jt({t:"retour"}),ie.enJeu=!1,ye.menu(),xs("salle"),qs()):e()},Z("ret2").onclick=()=>{ie.hote?(Jt({t:"retour"}),ie.enJeu=!1,ye.menu(),xs("salle"),qs()):(Co(),nd(),ye.menu())},Z("sqt").onclick=()=>{let t=!Z("sal2").hidden;Co(),nd(),t?(Z("sal1").hidden=!1,Z("sal2").hidden=!0,gs("")):ye.menu()},Z("pv").addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),Dl()})}var rb={subir:xr,pourSoi:cd,am:()=>Mt,PV:bt,ban:()=>Fi,force:i=>{O.pv=i,O.re=0,O.vie=ad,Ll()},evt:i=>{O.evt=i,O.evtt=8,Da=0},net:ie,arr:()=>En};var en=O,Z=i=>document.getElementById(i),ob=Z("cv"),Zs=new qc({canvas:ob,antialias:!0,powerPreference:"high-performance"});Zs.shadowMap.enabled=!0;Zs.shadowMap.type=ku;var Ye=new jc;Ye.fog=new Yc("#b9e0f2",50,230);var Un=new on(48,1,.5,600),Ei=new yo("#fff",2.5);Ei.castShadow=!0;Ei.shadow.mapSize.set(2048,2048);{let i=Ei.shadow.camera;i.left=i.bottom=-21,i.right=i.top=21,i.near=1,i.far=90}Ei.shadow.bias=-6e-4;Ei.shadow.normalBias=.05;Ye.add(Ei,Ei.target);var Cg=new cl("#fff","#888",1.55);Ye.add(Cg);var Tr=Gm(Ye);Ye.userData.nz=Tr.u.nz.value;var Fe=Wm(Ye),Bi=[{y:90,p:9,w:12.6,h:10,ax:1.6,ay:1.9},{y:180,p:23,w:8.4,h:7.5,ax:4.2,ay:.6},{y:180,p:80,w:13,h:13,ax:1.2,ay:0},{y:360,p:22,w:8.6,h:9,ax:.5,ay:.3},{y:400,p:13,w:11,h:9,ax:0,ay:2.6}],Ld=["VUE DE C\xD4T\xC9","VUE DE DOS","VUE DE DESSUS","VUE DE DEVANT"],Dd=["Saute sur les monstres, cherche les boutons cach\xE9s","Fonce ! Gauche, droite et saute","Allume les 3 dalles pour ouvrir la porte","Cours ! Les fl\xE8ches rouges annoncent un obstacle"],Ig=[[0,0,0],[93,4,0],[Ue-4.5,4,0],[$n-3,4,0]],Q,ci,Wa,li={},yd="",je="charge",de=0,Ai=0,ui=3,Ri=0,Ya=0,Ci=0,rn=0,vn=0,ja=0,wi=0,Md=0,Qt=0,Rn=9,Wl=1,Ks=0,Wn=0,$s=0,ab=0,kl=0,Nd=null,js,$t={x:0,y:0},Hn=0,Ti=0,ei=null,Js=90,Xa=9,Vl=12.6,Gl=10,Nn=new D(1.6,1.9,0),ql=0,Sr=0,Va=0,vs=1,wr=1;var T={x:0,y:0,z:0,vx:0,vy:0,vz:0,r:Math.PI/2,sol:1},Xt=(i,e="",t=2600)=>{let n=Z("msg");n.textContent=i,n.className="on "+e,clearTimeout(Xt.t),Xt.t=setTimeout(()=>n.className="",t)},_s=(i,e)=>{let t=Z("gros");t.innerHTML="";let n=document.createElement("b");if(n.textContent=i,t.append(n),e){let s=document.createElement("i");s.textContent=e,t.append(s)}t.className="",t.offsetWidth,t.className=e?"nom":"num"};function ti(){Z("gem").textContent=Ri,Z("cri").textContent=Ya+"/3",Z("vie").textContent="\u2665\uFE0E".repeat(ui)+"\u2661\uFE0E".repeat(3-ui);let i=je==="jeu"&&Q.oeil.on&&de===0;Z("oe").hidden=!i}var Qs=[{n:"Corail",p:0,a:[90,30,40],b:[255,122,88],t:"#ffe0c8"},{n:"Oc\xE9an",p:100,a:[12,44,110],b:[70,190,255],t:"#7fe0ff"},{n:"Menthe",p:220,a:[8,80,80],b:[120,255,205],t:"#8affd8"},{n:"Nuit",p:380,a:[24,12,60],b:[150,96,240],t:"#c79aff"},{n:"Or",p:600,a:[130,70,8],b:[255,216,90],t:"#ffe27a"},{n:"Arc-en-ciel",p:-1,a:[120,120,130],b:[255,255,255],t:"arc"}],Ge={d:0,cap:[0],c:0,s:[],r:null};try{Ge={...Ge,...JSON.parse(localStorage.getItem("quatreciels")||"{}")}}catch{}(!Ge.r||Ge.r.j!==Ea)&&(Ge.r=null);var Za=0,hi=null,Ed=null,qa=[];function ys(){Ge.d+=Ri-Za,Za=Ri;try{localStorage.setItem("quatreciels",JSON.stringify(Ge))}catch{}}var Xl=null;function Pg(i){Ge.c=i,Dg(Xl,Qs[i])}function Lg(i,{a:e,b:t}){let n=document.createElement("canvas");n.width=i.width,n.height=i.height;let s=n.getContext("2d");s.drawImage(i,0,0);let r=s.getImageData(0,0,n.width,n.height),o=r.data;for(let a=0;a<o.length;a+=4){let c=o[a],l=o[a+1],u=o[a+2];if(l>c*1.12&&l>u*1.02){let h=Math.min(1,l/150);for(let f=0;f<3;f++)o[a+f]=e[f]+(t[f]-e[f])*h}}return s.putImageData(r,0,0),n}function Dg(i,e=Qs[0]){Xl=i,i.q=1,i.o=i.o||i.image,i.image=Lg(i.o,e),i.dispose(),i.needsUpdate=!0}var bd={};function za(i,e){if(!bd[i]){let t=Xl.clone();t.source=new lo(Lg(Xl.o,e||Qs[i]||Qs[0])),t.needsUpdate=!0,bd[i]=t}return bd[i]}var cb=new gl,Tg=["heros","a_General","a_MovementBasic","a_Simulation","Tree_1_A","Tree_1_C","Tree_2_B","Tree_3_A","Tree_4_A","Bush_1_A","Bush_3_A","Rock_3_A","Rock_1_H"],zo={},lb=0;Promise.all(Tg.map(i=>cb.loadAsync("m/"+i+".glb").then(e=>{e.scene.updateMatrixWorld(!0),zo[i]=e,Z("bar").style.width=++lb/Tg.length*100+"%"}))).then(()=>{Q=jm(Ye,zo),ci=new Yt;let i=zo.heros.scene;i.traverse(n=>{if(n.isMesh){n.castShadow=!0,n.frustumCulled=!1;let s=n.material;s.map&&!s.map.q&&Dg(s.map),n.material=gn(new sn({map:s.map,color:k("#ffffff"),emissive:k("#3a2a30"),emissiveIntensity:.55,emissiveMap:s.map,side:/Cape/.test(n.name)?Wt:ri}),.8)}});let e=new Bn().setFromObject(i);i.scale.setScalar(1.75/(e.max.y-e.min.y)),ci.add(i),Ye.add(ci),Wa=new dr(i);for(let n of["a_General","a_MovementBasic","a_Simulation"])for(let s of zo[n].animations)li[s.name]=Wa.clipAction(s);let t=li.Throw.getClip().clone();t.name="Lance",t.tracks=t.tracks.filter(n=>/arm|hand|wrist|chest/.test(n.name)),t.duration=li.Throw.getClip().duration,li.Lance=Wa.clipAction(t),li.Lance.setLoop(pr),li.Lance.timeScale=1.7,li.Jump_Start.setLoop(pr),li.Jump_Start.clampWhenFinished=!0;{let n=new ct,s=k("#ff7a5a"),r=k("#ffd257");for(let o of[-1,1])for(let a=0;a<5;a++){let c=o*(.12+a*.34),l=o*(.12+(a+1)*.34),u=f=>2.35-f*f*.035,h=f=>-.75+f*.07;n.quad([c,u(a),.35-a*.05],[l,u(a+1),.35-(a+1)*.05],[l,u(a+1)-.12,h(a+1)],[c,u(a)-.12,h(a)],a%2?s:r)}n.add(new Nt(.03,.03,.9,5),W(0,1.95,.05),r),js=new Re(n.geo(),gn(new sn({vertexColors:!0,side:Wt,flatShading:!0}))),js.castShadow=!0,js.scale.setScalar(.01),ci.add(js)}Pg(Ge.c),od({hero:i,clips:Object.fromEntries(["a_General","a_MovementBasic"].flatMap(n=>zo[n].animations).map(n=>[n.name,n]).concat([["Lance",t]]))},i),_d();{hi=_l(i);let n=new Gt({color:k("#35d8ff"),transparent:!0,opacity:.6});hi.traverse(s=>{s.isMesh&&(s.material=n,s.castShadow=!1,s.frustumCulled=!1)}),hi.visible=!1,Ye.add(hi),Ed=new dr(hi),Ed.clipAction(zo.a_MovementBasic.animations.find(s=>s.name==="Running_A")).play()}Vo(0),je="menu",Yl();{let n=new URLSearchParams(location.search).get("salle");n&&setTimeout(()=>Hs("potes",()=>Ol(n)),0)}Z("charge").hidden=!0,Z("menu").hidden=!1,document.body.classList.add("pret"),Ka(),window.__Q={FO:vd,R:ye,h:T,W:Q,G0:Ge,fan:()=>hi,get secours(){return rn},chute:Ng,etat:()=>({et:je,vue:de,vies:ui,ngem:Ri,ncri:Ya,cd:wi,rot:Qt,gap:Rn,oe:vn,tps:Ai,x:T.x,y:T.y,z:T.z,sol:T.sol}),aller:n=>{Vo(n)},jouer:$a,bot:Cd,pas:n=>{for(let s=0;s<n;s++)Ug(1/60)},rendre:zg,ptr:$t,saut:n=>{n&&!Hn&&(Ti=.14),Hn=n},oeil:()=>Od(),inf:()=>Zs.info.render,cam:Un}}).catch(i=>{Z("bar").parentNode.textContent="Chargement impossible. V\xE9rifie ta connexion et recharge la page.",console.error(i)});function Vo(i){ys(),de=i;let e=Ig[i];T.x=e[0],T.y=e[1],T.z=0,T.vx=T.vy=T.vz=0,T.sol=1,ui=3,T.r=Math.PI/2,Ci=1,Wl=1,wi=Qt=vn=Ks=0,vs=1,ql=i,Js=Bi[i].y,Xa=Bi[i].p,Vl=Bi[i].w,Gl=Bi[i].h,Rn=i===3?10:9,Nn.set(T.x+Bi[i].ax,T.y+Bi[i].ay,0),Tr.va(i,1),ab=T.x,Q.go.g.visible=i===3;for(let t of Q.dal)(t.s===i+1||i===0)&&(t.e=0,t.t=0,t.d=0,Q.im.setMatrixAt(t.n,W(t.x,t.y,t.z)));Q.im.instanceMatrix.needsUpdate=!0;for(let t of Q.obs)(t.s===i+1||i===0)&&(t.vie=1,t.m.visible=!0,(t.al||[]).forEach(n=>n.visible=!0));for(let t of Q.mon)(t.s===i+1||i===0)&&(t.vie=1,t.m.visible=!0,t.m.scale.setScalar(1),t.x=t.x0,t.z=t.z0);if(i===2||i===0){for(let t of Q.pla)t.on=0,t.m.geometry=t.g0;Q.por.off=0,Q.por.m.position.y=4}ti()}function $a(i){if(typeof i!="string"&&en.mode!=="normal")return Gn()?void 0:ye.partie("folie");if(typeof i!="string"&&Ba("normal"),hn.go(),Z("finm").hidden=Z("salle").hidden=!0,Z("caps").hidden=!0,je==="menu"||je==="fin"){for(let e of Q.gem)e.p=0;Q.cri.forEach(e=>{e.pris=0,e.m.visible=!e.off,e.n===1&&(e.off=1,e.m.visible=!1)}),Q.mar.forEach(e=>{e.off=1,e.m.visible=!1}),Q.bou.on=0,Q.bou.m.geometry=Q.pla[0].g0,Q.oeil.on=0,Q.oeil.m.visible=!0,ys(),Ri=Ya=Za=0,qa=[],Ai=0,$s=0,ja=0,Vo(0)}je="jeu",document.body.classList.remove("bravo"),Z("menu").hidden=Z("fin").hidden=!0,Z("ath").hidden=!1,Fg("play"),en.dep||_s(Ld[0],Dd[0]),hn.niveau(0),ti()}function wg(i){Ci>0||Ks||je!=="jeu"||Nl()||en.ef==="glace"||(ui--,Ci=1.6,Wn=.5,ze("aie"),Fe.jet(T.x,T.y+1,T.z,14,"#ff7a6a",5),ub("Hit_A"),(de===0||de===2)&&(T.vy=6,T.sol=0,T.vx=i*4),de===3&&(Rn-=2.4),ti(),ui<=0&&Ud("A\xEFe ! On reprend cette vue."))}function Ud(i){if(en.mode==="equipe"&&Gn()){let e=pd();if(e&&(e.v!==de||Math.abs(e.x-T.x)>0)){let t=e.v,n=e.x,s=e.y,r=e.z;ye.sauter(t,n-(t===2?0:.8),s+1.5,r),ui=3,Ci=2.5,ti(),Xt("Tu repars \xE0 c\xF4t\xE9 de "+e.j.n+" !","rose",2200);return}}Ks=1.1,Xt(i,"rouge",2200)}function Ng(){ze("oiseau");let i=en.on&&en.touche>0,e=i||Wl>0;if(i||(Wl=0),!e&&(ui--,ti(),ui<=0)){Ud("A\xEFe ! On reprend cette vue.");return}Xt(i?"L\u2019oiseau te rattrape, cadeau !":e?"L\u2019oiseau te rattrape ! La prochaine chute co\xFBte un c\u0153ur.":"Un c\u0153ur en moins !","",2300);let t=null;if(de===1||de===3){let n=Q.gri[de+1],s=de===1?hs:$n;for(let r=Math.max(0,Math.floor((T.x-s)/Kt)+1);r<n.length;r++){let o=a=>n[a]&&n[a][0]&&n[a][1]&&n[a][2]&&!Q.obs.some(c=>c.s===de+1&&c.vie&&Math.abs(c.x-(s+(a+.5)*Kt))<1);if(o(r)&&(r+1>=n.length||o(r+1))){for(let a of[r,r+1])(n[a]||[]).forEach(c=>{(c&&!c.c||c)&&(c.e=0,c.d=0,c.t=0,Q.im.setMatrixAt(c.n,W(c.x,c.y,c.z)))});Q.im.instanceMatrix.needsUpdate=!0,t=[s+(r+.3)*Kt,4,0];break}}t||(t=de===1?[Ue-4,4,0]:[Zt+3,4,0])}else t=Nd||Ig[de];rn={t:0,d:1.25,a:[T.x,Math.max(T.y,t[1]-9),T.z],b:t},Q.ois.g.visible=!0}function hb(){for(let i of Q.sol){if(i.off||T.y>=i.y1-.35||T.y+1.5<=i.y0)continue;let e=ft(T.x,i.x0,i.x1),t=ft(T.z,i.z0,i.z1),n=T.x-e,s=T.z-t,r=Math.hypot(n,s);if(!(r>=.48))if(de===0&&!vn&&i.y1-T.y<1&&T.vy<3&&Math.sign(T.vx)===Math.sign(e-T.x)&&Math.abs(T.vx)>2&&(T.vy=8.2),r>1e-4)T.x=e+n/r*.48,T.z=t+s/r*.48;else{let o=[[T.x-i.x0,-1,0],[i.x1-T.x,1,0],[T.z-i.z0,0,-1],[i.z1-T.z,0,1]].sort((a,c)=>a[0]-c[0])[0];if(de===0&&o[2]&&!vn)continue;T.x+=o[1]*(o[0]+.48),T.z+=o[2]*(o[0]+.48)}}}function Rd(i,e=T){let t=-99,n=null;for(let s of Q.sol)!s.off&&e.x>s.x0-.28&&e.x<s.x1+.28&&e.z>s.z0-.2&&e.z<s.z1+.2&&i>=s.y1-.36&&s.y1>t&&(t=s.y1,n=s);for(let s of[2,4]){let r=s===2?hs:$n,o=Q.gri[s],a=Math.floor((e.x-r)/Kt);if(!(a<-1||a>o.length))for(let c=a-1;c<=a+1;c++)for(let l of o[c]||[])l&&l.e<2&&Math.abs(e.x-l.x)<Kt/2+.3&&Math.abs(e.z-l.z)<Ln/2+.28&&i>=l.y-.4&&l.y>t&&(t=l.y,n=l)}return[t,n]}function ub(i){let e=li[i];e&&(e.reset().setLoop(pr).setEffectiveWeight(1).play(),e.fadeOut(.35))}function Ar(i,e=1){let t=li[i];if(yd!==i){let n=li[yd];t.reset().fadeIn(.13).play(),n&&n.fadeOut(.13),yd=i}t.timeScale=e}function Od(){je!=="jeu"||de!==0||!Q.oeil.on||ja>0||vn>0||wi>0||(vn=5,ja=11,ze("vire"),Xt("Vue du ciel : 5 secondes pour fouiller !","",2200))}function Ug(i){let e=i;wt.t.value+=i;let t=i*vs;if(je==="menu"&&(Js=90+Math.sin(wt.t.value*.22)*13,Xa=8+Math.sin(wt.t.value*.3)*2.5,T.r=en.gal?.45:.9,Ar("Idle_A")),je==="jeu"&&Ks>0)Ks-=i,T.vy-=30*t,T.y+=T.vy*t*.4,Ks<=0&&(Vo(de),_s(Ld[de],Dd[de]));else if(je==="jeu"&&rn){rn.t+=i;let n=ft(rn.t/rn.d),s=wo(n);T.x=at(rn.a[0],rn.b[0],s),T.z=at(rn.a[2],rn.b[2],s)+(de===0?Math.sin(Math.min(1,n*1.05)*3.14)*6:0),T.y=at(rn.a[1],rn.b[1]+1.6,Math.min(1,s*1.15))+Math.sin(n*3.14)*1.4,Ar("Jump_Idle");let r=Q.ois;r.g.position.set(T.x+.25,T.y+2.95,T.z),r.g.rotation.z=.16*Math.sin(n*3),r.g.rotation.y=de===0&&rn.b[0]<rn.a[0]?Math.PI:0,n>=1&&(T.vx=T.vy=T.vz=0,T.sol=0,Ci=1.4,rn=0,fb=1)}else if(je==="jeu"&&en.dep>0){let n=Math.ceil(en.dep);en.dep-=i;let s=Math.ceil(en.dep);n!==s&&s<=3&&(s>0?(_s(String(s)),ze("bip")):(_s("GO !"),ze("vire"))),Ar("Idle_A")}else je==="jeu"?db(t,i):je==="fin"&&($s+=i,Ar("Cheering"),T.r+=(Math.atan2(Math.cos(Js*Math.PI/180),Math.sin(Js*Math.PI/180))-T.r)*Math.min(1,i*5),T.vy-=30*i,T.y=Math.max(4,T.y+T.vy*i),$s<6&&Math.random()<i*9&&Fe.jet(T.x+Math.random()*8-4,T.y+2+Math.random()*4,T.z+Math.random()*8-4,10,["#ff7ad0","#4ff5e0","#ffd257"][Math.floor(Math.random()*3)],4,.4,3,1.2));Ha(t,i),vb(i),Wa&&Wa.update(t),lg()}var fb=0,Sd=0,Fl=0,Ga=0;function db(i,e){Ai+=e,qa.length<=Ai*10&&qa.length<6e3&&qa.push([+T.x.toFixed(2),+T.y.toFixed(2),+T.z.toFixed(2)]),Ci-=i,ja-=e,vn>0&&(vn-=e,vn<=0&&(vn=0,ze("vire")));let t=Js*Math.PI/180,n=-Math.cos(t),s=-Math.sin(t),r=-s,o=n,a=$t.x,c=$t.y,l=Math.hypot(a,c);l>1&&(a/=l,c/=l);let u=Ti>.13;[a,c]=ld(a,c,u);let h=hd(),f=de===1||de===3||Qt>0,d,g;if(f){let x=de===1?10:9.4;d=Qt>0?3.2:x*(Ci>1?.72:1),d*=h,g=(Qt>0?-T.z*2:o*a*7.5)*(h?1:0)}else de===0&&!vn?(d=a*6.8*h,g=(0-T.z)*7):(d=(r*a+n*c)*5.8*h,g=(o*a+s*c)*5.8*h);let y=1-Math.exp(-i*(T.sol?14:8));T.vx+=(d-T.vx)*y,T.vz+=(g-T.vz)*y;let m=fd(u&&!T.sol,T.sol);m&&(T.vy=m,T.sol=0,Sr=0,(!u||en.ef==="poule")&&ze(en.ef==="poule"?"cot":"boing"),u&&(Ti=0)),en.ef==="glace"&&(Ti=0),Ti-=e,Sr=T.sol?.1:Sr-i,Ti>0&&Sr>0&&de!==2?(T.vy=13.9,T.sol=0,Sr=0,Ti=0,ze("saut"),Fe.jet(T.x,T.y+.1,T.z,6,"#ffffff",2.4,.3,2,.4),wr=1.25):Ti>0&&Sr>0&&de===2&&(T.vy=10.4,T.sol=0,Sr=0,Ti=0,ze("saut"));let p=Va;Va=Hn&&!T.sol&&T.vy<0&&de!==2,Va&&!p&&ze("plane"),T.vy-=(T.vy>0&&!Hn&&!m&&en.evt!=="tramp"?48:30)*ud()*i,Va&&(T.vy=Math.max(T.vy,-1.9)),T.vy=Math.max(T.vy,-24);let M=T.y;T.x+=T.vx*i,T.z+=T.vz*i,T.y+=T.vy*i,hb(),f&&(T.z=ft(T.z,-Ln*1.5+.35,Ln*1.5-.35)),de===0&&(T.x=Math.max(T.x,-11.4));let[w,b]=Rd(Math.max(M,T.y)+.02),L=T.sol;T.sol=0,T.vy<=0&&T.y<=w+.02&&(!L&&T.vy<-6&&(wr=.72,Fe.jet(T.x,w+.1,T.z,5,"#e8fff0",2,.3,2,.4)),T.y=w,T.vy=0,T.sol=1,b===Q.mv&&(T.y+=0),b&&b.y1!==void 0&&!b.off&&b!==Q.mv&&!Q.mar.includes(b)&&T.x>b.x0+.6&&T.x<b.x1-.6&&(Nd=[ft(T.x,b.x0+1.2,b.x1-1.2),b.y1,de===0?0:T.z])),de===0&&T.sol&&L&&Rd(T.y+.3)[1]===Q.mv&&(T.y=Q.mv.y1);let C=de===0?T.x>78?0:T.x>56?-3:T.x>36?1:-4:0;if(T.y<C-4){Ng();return}let v=Math.hypot(T.vx,T.vz);if(v>.6){let _=(Math.atan2(T.vx,T.vz)-T.r+Math.PI*3)%(Math.PI*2)-Math.PI;T.r+=_*Math.min(1,i*14)}if(T.sol?v>.7?Ar("Running_A",ft(v/6.2,.6,1.6)):Ar("Idle_A"):Ar("Jump_Idle"),T.sol&&v>5&&(Sd+=i)>.12&&(Sd=0,Fe.jet(T.x-.2,T.y+.1,T.z,1,Qs[Ge.c].t==="arc"?new Ce().setHSL(Ai%1,1,.7).getHex():Qs[Ge.c].t,1.2,Ge.c?.5:.34,1,Ge.c?.75:.45)),pb(i),je!=="jeu")return;let S=[85,Q.fin2-9,Ue+27.4][de];if(!wi&&!Qt&&S&&T.x>S&&!vn&&(wi=.001,Md=0,Xt("","",1)),wi>0){vs=at(vs,.5,.15),wi+=e;let x=Math.ceil(wi/.5);x!==Md&&(Md=x,x<=3?(_s(String(4-x)),ze("bip")):(wi=0,Qt=.001,ze("vire"),de++,ys(),ql=de,Wl=1,ui<3&&ui++,ti(),de===3&&(ze("cri"),Wn=1.2,Rn=10,Q.go.g.visible=!0),hn.niveau(de)))}else Qt>0?(Qt+=e,vs=.55,Qt>1.35&&(Qt=0,vs=1,_s(Ld[de],Dd[de]),de===3&&(Sd=0))):vs=at(vs,1,.2);if(de===3&&(en.ef&&(Rn=Math.max(Rn,5)),Rn=Math.min(Math.max(Rn,0)+i*.22,Math.max(9.2,Rn-i*.6)),Rn<2.6&&!Ks&&(ui=0,ti(),Ud("Le gardien t\u2019a attrap\xE9 !")),T.x>Zt+5&&T.sol)){if(Gn()){je="fin",document.body.classList.add("bravo"),$s=0,Ag(),ze("gagne"),hn.niveau(0),ys(),Z("oe").hidden=!0,xd(),setTimeout(()=>{je==="fin"&&Gn()&&(Bo(),Z("finm").hidden=!1)},2600);return}je="fin",document.body.classList.add("bravo"),$s=0,de=3,Ag(),ze("gagne"),hn.niveau(0),_b(),setTimeout(()=>{je==="fin"&&(Z("fin").hidden=!1)},4600),ti(),Z("oe").hidden=!0}}function Og(i){i.on=1,i.m.geometry=i.g1,ze("bouton"),Fe.jet(i.x,i.y+.5,i.z,24,"#4ff5e0",5);let e=Q.pla.filter(t=>t.on).length;e===3?(Q.por.off=1,ze("porte"),Wn=.7,Xt("La porte s\u2019ouvre !","rose")):Xt("Dalle "+e+" sur 3")}function pb(i){for(let n of Q.gem)!n.p&&Math.abs(n.x-T.x)<1&&Math.abs(n.z-T.z)<1&&Math.abs(n.y-T.y-.8)<1.35&&(n.p=1,Ri++,ze("gemme"),Fe.jet(n.x,n.y,n.z,8,"#4ff5e0",3.5,.35,3,.5),ti());for(let n of Q.cri)!n.pris&&!n.off&&Math.abs(n.x-T.x)<1.2&&Math.abs(n.z-T.z)<1.2&&Math.abs(n.y-T.y-.8)<1.8&&(n.pris=1,n.m.visible=!1,Ya++,Ge.s.includes(n.n)||Ge.s.push(n.n),ze("cristal"),Fe.jet(n.x,n.y,n.z,40,"#ff8ad8",7,.55,4,1.1),Xt("Secret trouv\xE9 ! "+Ya+" sur 3","rose"),ti());let e=Q.bou;!e.on&&T.sol&&Math.abs(T.x-e.x)<1&&Math.abs(T.y-e.y)<.6&&(e.on=1,e.m.geometry=e.g1,ze("bouton"),Wn=.35,Fe.jet(e.x,e.y+.5,0,26,"#4ff5e0",6),Q.mar.forEach(n=>{n.off=0,n.m.visible=!0,Fe.jet((n.x0+n.x1)/2,n.y1,0,14,"#7ffff0",4)}),Q.cri[1].off=0,Q.cri[1].m.visible=!0,Xt("Bouton secret ! Un escalier de lumi\xE8re est apparu plus loin.","rose",3600));let t=Q.oeil;if(!t.on&&Math.abs(T.x-t.x)<1.1&&Math.abs(T.y+.9-t.y)<1.6&&(t.on=1,t.m.visible=!1,ze("cristal"),Fe.jet(t.x,t.y,0,30,"#ffd257",6),Xt("L\u2019\u0153il du ciel ! Touche-le pr\xE8s du mur : la vue cache des secrets.","rose",4200),ti()),de===2)for(let n of Q.pla)!n.on&&Math.hypot(T.x-n.x,T.z-n.z)<.95&&(Og(n),md(Q.pla.indexOf(n)));for(let n of Q.mon){if(!n.vie||Math.abs(n.x-T.x)>1.15||Math.abs(n.z-T.z)>1.1)continue;let s=n.j?n.y+.75:n.y+1.25,r=n.j?n.y-1.2:n.y;T.y>s||T.y+1.6<r||(T.vy<0&&T.y>(n.j?n.y-.1:n.y+.45)?(n.vie=0,n.w=.25,T.vy=de===2?9.5:Hn?14.5:11,T.sol=0,ze("pop"),Wn=.2,Fe.jet(n.x,n.y+.7,n.z,22,n.j?"#ff8ad8":"#a07aff",6),Ri++,ti()):Nl()?(n.vie=0,n.w=.25,Fe.jet(n.x,n.y+.7,n.z,22,"#a07aff",8),ze("pop")):wg(Math.sign(T.x-n.x)||-1),n.vie||gd(Q.mon.indexOf(n)))}for(let n of Q.obs)!n.vie||Math.abs(n.x-T.x)>(n.k==="L"?.85:1.05)||Math.abs(n.z-T.z)>n.w+.1||T.y-n.y>n.h-.2||(Ci<=0||n.k!=="P")&&(n.vie=0,n.m.visible=!1,(n.al||[]).forEach(s=>s.visible=!1),Fe.jet(n.x,n.y+.7,n.z,24,"#cbb8c8",6,.5),ze("boum"),wg(-1))}function Ag(){try{localStorage.setItem("pnCielRel",Math.min(6,(+localStorage.getItem("pnCielRel")||0)+1))}catch{}}function Fg(i){if(/pages\.dev$/.test(location.hostname))try{let e="nbTr_ci_"+i;if(sessionStorage.getItem(e))return;sessionStorage.setItem(e,"1");let t=localStorage.getItem("nbVid");t||(t=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()).replace(/-/g,"").slice(0,32),localStorage.setItem("nbVid",t));let n=(new URLSearchParams(location.search).get("de")||"").replace(/[^a-z0-9]/gi,"").slice(0,16);fetch("https://xhlbeaqntiejtvecmpxc.supabase.co/rest/v1/rpc/nebula_track",{method:"POST",keepalive:!0,headers:{"Content-Type":"application/json",apikey:"sb_publishable_a25dHJnDL1KMOSbGMkUGwg_Av3WijQ3"},body:JSON.stringify({p_vid:t,p_event:i,p_ref:"ciel"+(n?"-"+n:""),p_w:Math.round(screen.width||0),p_lang:(navigator.language||"").slice(0,10),p_pwa:!!navigator.standalone})}).catch(()=>{})}catch{}}Fg("open");var ka=i=>`${Math.floor(i/60)} min ${String(Math.floor(i%60)).padStart(2,"0")} s`,mb=["Devant le mur en ruine, touche l\u2019\u0153il et passe derri\xE8re.","Au d\xE9part, va \xE0 gauche : un bouton t\u2019attend.","Dans le temple, un mur porte un rond bleu : traverse-le."],gb=["Derri\xE8re le mur","L\u2019escalier de lumi\xE8re","Le couloir du temple"];function xb(){return Qs.map((i,e)=>({...i,i:e})).find(i=>i.p>0&&!Ge.cap.includes(i.i))}function _b(){let i=Ge.r,e="";en.mode!=="normal"?e=" en mode d\xE9lire":!i||Ai<i.s?(e=i?` \u2014 record battu de ${(i.s-Ai).toFixed(1).replace(".",",")} s !`:" \u2014 ton record du jour !",Ge.r={j:Ea,s:+Ai.toFixed(1),t:qa.slice()}):e=` \u2014 record du jour : ${ka(i.s)}`,Ge.s.length===3&&!Ge.cap.includes(5)&&Ge.cap.push(5),ys(),Z("res").textContent="Temps : "+ka(Ai)+e,Z("res2").textContent=`+ ${Ri} diamants \xB7 tu en as ${Ge.d}`;let t=Z("sec");t.innerHTML="",[1,0,2].forEach(r=>{let o=document.createElement("div"),a=Ge.s.includes(r);o.className=a?"ok":"",o.textContent=(a?"\u2713 ":"? ")+(a?gb[r]:mb[r]),t.append(o)});let n=xb(),s=Z("jau");Ge.d>=(n?n.p:1e9)?Z("res3").textContent=`Tu peux prendre la cape ${n.n} !`:Z("res3").textContent=n?`Cape ${n.n} : encore ${n.p-Ge.d} diamants`:"Tu as toutes les capes !",s.style.width=(n?ft(Ge.d/n.p)*100:100)+"%"}function Yl(){let i=new Date(Ea+"T12:00");Z("jour").textContent=(isNaN(i)?"Le ciel":"Ciel du "+i.toLocaleDateString("fr-FR",{day:"numeric",month:"long"}))+" : les ponts changent chaque jour.",Z("rec").textContent=Ge.r?`Record du jour : ${ka(Ge.r.s)}. Ton fant\xF4me t\u2019attend !`:"",Z("tot").textContent=Ge.d}function Bg(){let i=Z("lis");i.innerHTML="",Z("tot2").textContent=Ge.d,Qs.forEach((e,t)=>{let n=Ge.cap.includes(t),s=document.createElement("button");s.type="button",s.className="cp"+(t===Ge.c?" mis":"")+(n?"":Ge.d>=e.p&&e.p>0?" peut":" non");let r=document.createElement("i");r.style.background=e.t==="arc"?"conic-gradient(#ff6a6a,#ffd257,#6fe08a,#5fc8ff,#b07aff,#ff6a6a)":`rgb(${e.b})`;let o=document.createElement("b");o.textContent=e.n;let a=document.createElement("span");a.textContent=t===Ge.c?"Port\xE9e":n?"Mettre":e.p<0?"3 secrets":e.p+" \u25C6",s.append(r,o,a),s.onclick=()=>{if(n)ze("gemme");else{if(e.p<0||Ge.d<e.p){a.textContent=e.p<0?Ge.s.length+" sur 3":"Il manque "+(e.p-Ge.d),ze("bip");return}Ge.d-=e.p,Ge.cap.push(t),ze("cristal"),Fe.jet(T.x,T.y+1,T.z,40,e.t==="arc"?"#ffffff":e.t,6,.5)}Pg(t),ys(),Bg(),Yl()},i.append(s)})}Z("ca").onclick=Z("ca2").onclick=()=>{hn.go(),je==="fin"&&(Z("fin").hidden=!0,document.body.classList.remove("bravo"),Z("ath").hidden=!0,ys(),Ri=Za=0,Vo(0),je="menu"),Z("menu").hidden=!0,Z("caps").hidden=!1,Bg()};Z("cx").onclick=()=>{Z("caps").hidden=!0,Z("menu").hidden=!1,Yl()};var ko=new De,Td=new nn,Bl=new _n,Hl=new D,wd=new D;function Ha(i,e){let t=wt.t.value,n=Q.mv,s=3.6+Math.sin(t*.9)*1.7;n.y1=s,n.y0=s-1,n.m.position.set(75.9,s,0);for(let h of Q.mon){if(!h.vie){h.w>0&&(h.w-=i,h.m.scale.set(1.35,Math.max(.05,h.w*3),1.35),h.w<=0&&(h.m.visible=!1));continue}if(h.m.visible=Math.abs(h.x-T.x)<62,!!h.m.visible)if(h.t+=i,h.j){h.y=h.y0+Math.sin(h.t*2)*.35,h.m.position.set(h.x,h.y+.4,h.z);let f=Math.sin(h.t*4)*.08;h.m.scale.set(1+f,1-f,1+f)}else{h.a!==void 0?(h.x+=h.v*i,h.x>h.b&&(h.v=-Math.abs(h.v)),h.x<h.a&&(h.v=Math.abs(h.v)),h.m.rotation.y=at(h.m.rotation.y,h.v>0?1:-1,.12)):(h.z+=h.v*i,h.z>h.bz&&(h.v=-Math.abs(h.v)),h.z<h.az&&(h.v=Math.abs(h.v)),h.m.rotation.y=at(h.m.rotation.y,h.v>0?0:3.14,.14));let f=Math.abs(Math.sin(h.t*6));h.m.position.set(h.x,h.y+f*.16,h.z),h.m.scale.set(1.06-f*.1,.94+f*.12,1.06-f*.1)}}Q.gem.forEach((h,f)=>{if(Math.abs(h.x-T.x)>70&&wt.t.value>1&&!h.q)return;let d=h.p?0:1;h.q=0,Bl.set(0,t*2.2+f,0),ko.compose(Hl.set(h.x,h.y+Math.sin(t*2.4+f*.7)*.13,h.z),Td.setFromEuler(Bl),wd.setScalar(d)),Q.gm.setMatrixAt(f,ko)}),Q.gm.instanceMatrix.needsUpdate=!0,Q.cri.forEach(h=>{h.m.rotation.y=t*1.4,h.m.position.y=h.y+Math.sin(t*1.8+h.n)*.16}),Q.oeil.m.position.y=Q.oeil.y+Math.sin(t*2)*.14,Q.oeil.m.rotation.y=Math.sin(t*1.3)*.5,Q.por.m.position.y=at(Q.por.m.position.y,Q.por.off?.7:4,Q.por.off?.03:.3),Q.mar.forEach((h,f)=>{h.m.visible&&(h.m.material.opacity=.62+.2*Math.sin(t*3))}),Q.alm.opacity=.65+.35*Math.sin(t*9);let r=0;if(je==="jeu"||je==="fin"){for(let h of Q.dal)if(h.e!==3)if(h.e===0){let f=h.s===2;de===(f?1:3)&&(h.c&&h.x-T.x<15&&h.x>T.x-2?(h.e=1,h.t=.55+ce(h.n)*.5):h.x<T.x-(f?5.5:Rn+1)-ce(h.n)*3&&!(f&&de!==1)?(h.e=1,h.t=.18):je==="fin"&&(h.e=1,h.t=ce(h.n)*.7))}else if(h.e===1)h.t-=i,r=1,ko.compose(Hl.set(h.x+(Math.random()-.5)*.09,h.y+(Math.random()-.5)*.06,h.z),Td.identity(),wd.setScalar(1)),Q.im.setMatrixAt(h.n,ko),h.t<=0&&(h.e=2,h.t=0);else{h.t+=i,r=1;let f=h.t*h.t*14;Bl.set(h.t*(ce(h.n)-.5)*4,0,h.t*(ce(h.n,2)-.5)*4),ko.compose(Hl.set(h.x,h.y-f,h.z),Td.setFromEuler(Bl),wd.setScalar(f>40?0:1)),Q.im.setMatrixAt(h.n,ko),f>40&&(h.e=3)}}r&&(Q.im.instanceMatrix.needsUpdate=!0);let o=Q.go;if(o.g.visible){o.t=(o.t||0)+i;let h=Qt>0?wo(ft(Qt/1.1)):1,f=o.t*6.2,d=4+at(-11,0,h)+Math.abs(Math.sin(f/2))*.35;je==="fin"?(o.ch=(o.ch||0)+i,d-=o.ch*o.ch*9,d<-60&&(o.g.visible=!1)):o.ch=0;let g=je==="fin"?o.x:T.x-Rn-1.6;o.x=g,o.g.position.set(g,d,0),Ga>0&&(Ga-=e),o.g.rotation.z=Math.sin(f/2)*.05+(Ga>0?Math.sin(t*30)*.13*Ga:0),o.b[0].rotation.x=Math.sin(f/2)*1-.35,o.b[1].rotation.x=-Math.sin(f/2)*1-.35;let y=Math.floor(f/Math.PI);y!==o.st&&je==="jeu"&&(o.st=y,ze("pas"),Wn=Math.max(Wn,.22),Fe.jet(g+2,4.2,(y%2?1:-1)*3,9,"#cbb0d8",4,.6,6,.6))}let a=Q.ois;if(a.g.visible){let h=Math.sin(t*8)*.55+.12,f=Math.sin(t*8-1)*.5;a.a[0].rotation.x=h,a.a[1].rotation.x=-h,a.b[0].rotation.x=f,a.b[1].rotation.x=-f,Math.random()<e*30&&Fe.jet(a.g.position.x-1.6,a.g.position.y,a.g.position.z,1,"#bff6ff",1.2,.4,1,.8),rn||(a.g.position.y+=e*9,a.g.position.x+=e*7,a.g.position.y>T.y+26&&(a.g.visible=!1))}let c=0;if(je==="jeu")for(let h of Q.ind){let f=Q.cri.find(y=>y.n===h.n);if(f.pris)continue;let d=h.n===1&&Q.bou.on?f:h;Math.hypot(d.x-T.x,d.z-T.z)<17&&h.n===2==(de===2)&&de!==1&&de!==3&&(c=1,Math.random()<e*11&&Fe.jet(d.x+(Math.random()-.5)*(h.n===0?5:1),d.y,d.z,1,"#ff6fd0",1.5,.62,-2.5,1.3))}if(c!==Ha.p&&(Ha.p=c,Z("cri").parentNode.classList.toggle("pres",!!c)),hi){let h=Ge.r&&Ge.r.t,f=Ai*10,d=Math.floor(f),g=je==="jeu"&&en.mode==="normal"&&h&&d<h.length-1&&!rn;if(hi.visible=!!g,g){let y=h[d],m=h[d+1],p=f-d,M=m[0]-y[0],w=m[2]-y[2];hi.visible=Math.abs(y[0]-T.x)<45&&Math.hypot(y[0]-T.x,y[2]-T.z)>.9,Math.hypot(M,m[1]-y[1])<4?hi.position.set(at(y[0],m[0],p),at(y[1],m[1],p),at(y[2],m[2],p)):hi.position.set(...m),Math.hypot(M,w)>.08&&(hi.rotation.y=Math.atan2(M,w)),Ed.update(i)}}Ge.c===5&&ci?ci.traverse(h=>{h.isSkinnedMesh&&h.material.color.setHSL(t*.12%1,.75,.72)}):Ha.c===5&&ci.traverse(h=>{h.isSkinnedMesh&&h.material.color.set("#fff")}),Ha.c=Ge.c,Q.ann.forEach((h,f)=>{h.gr.visible=!(vn>0)&&(f===0||de!==2||f===1&&T.x<h.x-2&&Qt>0);let d=h.d.material.uniforms.k;d.value=at(d.value,T.x>h.x-1?.12:1,.08)}),wr=at(wr,1,1-Math.exp(-e*11)),ci.position.set(T.x,T.y,T.z),ci.rotation.y=T.r,ci.scale.set(1/Math.sqrt(wr),wr,1/Math.sqrt(wr)),ci.visible=!(Ci>0&&je==="jeu"&&!rn&&Math.sin(t*34)>.45&&Ci<1.55);let l=js.scale.x,u=Va?1:.01;js.scale.setScalar(at(l,u,1-Math.exp(-e*16))),js.visible=l>.05,js.rotation.z=Math.sin(t*7)*.05,dd(e,ci),Q.lum.material.color.setScalar(.8+wt.glow.value*.4),Q.her.material.uniforms.h.value.set(T.x,T.y,T.z),Q.her.material.uniforms.f.value.copy(Tr.A.f),Q.her.material.uniforms.so.value.copy(Tr.A.sol).multiplyScalar(.36+Tr.A.l*.26),Tr.va(je==="fin"&&$s>1?4:ql,1-Math.exp(-e*(Qt>0?2.4:1.1))),Tr.maj(Un,Ye,Ei,Cg,Zs),Fe.maj(e,T,wt.glow.value)}function vb(i){let e=je==="fin"?{...Bi[4],y:360+82*wo(ft($s/4.5))+Math.max(0,$s-4.5)*3}:Bi[de],t=vn>0&&de===0,n=1-Math.exp(-i*(Qt>0?3.6:5)),s=e.y,r=t?74:e.p;Qt>0&&de===1&&(r=23),je!=="menu"&&(Js+=(s-Js)*n,Xa+=(r-Xa)*n),Vl+=((t?16:e.w)-Vl)*n,Gl+=((t?15:e.h)-Gl)*n;let o=e.ax,a=e.ay,c=de===0?t?-2:0:de===2?T.z*.55:T.z*.32;de===0&&!t&&(o=1.6*ft(T.vx/4,-.6,1));let l=de===0?T.y:4+(T.y-4)*.35,u=1-Math.exp(-i*(de===0?6:9));Nn.x+=(T.x+o-Nn.x)*(1-Math.exp(-i*(de===1||de===3?14:7))),Nn.y+=(l+a-Nn.y)*u,Nn.z+=(c-Nn.z)*u,je==="menu"&&Nn.set(T.x+(Z("gal").hidden?.2:1.15),T.y+(Z("gal").hidden?Z("caps").hidden?innerHeight<760?.5:1.2:.1:.15),0);let h=Un.fov*Math.PI/360,f=je==="menu"?Z("gal").hidden?Z("caps").hidden?6.4:4.6:5.4:Vl,d=je==="menu"?Z("gal").hidden?Z("caps").hidden?7:6:7:Gl,g=Math.max(f/2/(Math.tan(h)*Un.aspect),d/2/Math.tan(h)),y=Js*Math.PI/180,m=Xa*Math.PI/180;if(Un.position.set(Nn.x+Math.cos(y)*Math.cos(m)*g,Nn.y+Math.sin(m)*g,Nn.z+Math.sin(y)*Math.cos(m)*g),Qt>0){let M=Math.sin(ft(Qt/1.35)*Math.PI);Un.up.set(Math.sin(M*.35),1,Math.sin(M*.2))}else Un.up.set(0,1,0);Un.lookAt(Nn);{let M=en.ef==="envers"?1:0;Fl+=(M-Fl)*(1-Math.exp(-i*7)),Fl>.004&&Un.rotateZ(Fl*Math.PI)}if(Wn=Math.max(0,Wn-i*1.3),Wn>0){let M=Wn*Wn*.7;Un.position.x+=(Math.random()-.5)*M,Un.position.y+=(Math.random()-.5)*M}Ye.fog.near=g+22,Ye.fog.far=g+190;let p=de===3||je==="fin"?[-7,30,9]:de===2?[-9,30,11]:[9,30,16];Ei.target.position.set(Nn.x+(de===1?5:de===3?1:0),T.y,0),Ei.position.copy(Ei.target.position).add(Hl.set(...p))}function Cd(){if(je!=="jeu"||rn||Ks)return;let i=t=>{t&&!Hn&&(Ti=.14),Hn=t},e=t=>{for(let n of Q.sol)if(!n.off&&!Q.mar.includes(n)&&t>n.x0-.1&&t<n.x1+.1&&n.y1<T.y+2.3)return 1;return 0};if(de===0){$t.y=0,$t.x=1;let t=Q.mon.find(s=>s.vie&&!s.s!==1&&s.x>T.x&&s.x-T.x<2.4&&Math.abs(s.y-T.y)<1),n=Q.sol.find(s=>!s.off&&!Q.mar.includes(s)&&s.x0>T.x&&s.x0-T.x<1.4&&s.y1>T.y+.3);if(T.sol&&!Hn){if(T.x>71&&T.x<74&&Q.mv.y1>4){$t.x=T.x>71.3?-.4:0;return}if(T.x>74&&T.x<78&&Q.mv.y1<3.4&&T.x>76.6){$t.x=0;return}(t||n||!e(T.x+.75))&&i(1)}else T.sol?i(0):T.vy<0&&i(T.x>54?T.x<62:0)}else if(de===2){let t=Cd.g||(Cd.g=1),n=[...Q.pla.filter(l=>!l.on).map(l=>[l.x,l.z]),[Ue+31,0]],s=(l,u)=>[Math.round((l-Ue)/2),Math.round(u/2)],r=(l,u)=>l+","+u,o=(l,u)=>u<-6||u>6||l<-2||l>16||Q.sol.some(h=>!h.off&&h.y1>5&&h!==0&&Ue+l*2>h.x0&&Ue+l*2<h.x1&&u*2>h.z0&&u*2<h.z1),a=s(T.x,T.z),c=null;for(let l of n){let u=s(...l),h=[a],f={[r(...a)]:null},d=0;for(;h.length;){let y=h.shift();if(y[0]===u[0]&&y[1]===u[1]){d=1;break}for(let[m,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=[y[0]+m,y[1]+p];r(...M)in f||o(...M)||(f[r(...M)]=y,h.push(M))}}if(!d)continue;let g=[u];for(;f[r(...g[0])];)g.unshift(f[r(...g[0])]);if((!c||g.length<c.length)&&(c=g),n.length>1&&l===n[n.length-2])break}if($t.x=$t.y=0,c){let l=c[Math.min(1,c.length-1)],u=Ue+l[0]*2-T.x,h=l[1]*2-T.z,f=Math.hypot(u,h)||1;$t.y=u/f,$t.x=h/f}i(T.sol&&!Hn&&Q.mon.some(l=>l.vie&&Math.hypot(l.x-T.x,l.z-T.z)<2)?1:0)}else{let t=de+1,n=t===2?hs:$n,s=Q.gri[t],r=Math.floor((T.x-n)/Kt),o=p=>(p-1)*Ln,a=(p,M)=>p<0||p>=s.length||s[p][M]&&s[p][M].e<1&&!(s[p][M].c&&t===2),c=(p,M)=>Q.obs.find(w=>w.s===t&&w.vie&&Math.abs(w.x-(n+(p+.5)*Kt))<1&&(w.k==="L"||Math.abs(w.z-o(M))<.5)),l=1,u=-9,h=Math.round(T.z/Ln+1);for(let p=0;p<3;p++){let M=-Math.abs(p-h)*.4;for(let w=r+1;w<r+5;w++){a(w,p)||(M-=1.2/(w-r));let b=c(w,p);b&&(M-=b.k==="P"?6/(w-r):1.2)}M>u&&(u=M,l=p)}let f=o(l)-T.z;$t.x=ft(f*1.2,-1,1)*(de===3?-1:1),$t.y=0;let d=(T.x-n)/Kt,g=Math.floor(d+.32),y=c(Math.floor(d+.85),h),m=Q.mon.find(p=>p.vie&&p.j&&p.x>T.x&&p.x-T.x<3.2&&Math.abs(p.z-T.z)<1.2);if(T.sol&&!Hn)(!a(g,h)||y&&y.k!=="P"||m)&&i(1);else if(T.sol)i(0);else{let p=Math.floor(d);i(!a(p,h)||!a(Math.floor(d+.3),h)||T.vy>0?Hn:0)}}}function zg(){Zs.render(Ye,Un)}function Ka(){let i=innerWidth,e=innerHeight;Zs.setPixelRatio(Math.min(devicePixelRatio||1,Ys)),Zs.setSize(i,e,!1),Un.aspect=i/e,Un.updateProjectionMatrix();let t=e*Zs.getPixelRatio()/2/Math.tan(Un.fov*Math.PI/360);Fe.mat.uniforms.h.value=t,Q&&(Q.halo.material.uniforms.h.value=t)}var Ys=2,Eg=0,zl=0,Id=0,Ad=0,Rg=0;addEventListener("resize",Ka);var ye={get vue(){return de},get et(){return je},get cd(){return wi},get rot(){return Qt},get ngem(){return Ri},get tps(){return Ai},get oeil(){return vn>0},sol:(i,e)=>Rd(i,e)[0],mur(i,e,t){for(let n of Q.sol)if(!n.off&&i>n.x0&&i<n.x1&&t>n.z0&&t<n.z1&&e>n.y0&&e<n.y1-.25)return 1;return 0},geste(){let i=li.Lance;i.reset().setEffectiveWeight(9).play(),i.fadeOut(.55)},choc(i){Ga=1.1,Xt("\u{1F4A5} Le gardien ralentit !","rose",1300)},get gap(){return Rn},set gap(i){Rn=i},set bat(i){Wn=Math.max(Wn,i)},sauter(i,e,t,n){i=e<94?0:e<Ue-7?1:e<Ue+29?2:3,de=i,ql=i,T.x=e,T.y=t,T.z=n,T.vx=T.vy=T.vz=0,T.sol=0,wi=Qt=vn=0,rn=0,vs=1,Ci=1,Rn=Math.max(Rn,9);for(let s of Q.dal)s.e&&s.x>e-5&&(s.e=0,s.t=s.d=0,Q.im.setMatrixAt(s.n,W(s.x,s.y,s.z)));Q.im.instanceMatrix.needsUpdate=!0,Q.go.g.visible=i===3,hn.niveau(i),Math.abs(Nn.x-e)>25&&Nn.set(e+Bi[i].ax,t+Bi[i].ay,0),Nd=null,ti()},dalle(i){let e=Q.pla[i];e&&!e.on&&Og(e)},partie(i,e){Ba(i,e),je="menu",$a(i),en.dep>0&&_s("PR\xCATS ?",i==="duel"?"Le premier arriv\xE9 gagne !":"Tous ensemble contre les monstres !")},menu(){je!=="menu"&&(Z("ath").hidden=!0,document.body.classList.remove("bravo"),Ba("normal"),ys(),Ri=Za=0,Vo(0),je="menu"),xs("menu"),Yl()}};function kg(i){if(requestAnimationFrame(kg),!Q||window.__stop)return;let e=Math.min(.05,(i-Id)/1e3||.016);if(Id=i,kl)return;if(Ad+=e,++Rg===90){let n=Ad/90;Eg?n>.043&&Ys>1&&(Ys=Math.max(1,Ys-.35),Ka()):n>.0235&&Ys>1?(zl&&zl-n<.0025&&n<.0365?(Eg=1,Ys=1.7):(zl=n,Ys=Math.max(1,Ys-.35)),Ka()):zl=0,Rg=0,Ad=0}let t=e>.024?2:1;for(let n=0;n<t;n++)Ug(e/t);Jm(),zg()}requestAnimationFrame(kg);var zi=Z("st"),Pd=Z("bt");addEventListener("pointerdown",i=>{je!=="jeu"||i.target.closest("button")||(hn.go(),i.clientX<innerWidth*.6&&!ei?(ei={i:i.pointerId,x:i.clientX,y:i.clientY},zi.style.left=i.clientX+"px",zi.style.top=i.clientY+"px",zi.classList.add("on")):Ja(1,i.pointerId))});addEventListener("pointermove",i=>{if(!ei||i.pointerId!==ei.i)return;let e=(i.clientX-ei.x)/42,t=(ei.y-i.clientY)/42,n=Math.hypot(e,t);if(n>1.5){let s=(n-1.5)*42/n;ei.x+=e*s,ei.y-=t*s}n>1&&(e/=n,t/=n),$t.x=Math.abs(e)<.16?0:e,$t.y=Math.abs(t)<.16?0:t,zi.style.left=ei.x+"px",zi.style.top=ei.y+"px",zi.firstChild.style.transform=`translate(${e*34}px,${-t*34}px)`});var Vg=null;function Ja(i,e){i?(Vg=e,Ti=.14,Hn=1,Pd.classList.add("on")):(Hn=0,Pd.classList.remove("on"))}var Gg=i=>{ei&&i.pointerId===ei.i&&(ei=null,$t.x=$t.y=0,zi.classList.remove("on"),zi.firstChild.style.transform="",zi.style.left=zi.style.top=""),i.pointerId===Vg&&Ja(0)};addEventListener("pointerup",Gg);addEventListener("pointercancel",Gg);Pd.addEventListener("pointerdown",i=>{i.preventDefault(),hn.go(),Ja(1,i.pointerId)});Z("oe").addEventListener("pointerdown",i=>{i.preventDefault(),Od()});setInterval(()=>{Z("oe").classList.toggle("vide",ja>0)},200);var Si={},Hg=i=>{if(i.target&&i.target.tagName==="INPUT")return;let e=i.type==="keydown";if(i.repeat){/Arrow|Space/.test(i.code)&&i.preventDefault();return}Si[i.code]=e,/Arrow|Space/.test(i.code)&&i.preventDefault(),(i.code==="Space"||(de===0||de===1||de===3)&&/ArrowUp|KeyW|KeyZ/.test(i.code)&&!vn)&&(e?Ja(1,"k"):Ja(0)),e&&i.code==="KeyE"&&Od(),e&&/KeyF|ShiftLeft|ShiftRight/.test(i.code)&&Dl(),$t.x=(Si.ArrowRight||Si.KeyD?1:0)-(Si.ArrowLeft||Si.KeyA||Si.KeyQ?1:0),$t.y=(Si.ArrowUp||Si.KeyW||Si.KeyZ?1:0)-(Si.ArrowDown||Si.KeyS?1:0),e&&(i.code==="Enter"||i.code==="Space")&&!Z("tuto").hidden?(i.preventDefault(),Z("tuto").querySelector("button").click()):e&&(i.code==="Enter"||i.code==="Space")&&(!Z("menu").hidden||!Z("fin").hidden)&&(i.preventDefault(),Z("fin").hidden?Z("go").click():$a())};addEventListener("keydown",Hg);addEventListener("keyup",Hg);Z("pou").onclick=()=>Ul(1);Z("gx").onclick=()=>Ul(0);Z("aid").onclick=()=>{hn.go(),cg()};Z("go").onclick=()=>{hn.go(),Hs("normal",()=>{en.mode="normal",$a()})};Z("re").onclick=()=>$a();Z("ac").onclick=()=>ye.menu();Z("so").onclick=()=>{Z("so").textContent=hn.bascule()?"\u266A":"\u2715"};document.addEventListener("visibilitychange",()=>{kl=document.hidden,kl&&Q&&ys(),hn.pause(kl),Id=performance.now()});["gesturestart","contextmenu","selectstart","dblclick"].forEach(i=>document.addEventListener(i,e=>e.preventDefault()));document.addEventListener("touchmove",i=>i.preventDefault(),{passive:!1});Ka();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
