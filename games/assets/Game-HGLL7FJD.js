import{a as bc,b as Zr,c as Hn,d as Ri,e as gn,g as _c}from"./chunk-F227RTIS.js";import{A as Vs,D as wc,E as Lc,F as Pc,G as Vt,H as yi,I as Kr,J as Cc,K as Bc,L as kc,M as vi,N as Os,O as Ys,P as Hc,Q as Jc,R as $c,S as Fc,T as qr,U as Nc,V as Vc,W as Wr,X as us,Y as Oc,a as cs,b as ls,c as xc,d as zr,e as Js,f as Sc,h as $s,j as Dc,k as Uc,l as Xr,m as jr,n as Tc,o as Fs,p as Rn,q as Ec,r as mt,s as ut,t as Ns,u as Gr,v as Qr,w as _t,y as Ac,z as Ic}from"./chunk-6K67WKUV.js";import{c as Xt,d as Hs,e as kn,k as Mc}from"./chunk-N4W3LOU5.js";var ot=Xt(Hs());var Yc="./ignition-AT4B3Q4O.mp3";var Zc=new URL(Yc,import.meta.url).href;var zc="./footstep_concrete-6WCKFDDT.ogg";var Xc=new URL(zc,import.meta.url).href;var jc="./footstep_snow-3LAWUNDG.ogg";var Gc=new URL(jc,import.meta.url).href;var Qc="./footstep_grass-CVCC5Q4F.ogg";var Kc=new URL(Qc,import.meta.url).href;var qc="./impact_metal_heavy-ODKLUSB7.ogg";var Wc=new URL(qc,import.meta.url).href;var el="./impact_metal_light-BVAIZFBN.ogg";var tl=new URL(el,import.meta.url).href;var nl="./impact_metal_medium-35QZ3S7Z.ogg";var il=new URL(nl,import.meta.url).href;var sl="./impact_plate_heavy-7NEZXLBF.ogg";var rl=new URL(sl,import.meta.url).href;var al="./impact_glass_heavy-2PXLJ6P3.ogg";var ol=new URL(al,import.meta.url).href;var cl="./impact_punch_heavy-CFEZHQ35.ogg";var ll=new URL(cl,import.meta.url).href;var ul="./door_open-KJI4CU2H.ogg";var hl=new URL(ul,import.meta.url).href;var dl="./door_close-BUCT7AAW.ogg";var fl=new URL(dl,import.meta.url).href;var pl="./explosion_crunch-UL4IETRZ.ogg";var ml=new URL(pl,import.meta.url).href;var gl="./low_frequency_explosion-JVGFMFQR.ogg";var Rl=new URL(gl,import.meta.url).href;var yl="./laser_large-FJ2LO73V.ogg";var vl=new URL(yl,import.meta.url).href;var bl="./laser_small-YFH3PURP.ogg";var Ml=new URL(bl,import.meta.url).href;var _l="./laser_retro-LASSNSFN.ogg";var xl=new URL(_l,import.meta.url).href;var Sl="./force_field-UZNH6YMM.ogg";var Dl=new URL(Sl,import.meta.url).href;var Ul="./thruster_fire-HLJP7ADP.ogg";var Tl=new URL(Ul,import.meta.url).href;var El="./space_engine_low-6FJJF7PW.ogg";var Al=new URL(El,import.meta.url).href;var Il="./computer_noise-Y6PJCTWI.ogg";var wl=new URL(Il,import.meta.url).href;var Ll={footstep_concrete:Xc,footstep_snow:Gc,footstep_grass:Kc,impact_metal_heavy:Wc,impact_metal_light:tl,impact_metal_medium:il,impact_plate_heavy:rl,impact_glass_heavy:ol,impact_punch_heavy:ll,door_open:hl,door_close:fl,explosion_crunch:ml,low_frequency_explosion:Rl,laser_large:vl,laser_small:Ml,laser_retro:xl,force_field:Dl,thruster_fire:Tl,space_engine_low:Al,computer_noise:wl};var Pl={fire:["laser_small",.23,.83,.45],cannon:["laser_large",.56,.71,.69],heavy:["laser_large",.48,1,.5],reload:["impact_metal_light",.34,1,.61],jump:["thruster_fire",.43,1.15,.46],stomp:["impact_plate_heavy",.48,.7,.85],explosion:["explosion_crunch",.77,.77,.8],grapple:["door_open",.53,1.28,.51],slide:["footstep_grass",.55,.75,.26],hatch:["door_close",.53,.78,.65],warning:["laser_retro",.22,1.2,.35],deploy:["space_engine_low",2.9,1,.45],eject:["low_frequency_explosion",1.4,1.35,.61],wind:["space_engine_low",.74,1.12,.12],concrete:["footstep_concrete",.105,.86,.5],industrial:["impact_metal_heavy",.16,.72,.34],metal:["impact_metal_medium",.24,1,.38],maintenance:["footstep_snow",.31,1,.41],slope:["impact_metal_light",.21,.9,.29],complete:["force_field",.91,.81,.4],announcement:["computer_noise",.38,1.22,.22],melee:["impact_punch_heavy",.46,1,.59],glass:["impact_glass_heavy",.24,1,.49]};function Cl(){let n,e,t={},i=!1,s=!1,r=new Set,a=new AbortController;function o(c,h){if(i=c,!(s||!window.AudioContext)){if(!c){e?.pause(),n?.suspend().catch(()=>{});return}n||(n=new AudioContext,e=new Audio(Zc),e.loop=!0,e.volume=.19,Object.entries(Ll).forEach(([u,d])=>{fetch(d,{signal:a.signal}).then(f=>f.arrayBuffer()).then(f=>n.decodeAudioData(f)).then(f=>{s||(t[u]=f)}).catch(()=>{})})),n.resume().catch(()=>{}),h?e.play().catch(()=>{}):e.pause()}}function l(c,h=0,u=0){if(!i||!t||r.size>26||h>48||s)return;let[d,f,g,M]=Pl[c]||Pl.concrete;if(!t[d])return;e&&h<6&&(e.volume=["complete","warning","eject","explosion","deploy","cannon"].includes(c)?.085:.19);let m=n.createBufferSource(),p=n.createGain();m.buffer=t[d],m.playbackRate.value=g,p.gain.value=M/(1+h*.25);let _=n.createStereoPanner?.();m.connect(p),_?(_.pan.value=u,p.connect(_).connect(n.destination)):p.connect(n.destination);let E=Math.min(f,m.buffer.duration)/g;p.gain.setValueAtTime(p.gain.value,n.currentTime+Math.max(0,E-.052)),p.gain.linearRampToValueAtTime(0,n.currentTime+E),r.add(m),m.onended=()=>{r.delete(m),m.disconnect(),p.disconnect(),_?.disconnect()},m.start(0,0,f)}return{set:o,play:l,close(){s=!0,a.abort(),e&&(e.pause(),e.removeAttribute("src"),e.load());for(let c of r)c.stop();r.clear(),n?.close().catch(()=>{}),t=null}}}var Fr=Xt(Hs());var bd=0,Bl=1,Md=2;var Nu=1,_d=2,xn=3,Xn=0,Ht=1,Dn=2,Zn=0,Hi=1,kl=2,Hl=3,Jl=4,xd=5,si=100,Sd=101,Dd=102,Ud=103,Td=104,Ed=200,Ad=201,Id=202,wd=203,Ia=204,wa=205,Ld=206,Pd=207,Cd=208,Bd=209,kd=210,Hd=211,Jd=212,$d=213,Fd=214,La=0,Pa=1,Ca=2,Ni=3,Ba=4,ka=5,Ha=6,Ja=7,zo=0,Nd=1,Vd=2,zn=0,Od=1,Yd=2,Zd=3,zd=4,Xd=5,jd=6,Gd=7;var Vu=300,Vi=301,Oi=302,$a=303,Fa=304,Br=306,xs=1e3,oi=1001,Na=1002,vt=1003,Xo=1004;var Zs=1005;var Gt=1006,ea=1007;var ci=1008;var En=1009,Ou=1010,Yu=1011,Ss=1012,jo=1013,li=1014,un=1015,Is=1016,Go=1017,Qo=1018,Yi=1020,Zu=35902,zu=1021,Xu=1022,sn=1023,ju=1024,Gu=1025,Ji=1026,Zi=1027,Ko=1028,qo=1029,Qu=1030,Wo=1031;var ec=1033,pr=33776,mr=33777,gr=33778,Rr=33779,Va=35840,Oa=35841,Ya=35842,Za=35843,za=36196,Xa=37492,ja=37496,Ga=37808,Qa=37809,Ka=37810,qa=37811,Wa=37812,eo=37813,to=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,co=37821,yr=36492,lo=36494,uo=36495,Ku=36283,ho=36284,fo=36285,po=36286;var vr=2300,mo=2301,ta=2302,$l=2400,Fl=2401,Nl=2402;var Qd=3200,Kd=3201;var qu=0,qd=1,Yn="",yt="srgb",ns="srgb-linear",kr="linear",tt="srgb";var bi=7680;var Vl=519,Wd=512,ef=513,tf=514,Wu=515,nf=516,sf=517,rf=518,af=519,Ol=35044;var Yl="300 es",Un=2e3,br=2001,jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zl=1234567,bs=Math.PI/180,Ds=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function tc(n,e){return(n%e+e)%e}function of(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ms(n,e,t){return(1-t)*n+t*e}function lf(n,e,t,i){return Ms(n,e,1-Math.exp(-t*i))}function uf(n,e=1){return e-Math.abs(tc(n,e*2)-e)}function hf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function df(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ff(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pf(n,e){return n+Math.random()*(e-n)}function mf(n){return n*(.5-Math.random())}function gf(n){n!==void 0&&(Zl=n);let e=Zl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rf(n){return n*bs}function yf(n){return n*Ds}function vf(n){return(n&n-1)===0&&n!==0}function bf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _f(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var eh={DEG2RAD:bs,RAD2DEG:Ds,generateUUID:is,clamp:Pt,euclideanModulo:tc,mapLinear:of,inverseLerp:cf,lerp:Ms,damp:lf,pingpong:uf,smoothstep:hf,smootherstep:df,randInt:ff,randFloat:pf,randFloatSpread:mf,seededRandom:gf,degToRad:Rf,radToDeg:yf,isPowerOfTwo:vf,ceilPowerOfTwo:bf,floorPowerOfTwo:Mf,setQuaternionFromProperEuler:_f,normalize:wt,denormalize:Bi},Qe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],M=s[0],m=s[3],p=s[6],_=s[1],E=s[4],b=s[7],U=s[2],S=s[5],R=s[8];return r[0]=a*M+o*_+l*U,r[3]=a*m+o*E+l*S,r[6]=a*p+o*b+l*R,r[1]=c*M+h*_+u*U,r[4]=c*m+h*E+u*S,r[7]=c*p+h*b+u*R,r[2]=d*M+f*_+g*U,r[5]=d*m+f*E+g*S,r[8]=d*p+f*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*i)*M,e[2]=(o*i-s*a)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(na.makeScale(e,t)),this}rotate(e){return this.premultiply(na.makeRotation(-e)),this}translate(e,t){return this.premultiply(na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},na=new $e;function th(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xf(){let n=Mr("canvas");return n.style.display="block",n}var zl={};function ys(n){n in zl||(zl[n]=!0,console.warn(n))}function Sf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Df(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uf(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ge={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===tt&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yn?kr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xl=[.64,.33,.3,.6,.15,.06],jl=[.2126,.7152,.0722],Gl=[.3127,.329],Ql=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[ns]:{primaries:Xl,whitePoint:Gl,transfer:kr,toXYZ:Ql,fromXYZ:Kl,luminanceCoefficients:jl,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:Xl,whitePoint:Gl,transfer:tt,toXYZ:Ql,fromXYZ:Kl,luminanceCoefficients:jl,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});var Mi,go=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mi===void 0&&(Mi=Mr("canvas")),Mi.width=e.width,Mi.height=e.height;let i=Mi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tn(t[i]/255)*255):t[i]=Tn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tf=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ia(s[a].image)):r.push(ia(s[a]))}else r=ia(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ia(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ef=0,Jt=class n extends jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=Gt,a=ci,o=sn,l=En,c=n.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=is(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xs:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xs:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Vu;Jt.DEFAULT_ANISOTROPY=1;var nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(f+1)/2,U=(p+1)/2,S=(h+d)/4,R=(u+M)/4,x=(g+m)/4;return E>b&&E>U?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=R/i):b>U?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=x/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=R/r,s=x/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-M)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends jn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Jt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new _r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Ro{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xr=class extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yo=class extends Jt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=M;return}if(u!==M||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*M,_=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let U=Math.sqrt(E),S=Math.atan2(U,p*_);m=Math.sin(m*S)/U,o=Math.sin(o*S)/U}let b=o*_;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+M*b,m===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sa=new V,ql=new Qt,In=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(r,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(e.matrixWorld),this.union(zs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hs),Xs.subVectors(this.max,hs),_i.subVectors(e.a,hs),xi.subVectors(e.b,hs),Si.subVectors(e.c,hs),Jn.subVectors(xi,_i),$n.subVectors(Si,xi),Kn.subVectors(_i,Si);let t=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-Kn.z,Kn.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,Kn.z,0,-Kn.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-Kn.y,Kn.x,0];return!ra(t,_i,xi,Si,Xs)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,_i,xi,Si,Xs))?!1:(js.crossVectors(Jn,$n),t=[js.x,js.y,js.z],ra(t,_i,xi,Si,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(en).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yn=[new V,new V,new V,new V,new V,new V,new V,new V],en=new V,zs=new In,_i=new V,xi=new V,Si=new V,Jn=new V,$n=new V,Kn=new V,hs=new V,Xs=new V,js=new V,qn=new V;function ra(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qn.fromArray(n,r);let o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=e.dot(qn),c=t.dot(qn),h=i.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Af=new In,ds=new V,aa=new V,ui=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Af.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(aa)),this.expandByPoint(ds.copy(e.center).sub(aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vn=new V,oa=new V,Gs=new V,Fn=new V,ca=new V,Qs=new V,la=new V,vo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){oa.copy(e).add(t).multiplyScalar(.5),Gs.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(oa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gs),o=Fn.dot(this.direction),l=-Fn.dot(Gs),c=Fn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oa).addScaledVector(Gs,d),f}intersectSphere(e,t){vn.subVectors(e.center,this.origin);let i=vn.dot(this.direction),s=vn.dot(vn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,i,s,r){ca.subVectors(t,e),Qs.subVectors(i,e),la.crossVectors(ca,Qs);let a=this.direction.dot(la),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,e);let l=o*this.direction.dot(Qs.crossVectors(Fn,Qs));if(l<0)return null;let c=o*this.direction.dot(ca.cross(Fn));if(c<0||l+c>a)return null;let h=-o*Fn.dot(la);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,M,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,M,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,M,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-M*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(If,e,wf)}lookAt(e,t,i){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Nn.crossVectors(i,Ot),Nn.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Nn.crossVectors(i,Ot)),Nn.normalize(),Ks.crossVectors(Ot,Nn),s[0]=Nn.x,s[4]=Ks.x,s[8]=Ot.x,s[1]=Nn.y,s[5]=Ks.y,s[9]=Ot.y,s[2]=Nn.z,s[6]=Ks.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],M=i[6],m=i[10],p=i[14],_=i[3],E=i[7],b=i[11],U=i[15],S=s[0],R=s[4],x=s[8],v=s[12],y=s[1],D=s[5],P=s[9],w=s[13],k=s[2],L=s[6],B=s[10],Z=s[14],H=s[3],z=s[7],ee=s[11],he=s[15];return r[0]=a*S+o*y+l*k+c*H,r[4]=a*R+o*D+l*L+c*z,r[8]=a*x+o*P+l*B+c*ee,r[12]=a*v+o*w+l*Z+c*he,r[1]=h*S+u*y+d*k+f*H,r[5]=h*R+u*D+d*L+f*z,r[9]=h*x+u*P+d*B+f*ee,r[13]=h*v+u*w+d*Z+f*he,r[2]=g*S+M*y+m*k+p*H,r[6]=g*R+M*D+m*L+p*z,r[10]=g*x+M*P+m*B+p*ee,r[14]=g*v+M*w+m*Z+p*he,r[3]=_*S+E*y+b*k+U*H,r[7]=_*R+E*D+b*L+U*z,r[11]=_*x+E*P+b*B+U*ee,r[15]=_*v+E*w+b*Z+U*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+M*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],_=u*m*c-M*d*c+M*l*f-o*m*f-u*l*p+o*d*p,E=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,b=h*M*c-g*u*c+g*o*f-a*M*f-h*o*p+a*u*p,U=g*u*l-h*M*l-g*o*d+a*M*d+h*o*m-a*u*m,S=t*_+i*E+s*b+r*U;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=_*R,e[1]=(M*d*r-u*m*r-M*s*f+i*m*f+u*s*p-i*d*p)*R,e[2]=(o*m*r-M*l*r+M*s*c-i*m*c-o*s*p+i*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*R,e[4]=E*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=b*R,e[9]=(g*u*r-h*M*r-g*i*f+t*M*f+h*i*p-t*u*p)*R,e[10]=(a*M*r-g*o*r+g*i*c-t*M*c-a*i*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*R,e[12]=U*R,e[13]=(h*M*s-g*u*s+g*i*d-t*M*d-h*i*m+t*u*m)*R,e[14]=(g*o*s-a*M*s-g*i*l+t*M*l+a*i*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,M=a*h,m=a*u,p=o*u,_=l*c,E=l*h,b=l*u,U=i.x,S=i.y,R=i.z;return s[0]=(1-(M+p))*U,s[1]=(f+b)*U,s[2]=(g-E)*U,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+E)*R,s[9]=(m-_)*R,s[10]=(1-(d+M))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),a=Di.set(s[4],s[5],s[6]).length(),o=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],tn.copy(this);let c=1/r,h=1/a,u=1/o;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Un){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,g;if(o===Un)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===br)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Un){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,f=(i+s)*h,g,M;if(o===Un)g=(a+r)*u,M=-2*u;else if(o===br)g=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=M,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Di=new V,tn=new it,If=new V(0,0,0),wf=new V(1,1,1),Nn=new V,Ks=new V,Ot=new V,Wl=new it,eu=new Qt,Kt=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kt.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,tu=new V,Ui=new Qt,bn=new it,qs=new V,fs=new V,Pf=new V,Cf=new Qt,nu=new V(1,0,0),iu=new V(0,1,0),su=new V(0,0,1),ru={type:"added"},Bf={type:"removed"},Ti={type:"childadded",child:null},ua={type:"childremoved",child:null},Ut=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Kt,i=new Qt,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new $e}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qs.copy(e):qs.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(fs,qs,this.up):bn.lookAt(qs,fs,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(bn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),ua.child=e,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Cf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new V(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new V,Mn=new V,ha=new V,_n=new V,Ei=new V,Ai=new V,au=new V,da=new V,fa=new V,pa=new V,ma=new nt,ga=new nt,Ra=new nt,ri=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),nn.subVectors(e,t),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){nn.subVectors(s,t),Mn.subVectors(i,t),ha.subVectors(e,t);let a=nn.dot(nn),o=nn.dot(Mn),l=nn.dot(ha),c=Mn.dot(Mn),h=Mn.dot(ha),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ma.setScalar(0),ga.setScalar(0),Ra.setScalar(0),ma.fromBufferAttribute(e,t),ga.fromBufferAttribute(e,i),Ra.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ma,r.x),a.addScaledVector(ga,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(e,t,i,s){return nn.subVectors(i,t),Mn.subVectors(e,t),nn.cross(Mn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),nn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ei.subVectors(s,i),Ai.subVectors(r,i),da.subVectors(e,i);let l=Ei.dot(da),c=Ai.dot(da);if(l<=0&&c<=0)return t.copy(i);fa.subVectors(e,s);let h=Ei.dot(fa),u=Ai.dot(fa);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Ei,a);pa.subVectors(e,r);let f=Ei.dot(pa),g=Ai.dot(pa);if(g>=0&&f<=g)return t.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ai,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return au.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(au,o);let p=1/(m+M+d);return a=M*p,o=d*p,t.copy(i).addScaledVector(Ei,a).addScaledVector(Ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function ya(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ge.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Ge.workingColorSpace){if(e=tc(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ya(a,r,e+1/3),this.g=ya(a,r,e),this.b=ya(a,r,e-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(e,t=yt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=nh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ge.fromWorkingColorSpace(At.copy(this),e),Math.round(Pt(At.r*255,0,255))*65536+Math.round(Pt(At.g*255,0,255))*256+Math.round(Pt(At.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.fromWorkingColorSpace(At.copy(this),t);let i=At.r,s=At.g,r=At.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=yt){Ge.fromWorkingColorSpace(At.copy(this),e);let t=At.r,i=At.g,s=At.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Ws);let i=Ms(Vn.h,Ws.h,t),s=Ms(Vn.s,Ws.s,t),r=Ms(Vn.l,Ws.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new ke;ke.NAMES=nh;var kf=0,hi=class extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=is(),this.name="",this.blending=Hi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=wa,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==wa&&(i.blendDst=this.blendDst),this.blendEquation!==si&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$t=class extends hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new V,er=new Qe,Ct=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ol,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}};var Dr=class extends Ct{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ur=class extends Ct{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var It=class extends Ct{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hf=0,jt=new it,va=new Ut,Ii=new V,Yt=new In,ps=new In,xt=new V,rn=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?Ur:Dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return va.lookAt(e),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Yt.min,ps.min),Yt.expandByPoint(xt),xt.addVectors(Yt.max,ps.max),Yt.expandByPoint(xt)):(Yt.expandByPoint(ps.min),Yt.expandByPoint(ps.max))}Yt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xt.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(e,c),xt.add(Ii)),s=Math.max(s,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new V,l[x]=new V;let c=new V,h=new V,u=new V,d=new Qe,f=new Qe,g=new Qe,M=new V,m=new V;function p(x,v,y){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,x),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(M.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[x].add(M),o[v].add(M),o[y].add(M),l[x].add(m),l[v].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let x=0,v=_.length;x<v;++x){let y=_[x],D=y.start,P=y.count;for(let w=D,k=D+P;w<k;w+=3)p(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let E=new V,b=new V,U=new V,S=new V;function R(x){U.fromBufferAttribute(s,x),S.copy(U);let v=o[x];E.copy(v),E.sub(U.multiplyScalar(U.dot(v))).normalize(),b.crossVectors(S,v);let D=b.dot(l[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,D)}for(let x=0,v=_.length;x<v;++x){let y=_[x],D=y.start,P=y.count;for(let w=D,k=D+P;w<k;w+=3)R(e.getX(w+0)),R(e.getX(w+1)),R(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new it,Wn=new vo,tr=new ui,cu=new V,nr=new V,ir=new V,sr=new V,ba=new V,rr=new V,lu=new V,ar=new V,dt=class extends Ut{constructor(e=new rn,t=new $t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ba.fromBufferAttribute(u,e),a?rr.addScaledVector(ba,h):rr.addScaledVector(ba.sub(t),h))}t.add(rr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere),tr.applyMatrix4(r),Wn.copy(e.ray).recast(e.near),!(tr.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(tr,cu)===null||Wn.origin.distanceToSquared(cu)>(e.far-e.near)**2))&&(ou.copy(r).invert(),Wn.copy(e.ray).applyMatrix4(ou),!(i.boundingBox!==null&&Wn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wn)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,U=E;b<U;b+=3){let S=o.getX(b),R=o.getX(b+1),x=o.getX(b+2);s=or(this,p,e,i,c,h,u,S,R,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let _=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=or(this,a,e,i,c,h,u,_,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=_,U=E;b<U;b+=3){let S=b,R=b+1,x=b+2;s=or(this,p,e,i,c,h,u,S,R,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){let _=m,E=m+1,b=m+2;s=or(this,a,e,i,c,h,u,_,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jf(n,e,t,i,s,r,a,o){let l;if(e.side===Ht?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xn,o),l===null)return null;ar.copy(o),ar.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ar);return c<t.near||c>t.far?null:{distance:c,point:ar.clone(),object:n}}function or(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,nr),n.getVertexPosition(l,ir),n.getVertexPosition(c,sr);let h=Jf(n,e,t,i,nr,ir,sr,lu);if(h){let u=new V;ri.getBarycoord(lu,nr,ir,sr,u),s&&(h.uv=ri.getInterpolatedAttribute(s,o,l,c,u,new Qe)),r&&(h.uv1=ri.getInterpolatedAttribute(r,o,l,c,u,new Qe)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};ri.getNormal(nr,ir,sr,d.normal),h.face=d,h.barycoord=u}return h}var hn=class n extends rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function g(M,m,p,_,E,b,U,S,R,x,v){let y=b/R,D=U/x,P=b/2,w=U/2,k=S/2,L=R+1,B=x+1,Z=0,H=0,z=new V;for(let ee=0;ee<B;ee++){let he=ee*D-w;for(let we=0;we<L;we++){let Oe=we*y-P;z[M]=Oe*_,z[m]=he*E,z[p]=k,c.push(z.x,z.y,z.z),z[M]=0,z[m]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(we/R),u.push(1-ee/x),Z+=1}}for(let ee=0;ee<x;ee++)for(let he=0;he<R;he++){let we=d+he+L*ee,Oe=d+he+L*(ee+1),Q=d+(he+1)+L*(ee+1),te=d+(he+1)+L*ee;l.push(we,Oe,te),l.push(Oe,Q,te),H+=6}o.addGroup(f,H,v),f+=H,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Lt(n){let e={};for(let t=0;t<n.length;t++){let i=zi(n[t]);for(let s in i)e[s]=i[s]}return e}function $f(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var Ff={clone:zi,merge:Lt},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends hi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=$f(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Tr=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Un}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new V,uu=new Qe,hu=new Qe,St=class extends Tr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,uu,hu),t.subVectors(hu,uu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wi=-90,Li=1,bo=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new St(wi,Li,e,t);s.layers=this.layers,this.add(s);let r=new St(wi,Li,e,t);r.layers=this.layers,this.add(r);let a=new St(wi,Li,e,t);a.layers=this.layers,this.add(a);let o=new St(wi,Li,e,t);o.layers=this.layers,this.add(o);let l=new St(wi,Li,e,t);l.layers=this.layers,this.add(l);let c=new St(wi,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Er=class extends Jt{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vi,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Er(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:zi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:Zn});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=Gt),new bo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ma=new V,Of=new V,Yf=new $e,Sn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ma.subVectors(i,t).cross(Of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ma),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(Ma).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new ui,cr=new V,Us=class{constructor(e=new Sn,t=new Sn,i=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],M=s[10],m=s[11],p=s[12],_=s[13],E=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,m-f,b-p).normalize(),i[1].setComponents(l+r,d+c,m+f,b+p).normalize(),i[2].setComponents(l+a,d+h,m+g,b+_).normalize(),i[3].setComponents(l-a,d-h,m-g,b-_).normalize(),i[4].setComponents(l-o,d-u,m-M,b-E).normalize(),t===Un)i[5].setComponents(l+o,d+u,m+M,b+E).normalize();else if(t===br)i[5].setComponents(o,u,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Zf(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let M=u[f];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var wn=class n extends rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let E=0;E<c;E++){let b=E*u-r;g.push(b,-_,0),M.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let E=_+c*p,b=_+c*(p+1),U=_+1+c*(p+1),S=_+1+c*p;f.push(E,b,S),f.push(b,U,S)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(M,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Yp=`struct PhysicalMaterial {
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
}`,Zp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,nm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pm=`#ifdef USE_NORMALMAP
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
#endif`,mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Im=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,e0=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#define LAMBERT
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
}`,c0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,u0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,d0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,p0=`#define PHONG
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
}`,m0=`#define STANDARD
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
}`,g0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,y0=`#define TOON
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
}`,v0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,_0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:zf,alphahash_pars_fragment:Xf,alphamap_fragment:jf,alphamap_pars_fragment:Gf,alphatest_fragment:Qf,alphatest_pars_fragment:Kf,aomap_fragment:qf,aomap_pars_fragment:Wf,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:np,beginnormal_vertex:ip,bsdfs:sp,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:op,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:lp,clipping_planes_vertex:up,color_fragment:hp,color_pars_fragment:dp,color_pars_vertex:fp,color_vertex:pp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:yp,displacementmap_vertex:vp,emissivemap_fragment:bp,emissivemap_pars_fragment:Mp,colorspace_fragment:_p,colorspace_pars_fragment:xp,envmap_fragment:Sp,envmap_common_pars_fragment:Dp,envmap_pars_fragment:Up,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Jp,envmap_vertex:Ep,fog_vertex:Ap,fog_pars_vertex:Ip,fog_fragment:wp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:kp,lights_pars_begin:Hp,lights_toon_fragment:$p,lights_toon_pars_fragment:Fp,lights_phong_fragment:Np,lights_phong_pars_fragment:Vp,lights_physical_fragment:Op,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:zp,lights_fragment_end:Xp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:Kp,map_fragment:qp,map_pars_fragment:Wp,map_particle_fragment:em,map_particle_pars_fragment:tm,metalnessmap_fragment:nm,metalnessmap_pars_fragment:im,morphinstance_vertex:sm,morphcolor_vertex:rm,morphnormal_vertex:am,morphtarget_pars_vertex:om,morphtarget_vertex:cm,normal_fragment_begin:lm,normal_fragment_maps:um,normal_pars_fragment:hm,normal_pars_vertex:dm,normal_vertex:fm,normalmap_pars_fragment:pm,clearcoat_normal_fragment_begin:mm,clearcoat_normal_fragment_maps:gm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:ym,opaque_fragment:vm,packing:bm,premultiplied_alpha_fragment:Mm,project_vertex:_m,dithering_fragment:xm,dithering_pars_fragment:Sm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Em,shadowmap_vertex:Am,shadowmask_pars_fragment:Im,skinbase_vertex:wm,skinning_pars_vertex:Lm,skinning_vertex:Pm,skinnormal_vertex:Cm,specularmap_fragment:Bm,specularmap_pars_fragment:km,tonemapping_fragment:Hm,tonemapping_pars_fragment:Jm,transmission_fragment:$m,transmission_pars_fragment:Fm,uv_pars_fragment:Nm,uv_pars_vertex:Vm,uv_vertex:Om,worldpos_vertex:Ym,background_vert:Zm,background_frag:zm,backgroundCube_vert:Xm,backgroundCube_frag:jm,cube_vert:Gm,cube_frag:Qm,depth_vert:Km,depth_frag:qm,distanceRGBA_vert:Wm,distanceRGBA_frag:e0,equirect_vert:t0,equirect_frag:n0,linedashed_vert:i0,linedashed_frag:s0,meshbasic_vert:r0,meshbasic_frag:a0,meshlambert_vert:o0,meshlambert_frag:c0,meshmatcap_vert:l0,meshmatcap_frag:u0,meshnormal_vert:h0,meshnormal_frag:d0,meshphong_vert:f0,meshphong_frag:p0,meshphysical_vert:m0,meshphysical_frag:g0,meshtoon_vert:R0,meshtoon_frag:y0,points_vert:v0,points_frag:b0,shadow_vert:M0,shadow_frag:_0,sprite_vert:x0,sprite_frag:S0},ce={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ln={basic:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Lt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Lt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Lt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Lt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Lt([ce.points,ce.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Lt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Lt([ce.common,ce.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Lt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Lt([ce.sprite,ce.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:Lt([ce.common,ce.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:Lt([ce.lights,ce.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};ln.physical={uniforms:Lt([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var lr={r:0,b:0,g:0},ti=new Kt,D0=new it;function U0(n,e,t,i,s,r,a){let o=new ke(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let E=_.isScene===!0?_.background:null;return E&&E.isTexture&&(E=(_.backgroundBlurriness>0?t:e).get(E)),E}function M(_){let E=!1,b=g(_);b===null?p(o,l):b&&b.isColor&&(p(b,1),E=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,E){let b=g(E);b&&(b.isCubeTexture||b.mapping===Br)?(h===void 0&&(h=new dt(new hn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:zi(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ti.copy(E.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(ti)),h.material.toneMapped=Ge.getTransfer(b.colorSpace)!==tt,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new dt(new wn(2,2),new dn({name:"BackgroundMaterial",uniforms:zi(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(b.colorSpace)!==tt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,E){_.getRGB(lr,ih(n)),i.buffers.color.setClear(lr.r,lr.g,lr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),l=E,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:M,addToRenderList:m}}function T0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,D,P,w,k){let L=!1,B=u(w,P,D);r!==B&&(r=B,c(r.object)),L=f(y,w,P,k),L&&g(y,w,P,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,b(y,D,P,w),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,D,P){let w=P.wireframe===!0,k=i[y.id];k===void 0&&(k={},i[y.id]=k);let L=k[D.id];L===void 0&&(L={},k[D.id]=L);let B=L[w];return B===void 0&&(B=d(l()),L[w]=B),B}function d(y){let D=[],P=[],w=[];for(let k=0;k<t;k++)D[k]=0,P[k]=0,w[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:w,object:y,attributes:{},index:null}}function f(y,D,P,w){let k=r.attributes,L=D.attributes,B=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let ee=k[H],he=L[H];if(he===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;B++}return r.attributesNum!==B||r.index!==w}function g(y,D,P,w){let k={},L=D.attributes,B=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let ee=L[H];ee===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor));let he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),k[H]=he,B++}r.attributes=k,r.attributesNum=B,r.index=w}function M(){let y=r.newAttributes;for(let D=0,P=y.length;D<P;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){let P=r.newAttributes,w=r.enabledAttributes,k=r.attributeDivisors;P[y]=1,w[y]===0&&(n.enableVertexAttribArray(y),w[y]=1),k[y]!==D&&(n.vertexAttribDivisor(y,D),k[y]=D)}function _(){let y=r.newAttributes,D=r.enabledAttributes;for(let P=0,w=D.length;P<w;P++)D[P]!==y[P]&&(n.disableVertexAttribArray(P),D[P]=0)}function E(y,D,P,w,k,L,B){B===!0?n.vertexAttribIPointer(y,D,P,k,L):n.vertexAttribPointer(y,D,P,w,k,L)}function b(y,D,P,w){M();let k=w.attributes,L=P.getAttributes(),B=D.defaultAttributeValues;for(let Z in L){let H=L[Z];if(H.location>=0){let z=k[Z];if(z===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let ee=z.normalized,he=z.itemSize,we=e.get(z);if(we===void 0)continue;let Oe=we.buffer,Q=we.type,te=we.bytesPerElement,oe=Q===n.INT||Q===n.UNSIGNED_INT||z.gpuType===jo;if(z.isInterleavedBufferAttribute){let se=z.data,ge=se.stride,Y=z.offset;if(se.isInstancedInterleavedBuffer){for(let le=0;le<H.locationSize;le++)p(H.location+le,se.meshPerAttribute);y.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let le=0;le<H.locationSize;le++)m(H.location+le);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let le=0;le<H.locationSize;le++)E(H.location+le,he/H.locationSize,Q,ee,ge*te,(Y+he/H.locationSize*le)*te,oe)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)p(H.location+se,z.meshPerAttribute);y.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);n.bindBuffer(n.ARRAY_BUFFER,Oe);for(let se=0;se<H.locationSize;se++)E(H.location+se,he/H.locationSize,Q,ee,he*te,he/H.locationSize*se*te,oe)}}else if(B!==void 0){let ee=B[Z];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(H.location,ee);break;case 3:n.vertexAttrib3fv(H.location,ee);break;case 4:n.vertexAttrib4fv(H.location,ee);break;default:n.vertexAttrib1fv(H.location,ee)}}}}_()}function U(){x();for(let y in i){let D=i[y];for(let P in D){let w=D[P];for(let k in w)h(w[k].object),delete w[k];delete D[P]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;let D=i[y.id];for(let P in D){let w=D[P];for(let k in w)h(w[k].object),delete w[k];delete D[P]}delete i[y.id]}function R(y){for(let D in i){let P=i[D];if(P[y.id]===void 0)continue;let w=P[y.id];for(let k in w)h(w[k].object),delete w[k];delete P[y.id]}}function x(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:x,resetDefaultState:v,dispose:U,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:m,disableUnusedAttributes:_}}function E0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let M=0;M<u;M++)g+=h[M]*d[M];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==sn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let x=R===Is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==En&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==un&&!x)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:b,vertexTextures:U,maxSamples:S}}function I0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Sn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,E=_*4,b=p.clippingState||null;l.value=b,b=h(g,d,E,f);for(let U=0;U!==E;++U)b[U]=t[U];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=l.value,g!==!0||m===null){let p=f+M*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,b=f;E!==M;++E,b+=4)a.copy(u[E]).applyMatrix4(_,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}function w0(n){let e=new WeakMap;function t(a,o){return o===$a?a.mapping=Vi:o===Fa&&(a.mapping=Oi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===$a||o===Fa)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Mo(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ar=class extends Tr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ki=4,du=[.125,.215,.35,.446,.526,.582],ai=20,_a=new Ar,fu=new ke,xa=null,Sa=0,Da=0,Ua=!1,ii=(1+Math.sqrt(5))/2,Pi=1/ii,pu=[new V(-ii,Pi,0),new V(ii,Pi,0),new V(-Pi,0,ii),new V(Pi,0,ii),new V(0,ii,-Pi),new V(0,ii,Pi),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){xa=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xa,Sa,Da),this._renderer.xr.enabled=Ua,e.scissorTest=!1,ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vi||e.mapping===Oi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xa=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:Is,format:sn,colorSpace:ns,depthBuffer:!1},s=mu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=L0(r)),this._blurMaterial=P0(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,i,s){let o=new St(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(fu),h.toneMapping=zn,h.autoClear=!1;let f=new $t({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),g=new dt(new hn,f),M=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,M=!0):(f.color.copy(fu),M=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let E=this._cubeSize;ur(s,_*E,p>2?E:0,E,E),h.setRenderTarget(s),M&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Vi||e.mapping===Oi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ur(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,_a)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pu[(s-r-1)%pu.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ai-1),M=r/g,m=isFinite(r)?1+Math.floor(h*M):ai;m>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ai}`);let p=[],_=0;for(let R=0;R<ai;++R){let x=R/M,v=Math.exp(-x*x/2);p.push(v),R===0?_+=v:R<m&&(_+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;let b=this._sizeLods[s],U=3*b*(s>E-ki?s-E+ki:0),S=4*(this._cubeSize-b);ur(t,U,S,3*b,2*b),l.setRenderTarget(t),l.render(u,_a)}};function L0(n){let e=[],t=[],i=[],s=n,r=n-ki+1+du.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ki?l=du[a-n+ki-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,M=3,m=2,p=1,_=new Float32Array(M*g*f),E=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,x=S>2?0:-1,v=[R,x,0,R+2/3,x,0,R+2/3,x+1,0,R,x,0,R+2/3,x+1,0,R,x+1,0];_.set(v,M*g*S),E.set(d,m*g*S);let y=[S,S,S,S,S,S];b.set(y,p*g*S)}let U=new rn;U.setAttribute("position",new Ct(_,M)),U.setAttribute("uv",new Ct(E,m)),U.setAttribute("faceIndex",new Ct(b,p)),e.push(U),s>ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mu(n,e,t){let i=new An(n,e,t);return i.texture.mapping=Br,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ur(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function P0(n,e,t){let i=new Float32Array(ai),s=new V(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function gu(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ru(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function C0(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===$a||l===Fa,h=l===Vi||l===Oi;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ir(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Ir(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function B0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function k0(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let M=d.morphAttributes[g];for(let m=0,p=M.length;m<p;m++)e.remove(M[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let M=f[g];for(let m=0,p=M.length;m<p;m++)e.update(M[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,M=0;if(f!==null){let _=f.array;M=f.version;for(let E=0,b=_.length;E<b;E+=3){let U=_[E+0],S=_[E+1],R=_[E+2];d.push(U,S,S,R,R,U)}}else if(g!==void 0){let _=g.array;M=g.version;for(let E=0,b=_.length/3-1;E<b;E+=3){let U=E+0,S=E+1,R=E+2;d.push(U,S,S,R,R,U)}}else return;let m=new(th(d)?Ur:Dr)(d,1);m.version=M;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function H0(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,M){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],M[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,M,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*M[_];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function J0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $0(n,e,t){let i=new WeakMap,s=new nt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let v=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),M===!0&&(E=3);let b=o.attributes.position.count*E,U=1;b>e.maxTextureSize&&(U=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*U*4*u),R=new xr(S,b,U,u);R.type=un,R.needsUpdate=!0;let x=E*4;for(let y=0;y<u;y++){let D=m[y],P=p[y],w=_[y],k=b*U*4*y;for(let L=0;L<D.count;L++){let B=L*x;f===!0&&(s.fromBufferAttribute(D,L),S[k+B+0]=s.x,S[k+B+1]=s.y,S[k+B+2]=s.z,S[k+B+3]=0),g===!0&&(s.fromBufferAttribute(P,L),S[k+B+4]=s.x,S[k+B+5]=s.y,S[k+B+6]=s.z,S[k+B+7]=0),M===!0&&(s.fromBufferAttribute(w,L),S[k+B+8]=s.x,S[k+B+9]=s.y,S[k+B+10]=s.z,S[k+B+11]=w.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Qe(b,U)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function F0(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var wr=class extends Jt{constructor(e,t,i,s,r,a,o,l,c,h=Ji){if(h!==Ji&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ji&&(i=li),i===void 0&&h===Zi&&(i=Yi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vt,this.minFilter=l!==void 0?l:vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rh=new Jt,yu=new wr(1,1),ah=new xr,oh=new yo,ch=new Er,vu=[],bu=[],Mu=new Float32Array(16),_u=new Float32Array(9),xu=new Float32Array(4);function ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hr(n,e){let t=bu[e];t===void 0&&(t=new Int32Array(e),bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function N0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function V0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),Mt(t,e)}}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),Mt(t,e)}}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),Mt(t,e)}}function Z0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,i))return;xu.set(i),n.uniformMatrix2fv(this.addr,!1,xu),Mt(t,i)}}function z0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,i))return;_u.set(i),n.uniformMatrix3fv(this.addr,!1,_u),Mt(t,i)}}function X0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(bt(t,i))return;Mu.set(i),n.uniformMatrix4fv(this.addr,!1,Mu),Mt(t,i)}}function j0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),Mt(t,e)}}function Q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),Mt(t,e)}}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),Mt(t,e)}}function q0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function W0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),Mt(t,e)}}function eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),Mt(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),Mt(t,e)}}function ng(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yu.compareFunction=Wu,r=yu):r=rh,t.setTexture2D(e||r,s)}function ig(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||oh,s)}function sg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ch,s)}function rg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ah,s)}function ag(n){switch(n){case 5126:return N0;case 35664:return V0;case 35665:return O0;case 35666:return Y0;case 35674:return Z0;case 35675:return z0;case 35676:return X0;case 5124:case 35670:return j0;case 35667:case 35671:return G0;case 35668:case 35672:return Q0;case 35669:case 35673:return K0;case 5125:return q0;case 36294:return W0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(n,e){n.uniform1fv(this.addr,e)}function cg(n,e){let t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function lg(n,e){let t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function ug(n,e){let t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function hg(n,e){let t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dg(n,e){let t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function fg(n,e){let t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pg(n,e){n.uniform1iv(this.addr,e)}function mg(n,e){n.uniform2iv(this.addr,e)}function gg(n,e){n.uniform3iv(this.addr,e)}function Rg(n,e){n.uniform4iv(this.addr,e)}function yg(n,e){n.uniform1uiv(this.addr,e)}function vg(n,e){n.uniform2uiv(this.addr,e)}function bg(n,e){n.uniform3uiv(this.addr,e)}function Mg(n,e){n.uniform4uiv(this.addr,e)}function _g(n,e,t){let i=this.cache,s=e.length,r=Hr(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||rh,r[a])}function xg(n,e,t){let i=this.cache,s=e.length,r=Hr(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||oh,r[a])}function Sg(n,e,t){let i=this.cache,s=e.length,r=Hr(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ch,r[a])}function Dg(n,e,t){let i=this.cache,s=e.length,r=Hr(t,s);bt(i,r)||(n.uniform1iv(this.addr,r),Mt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ah,r[a])}function Ug(n){switch(n){case 5126:return og;case 35664:return cg;case 35665:return lg;case 35666:return ug;case 35674:return hg;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return Rg;case 5125:return yg;case 36294:return vg;case 36295:return bg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Dg}}var _o=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},xo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},So=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function Su(n,e){n.seq.push(e),n.map[e.id]=e}function Tg(n,e,t){let i=n.name,s=i.length;for(Ta.lastIndex=0;;){let r=Ta.exec(i),a=Ta.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Su(t,c===void 0?new _o(o,n,e):new xo(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new So(o),Su(t,u)),t=u}}}var Fi=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Tg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Du(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Eg=37297,Ag=0;function Ig(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Uu=new $e;function wg(n){Ge._getMatrix(Uu,Ge.workingColorSpace,n);let e=`mat3( ${Uu.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ig(n.getShaderSource(e),a)}else return s}function Lg(n,e){let t=wg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Pg(n,e){let t;switch(e){case Od:t="Linear";break;case Yd:t="Reinhard";break;case Zd:t="Cineon";break;case zd:t="ACESFilmic";break;case jd:t="AgX";break;case Gd:t="Neutral";break;case Xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hr=new V;function Cg(){Ge.getLuminanceCoefficients(hr);let n=hr.x.toFixed(4),e=hr.y.toFixed(4),t=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function kg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vs(n){return n!==""}function Eu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Au(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(n){return n.replace(Jg,Fg)}var $g=new Map;function Fg(n,e){let t=Ne[e];if(t===void 0){let i=$g.get(e);if(i!==void 0)t=Ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Do(t)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(n){return n.replace(Ng,Vg)}function Vg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Og(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_d?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Yg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vi:case Oi:e="ENVMAP_TYPE_CUBE";break;case Br:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Oi&&(e="ENVMAP_MODE_REFRACTION"),e}function zg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zo:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case Vd:e="ENVMAP_BLENDING_ADD";break}return e}function Xg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function jg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Og(t),c=Yg(t),h=Zg(t),u=zg(t),d=Xg(t),f=Bg(t),g=kg(r),M=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(m=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[wu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?Ne.tonemapping_pars_fragment:"",t.toneMapping!==zn?Pg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vs).join(`
`)),a=Do(a),a=Eu(a,t),a=Au(a,t),o=Do(o),o=Eu(o,t),o=Au(o,t),a=Iu(a),o=Iu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=_+m+a,b=_+p+o,U=Du(s,s.VERTEX_SHADER,E),S=Du(s,s.FRAGMENT_SHADER,b);s.attachShader(M,U),s.attachShader(M,S),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function R(D){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(M).trim(),w=s.getShaderInfoLog(U).trim(),k=s.getShaderInfoLog(S).trim(),L=!0,B=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,U,S);else{let Z=Tu(s,U,"vertex"),H=Tu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+Z+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(w===""||k==="")&&(B=!1);B&&(D.diagnostics={runnable:L,programLog:P,vertexShader:{log:w,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(U),s.deleteShader(S),x=new Fi(s,M),v=Hg(s,M)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(M,Eg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ag++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=U,this.fragmentShader=S,this}var Gg=0,Uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new To(e),t.set(e,i)),i}},To=class{constructor(e){this.id=Gg++,this.code=e,this.usedTimes=0}};function Qg(n,e,t,i,s,r,a){let o=new Sr,l=new Uo,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,D,P,w){let k=P.fog,L=w.geometry,B=v.isMeshStandardMaterial?P.environment:null,Z=(v.isMeshStandardMaterial?t:e).get(v.envMap||B),H=Z&&Z.mapping===Br?Z.image.height:null,z=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let ee=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,he=ee!==void 0?ee.length:0,we=0;L.morphAttributes.position!==void 0&&(we=1),L.morphAttributes.normal!==void 0&&(we=2),L.morphAttributes.color!==void 0&&(we=3);let Oe,Q,te,oe;if(z){let et=ln[z];Oe=et.vertexShader,Q=et.fragmentShader}else Oe=v.vertexShader,Q=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),oe=l.getFragmentShaderID(v);let se=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Y=w.isInstancedMesh===!0,le=w.isBatchedMesh===!0,Me=!!v.map,Te=!!v.matcap,Ee=!!Z,$=!!v.aoMap,Dt=!!v.lightMap,Ve=!!v.bumpMap,Ye=!!v.normalMap,Ie=!!v.displacementMap,Ze=!!v.emissiveMap,Ae=!!v.metalnessMap,I=!!v.roughnessMap,T=v.anisotropy>0,O=v.clearcoat>0,q=v.dispersion>0,ie=v.iridescence>0,W=v.sheen>0,De=v.transmission>0,de=T&&!!v.anisotropyMap,ye=O&&!!v.clearcoatMap,je=O&&!!v.clearcoatNormalMap,re=O&&!!v.clearcoatRoughnessMap,ve=ie&&!!v.iridescenceMap,Pe=ie&&!!v.iridescenceThicknessMap,Ce=W&&!!v.sheenColorMap,be=W&&!!v.sheenRoughnessMap,Xe=!!v.specularMap,Fe=!!v.specularColorMap,st=!!v.specularIntensityMap,J=De&&!!v.transmissionMap,ue=De&&!!v.thicknessMap,G=!!v.gradientMap,ne=!!v.alphaMap,me=v.alphaTest>0,fe=!!v.alphaHash,He=!!v.extensions,pt=zn;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(pt=n.toneMapping);let Tt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:Oe,fragmentShader:Q,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:le,batchingColor:le&&w._colorsTexture!==null,instancing:Y,instancingColor:Y&&w.instanceColor!==null,instancingMorph:Y&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ns,alphaToCoverage:!!v.alphaToCoverage,map:Me,matcap:Te,envMap:Ee,envMapMode:Ee&&Z.mapping,envMapCubeUVHeight:H,aoMap:$,lightMap:Dt,bumpMap:Ve,normalMap:Ye,displacementMap:d&&Ie,emissiveMap:Ze,normalMapObjectSpace:Ye&&v.normalMapType===qd,normalMapTangentSpace:Ye&&v.normalMapType===qu,metalnessMap:Ae,roughnessMap:I,anisotropy:T,anisotropyMap:de,clearcoat:O,clearcoatMap:ye,clearcoatNormalMap:je,clearcoatRoughnessMap:re,dispersion:q,iridescence:ie,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:W,sheenColorMap:Ce,sheenRoughnessMap:be,specularMap:Xe,specularColorMap:Fe,specularIntensityMap:st,transmission:De,transmissionMap:J,thicknessMap:ue,gradientMap:G,opaque:v.transparent===!1&&v.blending===Hi&&v.alphaToCoverage===!1,alphaMap:ne,alphaTest:me,alphaHash:fe,combine:v.combine,mapUv:Me&&M(v.map.channel),aoMapUv:$&&M(v.aoMap.channel),lightMapUv:Dt&&M(v.lightMap.channel),bumpMapUv:Ve&&M(v.bumpMap.channel),normalMapUv:Ye&&M(v.normalMap.channel),displacementMapUv:Ie&&M(v.displacementMap.channel),emissiveMapUv:Ze&&M(v.emissiveMap.channel),metalnessMapUv:Ae&&M(v.metalnessMap.channel),roughnessMapUv:I&&M(v.roughnessMap.channel),anisotropyMapUv:de&&M(v.anisotropyMap.channel),clearcoatMapUv:ye&&M(v.clearcoatMap.channel),clearcoatNormalMapUv:je&&M(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&M(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&M(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&M(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&M(v.sheenColorMap.channel),sheenRoughnessMapUv:be&&M(v.sheenRoughnessMap.channel),specularMapUv:Xe&&M(v.specularMap.channel),specularColorMapUv:Fe&&M(v.specularColorMap.channel),specularIntensityMapUv:st&&M(v.specularIntensityMap.channel),transmissionMapUv:J&&M(v.transmissionMap.channel),thicknessMapUv:ue&&M(v.thicknessMap.channel),alphaMapUv:ne&&M(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ye||T),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!L.attributes.uv&&(Me||ne),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:w.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:we,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:Me&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)===tt,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)===tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Dn,flipSided:v.side===Ht,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)y.push(D),y.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(_(y,v),E(y,v),y.push(n.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function _(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function E(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)}function b(v){let y=g[v.type],D;if(y){let P=ln[y];D=Ff.clone(P.uniforms)}else D=v.uniforms;return D}function U(v,y){let D;for(let P=0,w=h.length;P<w;P++){let k=h[P];if(k.cacheKey===y){D=k,++D.usedTimes;break}}return D===void 0&&(D=new jg(n,y,v,r),h.push(D)),D}function S(v){if(--v.usedTimes===0){let y=h.indexOf(v);h[y]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function x(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:U,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:x}}function Kg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pu(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,M,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:M,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=M,p.group=m),e++,p}function o(u,d,f,g,M,m){let p=a(u,d,f,g,M,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,M,m){let p=a(u,d,f,g,M,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||qg),i.length>1&&i.sort(d||Lu),s.length>1&&s.sort(d||Lu)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Wg(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Pu,n.set(i,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function e1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new ke};break;case"SpotLight":t={position:new V,direction:new V,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function t1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var n1=0;function i1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function s1(n){let e=new e1,t=t1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,r=new it,a=new it;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,_=0,E=0,b=0,U=0,S=0,R=0;c.sort(i1);for(let v=0,y=c.length;v<y;v++){let D=c[v],P=D.color,w=D.intensity,k=D.distance,L=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=P.r*w,u+=P.g*w,d+=P.b*w;else if(D.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(D.sh.coefficients[B],w);R++}else if(D.isDirectionalLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,H=t.get(D);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=D.shadow.matrix,_++}i.directional[f]=B,f++}else if(D.isSpotLight){let B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(P).multiplyScalar(w),B.distance=k,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[M]=B;let Z=D.shadow;if(D.map&&(i.spotLightMap[U]=D.map,U++,Z.updateMatrices(D),D.castShadow&&S++),i.spotLightMatrix[M]=Z.matrix,D.castShadow){let H=t.get(D);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=L,b++}M++}else if(D.isRectAreaLight){let B=e.get(D);B.color.copy(P).multiplyScalar(w),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=B,m++}else if(D.isPointLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let Z=D.shadow,H=t.get(D);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=B,g++}else if(D.isHemisphereLight){let B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(w),B.groundColor.copy(D.groundColor).multiplyScalar(w),i.hemi[p]=B,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let x=i.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==M||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==_||x.numPointShadows!==E||x.numSpotShadows!==b||x.numSpotMaps!==U||x.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=M,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=b+U-S,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,x.directionalLength=f,x.pointLength=g,x.spotLength=M,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=_,x.numPointShadows=E,x.numSpotShadows=b,x.numSpotMaps=U,x.numLightProbes=R,i.version=n1++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let E=c[p];if(E.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(E.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(E.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){let b=i.hemi[M];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(m),M++}}}return{setup:o,setupView:l,state:i}}function Cu(n){let e=new s1(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function r1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cu(n),e.set(s,[o])):r>=a.length?(o=new Cu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Eo=class extends hi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ao=class extends hi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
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
}`;function c1(n,e,t){let i=new Us,s=new Qe,r=new Qe,a=new nt,o=new Eo({depthPacking:Kd}),l=new Ao,c={},h=t.maxTextureSize,u={[Xn]:Ht,[Ht]:Xn,[Dn]:Dn},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:a1,fragmentShader:o1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new dt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(S,R,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let v=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Zn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let w=p!==xn&&this.type===xn,k=p===xn&&this.type!==xn;for(let L=0,B=S.length;L<B;L++){let Z=S[L],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let z=H.getFrameExtents();if(s.multiply(z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,H.mapSize.y=r.y)),H.map===null||w===!0||k===!0){let he=this.type!==xn?{minFilter:vt,magFilter:vt}:{};H.map!==null&&H.map.dispose(),H.map=new An(s.x,s.y,he),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ee=H.getViewportCount();for(let he=0;he<ee;he++){let we=H.getViewport(he);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),P.viewport(a),H.updateMatrices(Z,he),i=H.getFrustum(),b(R,x,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===xn&&_(H,x),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,y,D)};function _(S,R){let x=e.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new An(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,x,d,M,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,x,f,M,null)}function E(S,R,x,v){let y=null,D=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)y=D;else if(y=x.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let P=y.uuid,w=R.uuid,k=c[P];k===void 0&&(k={},c[P]=k);let L=k[w];L===void 0&&(L=y.clone(),k[w]=L,R.addEventListener("dispose",U)),y=L}if(y.visible=R.visible,y.wireframe=R.wireframe,v===xn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,x.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=n.properties.get(y);P.light=x}return y}function b(S,R,x,v,y){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===xn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let w=e.update(S),k=S.material;if(Array.isArray(k)){let L=w.groups;for(let B=0,Z=L.length;B<Z;B++){let H=L[B],z=k[H.materialIndex];if(z&&z.visible){let ee=E(S,z,v,y);S.onBeforeShadow(n,S,R,x,w,ee,H),n.renderBufferDirect(x,null,w,ee,S,H),S.onAfterShadow(n,S,R,x,w,ee,H)}}}else if(k.visible){let L=E(S,k,v,y);S.onBeforeShadow(n,S,R,x,w,L,null),n.renderBufferDirect(x,null,w,L,S,null),S.onAfterShadow(n,S,R,x,w,L,null)}}let P=S.children;for(let w=0,k=P.length;w<k;w++)b(P[w],R,x,v,y)}function U(S){S.target.removeEventListener("dispose",U);for(let x in c){let v=c[x],y=S.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var l1={[La]:Pa,[Ca]:Ha,[Ba]:Ja,[Ni]:ka,[Pa]:La,[Ha]:Ca,[Ja]:Ba,[ka]:Ni};function u1(n,e){function t(){let J=!1,ue=new nt,G=null,ne=new nt(0,0,0,0);return{setMask:function(me){G!==me&&!J&&(n.colorMask(me,me,me,me),G=me)},setLocked:function(me){J=me},setClear:function(me,fe,He,pt,Tt){Tt===!0&&(me*=pt,fe*=pt,He*=pt),ue.set(me,fe,He,pt),ne.equals(ue)===!1&&(n.clearColor(me,fe,He,pt),ne.copy(ue))},reset:function(){J=!1,G=null,ne.set(-1,0,0,0)}}}function i(){let J=!1,ue=!1,G=null,ne=null,me=null;return{setReversed:function(fe){if(ue!==fe){let He=e.get("EXT_clip_control");ue?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let pt=me;me=null,this.setClear(pt)}ue=fe},getReversed:function(){return ue},setTest:function(fe){fe?se(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(fe){G!==fe&&!J&&(n.depthMask(fe),G=fe)},setFunc:function(fe){if(ue&&(fe=l1[fe]),ne!==fe){switch(fe){case La:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case Ca:n.depthFunc(n.LESS);break;case Ni:n.depthFunc(n.LEQUAL);break;case Ba:n.depthFunc(n.EQUAL);break;case ka:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=fe}},setLocked:function(fe){J=fe},setClear:function(fe){me!==fe&&(ue&&(fe=1-fe),n.clearDepth(fe),me=fe)},reset:function(){J=!1,G=null,ne=null,me=null,ue=!1}}}function s(){let J=!1,ue=null,G=null,ne=null,me=null,fe=null,He=null,pt=null,Tt=null;return{setTest:function(et){J||(et?se(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(et){ue!==et&&!J&&(n.stencilMask(et),ue=et)},setFunc:function(et,qt,pn){(G!==et||ne!==qt||me!==pn)&&(n.stencilFunc(et,qt,pn),G=et,ne=qt,me=pn)},setOp:function(et,qt,pn){(fe!==et||He!==qt||pt!==pn)&&(n.stencilOp(et,qt,pn),fe=et,He=qt,pt=pn)},setLocked:function(et){J=et},setClear:function(et){Tt!==et&&(n.clearStencil(et),Tt=et)},reset:function(){J=!1,ue=null,G=null,ne=null,me=null,fe=null,He=null,pt=null,Tt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,_=null,E=null,b=null,U=null,S=null,R=new ke(0,0,0),x=0,v=!1,y=null,D=null,P=null,w=null,k=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Z>=2);let z=null,ee={},he=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),Oe=new nt().fromArray(he),Q=new nt().fromArray(we);function te(J,ue,G,ne){let me=new Uint8Array(4),fe=n.createTexture();n.bindTexture(J,fe),n.texParameteri(J,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(J,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<G;He++)J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(ue+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return fe}let oe={};oe[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),oe[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),oe[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Ni),Ve(!1),Ye(Bl),se(n.CULL_FACE),$(Zn);function se(J){h[J]!==!0&&(n.enable(J),h[J]=!0)}function ge(J){h[J]!==!1&&(n.disable(J),h[J]=!1)}function Y(J,ue){return u[J]!==ue?(n.bindFramebuffer(J,ue),u[J]=ue,J===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ue),J===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function le(J,ue){let G=f,ne=!1;if(J){G=d.get(ue),G===void 0&&(G=[],d.set(ue,G));let me=J.textures;if(G.length!==me.length||G[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,He=me.length;fe<He;fe++)G[fe]=n.COLOR_ATTACHMENT0+fe;G.length=me.length,ne=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,ne=!0);ne&&n.drawBuffers(G)}function Me(J){return g!==J?(n.useProgram(J),g=J,!0):!1}let Te={[si]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[Dd]:n.FUNC_REVERSE_SUBTRACT};Te[Ud]=n.MIN,Te[Td]=n.MAX;let Ee={[Ed]:n.ZERO,[Ad]:n.ONE,[Id]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Cd]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[wd]:n.ONE_MINUS_SRC_COLOR,[wa]:n.ONE_MINUS_SRC_ALPHA,[Bd]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Hd]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[$d]:n.CONSTANT_ALPHA,[Fd]:n.ONE_MINUS_CONSTANT_ALPHA};function $(J,ue,G,ne,me,fe,He,pt,Tt,et){if(J===Zn){M===!0&&(ge(n.BLEND),M=!1);return}if(M===!1&&(se(n.BLEND),M=!0),J!==xd){if(J!==m||et!==v){if((p!==si||b!==si)&&(n.blendEquation(n.FUNC_ADD),p=si,b=si),et)switch(J){case Hi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kl:n.blendFunc(n.ONE,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}_=null,E=null,U=null,S=null,R.set(0,0,0),x=0,m=J,v=et}return}me=me||ue,fe=fe||G,He=He||ne,(ue!==p||me!==b)&&(n.blendEquationSeparate(Te[ue],Te[me]),p=ue,b=me),(G!==_||ne!==E||fe!==U||He!==S)&&(n.blendFuncSeparate(Ee[G],Ee[ne],Ee[fe],Ee[He]),_=G,E=ne,U=fe,S=He),(pt.equals(R)===!1||Tt!==x)&&(n.blendColor(pt.r,pt.g,pt.b,Tt),R.copy(pt),x=Tt),m=J,v=!1}function Dt(J,ue){J.side===Dn?ge(n.CULL_FACE):se(n.CULL_FACE);let G=J.side===Ht;ue&&(G=!G),Ve(G),J.blending===Hi&&J.transparent===!1?$(Zn):$(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),a.setFunc(J.depthFunc),a.setTest(J.depthTest),a.setMask(J.depthWrite),r.setMask(J.colorWrite);let ne=J.stencilWrite;o.setTest(ne),ne&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ze(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(J){y!==J&&(J?n.frontFace(n.CW):n.frontFace(n.CCW),y=J)}function Ye(J){J!==bd?(se(n.CULL_FACE),J!==D&&(J===Bl?n.cullFace(n.BACK):J===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),D=J}function Ie(J){J!==P&&(B&&n.lineWidth(J),P=J)}function Ze(J,ue,G){J?(se(n.POLYGON_OFFSET_FILL),(w!==ue||k!==G)&&(n.polygonOffset(ue,G),w=ue,k=G)):ge(n.POLYGON_OFFSET_FILL)}function Ae(J){J?se(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function I(J){J===void 0&&(J=n.TEXTURE0+L-1),z!==J&&(n.activeTexture(J),z=J)}function T(J,ue,G){G===void 0&&(z===null?G=n.TEXTURE0+L-1:G=z);let ne=ee[G];ne===void 0&&(ne={type:void 0,texture:void 0},ee[G]=ne),(ne.type!==J||ne.texture!==ue)&&(z!==G&&(n.activeTexture(G),z=G),n.bindTexture(J,ue||oe[J]),ne.type=J,ne.texture=ue)}function O(){let J=ee[z];J!==void 0&&J.type!==void 0&&(n.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ce(J){Oe.equals(J)===!1&&(n.scissor(J.x,J.y,J.z,J.w),Oe.copy(J))}function be(J){Q.equals(J)===!1&&(n.viewport(J.x,J.y,J.z,J.w),Q.copy(J))}function Xe(J,ue){let G=c.get(ue);G===void 0&&(G=new WeakMap,c.set(ue,G));let ne=G.get(J);ne===void 0&&(ne=n.getUniformBlockIndex(ue,J.name),G.set(J,ne))}function Fe(J,ue){let ne=c.get(ue).get(J);l.get(ue)!==ne&&(n.uniformBlockBinding(ue,ne,J.__bindingPointIndex),l.set(ue,ne))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,ee={},u={},d=new WeakMap,f=[],g=null,M=!1,m=null,p=null,_=null,E=null,b=null,U=null,S=null,R=new ke(0,0,0),x=0,v=!1,y=null,D=null,P=null,w=null,k=null,Oe.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:ge,bindFramebuffer:Y,drawBuffers:le,useProgram:Me,setBlending:$,setMaterial:Dt,setFlipSided:Ve,setCullFace:Ye,setLineWidth:Ie,setPolygonOffset:Ze,setScissorTest:Ae,activeTexture:I,bindTexture:T,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:ie,texImage2D:ve,texImage3D:Pe,updateUBOMapping:Xe,uniformBlockBinding:Fe,texStorage2D:je,texStorage3D:re,texSubImage2D:W,texSubImage3D:De,compressedTexSubImage2D:de,compressedTexSubImage3D:ye,scissor:Ce,viewport:be,reset:st}}function Bu(n,e,t,i){let s=h1(i);switch(t){case zu:return n*e;case ju:return n*e;case Gu:return n*e*2;case Ko:return n*e/s.components*s.byteLength;case qo:return n*e/s.components*s.byteLength;case Qu:return n*e*2/s.components*s.byteLength;case Wo:return n*e*2/s.components*s.byteLength;case Xu:return n*e*3/s.components*s.byteLength;case sn:return n*e*4/s.components*s.byteLength;case ec:return n*e*4/s.components*s.byteLength;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gr:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oa:case Za:return Math.max(n,16)*Math.max(e,8)/4;case Va:case Ya:return Math.max(n,8)*Math.max(e,8)/2;case za:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case no:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case io:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ao:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case co:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yr:case lo:case uo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ku:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fo:case po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h1(n){switch(n){case En:case Ou:return{byteLength:1,components:1};case Ss:case Yu:case Is:return{byteLength:2,components:1};case Go:case Qo:return{byteLength:2,components:4};case li:case jo:case un:return{byteLength:4,components:1};case Zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function d1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):Mr("canvas")}function M(I,T,O){let q=1,ie=Ae(I);if((ie.width>O||ie.height>O)&&(q=O/Math.max(ie.width,ie.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let W=Math.floor(q*ie.width),De=Math.floor(q*ie.height);u===void 0&&(u=g(W,De));let de=T?g(W,De):u;return de.width=W,de.height=De,de.getContext("2d").drawImage(I,0,0,W,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+W+"x"+De+")."),de}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(I,T,O,q,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let W=T;if(T===n.RED&&(O===n.FLOAT&&(W=n.R32F),O===n.HALF_FLOAT&&(W=n.R16F),O===n.UNSIGNED_BYTE&&(W=n.R8)),T===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(W=n.R8UI),O===n.UNSIGNED_SHORT&&(W=n.R16UI),O===n.UNSIGNED_INT&&(W=n.R32UI),O===n.BYTE&&(W=n.R8I),O===n.SHORT&&(W=n.R16I),O===n.INT&&(W=n.R32I)),T===n.RG&&(O===n.FLOAT&&(W=n.RG32F),O===n.HALF_FLOAT&&(W=n.RG16F),O===n.UNSIGNED_BYTE&&(W=n.RG8)),T===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(W=n.RG8UI),O===n.UNSIGNED_SHORT&&(W=n.RG16UI),O===n.UNSIGNED_INT&&(W=n.RG32UI),O===n.BYTE&&(W=n.RG8I),O===n.SHORT&&(W=n.RG16I),O===n.INT&&(W=n.RG32I)),T===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(W=n.RGB8UI),O===n.UNSIGNED_SHORT&&(W=n.RGB16UI),O===n.UNSIGNED_INT&&(W=n.RGB32UI),O===n.BYTE&&(W=n.RGB8I),O===n.SHORT&&(W=n.RGB16I),O===n.INT&&(W=n.RGB32I)),T===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),O===n.UNSIGNED_INT&&(W=n.RGBA32UI),O===n.BYTE&&(W=n.RGBA8I),O===n.SHORT&&(W=n.RGBA16I),O===n.INT&&(W=n.RGBA32I)),T===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),T===n.RGBA){let De=ie?kr:Ge.getTransfer(q);O===n.FLOAT&&(W=n.RGBA32F),O===n.HALF_FLOAT&&(W=n.RGBA16F),O===n.UNSIGNED_BYTE&&(W=De===tt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function b(I,T){let O;return I?T===null||T===li||T===Yi?O=n.DEPTH24_STENCIL8:T===un?O=n.DEPTH32F_STENCIL8:T===Ss&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===li||T===Yi?O=n.DEPTH_COMPONENT24:T===un?O=n.DEPTH_COMPONENT32F:T===Ss&&(O=n.DEPTH_COMPONENT16),O}function U(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==vt&&I.minFilter!==Gt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),x(T),T.isVideoTexture&&h.delete(T)}function R(I){let T=I.target;T.removeEventListener("dispose",R),y(T)}function x(I){let T=i.get(I);if(T.__webglInit===void 0)return;let O=I.source,q=d.get(O);if(q){let ie=q[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&v(I),Object.keys(q).length===0&&d.delete(O)}i.remove(I)}function v(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let O=I.source,q=d.get(O);delete q[T.__cacheKey],a.memory.textures--}function y(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(T.__webglFramebuffer[q]))for(let ie=0;ie<T.__webglFramebuffer[q].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[q][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[q]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[q])}else{if(Array.isArray(T.__webglFramebuffer))for(let q=0;q<T.__webglFramebuffer.length;q++)n.deleteFramebuffer(T.__webglFramebuffer[q]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let q=0;q<T.__webglColorRenderbuffer.length;q++)T.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[q]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let O=I.textures;for(let q=0,ie=O.length;q<ie;q++){let W=i.get(O[q]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(O[q])}i.remove(I)}let D=0;function P(){D=0}function w(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function k(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function L(I,T){let O=i.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.version>0&&O.__version!==I.version){let q=I.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(O,I,T);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+T)}function B(I,T){let O=i.get(I);if(I.version>0&&O.__version!==I.version){Q(O,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+T)}function Z(I,T){let O=i.get(I);if(I.version>0&&O.__version!==I.version){Q(O,I,T);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+T)}function H(I,T){let O=i.get(I);if(I.version>0&&O.__version!==I.version){te(O,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+T)}let z={[xs]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},ee={[vt]:n.NEAREST,[Xo]:n.NEAREST_MIPMAP_NEAREST,[Zs]:n.NEAREST_MIPMAP_LINEAR,[Gt]:n.LINEAR,[ea]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},he={[Wd]:n.NEVER,[af]:n.ALWAYS,[ef]:n.LESS,[Wu]:n.LEQUAL,[tf]:n.EQUAL,[rf]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function we(I,T){if(T.type===un&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Gt||T.magFilter===ea||T.magFilter===Zs||T.magFilter===ci||T.minFilter===Gt||T.minFilter===ea||T.minFilter===Zs||T.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,z[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,z[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,z[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ee[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ee[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vt||T.minFilter!==Zs&&T.minFilter!==ci||T.type===un&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(I,T){let O=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let q=T.source,ie=d.get(q);ie===void 0&&(ie={},d.set(q,ie));let W=k(T);if(W!==I.__cacheKey){ie[W]===void 0&&(ie[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ie[W].usedTimes++;let De=ie[I.__cacheKey];De!==void 0&&(ie[I.__cacheKey].usedTimes--,De.usedTimes===0&&v(T)),I.__cacheKey=W,I.__webglTexture=ie[W].texture}return O}function Q(I,T,O){let q=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(q=n.TEXTURE_3D);let ie=Oe(I,T),W=T.source;t.bindTexture(q,I.__webglTexture,n.TEXTURE0+O);let De=i.get(W);if(W.version!==De.__version||ie===!0){t.activeTexture(n.TEXTURE0+O);let de=Ge.getPrimaries(Ge.workingColorSpace),ye=T.colorSpace===Yn?null:Ge.getPrimaries(T.colorSpace),je=T.colorSpace===Yn||de===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let re=M(T.image,!1,s.maxTextureSize);re=Ze(T,re);let ve=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),Ce=E(T.internalFormat,ve,Pe,T.colorSpace,T.isVideoTexture);we(q,T);let be,Xe=T.mipmaps,Fe=T.isVideoTexture!==!0,st=De.__version===void 0||ie===!0,J=W.dataReady,ue=U(T,re);if(T.isDepthTexture)Ce=b(T.format===Zi,T.type),st&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Ce,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ce,re.width,re.height,0,ve,Pe,null));else if(T.isDataTexture)if(Xe.length>0){Fe&&st&&t.texStorage2D(n.TEXTURE_2D,ue,Ce,Xe[0].width,Xe[0].height);for(let G=0,ne=Xe.length;G<ne;G++)be=Xe[G],Fe?J&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,be.width,be.height,ve,Pe,be.data):t.texImage2D(n.TEXTURE_2D,G,Ce,be.width,be.height,0,ve,Pe,be.data);T.generateMipmaps=!1}else Fe?(st&&t.texStorage2D(n.TEXTURE_2D,ue,Ce,re.width,re.height),J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,ve,Pe,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ce,re.width,re.height,0,ve,Pe,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Fe&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ce,Xe[0].width,Xe[0].height,re.depth);for(let G=0,ne=Xe.length;G<ne;G++)if(be=Xe[G],T.format!==sn)if(ve!==null)if(Fe){if(J)if(T.layerUpdates.size>0){let me=Bu(be.width,be.height,T.format,T.type);for(let fe of T.layerUpdates){let He=be.data.subarray(fe*me/be.data.BYTES_PER_ELEMENT,(fe+1)*me/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,fe,be.width,be.height,1,ve,He)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,be.width,be.height,re.depth,ve,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,Ce,be.width,be.height,re.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?J&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,be.width,be.height,re.depth,ve,Pe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,Ce,be.width,be.height,re.depth,0,ve,Pe,be.data)}else{Fe&&st&&t.texStorage2D(n.TEXTURE_2D,ue,Ce,Xe[0].width,Xe[0].height);for(let G=0,ne=Xe.length;G<ne;G++)be=Xe[G],T.format!==sn?ve!==null?Fe?J&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,be.width,be.height,ve,be.data):t.compressedTexImage2D(n.TEXTURE_2D,G,Ce,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?J&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,be.width,be.height,ve,Pe,be.data):t.texImage2D(n.TEXTURE_2D,G,Ce,be.width,be.height,0,ve,Pe,be.data)}else if(T.isDataArrayTexture)if(Fe){if(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ce,re.width,re.height,re.depth),J)if(T.layerUpdates.size>0){let G=Bu(re.width,re.height,T.format,T.type);for(let ne of T.layerUpdates){let me=re.data.subarray(ne*G/re.data.BYTES_PER_ELEMENT,(ne+1)*G/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,re.width,re.height,1,ve,Pe,me)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,Pe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,re.width,re.height,re.depth,0,ve,Pe,re.data);else if(T.isData3DTexture)Fe?(st&&t.texStorage3D(n.TEXTURE_3D,ue,Ce,re.width,re.height,re.depth),J&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,Pe,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,re.width,re.height,re.depth,0,ve,Pe,re.data);else if(T.isFramebufferTexture){if(st)if(Fe)t.texStorage2D(n.TEXTURE_2D,ue,Ce,re.width,re.height);else{let G=re.width,ne=re.height;for(let me=0;me<ue;me++)t.texImage2D(n.TEXTURE_2D,me,Ce,G,ne,0,ve,Pe,null),G>>=1,ne>>=1}}else if(Xe.length>0){if(Fe&&st){let G=Ae(Xe[0]);t.texStorage2D(n.TEXTURE_2D,ue,Ce,G.width,G.height)}for(let G=0,ne=Xe.length;G<ne;G++)be=Xe[G],Fe?J&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,ve,Pe,be):t.texImage2D(n.TEXTURE_2D,G,Ce,ve,Pe,be);T.generateMipmaps=!1}else if(Fe){if(st){let G=Ae(re);t.texStorage2D(n.TEXTURE_2D,ue,Ce,G.width,G.height)}J&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Pe,re)}else t.texImage2D(n.TEXTURE_2D,0,Ce,ve,Pe,re);m(T)&&p(q),De.__version=W.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function te(I,T,O){if(T.image.length!==6)return;let q=Oe(I,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+O);let W=i.get(ie);if(ie.version!==W.__version||q===!0){t.activeTexture(n.TEXTURE0+O);let De=Ge.getPrimaries(Ge.workingColorSpace),de=T.colorSpace===Yn?null:Ge.getPrimaries(T.colorSpace),ye=T.colorSpace===Yn||De===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let je=T.isCompressedTexture||T.image[0].isCompressedTexture,re=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!je&&!re?ve[ne]=M(T.image[ne],!0,s.maxCubemapSize):ve[ne]=re?T.image[ne].image:T.image[ne],ve[ne]=Ze(T,ve[ne]);let Pe=ve[0],Ce=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Xe=E(T.internalFormat,Ce,be,T.colorSpace),Fe=T.isVideoTexture!==!0,st=W.__version===void 0||q===!0,J=ie.dataReady,ue=U(T,Pe);we(n.TEXTURE_CUBE_MAP,T);let G;if(je){Fe&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Xe,Pe.width,Pe.height);for(let ne=0;ne<6;ne++){G=ve[ne].mipmaps;for(let me=0;me<G.length;me++){let fe=G[me];T.format!==sn?Ce!==null?Fe?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me,0,0,fe.width,fe.height,Ce,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me,Xe,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me,0,0,fe.width,fe.height,Ce,be,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me,Xe,fe.width,fe.height,0,Ce,be,fe.data)}}}else{if(G=T.mipmaps,Fe&&st){G.length>0&&ue++;let ne=Ae(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Xe,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(re){Fe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,Ce,be,ve[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,ve[ne].width,ve[ne].height,0,Ce,be,ve[ne].data);for(let me=0;me<G.length;me++){let He=G[me].image[ne].image;Fe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me+1,0,0,He.width,He.height,Ce,be,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me+1,Xe,He.width,He.height,0,Ce,be,He.data)}}else{Fe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ce,be,ve[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Xe,Ce,be,ve[ne]);for(let me=0;me<G.length;me++){let fe=G[me];Fe?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me+1,0,0,Ce,be,fe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,me+1,Xe,Ce,be,fe.image[ne])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),W.__version=ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function oe(I,T,O,q,ie,W){let De=r.convert(O.format,O.colorSpace),de=r.convert(O.type),ye=E(O.internalFormat,De,de,O.colorSpace),je=i.get(T),re=i.get(O);if(re.__renderTarget=T,!je.__hasExternalTextures){let ve=Math.max(1,T.width>>W),Pe=Math.max(1,T.height>>W);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,W,ye,ve,Pe,T.depth,0,De,de,null):t.texImage2D(ie,W,ye,ve,Pe,0,De,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Ye(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,ie,re.__webglTexture,0,Ve(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,ie,re.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(I,T,O){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let q=T.depthTexture,ie=q&&q.isDepthTexture?q.type:null,W=b(T.stencilBuffer,ie),De=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=Ve(T);Ye(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,W,T.width,T.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,W,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,W,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,I)}else{let q=T.textures;for(let ie=0;ie<q.length;ie++){let W=q[ie],De=r.convert(W.format,W.colorSpace),de=r.convert(W.type),ye=E(W.internalFormat,De,de,W.colorSpace),je=Ve(T);O&&Ye(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,ye,T.width,T.height):Ye(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,ye,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ye,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(T.depthTexture);q.__renderTarget=T,(!q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let ie=q.__webglTexture,W=Ve(T);if(T.depthTexture.format===Ji)Ye(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(T.depthTexture.format===Zi)Ye(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Y(I){let T=i.get(I),O=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),q){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,q.removeEventListener("dispose",ie)};q.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");ge(T.__webglFramebuffer,I)}else if(O){T.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[q]),T.__webglDepthbuffer[q]===void 0)T.__webglDepthbuffer[q]=n.createRenderbuffer(),se(T.__webglDepthbuffer[q],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=T.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,W)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),se(T.__webglDepthbuffer,I,!1);else{let q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(I,T,O){let q=i.get(I);T!==void 0&&oe(q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Y(I)}function Me(I){let T=I.texture,O=i.get(I),q=i.get(T);I.addEventListener("dispose",R);let ie=I.textures,W=I.isWebGLCubeRenderTarget===!0,De=ie.length>1;if(De||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=T.version,a.memory.textures++),W){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let ye=0;ye<T.mipmaps.length;ye++)O.__webglFramebuffer[de][ye]=n.createFramebuffer()}else O.__webglFramebuffer[de]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)O.__webglFramebuffer[de]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(De)for(let de=0,ye=ie.length;de<ye;de++){let je=i.get(ie[de]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Ye(I)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){let ye=ie[de];O.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[de]);let je=r.convert(ye.format,ye.colorSpace),re=r.convert(ye.type),ve=E(ye.internalFormat,je,re,ye.colorSpace,I.isXRRenderTarget===!0),Pe=Ve(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,ve,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,O.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),se(O.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),we(n.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)oe(O.__webglFramebuffer[de][ye],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ye);else oe(O.__webglFramebuffer[de],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let de=0,ye=ie.length;de<ye;de++){let je=ie[de],re=i.get(je);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),we(n.TEXTURE_2D,je),oe(O.__webglFramebuffer,I,je,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(je)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),we(de,T),T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)oe(O.__webglFramebuffer[ye],I,T,n.COLOR_ATTACHMENT0,de,ye);else oe(O.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,de,0);m(T)&&p(de),t.unbindTexture()}I.depthBuffer&&Y(I)}function Te(I){let T=I.textures;for(let O=0,q=T.length;O<q;O++){let ie=T[O];if(m(ie)){let W=_(I),De=i.get(ie).__webglTexture;t.bindTexture(W,De),p(W),t.unbindTexture()}}}let Ee=[],$=[];function Dt(I){if(I.samples>0){if(Ye(I)===!1){let T=I.textures,O=I.width,q=I.height,ie=n.COLOR_BUFFER_BIT,W=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(I),de=T.length>1;if(de)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[ye]);let je=i.get(T[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,ie,n.NEAREST),l===!0&&(Ee.length=0,$.length=0,Ee.push(n.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ee.push(W),$.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,$)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,De.__webglColorRenderbuffer[ye]);let je=i.get(T[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ve(I){return Math.min(s.maxSamples,I.samples)}function Ye(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ie(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ze(I,T){let O=I.colorSpace,q=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||O!==ns&&O!==Yn&&(Ge.getTransfer(O)===tt?(q!==sn||ie!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),T}function Ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=B,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=le,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=Ye}function f1(n,e){function t(i,s=Yn){let r,a=Ge.getTransfer(s);if(i===En)return n.UNSIGNED_BYTE;if(i===Go)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.BYTE;if(i===Yu)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===jo)return n.INT;if(i===li)return n.UNSIGNED_INT;if(i===un)return n.FLOAT;if(i===Is)return n.HALF_FLOAT;if(i===zu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===sn)return n.RGBA;if(i===ju)return n.LUMINANCE;if(i===Gu)return n.LUMINANCE_ALPHA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===Ko)return n.RED;if(i===qo)return n.RED_INTEGER;if(i===Qu)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===ec)return n.RGBA_INTEGER;if(i===pr||i===mr||i===gr||i===Rr)if(a===tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Oa||i===Ya||i===Za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===za||i===Xa||i===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===za||i===Xa)return a===tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ja)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ga||i===Qa||i===Ka||i===qa||i===Wa||i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo||i===co)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ga)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wa)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===to)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===no)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===io)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===so)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ro)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ao)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oo)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===co)return a===tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yr||i===lo||i===uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yr)return a===tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ku||i===ho||i===fo||i===po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Io=class extends St{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let m=t.getJointPose(M,i),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},m1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g1=`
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

}`,wo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:m1,fragmentShader:g1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lo=class extends jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,M=new wo,m=t.getContextAttributes(),p=null,_=null,E=[],b=[],U=new Qe,S=null,R=new St;R.viewport=new nt;let x=new St;x.viewport=new nt;let v=[R,x],y=new Io,D=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=E[Q];return te===void 0&&(te=new _s,E[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=E[Q];return te===void 0&&(te=new _s,E[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=E[Q];return te===void 0&&(te=new _s,E[Q]=te),te.getHandSpace()};function w(Q){let te=b.indexOf(Q.inputSource);if(te===-1)return;let oe=E[te];oe!==void 0&&(oe.update(Q.inputSource,Q.frame,c||a),oe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",w),s.removeEventListener("selectstart",w),s.removeEventListener("selectend",w),s.removeEventListener("squeeze",w),s.removeEventListener("squeezestart",w),s.removeEventListener("squeezeend",w),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",L);for(let Q=0;Q<E.length;Q++){let te=b[Q];te!==null&&(b[Q]=null,E[Q].disconnect(te))}D=null,P=null,M.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,_=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",w),s.addEventListener("selectstart",w),s.addEventListener("selectend",w),s.addEventListener("squeeze",w),s.addEventListener("squeezestart",w),s.addEventListener("squeezeend",w),s.addEventListener("end",k),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new An(f.framebufferWidth,f.framebufferHeight,{format:sn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,oe=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?Zi:Ji,oe=m.stencil?Yi:li);let ge={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new An(d.textureWidth,d.textureHeight,{format:sn,type:En,depthTexture:new wr(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function L(Q){for(let te=0;te<Q.removed.length;te++){let oe=Q.removed[te],se=b.indexOf(oe);se>=0&&(b[se]=null,E[se].disconnect(oe))}for(let te=0;te<Q.added.length;te++){let oe=Q.added[te],se=b.indexOf(oe);if(se===-1){for(let Y=0;Y<E.length;Y++)if(Y>=b.length){b.push(oe),se=Y;break}else if(b[Y]===null){b[Y]=oe,se=Y;break}if(se===-1)break}let ge=E[se];ge&&ge.connect(oe)}}let B=new V,Z=new V;function H(Q,te,oe){B.setFromMatrixPosition(te.matrixWorld),Z.setFromMatrixPosition(oe.matrixWorld);let se=B.distanceTo(Z),ge=te.projectionMatrix.elements,Y=oe.projectionMatrix.elements,le=ge[14]/(ge[10]-1),Me=ge[14]/(ge[10]+1),Te=(ge[9]+1)/ge[5],Ee=(ge[9]-1)/ge[5],$=(ge[8]-1)/ge[0],Dt=(Y[8]+1)/Y[0],Ve=le*$,Ye=le*Dt,Ie=se/(-$+Dt),Ze=Ie*-$;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ze),Q.translateZ(Ie),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ge[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ae=le+Ie,I=Me+Ie,T=Ve-Ze,O=Ye+(se-Ze),q=Te*Me/I*Ae,ie=Ee*Me/I*Ae;Q.projectionMatrix.makePerspective(T,O,q,ie,Ae,I),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function z(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let te=Q.near,oe=Q.far;M.texture!==null&&(M.depthNear>0&&(te=M.depthNear),M.depthFar>0&&(oe=M.depthFar)),y.near=x.near=R.near=te,y.far=x.far=R.far=oe,(D!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,P=y.far),R.layers.mask=Q.layers.mask|2,x.layers.mask=Q.layers.mask|4,y.layers.mask=R.layers.mask|x.layers.mask;let se=Q.parent,ge=y.cameras;z(y,se);for(let Y=0;Y<ge.length;Y++)z(ge[Y],se);ge.length===2?H(y,R,x):y.projectionMatrix.copy(R.projectionMatrix),ee(Q,y,se)};function ee(Q,te,oe){oe===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(oe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ds*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(y)};let he=null;function we(Q,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let se=!1;oe.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let Y=0;Y<oe.length;Y++){let le=oe[Y],Me=null;if(f!==null)Me=f.getViewport(le);else{let Ee=u.getViewSubImage(d,le);Me=Ee.viewport,Y===0&&(e.setRenderTargetTextures(_,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(_))}let Te=v[Y];Te===void 0&&(Te=new St,Te.layers.enable(Y),Te.viewport=new nt,v[Y]=Te),Te.matrix.fromArray(le.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(le.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Me.x,Me.y,Me.width,Me.height),Y===0&&(y.matrix.copy(Te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(Te)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let Y=u.getDepthInformation(oe[0]);Y&&Y.isValid&&Y.texture&&M.init(e,Y,s.renderState)}}for(let oe=0;oe<E.length;oe++){let se=b[oe],ge=E[oe];se!==null&&ge!==void 0&&ge.update(se,te,c||a)}he&&he(Q,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Oe=new sh;Oe.setAnimationLoop(we),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}},ni=new Kt,R1=new it;function y1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ih(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,E,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),M(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ht&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ht&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),E=_.envMap,b=_.envMapRotation;E&&(m.envMap.value=E,ni.copy(b),ni.x*=-1,ni.y*=-1,ni.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(R1.makeRotationFromEuler(ni)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ht&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function v1(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,E){let b=E.program;i.uniformBlockBinding(_,b)}function c(_,E){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let U=E.program;i.updateUBOMapping(_,U);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){let E=u();_.__bindingPointIndex=E;let b=n.createBuffer(),U=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,U,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,b),b}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let E=s[_.id],b=_.uniforms,U=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let S=0,R=b.length;S<R;S++){let x=Array.isArray(b[S])?b[S]:[b[S]];for(let v=0,y=x.length;v<y;v++){let D=x[v];if(f(D,S,v,U)===!0){let P=D.__offset,w=Array.isArray(D.value)?D.value:[D.value],k=0;for(let L=0;L<w.length;L++){let B=w[L],Z=M(B);typeof B=="number"||typeof B=="boolean"?(D.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,P+k,D.__data)):B.isMatrix3?(D.__data[0]=B.elements[0],D.__data[1]=B.elements[1],D.__data[2]=B.elements[2],D.__data[3]=0,D.__data[4]=B.elements[3],D.__data[5]=B.elements[4],D.__data[6]=B.elements[5],D.__data[7]=0,D.__data[8]=B.elements[6],D.__data[9]=B.elements[7],D.__data[10]=B.elements[8],D.__data[11]=0):(B.toArray(D.__data,k),k+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,E,b,U){let S=_.value,R=E+"_"+b;if(U[R]===void 0)return typeof S=="number"||typeof S=="boolean"?U[R]=S:U[R]=S.clone(),!0;{let x=U[R];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return U[R]=S,!0}else if(x.equals(S)===!1)return x.copy(S),!0}return!1}function g(_){let E=_.uniforms,b=0,U=16;for(let R=0,x=E.length;R<x;R++){let v=Array.isArray(E[R])?E[R]:[E[R]];for(let y=0,D=v.length;y<D;y++){let P=v[y],w=Array.isArray(P.value)?P.value:[P.value];for(let k=0,L=w.length;k<L;k++){let B=w[k],Z=M(B),H=b%U,z=H%Z.boundary,ee=H+z;b+=z,ee!==0&&U-ee<Z.storage&&(b+=U-ee),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=Z.storage}}}let S=b%U;return S>0&&(b+=U-S),_.__size=b,_.__cache={},this}function M(_){let E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=48,E.storage=48):_.isMatrix4?(E.boundary=64,E.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),E}function m(_){let E=_.target;E.removeEventListener("dispose",m);let b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Xi=class{constructor(e={}){let{canvas:t=xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),M=new Int32Array(4),m=null,p=null,_=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=zn,this.toneMappingExposure=1;let b=this,U=!1,S=0,R=0,x=null,v=-1,y=null,D=new nt,P=new nt,w=null,k=new ke(0),L=0,B=t.width,Z=t.height,H=1,z=null,ee=null,he=new nt(0,0,B,Z),we=new nt(0,0,B,Z),Oe=!1,Q=new Us,te=!1,oe=!1,se=new it,ge=new it,Y=new V,le=new nt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return x===null?H:1}let $=i;function Dt(A,F){return t.getContext(A,F)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),$===null){let F="webgl2";if($=Dt(F,A),$===null)throw Dt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ve,Ye,Ie,Ze,Ae,I,T,O,q,ie,W,De,de,ye,je,re,ve,Pe,Ce,be,Xe,Fe,st,J;function ue(){Ve=new B0($),Ve.init(),Fe=new f1($,Ve),Ye=new A0($,Ve,e,Fe),Ie=new u1($,Ve),Ye.reverseDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),Ze=new J0($),Ae=new Kg,I=new d1($,Ve,Ie,Ae,Ye,Fe,Ze),T=new w0(b),O=new C0(b),q=new Zf($),st=new T0($,q),ie=new k0($,q,Ze,st),W=new F0($,ie,q,Ze),Ce=new $0($,Ye,I),re=new I0(Ae),De=new Qg(b,T,O,Ve,Ye,st,re),de=new y1(b,Ae),ye=new Wg,je=new r1(Ve),Pe=new U0(b,T,O,Ie,W,f,l),ve=new c1(b,W,Ye),J=new v1($,Ze,Ye,Ie),be=new E0($,Ve,Ze),Xe=new H0($,Ve,Ze),Ze.programs=De.programs,b.capabilities=Ye,b.extensions=Ve,b.properties=Ae,b.renderLists=ye,b.shadowMap=ve,b.state=Ie,b.info=Ze}ue();let G=new Lo(b,$);this.xr=G,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let A=Ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(B,Z,!1))},this.getSize=function(A){return A.set(B,Z)},this.setSize=function(A,F,X=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,Z=F,t.width=Math.floor(A*H),t.height=Math.floor(F*H),X===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(B*H,Z*H).floor()},this.setDrawingBufferSize=function(A,F,X){B=A,Z=F,H=X,t.width=Math.floor(A*X),t.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(D)},this.getViewport=function(A){return A.copy(he)},this.setViewport=function(A,F,X,j){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,F,X,j),Ie.viewport(D.copy(he).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(we)},this.setScissor=function(A,F,X,j){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,F,X,j),Ie.scissor(P.copy(we).multiplyScalar(H).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){Ie.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){ee=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(A=!0,F=!0,X=!0){let j=0;if(A){let N=!1;if(x!==null){let ae=x.texture.format;N=ae===ec||ae===Wo||ae===qo}if(N){let ae=x.texture.type,pe=ae===En||ae===li||ae===Ss||ae===Yi||ae===Go||ae===Qo,_e=Pe.getClearColor(),xe=Pe.getClearAlpha(),Be=_e.r,Je=_e.g,Se=_e.b;pe?(g[0]=Be,g[1]=Je,g[2]=Se,g[3]=xe,$.clearBufferuiv($.COLOR,0,g)):(M[0]=Be,M[1]=Je,M[2]=Se,M[3]=xe,$.clearBufferiv($.COLOR,0,M))}else j|=$.COLOR_BUFFER_BIT}F&&(j|=$.DEPTH_BUFFER_BIT),X&&(j|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ye.dispose(),je.dispose(),Ae.dispose(),T.dispose(),O.dispose(),W.dispose(),st.dispose(),J.dispose(),De.dispose(),G.dispose(),G.removeEventListener("sessionstart",dc),G.removeEventListener("sessionend",fc),Qn.stop()};function ne(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let A=Ze.autoReset,F=ve.enabled,X=ve.autoUpdate,j=ve.needsUpdate,N=ve.type;ue(),Ze.autoReset=A,ve.enabled=F,ve.autoUpdate=X,ve.needsUpdate=j,ve.type=N}function fe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function He(A){let F=A.target;F.removeEventListener("dispose",He),pt(F)}function pt(A){Tt(A),Ae.remove(A)}function Tt(A){let F=Ae.get(A).programs;F!==void 0&&(F.forEach(function(X){De.releaseProgram(X)}),A.isShaderMaterial&&De.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,j,N,ae){F===null&&(F=Me);let pe=N.isMesh&&N.matrixWorld.determinant()<0,_e=Qh(A,F,X,j,N);Ie.setMaterial(j,pe);let xe=X.index,Be=1;if(j.wireframe===!0){if(xe=ie.getWireframeAttribute(X),xe===void 0)return;Be=2}let Je=X.drawRange,Se=X.attributes.position,Ke=Je.start*Be,rt=(Je.start+Je.count)*Be;ae!==null&&(Ke=Math.max(Ke,ae.start*Be),rt=Math.min(rt,(ae.start+ae.count)*Be)),xe!==null?(Ke=Math.max(Ke,0),rt=Math.min(rt,xe.count)):Se!=null&&(Ke=Math.max(Ke,0),rt=Math.min(rt,Se.count));let ct=rt-Ke;if(ct<0||ct===1/0)return;st.setup(N,j,_e,X,xe);let Bt,qe=be;if(xe!==null&&(Bt=q.get(xe),qe=Xe,qe.setIndex(Bt)),N.isMesh)j.wireframe===!0?(Ie.setLineWidth(j.wireframeLinewidth*Ee()),qe.setMode($.LINES)):qe.setMode($.TRIANGLES);else if(N.isLine){let Ue=j.linewidth;Ue===void 0&&(Ue=1),Ie.setLineWidth(Ue*Ee()),N.isLineSegments?qe.setMode($.LINES):N.isLineLoop?qe.setMode($.LINE_LOOP):qe.setMode($.LINE_STRIP)}else N.isPoints?qe.setMode($.POINTS):N.isSprite&&qe.setMode($.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)qe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ve.get("WEBGL_multi_draw"))qe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ue=N._multiDrawStarts,mn=N._multiDrawCounts,We=N._multiDrawCount,Wt=xe?q.get(xe).bytesPerElement:1,gi=Ae.get(j).currentProgram.getUniforms();for(let Nt=0;Nt<We;Nt++)gi.setValue($,"_gl_DrawID",Nt),qe.render(Ue[Nt]/Wt,mn[Nt])}else if(N.isInstancedMesh)qe.renderInstances(Ke,ct,N.count);else if(X.isInstancedBufferGeometry){let Ue=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,mn=Math.min(X.instanceCount,Ue);qe.renderInstances(Ke,ct,mn)}else qe.render(Ke,ct)};function et(A,F,X){A.transparent===!0&&A.side===Dn&&A.forceSinglePass===!1?(A.side=Ht,A.needsUpdate=!0,ks(A,F,X),A.side=Xn,A.needsUpdate=!0,ks(A,F,X),A.side=Dn):ks(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),p=je.get(X),p.init(F),E.push(p),X.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),A!==X&&A.traverseVisible(function(N){N.isLight&&N.layers.test(F.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let j=new Set;return A.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ae=N.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){let _e=ae[pe];et(_e,X,N),j.add(_e)}else et(ae,X,N),j.add(ae)}),E.pop(),p=null,j},this.compileAsync=function(A,F,X=null){let j=this.compile(A,F,X);return new Promise(N=>{function ae(){if(j.forEach(function(pe){Ae.get(pe).currentProgram.isReady()&&j.delete(pe)}),j.size===0){N(A);return}setTimeout(ae,10)}Ve.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let qt=null;function pn(A){qt&&qt(A)}function dc(){Qn.stop()}function fc(){Qn.start()}let Qn=new sh;Qn.setAnimationLoop(pn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(A){qt=A,G.setAnimationLoop(A),A===null?Qn.stop():Qn.start()},G.addEventListener("sessionstart",dc),G.addEventListener("sessionend",fc),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(F),F=G.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,F,x),p=je.get(A,E.length),p.init(F),E.push(p),ge.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Q.setFromProjectionMatrix(ge),oe=this.localClippingEnabled,te=re.init(this.clippingPlanes,oe),m=ye.get(A,_.length),m.init(),_.push(m),G.enabled===!0&&G.isPresenting===!0){let ae=b.xr.getDepthSensingMesh();ae!==null&&Yr(ae,F,-1/0,b.sortObjects)}Yr(A,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(z,ee),Te=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Te&&Pe.addToRenderList(m,A),this.info.render.frame++,te===!0&&re.beginShadows();let X=p.state.shadowsArray;ve.render(X,A,F),te===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,N=m.transmissive;if(p.setupLights(),F.isArrayCamera){let ae=F.cameras;if(N.length>0)for(let pe=0,_e=ae.length;pe<_e;pe++){let xe=ae[pe];mc(j,N,A,xe)}Te&&Pe.render(A);for(let pe=0,_e=ae.length;pe<_e;pe++){let xe=ae[pe];pc(m,A,xe,xe.viewport)}}else N.length>0&&mc(j,N,A,F),Te&&Pe.render(A),pc(m,A,F);x!==null&&(I.updateMultisampleRenderTarget(x),I.updateRenderTargetMipmap(x)),A.isScene===!0&&A.onAfterRender(b,A,F),st.resetDefaultState(),v=-1,y=null,E.pop(),E.length>0?(p=E[E.length-1],te===!0&&re.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Yr(A,F,X,j){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Q.intersectsSprite(A)){j&&le.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);let pe=W.update(A),_e=A.material;_e.visible&&m.push(A,pe,_e,X,le.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Q.intersectsObject(A))){let pe=W.update(A),_e=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),le.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),le.copy(pe.boundingSphere.center)),le.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(_e)){let xe=pe.groups;for(let Be=0,Je=xe.length;Be<Je;Be++){let Se=xe[Be],Ke=_e[Se.materialIndex];Ke&&Ke.visible&&m.push(A,pe,Ke,X,le.z,Se)}}else _e.visible&&m.push(A,pe,_e,X,le.z,null)}}let ae=A.children;for(let pe=0,_e=ae.length;pe<_e;pe++)Yr(ae[pe],F,X,j)}function pc(A,F,X,j){let N=A.opaque,ae=A.transmissive,pe=A.transparent;p.setupLightsView(X),te===!0&&re.setGlobalState(b.clippingPlanes,X),j&&Ie.viewport(D.copy(j)),N.length>0&&Bs(N,F,X),ae.length>0&&Bs(ae,F,X),pe.length>0&&Bs(pe,F,X),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function mc(A,F,X,j){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new An(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Is:En,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let ae=p.state.transmissionRenderTarget[j.id],pe=j.viewport||D;ae.setSize(pe.z,pe.w);let _e=b.getRenderTarget();b.setRenderTarget(ae),b.getClearColor(k),L=b.getClearAlpha(),L<1&&b.setClearColor(16777215,.5),b.clear(),Te&&Pe.render(X);let xe=b.toneMapping;b.toneMapping=zn;let Be=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),te===!0&&re.setGlobalState(b.clippingPlanes,j),Bs(A,X,j),I.updateMultisampleRenderTarget(ae),I.updateRenderTargetMipmap(ae),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Se=0,Ke=F.length;Se<Ke;Se++){let rt=F[Se],ct=rt.object,Bt=rt.geometry,qe=rt.material,Ue=rt.group;if(qe.side===Dn&&ct.layers.test(j.layers)){let mn=qe.side;qe.side=Ht,qe.needsUpdate=!0,gc(ct,X,j,Bt,qe,Ue),qe.side=mn,qe.needsUpdate=!0,Je=!0}}Je===!0&&(I.updateMultisampleRenderTarget(ae),I.updateRenderTargetMipmap(ae))}b.setRenderTarget(_e),b.setClearColor(k,L),Be!==void 0&&(j.viewport=Be),b.toneMapping=xe}function Bs(A,F,X){let j=F.isScene===!0?F.overrideMaterial:null;for(let N=0,ae=A.length;N<ae;N++){let pe=A[N],_e=pe.object,xe=pe.geometry,Be=j===null?pe.material:j,Je=pe.group;_e.layers.test(X.layers)&&gc(_e,F,X,xe,Be,Je)}}function gc(A,F,X,j,N,ae){A.onBeforeRender(b,F,X,j,N,ae),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),N.onBeforeRender(b,F,X,j,A,ae),N.transparent===!0&&N.side===Dn&&N.forceSinglePass===!1?(N.side=Ht,N.needsUpdate=!0,b.renderBufferDirect(X,F,j,N,A,ae),N.side=Xn,N.needsUpdate=!0,b.renderBufferDirect(X,F,j,N,A,ae),N.side=Dn):b.renderBufferDirect(X,F,j,N,A,ae),A.onAfterRender(b,F,X,j,N,ae)}function ks(A,F,X){F.isScene!==!0&&(F=Me);let j=Ae.get(A),N=p.state.lights,ae=p.state.shadowsArray,pe=N.state.version,_e=De.getParameters(A,N.state,ae,F,X),xe=De.getProgramCacheKey(_e),Be=j.programs;j.environment=A.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(A.isMeshStandardMaterial?O:T).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",He),Be=new Map,j.programs=Be);let Je=Be.get(xe);if(Je!==void 0){if(j.currentProgram===Je&&j.lightsStateVersion===pe)return yc(A,_e),Je}else _e.uniforms=De.getUniforms(A),A.onBeforeCompile(_e,b),Je=De.acquireProgram(_e,xe),Be.set(xe,Je),j.uniforms=_e.uniforms;let Se=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Se.clippingPlanes=re.uniform),yc(A,_e),j.needsLights=qh(A),j.lightsStateVersion=pe,j.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),j.currentProgram=Je,j.uniformsList=null,Je}function Rc(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Fi.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function yc(A,F){let X=Ae.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Qh(A,F,X,j,N){F.isScene!==!0&&(F=Me),I.resetTextureUnits();let ae=F.fog,pe=j.isMeshStandardMaterial?F.environment:null,_e=x===null?b.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:ns,xe=(j.isMeshStandardMaterial?O:T).get(j.envMap||pe),Be=j.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Je=!!X.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Se=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,rt=!!X.morphAttributes.color,ct=zn;j.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(ct=b.toneMapping);let Bt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qe=Bt!==void 0?Bt.length:0,Ue=Ae.get(j),mn=p.state.lights;if(te===!0&&(oe===!0||A!==y)){let zt=A===y&&j.id===v;re.setState(j,A,zt)}let We=!1;j.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==mn.state.version||Ue.outputColorSpace!==_e||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==xe||j.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==re.numPlanes||Ue.numIntersection!==re.numIntersection)||Ue.vertexAlphas!==Be||Ue.vertexTangents!==Je||Ue.morphTargets!==Se||Ue.morphNormals!==Ke||Ue.morphColors!==rt||Ue.toneMapping!==ct||Ue.morphTargetsCount!==qe)&&(We=!0):(We=!0,Ue.__version=j.version);let Wt=Ue.currentProgram;We===!0&&(Wt=ks(j,F,N));let gi=!1,Nt=!1,as=!1,lt=Wt.getUniforms(),cn=Ue.uniforms;if(Ie.useProgram(Wt.program)&&(gi=!0,Nt=!0,as=!0),j.id!==v&&(v=j.id,Nt=!0),gi||y!==A){Ie.buffers.depth.getReversed()?(se.copy(A.projectionMatrix),Df(se),Uf(se),lt.setValue($,"projectionMatrix",se)):lt.setValue($,"projectionMatrix",A.projectionMatrix),lt.setValue($,"viewMatrix",A.matrixWorldInverse);let Cn=lt.map.cameraPosition;Cn!==void 0&&Cn.setValue($,Y.setFromMatrixPosition(A.matrixWorld)),Ye.logarithmicDepthBuffer&&lt.setValue($,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&lt.setValue($,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,Nt=!0,as=!0)}if(N.isSkinnedMesh){lt.setOptional($,N,"bindMatrix"),lt.setOptional($,N,"bindMatrixInverse");let zt=N.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),lt.setValue($,"boneTexture",zt.boneTexture,I))}N.isBatchedMesh&&(lt.setOptional($,N,"batchingTexture"),lt.setValue($,"batchingTexture",N._matricesTexture,I),lt.setOptional($,N,"batchingIdTexture"),lt.setValue($,"batchingIdTexture",N._indirectTexture,I),lt.setOptional($,N,"batchingColorTexture"),N._colorsTexture!==null&&lt.setValue($,"batchingColorTexture",N._colorsTexture,I));let os=X.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&Ce.update(N,X,Wt),(Nt||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,lt.setValue($,"receiveShadow",N.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(cn.envMap.value=xe,cn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),Nt&&(lt.setValue($,"toneMappingExposure",b.toneMappingExposure),Ue.needsLights&&Kh(cn,as),ae&&j.fog===!0&&de.refreshFogUniforms(cn,ae),de.refreshMaterialUniforms(cn,j,H,Z,p.state.transmissionRenderTarget[A.id]),Fi.upload($,Rc(Ue),cn,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fi.upload($,Rc(Ue),cn,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&lt.setValue($,"center",N.center),lt.setValue($,"modelViewMatrix",N.modelViewMatrix),lt.setValue($,"normalMatrix",N.normalMatrix),lt.setValue($,"modelMatrix",N.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let zt=j.uniformsGroups;for(let Cn=0,Bn=zt.length;Cn<Bn;Cn++){let vc=zt[Cn];J.update(vc,Wt),J.bind(vc,Wt)}}return Wt}function Kh(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function qh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(A,F,X){Ae.get(A.texture).__webglTexture=F,Ae.get(A.depthTexture).__webglTexture=X;let j=Ae.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=X===void 0,j.__autoAllocateDepthBuffer||Ve.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){let X=Ae.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){x=A,S=F,R=X;let j=!0,N=null,ae=!1,pe=!1;if(A){let xe=Ae.get(A);if(xe.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer($.FRAMEBUFFER,null),j=!1;else if(xe.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(xe.__hasExternalTextures)I.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Se=A.depthTexture;if(xe.__boundDepthTexture!==Se){if(Se!==null&&Ae.has(Se)&&(A.width!==Se.image.width||A.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(pe=!0);let Je=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[F])?N=Je[F][X]:N=Je[F],ae=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?N=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?N=Je[X]:N=Je,D.copy(A.viewport),P.copy(A.scissor),w=A.scissorTest}else D.copy(he).multiplyScalar(H).floor(),P.copy(we).multiplyScalar(H).floor(),w=Oe;if(Ie.bindFramebuffer($.FRAMEBUFFER,N)&&j&&Ie.drawBuffers(A,N),Ie.viewport(D),Ie.scissor(P),Ie.setScissorTest(w),ae){let xe=Ae.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,X)}else if(pe){let xe=Ae.get(A.texture),Be=F||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,xe.__webglTexture,X||0,Be)}v=-1},this.readRenderTargetPixels=function(A,F,X,j,N,ae,pe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e){Ie.bindFramebuffer($.FRAMEBUFFER,_e);try{let xe=A.texture,Be=xe.format,Je=xe.type;if(!Ye.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-j&&X>=0&&X<=A.height-N&&$.readPixels(F,X,j,N,Fe.convert(Be),Fe.convert(Je),ae)}finally{let xe=x!==null?Ae.get(x).__webglFramebuffer:null;Ie.bindFramebuffer($.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,j,N,ae,pe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&pe!==void 0&&(_e=_e[pe]),_e){let xe=A.texture,Be=xe.format,Je=xe.type;if(!Ye.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-j&&X>=0&&X<=A.height-N){Ie.bindFramebuffer($.FRAMEBUFFER,_e);let Se=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Se),$.bufferData($.PIXEL_PACK_BUFFER,ae.byteLength,$.STREAM_READ),$.readPixels(F,X,j,N,Fe.convert(Be),Fe.convert(Je),0);let Ke=x!==null?Ae.get(x).__webglFramebuffer:null;Ie.bindFramebuffer($.FRAMEBUFFER,Ke);let rt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Sf($,rt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Se),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ae),$.deleteBuffer(Se),$.deleteSync(rt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,X=0){A.isTexture!==!0&&(ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);let j=Math.pow(2,-X),N=Math.floor(A.image.width*j),ae=Math.floor(A.image.height*j),pe=F!==null?F.x:0,_e=F!==null?F.y:0;I.setTexture2D(A,0),$.copyTexSubImage2D($.TEXTURE_2D,X,0,0,pe,_e,N,ae),Ie.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,j=null,N=0){A.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],F=arguments[2],N=arguments[3]||0,X=null);let ae,pe,_e,xe,Be,Je,Se,Ke,rt,ct=A.isCompressedTexture?A.mipmaps[N]:A.image;X!==null?(ae=X.max.x-X.min.x,pe=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,xe=X.min.x,Be=X.min.y,Je=X.isBox3?X.min.z:0):(ae=ct.width,pe=ct.height,_e=ct.depth||1,xe=0,Be=0,Je=0),j!==null?(Se=j.x,Ke=j.y,rt=j.z):(Se=0,Ke=0,rt=0);let Bt=Fe.convert(F.format),qe=Fe.convert(F.type),Ue;F.isData3DTexture?(I.setTexture3D(F,0),Ue=$.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(I.setTexture2DArray(F,0),Ue=$.TEXTURE_2D_ARRAY):(I.setTexture2D(F,0),Ue=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,F.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,F.unpackAlignment);let mn=$.getParameter($.UNPACK_ROW_LENGTH),We=$.getParameter($.UNPACK_IMAGE_HEIGHT),Wt=$.getParameter($.UNPACK_SKIP_PIXELS),gi=$.getParameter($.UNPACK_SKIP_ROWS),Nt=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,ct.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,ct.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,xe),$.pixelStorei($.UNPACK_SKIP_ROWS,Be),$.pixelStorei($.UNPACK_SKIP_IMAGES,Je);let as=A.isDataArrayTexture||A.isData3DTexture,lt=F.isDataArrayTexture||F.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let cn=Ae.get(A),os=Ae.get(F),zt=Ae.get(cn.__renderTarget),Cn=Ae.get(os.__renderTarget);Ie.bindFramebuffer($.READ_FRAMEBUFFER,zt.__webglFramebuffer),Ie.bindFramebuffer($.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let Bn=0;Bn<_e;Bn++)as&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,N,Je+Bn),A.isDepthTexture?(lt&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ae.get(F).__webglTexture,N,rt+Bn),$.blitFramebuffer(xe,Be,ae,pe,Se,Ke,ae,pe,$.DEPTH_BUFFER_BIT,$.NEAREST)):lt?$.copyTexSubImage3D(Ue,N,Se,Ke,rt+Bn,xe,Be,ae,pe):$.copyTexSubImage2D(Ue,N,Se,Ke,rt+Bn,xe,Be,ae,pe);Ie.bindFramebuffer($.READ_FRAMEBUFFER,null),Ie.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else lt?A.isDataTexture||A.isData3DTexture?$.texSubImage3D(Ue,N,Se,Ke,rt,ae,pe,_e,Bt,qe,ct.data):F.isCompressedArrayTexture?$.compressedTexSubImage3D(Ue,N,Se,Ke,rt,ae,pe,_e,Bt,ct.data):$.texSubImage3D(Ue,N,Se,Ke,rt,ae,pe,_e,Bt,qe,ct):A.isDataTexture?$.texSubImage2D($.TEXTURE_2D,N,Se,Ke,ae,pe,Bt,qe,ct.data):A.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,N,Se,Ke,ct.width,ct.height,Bt,ct.data):$.texSubImage2D($.TEXTURE_2D,N,Se,Ke,ae,pe,Bt,qe,ct);$.pixelStorei($.UNPACK_ROW_LENGTH,mn),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,We),$.pixelStorei($.UNPACK_SKIP_PIXELS,Wt),$.pixelStorei($.UNPACK_SKIP_ROWS,gi),$.pixelStorei($.UNPACK_SKIP_IMAGES,Nt),N===0&&F.generateMipmaps&&$.generateMipmap(Ue),Ie.unbindTexture()},this.copyTextureToTexture3D=function(A,F,X=null,j=null,N=0){return A.isTexture!==!0&&(ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,j=arguments[1]||null,A=arguments[2],F=arguments[3],N=arguments[4]||0),ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,X,j,N)},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),Ie.unbindTexture()},this.resetState=function(){S=0,R=0,x=null,Ie.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}},ji=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gi=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kt,this.environmentIntensity=1,this.environmentRotation=new Kt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Po=class extends Jt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=vt,h=vt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Ct{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new it,ku=new it,dr=[],Hu=new In,b1=new it,ms=new dt,gs=new ui,Qi=class extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ci),Hu.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Hu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ci),gs.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(i),e.ray.intersectsSphere(gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ci),ku.multiplyMatrices(i,Ci),ms.matrixWorld=ku,ms.raycast(e,dr);for(let a=0,o=dr.length;a<o;a++){let l=dr[a];l.instanceId=r,l.object=this,t.push(l)}dr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Po(new Float32Array(s*this.count),s,this.count,Ko,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fn=class extends Jt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Lr=class n extends rn{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,h=new Qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("normal",new It(o,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ki=class n extends rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,M=[],m=i/2,p=0;_(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function _(){let b=new V,U=new V,S=0,R=(t-e)/i;for(let x=0;x<=r;x++){let v=[],y=x/r,D=y*(t-e)+e;for(let P=0;P<=s;P++){let w=P/s,k=w*l+o,L=Math.sin(k),B=Math.cos(k);U.x=D*L,U.y=-y*i+m,U.z=D*B,u.push(U.x,U.y,U.z),b.set(L,R,B).normalize(),d.push(b.x,b.y,b.z),f.push(w,1-y),v.push(g++)}M.push(v)}for(let x=0;x<s;x++)for(let v=0;v<r;v++){let y=M[v][x],D=M[v+1][x],P=M[v+1][x+1],w=M[v][x+1];(e>0||v!==0)&&(h.push(y,D,w),S+=3),(t>0||v!==r-1)&&(h.push(D,P,w),S+=3)}c.addGroup(p,S,0),p+=S}function E(b){let U=g,S=new Qe,R=new V,x=0,v=b===!0?e:t,y=b===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let D=g;for(let P=0;P<=s;P++){let k=P/s*l+o,L=Math.cos(k),B=Math.sin(k);R.x=v*B,R.y=m*y,R.z=v*L,u.push(R.x,R.y,R.z),d.push(0,y,0),S.x=L*.5+.5,S.y=B*.5*y+.5,f.push(S.x,S.y),g++}for(let P=0;P<s;P++){let w=U+P,k=D+P;b===!0?h.push(k,k+1,w):h.push(k+1,k,w),x+=3}c.addGroup(p,x,b===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qi=class extends hi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kt,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function fr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function M1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Co=class extends Wi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,o=2*t-i;break;case Nl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:a=e,l=2*i-t;break;case Nl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),M=g*g,m=M*g,p=-d*m+2*d*M-d*g,_=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*g+1,E=(-1-f)*m+(1.5+f)*M+.5*g,b=f*m-f*M;for(let U=0;U!==o;++U)r[U]=p*a[h+U]+_*a[c+U]+E*a[l+U]+b*a[u+U];return r}},Bo=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},ko=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&M1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let M=t[u+g];if(M!==t[d+g]||M!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=mo;var di=class extends an{constructor(e,t,i){super(e,t,i)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=vr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends an{};Ho.prototype.ValueTypeName="color";var Jo=class extends an{};Jo.prototype.ValueTypeName="number";var $o=class extends Wi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends an{InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends an{constructor(e,t,i){super(e,t,i)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=vr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends an{};Fo.prototype.ValueTypeName="vector";var No=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},_1=new No,Vo=class{constructor(e){this.manager=e!==void 0?e:_1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},es=class extends Es{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ea=new it,Ju=new V,$u=new V,Cr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ju.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ju),$u.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($u),t.updateMatrixWorld(),Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fu=new it,Rs=new V,Aa=new V,Oo=class extends Cr{constructor(){super(new St(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Rs),Aa.copy(i.position),Aa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Aa),i.updateMatrixWorld(),s.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Fu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu)}},As=class extends Es{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Oo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yo=class extends Cr{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Yo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ic="\\[\\]\\.:\\/",x1=new RegExp("["+ic+"]","g"),sc="[^"+ic+"]",S1="[^"+ic.replace("\\.","")+"]",D1=/((?:WC+[\/:])*)/.source.replace("WC",sc),U1=/(WCOD+)?/.source.replace("WCOD",S1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sc),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sc),A1=new RegExp("^"+D1+U1+T1+E1+"$"),I1=["material","materials","bones","map"],Zo=class{constructor(e,t,i){let s=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ht=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(e){let t=A1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);I1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=Zo;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var By=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function Ft(n,e=0,t=0,i=0){let s=new kt;return s.position.set(e,t,i),n.add(s),s}function w1(n,e,t){let{box:i,tube:s}=n,r=Ft(e),a=t===6||t===7,o=t>=8,l=a?.65:t===1?.78:t===4?1.26:1,c=["#70675d","#476573","#9e4828","#a0ada6","#666950","#71714d","#484854","#906b49","#ad6a31","#426471","#8b7650","#65654a"][t]||"iron",h=(d,f,g,M,m,p,_,E=0)=>i(d,f,g*l,M,m,p*l,_,r,E),u=(d,f,g,M,m,p)=>s(d,f,g*l,M,m*l,p,"z",r);if(h(.09,-.21,.16,.15,.16,.55,"#574b42",-.43),h(.02,-.115,.04,.115,.135,.22,"iron",-.25),!a){h(-.105,-.18,-.18,.105,.115,.42,"#706150",-.58),h(-.06,-.091,-.27,.124,.108,.16,"iron");for(let d=0;d<4;d++)h(-.089,-.03,-.224-d*.028,.058,.063,.024,"#38373c",.16)}r.userData.mag=h(0,-.09,0,.065,.22,.09,"iron"),h(0,0,-.065,o?.165:.105,.125,.4,"iron"),h(0,.038,-.102,o?.186:.122,.07,.36,c),h(0,-.01,-.12,.124,.027,.31,t%2?"amber":"#aa3a24"),h(0,.004,.144,.095,.1,.03,"iron"),h(0,.037,.164,.039,.008,.014,"!#4eeacf");for(let d of[-.055,.055])h(d,.026,.017,.016,.055,.18,"#999489"),h(d,-.007,.017,.017,.019,.18,"#b6452e"),h(d,.023,.095,.019,.037,.028,"iron");if(o){u(0,.02,-.31,.1,.55,c),u(0,.02,-.56,.11,.09,"stripe");for(let d=0;d<4;d++)u((d%2-.5)*.12,(d<2?1:-1)*.047,-.37,.024,.34,"iron")}else u(0,.01,-.37,t===2?.047:.031,.47,"iron"),u(0,.01,-.6,.042,.094,"iron"),a||h(0,.008,-.31,.107,.105,.22,c),(t===2||t===7)&&u(0,-.041,-.32,.032,.37,c),a||(r.userData.mag=h(0,-.13,-.135,.075,.19,.107,"iron",-.1)),t===5&&u(0,-.154,-.125,.119,.16,"tower");for(let d=0;d<9;d++)h(0,.082,-d*.035,.081,.019,.02,"iron");if(t===4||t===9)u(0,.14,-.047,.061,.28,"iron"),u(0,.14,.094,.048,.01,"!#72d1cf");else{for(let d of[-.039,.039])h(d,.116,0,.014,.082,.046,"iron");h(0,.155,0,.092,.016,.05,"iron"),h(0,.117,-.38,.013,.069,.019,"iron"),h(0,.152,-.38,.013,.012,.019,"!#ff5533")}return r.userData.muzzle=new V(0,.01,-.67*l),r}function L1(n,e,t,i){let{box:s,tube:r}=n;if(t.drone){s(0,1.23,0,.65,.42,.64,t.team?"amber":"blue",e),s(0,1.24,-.34,.28,.1,.12,t.team?"!#ff8634":"!#42eefc",e);for(let h of[-1,1])r(h*.38,1.17,0,.2,.14,"iron","y",e);return{legs:[]}}let a=t.team?"amber":"blue",o=t.team?"#c5b6a2":"#737e7d",l=(h,u,d,f,g,M,m,p=e,_=0)=>s(h,u,d,f,g,M,m,p,_),c=[];l(0,1.14,0,.48,.57,.32,o),l(0,1.54,0,.34,.35,.32,"iron"),l(0,1.64,-.01,.38,.2,.39,o),l(0,1.57,-.185,.32,.073,.04,t.team?"!#ff5016":"!#3edfff"),t.paint&&l(0,1.72,0,.087,.048,.41,"!"+Js[t.paint]),l(0,1.27,-.17,.42,.23,.08,a),l(0,1.25,.19,.41,.41,.19,a),l(0,.92,0,.46,.136,.37,"iron");for(let h of[-1,1]){l(h*.305,1.29,0,.18,.275,.35,a);let u=Ft(e,h*.131,.87);l(0,-.407,0,.205,.8,.223,"iron",u),c.push(u),!i&&(l(0,-.72,-.04,.218,.24,.34,"iron",u),l(h*.02,-.17,.014,.211,.28,.27,o,u),l(0,-.471,-.05,.188,.235,.23,o,u),l(h*.28,1.13,-.15,.15,.165,.43,"iron"),l(h*.23,1.14,-.3,.15,.151,.201,o),r(h*.19,1.19,.29,.076,.435,"iron","y",e))}return l(.126,1.221,-.43,.15,.173,.52,"iron"),i||r(.125,1.22,-.78,.048,.3,"iron","z",e),{legs:c}}function lh(n,e,t,i){let s=new Map,r=new Map,a=Ft(e),o=new V,l=new Lr(1,12).rotateX(-Math.PI/2),c=new $t({transparent:!0,opacity:.48,color:1051934,depthWrite:!1}),h=new Map;function u(_){let E=Ft(e);for(let b of[-1,1]){let U=Ft(E,b*.58,-.41,-.86),S=["#8c8157","#527e86","#944429","#6b7a61"][_];t.box(0,0,0,.34,.31,.68,S,U),t.box(0,.11,.22,.36,.075,.17,"stripe",U),t.box(0,.163,.19,.17,.046,.16,"iron",U),t.box(0,.165,.277,.09,.019,.018,"!#37e9ff",U);for(let R=0;R<4;R++)t.box(0,.153,.14-R*.12,.29,.027,.062,"iron",U);if(t.tube(0,0,-.39,.167,.31,"iron","z",U),_===0||_===1)for(let R=0;R<(_===0?6:2);R++)t.tube(.082*Math.cos(R*Math.PI/(_===0?3:1)),.082*Math.sin(R*Math.PI/3),-.69,.045,.63,"tower","z",U);else t.tube(0,0,-.64,.131,_===2?.48:1.34,"tower","z",U),t.tube(0,0,-.86,.145,.16,_===2?"amber":"blue","z",U);U.rotation.y=b*.11}return E}let d=[],f=new Map,g=0,M=null,m=0;function p(_,E,b,U){for(let D of f.values())D.visible=!1;for(let[D,P]of i.devices.entries()){let w=D+"-"+P.team+"-"+P.shield;if(!f.has(w)){let L=Ft(n),B=P.team?"!#ffa646":"!#47fff7";if(P.shield){t.box(0,1.125,0,4,2.25,.1,"tower",L);for(let Z of[.12,2.12])t.box(0,Z,0,4,.06,.12,B,L);t.box(0,1.2,0,.45,.45,.12,"stripe",L)}else t.tube(0,.5,0,.09,1,"iron","y",L),t.tube(0,1,0,.15,.21,B,"y",L);f.set(w,L)}let k=f.get(w);k.visible=!0,k.rotation.y=Math.atan2(P.nx,P.nz),k.position.set(P.x,P.y,P.z)}for(let[D,P]of d.entries())P.visible=!!i.drops[D];i.drops.forEach((D,P)=>{if(!d[P]){let k=Ft(n);for(let L of[-1,1])t.box(L*1.85,3,0,.22,6,3.8,"stripe",k),t.tube(L*1.75,.5,0,.42,1,"!#ff9839","y",k);t.box(0,5.8,0,4,.38,4,"iron",k),t.box(0,2.8,0,3,5.6,3,"tower",k),d.push(k)}let w=d[P];w.position.set(D.x,Math.max(0,D.life-.65)**2*10,D.z),w.children[5].visible=!D.landed,w.children[4].position.y=5.8+Math.max(0,.65-D.life)*11;for(let k=0;k<4;k++)w.children[k].position.x=(k<2?-1:1)*(1.85+Math.max(0,.65-D.life)*5)});let S=_.weapons[_.slot],R=S.id;!_.rig&&!r.has(R)&&r.set(R,w1(t,a,R)),_.rig&&!h.has(_.rig.index)&&h.set(_.rig.index,u(_.rig.index));for(let[D,P]of h)P.visible=D===_.rig?.index,P.position.z=_.recoil,P.rotation.z=_.ram>0?Math.sin(_.ram*7)*.15:0;a.parent!==(U||e)&&(U||e).add(a),a.visible=!_.rig&&_.hp>0;for(let[D,P]of r)P.visible=D===R;let x=_.ads||0,v=_.reload>0?Math.sin(Math.PI*_.reload/(_.reloadTotal||S.reload)):0,y=E.steady?0:Math.sin(i.tick*.113)*Math.min(_t(_)/700,.016);if(a.position.set((1-x)*.234+(R===10||R===11?.164*x:0),-.233+x*(R===10||R===11?.047:.1)+y*(1-x)-v*.2,-.54+x*.12+_.recoil+_.melee*.35),a.rotation.set(_.recoil*.8-v*.42,.046*(1-x),v*-.67-_.melee),!U&&E.inertia&&!E.steady){let D=_.yaw-(M??_.yaw);g=g*.74+eh.clamp(D,-.11,.11)*.23,m+=((_.state==="Sprinting"&&!_.aim&&!_.recoil?.07:_.slide?.045:0)-m)*.25,a.position.y-=m*(1-x),a.position.x+=g*(1-x*.92),a.rotation.z+=g+(_.slide?.22:0)+(_.wall?_.wall.side==="Right"?.17:-.17:0)}if(M=_.yaw,U&&(a.position.set(0,0,-.12+_.recoil),a.rotation.set(-v*.42,0,v*-.67)),a.visible){let D=r.get(R).userData.mag;D.userData.home??=D.position.y,D.position.y=D.userData.home-v**3*.23,D.rotation.x=v*.35,a.position.y-=Math.max(0,_.switchTime||0)*.91}if(a.visible){let D=r.get(R);D.updateWorldMatrix(!0,!1),i.muzzle=D.localToWorld(o.copy(D.userData.muzzle))}for(let{group:D,shade:P}of s.values())D.visible=P.visible=!1;for(let D of i.actors){if(_===D)continue;let P=s.get(D.id);if(!P){let ee=Ft(n),he=new dt(l,c);n.add(he),P={group:ee,shade:he,versions:new Map},s.set(D.id,P)}let{group:w,shade:k,versions:L}=P,B=ut(D,_);if(w.visible=k.visible=D.hp>0&&B<108,!w.visible)continue;let Z=B>34,H=(D.paint||0)+":"+D.team+":"+(D.rig?.name||(D.drone?"drone":D.kind))+(Z?"small":"full");if(!L.has(H)){let ee=Ft(w);L.set(H,{model:ee,...D.rig?rc(t,ee,D.rig.index,D.team,Z):L1(t,ee,D,Z)})}for(let[ee,he]of L)he.model.visible=ee===H;let z=L.get(H);if(w.position.set(D.px+(D.x-D.px)*b,D.py+(D.y-D.py)*b,D.pz+(D.z-D.pz)*b),w.rotation.x=D.rig?0:-Math.max(0,D.hurt)*.32,w.rotation.y=-(D.rig?D.facing:D.yaw),w.scale.y=D.rig?1:D.h/1.8,D.rig){z.torso.rotation.y=D.facing-D.yaw,z.torso.position.y=3.05+Math.abs(Math.sin(i.tick*.052+D.id))*.08*Math.min(1,_t(D)/3)-D.recoil,z.hatch.rotation.x=(D.hatch>i.tick?-1.2:0)+(D.hp<D.max*.45?.36:0),z.light.visible=D.hp>D.max*.22||i.tick%65>30;for(let ee of z.shields)ee.visible=D.shield>0;for(let[ee,he]of z.legs.entries()){let we=Gr(i.map,D.x+(ee?-.55:.55),D.y+.4,D.z)-D.y;he.position.y=2.4+Math.max(-.32,we)+Math.max(0,Math.cos(i.tick*.052+D.id+ee*Math.PI))*.25*Math.min(1,_t(D)/4)}z.arms.forEach(ee=>ee.rotation.x=D.pitch+D.recoil),z.torso.rotation.z=D.hp<D.max*.3?.09:0}z.legs.forEach((ee,he)=>{ee.rotation.x=(he?1:-1)*Math.sin(i.tick*(D.rig?.052:.12)+D.id)*Math.min(D.rig?.41:.72,_t(D)/10)}),k.position.set(D.x,Gr(i.map,D.x,D.y,D.z)+.025,D.z),k.scale.setScalar(D.rig?1.75:.56)}}return p}function rc(n,e,t,i,s=!1){let{box:r,tube:a}=n,o=i?"#cb5032":"#315eac",l=["#888052","#588591","#9d4831","#78806f"][t],c="#37343e",h="#c3b99c",u=Ft(e,0,3.05,0),d=[],f=[],g=(b,U,S,R,x,v,y,D,P=0)=>r(U,S,R,x,v,y,D,b,P),M=(b,U,S,R,x,v,y,D="y")=>a(U,S,R,x,v,y,D,b),m=[1.16,.8,1.03,.92][t];g(e,0,2.38,0,1.55,.54,.94,c),M(e,0,2.82,0,.64,.66,"tower"),g(u,0,.74,0,m*1.92,1.33,1.58,c),g(u,0,1.24,-.14,m*1.85,.69,1.79,l),g(u,0,.81,-.95,1.42,.75,.45,l),g(u,0,.91,-1.2,1.1,.41,.11,c);for(let b=-2;b<=2;b++)g(u,b*.14,.36,-1.264,.081,.173,.045,c);g(u,0,1.148,-1.17,1.21,.11,.36,l),g(u,0,.9,-1.27,.89,.2,.04,i?"!#ff6628":"!#4cffff"),g(u,0,.37,-1.09,.84,.24,.32,"tower");for(let b of[-1,1]){let U=Ft(e,b*.6,2.4,0);d.push(U),g(U,0,-.54,-.11,.61,1.11,.73,l),g(U,0,-1.56,-.03,.53,1.18,.54,c),g(U,0,-2.2,-.17,.87,.39,1.15,l);let S=Ft(u,b*(m+.39),1.02,0);if(f.push(S),g(S,0,-.49,0,.65,1.53,.83,c),g(S,0,.06,0,t===1?.62:1,.87,1.44,l,b*-.13),g(S,0,-.02,-.74,.75,.62,.11,o),g(S,0,-.95,-.46,.76,.71,1.24,l),M(S,0,-.96,-1.21,.26,1.63,c,"z"),!s){M(U,0,-1.07,-.26,.36,.84,"iron","x"),M(U,b*.438,-1.07,-.26,.2,.13,o,"x"),g(U,0,-1.55,-.34,.63,.77,.28,h,.07),g(U,0,-.46,-.54,.57,.36,.18,o);for(let R of[-.18,.18])M(U,R,-1.32,.3,.077,1.5,h),M(U,R,-1.57,.3,.12,.75,c),g(U,R,-2.24,-.81,.28,.27,.55,c);if(g(u,b*m*.77,1.25,-.81,.39,.95,.57,h,b*-.21),g(u,b*m*.77,1.08,-1.1,.34,.17,.05,o),M(u,b*.61,1.03,.91,.29,t===2?2.64:1.62,t===2?"amber":c),M(S,0,-.67,0,.31,.91,"iron","x"),g(S,0,-1,-1.01,.88,.46,.31,"stripe"),g(S,0,.02,-.811,.43,.12,.05,h,b*.62),t===0)if(b<0)for(let R=0;R<6;R++)M(S,.21*Math.sin(R*1.047),-.96+.21*Math.cos(R*1.047),-1.85,.083,1.64,"iron","z");else g(S,0,-1.06,-1.7,1.02,1.15,.69,"stripe");else t===1?(M(S,0,-.94,-2,.16,1.49,"iron","z"),g(S,0,.44,.75,.14,1.35,.42,o,.35*b)):t===2?(M(S,0,-.96,-1.95,.39,.55,"stripe","z"),M(S,0,-.96,-2.23,.19,.04,"!#ff8325","z")):(g(S,0,-.65,-2.1,.26,.32,2.2,l),g(S,0,-.99,-2.1,.08,.08,2.3,"!#83edff"));M(u,b*.8,1.79,.61,.046,b>0?1.68:.83,c);for(let R=0;R<4;R++)g(u,b*.41,1.62,R*.19-.51,.63,.071,.09,"iron")}}let p=n.box(0,1.65,-.54,1.22,.17,.94,"stripe",u),_=n.box(0,.61,1.04,.7,.21,.19,"!#ff8038",u),E=[-1,1].map(b=>n.box(b*.98,.67,-1.45,.95,1.8,.17,t===0?"stripe":"blue",u));return{legs:d,torso:u,arms:f,hatch:p,light:_,shields:E}}function hh(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new rn,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=uh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][d]);let g=uh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function uh(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Ct(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let M=h.getComponent(d,g);o.setComponent(d+u,g,M)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function dh(n,e,t,i,s,r,a,o=!1,l="#e7dbc0",c="#383e47"){let h=document.createElement("canvas");h.width=128,h.height=48;let u=h.getContext("2d");u.fillStyle=c,u.fillRect(0,0,128,48),u.fillStyle=l,u.fillRect(3,2,122,2),u.fillRect(3,44,122,2),u.font="900 36px Arial",u.textAlign="center",u.fillText(a,64,37,114);let d=new fn(h);d.colorSpace=yt,d.magFilter=vt;let f=new dt(new wn(s,r),new qi({map:d}));f.position.set(e,t,i),f.rotation.y=o?Math.PI:0,n.add(f)}function fh(n,e,t,i){let{box:s,tube:r,add:a}=t,o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d"),c=l.createLinearGradient(0,60,0,289);c.addColorStop(0,"#1637a8"),c.addColorStop(.65,"#637ffe"),c.addColorStop(1,"#e9d5c8"),l.fillStyle=c,l.fillRect(0,0,512,512),l.fillStyle="#e1dcff9c",l.beginPath(),l.arc(358,173,37,0,7),l.fill();for(let u=0;u<2700;u++){let d=i()*68-34,f=i()*68-34;d*d+f*f<1140&&(l.fillStyle=i()>.4?"#fff3":"#626ade4c",l.fillRect(358+d|0,173+f|0,2,2))}let h=new fn(o);h.colorSpace=yt,h.magFilter=vt,n.background=h;for(let u=0;u<65;u++){if(e.index===2&&u>32)continue;let d=u*2*Math.PI/65,f=67+i()*13,g=16+i()*19+Math.sin(5*d)*6,M=Math.cos(d)*f,m=Math.sin(d)*f,p=new Ki(6+i()*5,13,g,7,3),{uv:_,position:E}=p.attributes;for(let b=0;b<E.count;b++)_.setXY(b,_.getX(b)*6,_.getY(b)*3),E.setY(b,E.getY(b)+Math.sin(E.getX(b)*.4+E.getZ(b))*.65);p.computeVertexNormals(),a(p,e.index===1?"white":e.index===2?"#746c6a":"cliff",M,g/2-2,m)}if(!e.lab){for(let u of e.hazards)s(u.x,.035,u.z,u.w,.04,u.d,e.index===2?"#23598a":"!#4feeff");if(e.index===1){n.fog.color.set(14543087),n.fog.density=.016;for(let u of[-1,1]){let d=new kt;n.add(d),d.position.set(u*31,14,0),d.rotation.z=-u*.53,r(0,0,0,.65,2,"white","y",d,5.4,16),r(0,2,0,.1,5,"iron","y",d),r(0,4.5,0,.42,.7,"amber","y",d),r(u*31,11,0,.8,6,"iron"),r(u*17,13,-u*18,.25,11,"iron");for(let f=0;f<4;f++)s(u*17,13+f,-u*18,5,.07,.11,"white")}}if(e.index===2)for(let u of[-1,1]){s(u*21,14,u*11,28,1.3,3,"amber"),s(u*29,14,-u*25,18,1.3,3,"amber");for(let d of[-1,1])r(u*13+d,11,u*11,.08,6,"iron");s(u*13,8,u*11,5,2,3,"rust")}if(e.index===3){n.fog.color.set(2365746),n.fog.density=.028,n.background.dispose(),n.background=new ke(2892603);for(let u of n.children)u.isLight&&(u.intensity*=.42);for(let u of[-1,1]){for(let d=0;d<6;d++)r(u*20,9.3,d*7-19,.44,21,"amber","x"),s(u*17,9,d*7-19,5,.2,.27,"!#ff4f2b");r(u*31,5,u*5,4.25,10,"tower");for(let d=0;d<3;d++)r(u*31,3+d*2,u*5,4.32,.2,"!#ff4411")}}for(let u of[-1,1]){for(let g of[-1,1]){let M=u*14,m=g*27;dh(n,M,4.25,m-g*2.52,6.8,2.9,g>0?"HIU":"EF",g>0,"#ffefc9",g>0?"#2855a0":"#b33d18"),s(M,6.73,m,8.2,.26,5.2,"iron");for(let p=0;p<3;p++)r(M+u*(p-1)*1.7,9,m,.56,5,"tower");r(u*39,9,g*23,3.3,16,"panel","y",null,2.7,16),r(u*39,17,g*23,2.95,.6,"amber","y",null,2.95,16),r(u*39,18,g*23,2.75,1.6,"tower","y",null,3.4,16)}for(let g=0;g<3;g++)r(u*(7+g*2.3),8.8,-u*3,1,4.2,"tower"),r(u*(7+g*2.3),10.8,-u*3,1.06,.3,"amber"),r(u*10.3,7.3+g*.41,0,.2,16,"iron","z");for(let g of[-1,1]){dh(n,u*9.8,5.33,8.53*g,6.2,2.65,["09","RS","B7","X1"][e.index],g<0),s(u*9.8,3.38,7*g,3,.12,.21,"!#ffdf9f"),s(u*9.8,3.45,8.5*g,4.5,.4,.12,"stripe"),s(u*6.55,6.7,g*8.58,2,.27,.3,"amber");for(let M=0;M<7;M++)s(u*6.57,M*.93+.6,g*8.53,2,.095,.2,"iron");s(u*7.63,4.3,g*3,.16,4.55,.25,"amber")}for(let g=0;g<9;g++)s(u*(15+3*g),7.53,u*2-1.45,.08,1.08,.08,"amber");s(u*27,8.01,u*2-1.45,25,.09,.09,"amber"),s(u*4.4,.009,0,.13,.01,91,"amber"),s(u*4.7,.009,0,.05,.01,91,"white");for(let g=0;g<17;g++)s(u*20,.015,g*5-40,.23,.02,2,"white");let d=u*13,f=u*3;r(d,12,f,.115,16,"iron");for(let g=0;g<5;g++)s(d,13+g*1.3,f,1.7,.09,.2,"iron");r(d,20,f,.165,.35,"!#ff3924");for(let g=0;g<4;g++)s(0,6.7,u*(.54+g*.54),11,.1,.2,"iron");s(0,5.95,u*2,6,.16,.18,"!#ffedac"),s(0,6.45,u*2.53,11,.72,.08,"stripe")}for(let u of e.solids)!u.fragile&&!u.slope&&u.y===0&&u.top>=2&&s(u.x+u.h*.22,.012,u.z-u.h*.13,u.w+u.h*.32,.012,u.d+u.h*.2,"#504953")}}var ac="Open this page in a WebXR headset browser, or connect a VR headset to a compatible browser.",P1="WebXR needs a secure connection. Open the HTTPS version of the game.",C1="Allow immersive VR in your browser\u2019s site permissions, then try again.";function Jr(n){switch(n.name){case"SecurityError":case"NotAllowedError":return C1;case"NotSupportedError":return ac;case"InvalidStateError":return"End any other immersive session, then try again.";case"AbortError":return"VR entry was cancelled. Try again when the headset is ready.";default:return n.message||"Check your headset connection and try again."}}function ph(){if(!window.isSecureContext)throw Error(P1);if(!navigator.xr?.requestSession)throw Error(ac)}async function mh(){if(ph(),navigator.xr.isSessionSupported&&!await navigator.xr.isSessionSupported("immersive-vr"))throw Error(ac)}function gh(){return ph(),navigator.xr.requestSession("immersive-vr")}function Rh(n,e,t,i,s,r,a){let o=n.xr,l=new Kt(0,0,0,"YXZ"),c=new Qt,h=new fn(i);h.colorSpace=yt,h.magFilter=vt,h.generateMipmaps=!1,h.minFilter=Gt;let u=new $t({map:h,transparent:!0,depthTest:!1,depthWrite:!1}),d=new dt(new wn(1.54,1.155),u);d.position.set(0,0,-1.28),d.renderOrder=1e3,d.visible=!1,e.add(d);let f=new kt;f.visible=!1,t.add(f);let g=document.createElement("canvas");g.width=384,g.height=96;let M=g.getContext("2d"),m=new fn(g);m.colorSpace=yt;let p=new dt(new wn(.22,.055),new $t({map:m,transparent:!0,depthTest:!1,depthWrite:!1}));p.visible=!1,p.renderOrder=1001,t.add(p);let _=new Qt,E=new V,b=new V(0,0,-1),U=0;function S(te,oe,se){if(p.visible=!!oe,!oe||(p.position.copy(oe.transform.position),p.position.y+=.072,p.quaternion.copy(te.transform.orientation),se<U))return;U=se+66;let ge=a.player,Y=ge.weapons[ge.slot];M.fillStyle="#031125",M.fillRect(0,0,384,96),M.font="bold 32px monospace",M.fillStyle="#59fff7",M.fillText(Math.ceil(ge.hp)+" HP   "+Y.ammo+" / "+Y.stock,12,38,356),M.fillStyle="#ffbf38",M.fillText(ge.rig?ge.rig.name+"  "+Math.floor(ge.heat||0)+" HEAT":"RIG "+Math.floor(ge.charge)+"%   "+(ge.lineCD>0?Math.ceil(ge.lineCD)+"s":"READY"),12,80,356),m.needsUpdate=!0}let R={x:640,y:480,visible:!0},x=new V,v=new Qt,y=1280*1.28/1.54;function D(te,oe){f.visible=!!oe,R.x=640,R.y=480,R.visible=!0,oe&&(f.position.copy(oe.transform.position),f.quaternion.copy(oe.transform.orientation),v.copy(te.transform.orientation).invert(),x.set(0,0,-1).applyQuaternion(f.quaternion).applyQuaternion(v),R.x=Math.round(640-y*x.x/x.z),R.y=Math.round(480+y*x.y/x.z),R.visible=x.z<0&&Math.abs(R.x-640)<602&&Math.abs(R.y-480)<442)}let P=!1,w=null,k=!1,L={},B=0,Z=0,H=!1,z=null,ee=te=>{let{x:oe,y:se,z:ge,w:Y}=te.transform.orientation;return l.setFromQuaternion(c.set(oe,se,ge,Y),"YXZ"),{yaw:B-l.y,pitch:l.x}};function he(te,oe,se){if(!w||!te)return null;let ge=o.getReferenceSpace();if(!ge)return null;let Y=te.getViewerPose(ge);if(!Y)return null;let le=null,Me=null,Te=!1,Ee={pressed:{},autoHop:!1};z??=Y.transform.position.y,Ee.crouch=P=!r.xrSeated&&Y.transform.position.y<z-.38;let $=0,Dt=0;for(let Ze of w.inputSources){let Ae=Ze.gamepad;if(!Ae)continue;let I=Ae.axes,T=I.length>=4?2:0,O=q=>!!Ae.buttons[q]?.pressed;if(Ze.handedness===(r.xrLeft?"right":"left"))Me=te.getPose(Ze.gripSpace||Ze.targetRaySpace,ge),$=I[T]||0,Dt=-(I[T+1]||0),Te=O(3),Ee.sprint=Te||Math.hypot($,Dt)>.91,Ee.equipment=O(1),Ee.aim=O(0),Ee.interact=O(4),Ee.deploy=O(5);else{let q=I[T]||0;r.xrSmooth?Math.abs(q)>.19&&(B+=q*se*1.75):!k&&Math.abs(q)>.65&&(B+=Math.sign(q)*Math.PI/6,k=!0),Math.abs(q)<.32&&(k=!1),le=te.getPose(Ze.targetRaySpace,ge),Ee.fire=O(0),Ee.jump=O(4),Ee.crouch||=O(1),Ee.reload=O(5),Ee.attack=O(5),Ee.special=O(4),Ee.eject=O(3)}}if(Te&&Ee.eject)return Oe(),null;S(Y,Me,oe),Ee.aim&&r.xrTwoHand&&Me&&le&&(E.subVectors(Me.transform.position,le.transform.position),E.lengthSq()>.0225&&E.normalize().dot(x.copy(b).applyQuaternion(le.transform.orientation))>.33&&(_.setFromUnitVectors(x,E),c.copy(le.transform.orientation),_.multiply(c).slerp(c,.19),le={transform:{position:le.transform.position,orientation:_}})),D(Y,le),Object.assign(Ee,ee(le||Y));let Ve=r.xrAimMove?0:ee(Y).yaw-Ee.yaw,Ye=Math.cos(Ve)*$+Math.sin(Ve)*Dt,Ie=Math.cos(Ve)*Dt-Math.sin(Ve)*$;Ee.forward=Ie>.33,Ee.back=Ie<-.33,Ee.left=Ye<-.33,Ee.right=Ye>.33;for(let Ze of Object.keys(Ee))Ee[Ze]===!0&&!L[Ze]&&(Ee.pressed[Ze]=!0);return L=Ee,Ee.pressedJump=Ee.pressed.jump,Ee}let we=!1;function Oe(){!w||we||(we=!0,w.end().catch(()=>{we=!1}))}function Q(){w=null,we=!1,d.visible=!1,p.visible=!1,f.visible=!1,k=!1,o.enabled=!1,t.rotation.y=0,n.setAnimationLoop(null),z=null,L={},Z=0,H||s()}return{get ducked(){return P},get grip(){return f.visible?f:null},get aim(){return w?R:null},project(te){if(e.worldToLocal(te),te.z>=-.035)return null;let oe=640-y*te.x/te.z,se=480+y*te.y/te.z;return oe<0||se<0||oe>1280||se>960?null:[oe,se]},get active(){return!!w},async start(te,oe,se){if(H){await se.end();return}w=se,o.enabled=!0,o.setReferenceSpaceType("local"),o.setFramebufferScaleFactor(.84);let ge=o.setSession(w);w.addEventListener("end",Q,{once:!0}),await ge,!(w!==se||we||H)&&(B=oe,d.visible=!0,n.setAnimationLoop((Y,le)=>{if(we||!le||Y===Z)return;let Me=Z?Math.min(.05,(Y-Z)/1e3):0;Z=Y;let Te=he(le,Y,Me);Te&&(t.rotation.y=-B,h.needsUpdate=!0,te(Y,Te))}))},end:Oe,close(){H=!0,n.setAnimationLoop(null),Oe()}}}function yh(n){if(!n.options.events||n.map.lab)return;n.field||(n.field={next:120*(36+Math.floor(n.rng()*13)),phase:0,until:0,kind:"",supplies:[]});let e=n.field;if(n.tick>=e.next){let s=n.map.stations[Math.floor(n.rng()*3)];Object.assign(e,{x:s.x,z:s.z,until:n.tick+1200,next:n.tick+120*(42+Math.floor(n.rng()*22))}),n.rng()<.33?(e.kind="power",Vt(n,"POWER DIP / BACKUP ONLINE")):(e.kind="delivery",Vt(n,"SUPPLY TRANSPORT INBOUND"),e.supplies.push({x:s.x,y:0,z:s.z,ready:n.tick+600,expire:n.tick+4800}))}if(n.tick%12)return;let t=n.actors.reduce((s,r)=>s+(r.deployments||0),0),i=n.remaining<=75||Math.max(...n.score)>.81*n.options.limit?3:t?2:n.tick>=4200?1:0;i>e.phase&&(e.phase=i,Vt(n,["","SUPPORT ONLINE","MECHANISED CONTACT","FINAL PUSH"][i]));for(let s=e.supplies.length-1;s>=0;s--){let r=e.supplies[s];if(r.ready>n.tick)continue;let a=n.actors.find(o=>o.hp>0&&o.kind==="operator"&&ut(o,r)<2.8&&o.y<2);if(a){for(let o of a.weapons)o.stock=Math.min(o.reserve,o.stock+o.cap*2);a.grenade=0,a.lineCD=0,a.hp=Math.min(a.max,a.hp+30),yi(n,"hatch",a),a===n.player&&Vt(n,"FIELD SUPPLY RECEIVED")}(a||r.expire<n.tick)&&e.supplies.splice(s,1)}}function vh(n,e,t){let{box:i,tube:s}=n,r=i(0,0,0,3,2.1,8,"tower",e);i(0,.2,0,11,.52,3,"iron",r);for(let o of[-1,1])s(o*3,.1,.3,1.02,4,"stripe","z",r),s(o*3,.1,2.44,.72,.27,"!#ff8836","z",r),i(o*1.2,1,3,.28,2,2,"rust",r);let a=i(0,0,0,1.85,1.5,1.85,"stripe",e);return i(0,0,.94,.21,1,.05,"!#68ffff",a),i(0,0,.94,1,.21,.05,"!#68ffff",a),()=>{let o=t.field;r.visible=o?.kind==="delivery"&&o.until>t.tick,r.visible&&r.position.set(o.x,17,o.z+(o.until-t.tick-600)*.15);let l=o?.supplies?.[0];a.visible=!!l,l&&a.position.set(l.x,.75+Math.max(0,l.ready-t.tick)*.028,l.z)}}function $r(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}var B1={glass:"#74cfe5",panel:"#747785",rust:"#b05b37",tower:"#505965",stripe:"#878984",ramp:"#888a82",ground:"#8b7d6c",cliff:"#bc6645",white:"#dad6c9",iron:"#484652",desert:"#b8885e",blue:"#27569a",amber:"#e4762d"};function k1(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=$r(5168);function r(o,l,c,h,u){i.fillStyle=u,i.fillRect(o,l,c,h)}if(r(0,0,64,64,e||B1[n]||n),n==="cliff")for(let o=0;o<480;o++)r(s()*64|0,s()*64|0,1+(s()*6|0),1+(s()*19|0),s()>.54?"#3e22312c":"#ffd18a27");else if(n!=="desert"){let o=n==="rust"?8:n==="ground"?32:64;for(let l=0;l<64;l+=o)r(l,0,1,64,"#12152295"),r(l+1,1,1,63,"#ffeec24b"),n==="rust"&&r(l+2,0,3,64,"#30121d40");for(let l=0;l<64;l+=n==="ground"?32:64)r(0,l,64,1,"#151324aa"),r(1,l+1,63,1,"#ffffcc66");if(n!=="ground"){for(let l of[4,58])for(let c of[4,58])r(l,c,2,2,"#1f232c"),r(l,c,1,1,"#fffbdd");if(["stripe","tower","panel"].includes(n)){if(r(0,48,64,12,"#23242f"),r(0,60,64,1,"#fffbd966"),n==="stripe")for(let l=0;l<10;l++)for(let c=-16;c<64;c+=16)r(c+10-l,49+l,8,1,"#ffb127");else for(let l=0;l<15;l++)r(3+l*4,50,2,9,"#65646d");r(9,7,20,4,"#393b46"),r(10,8,9,2,"#ffc875")}}}for(let o=0;o<3100;o++)r(s()*64|0,s()*64|0,1+(s()*2|0),1,s()>.5?"#190f211e":"#fff0d81c");let a=new fn(t);return a.magFilter=vt,a.minFilter=Xo,a.wrapS=a.wrapT=xs,a.colorSpace=yt,a}function oc(n){let e=new Set;n.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.material)for(let i of[].concat(t.material))i.map&&e.add(i.map),e.add(i)}),e.forEach(t=>t.dispose())}function cc(n){let e=new Map,t=new Map,i=new Map;function s(c){if(!t.has(c)){let h=c.startsWith("!")?new $t({color:c.slice(1)}):new qi({map:k1(c),flatShading:!0});c==="glass"&&(h.transparent=!0,h.opacity=.31,h.depthWrite=!1),t.set(c,h)}return t.get(c)}function r(c,h,u,d,f,g){if(g){let M=new dt(c,s(h));return M.position.set(u,d,f),g.add(M),M}c.translate(u,d,f),i.has(h)||i.set(h,[]),i.get(h).push(c)}function a(c,h,u,d,f,g,M="panel",m=null,p=0,_=0){let E=m&&["box",d,f,g,p,_].join("/");if(m&&e.has(E))return r(e.get(E),M,c,h,u,m);let b=new hn(d,f,g);m&&e.set(E,b);let{position:U,uv:S}=b.attributes;for(let R=0;R<U.count;R++){let x=R>>3;S.setXY(R,S.getX(R)*Math.max(1,Math.round((x?d:g)/4)),S.getY(R)*Math.max(1,Math.round((x===1?g:f)/4))),_&&U.getZ(R)*_<0&&U.setY(R,-f/2)}return _&&b.computeVertexNormals(),p&&b.rotateZ(p),r(b,M,c,h,u,m)}function o(c,h,u,d,f,g,M="y",m=null,p=d,_=8){let E=m&&["tube",M,p,d,f,_].join("/");if(m&&e.has(E))return r(e.get(E),g,c,h,u,m);let b=new Ki(p,d,f,_);return m&&e.set(E,b),M==="z"&&b.rotateX(Math.PI/2),M==="x"&&b.rotateZ(Math.PI/2),r(b,g,c,h,u,m)}function l(){for(let[c,h]of i)n.add(new dt(hh(h),s(c))),h.forEach(u=>u.dispose());i.clear()}return{box:a,tube:o,add:r,flush:l,material:s}}function bh(n,e,t,i,s){let r=new Xi({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),a=new Gi,o=new St(76,4/3,.035,265),l=new kt;a.add(l),l.add(o);let c=Rh(r,o,l,i,s,t,e);a.background=new ke(7638772),a.fog=new ji(14730688,.009);let h=new ts(16773077,2.1);h.position.set(-35,48,21),a.add(h,new es(16776447,15385793,1.6));let{map:u}=e,d=cc(a),{box:f,tube:g}=d,M=[];f(0,-.25,0,u.size*2,.5,u.size*2,["ground","white","panel","iron"][u.index]||"ground");for(let w of u.solids){let k=f(w.x,w.y+w.h/2,w.z,w.w,w.h,w.d,w.skin,w.door||w.lift||w.fragile?a:null,0,w.slope);k&&M.push([w,k])}if(u.lab){for(let w=-50;w<=50;w+=5)f(w,.008,0,.075,.01,103,"white");for(let w of[-52,52])f(0,1,w,105,2,.5,"stripe");for(let w of[-52,52])f(w,1,0,.5,2,105,"stripe");for(let w of u.gates)for(let k of[-1,1])f(k*2.28,w.y+1.25,w.z,.12,2.5,.18,"!#54ffd4"),f(k*2.05,w.y+2.5,w.z,.58,.12,.18,"!#54ffd4")}fh(a,u,d,$r(91)),d.flush();let m=new Qi(new hn(1,1,1),new $t,128);m.frustumCulled=!1,a.add(m);let p=new Ut,_=new ke;function E(){let w=0;for(let k of e.effects){let L=k.kind==="decal";if(!L&&k.kind!=="slag"&&k.kind!=="dust")continue;let B=k.duration-k.life;for(let Z=0;Z<(L?1:4)&&w<128;Z++)p.position.set(k.x,k.y,k.z),L||(p.position.x+=Math.sin(Z*13)*B*1.2,p.position.z+=Math.cos(Z*6)*B,p.position.y+=B*(Z+1)-10*B*B),p.rotation.set(B*12,Z,B*40),p.scale.setScalar(L?.073:.038),p.updateMatrix(),m.setMatrixAt(w,p.matrix),m.setColorAt(w++,_.set(L?3156788:k.kind==="slag"?16755784:12230538))}m.count=w,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)}let b=vh(d,a,e),U=lh(a,o,d,e),S=g(0,0,0,.35,1.65,"!#6ffff9","y",a);S.material.transparent=!0,S.material.opacity=.48;let R=new V,x=0,v=1.6,y=0;function D(w,k,L){return c.active?c.project(R.set(w,k,L)):(R.set(w,k,L).project(o),R.z>1||R.z<0||Math.abs(R.x)>1.1||Math.abs(R.y)>1.1?null:[(R.x+1)*i.width/2,(1-R.y)*480])}function P(w,k){let L=c.active?1.3333333333333333:mt((i.clientWidth||640)/(i.clientHeight||480),1.3333333333333333,3.5),B=Math.round(L*480)*2,Z=t.resolution*.75,H=Math.round(Z*L);i.width!==B&&(i.width=B),!c.active&&(n.width!==H||n.height!==Z)&&r.setSize(H,Z,!1),c.active||(o.aspect=L);let z=e.player;for(let[Q,te]of M)te.position.y=Q.y+Q.h/2,te.visible=!Q.broken;let ee=e.start&&e.best?.path[Math.floor((e.tick-e.start)/4)];S.visible=!!ee,ee&&S.position.set(ee[0],ee[1]+.83,ee[2]);let he=1-Math.exp(-18*k),we=t.steady?0:Math.sin(e.tick*.14)*.026*mt(_t(z)/8,0,1)*(z.ground?1:0);v+=(z.h*.9-v)*he,y+=((z.wall&&t.roll&&!t.steady?(z.wall.side==="Left"?1:-1)*e.config.roll:0)-y)*he;let Oe=z.boarding>0&&z.owned&&!t.steady?Math.min(1,(.66-z.boarding)*1.8):0;if(e.immersive=c.active,c.active){let Q=!t.xrSeated&&!z.rig&&c.ducked?1.6:v;l.position.set(z.x,z.y+Q,z.z)}else l.position.set(0,0,0),o.position.set(z.px+(z.x-z.px)*w,z.py+(z.y-z.py)*w+v+we-(t.landing&&!t.steady&&z.sinceLand<.18?Math.sin(z.sinceLand*17.45)*.08:0),z.pz+(z.z-z.pz)*w),Oe&&o.position.lerp(R.set(z.owned.x,z.owned.y+4.1,z.owned.z),Oe*Oe),o.rotation.set(z.pitch+z.recoil*t.shake,-z.yaw,y,"YXZ");U(z,t,w,c.grip),E(),b(),h.intensity=e.field?.kind==="power"&&e.field.until>e.tick?.53:2.1,c.active||(x+=((t.speedFov&&!t.steady&&!z.aim?mt((_t(z)-8)*.55,0,6):0)-x)*he*.45,o.fov=x+t.fov*(1-.32*(z.ads||0)),o.updateProjectionMatrix()),r.render(a,o)}return{draw:P,project:D,metrics(){let{render:w,memory:k,programs:L}=r.info;return{draws:w.calls,triangles:w.triangles,geometries:k.geometries,textures:k.textures,programs:L.length}},vr:c,close(){c.close(),a.background?.dispose?.(),m.dispose(),oc(a),r.dispose(),r.forceContextLoss()}}}var Mh=Xt(kn());function lc({index:n,animate:e}){let t=(0,Fr.useRef)();return(0,Fr.useEffect)(()=>{let i=document.createElement("canvas");t.current.replaceChildren(i);let s;try{s=new Xi({canvas:i,antialias:!1})}catch{return}s.setSize(640,480,!1);let r=new Gi,a=new St(42,4/3,.08,60);r.background=new ke("#182230"),r.fog=new ji("#283945",.05);let o=cc(r),{box:l,tube:c}=o,h=$r(864),u=Ft(r),d=rc(o,u,n,0);l(0,-.48,0,40,.52,34,"iron"),l(0,5,7,32,14,1,"tower"),l(-6,5,0,.8,14,22,"panel"),l(0,7.8,0,32,1,22,"iron"),c(0,-.15,0,3.12,.3,"stripe","y",null,3.1,24),c(0,.02,0,2.78,.056,"iron","y",null,2.78,24);for(let U=-4;U<=4;U++)l(2.8*U,4,5.5,.48,10,1,"panel"),l(U*2.8,5,4.98,.15,1.45,.09,"!#f6af3d"),l(2.8*U,7,0,.68,1,16,"iron"),l(2.8*U,6.4,0,.34,.08,3.5,"!#c1f7ff"),c(1,U*.24+3.8,6,.117,16,"iron","x"),l(-5.5,3.9,U*2,.2,9,.72,"iron"),l(-5.32,3.95,U*2,.1,2,.19,"!#ffae33"),l(U*2,1.4,3.9,.08,2,.09,"amber");for(let U of[-1,1]){l(U*2.95,3,1,.49,6.6,.83,"stripe"),c(U*1.08,5.55,.75,.073,3.5,"iron"),l(U*2.1,3.47,.83,2,.29,.41,"amber"),l(U*2,3.1,.86,1.91,.18,.25,"iron");for(let S=0;S<4;S++)l(U*4.5,.53,S*1.59-3,1.42,1.3,1.48,h()>.5?"rust":"tower")}l(0,1,4,16,.31,1.6,"stripe"),l(0,2.25,3.9,16,.09,.07,"amber"),o.flush();let f=new ts(16768421,2.6);f.position.set(4,7,-6);let g=new As(4647679,14,5),M=new As(16750646,105,11);M.position.set(-2,4,3),r.add(f,g,M,new es(10801407,4010048,1.25));let m=new Qi(new hn(.022,.071,.027),new $t({color:16760387}),38);r.add(m);let p=new it,_=0,E=-100;function b(U){if(e&&(_=requestAnimationFrame(b)),U-E<42)return;E=U;let S=U*.001;a.position.set(4.2+Math.sin(.48*S)*.42,1.9+Math.sin(.41*S)*.29,-7.44),a.lookAt(1.7,2.79,.64),d.torso.rotation.y=.15*Math.sin(.6*S)-.23,d.arms[0].rotation.x=-.36+.14*Math.sin(.89*S),d.arms[1].rotation.x=-.58+.18*Math.cos(.88*S),g.position.set(1.56,3.1+.51*Math.sin(S),-1.21),g.intensity=e?8+Math.sin(S*5)*4:9;for(let R=0;R<m.count;R++){let x=(S*1.9+R*.19)%1;m.setMatrixAt(R,p.makeTranslation(1.56+Math.sin(14*R)*x,g.position.y-2.8*x*x,-1.2-x*Math.sin(R)))}m.instanceMatrix.needsUpdate=!0,s.render(r,a)}return b(0),()=>{cancelAnimationFrame(_),m.dispose(),oc(r),s.dispose(),s.forceContextLoss()}},[e,n]),(0,Mh.jsx)("div",{className:"iron-hangar",ref:t,"aria-hidden":"true"})}var Ln=["Scrap War","Grid Control","Operator Arena","Heavy Metal","Core Run","Survival"],_h=["Eliminate infantry, operators and RIGs for 1\u201310 points.","Stand in a station ring to capture it. Hold stations to score.","Operators only. Each elimination scores five.","Start charged. Three lives per operator.","Carry their core back to your base while your core is home. Three returns win.","Survive five waves. Active Helix operators earn a reserve life after each wave."];function xh(n){let e=n.options.mode;if(n.noRigs=e===2,n.goals=[],n.wave=1,n.award=(t,i)=>{(t.owner||t).points+=i,e!==1&&e!==4&&(n.score[t.team]+=i)},e===1&&(n.goals=n.map.stations.map((t,i)=>({...t,name:"ABC"[i],owner:-1,value:0})),n.objective=(t,i,s)=>s&&t.role!==4?i:n.goals[(t.id+t.deaths)%3]),e===3)for(let t of n.actors)t.charge=100;e===4&&(n.options.limit=3,n.goals=n.map.bases.map((t,i)=>({...t,name:"CORE",owner:i,carrier:null})),n.objective=(t,i,s)=>{let r=n.goals[t.team];return t.carry?n.map.bases[t.team]:r.carrier!=null&&Math.floor(t.id/2)%2===0?r:n.goals[1-t.team].carrier!=null&&!s?n.map.bases[t.team]:s&&ut(t,s)<8?i:n.goals[1-t.team]}),n.onDeath=t=>{if(t.carry){let i=n.goals[1-t.team];i.carrier=null,Object.assign(i,n.map.bases[i.owner]),t.carry=!1}(e===3&&t.deaths>=3||e===5&&(t.team||t.deaths>=4+(t.reinforcements||0)))&&(t.out=!0)}}function Ls(n,e){return n.actors.some(t=>t.kind==="operator"&&t.team===e&&!t.out)}function H1(n){for(let e of n.goals){let t=0;for(let s of n.actors)s.hp>0&&ut(s,e)<4.5&&Math.abs(s.y-e.y)<4&&(t+=s.team?-1:1,Kr(s,.46));e.value=Math.max(-25,Math.min(25,e.value+t));let i=e.value===25?0:e.value===-25?1:e.value===0?-1:e.owner;if(e.owner!==i){if(e.owner=i,i>=0)for(let s of n.actors)s.hp>0&&s.kind==="operator"&&s.team===i&&ut(s,e)<4.5&&(s.objective+=2,s.points+=2);Vt(n,"STATION "+e.name+"   /   "+(["HELIX","EMBER"][i]||"NEUTRAL"))}e.owner>=0&&!(n.tick%120)&&(n.score[e.owner]+=2)}}function J1(n){for(let e of n.goals){let t=1-e.owner;if(e.carrier==null){let i=n.actors.find(s=>s.kind==="operator"&&s.team===t&&s.hp>0&&ut(s,e)<3);i&&(i.carry=!0,e.carrier=i.id,Vt(n,i.name+" TOOK CORE"))}else{let i=n.actors.find(s=>s.id===e.carrier);e.x=i.x,e.y=i.y,e.z=i.z,ut(i,n.map.bases[t])<4&&n.goals[t].carrier==null&&(i.carry=!1,e.carrier=null,Object.assign(e,n.map.bases[e.owner]),n.score[t]++,Kr(i,45),i.points+=25,i.objective+=25,Vt(n,i.name+" RETURNED CORE"))}}}function Sh(n){let e=n.options.mode;if(!(n.tick%12)){e===1&&H1(n),e===4&&J1(n);for(let t of n.actors)if(!(t.hp<=0)){for(let i of n.map.hazards)Math.abs(t.x-i.x)<i.w/2&&Math.abs(t.z-i.z)<i.d/2&&t.y<.4&&Cc(n,t,t,i.power,!1,"bolt");e===3&&!t.rig&&!t.dropping&&!t.owned&&(t.charge=100)}}if(e===3&&(!Ls(n,0)||!Ls(n,1)))return n.score[Ls(n,0)?0:1]=n.options.limit,!0;if(e===5){if(!Ls(n,0))return n.score[1]=n.options.limit,!0;if(!Ls(n,1)){if(n.wave>=5)return n.score[0]=n.options.limit,!0;n.wave++;for(let s of n.actors)s.kind==="operator"&&!s.team&&!s.out&&(s.reinforcements=(s.reinforcements||0)+1);n.level=Math.min(4,n.level+1);for(let s of n.actors)s.kind==="operator"&&s.team&&(s.out=!1,Pc(n,s,n.spawnAt(s)));let t=n.actors.length,i=wc(t,"WAVE-"+n.wave,1,Nc(n,1,t),[n.wave,7,10]);Object.assign(i,{bot:!0,route:n.wave%3,role:0,skill:1,protect:2}),n.actors.push(i),Vt(n,"WAVE 0"+n.wave+"   /   INBOUND")}}return!1}var Gn=["Foundry Nine","Relay Station","Breakwater","Blackstart"];function Dh(n=0){let e=Ns(Gn[n],46),t=e.box;e.index=n,e.spawn={x:0,y:0,z:38},e.bases=[e.spawn,{x:0,y:0,z:-38}],e.stations=[{x:-25,y:0,z:0},{x:0,y:0,z:0},{x:25,y:0,z:0}],e.routes=[-25,0,25],e.zones=e.bases.map(i=>({...i,z:i.z*.75}));for(let i of[-1,1]){t(i*46.7,0,0,1.4,5,94,"rust"),t(0,0,i*46.7,94,5,1.4,"panel"),t(i*13,0,0,2,7,17,"panel"),t(i*6.6,0,0,2,7,17,"panel"),t(i*9.8,3.5,0,5.1,3.5,17,"tower"),t(i*9.8,1.13,0,5.3,2.4,4,"stripe"),t(i*9.8,0,-i*15,5,3.4,12,"ramp","slope",{slope:i}),t(i*18,0,i*5,7,3.6,5,"rust"),t(i*17,0,-i*5,5,3.6,5,"blue"),t(i*33,0,-i*9,5,3,13,"rust"),t(i*30,0,i*24,4,6,9,"tower"),t(i*21,0,i*15,4,2.45,4,"stripe"),t(i*25,0,-i*18,5,1.8,4,"rust"),t(i*5,0,-i*22,3,1.55,5,"stripe"),t(i*2,0,i*15,3,1.8,1,"rust","metal",{fragile:!0});for(let s of[-1,1])t(i*14,0,s*27,8,6.8,5,"panel"),t(i*25,0,s*35,6,2.8,4,s===1?"blue":"rust"),t(i*39,0,s*23,5,7,8,"tower"),t(i*35,0,s*27,5,3,4,"stripe"),t(i*10,0,s*42,2,10,5,"panel");t(i*37,6,0,8,1,39,"panel"),t(i*27,6.5,i*2,28,.5,3,"stripe")}if(t(0,6,0,14,1,5,"stripe"),n===1){e.ground="maintenance";for(let i of[-1,1])t(i*31,0,0,6,11,7,"white"),t(i*17,0,-i*18,6,8,6,"tower"),t(i*15,6.3,i*14,3,1,22,"white"),t(i*25,6.3,i*10,17,1,4,"panel"),t(i*2,0,i*30,3,1.5,3,"white"),t(i*28,0,i*11,5,6,7,"ramp","slope",{slope:-i})}else if(n===2){e.ground="metal";for(let i of[-1,1]){for(let s=0;s<4;s++)t(i*(17+s*5),0,-i*11,4,2.5+s%3*2,3,s%2?"rust":"blue");t(i*30,0,i*11,3,14,4,"amber"),t(i*32,0,-i*25,4,14,4,"amber"),t(i*34,5.7,i*10,15,.5,13,"panel"),e.hazards.push({x:i*39,z:i*8,w:9,d:30,power:10})}}else if(n===3){e.ground="industrial";for(let i of[-1,1])t(i*28,10,0,26,1,48,"iron"),t(i*18,0,-i*17,4,10,5,"iron"),t(i*31,0,i*5,6,10,12,"tower"),t(i*16,0,i*11,6,10,4,"iron"),t(0,9,i*5,30,.6,9,"iron"),e.hazards.push({x:i*26,z:i*9,w:5,d:5,power:5})}return $c(e),e}function Uh(){let n=Ns("Training Grounds",52),e=n.box;n.lab=!0,n.spawn={x:0,y:0,z:42};for(let t of[-1,1]){e(t*3,0,19,1,6,28,"panel"),e(t*3,0,2,1,6,4,"stripe");for(let i=0;i<4;i++)e(-20+t*2.3,0,28-15*i-t*3,1,8,10,"rust");e(t*10,0,0,2,18,2,"tower"),e(t*10,18,0,4,1,4,"stripe"),e(t*24,0,-35,5,21,5,"tower")}e(0,1.15,-7,8,2,7,"stripe"),e(0,0,-18,8,4,10,"ramp","slope",{slope:-1}),e(0,0,-26,8,4,6),e(0,0,-37,8,5,7,"rust"),e(0,0,-47,10,5,6);for(let t=0;t<6;t++)e(16+4*(t%2),0,26-10*t,6,1+t*1.4,6,t%2?"rust":"panel"),e(29,0,22-11*t,5,.5,5,"stripe","metal",{base:0,lift:4+t});for(let t of[-44,-34])e(t,0,-23,1,18,16,"tower");e(-39,0,-31,11,18,1),e(-39,0,-23,6,.5,6,"stripe","metal",{base:0,lift:17}),n.gates=[{x:0,y:0,z:28},{x:0,y:0,z:1},{x:0,y:0,z:-12},{x:0,y:4,z:-27},{x:0,y:5,z:-46}],n.markers=[[-39,1,28,"SHAFT"],[-20,1,34,"KICKS"],[0,1,29,"START"],[17,1,31,"ROOFS"],[29,1,31,"LIFTS"],[42,1,29,"100 M"]];for(let t=0;t<3;t++)n.targets.push({x:8+t*3,y:0,z:20-6*t});return n}function Th(n){let{map:e,player:t}=n,i=e.gates[n.gate];i&&(n.gate&&n.tick%4===0&&n.path.push([t.x,t.y,t.z].map(s=>+s.toFixed(2))),!(ut(t,i)>2.45||t.y<i.y-.1)&&(n.gate||(n.start=n.tick,n.path=[]),n.gate++,n.gate===e.gates.length&&(n.finish=(n.tick-n.start)*Rn,(!n.best||n.finish<n.best.time)&&(n.best={time:n.finish,path:n.path},n.saveBest?.(n.best)))))}var Ps=["Helix Industrial Union","Ember Front"];var Nr={map:0,size:6,infantry:6,drones:!0,level:1,mode:0,seconds:600,limit:Ic.limit,events:!0};function uc(n={},e={}){let t={...Nr,...e},i=t.lab?Uh():Dh(t.map),s={...Lc(i,{...n,seed:t.seed}),config:{...Fs},options:t,path:[],gate:0,start:0,finish:0,remaining:t.seconds,over:!1,history:[],graph:[]};return Ys(s),i.lab||(t.mode>=2&&(t.squads=!1),!e.limit&&t.mode!==0&&(t.limit=500),Vc(s,t),xh(s),Vt(s,i.name.toUpperCase()+"   /   "+Ln[t.mode].toUpperCase(),3.5)),s}function $1(n){if(n.over)return;n.over=!0;let e=n.actors.filter(s=>s.kind==="operator").sort((s,r)=>r.points-s.points),t=n.score[0]===n.score[1]?-1:+(n.score[1]>n.score[0]),i=n.player;n.result={winner:t,team:i.team,personal:Uc(i),score:n.score.slice(),map:n.map.name,mode:Ln[n.options.mode],mvp:e[0].name+(e[0].bot?" (AI)":" (LIVE)"),kills:i.kills,deaths:i.deaths,assists:i.assists,points:i.points,rigs:n.stats.rigs,time:Math.round(n.tick*Rn),options:n.options},yi(n,"complete",i)}function Eh(n,e={}){if(!n.over){if(n.map.units=n.actors,n.tick++,Ac(n),n.map.tick(n.tick*Rn),!n.map.lab&&n.tick%240===0&&n.map.revision!==(n.revision||0)){n.revision=n.map.revision;let t=n.map.doors.map(i=>i.y);n.map.doors.forEach(i=>{i.y=3.4,i.top=i.y+i.h}),n.nav=[Wr(n.map,!1),Wr(n.map,!0)],n.map.doors.forEach((i,s)=>{i.y=t[s],i.top=i.y+i.h});for(let i of n.actors)i.brain&&(i.brain.path=null)}Hc(n),yh(n);for(let t of n.actors){if(t.out)continue;let i=n.profile&&!t.remote&&(t!==n.player||n.auto)?performance.now():0,s=t.remote?t.remote():t===n.player&&!n.auto?e:n.map.lab?t.owner?kc(n,t):{}:Oc(n,t);i&&(n.profile.ai+=performance.now()-i),Jc(n,t,t.jammed>n.tick?{...s,fire:!1,attack:!1,equipment:!1,pressed:{}}:s),t.records&&Dc(t),Fc(n,t),t.hp>0&&t.ground&&_t(t)>2&&n.tick%(t.rig?52:34)===0&&yi(n,t.rig?"stomp":t.surface,t),t.wall&&n.tick%26===0&&yi(n,"metal",t)}if(Bc(n),n.telemetry?.record(n.player,n.tick),n.map.lab)Th(n);else{if(n.remaining=Math.max(0,Math.ceil(n.options.seconds-n.tick*Rn)),n.tick%12===0)for(let t of n.actors)t.rig&&t.hp>0&&t.hp<t.max*.35&&n.effects.push({kind:"spark",x:t.x,y:t.y+4,z:t.z,life:.32,duration:.32});n.tick%120===0&&[30,60].includes(n.remaining)&&Vt(n,n.remaining+" SECONDS"),(Sh(n)||n.remaining<=0||n.options.mode!==5&&n.score.some(t=>t>=n.options.limit))&&$1(n)}if(!(n.tick%12))for(let t of n.actors)t.seen=n.scan[n.player.team]>n.tick||us(n.map,n.player,t,!1)}}var F1={A:"1c366363637f636363",B:"7e6363637e6363637e",C:"3e636360606063633e",D:"7c666363636363667c",E:"7f6060607c6060607f",F:"7f6060607e60606060",G:"3e636360676363633e",H:"636363637f63636363",I:"3c181818181818183c",J:"1f060606060666663c",K:"63666c7870786c6663",L:"60606060606060607f",M:"63777f6b6b63636363",N:"6373737b6b6f676763",O:"3e636363636363633e",P:"7e6363637e60606060",Q:"3e63636363636b663d",R:"7e6363637e786c6663",S:"3e6360603e0303633e",T:"7e1818181818181818",U:"63636363636363633e",V:"636363636336361c08",W:"636363636b6b7f7763",X:"6363361c081c366363",Y:"666666663c18181818",Z:"7f03060c183060607f",0:"3e636363636363633e",1:"18387818181818187e",2:"3e6303030e3860607f",3:"7e0303061c0603633e",4:"060e1e3666667f0606",5:"7f6060607e0303633e",6:"3e6360607e6363633e",7:"7f0303060c18183030",8:"3e6363633e6363633e",9:"3e6363633f0303633e",":":"000018180000181800","-":"000000007e00000000",".":"000000000000001818","+":"000018187e18180000","/":"0303060c1830606040","%":"6366060c1830603363","!":"181818181818001818","?":"3e6303060c18001818",">":"6030180c060c183060","<":"060c18306030180c06","*":"00185a3c7e3c5a1800","=":"00007e00007e000000","|":"181818181818181818","[":"3c303030303030303c","]":"3c0c0c0c0c0c0c0c3c","'":"181810000000000000",m:"000000766b6b6b6b6b",s:"0000003e603c06067c"},at=Math.round;function Pn(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d");return i.imageSmoothingEnabled=!1,i}var C={cyan:"#31E8F5",blue:"#159DBB",base:"#070F21",panel:"#101A30",text:"#F4F7FF",pale:"#A5B9CE",friend:"#41DFFF",enemy:"#FF872E",gold:"#FFD039",red:"#FF4141",off:"#536279",black:"#020610"},pi=[C.friend,C.enemy];function Le(n,e,t,i,s,r){n.fillStyle=r,n.fillRect(at(e),at(t),at(i),at(s))}function ze(n,e,t,i,s=2){n.beginPath(),n.moveTo(at(e[0]),at(e[1]));for(let r=2;r<e.length;r+=2)n.lineTo(at(e[r]),at(e[r+1]));t&&(n.closePath(),n.fillStyle=t,n.fill()),i&&(n.lineWidth=s,n.strokeStyle=i,n.stroke())}function gt(n,e,t,i,s,r,a=2){n.beginPath(),n.moveTo(at(e),at(t)),n.lineTo(at(i),at(s)),n.strokeStyle=r,n.lineWidth=a,n.stroke()}function N1(n,e,t,i,s,r,a,o,l=2){ze(n,[e+r,t,e+i-r,t,e+i,t+r,e+i,t+s-r,e+i-r,t+s,e+r,t+s,e,t+s-r,e,t+r],a,o,l)}function Zt(n,e,t,i,s,r=9,a=C.cyan,o="#070F21ed",l=2){N1(n,e,t,i,s,r,o,a,l)}function rs(n,e,t,i=4,s=C.cyan){for(let r=0;r<i;r++,e+=14)ze(n,[e,t,e+8,t-9,e+16,t-9,e+8,t],s)}function on(n,e,t,i,s,r,a,o,l=3,c=0){let h=i/r,u=Math.ceil(r*a-1e-5);for(let d=0;d<r;d++){let f=d<u?o:d<r*c?"#782433":"#253349",g=at(e+d*h),M=at(e+(d+1)*h)-l;Le(n,g,t,M-g,s,f),s>9&&d<u&&(Le(n,g,t,M-g,2,"#ffffff55"),Le(n,g,t+s-2,M-g,2,"#00092256"))}}function Ah(n){let e=new Map,t=(r,a)=>String(r).length*at(a*.74);function i(r){if(e.has(r))return e.get(r);let a=Pn(2304,20);for(let[o,l]of Object.entries(F1))for(let c=0;c<9;c++){let h=parseInt(l.slice(c*2,c*2+2),16);for(let u=0;u<7;u++)h&64>>u&&Le(a,o.charCodeAt(0)*18+u*2,c*2,2,3,r)}return e.set(r,a.canvas),a.canvas}function s(r,a,o,l=18,c=C.text,h="left",u=1/0,d=!1){let f=String(r),g=Math.min(at(l*.76),u/f.length),M=at(a-(h==="center"?.5:h==="right"?1:0)*g*f.length);for(let m=d?1:0;m>=0;m--){let p=i(m?C.black:c);for(let _=0;_<f.length;_++){let E=f.charCodeAt(_);if(E===32)continue;E>=97&&E<=122&&!f.includes("m/s")&&(E-=32);let b=Math.max(2,at(g*.87));n.drawImage(p,E*18,0,14,19,at(M+_*g)+m*2,at(o)+m*2,b,at(l))}}}return{print:s,width:t}}function hc(n,e,t){for(let i=0;i<n.canvas.height;i++){let s=[];for(let r=0,a=e.length-2;r<e.length;a=r,r+=2){let o=e[r+1],l=e[a+1];o>i!=l>i&&s.push(at(e[r]+(e[a]-e[r])*(i-o)/(l-o)))}s.sort((r,a)=>r-a);for(let r=0;r<s.length;r+=2)Le(n,s[r],i,s[r+1]-s[r],1,t)}}function V1(n){let e=(c,...h)=>hc(n,h,c),t=(c,h,u,d,f)=>Le(n,c,h,u,d,f),i="#050812",s="#161c28",r="#393e48",a="#797b79",o="#adaaa1",l="#e6d8bd";e(i,0,46,0,36,9,31,10,24,6,18,7,10,11,5,18,1,28,1,34,4,39,10,40,17,37,25,38,30,33,36,33,39,43,43,44,46),e(r,1,46,1,37,14,30,27,34,42,46),e(s,8,46,12,31,26,29,35,46),e(a,12,26,7,17,8,10,13,4,19,2,28,2,34,5,38,11,39,17,31,15,22,18,17,29),e(o,9,11,12,6,18,3,27,3,34,6,37,11,32,9,27,10,24,14,15,13),e(l,11,8,16,4,22,2,28,3,19,4),e(r,9,11,16,8,23,8,27,14,18,14,17,22,10,22),e(a,15,9,22,9,25,14,19,13),e(r,28,12,31,10,37,11,39,16,27,16),e(i,19,15,39,15,38,22,34,28,28,29,21,23),e("#944016",21,16,38,16,37,22,34,26,28,26,21,22),e("#e8880a",24,17,38,17,36,22,33,25,28,24,25,22),e("#ffc126",28,17,37,17,35,22,32,24,29,23),t(32,17,2,6,"#ffdc5b"),t(33,17,1,4,"#fff5af"),t(23,16,15,1,"#fe9d07"),e(i,13,15,20,14,22,22,33,28,35,34,28,38,16,30,12,25),e(a,16,20,20,20,21,24,32,29,30,32,22,29,15,25),e(o,16,20,20,21,22,25,33,29,27,29,16,24),e(r,15,25,24,30,30,33,26,34,20,31,15,30),e(r,30,29,36,25,38,29,34,35,28,35),t(34,27,3,2,a),t(31,30,6,2,i),t(30,33,4,1,o),t(8,14,6,15,i),t(9,14,5,13,r),t(8,15,1,10,o),t(12,17,4,6,s),t(11,12,5,3,a),t(12,12,3,1,l),t(10,19,2,3,a),t(11,25,4,2,l),t(17,16,2,2,a),t(21,12,2,1,l);for(let c=0;c<5;c++)t(14+c*3,30+c*2,3,3,i),t(14+c*3,30+c*2,2,1,a);for(let c=0;c<3;c++)t(23+c*2,28+c,1,2,i);e(i,0,46,0,35,6,32,15,33,22,39,25,46),e(o,0,45,0,36,6,33,14,34,20,39,22,45),e(r,0,46,0,37,5,35,13,35,19,40,21,46),e(a,0,46,0,38,5,36,11,37,16,42,17,46),e(s,2,46,2,39,9,39,14,46);for(let c=0;c<4;c++)t(24+c*3,39+c,2,6,r),t(24+c*3,39+c,2,1,o);t(2,36,6,1,l),t(14,36,2,1,l),t(7,41,2,2,o),t(36,43,4,2,a)}var O1={rig:["   #####   ","## ##### ##","### ### ###","### ### ###"," # ##### # ","##  ###  ##","## ##### ##","  ##   ##  "," ###   ### "," ##     ## "," ##     ## ","###     ###"],hook:["     ####","    ##  #","   ##   #","  ##  ###"," ##  ##  ","##  ##   "," # ##    "," ###     ","##       "],grenade:["   ####  ","  #####  ","   ### ##","  ##### #"," ####### "," ## # ## "," ####### "," ## # ## "," ####### ","  #####  "],cross:["  ##  ","  ##  ","######","######","  ##  ","  ##  "],ammo:["  #  "," ### "," ### "," ### "," ### "," ### "," ### ","     "," ### "],aim:["  #####  "," ##   ## ","##  #  ##","#   #   #","# ## ## #","#   #   #","##  #  ##"," ##   ## ","  #####  "],skull:[" ###### ","########","########","#  ##  #","#  ##  #","###  ###"," ###### "," # ## # "],blade:["       ##","      ###","     ### ","    ###  ","#  ###   "," ####    ","  ##     "," ## #    ","##   #   "],bolt:["    ###","   ### ","  ###  "," ######","   ### ","  ###  "," ###   ","##     "],shield:["#######","#######","##   ##","##   ##","##   ##"," ## ## ","  ###  ","   #   "],boots:[" ##  ##"," ##  ##"," ##  ##"," ##  ##","###  ##","###  ##","  #   #"],diamond:["   #   ","  ###  "," ## ## ","##   ##"," ## ## ","  ###  ","   #   "],arrow:["    #    ","    #    ","   ###   ","   ###   ","  #####  ","  #####  "," ####### "," ####### ","###   ###"]},Y1=[[12,28,42,2,0],[13,24,34,1,0],[10,30,44,3,0],[14,27,39,4,0],[11,25,46,5,1],[9,31,43,6,0],[18,31,33,7,0],[17,26,38,8,0],[15,29,36,9,0],[10,24,44,10,1],[10,28,39,11,0],[7,32,43,12,1],[8,20,46,13,0],[10,22,42,14,0],[7,29,40,15,0],[8,21,46,16,1],[11,26,38,17,0],[0,0,0,0,0]];function Z1(n,e){let[t,i,s,r,a]=Y1[e],o=C.text,l=C.pale,c=C.off,h=(u,d,f,g,M=o)=>Le(n,u,d,f,g,M);if(r)if((r<7||r>=10)&&(h(2,6,t-1,3,l),h(1,5,2,7),h(3,9,4,2,c)),h(t,4,i-t,6),h(t,9,i-t,1,l),h(i,6,s-i,2,l),h(s-2,5,3,3),hc(n,[t+2,9,t+6,9,t+4,16,t,16],l),a?(h(t+1,2,11,2,l),h(t,1,3,3),h(t+11,1,3,3)):r!==7&&h(t+2,3,6,1),r<=6)h(i-2,3,3,1),h(t+1,6,6,1,l),r===6?(h(20,10,9,6,l),h(23,10,5,5)):r===3?(h(i,8,s-i-3,1),h(24,9,11,2,l)):hc(n,[i-6,9,i-2,9,i,15,i-4,15],o),r===4&&h(6,4,10,6),r===1&&h(17,8,3,6);else if(r<=9)h(14,4,7,4),h(t-1,9,3,5),h(14,14,6,2),r===8&&(h(20,6,8,6,l),h(28,4,10,2)),r===9&&h(25,3,10,9,l);else{if(h(6,8,19,3,l),[10,16].includes(r))for(let u=0;u<5;u++)h(i+u*3,4,2,6);(r===11||r===17)&&h(17,7,10,7),r===12&&(h(4,3,33,2),h(36,2,5,10,l)),r===13&&(h(18,4,26,1),h(18,9,26,2),h(38,3,2,9)),r===14&&h(19,10,24,2),r===15&&(h(10,2,8,12),h(31,3,6,8)),r===16&&h(21,10,24,1)}}function Ih(){let n=Pn(512,640),e=new Map;function t(r,a){let o=e.size,l=o%10*50,c=Math.floor(o/10)*50;n.drawImage(a.canvas,l,c),e.set(r,[l,c,a.canvas.width,a.canvas.height])}let i=Pn(44,46);V1(i),t("helmet",i);for(let r=0;r<17;r++){let a=Pn(48,16);Z1(a,r),t(r,a)}for(let[r,a]of Object.entries(O1))for(let o of[C.gold,C.cyan,C.text,C.enemy,C.red,C.off]){let l=Pn(a[0].length,a.length);a.forEach((c,h)=>[...c].forEach((u,d)=>{u==="#"&&Le(l,d,h,1,1,o)})),t(r+o,l)}function s(r,a,o,l,c,h,u=C.cyan){a===17&&(a="grenade");let d=e.get(a)||e.get(a+u);d&&r.drawImage(n.canvas,...d,at(o),at(l),at(c),at(h))}return s}function Vr(n,e,t,i,s){n.save(),n.translate(t,i),n.scale(s/40,s/40),e?(ze(n,[20,1,37,11,37,30,20,40,3,30,3,11],C.enemy),ze(n,[20,7,31,14,31,26,20,33,9,26,9,14],C.base),ze(n,[20,13,30,19,36,15,36,25,30,23,20,28,12,24,12,17],C.enemy)):(ze(n,[0,3,40,3,30,11,23,11,20,15,17,11,10,11],C.cyan),ze(n,[1,7,15,15,18,19,18,37],C.cyan),ze(n,[39,7,25,15,22,19,22,37],C.cyan),ze(n,[16,16,24,16,20,23],C.friend)),n.restore()}function wh(n,e,t,i,s){let r=[0,0],a=[-60,-60],o=[],l=0,c=!1,h=!1,u="",d=0;function f(_){let E=e.remaining;ze(n,[_-282,12,_+290,12,_+256,61,_-262,61,_-291,29],"#070f21f2",C.cyan,2.5),Vr(n,0,_-259,18,39),Vr(n,1,_+212,17,39),s("HIU",_-207,26,22,C.text),s("EF",_+190,26,22,C.enemy,"right");for(let b of[0,1]){let U=b?_+111:_-110;r[b]!==e.score[b]&&(a[b]=e.tick),r[b]=e.score[b],e.score[b]>e.score[1-b]&&gt(n,U-21,54,U+21,54,pi[b],3);let R=!t.reducedFlash&&e.tick-a[b]<34?C.gold:b?C.enemy:C.text;s(e.score[b],U,26,22,R,"center",64)}for(let b of[-76,58])gt(n,_+b,52,_+b+18,21,C.cyan,2);s(e.overtime?"OT":Math.floor(E/60)+":"+String(E%60).padStart(2,"0"),_,26,22,E<=10?C.red:E<=60?C.gold:C.text,"center",118),e.options.mode===5&&s("WAVE "+e.wave,_,72,16,C.gold,"center",138,!0)}function g(_,E,b){let U=b-e.tick;if(U<=0||!_)return;let S=t.steady?1:mt(e.tick/24,0,1),R=m(110-(1-S)*12),x=_.length>27?18:22,v=Math.min(526,_.length*m(.76*x))/2;n.globalAlpha=S*Math.min(1,U/70),s(_,E,R,x,C.gold,"center",526,!0);for(let y of[-1,1])gt(n,E+y*(v+20),R+11,E+y*(v+100),R+11,C.gold,3);n.globalAlpha=1}function M(_){o.length=0;for(let b of e.feed)e.tick-b.at<595&&o.push(b);let E=b=>b.a===e.player.name||b.b===e.player.name||b.assist?.includes(e.player.id);o.sort((b,U)=>Number(E(U))-Number(E(b))||U.at-b.at);for(let b=0;b<Math.min(5,o.length);b++){let U=o[b],S=_-332,R=24+b*36;n.globalAlpha=mt((595-e.tick+U.at)/135,0,1),ze(n,[S+19,R,S+315,R,S+322,R+7,S+322,R+24,S+314,R+32,S,R+32],C.base+"dc",E(U)?C.gold:C.blue,1.5),s(U.a,S+28,R+8,16,pi[U.team],"left",130);let x=typeof U.weapon=="string"||U.weapon===17;i(n,U.weapon??0,S+(x?173:159),R+7,x?19:49,18,C.text),s(U.head?"!":">",S+219,R+9,14,U.head?C.gold:C.text,"center"),s(U.b,S+311,R+8,16,pi[U.victim??1-U.team],"right",79),U.assist?.includes(e.player.id)&&s("+",S+6,R+6,13,C.gold)}n.globalAlpha=1}let m=Math.round;function p(_){Le(n,0,66,_*2,894,"#070f2166"),Zt(n,_-550,97,1100,763,24,C.cyan,"#060e1efa",3),s(e.map.name+"  /  "+Ln[e.options.mode],_,121,24,C.gold,"center");let E=["OPS","INF","RIG","DTH","AST","OBJ","TOTAL"];for(let b=0;b<2;b++){let U=_-501,S=168+322*b;Vr(n,b,U,S,33),s(Ps[b],U+47,S+5,22,pi[b]),s(e.score[b],_+496,S+4,25,pi[b],"right"),gt(n,U,S+37,_+503,S+37,pi[b]),s("CALLSIGN",U+9,S+49,14,C.pale),E.forEach((R,x)=>s(R,U+343+x*102,S+49,14,C.pale,"center")),e.actors.filter(R=>R.team===b&&R.kind==="operator").sort((R,x)=>x.points-R.points).forEach((R,x)=>{if(x>=9)return;let v=S+72+x*26;R===e.player&&Le(n,U,v-4,1e3,25,"#164558"),s(R.name,U+10,v,17,R===e.player?C.gold:C.text,"left",186),s(R.bot?"AI":R===e.player?"YOU":"LIVE",U+221,v+1,15,R.bot?C.pale:C.friend),[R.operators,R.infantry,R.destroyed,R.deaths,R.assists,R.objective,R.points].forEach((y,D)=>s(y||0,U+343+D*102,v,17,D===6?C.gold:C.text,"center"))})}s((e.room?"ROOM "+e.room:"OFFLINE AI")+"  /  OPS  OPERATORS     INF  INFANTRY     OBJ  OBJECTIVE",_,820,14,C.pale,"center")}return(_,E)=>{if(e.map.lab)return;let b=_/2;if(e.tick<l&&(h=c=!1,d=0),l=e.tick,f(b),M(_),e.tick<600&&(u=e.map.name+"  /  "+Ln[e.options.mode],d=600),!h&&e.remaining<=e.options.seconds/2&&(u="HALF TIME",d=e.tick+275,h=!0),e.until>e.tick&&(e.tick>600||e.message.startsWith("STATION"))&&!e.message.includes("+")&&(u=e.message,d=e.until+45),e.player.charge>=100&&!c&&(u="RIG DEPLOYMENT READY",d=e.tick+260),c=e.player.charge>=100,(e.overtime||e.suddenDeath)&&(u=e.suddenDeath?"SUDDEN DEATH":"OVERTIME",d=e.tick+100),!E&&e.tick<360){let U=e.actors.filter(S=>S.kind==="operator"&&S.team===e.player.team);s(Ps[e.player.team]+"   /   "+U.filter(S=>!S.bot).length+" LIVE   "+U.filter(S=>S.bot).length+" AI   /   "+Math.ceil((360-e.tick)/120),b,151,16,C.cyan,"center",562,!0)}!E&&e.player.jammed>e.tick&&s("INTERFERENCE / WEAPONS OFFLINE",b,322,18,C.red,"center",420,!0),E?p(b):g(u,b,d)}}var Lh={Idle:"IDLE",Walking:"WALK",Sprinting:"SPRINT",Sliding:"SLIDE",Crouching:"CROUCH",GroundJump:"JUMP",Airborne:"AIRBORNE",AirJump:"DOUBLE JUMP",WallRunLeft:"WALL RUN L",WallRunRight:"WALL RUN R",WallKick:"WALL KICK",Grappling:"GRAPPLE",Mantling:"MANTLE",Ejecting:"EJECT",Landing:"LANDING",WalkerBoarding:"BOARDING",WalkerOccupied:"PILOT",Dead:"OFFLINE"},z1=["AUTO","AUTO","BUCK","BURST","SEMI","AUTO","SEMI","SEMI","ARC","COIL","MAG","GUIDED","ROTARY","TWIN","HEAT","CHARGE","SPLASH"],Ph=[C.gold,C.cyan,C.enemy,C.friend];function Ch(n){let e=Pn(356,146);return n&&(e.translate(356,0),e.scale(-1,1)),ze(e,[3,31,28,5,119,5,129,14,319,14,348,43,348,119,329,139,21,139,3,121],"#070f21f5",C.cyan,2),ze(e,[10,43,26,26,316,26,341,51,341,117,327,131,24,131,10,117],"#101a3090",C.cyan,1),ze(e,[5,42,5,32,31,5,94,5],null,C.cyan,3),ze(e,[261,16,316,16,348,47,348,54],null,C.friend,4),gt(e,42,139,240,139,C.blue,3),rs(e,30,21),e.canvas}function X1(n,e,t,i,s){Zt(n,e,t,96,96,14,i,C.panel);for(let a=0;a<6;a++)gt(n,e+4,t+11+14*a,e+92,t+11+14*a,"#142944",1);let r=[6,17,11,14][s];Le(n,e+15,t+20,66,16,i);for(let a of[-1,1]){let o=e+48+a*(40-r);Le(n,o-8,t+15,16,32,C.off),Le(n,o-7,t+12,14,17,i),Le(n,o-6,t+34,12,s===3?40:24,i),ze(n,[e+47,t+44,e+48+a*14,t+43,e+48+a*22,t+78,e+48+a*11,t+78],i),Le(n,e+40+a*20,t+76,18,6,i)}Le(n,e+30,t+16,36,33,i),Le(n,e+36,t+23,24,8,C.black),Le(n,e+41,t+25,14,4,C.text)}function Bh(n,e,t,i,s){let r=Ch(!1),a=Ch(!0),o=R=>gn(t.keys[R]).replace("Left","").replace("Right","").toUpperCase(),l=1,c=-100,h=1,u=0,d=-100,f=0,g=!1,M=-100,m="",p=0,_=!1,E=-100;function b(R,x,v,y,D,P,w,k,L){let B=k?C.cyan:C.off;Zt(n,R,x,v,37,7,B,L&&!t.reducedFlash?"#1c5866":C.base),Zt(n,R,x,44,37,7,B,C.panel,3),s(o(y),R+23,x+9,19,C.text,"center",34),i(n,D,R+53,x+9,18,19,B),s(P,R+v/2+35,x+10,17,k?C.text:C.pale,"center",v-83),w<1&&Le(n,R+49,x+32,(v-56)*w,2,C.cyan)}function U(R,x){let v=R.line,y=ls[R.gear]||e.config.lineDelay,D=gn(t.keys.deploy);if(t.speed){let H=_t(R),z=H>14?C.gold:H>10?C.cyan:H>6?C.friend:C.text;ze(n,[x-167,823,x-138,785,x+138,785,x+167,823],C.base+"ed",C.cyan),rs(n,x-203,823,3),rs(n,x+159,823,3),["AirJump","WallKick","GroundJump","Ejecting"].includes(R.state)&&(m=Lh[R.state],p=e.tick+21);let ee=R.state==="Airborne"&&e.tick<p?m:Lh[R.state]||R.state;s(H.toFixed(1)+" m/s",x-13,795,19,z,"right",130),s(ee,x+12,795,19,z,"left",115),t.momentum&&Le(n,x-132,818,Math.min(264,H*12),3,z)}if(ze(n,[x-219,850,x-201,824,x+201,824,x+219,850,x+202,880,x-202,880],"#0a1224ed",C.blue,1),t.magline||R.gear){let H=v?v.progress<1?"LINKING":v.len>1.25?"REELING":"LINKED":R.lineCD>0?R.lineCD.toFixed(1)+"s":cs[R.gear]||"MAGLINE";b(x-192,834,180,"equipment","hook",H,1-R.lineCD/y,R.lineCD<=0,R.lineCD<=0&&R.lastLine>e.tick-40)}let P=R.grenade>8.55?"THROWN":R.grenade>0?R.grenade.toFixed(1)+"s":["READY","EMP","IMPACT"][R.ordnance||0];if(b(t.magline||R.gear?x+25:x-79,834,158,"grenade","grenade",P,mt(1-R.grenade/[9,12,8][R.ordnance||0],0,1),R.grenade<=0,R.lastGrenade>e.tick-40),e.noRigs)return;let w=R.charge>=100&&!R.owned;w&&(e.tick-E>=8||E>e.tick)&&(_=!!Os(e,R),E=e.tick);let k=w&&!_?C.enemy:C.gold,L=w&&!t.reducedFlash&&Math.sin(e.tick*.048)>.2?"#283142f0":"#070f21f5";ze(n,[x-239,918,x-208,884,x+208,884,x+239,918,x+216,949,x-216,949],L,C.cyan,2),i(n,"rig",x-195,893,44,48,C.gold);let B="RIG  "+Math.floor(R.charge)+"%",Z=R.charge/100;if(R.owned&&!R.dropping){let H=R.owned,z=ut(R,H);B=(z<4.5&&Math.abs(H.y-R.y)<6&&!R.dropping?o("interact")+" BOARD":Math.round(z)+"M")+" / "+H.command+" / "+Math.ceil(H.hp),Z=H.hp/H.max}else if(R.dropping){let H=e.drops.find(z=>z.pilot===R||z.pilotId===R.id);B="INCOMING  "+(H?.life||0).toFixed(1)+"s",Z=1-(H?.life||0)/3.1}else w&&(B=_?"RIG READY  PRESS "+D:"RIG READY / ZONE BLOCKED");s(B,x+28,893,19,k,"center",321),Le(n,x-139,920,338,19,C.pale),Le(n,x-137,922,334,15,C.black),on(n,x-135,924,332,11,20,Math.max(0,Z),k,2)}function S(R,x){let v=R.rig,y=Ph[v.index];Zt(n,x-219,790,438,159,24,y,"#070f21f7",3),rs(n,x-193,806,3,y),rs(n,x+146,806,3,y),s(v.name+"  /  "+_t(R).toFixed(1)+" m/s",x,795,17,y,"center",269);let D=mt(R.heat/100,0,1);s("HEAT",x-190,823,14),on(n,x-136,823,251,14,24,D,D>.8?C.red:C.gold),s(Math.ceil(D*100)+"%",x+186,822,15,C.text,"right"),b(x-199,847,192,"equipment","shield",R.defence>0?R.defence.toFixed(1)+"s":v.defence,1-R.defence/12,R.defence<=0),b(x+7,847,192,"attack","aim",R.attack>0?R.attack.toFixed(1)+"s":v.attack,1-R.attack/7,R.attack<=0),s(o("special")+" "+v.special+" "+Math.floor(R.special)+"%",x-186,893,15,R.special>=100?C.gold:C.text,"left",235),s(o("sprint")+" "+(R.dash>0?R.dash.toFixed(1)+"s":"DASH"),x+186,893,15,R.dash>0?C.off:C.cyan,"right",112),s(o("eject")+" HOLD TO EJECT",x,921,16,R.eject>0?C.red:C.gold,"center",296),R.eject>0&&Le(n,x-140,941,280*R.eject/.68,4,C.red),R.lock>0&&s("HEAT LOCK",x,619,20,C.red,"center",250,!0),R.chargeTime>0&&on(n,x-75,556,150,8,12,R.chargeTime/.48,y)}return R=>{let x=e.player,v=x.weapons[x.slot],y=x.rig,D=R/2,P=R-362,w=mt(x.hp/x.max,0,1);e.tick<f&&(l=w,c=d=M=-100,p=0);let k=Math.max(0,e.tick-f);if(h>w&&(c=e.tick),e.tick-c>36&&(l=Math.max(w,l-k/110)),h<w&&(l=w),h=w,f=e.tick,!!y!==g&&(M=e.tick,g=!!y),!e.immersive&&!t.steady&&e.tick-M<34){let H=250*(1-(e.tick-M)/34);Le(n,0,0,R,H,C.panel),Le(n,0,960,R,-H,C.panel)}if(x.boarding>0&&!e.immersive){let H=Math.min(418,(.66-x.boarding)*708);Le(n,0,0,R,H,C.panel),Le(n,0,960,R,-H,C.panel),s("HATCH / IGNITION",D,460,28,C.gold,"center")}n.drawImage(r,5,809),n.drawImage(a,P,809),x.paint&&Le(n,29,938,74,4,Js[x.paint]),y?X1(n,19,842,Ph[y.index],y.index):i(n,"helmet",19,843,91,95);let L=w<=0?C.off:w<.3?C.red:w<.6?C.gold:C.cyan;s(Math.ceil(x.hp),126,857,45,w<.3?L:C.text),i(n,y?"shield":"cross",235,864,32,32,C.text),x.regen&&!x.rig?s("RECOVERING",174,794,17,C.cyan,"center",250,!0):w<.3&&w>0&&(t.reducedFlash||(n.globalAlpha=.8+.2*Math.sin(e.tick*.07)),s(y?"ARMOUR CRITICAL":"CRITICAL",174,794,19,C.red,"center",260,!0)),on(n,126,907,200,23,10,w,L,4,l),n.globalAlpha=1,s(v.name,P+33,851,21,C.text,"left",191),i(n,v.id,P+228,847,102,34),v.ammo<u&&(d=e.tick),u=v.ammo;let B=v.ammo?v.ammo<v.cap*.25?C.gold:C.text:C.red;s(v.ammo,P+33,882,49,B,"left",97),s("/ "+v.stock,P+(v.ammo>99?143:128),902,26,C.text,"left",115);let Z=Math.ceil(v.ammo/v.cap*3);for(let H=0;H<3;H++){let z=H===Z-1&&!t.steady?Math.max(0,4-(e.tick-d)*.48):0;i(n,"ammo",P+268+17*H,899-z,13,29,H<Z?C.cyan:C.off)}Le(n,P+127,826,106,18,C.base),s(z1[v.id],P+180,829,12,C.pale,"center",93),x.reload>0?(on(n,P+26,804,296,7,24,1-x.reload/(x.reloadTotal||v.reload),C.gold),s(v.ammo?"RELOADING":"EMPTY / RELOAD",P+174,780,17,v.ammo?C.gold:C.red,"center",272,!0)):B!==C.text&&s(v.ammo?"LOW AMMO":v.stock?"RELOAD":"EMPTY",P+174,788,18,B,"center",222,!0),y?S(x,D):U(x,D)}}function kh(n){let t=512/(2*n.size),i=Pn(512,512);Le(i,0,0,512,512,"#0a182de0"),i.strokeStyle="#7fa4c5",i.lineWidth=4,i.strokeRect(2,2,508,508);for(let s of n.solids){if(s.broken||s.w>n.size||s.d>n.size)continue;let r=(s.x0+n.size)*t,a=(s.z0+n.size)*t,o=s.w*t,l=s.d*t;if(s.y>0)i.strokeStyle=s.y<2?"#4ae2eb":"#496077",i.lineWidth=2,i.setLineDash([7,5]),i.strokeRect(r,a,o,l),i.setLineDash([]);else if(Le(i,r,a,o,l,s.h<2.2?"#243a4b":"#162438"),i.strokeStyle=s.slope?"#71b7bb":"#7192aa",i.lineWidth=s.h>4?4:2,i.strokeRect(r,a,o,l),s.slope)for(let c=1;c<5;c++)gt(i,r,a+l*c/5,r+o,a+l*c/5,"#52708f",2)}for(let s of n.hazards)Le(i,(s.x+n.size-s.w/2)*t,(s.z+n.size-s.d/2)*t,s.w*t,s.d*t,"#994939");return i.canvas}function Hh(n,e,t,i){let s=kh(e.map),r=0,a=e.map.solids.filter(l=>l.fragile),o=n.createLinearGradient(0,0,0,-90);return o.addColorStop(0,"#29c6f583"),o.addColorStop(1,"#1663aa05"),()=>{let l=0;for(let b of a)b.broken&&l++;r!==l&&(r=l,s=kh(e.map));let c=e.player,h=t.northUp?0:c.yaw,u=80/t.radarRange,d=Math.cos(h)*u,f=Math.sin(h)*u,g=mt(c.x*d+c.z*f,-60,60),M=mt(c.z*d-c.x*f,-55,55),m=104+g,p=94+M;Zt(n,15,16,178,159,9,C.cyan,"#070f21ee",3),ze(n,[10,38,10,29,29,10,62,10],null,C.cyan,4),ze(n,[62,10,193,10,202,20,193,35],null,C.blue),n.save(),n.beginPath(),n.rect(19,20,170,151),n.clip(),n.translate(m,p),n.rotate(-h);let _=e.map.size*u;n.imageSmoothingEnabled=!0,n.drawImage(s,-_-c.x*u,-_-c.z*u,2*_,2*_),n.imageSmoothingEnabled=!1,n.rotate(c.yaw),ze(n,[0,0,-76,-97,76,-97],o),n.restore();function E(b,U,S){let R=b.x-c.x,x=b.z-c.z,v=R*d+x*f,y=x*d-R*f,D=mt(m+v,24,184),P=mt(p+y,25,166),w=Math.abs(m+v-D)>1||Math.abs(p+y-P)>1;if(n.save(),n.translate(Math.round(D),Math.round(P)),w?(n.rotate(Math.atan2(y,v)),ze(n,[-3,-4,4,0,-3,4],S,C.black,1)):U==="operator"?(n.rotate(b.yaw-h),ze(n,[0,-8,7,7,0,5,-7,7],S,C.black,2)):U==="pulse"?(n.strokeStyle=C.enemy,n.lineWidth=2,n.beginPath(),n.arc(0,0,5+(e.tick-b.tick)/28,0,Math.PI*2),n.stroke()):U==="rig"?i(n,"rig",-8,-8,16,16,S):i(n,"diamond",-7,-7,14,14,S),n.restore(),!w&&Math.abs(b.y-c.y)>2){let k=b.y>c.y?-1:1;ze(n,[D-4,P+k*9,D,P+k*13,D+4,P+k*9],null,S)}}for(let b of e.goals||[])n.globalAlpha=t.reducedFlash?1:.8+.2*Math.sin(e.tick/23),E(b,"objective",C.gold);for(let b of e.noises){let U=e.tick-b.tick;U<150&&b.team!==c.team&&ut(c,b)<40&&(n.globalAlpha=.78*(1-U/150),E(b,"pulse",C.enemy))}n.globalAlpha=1;for(let b of e.actors){if(b===c||b.hp<=0)continue;let U=b.team===c.team;!U&&!(b.marked>e.tick||e.scan[c.team]>e.tick||b.seen&&us(e.map,c,b))||!U&&ut(c,b)>t.radarRange||E(b,b.rig?"rig":"operator",U?C.cyan:C.enemy)}E(c,"operator",C.text)}}var j1=n=>n.replace(/-\d\d$/,"").slice(0,7);function Jh(n,e,t,i,s){let r=[],a=[],o=[];function l(u,d,f,g,M){if(u<8||u+f>M-8||d<82||d<146&&u<M/2+340&&u+f>M/2-340||d+g>780||u<210&&d<190||u>M-340&&d<185||u<M/2+55&&u+f>M/2-55&&d<536&&d+g>424)return!0;for(let m of o)if(u<m.x+m.w+6&&u+f+6>m.x&&d<m.y+m.h+6&&d+g+6>m.y)return!0;return!1}function c(u,d,f,g){let M=o.length,m=r[M]??={};m.x=u,m.y=d,m.w=f,m.h=g,o.push(m)}let h=new Map;return u=>{let d=e.player;a.length=o.length=0;for(let f of e.actors){if(f===d||f.hp<=0||f.out||!f.seen)continue;let g=ut(f,d);if(g>53||!us(e.map,d,f,f.team!==d.team))continue;let M=i(f.x,f.y+f.h+.14,f.z);if(!M)continue;let m=h.get(f.id);m||(m={},h.set(f.id,m));let p=!t.steady&&e.tick>=m.tick&&e.tick-m.tick<9&&Math.abs(m.x-M[0])<48;m.x=p?m.x*.34+M[0]*.66:M[0],m.y=p?m.y*.34+M[1]*.66:M[1],m.d=g,m.tick=e.tick,m.a=f,m.priority=g-(f.carry?16:f.rig?8:0),a.push(m)}a.sort((f,g)=>f.priority-g.priority);for(let f of a){let g=f.a,M=g.team===d.team,m=M?C.cyan:C.enemy,p=(!M&&g.id===d.rival?"RIVAL / ":M&&g.job&&g.reinforced>e.tick-140?"IN / ":"")+j1(g.name),_=Math.max(68,p.length*13+24)+(t.symbols?12:0),E=t.tagHealth&&M,b=mt(Math.round(f.x-_/2),10,u-_-10),U=E?36:27,S=Math.round(f.y-18-U),R=S;if(n.globalAlpha=mt((54-f.d)/19,.16,1),f.d>32||l(b,R,_,U+13,u)){let v=Math.round(f.x),y=S+U;if(!l(v-9,y,18,12,u)){ze(n,[v-8,y,v,y+7,v+8,y],null,m,3),c(v-9,y,18,12);continue}if(f.d>25||(R-=U+19,l(b,R,_,U+13,u)))continue}Zt(n,b,R,_,U,5,m,"#060e21e6",1.6),t.symbols&&Le(n,b+7,R+9,8,8,m),s(p,b+_/2+(t.symbols?6:0),R+6,16,C.text,"center",_-14),E&&on(n,b+8,R+26,_-16,5,6,g.hp/g.max,m);let x=b+_/2;ze(n,[x-10,R+U+3,x+10,R+U+3,x,R+U+14],m,C.black,1),c(b,R,_,U+14)}n.globalAlpha=1}}function $h(n,e,t,i){let s=Ih(),{print:r}=Ah(n),a=Bh(n,e,i,s,r),o=wh(n,e,i,s,r),l=Hh(n,e,i,s),c=Jh(n,e,i,t,r),h=Array.from({length:4},()=>({until:0,value:0,label:"",color:C.text})),u={kills:0,assists:0,points:0,charge:0,tick:0,destroyed:0,infantry:0,rig:!1,ammo:0},d=0,f;function g(U,S,R){let x=h.find(y=>y.label===U&&y.until>e.tick),v=x||h.reduce((y,D)=>D.until<y.until?D:y);v.label=U,v.color=R,v.value=(x?v.value:0)+S,v.until=e.tick+210}function M(U){let S=e.player;if(u.tick>e.tick){for(let y of h)y.until=0;Object.assign(u,{kills:0,assists:0,points:0,charge:0,destroyed:0,infantry:0})}let R=S.points-u.points;if(S.kills>u.kills){g(S.infantry>u.infantry?"INFANTRY DOWN":"OPERATOR DOWN",R,C.text);let y=e.feed.find(D=>D.attacker===S.id&&D.at>u.tick);y?.revenge?g("REVENGE",0,C.gold):y?.streak>1?g(y.streak+"X STREAK",0,C.gold):y?.head&&g("HEADSHOT",0,C.gold)}else S.destroyed>u.destroyed?g("RIG DESTROYED",R,C.gold):R>0&&g("OBJECTIVE",R,C.cyan);S.assists>u.assists&&g("ASSIST",0,C.friend);let x=Math.floor(S.charge-u.charge);if(u.tick&&x>0&&S.charge-u.charge>.5+(e.tick-u.tick)*.11&&g("RIG CHARGE",x,C.gold),e.player.rig&&!u.rig&&g("COCKPIT ONLINE",0,C.friend),!S.rig&&u.rig){for(let y of h)y.label==="COCKPIT ONLINE"&&(y.until=0);g(S.ejectedAt&&e.tick-S.ejectedAt<100?"EMERGENCY EJECT":"ON FOOT",0,C.gold)}S.reinforced&&S.reinforced>u.tick&&g("REDEPLOYED",0,C.friend),S.grenade<=0&&u.grenade>0&&(S.lastGrenade=e.tick),S.lineCD<=0&&u.lineCD>0&&(S.lastLine=e.tick);for(let y of["kills","assists","points","charge","destroyed","infantry","rig","grenade","lineCD"])u[y]=S[y];u.tick=e.tick;let v=0;for(let y of h)y.until>e.tick&&(n.globalAlpha=Math.min(1,(y.until-e.tick)/44),r((y.value?"+"+y.value+(y.label==="RIG CHARGE"?"%  ":"  "):"")+y.label,U,579+v++*24,16,y.color,"center",408,!0));if(n.globalAlpha=1,S.rig&&S.hp<S.max*.74&&r(S.condition+(S.hp<=S.max*.22?" / EJECT":""),U,345,20,S.hp<=S.max*.22?C.red:C.gold,"center",384,!0),S.rig&&S.hurt>0&&r(S.hitSide||"",U,287,16,C.red,"center",120,!0),S.intrusion>e.tick&&S.rig&&r("INTRUDER / "+gn(i.keys.equipment)+" PURGE",U,375,20,C.red,"center",392,!0),S.state==="Riding"&&r("MOUNTED / RELEASE TO DROP",U,695,16,C.cyan,"center",330,!0),S.repairing&&r(S.moduleUntil>e.tick?"MODULE RECHARGING":"REPAIRING ARMOUR",U,692,16,C.cyan,"center",325,!0),S.serviceAt>e.tick-153&&r(S.serviceNote,U,694,16,C.gold,"center",240,!0),S.sabotage&&(r(S.sabotage<.45?"MAGNET LOCK":S.sabotage<1?"OPENING PANEL":"CUTTING RELAY",U,664,16,C.gold,"center"),on(n,U-100,691,200,9,20,S.sabotage/1.55,C.gold)),e.actors.some(y=>y.rig&&y.seen&&y.team!==S.team&&y.hp>0&&ut(S,y)<13)&&r("HOSTILE RIG",U,315,16,C.enemy,"center",250,!0),!e.map.lab&&(!u.squadCheck||e.tick-u.squadCheck>=12||e.tick<u.squadCheck)){u.squadCheck=e.tick;let y=0;for(let D of e.actors)D.team===S.team&&D.job&&D.hp>0&&D.reinforced>e.tick-120&&y++;u.squad=y}u.squad&&!S.rig&&!S.sabotage&&!S.repairing&&S.hp>0&&r("REINFORCEMENTS / "+u.squad,20,203,14,C.friend,"left",201,!0),S.hp<=0&&(Le(n,0,0,U*2,960,"#02061575"),Zt(n,U-207,386,414,74,14,C.red),r(S.out?"OUT OF RESERVES":"RESPAWN  "+Math.ceil(S.respawn),U,409,26,C.text,"center"))}function m(U,S){let R=e.player,x=R.weapons[R.slot],v=Math.max(2,i.thickness),y=i.reticleSize,D=Math.tan(R.aim?x.aimed:x.spread)*480/Math.tan(i.fov*(R.aim?.68:1)*Math.PI/360),P=i.dynamic?mt((R.aim?5:8)+D*.45+Math.max(0,R.recoil)*145,6,45):12;d=d?d+(P-d)*.38:P;let w=Math.round(d),k=i.reticleColor;n.globalAlpha=i.reticleOpacity;for(let L of[-1,1]){for(let B of[2,0]){let Z=B?C.black:k,H=L>0?w:-w-y;Le(n,U+H-B,S-v/2-B,y+B*2,v+B*2,Z),Le(n,U-v/2-B,S+H-B,v+B*2,y+B*2,Z)}if(x.velocity&&!R.rig&&gt(n,U-4,S+w+y+18,U+4,S+w+y+18,k,2),x.pellets>1)for(let B of[-1,1])gt(n,U+L*w,S+B*w,U+L*(w+6),S+B*(w+6),k,3)}if(R.aim&&(x.id===10||x.id===11)){let L=R.guided!=null,B=L?C.gold:C.cyan;for(let Z of[-1,1])for(let H of[-1,1]){let z=U+Z*103,ee=S+H*77;ze(n,[z-Z*32,ee,z,ee,z,ee-H*21],null,B,3)}r(L?"TRACK / "+e.actors[R.guided]?.name:"SEEK",U,S+88,15,B,"center",202,!0)}if(i.centreDot&&(Le(n,U-4,S-4,8,8,C.black),Le(n,U-2,S-2,4,4,k)),n.globalAlpha=1,R.hit>0||R.confirm>e.tick){let L=R.confirm>e.tick,B=L?C.red:R.armourHit?C.gold:C.text;for(let Z of[-1,1])for(let H of[-1,1]){let z=U+Z*7,ee=S+H*7;gt(n,z,ee,z+Z*12,ee+H*12,C.black,6),gt(n,z,ee,z+Z*12,ee+H*12,B,3)}(L||R.armourHit)&&s(n,L?"skull":"shield",U-10,S-54,20,20,B)}}function p(U,S){let R=[C.gold,C.cyan,C.enemy,C.friend][S.rig.index];for(let x of[-1,1]){let v=x<0?0:U,y=[v-x*178,0,v-x*12,210,v-x*23,693,v-x*173,877];for(let[D,P]of[[62,C.black],[50,C.off],[44,C.panel],[28,C.base]])ze(n,y,null,P,D);for(let D=0;D<8;D++)gt(n,v-x*27,278+D*23,v-x*38,278+D*23,R,8);gt(n,v-x*39,551,v-x*43,676,R,3)}for(let x of e.actors)if(x.hp>0&&x.seen&&x.team!==S.team){let v=t(x.x,x.y+x.h*.5,x.z);if(!v||Math.abs(v[0]-U/2)>88||Math.abs(v[1]-480)>80)continue;for(let y of[-1,1]){let D=v[0]+y*54;ze(n,[D-y*9,v[1]-29,D,v[1]-29,D,v[1]+29,D-y*9,v[1]+29],null,C.gold,3)}}}function _(U,S){let R=S/2;if(U.line){let x=t(U.line.x,U.line.y,U.line.z),v=U.line.progress??1,y=R+180+(x?.[0]-R-180)*v,D=956+(x?.[1]-956)*v;x&&(gt(n,R+180,956,y,D,C.black,6),gt(n,R+180,956,y,D,C.cyan,3),s(n,"hook",y-11,D-11,22,22,C.text)),on(n,R-55,555,110,6,12,U.line.tension||0,C.cyan)}for(let x of e.shots){let v=t(x.x,x.y,x.z);v&&(Le(n,v[0]-5,v[1]-5,10,10,C.enemy),Le(n,v[0]-2,v[1]-2,4,4,C.text))}for(let x of e.effects){if(x.kind==="shell"){let y=x.duration-x.life;n.save(),n.translate(R+235+y*920,698-y*890+y*y*2650),n.rotate(y*25),Le(n,-10,-4,20,8,C.black),Le(n,-8,-3,16,6,C.gold),n.restore();continue}if(["decal","dust","slag"].includes(x.kind)||x.kind==="jet"&&!i.thrusters)continue;let v=t(x.x,x.y,x.z);if(x.kind==="smoke"&&v){let y=1-x.life/x.duration;Le(n,v[0]-9+y*15,v[1]-y*74,20+y*16,20+y*16,"#33313b99");continue}if(x.kind==="tracer"){let y=t(x.end.x,x.end.y,x.end.z);y&&v&&gt(n,...v,...y,"#ffcf6acd",2)}else if(v){let y=Math.min(i.reducedFlash?30:142,(x.kind==="boom"?860:x.kind==="jet"?140:57)/Math.max(1,ut(x,U)))*(x.life/x.duration+.14);for(let D=0;D<9;D++){let P=y*(1-D/12);Le(n,v[0]+P*(Math.sin(17*D+e.tick)-.6),v[1]+P*(Math.cos(2*D+e.tick)-.6),P,P,x.kind==="jet"?C.cyan:D<4?"#ff5b0b":D<7?C.enemy:"#fffbd6")}}}if(!i.reducedFlash&&e.tick-U.lastFired<=4&&e.muzzle&&!U.rig){let x=t(e.muzzle.x,e.muzzle.y,e.muzzle.z);if(x)for(let v=0;v<9;v++)Le(n,x[0]-16+24*Math.sin(v*4+e.tick),x[1]-16+20*Math.sin(v*7),32-v*2,34-v*2,v>4?"#ffffce":"#ff8515")}if(U.boost>0&&i.thrusters&&!i.reducedFlash)for(let x=0;x<8;x++)Le(n,90+x*S/8,876,5,-Math.sin(x+e.tick)*43-80,C.cyan);U.hurt>0&&(n.save(),n.translate(R,480),n.rotate(U.from-U.yaw),ze(n,[-50,-136,0,-153,50,-136,0,-142],C.red,C.black,2),n.restore(),i.reducedFlash||(n.strokeStyle="rgba(255,30,0,"+U.hurt+")",n.lineWidth=40,n.strokeRect(0,0,S,960)))}function E(U,S){if(U.charge>=100&&!U.rig&&!U.dropping&&!U.owned&&!e.noRigs){let R=Os(e,U),x=R&&t(R.x,.08,R.z);x&&(n.strokeStyle=C.gold,n.lineWidth=2,n.setLineDash([9,7]),n.beginPath(),n.ellipse(...x,68,12,0,0,Math.PI*2),n.stroke(),n.setLineDash([]))}for(let R of e.drops){let x=t(R.x,.2,R.z);if(x){if(n.strokeStyle=C.gold,n.lineWidth=4,n.beginPath(),n.ellipse(...x,84,22,0,0,7),n.stroke(),!R.landed){let v=t(R.x,R.y+9,R.z);gt(n,x[0],x[1],v?.[0]??x[0],v?.[1]??100,"#ffe69288",4)}r("DROP  "+R.life.toFixed(1),x[0],x[1]-60,18,C.gold,"center",180,!0)}}for(let R of e.field?.supplies||[]){let x=t(R.x,2.45,R.z);x&&r(R.ready>e.tick?"INBOUND":"SUPPLY",...x,15,C.cyan,"center",120,!0)}for(let R of e.goals||[]){let x=t(R.x,R.y+2.4,R.z);if(!x)continue;let v=x[0],y=mt(x[1],168,718);if(Math.abs(v-S)<70&&Math.abs(y-480)<65)continue;let D=R.owner<0?C.gold:R.owner===U.team?C.cyan:C.enemy;s(n,"diamond",v-12,y-12,24,24,D),r(R.name+" "+Math.round(ut(U,R))+"M",v,y-39,17,D,"center",178,!0)}for(let R of e.map.terminals||[])if(ut(U,R)<15){let x=t(R.x,1.92,R.z);x&&r(R.kind+(R.until>e.tick?" "+Math.ceil((R.until-e.tick)/120)+"s":""),...x,14,R.until>e.tick?C.off:C.cyan,"center",143,!0)}for(let R of e.pickups){let x=t(R.x,R.y,R.z);x&&ut(R,U)<12&&(s(n,R.id,x[0]-24,x[1],48,16),ut(R,U)<2&&r(gn(i.keys.interact)+"  SWAP",S,685,20,C.gold,"center",190,!0))}}function b(U,S,R){let x=e.finish||(e.start?(e.tick-e.start)/120:0);Zt(n,U-319,14,638,47,13,C.cyan),r("GATES "+e.gate+"/5   "+x.toFixed(2)+"s   PB "+(e.best?.time.toFixed(2)||"--"),U,28,19,C.gold,"center");let v=y=>gn(i.keys[y]);r(S?"RECORDING / "+v("record")+" STOP":R>=0?"REPLAY":v("debug")+" LAB   "+v("record")+" REC   "+v("replay")+" REPLAY   "+v("restart")+" RESET   ESC TUNE",U,78,15,C.text,"center",680,!0);for(let[y,D,P,w]of e.map.markers){let k=t(y,D+1.6,P);k&&Math.abs(k[1]-480)>34&&r(w,...k,16,C.gold,"center",130,!0)}}return(U,S,R,x,v)=>{let y=n.canvas.width,D=y/2,P=e.player;if(n.imageSmoothingEnabled=!1,n.clearRect(0,0,y,960),_(P,y),v){let w=P.boarding>0||P.ejectedAt&&e.tick-P.ejectedAt<72;(w||i.xrVignette)&&(f||(f=n.createRadialGradient(D,480,215,D,480,565),f.addColorStop(0,"#050d1800"),f.addColorStop(1,"#050d18f8")),n.globalAlpha=w?1:mt((Math.hypot(P.vx,P.vy,P.vz)-4)/9,0,.87),n.fillStyle=f,n.fillRect(0,0,y,960),n.globalAlpha=1,w&&r(P.boarding>0?"IGNITION":"EJECTING",D,370,22,C.gold,"center"))}P.rig&&p(y,P),E(P,D),c(y),v?v.visible&&m(v.x,v.y):m(D,480),e.map.lab?b(D,S,R):l(),x&&r("ROOM "+x.state.code+" / "+x.state.phase,D,74,15,C.text,"center",480,!0),(!U||e.map.lab)&&(M(D),a(y)),o(y,U)}}function Fh(n,e,t,i,s,r,a){let o={...t},l=document.createElement("canvas");n.replaceChildren(l);let c=uc(o,s),{map:h}=c;o.profile===!0&&(c.profile=h.profile={ai:0,physics:0,frames:0}),c.telemetry=Qr(),c.best=Hn("best",null),c.saveBest=Y=>Ri("best",Y);let u=e.getContext("2d");a?.attach(c);let d=0,f=!1,g=a&&!a.state.host,M=bh(l,c,o,e,i),m=$h(u,c,M.project,o),p="",_=null,E=!1,b={},U={},S=0,R=0,x=!1,v=!1,y,D=0,P=0,w=!1,k=[],L=-1;function B(){let Y=uc(o,s);Object.assign(c,Y,{map:h,config:c.config}),Ys(c),c.telemetry=Qr(),S=R=0}function Z(){b={},U={}}function H(Y,le){let Me=Object.keys(o.keys).find(Te=>o.keys[Te]===Y);return Me?(!le&&(o.toggleSprint&&Me==="sprint"||o.toggleCrouch&&Me==="crouch")||(le&&((Me==="debug"||Me==="telemetry")&&(x=!x),h.lab&&Me==="restart"&&(L=-1,w=!1,B()),h.lab&&Me==="record"&&(w=!w,w&&(k=[],L=-1,B())),h.lab&&Me==="replay"&&k.length&&(w=!1,B(),L=0),c.history.unshift(Me),c.history.length=Math.min(c.history.length,8),U[Me]=!0,(o.toggleSprint&&Me==="sprint"||o.toggleCrouch&&Me==="crouch")&&(le=!b[Me])),b[Me]=le),!0):!1}let z=new AbortController;function ee(Y,le,Me){Y.addEventListener(le,Me,{signal:z.signal,capture:!0})}ee(window,"keydown",Y=>{!v||Y.metaKey||Y.altKey||(Y.code==="Escape"?i():Y.repeat||H(Y.code,!0),Y.preventDefault(),Y.stopImmediatePropagation())}),ee(window,"keyup",Y=>{v&&H(Y.code,!1)}),ee(window,"mousemove",Y=>{!v||document.pointerLockElement!==e&&Y.target!==e||(S+=Y.movementX*o.sensitivity*.0023,R=Math.max(-1.52,Math.min(1.52,R-Y.movementY*o.sensitivity*.0023*(o.invert?-1:1))))}),ee(e,"mousedown",Y=>{v&&(document.pointerLockElement||he(),H("Mouse"+Y.button,!0))}),ee(window,"mouseup",Y=>{v&&H("Mouse"+Y.button,!1)}),ee(document,"pointerlockchange",()=>{v&&!E&&!M.vr.active&&!document.pointerLockElement&&i()}),ee(window,"blur",Y=>{Y.target===window&&v&&!M.vr.active&&!E&&i()});function he(){try{e.requestPointerLock?.()?.catch(()=>{})}catch{}}let we=Ec(()=>{let Y={...b,pressedJump:U.jump,pressed:U,yaw:S,pitch:R,sprint:b.sprint||!!(o.autoSprint&&b.forward&&!c.player.rig),autoHop:o.autoHop,equipment:b.equipment&&(o.magline||!!c.player.gear)};if(_&&(Y={...Y,..._,pressed:{...Y.pressed,..._.pressed}},_.pressed={},_.pressedJump=!1),U={},w&&k.length<36e3&&k.push(Y),L>=0&&(Y=k[L++],S=Y.yaw,R=Y.pitch,L===k.length&&(L=-1)),g){if(!a.state.received)return;f||(S=c.player.yaw,R=c.player.pitch,_||(Y.yaw=S,Y.pitch=R),f=!0);let le=performance.now(),Me=le-d>=16||Object.keys(Y.pressed).length>0;a.input(Y,Me),Me&&(d=le),!a.state.viewer&&a.state.received&&(c.player.yaw=Y.yaw,c.player.pitch=Y.pitch);return}Eh(c,Y),o.wind&&c.tick%95===0&&_t(c.player)>12&&c.audio?.("wind"),a?.broadcast(),c.tick%4||(c.graph.push(_t(c.player)),c.graph.length>160&&c.graph.shift())});function Oe(Y,le,Me,Te="#adebff"){u.fillStyle="#000b",u.fillText(Y,le+1,Me+1),u.fillStyle=Te,u.fillText(Y,le,Me)}function Q(){let Y=c.player,le=Y.rig?Y.rig.name+" cockpit":Y.state;p!==le&&(e.setAttribute("aria-label",h.name+" / "+le),p=le),m(b.scores,w,L,a,M.vr.aim),x&&(u.save(),u.scale(2,2),u.font="bold 13px monospace",u.textAlign="left",u.fillStyle="#060b10db",u.fillRect(6,54,247,196),[Math.round(P)+" FPS   120 Hz   "+Y.state,"H "+_t(Y).toFixed(2)+"  V "+Y.vy.toFixed(2)+"  \u03A3 "+Math.hypot(_t(Y),Y.vy).toFixed(2),"Accel "+(Math.hypot(Y.vx-Y.prev[0],Y.vy-Y.prev[1],Y.vz-Y.prev[2])/Rn).toFixed(1)+" m/s\xB2","Floor "+(Y.ground?Y.surface:"\u2014")+"   Wall "+(Y.wall?.side||"\u2014"),"Normal "+(Y.wall?[Y.wall.x,0,Y.wall.z].map(Te=>Te.toFixed(2)).join(" "):"\u2014"),"Jump "+Y.sinceJump.toFixed(2)+"s  Air "+Y.air,"Boost "+Math.max(0,c.config.boostDelay-Y.sinceBoost).toFixed(2)+"  Line "+Y.lineCD.toFixed(1),c.history.join(" ").slice(0,30)].forEach((Te,Ee)=>Oe(Te,13,70+Ee*16)),u.fillStyle="#67ffe5",c.graph.forEach((Te,Ee)=>u.fillRect(14+Ee*1.4,240,2,-Te*1.4)),u.restore())}function te(Y){if(!v)return;let le=D?(Y-D)/1e3:Rn;P+=.075*(1/Math.max(.001,le)-P),D=Y;let Me=we(le);if(M.draw(g?Math.max(0,Math.min(1,(Y-(a.state.received||0))/50)):Me,le),Q(),c.profile&&++c.profile.frames%60===0&&e.dispatchEvent(new CustomEvent("iron-sample",{bubbles:!0,detail:{...M.metrics(),...c.profile,tick:c.tick,rigs:c.actors.filter(Te=>Te.hp>0&&Te.rig).length}})),c.over){oe(),r(c.result);return}M.vr.active||(y=requestAnimationFrame(te))}function oe(){g&&v&&a.input({yaw:c.player.yaw,pitch:c.player.pitch}),_&&(S=c.player.yaw,R=c.player.pitch),v=!1,cancelAnimationFrame(y),Z(),_=null,M.vr.end(),document.pointerLockElement===e&&document.exitPointerLock()}function se(Y){Object.assign(o,Y),a||(c.player.nextKit=Y)}async function ge(Y,le){se(le),E=!0,cancelAnimationFrame(y),v=!0,D=0,document.pointerLockElement===e&&document.exitPointerLock();try{await M.vr.start((Me,Te)=>{_=Te,te(Me)},c.player.yaw,Y)}catch(Me){throw oe(),Me}finally{E=!1}}return{s:c,net:a,immerse:ge,get inVR(){return M.vr.active},run(Y){se(Y),v||(v=!0,e.focus(),D=0,a?.state.viewer||he(),y=requestAnimationFrame(te))},pause:oe,close(Y=!1){oe(),z.abort(),Y||a?.close(),M.close()}}}var Cs=Xt(Hs());var ft=Xt(kn());function Or(){return(0,ft.jsxs)("svg",{className:"iron-headset",viewBox:"0 0 28 18",fill:"currentColor","aria-hidden":"true",children:[(0,ft.jsx)("path",{fillRule:"evenodd",d:"M3 1h22v2h2v12h-2v2h-7v-2h-2v-2h-4v2h-2v2H3v-2H1V3h2zM4 4v10h4v-2h2v-2h8v2h2v2h4V4z"}),(0,ft.jsx)("path",{d:"M6 6h5v2H6zm11 0h5v2h-5z"})]})}function Nh({prefs:n,update:e,immersive:t,error:i,flags:s,multiplayer:r}){let[a,o]=(0,Cs.useState)(null),[l,c]=(0,Cs.useState)(0);return(0,Cs.useEffect)(()=>{let h=0;async function u(){let f=++h;o(null);try{await mh(),h===f&&o("")}catch(g){h===f&&o(Jr(g))}}let d=navigator.xr;return u(),d?.addEventListener?.("devicechange",u),()=>{h++,d?.removeEventListener?.("devicechange",u)}},[l]),(0,ft.jsxs)(ft.Fragment,{children:[(0,ft.jsxs)("div",{className:"iron-xr-status"+(a?" offline":""),role:"status",children:[(0,ft.jsx)(Or,{}),a===null?"Checking WebXR\u2026":a?"WebXR unavailable":"WebXR ready"]}),i&&(0,ft.jsx)("p",{role:"alert",children:i}),a?(0,ft.jsxs)(ft.Fragment,{children:[(0,ft.jsx)("p",{children:a}),(0,ft.jsx)("button",{onClick:()=>c(l+1),children:"Check again"})]}):(0,ft.jsx)("div",{className:"iron-xr-modes",children:["Quick Battle","Training Grounds"].map(h=>(0,ft.jsxs)("button",{disabled:a===null,onClick:()=>t(h),children:[h," in VR"]},h))}),(0,ft.jsx)("button",{onClick:r,children:"Multiplayer"}),(0,ft.jsx)("p",{children:"For multiplayer or custom battles, select Enter VR in the toolbar once the match starts."}),(0,ft.jsx)("div",{className:"iron-fields",children:Object.entries(s).map(([h,u])=>(0,ft.jsxs)("label",{children:[u,(0,ft.jsx)("input",{type:"checkbox",checked:n[h],onChange:()=>e({[h]:!n[h]})})]},h))}),(0,ft.jsxs)("p",{children:["Move with the ",n.xrLeft?"right":"left"," stick. Turn and fire with the"," ",n.xrLeft?"left":"right"," controller. Press both sticks together to pause and leave VR."]})]})}var mi=Xt(Hs());var Re=Xt(kn());function Vh({start:n}){let[e,t]=(0,mi.useState)(Nr),[i]=(0,mi.useState)(()=>Gn.map((r,a)=>({...Nr,map:a,level:Math.floor(Math.random()*5),size:3+Math.floor(Math.random()*6),mode:Math.floor(Math.random()*6)})));return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)("div",{className:"iron-fields",children:[["mode","Mode",Ln],["map","Map",Gn],["level","AI skill",qr],["size","Operators per team",[1,2,3,4,5,6,7,8]],["infantry","Support per team",[0,3,6,9,12]],["limit","Score limit",[25,50,100,250,500,750,1200,1450]],["seconds","Seconds",[30,60,180,300,600,900]]].map(([r,a,o])=>(0,Re.jsxs)("label",{children:[a,(0,Re.jsx)("select",{value:e[r],onChange:l=>t({...e,[r]:+l.target.value}),children:o.map((l,c)=>(0,Re.jsx)("option",{value:typeof l=="number"?l:c,children:l},l))})]},r))}),(0,Re.jsxs)("label",{children:["Security drones",(0,Re.jsx)("input",{type:"checkbox",checked:e.drones,onChange:r=>t({...e,drones:r.target.checked})})]}),(0,Re.jsxs)("label",{children:["Field events",(0,Re.jsx)("input",{type:"checkbox",checked:e.events,onChange:r=>t({...e,events:r.target.checked})})]}),(0,Re.jsx)("p",{children:_h[e.mode]}),(0,Re.jsx)("button",{onClick:()=>n(e),children:"Start offline match"}),(0,Re.jsx)("p",{children:"LAN browser \xB7 Simulated rooms \xB7 Offline AI"}),i.map(r=>(0,Re.jsxs)("button",{onClick:()=>n(r),children:[Gn[r.map]," \xB7 ",Ln[r.mode]," \xB7 ",qr[r.level]," \xB7 ",r.size*2-1," AI"]},r.map))]})}function Oh({prefs:n,update:e}){let t=jr(Hn("career",{})),i=r=>e($s(n,n.slot,r)),s=Sc(n);return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)("div",{className:"iron-slots",children:[0,1,2,3,4].map(r=>(0,Re.jsxs)("button",{"aria-pressed":n.slot===r,onClick:()=>e($s(n,r)),children:["Kit ",r+1]},r))}),(0,Re.jsxs)("label",{children:["Callsign",(0,Re.jsx)("input",{value:n.callsign,maxLength:12,onChange:r=>e({callsign:r.target.value.replace(/[^a-z0-9 _-]/gi,"")})})]}),(0,Re.jsxs)("div",{className:"iron-fields iron-gear",children:[["Primary","Sidearm","Anti-RIG"].map((r,a)=>(0,Re.jsxs)("label",{children:[r,(0,Re.jsx)("select",{value:s.loadout[a],onChange:o=>{let l=[...s.loadout];l[a]=+o.target.value,i({loadout:l})},children:Vs.filter(o=>o.id<12&&(o.id<6?0:o.id<9?1:2)===a).map(o=>(0,Re.jsxs)("option",{value:o.id,children:[o.name," \xB7 ",o.cap," rounds \xB7 ",o.damage," \xD7 ",o.pellets]},o.id))})]},r)),[["gear","Equipment",cs],["ordnance","Grenade",["Frag","EMP","Impact"]],["passive","Passive",["Standard","Reserve packs","Fast reload"]],["rig","Preferred RIG",vi.map(r=>r.name)],["paint","Helmet",zr]].map(([r,a,o])=>(0,Re.jsxs)("label",{children:[a,(0,Re.jsx)("select",{"aria-label":a,value:s[r],onChange:l=>i({[r]:+l.target.value}),children:o.map((l,c)=>{let h=r==="paint"&&c>0&&!Xr[c-1][2](t);return(0,Re.jsxs)("option",{value:c,disabled:h,children:[l,h?" \xB7 locked":""]},c)})})]},r))]}),(0,Re.jsxs)("p",{className:"iron-spec",children:[cs[s.gear]," ",ls[s.gear]?"/ "+ls[s.gear]+" s":""," \xB7"," ",xc[s.gear]]}),(0,Re.jsx)("p",{children:["Standard magazines and weapon handling.","Two extra magazines per weapon. Slower switching.","Reload 20% faster. Carry two fewer magazines."][s.passive]})]})}function Yh({prefs:n,update:e}){return vi.map(t=>(0,Re.jsxs)("div",{children:[(0,Re.jsxs)("button",{"aria-pressed":n.rig===t.index,onClick:()=>e($s(n,n.slot,{rig:t.index})),children:[t.name," \xB7 ",t.max," armour \xB7 ",Vs[t.index+12].name]}),(0,Re.jsxs)("p",{children:["Q ",t.defence," \xB7 E ",t.attack," \xB7 C ",t.special]})]},t.name))}function Zh(n){let e=Tc(Hn("career",{}),n);return Ri("career",e),e.history[0]}function zh({net:n}){let[e,t]=(0,mi.useState)([]),[i,s]=(0,mi.useState)(n.state.map);return(0,mi.useEffect)(()=>{let r=setInterval(()=>t(n.state.votes),300);return()=>clearInterval(r)},[n]),n.state.viewer?(0,Re.jsx)("p",{children:"Waiting for player votes"}):(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("label",{children:["Next map",(0,Re.jsx)("select",{value:i,onChange:r=>s(+r.target.value),children:Gn.map((r,a)=>(0,Re.jsxs)("option",{value:a,children:[r," \xB7 ",e.filter(o=>o===a).length]},a))})]}),(0,Re.jsx)("button",{onClick:()=>n.vote(i),children:"Vote rematch"}),(0,Re.jsxs)("small",{children:[e.filter(r=>r!==null).length," voted \xB7 All players must be ready. The most popular map wins."]})]})}function Xh(){let n=jr(Hn("career",{}));return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsxs)("p",{children:["Operator level ",1+Math.floor(n.xp/125)," \xB7 ",n.xp," XP \xB7 ",n.kills," kills"]}),(0,Re.jsxs)("p",{children:[n.wins," wins in ",n.matches," matches \xB7 Best score ",n.bestScore," \xB7 Best chain ",n.bestChain]}),(0,Re.jsxs)("p",{children:[Math.round(n.metres)," m on foot \xB7 ",n.maxSpeed.toFixed(1)," m/s peak \xB7 ",n.walls," wall runs \xB7"," ",n.releases," grapple releases"]}),(0,Re.jsx)("h3",{children:"Helmet challenges"}),Xr.map(([e,t,i],s)=>(0,Re.jsxs)("p",{children:[i(n)?"\u2713":"\u25A1"," ",e," / ",t," \xB7 ",zr[s+1]]},e)),(0,Re.jsx)("h3",{children:"Familiarity"}),(0,Re.jsxs)("div",{className:"iron-fields",children:[vi.map((e,t)=>(0,Re.jsxs)("div",{children:[e.name," \xB7 ",Math.round(n.rigTicks[t]/120)," s piloted"]},e.name)),Object.entries(n.shots).map(([e,t])=>(0,Re.jsxs)("div",{children:[Vs[e]?.name," \xB7 ",t," shots"]},e))]}),(0,Re.jsx)("h3",{children:"Last 15 battles"}),n.history.map((e,t)=>(0,Re.jsxs)("p",{children:[e.map," / ",e.mode," \xB7 ",e.score.join(" \u2013 ")," \xB7 ",e.kills," kills"]},t))]})}function jh({prefs:n,update:e}){return(0,Re.jsxs)(Re.Fragment,{children:[(0,Re.jsx)("div",{className:"iron-fields",children:Object.entries({speed:"Speedometer",momentum:"Momentum bar",northUp:"North-up radar",tagHealth:"Ally health",dynamic:"Dynamic reticle",centreDot:"Centre dot",symbols:"Team symbols",steady:"Reduce motion",reducedFlash:"Reduce flashes"}).map(([i,s])=>(0,Re.jsxs)("label",{children:[s,(0,Re.jsx)("input",{type:"checkbox",checked:n[i],onChange:()=>e({[i]:!n[i]})})]},i))}),(0,Re.jsxs)("label",{children:["Reticle colour",(0,Re.jsx)("input",{type:"color",value:n.reticleColor,onChange:i=>e({reticleColor:i.target.value})})]}),[["radarRange","Radar range (m)",20,90,1],["reticleSize","Reticle length",8,38,1],["thickness","Thickness",2,9,1],["reticleOpacity","Opacity",.2,1,.05]].map(([i,s,r,a,o])=>(0,Re.jsxs)("label",{children:[s," ",n[i],(0,Re.jsx)("input",{type:"range",value:n[i],min:r,max:a,step:o,onChange:l=>e({[i]:+l.target.value})})]},i))]})}var K=Xt(kn()),G1=(0,ot.lazy)(()=>import("./Rooms-2X7GHZS6.js")),Q1="IRONSTRIDE '95",K1=["Quick Battle","Play in VR","Custom Battle","Multiplayer","Training Grounds","Armoury","Walker Hangar","Statistics","Options","Credits","Exit to Windows"],Gh={xrLeft:"Left-handed",xrSmooth:"Smooth turn",xrSeated:"Seated",xrAimMove:"Aim-relative walk",xrVignette:"Comfort vignette",xrTwoHand:"Two-hand aiming"},q1={music:"Music",autoHop:"Auto-hop",invert:"Invert mouse",autoSprint:"Automatic sprint",roll:"Wall camera roll",inertia:"Weapon inertia",speedFov:"Speed FOV",landing:"Landing compression",thrusters:"Thruster particles",wind:"Wind at speed",toggleSprint:"Toggle sprint",toggleCrouch:"Toggle crouch",steady:"Reduced camera movement",reducedFlash:"Reduced flashes",symbols:"Team symbols",speed:"Speedometer",magline:"MAGLINE",scanlines:"Scanlines",crt:"CRT",quantise:"Reduced colours",...Object.fromEntries(Object.entries(Gh).map(([n,e])=>[n,"XR "+e.toLowerCase()]))};function W1({prefs:n,update:e,go:t}){return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("label",{children:["Internal resolution",(0,K.jsx)("select",{value:n.resolution,onChange:i=>e({resolution:+i.target.value}),children:[320,640,800].map(i=>(0,K.jsxs)("option",{value:i,children:[i," \xD7 ",i*.75]},i))})]}),[["sensitivity","Mouse sensitivity",.1,4,.1],["fov","Field of view",55,105,1],["shake","Screen shake",0,1,.1]].map(([i,s,r,a,o])=>(0,K.jsxs)("label",{children:[s," ",n[i],(0,K.jsx)("input",{type:"range",min:r,max:a,step:o,value:n[i],onChange:l=>e({[i]:+l.target.value})})]},i)),(0,K.jsx)("div",{className:"iron-fields",children:Object.entries(q1).map(([i,s])=>(0,K.jsxs)("label",{children:[s,(0,K.jsx)("input",{type:"checkbox",checked:n[i],onChange:()=>e({[i]:!n[i]})})]},i))}),(0,K.jsx)("button",{onClick:()=>t("Controls"),children:"Controls"}),(0,K.jsx)("button",{onClick:()=>e(Zr),children:"Restore defaults"})]})}function eR({prefs:n,update:e}){let[t,i]=(0,ot.useState)("");return(0,ot.useEffect)(()=>{if(!t)return;function s(r){r.preventDefault(),r.stopImmediatePropagation();let a=r.code||"Mouse"+r.button;if(a!=="Escape"){let o={...n.keys},l=Object.keys(o).find(c=>o[c]===a);l&&(o[l]=o[t]),o[t]=a,e({keys:o})}i("")}return window.addEventListener("keydown",s,!0),window.addEventListener("mousedown",s,!0),()=>{window.removeEventListener("keydown",s,!0),window.removeEventListener("mousedown",s,!0)}},[t,n,e]),(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{children:"Select an action, then press a key or mouse button. Esc cancels."}),(0,K.jsx)("div",{className:"iron-fields",children:Object.keys(bc).map(s=>(0,K.jsxs)("button",{onClick:()=>i(s),children:[s," ",(0,K.jsx)("b",{children:t===s?"\u2026":gn(n.keys[s])})]},s))})]})}function tR({active:n,hidden:e,close:t,sound:i,toggleSound:s,roomPath:r}){let a=(0,ot.useRef)(null),o=(0,ot.useRef)(null),l=(0,ot.useRef)(null),c=(0,ot.useRef)(null),h=(0,ot.useRef)(null);(0,ot.useEffect)(()=>{let L=Cl();return h.current=L,()=>L.close()},[]);let[u,d]=(0,ot.useState)(null),[f,g]=(0,ot.useState)(""),M=(0,ot.useRef)(null);function m(){M.current&&!c.current&&E("Play in VR"),M.current=null,c.current&&!c.current.s.over&&(c.current.pause(),E("Paused"))}function p(L=!1){M.current=null,c.current?.close(L),c.current=null}(0,ot.useEffect)(()=>p,[]),(0,ot.useEffect)(()=>{(e||!n)&&m()},[e,n]);let[_,E]=(0,ot.useState)(()=>{let L=new URLSearchParams(window.location.search);return L.has("iron")||Mc("iron")?"Multiplayer":L.get("vr")==="1"?"Play in VR":"boot"}),[b,U]=(0,ot.useState)(""),[S,R]=(0,ot.useState)(()=>({...Zr,...Hn("settings",{})}));(0,ot.useEffect)(()=>{h.current.set(i&&n&&!e&&_!=="Paused",S.music)},[i,n,e,_,S.music]);function x(L){let B={...S,...L};R(B),Ri("settings",B)}(0,ot.useEffect)(()=>{if(_!=="boot"&&_!=="splash")return;let L=setTimeout(()=>E(_==="boot"?"splash":"main"),_==="boot"?900:1050);return()=>clearTimeout(L)},[_]),(0,ot.useEffect)(()=>{n&&!e&&a.current.querySelector(".iron-screen button")?.focus({preventScroll:!0})},[n,e,_]);async function v(L){if(M.current||c.current?.inVR)return;U(""),g(""),c.current?.pause();let B={};M.current=B,E("Starting VR");try{let Z=await gh();if(M.current!==B||L&&!D(L)){await Z.end().catch(()=>{});return}await c.current.immerse(Z,S),M.current===B&&E("play")}catch(Z){M.current===B&&(g(Jr(Z)),E(c.current?"Paused":"Play in VR"))}finally{M.current===B&&(M.current=null)}}function y(){document.fullscreenElement?document.exitFullscreen():a.current.requestFullscreen?.().catch(()=>{})}function D(L,B={},Z=null){h.current.set(i,S.music);try{return c.current=Fh(o.current,l.current,S,m,{seed:Math.floor(Math.random()*1e9),...B,lab:L==="Training Grounds"},H=>{d(Z?.state.viewer?H:Zh(H)),E("Results")},Z),c.current.s.audio=h.current.play,h.current.play("announcement"),!0}catch(H){return Z?.close(),g(H.message),E("Graphics error"),!1}}function P(L,B={},Z=null){if(U(""),g(""),L==="Training Grounds"||L==="Quick Battle"){p(!!Z&&c.current?.net===Z),D(L,B,Z)&&(c.current.run(S),E("play"));return}L==="main"&&p(),L==="Exit to Windows"?t():L==="Fullscreen"?y():E(L)}function w(L){if(n&&(L.stopPropagation(),L.key==="Escape"&&(b?U(""):_==="play"||_==="Starting VR"?m():c.current?.s.over?P("main"):c.current?E("Paused"):E("main")),!L.target.matches("select,input")&&(L.key==="ArrowUp"||L.key==="ArrowDown"))){let B=[...a.current.querySelectorAll((b?".iron-dropdown":".iron-screen")+" button:enabled")];L.preventDefault(),B[(B.indexOf(L.target)+(L.key==="ArrowDown"?1:-1)+B.length)%B.length]?.focus()}}return(0,K.jsxs)("div",{className:"iron",ref:a,onKeyDown:w,onContextMenu:L=>L.preventDefault(),children:[(0,K.jsxs)("div",{className:"iron-bar",inert:_==="Starting VR"?"":void 0,children:[Object.entries({Game:["main","Quick Battle","Training Grounds","Exit to Windows"],Options:["Options","HUD Settings","Controls","Fullscreen"],Help:["Field manual","Credits"]}).map(([L,B])=>(0,K.jsxs)("div",{children:[(0,K.jsxs)("button",{onClick:()=>{_==="play"&&m(),U(b===L?"":L)},"aria-expanded":b===L,children:[(0,K.jsx)("u",{children:L[0]}),L.slice(1)]}),b===L&&(0,K.jsx)("div",{className:"iron-dropdown window",children:B.map(Z=>(0,K.jsx)("button",{onClick:()=>P(Z),children:Z==="main"?"Main menu":Z},Z))})]},L)),_==="play"&&(0,K.jsxs)("button",{className:"iron-enter-vr",onClick:()=>c.current.inVR?m():v(),children:[(0,K.jsx)(Or,{})," ",c.current?.inVR?"Exit VR":"Enter VR"]}),(0,K.jsx)("button",{className:"iron-full",onClick:y,children:"Fullscreen"})]}),(0,K.jsxs)("div",{className:"iron-screen"+(S.crt?" crt":"")+(S.scanlines?" scan":"")+(S.quantise?" quantise":""),onPointerDown:()=>U(""),children:[(0,K.jsx)("svg",{className:"iron-filter",width:"0",height:"0","aria-hidden":"true",children:(0,K.jsx)("filter",{id:"iron-palette",colorInterpolationFilters:"sRGB",children:(0,K.jsx)("feComponentTransfer",{children:["R","G","B"].map(L=>{let B="feFunc"+L;return(0,K.jsx)(B,{type:"discrete",tableValues:"0 .067 .133 .2 .267 .333 .4 .467 .533 .6 .667 .733 .8 .867 .933 1"},L)})})})}),_==="main"&&!e&&(0,K.jsx)(lc,{index:S.rig,animate:n&&!S.steady&&!S.reducedFlash}),(0,K.jsxs)("div",{className:"iron-video",style:{opacity:c.current?1:0},children:[(0,K.jsx)("div",{ref:o}),(0,K.jsx)("canvas",{ref:l,width:"1280",height:"960",tabIndex:-1})]}),c.current?.net&&(0,K.jsx)(_c,{leave:()=>P("main")}),_==="play"?null:["boot","splash"].includes(_)?(0,K.jsxs)("div",{className:"iron-boot",children:[_==="boot"?(0,K.jsx)("pre",{children:`IRONSTRIDE.EXE    v1.0   (C) 1996

Protected mode .......... OK
VESA frame buffer ....... OK
Neural opponents ........ LOCAL`}):(0,K.jsx)("strong",{children:"TheRealBen"}),(0,K.jsx)("button",{onClick:()=>E("main"),children:"Skip"})]}):_==="main"?(0,K.jsxs)("div",{className:"iron-main",children:[(0,K.jsxs)("h1",{children:["IRONSTRIDE",(0,K.jsx)("em",{children:" '95"})]}),(0,K.jsxs)("div",{className:"iron-bay",children:["BAY 0",S.rig+1," \xA0 / \xA0 ",vi[S.rig].name]}),(0,K.jsx)("p",{children:"INDUSTRIAL COMBAT SIMULATOR"}),K1.map(L=>(0,K.jsxs)("button",{className:L==="Play in VR"?"iron-play-vr":void 0,onClick:()=>P(L),children:[L,L==="Play in VR"&&(0,K.jsx)(Or,{})]},L)),(0,K.jsx)("small",{children:"\xA9 1996 TheRealBen \xA0 / \xA0 V 1.0"})]}):(0,K.jsxs)("section",{className:"iron-panel"+(c.current||_==="Play in VR"||_==="Starting VR"?" tactical":"")+(_==="Play in VR"||_==="Starting VR"?" vr-menu":"")+(_==="Paused"?" paused":"")+(_==="Results"?" results":""),children:[(0,K.jsx)("h2",{children:_==="Results"?u.winner<0?"Draw":u.winner===(u.team||0)?"Victory":"Defeat":_}),_==="Play in VR"&&(0,K.jsx)(Nh,{prefs:S,update:x,immersive:v,error:f,flags:Gh,multiplayer:()=>P("Multiplayer")}),_==="Starting VR"&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{role:"status",children:"Confirm the VR request in your headset."}),(0,K.jsx)("button",{onClick:m,children:"Cancel"})]}),_==="Multiplayer"&&(0,K.jsx)(ot.Suspense,{fallback:(0,K.jsx)("p",{children:"Opening network driver\u2026"}),children:(0,K.jsx)(G1,{roomPath:r,prefs:S,launch:L=>P("Quick Battle",{map:L.state.map,seconds:L.state.seconds},L)})}),_==="Custom Battle"&&(0,K.jsx)(Vh,{start:L=>P("Quick Battle",L)}),(_==="Armoury"||_==="Loadout")&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Oh,{prefs:S,update:x}),_==="Loadout"&&(0,K.jsx)("p",{children:"Changes apply on your next respawn."})]}),_==="HUD Settings"&&(0,K.jsx)(jh,{prefs:S,update:x}),_==="Walker Hangar"&&(0,K.jsx)(Yh,{prefs:S,update:x}),_==="Statistics"&&(0,K.jsx)(Xh,{}),(_==="Options"||_==="Graphics")&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("button",{onClick:()=>E("HUD Settings"),children:"HUD Settings"}),s?(0,K.jsxs)("button",{onClick:s,"aria-pressed":i,children:["Sound ",i?"on":"off"]}):(0,K.jsxs)("p",{children:["Website sound is ",i?"on":"off",". Use Sound on the taskbar to change it."]}),(0,K.jsx)(W1,{prefs:S,update:x,go:E})]}),_==="Controls"&&(0,K.jsx)(eR,{prefs:S,update:x}),_==="Credits"&&(0,K.jsxs)("p",{children:[Q1," \xB7 TheRealBen \xB7 1996",(0,K.jsx)("br",{}),"Original models and environments. Rendered with Three.js. Room design inspired by Neil Haddley\u2019s Game Night. Networking by PeerJS. Music created with Sound. Effects by Kenney (CC0)."]}),_==="Field manual"&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("p",{children:"Sprint, crouch to slide, then jump. Strafe in the air. Jump again to fire your thrusters. Run parallel to a wall in midair and jump off it."}),(0,K.jsx)("p",{children:"Hold equipment to reel in the MAGLINE. Release to swing free. Earn charge, deploy outdoors and interact near your RIG. Choose Play in VR from the main menu or Enter VR during a match. Press both sticks together to pause and leave VR. The dominant hand aims, fires, turns and uses grip to crouch. Its buttons jump and reload, and pressing its stick ejects. The support hand moves, grips to use equipment and holds trigger for two-hand aim. Its buttons interact and deploy. Options can swap hands."}),(0,K.jsx)("button",{onClick:()=>E("Controls"),children:"Controls"})]}),_==="Results"&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)("p",{children:[u.winner<0?"Draw":Ps[u.winner]+" wins"," / ",u.score.join(" \u2013 ")]}),(0,K.jsxs)("p",{children:[u.map," \xB7 ",u.mode," \xB7 MVP ",u.mvp]}),(0,K.jsxs)("p",{children:[u.kills," kills \xB7 ",u.assists," assists \xB7 ",u.deaths," deaths \xB7 ",u.points," points"]}),u.personal&&!c.current?.net?.state.viewer&&(0,K.jsxs)("div",{className:"iron-debrief",children:[(0,K.jsxs)("strong",{children:["LEVEL ",u.rank," / +",u.gain," XP ",u.unlocked?.map(L=>" \xB7 "+L)]}),(0,K.jsxs)("p",{children:[Math.round(u.personal.metres)," m \xB7 ",u.personal.maxSpeed.toFixed(1)," m/s peak \xB7"," ",u.personal.wallRuns," wall runs \xB7 ",u.personal.releases," releases"]}),(0,K.jsxs)("p",{children:[u.personal.deployments," RIG drops \xB7"," ",Math.round(u.personal.rigTicks.reduce((L,B)=>L+B,0)/120)," s piloted \xB7"," ",u.personal.destroyed," destroyed \xB7 ",u.personal.ejections," ejects"]})]}),c.current?.net?(0,K.jsx)(zh,{net:c.current.net}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("button",{onClick:()=>P("Quick Battle",u.options),children:"Rematch"}),(0,K.jsx)("button",{onClick:()=>P("Quick Battle",{...u.options,map:(u.options.map+1)%Gn.length}),children:"Next map"})]}),(0,K.jsx)("button",{onClick:()=>P("main"),children:"Main menu"})]}),_==="Graphics error"&&(0,K.jsxs)("p",{children:["WebGL2 could not start. ",f]}),_==="Paused"?(0,K.jsxs)("div",{className:"pause-controls",children:[(0,K.jsx)("button",{onClick:()=>{c.current.run(S),E("play")},children:"Resume"}),!c.current?.net&&(0,K.jsx)("button",{onClick:()=>E("Loadout"),children:"Loadout"}),(0,K.jsx)("button",{onClick:()=>E("Controls"),children:"Controls"}),(0,K.jsx)("button",{onClick:()=>E("Graphics"),children:"Graphics"}),(0,K.jsx)("button",{onClick:()=>E("HUD Settings"),children:"HUD Settings"}),c.current?.s.map.lab&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("button",{onClick:()=>E("Physics"),children:"Physics"}),(0,K.jsx)("button",{onClick:()=>{let L=document.createElement("a");L.download="ironstride-movement.json",L.href="data:application/json,"+encodeURIComponent(JSON.stringify(c.current.s.telemetry.rows)),L.click()},children:"Save movement log"})]}),(0,K.jsx)("button",{onClick:()=>v(),children:"Enter VR \xB7 WebXR"}),f&&(0,K.jsx)("p",{role:"status",children:f}),!c.current?.net&&(0,K.jsx)("button",{onClick:()=>P(c.current.s.map.lab?"Training Grounds":"Quick Battle",c.current.s.options),children:"Restart match"}),(0,K.jsx)("button",{onClick:()=>P("main"),children:"Main menu"}),(0,K.jsx)("button",{onClick:t,children:"Exit to desktop"})]}):_!=="Results"&&_!=="Starting VR"&&(0,K.jsx)("button",{onClick:()=>E(c.current?.s.over?"Results":c.current?"Paused":"main"),children:"Back"}),_==="Physics"&&(0,K.jsx)("div",{className:"iron-fields",children:Object.keys(Fs).map(L=>(0,K.jsxs)("label",{children:[L,L==="lurch"?(0,K.jsx)("input",{type:"checkbox",defaultChecked:c.current.s.config[L],onChange:B=>c.current.s.config[L]=B.target.checked}):(0,K.jsx)("input",{type:"number",step:"any",min:".01",defaultValue:c.current.s.config[L],onChange:B=>{+B.target.value>0&&+B.target.value<150&&(c.current.s.config[L]=+B.target.value)}})]},L))})]})]})]})}export{tR as default};
/*! For license information please see Game-HGLL7FJD.js.LEGAL.txt */
