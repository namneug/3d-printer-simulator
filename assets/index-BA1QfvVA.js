(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sa="170",ul=0,Ya=1,fl=2,_c=1,pl=2,ln=3,Cn=0,At=1,hn=2,wn=0,gi=1,ja=2,Ka=3,Za=4,ml=5,zn=100,gl=101,_l=102,vl=103,xl=104,Ml=200,Sl=201,bl=202,yl=203,Ir=204,Ur=205,El=206,Tl=207,wl=208,Al=209,Cl=210,Rl=211,Pl=212,Ll=213,Dl=214,Nr=0,Fr=1,Or=2,xi=3,Br=4,kr=5,zr=6,Hr=7,vc=0,Il=1,Ul=2,An=0,Nl=1,Fl=2,Ol=3,Bl=4,kl=5,zl=6,Hl=7,xc=300,Mi=301,Si=302,Gr=303,Vr=304,Gs=306,Wr=1e3,Gn=1001,Xr=1002,$t=1003,Gl=1004,cs=1005,Zt=1006,Zs=1007,Vn=1008,mn=1009,Mc=1010,Sc=1011,Qi=1012,ba=1013,Xn=1014,un=1015,is=1016,ya=1017,Ea=1018,bi=1020,bc=35902,yc=1021,Ec=1022,qt=1023,Tc=1024,wc=1025,_i=1026,yi=1027,Ac=1028,Ta=1029,Cc=1030,wa=1031,Aa=1033,Ds=33776,Is=33777,Us=33778,Ns=33779,qr=35840,$r=35841,Yr=35842,jr=35843,Kr=36196,Zr=37492,Jr=37496,Qr=37808,ea=37809,ta=37810,na=37811,ia=37812,sa=37813,ra=37814,aa=37815,oa=37816,ca=37817,la=37818,ha=37819,da=37820,ua=37821,Fs=36492,fa=36494,pa=36495,Rc=36283,ma=36284,ga=36285,_a=36286,Vl=3200,Wl=3201,Pc=0,Xl=1,Tn="",Bt="srgb",wi="srgb-linear",Vs="linear",Je="srgb",Zn=7680,Ja=519,ql=512,$l=513,Yl=514,Lc=515,jl=516,Kl=517,Zl=518,Jl=519,Qa=35044,eo="300 es",fn=2e3,ks=2001;class $n{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let to=1234567;const Zi=Math.PI/180,es=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vt[i&255]+vt[i>>8&255]+vt[i>>16&255]+vt[i>>24&255]+"-"+vt[e&255]+vt[e>>8&255]+"-"+vt[e>>16&15|64]+vt[e>>24&255]+"-"+vt[t&63|128]+vt[t>>8&255]+"-"+vt[t>>16&255]+vt[t>>24&255]+vt[n&255]+vt[n>>8&255]+vt[n>>16&255]+vt[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Ca(i,e){return(i%e+e)%e}function Ql(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function eh(i,e,t){return i!==e?(t-i)/(e-i):0}function Ji(i,e,t){return(1-t)*i+t*e}function th(i,e,t,n){return Ji(i,e,1-Math.exp(-t*n))}function nh(i,e=1){return e-Math.abs(Ca(i,e*2)-e)}function ih(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ah(i,e){return i+Math.random()*(e-i)}function oh(i){return i*(.5-Math.random())}function ch(i){i!==void 0&&(to=i);let e=to+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lh(i){return i*Zi}function hh(i){return i*es}function dh(i){return(i&i-1)===0&&i!==0}function uh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ph(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*d,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*d,o*l);break;case"XZX":i.set(o*d,c*g,c*m,o*l);break;case"YXY":i.set(c*m,o*d,c*g,o*l);break;case"ZYZ":i.set(c*g,c*m,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const no={DEG2RAD:Zi,RAD2DEG:es,generateUUID:Ai,clamp:Tt,euclideanModulo:Ca,mapLinear:Ql,inverseLerp:eh,lerp:Ji,damp:th,pingpong:nh,smoothstep:ih,smootherstep:sh,randInt:rh,randFloat:ah,randFloatSpread:oh,seededRandom:ch,degToRad:lh,radToDeg:hh,isPowerOfTwo:dh,ceilPowerOfTwo:uh,floorPowerOfTwo:fh,setQuaternionFromProperEuler:ph,normalize:yt,denormalize:fi};class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(e,t,n,s,r,a,o,c,l){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],u=n[7],f=n[2],m=n[5],g=n[8],v=s[0],p=s[3],h=s[6],T=s[1],w=s[4],S=s[7],F=s[2],C=s[5],A=s[8];return r[0]=a*v+o*T+c*F,r[3]=a*p+o*w+c*C,r[6]=a*h+o*S+c*A,r[1]=l*v+d*T+u*F,r[4]=l*p+d*w+u*C,r[7]=l*h+d*S+u*A,r[2]=f*v+m*T+g*F,r[5]=f*p+m*w+g*C,r[8]=f*h+m*S+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*a-o*l,f=o*c-d*r,m=l*r-a*c,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*l-d*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(d*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Js.makeScale(e,t)),this}rotate(e){return this.premultiply(Js.makeRotation(-e)),this}translate(e,t){return this.premultiply(Js.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Js=new De;function Dc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){const i=zs("canvas");return i.style.display="block",i}const io={};function Yi(i){i in io||(io[i]=!0,console.warn(i))}function gh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _h(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function vh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const We={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Je&&(i.r=pn(i.r),i.g=pn(i.g),i.b=pn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Tn?Vs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const so=[.64,.33,.3,.6,.15,.06],ro=[.2126,.7152,.0722],ao=[.3127,.329],oo=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),co=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[wi]:{primaries:so,whitePoint:ao,transfer:Vs,toXYZ:oo,fromXYZ:co,luminanceCoefficients:ro,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:so,whitePoint:ao,transfer:Je,toXYZ:oo,fromXYZ:co,luminanceCoefficients:ro,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});let Jn;class xh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jn===void 0&&(Jn=zs("canvas")),Jn.width=e.width,Jn.height=e.height;const n=Jn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pn(t[n]/255)*255):t[n]=pn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mh=0;class Ic{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qs(s[a].image)):r.push(Qs(s[a]))}else r=Qs(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Qs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sh=0;class Ct extends $n{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=Gn,s=Gn,r=Zt,a=Vn,o=qt,c=mn,l=Ct.DEFAULT_ANISOTROPY,d=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Ai(),this.name="",this.source=new Ic(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=xc;Ct.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,t=0,n=0,s=1){Qe.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],d=c[4],u=c[8],f=c[1],m=c[5],g=c[9],v=c[2],p=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,S=(m+1)/2,F=(h+1)/2,C=(d+f)/4,A=(u+v)/4,D=(g+p)/4;return w>S&&w>F?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=C/n,r=A/n):S>F?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=C/s,r=D/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=A/r,s=D/r),this.set(n,s,r,t),this}let T=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-d)*(f-d));return Math.abs(T)<.001&&(T=1),this.x=(p-g)/T,this.y=(u-v)/T,this.z=(f-d)/T,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bh extends $n{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ct(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ic(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends bh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uc extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yh extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==m||d!==g){let p=1-o;const h=c*f+l*m+d*g+u*v,T=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){const F=Math.sqrt(w),C=Math.atan2(F,h*T);p=Math.sin(p*C)/F,o=Math.sin(o*C)/F}const S=o*T;if(c=c*p+f*S,l=l*p+m*S,d=d*p+g*S,u=u*p+v*S,p===1-o){const F=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=F,l*=F,d*=F,u*=F}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+d*u+c*m-l*f,e[t+1]=c*g+d*f+l*u-o*m,e[t+2]=l*g+d*m+o*f-c*u,e[t+3]=d*g-o*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),u=o(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*d*u+l*m*g,this._y=l*m*u-f*d*g,this._z=l*d*g+f*m*u,this._w=l*d*u-f*m*g;break;case"YXZ":this._x=f*d*u+l*m*g,this._y=l*m*u-f*d*g,this._z=l*d*g-f*m*u,this._w=l*d*u+f*m*g;break;case"ZXY":this._x=f*d*u-l*m*g,this._y=l*m*u+f*d*g,this._z=l*d*g+f*m*u,this._w=l*d*u-f*m*g;break;case"ZYX":this._x=f*d*u-l*m*g,this._y=l*m*u+f*d*g,this._z=l*d*g-f*m*u,this._w=l*d*u+f*m*g;break;case"YZX":this._x=f*d*u+l*m*g,this._y=l*m*u+f*d*g,this._z=l*d*g-f*m*u,this._w=l*d*u-f*m*g;break;case"XZY":this._x=f*d*u-l*m*g,this._y=l*m*u-f*d*g,this._z=l*d*g+f*m*u,this._w=l*d*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],f=n+o+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){const m=2*Math.sqrt(1+n-o-u);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){const m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),u=Math.sin((1-t)*d)/l,f=Math.sin(t*d)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*d,this.y=n+c*d+o*l-r*u,this.z=s+c*u+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return er.copy(this).projectOnVector(e),this.sub(er)}reflect(e){return this.sub(er.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const er=new P,lo=new Ci;class ss{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ht.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ht.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ht.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ht):Ht.fromBufferAttribute(r,a),Ht.applyMatrix4(e.matrixWorld),this.expandByPoint(Ht);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)),ls.applyMatrix4(e.matrixWorld),this.union(ls)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ht),Ht.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fi),hs.subVectors(this.max,Fi),Qn.subVectors(e.a,Fi),ei.subVectors(e.b,Fi),ti.subVectors(e.c,Fi),vn.subVectors(ei,Qn),xn.subVectors(ti,ei),Dn.subVectors(Qn,ti);let t=[0,-vn.z,vn.y,0,-xn.z,xn.y,0,-Dn.z,Dn.y,vn.z,0,-vn.x,xn.z,0,-xn.x,Dn.z,0,-Dn.x,-vn.y,vn.x,0,-xn.y,xn.x,0,-Dn.y,Dn.x,0];return!tr(t,Qn,ei,ti,hs)||(t=[1,0,0,0,1,0,0,0,1],!tr(t,Qn,ei,ti,hs))?!1:(ds.crossVectors(vn,xn),t=[ds.x,ds.y,ds.z],tr(t,Qn,ei,ti,hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ht).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ht).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const nn=[new P,new P,new P,new P,new P,new P,new P,new P],Ht=new P,ls=new ss,Qn=new P,ei=new P,ti=new P,vn=new P,xn=new P,Dn=new P,Fi=new P,hs=new P,ds=new P,In=new P;function tr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){In.fromArray(i,r);const o=s.x*Math.abs(In.x)+s.y*Math.abs(In.y)+s.z*Math.abs(In.z),c=e.dot(In),l=t.dot(In),d=n.dot(In);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Eh=new ss,Oi=new P,nr=new P;class Ra{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Eh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oi.subVectors(e,this.center);const t=Oi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Oi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oi.copy(e.center).add(nr)),this.expandByPoint(Oi.copy(e.center).sub(nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sn=new P,ir=new P,us=new P,Mn=new P,sr=new P,fs=new P,rr=new P;class Nc{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sn.copy(this.origin).addScaledVector(this.direction,t),sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ir.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),Mn.copy(this.origin).sub(ir);const r=e.distanceTo(t)*.5,a=-this.direction.dot(us),o=Mn.dot(this.direction),c=-Mn.dot(us),l=Mn.lengthSq(),d=Math.abs(1-a*a);let u,f,m,g;if(d>0)if(u=a*c-o,f=a*o-c,g=r*d,u>=0)if(f>=-g)if(f<=g){const v=1/d;u*=v,f*=v,m=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ir).addScaledVector(us,f),m}intersectSphere(e,t){sn.subVectors(e.center,this.origin);const n=sn.dot(this.direction),s=sn.dot(sn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,sn)!==null}intersectTriangle(e,t,n,s,r){sr.subVectors(t,e),fs.subVectors(n,e),rr.crossVectors(sr,fs);let a=this.direction.dot(rr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mn.subVectors(this.origin,e);const c=o*this.direction.dot(fs.crossVectors(Mn,fs));if(c<0)return null;const l=o*this.direction.dot(sr.cross(Mn));if(l<0||c+l>a)return null;const d=-o*Mn.dot(rr);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,n,s,r,a,o,c,l,d,u,f,m,g,v,p){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,u,f,m,g,v,p)}set(e,t,n,s,r,a,o,c,l,d,u,f,m,g,v,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=d,h[10]=u,h[14]=f,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ni.setFromMatrixColumn(e,0).length(),r=1/ni.setFromMatrixColumn(e,1).length(),a=1/ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*d,m=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=m+g*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=g+m*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,m=c*u,g=l*d,v=l*u;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,m=c*u,g=l*d,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,m=a*u,g=o*d,v=o*u;t[0]=c*d,t[4]=g*l-m,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=m*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=m*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=a*c,m=a*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=f*u+v,t[5]=a*d,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*d,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Th,e,wh)}lookAt(e,t,n){const s=this.elements;return Pt.subVectors(e,t),Pt.lengthSq()===0&&(Pt.z=1),Pt.normalize(),Sn.crossVectors(n,Pt),Sn.lengthSq()===0&&(Math.abs(n.z)===1?Pt.x+=1e-4:Pt.z+=1e-4,Pt.normalize(),Sn.crossVectors(n,Pt)),Sn.normalize(),ps.crossVectors(Pt,Sn),s[0]=Sn.x,s[4]=ps.x,s[8]=Pt.x,s[1]=Sn.y,s[5]=ps.y,s[9]=Pt.y,s[2]=Sn.z,s[6]=ps.z,s[10]=Pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],u=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],h=n[14],T=n[3],w=n[7],S=n[11],F=n[15],C=s[0],A=s[4],D=s[8],b=s[12],M=s[1],R=s[5],H=s[9],B=s[13],W=s[2],K=s[6],q=s[10],ee=s[14],V=s[3],ae=s[7],ue=s[11],be=s[15];return r[0]=a*C+o*M+c*W+l*V,r[4]=a*A+o*R+c*K+l*ae,r[8]=a*D+o*H+c*q+l*ue,r[12]=a*b+o*B+c*ee+l*be,r[1]=d*C+u*M+f*W+m*V,r[5]=d*A+u*R+f*K+m*ae,r[9]=d*D+u*H+f*q+m*ue,r[13]=d*b+u*B+f*ee+m*be,r[2]=g*C+v*M+p*W+h*V,r[6]=g*A+v*R+p*K+h*ae,r[10]=g*D+v*H+p*q+h*ue,r[14]=g*b+v*B+p*ee+h*be,r[3]=T*C+w*M+S*W+F*V,r[7]=T*A+w*R+S*K+F*ae,r[11]=T*D+w*H+S*q+F*ue,r[15]=T*b+w*B+S*ee+F*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*m-n*c*m)+v*(+t*c*m-t*l*f+r*a*f-s*a*m+s*l*d-r*c*d)+p*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*d-n*l*d)+h*(-s*o*d-t*c*u+t*o*f+s*a*u-n*a*f+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],T=u*p*l-v*f*l+v*c*m-o*p*m-u*c*h+o*f*h,w=g*f*l-d*p*l-g*c*m+a*p*m+d*c*h-a*f*h,S=d*v*l-g*u*l+g*o*m-a*v*m-d*o*h+a*u*h,F=g*u*c-d*v*c-g*o*f+a*v*f+d*o*p-a*u*p,C=t*T+n*w+s*S+r*F;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return e[0]=T*A,e[1]=(v*f*r-u*p*r-v*s*m+n*p*m+u*s*h-n*f*h)*A,e[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*h+n*c*h)*A,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*m-n*c*m)*A,e[4]=w*A,e[5]=(d*p*r-g*f*r+g*s*m-t*p*m-d*s*h+t*f*h)*A,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*h-t*c*h)*A,e[7]=(a*f*r-d*c*r+d*s*l-t*f*l-a*s*m+t*c*m)*A,e[8]=S*A,e[9]=(g*u*r-d*v*r-g*n*m+t*v*m+d*n*h-t*u*h)*A,e[10]=(a*v*r-g*o*r+g*n*l-t*v*l-a*n*h+t*o*h)*A,e[11]=(d*o*r-a*u*r-d*n*l+t*u*l+a*n*m-t*o*m)*A,e[12]=F*A,e[13]=(d*v*s-g*u*s+g*n*f-t*v*f-d*n*p+t*u*p)*A,e[14]=(g*o*s-a*v*s-g*n*c+t*v*c+a*n*p-t*o*p)*A,e[15]=(a*u*s-d*o*s+d*n*c-t*u*c-a*n*f+t*o*f)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,u=o+o,f=r*l,m=r*d,g=r*u,v=a*d,p=a*u,h=o*u,T=c*l,w=c*d,S=c*u,F=n.x,C=n.y,A=n.z;return s[0]=(1-(v+h))*F,s[1]=(m+S)*F,s[2]=(g-w)*F,s[3]=0,s[4]=(m-S)*C,s[5]=(1-(f+h))*C,s[6]=(p+T)*C,s[7]=0,s[8]=(g+w)*A,s[9]=(p-T)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ni.set(s[0],s[1],s[2]).length();const a=ni.set(s[4],s[5],s[6]).length(),o=ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gt.copy(this);const l=1/r,d=1/a,u=1/o;return Gt.elements[0]*=l,Gt.elements[1]*=l,Gt.elements[2]*=l,Gt.elements[4]*=d,Gt.elements[5]*=d,Gt.elements[6]*=d,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=fn){const c=this.elements,l=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let m,g;if(o===fn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ks)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn){const c=this.elements,l=1/(t-e),d=1/(n-s),u=1/(a-r),f=(t+e)*l,m=(n+s)*d;let g,v;if(o===fn)g=(a+r)*u,v=-2*u;else if(o===ks)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ni=new P,Gt=new ot,Th=new P(0,0,0),wh=new P(1,1,1),Sn=new P,ps=new P,Pt=new P,ho=new ot,uo=new Ci;class Yt{constructor(e=0,t=0,n=0,s=Yt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ho.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ho,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uo.setFromEuler(this),this.setFromQuaternion(uo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yt.DEFAULT_ORDER="XYZ";class Pa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ah=0;const fo=new P,ii=new Ci,rn=new ot,ms=new P,Bi=new P,Ch=new P,Rh=new Ci,po=new P(1,0,0),mo=new P(0,1,0),go=new P(0,0,1),_o={type:"added"},Ph={type:"removed"},si={type:"childadded",child:null},ar={type:"childremoved",child:null};class gt extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new P,t=new Yt,n=new Ci,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new De}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.multiply(ii),this}rotateOnWorldAxis(e,t){return ii.setFromAxisAngle(e,t),this.quaternion.premultiply(ii),this}rotateX(e){return this.rotateOnAxis(po,e)}rotateY(e){return this.rotateOnAxis(mo,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return fo.copy(e).applyQuaternion(this.quaternion),this.position.add(fo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(po,e)}translateY(e){return this.translateOnAxis(mo,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ms.copy(e):ms.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Bi,ms,this.up):rn.lookAt(ms,Bi,this.up),this.quaternion.setFromRotationMatrix(rn),s&&(rn.extractRotation(s.matrixWorld),ii.setFromRotationMatrix(rn),this.quaternion.premultiply(ii.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_o),si.child=e,this.dispatchEvent(si),si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ph),ar.child=e,this.dispatchEvent(ar),ar.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_o),si.child=e,this.dispatchEvent(si),si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,e,Ch),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bi,Rh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}gt.DEFAULT_UP=new P(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vt=new P,an=new P,or=new P,on=new P,ri=new P,ai=new P,vo=new P,cr=new P,lr=new P,hr=new P,dr=new Qe,ur=new Qe,fr=new Qe;class Xt{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vt.subVectors(e,t),s.cross(Vt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vt.subVectors(s,t),an.subVectors(n,t),or.subVectors(e,t);const a=Vt.dot(Vt),o=Vt.dot(an),c=Vt.dot(or),l=an.dot(an),d=an.dot(or),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(l*c-o*d)*f,g=(a*d-o*c)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,on)===null?!1:on.x>=0&&on.y>=0&&on.x+on.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,on)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,on.x),c.addScaledVector(a,on.y),c.addScaledVector(o,on.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return dr.setScalar(0),ur.setScalar(0),fr.setScalar(0),dr.fromBufferAttribute(e,t),ur.fromBufferAttribute(e,n),fr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(dr,r.x),a.addScaledVector(ur,r.y),a.addScaledVector(fr,r.z),a}static isFrontFacing(e,t,n,s){return Vt.subVectors(n,t),an.subVectors(e,t),Vt.cross(an).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vt.subVectors(this.c,this.b),an.subVectors(this.a,this.b),Vt.cross(an).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Xt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Xt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Xt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Xt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Xt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ri.subVectors(s,n),ai.subVectors(r,n),cr.subVectors(e,n);const c=ri.dot(cr),l=ai.dot(cr);if(c<=0&&l<=0)return t.copy(n);lr.subVectors(e,s);const d=ri.dot(lr),u=ai.dot(lr);if(d>=0&&u<=d)return t.copy(s);const f=c*u-d*l;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(ri,a);hr.subVectors(e,r);const m=ri.dot(hr),g=ai.dot(hr);if(g>=0&&m<=g)return t.copy(r);const v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(ai,o);const p=d*g-m*u;if(p<=0&&u-d>=0&&m-g>=0)return vo.subVectors(r,s),o=(u-d)/(u-d+(m-g)),t.copy(s).addScaledVector(vo,o);const h=1/(p+v+f);return a=v*h,o=f*h,t.copy(n).addScaledVector(ri,a).addScaledVector(ai,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},gs={h:0,s:0,l:0};function pr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Ca(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pr(a,r,e+1/3),this.g=pr(a,r,e),this.b=pr(a,r,e-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(e,t=Bt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const n=Fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return We.fromWorkingColorSpace(xt.copy(this),e),Math.round(Tt(xt.r*255,0,255))*65536+Math.round(Tt(xt.g*255,0,255))*256+Math.round(Tt(xt.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(xt.copy(this),t);const n=xt.r,s=xt.g,r=xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=d<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=Bt){We.fromWorkingColorSpace(xt.copy(this),e);const t=xt.r,n=xt.g,s=xt.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(gs);const n=Ji(bn.h,gs.h,t),s=Ji(bn.s,gs.s,t),r=Ji(bn.l,gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xt=new Xe;Xe.NAMES=Fc;let Lh=0;class rs extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=Ai(),this.name="",this.blending=gi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ir,this.blendDst=Ur,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ja,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zn,this.stencilZFail=Zn,this.stencilZPass=Zn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ir&&(n.blendSrc=this.blendSrc),this.blendDst!==Ur&&(n.blendDst=this.blendDst),this.blendEquation!==zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ja&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ws extends rs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dt=new P,_s=new qe;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qa,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qa&&(e.usage=this.usage),e}}class Oc extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bc extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Dh=0;const Ot=new ot,mr=new gt,oi=new P,Lt=new ss,ki=new ss,mt=new P;class Qt extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dh++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dc(e)?Bc:Oc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new De().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ot.makeRotationFromQuaternion(e),this.applyMatrix4(Ot),this}rotateX(e){return Ot.makeRotationX(e),this.applyMatrix4(Ot),this}rotateY(e){return Ot.makeRotationY(e),this.applyMatrix4(Ot),this}rotateZ(e){return Ot.makeRotationZ(e),this.applyMatrix4(Ot),this}translate(e,t,n){return Ot.makeTranslation(e,t,n),this.applyMatrix4(Ot),this}scale(e,t,n){return Ot.makeScale(e,t,n),this.applyMatrix4(Ot),this}lookAt(e){return mr.lookAt(e),mr.updateMatrix(),this.applyMatrix4(mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oi).negate(),this.translate(oi.x,oi.y,oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Lt.setFromBufferAttribute(r),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Lt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Lt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Lt.min),this.boundingBox.expandByPoint(Lt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ra);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Lt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ki.setFromBufferAttribute(o),this.morphTargetsRelative?(mt.addVectors(Lt.min,ki.min),Lt.expandByPoint(mt),mt.addVectors(Lt.max,ki.max),Lt.expandByPoint(mt)):(Lt.expandByPoint(ki.min),Lt.expandByPoint(ki.max))}Lt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)mt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)mt.fromBufferAttribute(o,l),c&&(oi.fromBufferAttribute(e,l),mt.add(oi)),s=Math.max(s,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new P,c[D]=new P;const l=new P,d=new P,u=new P,f=new qe,m=new qe,g=new qe,v=new P,p=new P;function h(D,b,M){l.fromBufferAttribute(n,D),d.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),d.sub(l),u.sub(l),m.sub(f),g.sub(f);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(R),o[D].add(v),o[b].add(v),o[M].add(v),c[D].add(p),c[b].add(p),c[M].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,b=T.length;D<b;++D){const M=T[D],R=M.start,H=M.count;for(let B=R,W=R+H;B<W;B+=3)h(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const w=new P,S=new P,F=new P,C=new P;function A(D){F.fromBufferAttribute(s,D),C.copy(F);const b=o[D];w.copy(b),w.sub(F.multiplyScalar(F.dot(b))).normalize(),S.crossVectors(C,b);const R=S.dot(c[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,R)}for(let D=0,b=T.length;D<b;++D){const M=T[D],R=M.start,H=M.count;for(let B=R,W=R+H;B<W;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,d=new P,u=new P;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,f=new l.constructor(c.length*d);let m=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*d;for(let h=0;h<d;h++)f[g++]=l[m++]}return new Jt(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,u=l.length;d<u;d++){const f=l[d],m=e(f,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,f=l.length;u<f;u++){const m=l[u];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],u=r[l];for(let f=0,m=u.length;f<m;f++)d.push(u[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xo=new ot,Un=new Nc,vs=new Ra,Mo=new P,xs=new P,Ms=new P,Ss=new P,gr=new P,bs=new P,So=new P,ys=new P;class Ne extends gt{constructor(e=new Qt,t=new Ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){bs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],u=r[c];d!==0&&(gr.fromBufferAttribute(u,e),a?bs.addScaledVector(gr,d):bs.addScaledVector(gr.sub(t),d))}t.add(bs)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(r),Un.copy(e.ray).recast(e.near),!(vs.containsPoint(Un.origin)===!1&&(Un.intersectSphere(vs,Mo)===null||Un.origin.distanceToSquared(Mo)>(e.far-e.near)**2))&&(xo.copy(r).invert(),Un.copy(e.ray).applyMatrix4(xo),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Un)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],T=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=T,F=w;S<F;S+=3){const C=o.getX(S),A=o.getX(S+1),D=o.getX(S+2);s=Es(this,h,e,n,l,d,u,C,A,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const T=o.getX(p),w=o.getX(p+1),S=o.getX(p+2);s=Es(this,a,e,n,l,d,u,T,w,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],h=a[p.materialIndex],T=Math.max(p.start,m.start),w=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=T,F=w;S<F;S+=3){const C=S,A=S+1,D=S+2;s=Es(this,h,e,n,l,d,u,C,A,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){const T=p,w=p+1,S=p+2;s=Es(this,a,e,n,l,d,u,T,w,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Ih(i,e,t,n,s,r,a,o){let c;if(e.side===At?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Cn,o),c===null)return null;ys.copy(o),ys.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ys);return l<t.near||l>t.far?null:{distance:l,point:ys.clone(),object:i}}function Es(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,xs),i.getVertexPosition(c,Ms),i.getVertexPosition(l,Ss);const d=Ih(i,e,t,n,xs,Ms,Ss,So);if(d){const u=new P;Xt.getBarycoord(So,xs,Ms,Ss,u),s&&(d.uv=Xt.getInterpolatedAttribute(s,o,c,l,u,new qe)),r&&(d.uv1=Xt.getInterpolatedAttribute(r,o,c,l,u,new qe)),a&&(d.normal=Xt.getInterpolatedAttribute(a,o,c,l,u,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};Xt.getNormal(xs,Ms,Ss,f.normal),d.face=f,d.barycoord=u}return d}class He extends Qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(u,2));function g(v,p,h,T,w,S,F,C,A,D,b){const M=S/A,R=F/D,H=S/2,B=F/2,W=C/2,K=A+1,q=D+1;let ee=0,V=0;const ae=new P;for(let ue=0;ue<q;ue++){const be=ue*R-B;for(let Fe=0;Fe<K;Fe++){const et=Fe*M-H;ae[v]=et*T,ae[p]=be*w,ae[h]=W,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[p]=0,ae[h]=C>0?1:-1,d.push(ae.x,ae.y,ae.z),u.push(Fe/A),u.push(1-ue/D),ee+=1}}for(let ue=0;ue<D;ue++)for(let be=0;be<A;be++){const Fe=f+be+K*ue,et=f+be+K*(ue+1),j=f+(be+1)+K*(ue+1),ie=f+(be+1)+K*ue;c.push(Fe,et,ie),c.push(et,j,ie),V+=6}o.addGroup(m,V,b),m+=V,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new He(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ei(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Et(i){const e={};for(let t=0;t<i.length;t++){const n=Ei(i[t]);for(const s in n)e[s]=n[s]}return e}function Uh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const Nh={clone:Ei,merge:Et};var Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends rs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=Oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ei(e.uniforms),this.uniformsGroups=Uh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zc extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yn=new P,bo=new qe,yo=new qe;class It extends zc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yn.x,yn.y).multiplyScalar(-e/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yn.x,yn.y).multiplyScalar(-e/yn.z)}getViewSize(e,t){return this.getViewBounds(e,bo,yo),t.subVectors(yo,bo)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ci=-90,li=1;class Bh extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new It(ci,li,e,t);s.layers=this.layers,this.add(s);const r=new It(ci,li,e,t);r.layers=this.layers,this.add(r);const a=new It(ci,li,e,t);a.layers=this.layers,this.add(a);const o=new It(ci,li,e,t);o.layers=this.layers,this.add(o);const c=new It(ci,li,e,t);c.layers=this.layers,this.add(c);const l=new It(ci,li,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hc extends Ct{constructor(e,t,n,s,r,a,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:Mi,super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class kh extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new He(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:wn});r.uniforms.tEquirect.value=t;const a=new Ne(s,r),o=t.minFilter;return t.minFilter===Vn&&(t.minFilter=Zt),new Bh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const _r=new P,zh=new P,Hh=new De;class Bn{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=_r.subVectors(n,t).cross(zh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(_r),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hh.getNormalMatrix(e),s=this.coplanarPoint(_r).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Nn=new Ra,Ts=new P;class La{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],d=s[5],u=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],h=s[12],T=s[13],w=s[14],S=s[15];if(n[0].setComponents(c-r,f-l,p-m,S-h).normalize(),n[1].setComponents(c+r,f+l,p+m,S+h).normalize(),n[2].setComponents(c+a,f+d,p+g,S+T).normalize(),n[3].setComponents(c-a,f-d,p-g,S-T).normalize(),n[4].setComponents(c-o,f-u,p-v,S-w).normalize(),t===fn)n[5].setComponents(c+o,f+u,p+v,S+w).normalize();else if(t===ks)n[5].setComponents(o,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(e){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ts.x=s.normal.x>0?e.max.x:e.min.x,Ts.y=s.normal.y>0?e.max.y:e.min.y,Ts.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gh(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,d),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,d);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const v=u[m];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class Wn extends Qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,u=e/o,f=t/c,m=[],g=[],v=[],p=[];for(let h=0;h<d;h++){const T=h*f-a;for(let w=0;w<l;w++){const S=w*u-r;g.push(S,-T,0),v.push(0,0,1),p.push(w/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let T=0;T<o;T++){const w=T+l*h,S=T+l*(h+1),F=T+1+l*(h+1),C=T+1+l*h;m.push(w,S,C),m.push(S,F,C)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Vh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wh=`#ifdef USE_ALPHAHASH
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
#endif`,Xh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jh=`#ifdef USE_AOMAP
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
#endif`,Kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zh=`#ifdef USE_BATCHING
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
#endif`,Jh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nd=`#ifdef USE_IRIDESCENCE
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
#endif`,id=`#ifdef USE_BUMPMAP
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zd=`PhysicalMaterial material;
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
#endif`,Hd=`struct PhysicalMaterial {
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
}`,Gd=`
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
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jd=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,iu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,su=`#ifdef USE_MORPHTARGETS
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
#endif`,ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,au=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ou=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,du=`#ifdef USE_NORMALMAP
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
#endif`,uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_u=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Su=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Au=`float getShadowMask() {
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
}`,Cu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ru=`#ifdef USE_SKINNING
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
#endif`,Pu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lu=`#ifdef USE_SKINNING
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
#endif`,Du=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fu=`#ifdef USE_TRANSMISSION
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
#endif`,Ou=`#ifdef USE_TRANSMISSION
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
#endif`,Bu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vu=`uniform sampler2D t2D;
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
}`,Wu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$u=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yu=`#include <common>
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
}`,ju=`#if DEPTH_PACKING == 3200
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
}`,Ku=`#define DISTANCE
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
}`,Zu=`#define DISTANCE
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
}`,Ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`uniform float scale;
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
}`,tf=`uniform vec3 diffuse;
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
}`,nf=`#include <common>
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
}`,sf=`uniform vec3 diffuse;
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
}`,rf=`#define LAMBERT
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
}`,af=`#define LAMBERT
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
}`,of=`#define MATCAP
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
}`,cf=`#define MATCAP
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
}`,lf=`#define NORMAL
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
}`,hf=`#define NORMAL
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
}`,df=`#define PHONG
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
}`,uf=`#define PHONG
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
}`,ff=`#define STANDARD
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
}`,pf=`#define STANDARD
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
}`,mf=`#define TOON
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
}`,gf=`#define TOON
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
}`,_f=`uniform float size;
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
}`,vf=`uniform vec3 diffuse;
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
}`,xf=`#include <common>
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
}`,Mf=`uniform vec3 color;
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
}`,Sf=`uniform float rotation;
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
}`,bf=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Vh,alphahash_pars_fragment:Wh,alphamap_fragment:Xh,alphamap_pars_fragment:qh,alphatest_fragment:$h,alphatest_pars_fragment:Yh,aomap_fragment:jh,aomap_pars_fragment:Kh,batching_pars_vertex:Zh,batching_vertex:Jh,begin_vertex:Qh,beginnormal_vertex:ed,bsdfs:td,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:ad,clipping_planes_vertex:od,color_fragment:cd,color_pars_fragment:ld,color_pars_vertex:hd,color_vertex:dd,common:ud,cube_uv_reflection_fragment:fd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:_d,emissivemap_pars_fragment:vd,colorspace_fragment:xd,colorspace_pars_fragment:Md,envmap_fragment:Sd,envmap_common_pars_fragment:bd,envmap_pars_fragment:yd,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Nd,envmap_vertex:Td,fog_vertex:wd,fog_pars_vertex:Ad,fog_fragment:Cd,fog_pars_fragment:Rd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:Id,lights_pars_begin:Ud,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:Bd,lights_phong_pars_fragment:kd,lights_physical_fragment:zd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Gd,lights_fragment_maps:Vd,lights_fragment_end:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:$d,logdepthbuf_vertex:Yd,map_fragment:jd,map_pars_fragment:Kd,map_particle_fragment:Zd,map_particle_pars_fragment:Jd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:eu,morphinstance_vertex:tu,morphcolor_vertex:nu,morphnormal_vertex:iu,morphtarget_pars_vertex:su,morphtarget_vertex:ru,normal_fragment_begin:au,normal_fragment_maps:ou,normal_pars_fragment:cu,normal_pars_vertex:lu,normal_vertex:hu,normalmap_pars_fragment:du,clearcoat_normal_fragment_begin:uu,clearcoat_normal_fragment_maps:fu,clearcoat_pars_fragment:pu,iridescence_pars_fragment:mu,opaque_fragment:gu,packing:_u,premultiplied_alpha_fragment:vu,project_vertex:xu,dithering_fragment:Mu,dithering_pars_fragment:Su,roughnessmap_fragment:bu,roughnessmap_pars_fragment:yu,shadowmap_pars_fragment:Eu,shadowmap_pars_vertex:Tu,shadowmap_vertex:wu,shadowmask_pars_fragment:Au,skinbase_vertex:Cu,skinning_pars_vertex:Ru,skinning_vertex:Pu,skinnormal_vertex:Lu,specularmap_fragment:Du,specularmap_pars_fragment:Iu,tonemapping_fragment:Uu,tonemapping_pars_fragment:Nu,transmission_fragment:Fu,transmission_pars_fragment:Ou,uv_pars_fragment:Bu,uv_pars_vertex:ku,uv_vertex:zu,worldpos_vertex:Hu,background_vert:Gu,background_frag:Vu,backgroundCube_vert:Wu,backgroundCube_frag:Xu,cube_vert:qu,cube_frag:$u,depth_vert:Yu,depth_frag:ju,distanceRGBA_vert:Ku,distanceRGBA_frag:Zu,equirect_vert:Ju,equirect_frag:Qu,linedashed_vert:ef,linedashed_frag:tf,meshbasic_vert:nf,meshbasic_frag:sf,meshlambert_vert:rf,meshlambert_frag:af,meshmatcap_vert:of,meshmatcap_frag:cf,meshnormal_vert:lf,meshnormal_frag:hf,meshphong_vert:df,meshphong_frag:uf,meshphysical_vert:ff,meshphysical_frag:pf,meshtoon_vert:mf,meshtoon_frag:gf,points_vert:_f,points_frag:vf,shadow_vert:xf,shadow_frag:Mf,sprite_vert:Sf,sprite_frag:bf},se={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Kt={basic:{uniforms:Et([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:Et([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:Et([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:Et([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:Et([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:Et([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:Et([se.points,se.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:Et([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:Et([se.common,se.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:Et([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:Et([se.sprite,se.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:Et([se.common,se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:Et([se.lights,se.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Kt.physical={uniforms:Et([Kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const ws={r:0,b:0,g:0},Fn=new Yt,yf=new ot;function Ef(i,e,t,n,s,r,a){const o=new Xe(0);let c=r===!0?0:1,l,d,u=null,f=0,m=null;function g(T){let w=T.isScene===!0?T.background:null;return w&&w.isTexture&&(w=(T.backgroundBlurriness>0?t:e).get(w)),w}function v(T){let w=!1;const S=g(T);S===null?h(o,c):S&&S.isColor&&(h(S,1),w=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(T,w){const S=g(w);S&&(S.isCubeTexture||S.mapping===Gs)?(d===void 0&&(d=new Ne(new He(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Ei(Kt.backgroundCube.uniforms),vertexShader:Kt.backgroundCube.vertexShader,fragmentShader:Kt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(F,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Fn.copy(w.backgroundRotation),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),d.material.uniforms.envMap.value=S,d.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(yf.makeRotationFromEuler(Fn)),d.material.toneMapped=We.getTransfer(S.colorSpace)!==Je,(u!==S||f!==S.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=S,f=S.version,m=i.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ne(new Wn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Ei(Kt.background.uniforms),vertexShader:Kt.background.vertexShader,fragmentShader:Kt.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=We.getTransfer(S.colorSpace)!==Je,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,m=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function h(T,w){T.getRGB(ws,kc(i)),n.buffers.color.setClear(ws.r,ws.g,ws.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),c=w,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,h(o,c)},render:v,addToRenderList:p}}function Tf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(M,R,H,B,W){let K=!1;const q=u(B,H,R);r!==q&&(r=q,l(r.object)),K=m(M,B,H,W),K&&g(M,B,H,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,S(M,R,H,B),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function u(M,R,H){const B=H.wireframe===!0;let W=n[M.id];W===void 0&&(W={},n[M.id]=W);let K=W[R.id];K===void 0&&(K={},W[R.id]=K);let q=K[B];return q===void 0&&(q=f(c()),K[B]=q),q}function f(M){const R=[],H=[],B=[];for(let W=0;W<t;W++)R[W]=0,H[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:B,object:M,attributes:{},index:null}}function m(M,R,H,B){const W=r.attributes,K=R.attributes;let q=0;const ee=H.getAttributes();for(const V in ee)if(ee[V].location>=0){const ue=W[V];let be=K[V];if(be===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(be=M.instanceColor)),ue===void 0||ue.attribute!==be||be&&ue.data!==be.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(M,R,H,B){const W={},K=R.attributes;let q=0;const ee=H.getAttributes();for(const V in ee)if(ee[V].location>=0){let ue=K[V];ue===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));const be={};be.attribute=ue,ue&&ue.data&&(be.data=ue.data),W[V]=be,q++}r.attributes=W,r.attributesNum=q,r.index=B}function v(){const M=r.newAttributes;for(let R=0,H=M.length;R<H;R++)M[R]=0}function p(M){h(M,0)}function h(M,R){const H=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;H[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),W[M]!==R&&(i.vertexAttribDivisor(M,R),W[M]=R)}function T(){const M=r.newAttributes,R=r.enabledAttributes;for(let H=0,B=R.length;H<B;H++)R[H]!==M[H]&&(i.disableVertexAttribArray(H),R[H]=0)}function w(M,R,H,B,W,K,q){q===!0?i.vertexAttribIPointer(M,R,H,W,K):i.vertexAttribPointer(M,R,H,B,W,K)}function S(M,R,H,B){v();const W=B.attributes,K=H.getAttributes(),q=R.defaultAttributeValues;for(const ee in K){const V=K[ee];if(V.location>=0){let ae=W[ee];if(ae===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),ae!==void 0){const ue=ae.normalized,be=ae.itemSize,Fe=e.get(ae);if(Fe===void 0)continue;const et=Fe.buffer,j=Fe.type,ie=Fe.bytesPerElement,xe=j===i.INT||j===i.UNSIGNED_INT||ae.gpuType===ba;if(ae.isInterleavedBufferAttribute){const oe=ae.data,we=oe.stride,Re=ae.offset;if(oe.isInstancedInterleavedBuffer){for(let Oe=0;Oe<V.locationSize;Oe++)h(V.location+Oe,oe.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Oe=0;Oe<V.locationSize;Oe++)p(V.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Oe=0;Oe<V.locationSize;Oe++)w(V.location+Oe,be/V.locationSize,j,ue,we*ie,(Re+be/V.locationSize*Oe)*ie,xe)}else{if(ae.isInstancedBufferAttribute){for(let oe=0;oe<V.locationSize;oe++)h(V.location+oe,ae.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let oe=0;oe<V.locationSize;oe++)p(V.location+oe);i.bindBuffer(i.ARRAY_BUFFER,et);for(let oe=0;oe<V.locationSize;oe++)w(V.location+oe,be/V.locationSize,j,ue,be*ie,be/V.locationSize*oe*ie,xe)}}else if(q!==void 0){const ue=q[ee];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(V.location,ue);break;case 3:i.vertexAttrib3fv(V.location,ue);break;case 4:i.vertexAttrib4fv(V.location,ue);break;default:i.vertexAttrib1fv(V.location,ue)}}}}T()}function F(){D();for(const M in n){const R=n[M];for(const H in R){const B=R[H];for(const W in B)d(B[W].object),delete B[W];delete R[H]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const H in R){const B=R[H];for(const W in B)d(B[W].object),delete B[W];delete R[H]}delete n[M.id]}function A(M){for(const R in n){const H=n[R];if(H[M.id]===void 0)continue;const B=H[M.id];for(const W in B)d(B[W].object),delete B[W];delete H[M.id]}}function D(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:F,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:T}}function wf(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),t.update(d,n,u))}function o(l,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=d[g];t.update(m,n,1)}function c(l,d,u,f){if(u===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],d[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Af(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==qt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===is&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==un&&!D)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:T,maxVaryings:w,maxFragmentUniforms:S,vertexTextures:F,maxSamples:C}}function Cf(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Bn,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=d(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,h=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?d(null):l();else{const T=r?0:n,w=T*4;let S=h.clippingState||null;c.value=S,S=d(g,f,w,m);for(let F=0;F!==w;++F)S[F]=t[F];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,f,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const h=m+v*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(p===null||p.length<h)&&(p=new Float32Array(h));for(let w=0,S=m;w!==v;++w,S+=4)a.copy(u[w]).applyMatrix4(T,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Rf(i){let e=new WeakMap;function t(a,o){return o===Gr?a.mapping=Mi:o===Vr&&(a.mapping=Si),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gr||o===Vr)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new kh(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Vc extends zc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const mi=4,Eo=[.125,.215,.35,.446,.526,.582],Hn=20,vr=new Vc,To=new Xe;let xr=null,Mr=0,Sr=0,br=!1;const kn=(1+Math.sqrt(5))/2,hi=1/kn,wo=[new P(-kn,hi,0),new P(kn,hi,0),new P(-hi,0,kn),new P(hi,0,kn),new P(0,kn,-hi),new P(0,kn,hi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Ao{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){xr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Po(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ro(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xr,Mr,Sr),this._renderer.xr.enabled=br,e.scissorTest=!1,As(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mi||e.mapping===Si?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),br=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:is,format:qt,colorSpace:wi,depthBuffer:!1},s=Co(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Co(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pf(r)),this._blurMaterial=Lf(r,e,t)}return s}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,vr)}_sceneToCubeUV(e,t,n,s){const o=new It(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(To),d.toneMapping=An,d.autoClear=!1;const m=new Ws({name:"PMREM.Background",side:At,depthWrite:!1,depthTest:!1}),g=new Ne(new He,m);let v=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(To),v=!0);for(let h=0;h<6;h++){const T=h%3;T===0?(o.up.set(0,c[h],0),o.lookAt(l[h],0,0)):T===1?(o.up.set(0,0,c[h]),o.lookAt(0,l[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,l[h]));const w=this._cubeSize;As(s,T*w,h>2?w:0,w,w),d.setRenderTarget(s),v&&d.render(g,o),d.render(e,o)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Mi||e.mapping===Si;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Po()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ro());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;As(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,vr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wo[(s-r-1)%wo.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new Ne(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Hn-1),v=r/g,p=isFinite(r)?1+Math.floor(d*v):Hn;p>Hn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hn}`);const h=[];let T=0;for(let A=0;A<Hn;++A){const D=A/v,b=Math.exp(-D*D/2);h.push(b),A===0?T+=b:A<p&&(T+=2*b)}for(let A=0;A<h.length;A++)h[A]=h[A]/T;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;const S=this._sizeLods[s],F=3*S*(s>w-mi?s-w+mi:0),C=4*(this._cubeSize-S);As(t,F,C,3*S,2*S),c.setRenderTarget(t),c.render(u,vr)}}function Pf(i){const e=[],t=[],n=[];let s=i;const r=i-mi+1+Eo.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-mi?c=Eo[a-i+mi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),d=-l,u=1+l,f=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,g=6,v=3,p=2,h=1,T=new Float32Array(v*g*m),w=new Float32Array(p*g*m),S=new Float32Array(h*g*m);for(let C=0;C<m;C++){const A=C%3*2/3-1,D=C>2?0:-1,b=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];T.set(b,v*g*C),w.set(f,p*g*C);const M=[C,C,C,C,C,C];S.set(M,h*g*C)}const F=new Qt;F.setAttribute("position",new Jt(T,v)),F.setAttribute("uv",new Jt(w,p)),F.setAttribute("faceIndex",new Jt(S,h)),e.push(F),s>mi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Co(i,e,t){const n=new qn(i,e,t);return n.texture.mapping=Gs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lf(i,e,t){const n=new Float32Array(Hn),s=new P(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Hn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Da(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ro(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Da(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Po(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Da(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Da(){return`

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
	`}function Df(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Gr||c===Vr,d=c===Mi||c===Si;if(l||d){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ao(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const m=o.image;return l&&m&&m.height>0||d&&m&&s(m)?(t===null&&(t=new Ao(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function If(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Yi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Uf(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let p=0,h=v.length;p<h;p++)e.remove(v[p])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const m=u.morphAttributes;for(const g in m){const v=m[g];for(let p=0,h=v.length;p<h;p++)e.update(v[p],i.ARRAY_BUFFER)}}function l(u){const f=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const T=m.array;v=m.version;for(let w=0,S=T.length;w<S;w+=3){const F=T[w+0],C=T[w+1],A=T[w+2];f.push(F,C,C,A,A,F)}}else if(g!==void 0){const T=g.array;v=g.version;for(let w=0,S=T.length/3-1;w<S;w+=3){const F=w+0,C=w+1,A=w+2;f.push(F,C,C,A,A,F)}}else return;const p=new(Dc(f)?Bc:Oc)(f,1);p.version=v;const h=r.get(u);h&&e.remove(h),r.set(u,p)}function d(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Nf(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function l(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function d(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function u(f,m,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/a,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,g);let h=0;for(let T=0;T<g;T++)h+=m[T]*v[T];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Ff(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Of(i,e,t){const n=new WeakMap,s=new Qe;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let M=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],T=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),v===!0&&(S=2),p===!0&&(S=3);let F=o.attributes.position.count*S,C=1;F>e.maxTextureSize&&(C=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const A=new Float32Array(F*C*4*u),D=new Uc(A,F,C,u);D.type=un,D.needsUpdate=!0;const b=S*4;for(let R=0;R<u;R++){const H=h[R],B=T[R],W=w[R],K=F*C*4*R;for(let q=0;q<H.count;q++){const ee=q*b;g===!0&&(s.fromBufferAttribute(H,q),A[K+ee+0]=s.x,A[K+ee+1]=s.y,A[K+ee+2]=s.z,A[K+ee+3]=0),v===!0&&(s.fromBufferAttribute(B,q),A[K+ee+4]=s.x,A[K+ee+5]=s.y,A[K+ee+6]=s.z,A[K+ee+7]=0),p===!0&&(s.fromBufferAttribute(W,q),A[K+ee+8]=s.x,A[K+ee+9]=s.y,A[K+ee+10]=s.z,A[K+ee+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new qe(F,C)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Bf(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Wc extends Ct{constructor(e,t,n,s,r,a,o,c,l,d=_i){if(d!==_i&&d!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===_i&&(n=Xn),n===void 0&&d===yi&&(n=bi),super(null,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:$t,this.minFilter=c!==void 0?c:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Xc=new Ct,Lo=new Wc(1,1),qc=new Uc,$c=new yh,Yc=new Hc,Do=[],Io=[],Uo=new Float32Array(16),No=new Float32Array(9),Fo=new Float32Array(4);function Ri(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Do[s];if(r===void 0&&(r=new Float32Array(s),Do[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xs(i,e){let t=Io[e];t===void 0&&(t=new Int32Array(e),Io[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2fv(this.addr,e),pt(t,e)}}function Hf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ft(t,e))return;i.uniform3fv(this.addr,e),pt(t,e)}}function Gf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4fv(this.addr,e),pt(t,e)}}function Vf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;Fo.set(n),i.uniformMatrix2fv(this.addr,!1,Fo),pt(t,n)}}function Wf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;No.set(n),i.uniformMatrix3fv(this.addr,!1,No),pt(t,n)}}function Xf(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pt(t,e)}else{if(ft(t,n))return;Uo.set(n),i.uniformMatrix4fv(this.addr,!1,Uo),pt(t,n)}}function qf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $f(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2iv(this.addr,e),pt(t,e)}}function Yf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3iv(this.addr,e),pt(t,e)}}function jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4iv(this.addr,e),pt(t,e)}}function Kf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2uiv(this.addr,e),pt(t,e)}}function Jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3uiv(this.addr,e),pt(t,e)}}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4uiv(this.addr,e),pt(t,e)}}function ep(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lo.compareFunction=Lc,r=Lo):r=Xc,t.setTexture2D(e||r,s)}function tp(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$c,s)}function np(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Yc,s)}function ip(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qc,s)}function sp(i){switch(i){case 5126:return kf;case 35664:return zf;case 35665:return Hf;case 35666:return Gf;case 35674:return Vf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return qf;case 35667:case 35671:return $f;case 35668:case 35672:return Yf;case 35669:case 35673:return jf;case 5125:return Kf;case 36294:return Zf;case 36295:return Jf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}}function rp(i,e){i.uniform1fv(this.addr,e)}function ap(i,e){const t=Ri(e,this.size,2);i.uniform2fv(this.addr,t)}function op(i,e){const t=Ri(e,this.size,3);i.uniform3fv(this.addr,t)}function cp(i,e){const t=Ri(e,this.size,4);i.uniform4fv(this.addr,t)}function lp(i,e){const t=Ri(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hp(i,e){const t=Ri(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dp(i,e){const t=Ri(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function up(i,e){i.uniform1iv(this.addr,e)}function fp(i,e){i.uniform2iv(this.addr,e)}function pp(i,e){i.uniform3iv(this.addr,e)}function mp(i,e){i.uniform4iv(this.addr,e)}function gp(i,e){i.uniform1uiv(this.addr,e)}function _p(i,e){i.uniform2uiv(this.addr,e)}function vp(i,e){i.uniform3uiv(this.addr,e)}function xp(i,e){i.uniform4uiv(this.addr,e)}function Mp(i,e,t){const n=this.cache,s=e.length,r=Xs(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Xc,r[a])}function Sp(i,e,t){const n=this.cache,s=e.length,r=Xs(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$c,r[a])}function bp(i,e,t){const n=this.cache,s=e.length,r=Xs(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Yc,r[a])}function yp(i,e,t){const n=this.cache,s=e.length,r=Xs(t,s);ft(n,r)||(i.uniform1iv(this.addr,r),pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qc,r[a])}function Ep(i){switch(i){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return cp;case 35674:return lp;case 35675:return hp;case 35676:return dp;case 5124:case 35670:return up;case 35667:case 35671:return fp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return _p;case 36295:return vp;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return Mp;case 35679:case 36299:case 36307:return Sp;case 35680:case 36300:case 36308:case 36293:return bp;case 36289:case 36303:case 36311:case 36292:return yp}}class Tp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sp(t.type)}}class wp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ep(t.type)}}class Ap{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const yr=/(\w+)(\])?(\[|\.)?/g;function Oo(i,e){i.seq.push(e),i.map[e.id]=e}function Cp(i,e,t){const n=i.name,s=n.length;for(yr.lastIndex=0;;){const r=yr.exec(n),a=yr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Oo(t,l===void 0?new Tp(o,i,e):new wp(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ap(o),Oo(t,u)),t=u}}}class Os{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Cp(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Bo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Rp=37297;let Pp=0;function Lp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ko=new De;function Dp(i){We._getMatrix(ko,We.workingColorSpace,i);const e=`mat3( ${ko.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case Vs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Lp(i.getShaderSource(e),a)}else return s}function Ip(i,e){const t=Dp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Up(i,e){let t;switch(e){case Nl:t="Linear";break;case Fl:t="Reinhard";break;case Ol:t="Cineon";break;case Bl:t="ACESFilmic";break;case zl:t="AgX";break;case Hl:t="Neutral";break;case kl:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cs=new P;function Np(){We.getLuminanceCoefficients(Cs);const i=Cs.x.toFixed(4),e=Cs.y.toFixed(4),t=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ji).join(`
`)}function Op(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ji(i){return i!==""}function Ho(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Go(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kp=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(i){return i.replace(kp,Hp)}const zp=new Map;function Hp(i,e){let t=Ue[e];if(t===void 0){const n=zp.get(e);if(n!==void 0)t=Ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return va(t)}const Gp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vo(i){return i.replace(Gp,Vp)}function Vp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wo(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Wp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ln&&(e="SHADOWMAP_TYPE_VSM"),e}function Xp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mi:case Si:e="ENVMAP_TYPE_CUBE";break;case Gs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Si:e="ENVMAP_MODE_REFRACTION";break}return e}function $p(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vc:e="ENVMAP_BLENDING_MULTIPLY";break;case Il:e="ENVMAP_BLENDING_MIX";break;case Ul:e="ENVMAP_BLENDING_ADD";break}return e}function Yp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Wp(t),l=Xp(t),d=qp(t),u=$p(t),f=Yp(t),m=Fp(t),g=Op(r),v=s.createProgram();let p,h,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ji).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ji).join(`
`),h.length>0&&(h+=`
`)):(p=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ji).join(`
`),h=[Wo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?Ue.tonemapping_pars_fragment:"",t.toneMapping!==An?Up("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Ip("linearToOutputTexel",t.outputColorSpace),Np(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ji).join(`
`)),a=va(a),a=Ho(a,t),a=Go(a,t),o=va(o),o=Ho(o,t),o=Go(o,t),a=Vo(a),o=Vo(o),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===eo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const w=T+p+a,S=T+h+o,F=Bo(s,s.VERTEX_SHADER,w),C=Bo(s,s.FRAGMENT_SHADER,S);s.attachShader(v,F),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(F).trim(),W=s.getShaderInfoLog(C).trim();let K=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,F,C);else{const ee=zo(s,F,"vertex"),V=zo(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ee+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||W==="")&&(q=!1);q&&(R.diagnostics={runnable:K,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:W,prefix:h}})}s.deleteShader(F),s.deleteShader(C),D=new Os(s,v),b=Bp(s,v)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Rp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pp++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=F,this.fragmentShader=C,this}let Kp=0;class Zp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Jp(e),t.set(e,n)),n}}class Jp{constructor(e){this.id=Kp++,this.code=e,this.usedTimes=0}}function Qp(i,e,t,n,s,r,a){const o=new Pa,c=new Zp,l=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,R,H,B){const W=H.fog,K=B.geometry,q=b.isMeshStandardMaterial?H.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||q),V=ee&&ee.mapping===Gs?ee.image.height:null,ae=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,be=ue!==void 0?ue.length:0;let Fe=0;K.morphAttributes.position!==void 0&&(Fe=1),K.morphAttributes.normal!==void 0&&(Fe=2),K.morphAttributes.color!==void 0&&(Fe=3);let et,j,ie,xe;if(ae){const Ke=Kt[ae];et=Ke.vertexShader,j=Ke.fragmentShader}else et=b.vertexShader,j=b.fragmentShader,c.update(b),ie=c.getVertexShaderID(b),xe=c.getFragmentShaderID(b);const oe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Re=B.isInstancedMesh===!0,Oe=B.isBatchedMesh===!0,ct=!!b.map,Ge=!!b.matcap,ht=!!ee,N=!!b.aoMap,Nt=!!b.lightMap,Be=!!b.bumpMap,ke=!!b.normalMap,Ee=!!b.displacementMap,it=!!b.emissiveMap,ye=!!b.metalnessMap,y=!!b.roughnessMap,_=b.anisotropy>0,O=b.clearcoat>0,Z=b.dispersion>0,Q=b.iridescence>0,$=b.sheen>0,Me=b.transmission>0,ce=_&&!!b.anisotropyMap,fe=O&&!!b.clearcoatMap,Ve=O&&!!b.clearcoatNormalMap,te=O&&!!b.clearcoatRoughnessMap,pe=Q&&!!b.iridescenceMap,Te=Q&&!!b.iridescenceThicknessMap,Ae=$&&!!b.sheenColorMap,me=$&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Ie=!!b.specularColorMap,tt=!!b.specularIntensityMap,L=Me&&!!b.transmissionMap,re=Me&&!!b.thicknessMap,G=!!b.gradientMap,J=!!b.alphaMap,de=b.alphaTest>0,le=!!b.alphaHash,Pe=!!b.extensions;let lt=An;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(lt=i.toneMapping);const _t={shaderID:ae,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:j,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:xe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Oe,batchingColor:Oe&&B._colorsTexture!==null,instancing:Re,instancingColor:Re&&B.instanceColor!==null,instancingMorph:Re&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:wi,alphaToCoverage:!!b.alphaToCoverage,map:ct,matcap:Ge,envMap:ht,envMapMode:ht&&ee.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:Nt,bumpMap:Be,normalMap:ke,displacementMap:f&&Ee,emissiveMap:it,normalMapObjectSpace:ke&&b.normalMapType===Xl,normalMapTangentSpace:ke&&b.normalMapType===Pc,metalnessMap:ye,roughnessMap:y,anisotropy:_,anisotropyMap:ce,clearcoat:O,clearcoatMap:fe,clearcoatNormalMap:Ve,clearcoatRoughnessMap:te,dispersion:Z,iridescence:Q,iridescenceMap:pe,iridescenceThicknessMap:Te,sheen:$,sheenColorMap:Ae,sheenRoughnessMap:me,specularMap:ze,specularColorMap:Ie,specularIntensityMap:tt,transmission:Me,transmissionMap:L,thicknessMap:re,gradientMap:G,opaque:b.transparent===!1&&b.blending===gi&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:de,alphaHash:le,combine:b.combine,mapUv:ct&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:Nt&&v(b.lightMap.channel),bumpMapUv:Be&&v(b.bumpMap.channel),normalMapUv:ke&&v(b.normalMap.channel),displacementMapUv:Ee&&v(b.displacementMap.channel),emissiveMapUv:it&&v(b.emissiveMap.channel),metalnessMapUv:ye&&v(b.metalnessMap.channel),roughnessMapUv:y&&v(b.roughnessMap.channel),anisotropyMapUv:ce&&v(b.anisotropyMap.channel),clearcoatMapUv:fe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(b.sheenRoughnessMap.channel),specularMapUv:ze&&v(b.specularMap.channel),specularColorMapUv:Ie&&v(b.specularColorMap.channel),specularIntensityMapUv:tt&&v(b.specularIntensityMap.channel),transmissionMapUv:L&&v(b.transmissionMap.channel),thicknessMapUv:re&&v(b.thicknessMap.channel),alphaMapUv:J&&v(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ke||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(ct||J),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:we,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ct&&b.map.isVideoTexture===!0&&We.getTransfer(b.map.colorSpace)===Je,decodeVideoTextureEmissive:it&&b.emissiveMap.isVideoTexture===!0&&We.getTransfer(b.emissiveMap.colorSpace)===Je,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===hn,flipSided:b.side===At,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function h(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(T(M,b),w(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function w(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function S(b){const M=g[b.type];let R;if(M){const H=Kt[M];R=Nh.clone(H.uniforms)}else R=b.uniforms;return R}function F(b,M){let R;for(let H=0,B=d.length;H<B;H++){const W=d[H];if(W.cacheKey===M){R=W,++R.usedTimes;break}}return R===void 0&&(R=new jp(i,M,b,r),d.push(R)),R}function C(b){if(--b.usedTimes===0){const M=d.indexOf(b);d[M]=d[d.length-1],d.pop(),b.destroy()}}function A(b){c.remove(b)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:S,acquireProgram:F,releaseProgram:C,releaseShaderCache:A,programs:d,dispose:D}}function em(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xo(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qo(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,g,v,p){let h=i[e];return h===void 0?(h={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[e]=h):(h.id=u.id,h.object=u,h.geometry=f,h.material=m,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=v,h.group=p),e++,h}function o(u,f,m,g,v,p){const h=a(u,f,m,g,v,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(u,f,m,g,v,p){const h=a(u,f,m,g,v,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function l(u,f){t.length>1&&t.sort(u||tm),n.length>1&&n.sort(f||Xo),s.length>1&&s.sort(f||Xo)}function d(){for(let u=e,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function nm(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new qo,i.set(n,[a])):s>=r.length?(a=new qo,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function im(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Xe};break;case"SpotLight":t={position:new P,direction:new P,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function sm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let rm=0;function am(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function om(i){const e=new im,t=sm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new ot,a=new ot;function o(l){let d=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,T=0,w=0,S=0,F=0,C=0,A=0;l.sort(am);for(let b=0,M=l.length;b<M;b++){const R=l[b],H=R.color,B=R.intensity,W=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=H.r*B,u+=H.g*B,f+=H.b*B;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],B);A++}else if(R.isDirectionalLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const ee=R.shadow,V=t.get(R);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=R.shadow.matrix,T++}n.directional[m]=q,m++}else if(R.isSpotLight){const q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(H).multiplyScalar(B),q.distance=W,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[v]=q;const ee=R.shadow;if(R.map&&(n.spotLightMap[F]=R.map,F++,ee.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[v]=ee.matrix,R.castShadow){const V=t.get(R);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=K,S++}v++}else if(R.isRectAreaLight){const q=e.get(R);q.color.copy(H).multiplyScalar(B),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=q,p++}else if(R.isPointLight){const q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const ee=R.shadow,V=t.get(R);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,V.shadowCameraNear=ee.camera.near,V.shadowCameraFar=ee.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=q,g++}else if(R.isHemisphereLight){const q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(B),q.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[h]=q,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==p||D.hemiLength!==h||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==S||D.numSpotMaps!==F||D.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=S+F-C,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=p,D.hemiLength=h,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=S,D.numSpotMaps=F,D.numLightProbes=A,n.version=rm++)}function c(l,d){let u=0,f=0,m=0,g=0,v=0;const p=d.matrixWorldInverse;for(let h=0,T=l.length;h<T;h++){const w=l[h];if(w.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),u++}else if(w.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(w.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(w.matrixWorld),S.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(w.matrixWorld),S.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function $o(i){const e=new om(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function cm(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new $o(i),e.set(s,[o])):r>=a.length?(o=new $o(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class lm extends rs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hm extends rs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const dm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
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
}`;function fm(i,e,t){let n=new La;const s=new qe,r=new qe,a=new Qe,o=new lm({depthPacking:Wl}),c=new hm,l={},d=t.maxTextureSize,u={[Cn]:At,[At]:Cn,[hn]:hn},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:dm,fragmentShader:um}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Qt;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ne(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let h=this.type;this.render=function(C,A,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(wn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=h!==ln&&this.type===ln,W=h===ln&&this.type!==ln;for(let K=0,q=C.length;K<q;K++){const ee=C[K],V=ee.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ae=V.getFrameExtents();if(s.multiply(ae),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ae.x),s.x=r.x*ae.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ae.y),s.y=r.y*ae.y,V.mapSize.y=r.y)),V.map===null||B===!0||W===!0){const be=this.type!==ln?{minFilter:$t,magFilter:$t}:{};V.map!==null&&V.map.dispose(),V.map=new qn(s.x,s.y,be),V.map.texture.name=ee.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ue=V.getViewportCount();for(let be=0;be<ue;be++){const Fe=V.getViewport(be);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),H.viewport(a),V.updateMatrices(ee,be),n=V.getFrustum(),S(A,D,V.camera,ee,this.type)}V.isPointLightShadow!==!0&&this.type===ln&&T(V,D),V.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(b,M,R)};function T(C,A){const D=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new qn(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(A,null,D,f,v,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(A,null,D,m,v,null)}function w(C,A,D,b){let M=null;const R=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=D.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const H=M.uuid,B=A.uuid;let W=l[H];W===void 0&&(W={},l[H]=W);let K=W[B];K===void 0&&(K=M.clone(),W[B]=K,A.addEventListener("dispose",F)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,b===ln?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const H=i.properties.get(M);H.light=D}return M}function S(C,A,D,b,M){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ln)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const B=e.update(C),W=C.material;if(Array.isArray(W)){const K=B.groups;for(let q=0,ee=K.length;q<ee;q++){const V=K[q],ae=W[V.materialIndex];if(ae&&ae.visible){const ue=w(C,ae,b,M);C.onBeforeShadow(i,C,A,D,B,ue,V),i.renderBufferDirect(D,null,B,ue,C,V),C.onAfterShadow(i,C,A,D,B,ue,V)}}}else if(W.visible){const K=w(C,W,b,M);C.onBeforeShadow(i,C,A,D,B,K,null),i.renderBufferDirect(D,null,B,K,C,null),C.onAfterShadow(i,C,A,D,B,K,null)}}const H=C.children;for(let B=0,W=H.length;B<W;B++)S(H[B],A,D,b,M)}function F(C){C.target.removeEventListener("dispose",F);for(const D in l){const b=l[D],M=C.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const pm={[Nr]:Fr,[Or]:zr,[Br]:Hr,[xi]:kr,[Fr]:Nr,[zr]:Or,[Hr]:Br,[kr]:xi};function mm(i,e){function t(){let L=!1;const re=new Qe;let G=null;const J=new Qe(0,0,0,0);return{setMask:function(de){G!==de&&!L&&(i.colorMask(de,de,de,de),G=de)},setLocked:function(de){L=de},setClear:function(de,le,Pe,lt,_t){_t===!0&&(de*=lt,le*=lt,Pe*=lt),re.set(de,le,Pe,lt),J.equals(re)===!1&&(i.clearColor(de,le,Pe,lt),J.copy(re))},reset:function(){L=!1,G=null,J.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,G=null,J=null,de=null;return{setReversed:function(le){if(re!==le){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);const lt=de;de=null,this.setClear(lt)}re=le},getReversed:function(){return re},setTest:function(le){le?oe(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(le){G!==le&&!L&&(i.depthMask(le),G=le)},setFunc:function(le){if(re&&(le=pm[le]),J!==le){switch(le){case Nr:i.depthFunc(i.NEVER);break;case Fr:i.depthFunc(i.ALWAYS);break;case Or:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case Br:i.depthFunc(i.EQUAL);break;case kr:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=le}},setLocked:function(le){L=le},setClear:function(le){de!==le&&(re&&(le=1-le),i.clearDepth(le),de=le)},reset:function(){L=!1,G=null,J=null,de=null,re=!1}}}function s(){let L=!1,re=null,G=null,J=null,de=null,le=null,Pe=null,lt=null,_t=null;return{setTest:function(Ke){L||(Ke?oe(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ke){re!==Ke&&!L&&(i.stencilMask(Ke),re=Ke)},setFunc:function(Ke,kt,en){(G!==Ke||J!==kt||de!==en)&&(i.stencilFunc(Ke,kt,en),G=Ke,J=kt,de=en)},setOp:function(Ke,kt,en){(le!==Ke||Pe!==kt||lt!==en)&&(i.stencilOp(Ke,kt,en),le=Ke,Pe=kt,lt=en)},setLocked:function(Ke){L=Ke},setClear:function(Ke){_t!==Ke&&(i.clearStencil(Ke),_t=Ke)},reset:function(){L=!1,re=null,G=null,J=null,de=null,le=null,Pe=null,lt=null,_t=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let d={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,T=null,w=null,S=null,F=null,C=null,A=new Xe(0,0,0),D=0,b=!1,M=null,R=null,H=null,B=null,W=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ee=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=ee>=1):V.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=ee>=2);let ae=null,ue={};const be=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),et=new Qe().fromArray(be),j=new Qe().fromArray(Fe);function ie(L,re,G,J){const de=new Uint8Array(4),le=i.createTexture();i.bindTexture(L,le),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<G;Pe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(re+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return le}const xe={};xe[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(xi),Be(!1),ke(Ya),oe(i.CULL_FACE),N(wn);function oe(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function we(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Re(L,re){return u[L]!==re?(i.bindFramebuffer(L,re),u[L]=re,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Oe(L,re){let G=m,J=!1;if(L){G=f.get(re),G===void 0&&(G=[],f.set(re,G));const de=L.textures;if(G.length!==de.length||G[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Pe=de.length;le<Pe;le++)G[le]=i.COLOR_ATTACHMENT0+le;G.length=de.length,J=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,J=!0);J&&i.drawBuffers(G)}function ct(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const Ge={[zn]:i.FUNC_ADD,[gl]:i.FUNC_SUBTRACT,[_l]:i.FUNC_REVERSE_SUBTRACT};Ge[vl]=i.MIN,Ge[xl]=i.MAX;const ht={[Ml]:i.ZERO,[Sl]:i.ONE,[bl]:i.SRC_COLOR,[Ir]:i.SRC_ALPHA,[Cl]:i.SRC_ALPHA_SATURATE,[wl]:i.DST_COLOR,[El]:i.DST_ALPHA,[yl]:i.ONE_MINUS_SRC_COLOR,[Ur]:i.ONE_MINUS_SRC_ALPHA,[Al]:i.ONE_MINUS_DST_COLOR,[Tl]:i.ONE_MINUS_DST_ALPHA,[Rl]:i.CONSTANT_COLOR,[Pl]:i.ONE_MINUS_CONSTANT_COLOR,[Ll]:i.CONSTANT_ALPHA,[Dl]:i.ONE_MINUS_CONSTANT_ALPHA};function N(L,re,G,J,de,le,Pe,lt,_t,Ke){if(L===wn){v===!0&&(we(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),L!==ml){if(L!==p||Ke!==b){if((h!==zn||S!==zn)&&(i.blendEquation(i.FUNC_ADD),h=zn,S=zn),Ke)switch(L){case gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.ONE,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Za:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ka:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Za:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,w=null,F=null,C=null,A.set(0,0,0),D=0,p=L,b=Ke}return}de=de||re,le=le||G,Pe=Pe||J,(re!==h||de!==S)&&(i.blendEquationSeparate(Ge[re],Ge[de]),h=re,S=de),(G!==T||J!==w||le!==F||Pe!==C)&&(i.blendFuncSeparate(ht[G],ht[J],ht[le],ht[Pe]),T=G,w=J,F=le,C=Pe),(lt.equals(A)===!1||_t!==D)&&(i.blendColor(lt.r,lt.g,lt.b,_t),A.copy(lt),D=_t),p=L,b=!1}function Nt(L,re){L.side===hn?we(i.CULL_FACE):oe(i.CULL_FACE);let G=L.side===At;re&&(G=!G),Be(G),L.blending===gi&&L.transparent===!1?N(wn):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(L){M!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),M=L)}function ke(L){L!==ul?(oe(i.CULL_FACE),L!==R&&(L===Ya?i.cullFace(i.BACK):L===fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),R=L}function Ee(L){L!==H&&(q&&i.lineWidth(L),H=L)}function it(L,re,G){L?(oe(i.POLYGON_OFFSET_FILL),(B!==re||W!==G)&&(i.polygonOffset(re,G),B=re,W=G)):we(i.POLYGON_OFFSET_FILL)}function ye(L){L?oe(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function y(L){L===void 0&&(L=i.TEXTURE0+K-1),ae!==L&&(i.activeTexture(L),ae=L)}function _(L,re,G){G===void 0&&(ae===null?G=i.TEXTURE0+K-1:G=ae);let J=ue[G];J===void 0&&(J={type:void 0,texture:void 0},ue[G]=J),(J.type!==L||J.texture!==re)&&(ae!==G&&(i.activeTexture(G),ae=G),i.bindTexture(L,re||xe[L]),J.type=L,J.texture=re)}function O(){const L=ue[ae];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(L){et.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function me(L){j.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),j.copy(L))}function ze(L,re){let G=l.get(re);G===void 0&&(G=new WeakMap,l.set(re,G));let J=G.get(L);J===void 0&&(J=i.getUniformBlockIndex(re,L.name),G.set(L,J))}function Ie(L,re){const J=l.get(re).get(L);c.get(re)!==J&&(i.uniformBlockBinding(re,J,L.__bindingPointIndex),c.set(re,J))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ae=null,ue={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,h=null,T=null,w=null,S=null,F=null,C=null,A=new Xe(0,0,0),D=0,b=!1,M=null,R=null,H=null,B=null,W=null,et.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:we,bindFramebuffer:Re,drawBuffers:Oe,useProgram:ct,setBlending:N,setMaterial:Nt,setFlipSided:Be,setCullFace:ke,setLineWidth:Ee,setPolygonOffset:it,setScissorTest:ye,activeTexture:y,bindTexture:_,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:pe,texImage3D:Te,updateUBOMapping:ze,uniformBlockBinding:Ie,texStorage2D:Ve,texStorage3D:te,texSubImage2D:$,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:fe,scissor:Ae,viewport:me,reset:tt}}function Yo(i,e,t,n){const s=gm(n);switch(t){case yc:return i*e;case Tc:return i*e;case wc:return i*e*2;case Ac:return i*e/s.components*s.byteLength;case Ta:return i*e/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case Ec:return i*e*3/s.components*s.byteLength;case qt:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case Ds:case Is:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Us:case Ns:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:case jr:return Math.max(i,16)*Math.max(e,8)/4;case qr:case Yr:return Math.max(i,8)*Math.max(e,8)/2;case Kr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ea:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ta:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ia:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ra:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ca:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case la:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ha:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case da:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ua:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fs:case fa:case pa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rc:case ma:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ga:case _a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(i){switch(i){case mn:case Mc:return{byteLength:1,components:1};case Qi:case Sc:case is:return{byteLength:2,components:1};case ya:case Ea:return{byteLength:2,components:4};case Xn:case ba:case un:return{byteLength:4,components:1};case bc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _m(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,d=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return m?new OffscreenCanvas(y,_):zs("canvas")}function v(y,_,O){let Z=1;const Q=ye(y);if((Q.width>O||Q.height>O)&&(Z=O/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const $=Math.floor(Z*Q.width),Me=Math.floor(Z*Q.height);u===void 0&&(u=g($,Me));const ce=_?g($,Me):u;return ce.width=$,ce.height=Me,ce.getContext("2d").drawImage(y,0,0,$,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Me+")."),ce}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),y;return y}function p(y){return y.generateMipmaps}function h(y){i.generateMipmap(y)}function T(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(y,_,O,Z,Q=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let $=_;if(_===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),_===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),_===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),_===i.RGBA){const Me=Q?Vs:We.getTransfer(Z);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Me===Je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function S(y,_){let O;return y?_===null||_===Xn||_===bi?O=i.DEPTH24_STENCIL8:_===un?O=i.DEPTH32F_STENCIL8:_===Qi&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xn||_===bi?O=i.DEPTH_COMPONENT24:_===un?O=i.DEPTH_COMPONENT32F:_===Qi&&(O=i.DEPTH_COMPONENT16),O}function F(y,_){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==$t&&y.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function C(y){const _=y.target;_.removeEventListener("dispose",C),D(_),_.isVideoTexture&&d.delete(_)}function A(y){const _=y.target;_.removeEventListener("dispose",A),M(_)}function D(y){const _=n.get(y);if(_.__webglInit===void 0)return;const O=y.source,Z=f.get(O);if(Z){const Q=Z[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(y),Object.keys(Z).length===0&&f.delete(O)}n.remove(y)}function b(y){const _=n.get(y);i.deleteTexture(_.__webglTexture);const O=y.source,Z=f.get(O);delete Z[_.__cacheKey],a.memory.textures--}function M(y){const _=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let Q=0;Q<_.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[Z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const O=y.textures;for(let Z=0,Q=O.length;Z<Q;Z++){const $=n.get(O[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(y)}let R=0;function H(){R=0}function B(){const y=R;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),R+=1,y}function W(y){const _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function K(y,_){const O=n.get(y);if(y.isVideoTexture&&Ee(y),y.isRenderTargetTexture===!1&&y.version>0&&O.__version!==y.version){const Z=y.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,y,_);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function q(y,_){const O=n.get(y);if(y.version>0&&O.__version!==y.version){j(O,y,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function ee(y,_){const O=n.get(y);if(y.version>0&&O.__version!==y.version){j(O,y,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function V(y,_){const O=n.get(y);if(y.version>0&&O.__version!==y.version){ie(O,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}const ae={[Wr]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},ue={[$t]:i.NEAREST,[Gl]:i.NEAREST_MIPMAP_NEAREST,[cs]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Zs]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},be={[ql]:i.NEVER,[Jl]:i.ALWAYS,[$l]:i.LESS,[Lc]:i.LEQUAL,[Yl]:i.EQUAL,[Zl]:i.GEQUAL,[jl]:i.GREATER,[Kl]:i.NOTEQUAL};function Fe(y,_){if(_.type===un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===Zs||_.magFilter===cs||_.magFilter===Vn||_.minFilter===Zt||_.minFilter===Zs||_.minFilter===cs||_.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,ae[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ae[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ae[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ue[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ue[_.minFilter]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$t||_.minFilter!==cs&&_.minFilter!==Vn||_.type===un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function et(y,_){let O=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",C));const Z=_.source;let Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));const $=W(_);if($!==y.__cacheKey){Q[$]===void 0&&(Q[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[$].usedTimes++;const Me=Q[y.__cacheKey];Me!==void 0&&(Q[y.__cacheKey].usedTimes--,Me.usedTimes===0&&b(_)),y.__cacheKey=$,y.__webglTexture=Q[$].texture}return O}function j(y,_,O){let Z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=i.TEXTURE_3D);const Q=et(y,_),$=_.source;t.bindTexture(Z,y.__webglTexture,i.TEXTURE0+O);const Me=n.get($);if($.version!==Me.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);const ce=We.getPrimaries(We.workingColorSpace),fe=_.colorSpace===Tn?null:We.getPrimaries(_.colorSpace),Ve=_.colorSpace===Tn||ce===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let te=v(_.image,!1,s.maxTextureSize);te=it(_,te);const pe=r.convert(_.format,_.colorSpace),Te=r.convert(_.type);let Ae=w(_.internalFormat,pe,Te,_.colorSpace,_.isVideoTexture);Fe(Z,_);let me;const ze=_.mipmaps,Ie=_.isVideoTexture!==!0,tt=Me.__version===void 0||Q===!0,L=$.dataReady,re=F(_,te);if(_.isDepthTexture)Ae=S(_.format===yi,_.type),tt&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,Ae,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ae,te.width,te.height,0,pe,Te,null));else if(_.isDataTexture)if(ze.length>0){Ie&&tt&&t.texStorage2D(i.TEXTURE_2D,re,Ae,ze[0].width,ze[0].height);for(let G=0,J=ze.length;G<J;G++)me=ze[G],Ie?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,Te,me.data):t.texImage2D(i.TEXTURE_2D,G,Ae,me.width,me.height,0,pe,Te,me.data);_.generateMipmaps=!1}else Ie?(tt&&t.texStorage2D(i.TEXTURE_2D,re,Ae,te.width,te.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,pe,Te,te.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,te.width,te.height,0,pe,Te,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ie&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Ae,ze[0].width,ze[0].height,te.depth);for(let G=0,J=ze.length;G<J;G++)if(me=ze[G],_.format!==qt)if(pe!==null)if(Ie){if(L)if(_.layerUpdates.size>0){const de=Yo(me.width,me.height,_.format,_.type);for(const le of _.layerUpdates){const Pe=me.data.subarray(le*de/me.data.BYTES_PER_ELEMENT,(le+1)*de/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,le,me.width,me.height,1,pe,Pe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,te.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Ae,me.width,me.height,te.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,te.depth,pe,Te,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Ae,me.width,me.height,te.depth,0,pe,Te,me.data)}else{Ie&&tt&&t.texStorage2D(i.TEXTURE_2D,re,Ae,ze[0].width,ze[0].height);for(let G=0,J=ze.length;G<J;G++)me=ze[G],_.format!==qt?pe!==null?Ie?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Ae,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,Te,me.data):t.texImage2D(i.TEXTURE_2D,G,Ae,me.width,me.height,0,pe,Te,me.data)}else if(_.isDataArrayTexture)if(Ie){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,Ae,te.width,te.height,te.depth),L)if(_.layerUpdates.size>0){const G=Yo(te.width,te.height,_.format,_.type);for(const J of _.layerUpdates){const de=te.data.subarray(J*G/te.data.BYTES_PER_ELEMENT,(J+1)*G/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,te.width,te.height,1,pe,Te,de)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,Te,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,te.width,te.height,te.depth,0,pe,Te,te.data);else if(_.isData3DTexture)Ie?(tt&&t.texStorage3D(i.TEXTURE_3D,re,Ae,te.width,te.height,te.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,Te,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,te.width,te.height,te.depth,0,pe,Te,te.data);else if(_.isFramebufferTexture){if(tt)if(Ie)t.texStorage2D(i.TEXTURE_2D,re,Ae,te.width,te.height);else{let G=te.width,J=te.height;for(let de=0;de<re;de++)t.texImage2D(i.TEXTURE_2D,de,Ae,G,J,0,pe,Te,null),G>>=1,J>>=1}}else if(ze.length>0){if(Ie&&tt){const G=ye(ze[0]);t.texStorage2D(i.TEXTURE_2D,re,Ae,G.width,G.height)}for(let G=0,J=ze.length;G<J;G++)me=ze[G],Ie?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,pe,Te,me):t.texImage2D(i.TEXTURE_2D,G,Ae,pe,Te,me);_.generateMipmaps=!1}else if(Ie){if(tt){const G=ye(te);t.texStorage2D(i.TEXTURE_2D,re,Ae,G.width,G.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Te,te)}else t.texImage2D(i.TEXTURE_2D,0,Ae,pe,Te,te);p(_)&&h(Z),Me.__version=$.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function ie(y,_,O){if(_.image.length!==6)return;const Z=et(y,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+O);const $=n.get(Q);if(Q.version!==$.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);const Me=We.getPrimaries(We.workingColorSpace),ce=_.colorSpace===Tn?null:We.getPrimaries(_.colorSpace),fe=_.colorSpace===Tn||Me===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ve=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!Ve&&!te?pe[J]=v(_.image[J],!0,s.maxCubemapSize):pe[J]=te?_.image[J].image:_.image[J],pe[J]=it(_,pe[J]);const Te=pe[0],Ae=r.convert(_.format,_.colorSpace),me=r.convert(_.type),ze=w(_.internalFormat,Ae,me,_.colorSpace),Ie=_.isVideoTexture!==!0,tt=$.__version===void 0||Z===!0,L=Q.dataReady;let re=F(_,Te);Fe(i.TEXTURE_CUBE_MAP,_);let G;if(Ve){Ie&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,ze,Te.width,Te.height);for(let J=0;J<6;J++){G=pe[J].mipmaps;for(let de=0;de<G.length;de++){const le=G[de];_.format!==qt?Ae!==null?Ie?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,le.width,le.height,Ae,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,ze,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,0,0,le.width,le.height,Ae,me,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de,ze,le.width,le.height,0,Ae,me,le.data)}}}else{if(G=_.mipmaps,Ie&&tt){G.length>0&&re++;const J=ye(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,ze,J.width,J.height)}for(let J=0;J<6;J++)if(te){Ie?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,Ae,me,pe[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ze,pe[J].width,pe[J].height,0,Ae,me,pe[J].data);for(let de=0;de<G.length;de++){const Pe=G[de].image[J].image;Ie?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Pe.width,Pe.height,Ae,me,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,ze,Pe.width,Pe.height,0,Ae,me,Pe.data)}}else{Ie?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,me,pe[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ze,Ae,me,pe[J]);for(let de=0;de<G.length;de++){const le=G[de];Ie?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,0,0,Ae,me,le.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,de+1,ze,Ae,me,le.image[J])}}}p(_)&&h(i.TEXTURE_CUBE_MAP),$.__version=Q.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function xe(y,_,O,Z,Q,$){const Me=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),fe=w(O.internalFormat,Me,ce,O.colorSpace),Ve=n.get(_),te=n.get(O);if(te.__renderTarget=_,!Ve.__hasExternalTextures){const pe=Math.max(1,_.width>>$),Te=Math.max(1,_.height>>$);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,fe,pe,Te,_.depth,0,Me,ce,null):t.texImage2D(Q,$,fe,pe,Te,0,Me,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),ke(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,te.__webglTexture,0,Be(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,te.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(y,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){const Z=_.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=S(_.stencilBuffer,Q),Me=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=Be(_);ke(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,$,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,$,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,$,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,y)}else{const Z=_.textures;for(let Q=0;Q<Z.length;Q++){const $=Z[Q],Me=r.convert($.format,$.colorSpace),ce=r.convert($.type),fe=w($.internalFormat,Me,ce,$.colorSpace),Ve=Be(_);O&&ke(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,fe,_.width,_.height):ke(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,fe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,fe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const Q=Z.__webglTexture,$=Be(_);if(_.depthTexture.format===_i)ke(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===yi)ke(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Re(y){const _=n.get(y),O=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){const Z=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=Z}if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");we(_.__webglFramebuffer,y)}else if(O){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=i.createRenderbuffer(),oe(_.__webglDepthbuffer[Z],y,!1);else{const Q=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),oe(_.__webglDepthbuffer,y,!1);else{const Z=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(y,_,O){const Z=n.get(y);_!==void 0&&xe(Z.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Re(y)}function ct(y){const _=y.texture,O=n.get(y),Z=n.get(_);y.addEventListener("dispose",A);const Q=y.textures,$=y.isWebGLCubeRenderTarget===!0,Me=Q.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=_.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let fe=0;fe<_.mipmaps.length;fe++)O.__webglFramebuffer[ce][fe]=i.createFramebuffer()}else O.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)O.__webglFramebuffer[ce]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ce=0,fe=Q.length;ce<fe;ce++){const Ve=n.get(Q[ce]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ke(y)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const fe=Q[ce];O.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);const Ve=r.convert(fe.format,fe.colorSpace),te=r.convert(fe.type),pe=w(fe.internalFormat,Ve,te,fe.colorSpace,y.isXRRenderTarget===!0),Te=Be(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,pe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)xe(O.__webglFramebuffer[ce][fe],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else xe(O.__webglFramebuffer[ce],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);p(_)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,fe=Q.length;ce<fe;ce++){const Ve=Q[ce],te=n.get(Ve);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),Fe(i.TEXTURE_2D,Ve),xe(O.__webglFramebuffer,y,Ve,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),p(Ve)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(ce=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Z.__webglTexture),Fe(ce,_),_.mipmaps&&_.mipmaps.length>0)for(let fe=0;fe<_.mipmaps.length;fe++)xe(O.__webglFramebuffer[fe],y,_,i.COLOR_ATTACHMENT0,ce,fe);else xe(O.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,ce,0);p(_)&&h(ce),t.unbindTexture()}y.depthBuffer&&Re(y)}function Ge(y){const _=y.textures;for(let O=0,Z=_.length;O<Z;O++){const Q=_[O];if(p(Q)){const $=T(y),Me=n.get(Q).__webglTexture;t.bindTexture($,Me),h($),t.unbindTexture()}}}const ht=[],N=[];function Nt(y){if(y.samples>0){if(ke(y)===!1){const _=y.textures,O=y.width,Z=y.height;let Q=i.COLOR_BUFFER_BIT;const $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(y),ce=_.length>1;if(ce)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);const Ve=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,Q,i.NEAREST),c===!0&&(ht.length=0,N.length=0,ht.push(i.COLOR_ATTACHMENT0+fe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ht.push($),N.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Me.__webglColorRenderbuffer[fe]);const Ve=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){const _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Be(y){return Math.min(s.maxSamples,y.samples)}function ke(y){const _=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ee(y){const _=a.render.frame;d.get(y)!==_&&(d.set(y,_),y.update())}function it(y,_){const O=y.colorSpace,Z=y.format,Q=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||O!==wi&&O!==Tn&&(We.getTransfer(O)===Je?(Z!==qt||Q!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function ye(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=V,this.rebindTextures=Oe,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ke}function vm(i,e){function t(n,s=Tn){let r;const a=We.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Qi)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===yc)return i.ALPHA;if(n===Ec)return i.RGB;if(n===qt)return i.RGBA;if(n===Tc)return i.LUMINANCE;if(n===wc)return i.LUMINANCE_ALPHA;if(n===_i)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Ta)return i.RED_INTEGER;if(n===Cc)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Ds||n===Is||n===Us||n===Ns)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qr||n===$r||n===Yr||n===jr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===Zr||n===Jr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===Zr)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===ca||n===la||n===ha||n===da||n===ua)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qr)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ea)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ta)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ra)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===aa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ca)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===la)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===da)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ua)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fs||n===fa||n===pa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fs)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rc||n===ma||n===ga||n===_a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class xm extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ut extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mm={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),h=this._getHandJoint(l,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=d.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bm=`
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

}`;class ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ct,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Rn({vertexShader:Sm,fragmentShader:bm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Em extends $n{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,u=null,f=null,m=null,g=null;const v=new ym,p=t.getContextAttributes();let h=null,T=null;const w=[],S=[],F=new qe;let C=null;const A=new It;A.viewport=new Qe;const D=new It;D.viewport=new Qe;const b=[A,D],M=new xm;let R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=w[j];return ie===void 0&&(ie=new Er,w[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=w[j];return ie===void 0&&(ie=new Er,w[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=w[j];return ie===void 0&&(ie=new Er,w[j]=ie),ie.getHandSpace()};function B(j){const ie=S.indexOf(j.inputSource);if(ie===-1)return;const xe=w[ie];xe!==void 0&&(xe.update(j.inputSource,j.frame,l||a),xe.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let j=0;j<w.length;j++){const ie=S[j];ie!==null&&(S[j]=null,w[j].disconnect(ie))}R=null,H=null,v.reset(),e.setRenderTarget(h),m=null,f=null,u=null,s=null,T=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(F),s.renderState.layers===void 0){const ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new qn(m.framebufferWidth,m.framebufferHeight,{format:qt,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,xe=null,oe=null;p.depth&&(oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?yi:_i,xe=p.stencil?bi:Xn);const we={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(we),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new qn(f.textureWidth,f.textureHeight,{format:qt,type:mn,depthTexture:new Wc(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(j){for(let ie=0;ie<j.removed.length;ie++){const xe=j.removed[ie],oe=S.indexOf(xe);oe>=0&&(S[oe]=null,w[oe].disconnect(xe))}for(let ie=0;ie<j.added.length;ie++){const xe=j.added[ie];let oe=S.indexOf(xe);if(oe===-1){for(let Re=0;Re<w.length;Re++)if(Re>=S.length){S.push(xe),oe=Re;break}else if(S[Re]===null){S[Re]=xe,oe=Re;break}if(oe===-1)break}const we=w[oe];we&&we.connect(xe)}}const q=new P,ee=new P;function V(j,ie,xe){q.setFromMatrixPosition(ie.matrixWorld),ee.setFromMatrixPosition(xe.matrixWorld);const oe=q.distanceTo(ee),we=ie.projectionMatrix.elements,Re=xe.projectionMatrix.elements,Oe=we[14]/(we[10]-1),ct=we[14]/(we[10]+1),Ge=(we[9]+1)/we[5],ht=(we[9]-1)/we[5],N=(we[8]-1)/we[0],Nt=(Re[8]+1)/Re[0],Be=Oe*N,ke=Oe*Nt,Ee=oe/(-N+Nt),it=Ee*-N;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(it),j.translateZ(Ee),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),we[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const ye=Oe+Ee,y=ct+Ee,_=Be-it,O=ke+(oe-it),Z=Ge*ct/y*ye,Q=ht*ct/y*ye;j.projectionMatrix.makePerspective(_,O,Z,Q,ye,y),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ae(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,xe=j.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),M.near=D.near=A.near=ie,M.far=D.far=A.far=xe,(R!==M.near||H!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,H=M.far),A.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,M.layers.mask=A.layers.mask|D.layers.mask;const oe=j.parent,we=M.cameras;ae(M,oe);for(let Re=0;Re<we.length;Re++)ae(we[Re],oe);we.length===2?V(M,A,D):M.projectionMatrix.copy(A.projectionMatrix),ue(j,M,oe)};function ue(j,ie,xe){xe===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(xe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=es*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let be=null;function Fe(j,ie){if(d=ie.getViewerPose(l||a),g=ie,d!==null){const xe=d.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let oe=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,oe=!0);for(let Re=0;Re<xe.length;Re++){const Oe=xe[Re];let ct=null;if(m!==null)ct=m.getViewport(Oe);else{const ht=u.getViewSubImage(f,Oe);ct=ht.viewport,Re===0&&(e.setRenderTargetTextures(T,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(T))}let Ge=b[Re];Ge===void 0&&(Ge=new It,Ge.layers.enable(Re),Ge.viewport=new Qe,b[Re]=Ge),Ge.matrix.fromArray(Oe.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Oe.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(ct.x,ct.y,ct.width,ct.height),Re===0&&(M.matrix.copy(Ge.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),oe===!0&&M.cameras.push(Ge)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){const Re=u.getDepthInformation(xe[0]);Re&&Re.isValid&&Re.texture&&v.init(e,Re,s.renderState)}}for(let xe=0;xe<w.length;xe++){const oe=S[xe],we=w[xe];oe!==null&&we!==void 0&&we.update(oe,ie,l||a)}be&&be(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const et=new Gc;et.setAnimationLoop(Fe),this.setAnimationLoop=function(j){be=j},this.dispose=function(){}}}const On=new Yt,Tm=new ot;function wm(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,kc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,T,w,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,S)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),v(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,T,w):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===At&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===At&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const T=e.get(h),w=T.envMap,S=T.envMapRotation;w&&(p.envMap.value=w,On.copy(S),On.x*=-1,On.y*=-1,On.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),p.envMapRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(On)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,T,w){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*T,p.scale.value=w*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,T){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===At&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=T.texture,p.transmissionSamplerSize.value.set(T.width,T.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){const T=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(T.matrixWorld),p.nearDistance.value=T.shadow.camera.near,p.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Am(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,w){const S=w.program;n.uniformBlockBinding(T,S)}function l(T,w){let S=s[T.id];S===void 0&&(g(T),S=d(T),s[T.id]=S,T.addEventListener("dispose",p));const F=w.program;n.updateUBOMapping(T,F);const C=e.render.frame;r[T.id]!==C&&(f(T),r[T.id]=C)}function d(T){const w=u();T.__bindingPointIndex=w;const S=i.createBuffer(),F=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,F,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,S),S}function u(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const w=s[T.id],S=T.uniforms,F=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,A=S.length;C<A;C++){const D=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,M=D.length;b<M;b++){const R=D[b];if(m(R,C,b,F)===!0){const H=R.__offset,B=Array.isArray(R.value)?R.value:[R.value];let W=0;for(let K=0;K<B.length;K++){const q=B[K],ee=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,H+W,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,W),W+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,w,S,F){const C=T.value,A=w+"_"+S;if(F[A]===void 0)return typeof C=="number"||typeof C=="boolean"?F[A]=C:F[A]=C.clone(),!0;{const D=F[A];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return F[A]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(T){const w=T.uniforms;let S=0;const F=16;for(let A=0,D=w.length;A<D;A++){const b=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,R=b.length;M<R;M++){const H=b[M],B=Array.isArray(H.value)?H.value:[H.value];for(let W=0,K=B.length;W<K;W++){const q=B[W],ee=v(q),V=S%F,ae=V%ee.boundary,ue=V+ae;S+=ae,ue!==0&&F-ue<ee.storage&&(S+=F-ue),H.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=ee.storage}}}const C=S%F;return C>0&&(S+=F-C),T.__size=S,T.__cache={},this}function v(T){const w={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(w.boundary=4,w.storage=4):T.isVector2?(w.boundary=8,w.storage=8):T.isVector3||T.isColor?(w.boundary=16,w.storage=12):T.isVector4?(w.boundary=16,w.storage=16):T.isMatrix3?(w.boundary=48,w.storage=48):T.isMatrix4?(w.boundary=64,w.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),w}function p(T){const w=T.target;w.removeEventListener("dispose",p);const S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(const T in s)i.deleteBuffer(s[T]);a=[],s={},r={}}return{bind:c,update:l,dispose:h}}class Cm{constructor(e={}){const{canvas:t=mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,h=null;const T=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=An,this.toneMappingExposure=1;const S=this;let F=!1,C=0,A=0,D=null,b=-1,M=null;const R=new Qe,H=new Qe;let B=null;const W=new Xe(0);let K=0,q=t.width,ee=t.height,V=1,ae=null,ue=null;const be=new Qe(0,0,q,ee),Fe=new Qe(0,0,q,ee);let et=!1;const j=new La;let ie=!1,xe=!1;const oe=new ot,we=new ot,Re=new P,Oe=new Qe,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ht(){return D===null?V:1}let N=n;function Nt(x,I){return t.getContext(x,I)}try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sa}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",le,!1),N===null){const I="webgl2";if(N=Nt(I,x),N===null)throw Nt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Be,ke,Ee,it,ye,y,_,O,Z,Q,$,Me,ce,fe,Ve,te,pe,Te,Ae,me,ze,Ie,tt,L;function re(){Be=new If(N),Be.init(),Ie=new vm(N,Be),ke=new Af(N,Be,e,Ie),Ee=new mm(N,Be),ke.reverseDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),it=new Ff(N),ye=new em,y=new _m(N,Be,Ee,ye,ke,Ie,it),_=new Rf(S),O=new Df(S),Z=new Gh(N),tt=new Tf(N,Z),Q=new Uf(N,Z,it,tt),$=new Bf(N,Q,Z,it),Ae=new Of(N,ke,y),te=new Cf(ye),Me=new Qp(S,_,O,Be,ke,tt,te),ce=new wm(S,ye),fe=new nm,Ve=new cm(Be),Te=new Ef(S,_,O,Ee,$,m,c),pe=new fm(S,$,ke),L=new Am(N,it,ke,Ee),me=new wf(N,Be,it),ze=new Nf(N,Be,it),it.programs=Me.programs,S.capabilities=ke,S.extensions=Be,S.properties=ye,S.renderLists=fe,S.shadowMap=pe,S.state=Ee,S.info=it}re();const G=new Em(S,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const x=Be.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Be.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize(q,ee,!1))},this.getSize=function(x){return x.set(q,ee)},this.setSize=function(x,I,k=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=x,ee=I,t.width=Math.floor(x*V),t.height=Math.floor(I*V),k===!0&&(t.style.width=x+"px",t.style.height=I+"px"),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(q*V,ee*V).floor()},this.setDrawingBufferSize=function(x,I,k){q=x,ee=I,V=k,t.width=Math.floor(x*k),t.height=Math.floor(I*k),this.setViewport(0,0,x,I)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(be)},this.setViewport=function(x,I,k,z){x.isVector4?be.set(x.x,x.y,x.z,x.w):be.set(x,I,k,z),Ee.viewport(R.copy(be).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(Fe)},this.setScissor=function(x,I,k,z){x.isVector4?Fe.set(x.x,x.y,x.z,x.w):Fe.set(x,I,k,z),Ee.scissor(H.copy(Fe).multiplyScalar(V).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(x){Ee.setScissorTest(et=x)},this.setOpaqueSort=function(x){ae=x},this.setTransparentSort=function(x){ue=x},this.getClearColor=function(x){return x.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(x=!0,I=!0,k=!0){let z=0;if(x){let U=!1;if(D!==null){const ne=D.texture.format;U=ne===Aa||ne===wa||ne===Ta}if(U){const ne=D.texture.type,he=ne===mn||ne===Xn||ne===Qi||ne===bi||ne===ya||ne===Ea,ge=Te.getClearColor(),_e=Te.getClearAlpha(),Ce=ge.r,Le=ge.g,ve=ge.b;he?(g[0]=Ce,g[1]=Le,g[2]=ve,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Ce,v[1]=Le,v[2]=ve,v[3]=_e,N.clearBufferiv(N.COLOR,0,v))}else z|=N.COLOR_BUFFER_BIT}I&&(z|=N.DEPTH_BUFFER_BIT),k&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",le,!1),fe.dispose(),Ve.dispose(),ye.dispose(),_.dispose(),O.dispose(),$.dispose(),tt.dispose(),L.dispose(),Me.dispose(),G.dispose(),G.removeEventListener("sessionstart",za),G.removeEventListener("sessionend",Ha),Ln.stop()};function J(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const x=it.autoReset,I=pe.enabled,k=pe.autoUpdate,z=pe.needsUpdate,U=pe.type;re(),it.autoReset=x,pe.enabled=I,pe.autoUpdate=k,pe.needsUpdate=z,pe.type=U}function le(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pe(x){const I=x.target;I.removeEventListener("dispose",Pe),lt(I)}function lt(x){_t(x),ye.remove(x)}function _t(x){const I=ye.get(x).programs;I!==void 0&&(I.forEach(function(k){Me.releaseProgram(k)}),x.isShaderMaterial&&Me.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,k,z,U,ne){I===null&&(I=ct);const he=U.isMesh&&U.matrixWorld.determinant()<0,ge=ll(x,I,k,z,U);Ee.setMaterial(z,he);let _e=k.index,Ce=1;if(z.wireframe===!0){if(_e=Q.getWireframeAttribute(k),_e===void 0)return;Ce=2}const Le=k.drawRange,ve=k.attributes.position;let $e=Le.start*Ce,nt=(Le.start+Le.count)*Ce;ne!==null&&($e=Math.max($e,ne.start*Ce),nt=Math.min(nt,(ne.start+ne.count)*Ce)),_e!==null?($e=Math.max($e,0),nt=Math.min(nt,_e.count)):ve!=null&&($e=Math.max($e,0),nt=Math.min(nt,ve.count));const st=nt-$e;if(st<0||st===1/0)return;tt.setup(U,z,ge,k,_e);let wt,Ye=me;if(_e!==null&&(wt=Z.get(_e),Ye=ze,Ye.setIndex(wt)),U.isMesh)z.wireframe===!0?(Ee.setLineWidth(z.wireframeLinewidth*ht()),Ye.setMode(N.LINES)):Ye.setMode(N.TRIANGLES);else if(U.isLine){let Se=z.linewidth;Se===void 0&&(Se=1),Ee.setLineWidth(Se*ht()),U.isLineSegments?Ye.setMode(N.LINES):U.isLineLoop?Ye.setMode(N.LINE_LOOP):Ye.setMode(N.LINE_STRIP)}else U.isPoints?Ye.setMode(N.POINTS):U.isSprite&&Ye.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Ye.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))Ye.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Se=U._multiDrawStarts,tn=U._multiDrawCounts,je=U._multiDrawCount,zt=_e?Z.get(_e).bytesPerElement:1,Kn=ye.get(z).currentProgram.getUniforms();for(let Rt=0;Rt<je;Rt++)Kn.setValue(N,"_gl_DrawID",Rt),Ye.render(Se[Rt]/zt,tn[Rt])}else if(U.isInstancedMesh)Ye.renderInstances($e,st,U.count);else if(k.isInstancedBufferGeometry){const Se=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,tn=Math.min(k.instanceCount,Se);Ye.renderInstances($e,st,tn)}else Ye.render($e,st)};function Ke(x,I,k){x.transparent===!0&&x.side===hn&&x.forceSinglePass===!1?(x.side=At,x.needsUpdate=!0,os(x,I,k),x.side=Cn,x.needsUpdate=!0,os(x,I,k),x.side=hn):os(x,I,k)}this.compile=function(x,I,k=null){k===null&&(k=x),h=Ve.get(k),h.init(I),w.push(h),k.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),x!==k&&x.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(h.pushLight(U),U.castShadow&&h.pushShadow(U))}),h.setupLights();const z=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ne=U.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){const ge=ne[he];Ke(ge,k,U),z.add(ge)}else Ke(ne,k,U),z.add(ne)}),w.pop(),h=null,z},this.compileAsync=function(x,I,k=null){const z=this.compile(x,I,k);return new Promise(U=>{function ne(){if(z.forEach(function(he){ye.get(he).currentProgram.isReady()&&z.delete(he)}),z.size===0){U(x);return}setTimeout(ne,10)}Be.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let kt=null;function en(x){kt&&kt(x)}function za(){Ln.stop()}function Ha(){Ln.start()}const Ln=new Gc;Ln.setAnimationLoop(en),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(x){kt=x,G.setAnimationLoop(x),x===null?Ln.stop():Ln.start()},G.addEventListener("sessionstart",za),G.addEventListener("sessionend",Ha),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(I),I=G.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,I,D),h=Ve.get(x,w.length),h.init(I),w.push(h),we.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),j.setFromProjectionMatrix(we),xe=this.localClippingEnabled,ie=te.init(this.clippingPlanes,xe),p=fe.get(x,T.length),p.init(),T.push(p),G.enabled===!0&&G.isPresenting===!0){const ne=S.xr.getDepthSensingMesh();ne!==null&&Ks(ne,I,-1/0,S.sortObjects)}Ks(x,I,0,S.sortObjects),p.finish(),S.sortObjects===!0&&p.sort(ae,ue),Ge=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ge&&Te.addToRenderList(p,x),this.info.render.frame++,ie===!0&&te.beginShadows();const k=h.state.shadowsArray;pe.render(k,x,I),ie===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=p.opaque,U=p.transmissive;if(h.setupLights(),I.isArrayCamera){const ne=I.cameras;if(U.length>0)for(let he=0,ge=ne.length;he<ge;he++){const _e=ne[he];Va(z,U,x,_e)}Ge&&Te.render(x);for(let he=0,ge=ne.length;he<ge;he++){const _e=ne[he];Ga(p,x,_e,_e.viewport)}}else U.length>0&&Va(z,U,x,I),Ge&&Te.render(x),Ga(p,x,I);D!==null&&(y.updateMultisampleRenderTarget(D),y.updateRenderTargetMipmap(D)),x.isScene===!0&&x.onAfterRender(S,x,I),tt.resetDefaultState(),b=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],ie===!0&&te.setGlobalState(S.clippingPlanes,h.state.camera)):h=null,T.pop(),T.length>0?p=T[T.length-1]:p=null};function Ks(x,I,k,z){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)k=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||j.intersectsSprite(x)){z&&Oe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(we);const he=$.update(x),ge=x.material;ge.visible&&p.push(x,he,ge,k,Oe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||j.intersectsObject(x))){const he=$.update(x),ge=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Oe.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Oe.copy(he.boundingSphere.center)),Oe.applyMatrix4(x.matrixWorld).applyMatrix4(we)),Array.isArray(ge)){const _e=he.groups;for(let Ce=0,Le=_e.length;Ce<Le;Ce++){const ve=_e[Ce],$e=ge[ve.materialIndex];$e&&$e.visible&&p.push(x,he,$e,k,Oe.z,ve)}}else ge.visible&&p.push(x,he,ge,k,Oe.z,null)}}const ne=x.children;for(let he=0,ge=ne.length;he<ge;he++)Ks(ne[he],I,k,z)}function Ga(x,I,k,z){const U=x.opaque,ne=x.transmissive,he=x.transparent;h.setupLightsView(k),ie===!0&&te.setGlobalState(S.clippingPlanes,k),z&&Ee.viewport(R.copy(z)),U.length>0&&as(U,I,k),ne.length>0&&as(ne,I,k),he.length>0&&as(he,I,k),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Va(x,I,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[z.id]===void 0&&(h.state.transmissionRenderTarget[z.id]=new qn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?is:mn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const ne=h.state.transmissionRenderTarget[z.id],he=z.viewport||R;ne.setSize(he.z,he.w);const ge=S.getRenderTarget();S.setRenderTarget(ne),S.getClearColor(W),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),Ge&&Te.render(k);const _e=S.toneMapping;S.toneMapping=An;const Ce=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),h.setupLightsView(z),ie===!0&&te.setGlobalState(S.clippingPlanes,z),as(x,k,z),y.updateMultisampleRenderTarget(ne),y.updateRenderTargetMipmap(ne),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ve=0,$e=I.length;ve<$e;ve++){const nt=I[ve],st=nt.object,wt=nt.geometry,Ye=nt.material,Se=nt.group;if(Ye.side===hn&&st.layers.test(z.layers)){const tn=Ye.side;Ye.side=At,Ye.needsUpdate=!0,Wa(st,k,z,wt,Ye,Se),Ye.side=tn,Ye.needsUpdate=!0,Le=!0}}Le===!0&&(y.updateMultisampleRenderTarget(ne),y.updateRenderTargetMipmap(ne))}S.setRenderTarget(ge),S.setClearColor(W,K),Ce!==void 0&&(z.viewport=Ce),S.toneMapping=_e}function as(x,I,k){const z=I.isScene===!0?I.overrideMaterial:null;for(let U=0,ne=x.length;U<ne;U++){const he=x[U],ge=he.object,_e=he.geometry,Ce=z===null?he.material:z,Le=he.group;ge.layers.test(k.layers)&&Wa(ge,I,k,_e,Ce,Le)}}function Wa(x,I,k,z,U,ne){x.onBeforeRender(S,I,k,z,U,ne),x.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(S,I,k,z,x,ne),U.transparent===!0&&U.side===hn&&U.forceSinglePass===!1?(U.side=At,U.needsUpdate=!0,S.renderBufferDirect(k,I,z,U,x,ne),U.side=Cn,U.needsUpdate=!0,S.renderBufferDirect(k,I,z,U,x,ne),U.side=hn):S.renderBufferDirect(k,I,z,U,x,ne),x.onAfterRender(S,I,k,z,U,ne)}function os(x,I,k){I.isScene!==!0&&(I=ct);const z=ye.get(x),U=h.state.lights,ne=h.state.shadowsArray,he=U.state.version,ge=Me.getParameters(x,U.state,ne,I,k),_e=Me.getProgramCacheKey(ge);let Ce=z.programs;z.environment=x.isMeshStandardMaterial?I.environment:null,z.fog=I.fog,z.envMap=(x.isMeshStandardMaterial?O:_).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Ce===void 0&&(x.addEventListener("dispose",Pe),Ce=new Map,z.programs=Ce);let Le=Ce.get(_e);if(Le!==void 0){if(z.currentProgram===Le&&z.lightsStateVersion===he)return qa(x,ge),Le}else ge.uniforms=Me.getUniforms(x),x.onBeforeCompile(ge,S),Le=Me.acquireProgram(ge,_e),Ce.set(_e,Le),z.uniforms=ge.uniforms;const ve=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ve.clippingPlanes=te.uniform),qa(x,ge),z.needsLights=dl(x),z.lightsStateVersion=he,z.needsLights&&(ve.ambientLightColor.value=U.state.ambient,ve.lightProbe.value=U.state.probe,ve.directionalLights.value=U.state.directional,ve.directionalLightShadows.value=U.state.directionalShadow,ve.spotLights.value=U.state.spot,ve.spotLightShadows.value=U.state.spotShadow,ve.rectAreaLights.value=U.state.rectArea,ve.ltc_1.value=U.state.rectAreaLTC1,ve.ltc_2.value=U.state.rectAreaLTC2,ve.pointLights.value=U.state.point,ve.pointLightShadows.value=U.state.pointShadow,ve.hemisphereLights.value=U.state.hemi,ve.directionalShadowMap.value=U.state.directionalShadowMap,ve.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ve.spotShadowMap.value=U.state.spotShadowMap,ve.spotLightMatrix.value=U.state.spotLightMatrix,ve.spotLightMap.value=U.state.spotLightMap,ve.pointShadowMap.value=U.state.pointShadowMap,ve.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Le,z.uniformsList=null,Le}function Xa(x){if(x.uniformsList===null){const I=x.currentProgram.getUniforms();x.uniformsList=Os.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function qa(x,I){const k=ye.get(x);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function ll(x,I,k,z,U){I.isScene!==!0&&(I=ct),y.resetTextureUnits();const ne=I.fog,he=z.isMeshStandardMaterial?I.environment:null,ge=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:wi,_e=(z.isMeshStandardMaterial?O:_).get(z.envMap||he),Ce=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Le=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ve=!!k.morphAttributes.position,$e=!!k.morphAttributes.normal,nt=!!k.morphAttributes.color;let st=An;z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(st=S.toneMapping);const wt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ye=wt!==void 0?wt.length:0,Se=ye.get(z),tn=h.state.lights;if(ie===!0&&(xe===!0||x!==M)){const Ft=x===M&&z.id===b;te.setState(z,x,Ft)}let je=!1;z.version===Se.__version?(Se.needsLights&&Se.lightsStateVersion!==tn.state.version||Se.outputColorSpace!==ge||U.isBatchedMesh&&Se.batching===!1||!U.isBatchedMesh&&Se.batching===!0||U.isBatchedMesh&&Se.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Se.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Se.instancing===!1||!U.isInstancedMesh&&Se.instancing===!0||U.isSkinnedMesh&&Se.skinning===!1||!U.isSkinnedMesh&&Se.skinning===!0||U.isInstancedMesh&&Se.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Se.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Se.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Se.instancingMorph===!1&&U.morphTexture!==null||Se.envMap!==_e||z.fog===!0&&Se.fog!==ne||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==te.numPlanes||Se.numIntersection!==te.numIntersection)||Se.vertexAlphas!==Ce||Se.vertexTangents!==Le||Se.morphTargets!==ve||Se.morphNormals!==$e||Se.morphColors!==nt||Se.toneMapping!==st||Se.morphTargetsCount!==Ye)&&(je=!0):(je=!0,Se.__version=z.version);let zt=Se.currentProgram;je===!0&&(zt=os(z,I,U));let Kn=!1,Rt=!1,Ui=!1;const rt=zt.getUniforms(),jt=Se.uniforms;if(Ee.useProgram(zt.program)&&(Kn=!0,Rt=!0,Ui=!0),z.id!==b&&(b=z.id,Rt=!0),Kn||M!==x){Ee.buffers.depth.getReversed()?(oe.copy(x.projectionMatrix),_h(oe),vh(oe),rt.setValue(N,"projectionMatrix",oe)):rt.setValue(N,"projectionMatrix",x.projectionMatrix),rt.setValue(N,"viewMatrix",x.matrixWorldInverse);const gn=rt.map.cameraPosition;gn!==void 0&&gn.setValue(N,Re.setFromMatrixPosition(x.matrixWorld)),ke.logarithmicDepthBuffer&&rt.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&rt.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Rt=!0,Ui=!0)}if(U.isSkinnedMesh){rt.setOptional(N,U,"bindMatrix"),rt.setOptional(N,U,"bindMatrixInverse");const Ft=U.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),rt.setValue(N,"boneTexture",Ft.boneTexture,y))}U.isBatchedMesh&&(rt.setOptional(N,U,"batchingTexture"),rt.setValue(N,"batchingTexture",U._matricesTexture,y),rt.setOptional(N,U,"batchingIdTexture"),rt.setValue(N,"batchingIdTexture",U._indirectTexture,y),rt.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&rt.setValue(N,"batchingColorTexture",U._colorsTexture,y));const Ni=k.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&Ae.update(U,k,zt),(Rt||Se.receiveShadow!==U.receiveShadow)&&(Se.receiveShadow=U.receiveShadow,rt.setValue(N,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(jt.envMap.value=_e,jt.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&I.environment!==null&&(jt.envMapIntensity.value=I.environmentIntensity),Rt&&(rt.setValue(N,"toneMappingExposure",S.toneMappingExposure),Se.needsLights&&hl(jt,Ui),ne&&z.fog===!0&&ce.refreshFogUniforms(jt,ne),ce.refreshMaterialUniforms(jt,z,V,ee,h.state.transmissionRenderTarget[x.id]),Os.upload(N,Xa(Se),jt,y)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Os.upload(N,Xa(Se),jt,y),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&rt.setValue(N,"center",U.center),rt.setValue(N,"modelViewMatrix",U.modelViewMatrix),rt.setValue(N,"normalMatrix",U.normalMatrix),rt.setValue(N,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Ft=z.uniformsGroups;for(let gn=0,_n=Ft.length;gn<_n;gn++){const $a=Ft[gn];L.update($a,zt),L.bind($a,zt)}}return zt}function hl(x,I){x.ambientLightColor.needsUpdate=I,x.lightProbe.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function dl(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,I,k){ye.get(x.texture).__webglTexture=I,ye.get(x.depthTexture).__webglTexture=k;const z=ye.get(x);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,I){const k=ye.get(x);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(x,I=0,k=0){D=x,C=I,A=k;let z=!0,U=null,ne=!1,he=!1;if(x){const _e=ye.get(x);if(_e.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(_e.__webglFramebuffer===void 0)y.setupRenderTarget(x);else if(_e.__hasExternalTextures)y.rebindTextures(x,ye.get(x.texture).__webglTexture,ye.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const ve=x.depthTexture;if(_e.__boundDepthTexture!==ve){if(ve!==null&&ye.has(ve)&&(x.width!==ve.image.width||x.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(x)}}const Ce=x.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(he=!0);const Le=ye.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Le[I])?U=Le[I][k]:U=Le[I],ne=!0):x.samples>0&&y.useMultisampledRTT(x)===!1?U=ye.get(x).__webglMultisampledFramebuffer:Array.isArray(Le)?U=Le[k]:U=Le,R.copy(x.viewport),H.copy(x.scissor),B=x.scissorTest}else R.copy(be).multiplyScalar(V).floor(),H.copy(Fe).multiplyScalar(V).floor(),B=et;if(Ee.bindFramebuffer(N.FRAMEBUFFER,U)&&z&&Ee.drawBuffers(x,U),Ee.viewport(R),Ee.scissor(H),Ee.setScissorTest(B),ne){const _e=ye.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,_e.__webglTexture,k)}else if(he){const _e=ye.get(x.texture),Ce=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.__webglTexture,k||0,Ce)}b=-1},this.readRenderTargetPixels=function(x,I,k,z,U,ne,he){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=ye.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){Ee.bindFramebuffer(N.FRAMEBUFFER,ge);try{const _e=x.texture,Ce=_e.format,Le=_e.type;if(!ke.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-z&&k>=0&&k<=x.height-U&&N.readPixels(I,k,z,U,Ie.convert(Ce),Ie.convert(Le),ne)}finally{const _e=D!==null?ye.get(D).__webglFramebuffer:null;Ee.bindFramebuffer(N.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(x,I,k,z,U,ne,he){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ye.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){const _e=x.texture,Ce=_e.format,Le=_e.type;if(!ke.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=x.width-z&&k>=0&&k<=x.height-U){Ee.bindFramebuffer(N.FRAMEBUFFER,ge);const ve=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),N.readPixels(I,k,z,U,Ie.convert(Ce),Ie.convert(Le),0);const $e=D!==null?ye.get(D).__webglFramebuffer:null;Ee.bindFramebuffer(N.FRAMEBUFFER,$e);const nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await gh(N,nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ve),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(ve),N.deleteSync(nt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,I=null,k=0){x.isTexture!==!0&&(Yi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,x=arguments[1]);const z=Math.pow(2,-k),U=Math.floor(x.image.width*z),ne=Math.floor(x.image.height*z),he=I!==null?I.x:0,ge=I!==null?I.y:0;y.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,he,ge,U,ne),Ee.unbindTexture()},this.copyTextureToTexture=function(x,I,k=null,z=null,U=0){x.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,x=arguments[1],I=arguments[2],U=arguments[3]||0,k=null);let ne,he,ge,_e,Ce,Le,ve,$e,nt;const st=x.isCompressedTexture?x.mipmaps[U]:x.image;k!==null?(ne=k.max.x-k.min.x,he=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,_e=k.min.x,Ce=k.min.y,Le=k.isBox3?k.min.z:0):(ne=st.width,he=st.height,ge=st.depth||1,_e=0,Ce=0,Le=0),z!==null?(ve=z.x,$e=z.y,nt=z.z):(ve=0,$e=0,nt=0);const wt=Ie.convert(I.format),Ye=Ie.convert(I.type);let Se;I.isData3DTexture?(y.setTexture3D(I,0),Se=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(y.setTexture2DArray(I,0),Se=N.TEXTURE_2D_ARRAY):(y.setTexture2D(I,0),Se=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const tn=N.getParameter(N.UNPACK_ROW_LENGTH),je=N.getParameter(N.UNPACK_IMAGE_HEIGHT),zt=N.getParameter(N.UNPACK_SKIP_PIXELS),Kn=N.getParameter(N.UNPACK_SKIP_ROWS),Rt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,st.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,st.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_e),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ce),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Le);const Ui=x.isDataArrayTexture||x.isData3DTexture,rt=I.isDataArrayTexture||I.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){const jt=ye.get(x),Ni=ye.get(I),Ft=ye.get(jt.__renderTarget),gn=ye.get(Ni.__renderTarget);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,Ft.__webglFramebuffer),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let _n=0;_n<ge;_n++)Ui&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.get(x).__webglTexture,U,Le+_n),x.isDepthTexture?(rt&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ye.get(I).__webglTexture,U,nt+_n),N.blitFramebuffer(_e,Ce,ne,he,ve,$e,ne,he,N.DEPTH_BUFFER_BIT,N.NEAREST)):rt?N.copyTexSubImage3D(Se,U,ve,$e,nt+_n,_e,Ce,ne,he):N.copyTexSubImage2D(Se,U,ve,$e,nt+_n,_e,Ce,ne,he);Ee.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else rt?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Se,U,ve,$e,nt,ne,he,ge,wt,Ye,st.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,U,ve,$e,nt,ne,he,ge,wt,st.data):N.texSubImage3D(Se,U,ve,$e,nt,ne,he,ge,wt,Ye,st):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,ve,$e,ne,he,wt,Ye,st.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,ve,$e,st.width,st.height,wt,st.data):N.texSubImage2D(N.TEXTURE_2D,U,ve,$e,ne,he,wt,Ye,st);N.pixelStorei(N.UNPACK_ROW_LENGTH,tn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,je),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Kn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Rt),U===0&&I.generateMipmaps&&N.generateMipmap(Se),Ee.unbindTexture()},this.copyTextureToTexture3D=function(x,I,k=null,z=null,U=0){return x.isTexture!==!0&&(Yi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,z=arguments[1]||null,x=arguments[2],I=arguments[3],U=arguments[4]||0),Yi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,I,k,z,U)},this.initRenderTarget=function(x){ye.get(x).__webglFramebuffer===void 0&&y.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?y.setTextureCube(x,0):x.isData3DTexture?y.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?y.setTexture2DArray(x,0):y.setTexture2D(x,0),Ee.unbindTexture()},this.resetState=function(){C=0,A=0,D=null,Ee.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}class Rm extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dn extends Qt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],m=[];let g=0;const v=[],p=n/2;let h=0;T(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new bt(u,3)),this.setAttribute("normal",new bt(f,3)),this.setAttribute("uv",new bt(m,2));function T(){const S=new P,F=new P;let C=0;const A=(t-e)/n;for(let D=0;D<=r;D++){const b=[],M=D/r,R=M*(t-e)+e;for(let H=0;H<=s;H++){const B=H/s,W=B*c+o,K=Math.sin(W),q=Math.cos(W);F.x=R*K,F.y=-M*n+p,F.z=R*q,u.push(F.x,F.y,F.z),S.set(K,A,q).normalize(),f.push(S.x,S.y,S.z),m.push(B,1-M),b.push(g++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){const M=v[b][D],R=v[b+1][D],H=v[b+1][D+1],B=v[b][D+1];(e>0||b!==0)&&(d.push(M,R,B),C+=3),(t>0||b!==r-1)&&(d.push(R,H,B),C+=3)}l.addGroup(h,C,0),h+=C}function w(S){const F=g,C=new qe,A=new P;let D=0;const b=S===!0?e:t,M=S===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),g++;const R=g;for(let H=0;H<=s;H++){const W=H/s*c+o,K=Math.cos(W),q=Math.sin(W);A.x=b*q,A.y=p*M,A.z=b*K,u.push(A.x,A.y,A.z),f.push(0,M,0),C.x=K*.5+.5,C.y=q*.5*M+.5,m.push(C.x,C.y),g++}for(let H=0;H<s;H++){const B=F+H,W=R+H;S===!0?d.push(W,W+1,B):d.push(W+1,W,B),D+=3}l.addGroup(h,D,S===!0?1:2),h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ia extends Qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const d=[],u=new P,f=new P,m=[],g=[],v=[],p=[];for(let h=0;h<=n;h++){const T=[],w=h/n;let S=0;h===0&&a===0?S=.5/t:h===n&&c===Math.PI&&(S=-.5/t);for(let F=0;F<=t;F++){const C=F/t;u.x=-e*Math.cos(s+C*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+C*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(C+S,1-w),T.push(l++)}d.push(T)}for(let h=0;h<n;h++)for(let T=0;T<t;T++){const w=d[h][T+1],S=d[h][T],F=d[h+1][T],C=d[h+1][T+1];(h!==0||a>0)&&m.push(w,S,C),(h!==n-1||c<Math.PI)&&m.push(S,F,C)}this.setIndex(m),this.setAttribute("position",new bt(g,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ia(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ua extends Qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],d=new P,u=new P,f=new P;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*r,p=m/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,T=(s+1)*m+g;a.push(v,p,T),a.push(p,h,T)}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ze extends rs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Na extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Pm extends Na{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Tr=new ot,jo=new P,Ko=new P;class jc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(jo),Ko.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ko),t.updateMatrixWorld(),Tr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zo=new ot,zi=new P,wr=new P;class Lm extends jc{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qe(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zi.setFromMatrixPosition(e.matrixWorld),n.position.copy(zi),wr.copy(n.position),wr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wr),n.updateMatrixWorld(),s.makeTranslation(-zi.x,-zi.y,-zi.z),Zo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo)}}class Dm extends Na{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Im extends jc{constructor(){super(new Vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Um extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Im}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jo();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jo(){return performance.now()}const Qo=new ot;class Fm{constructor(e,t,n=0,s=1/0){this.ray=new Nc(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qo),this}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(ec),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xa(e[s],this,n,t);return n.sort(ec),n}}function ec(i,e){return i.distance-e.distance}function xa(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)xa(r[a],e,t,!0)}}class Om extends $n{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sa);const tc=["sessionId","participantCode","ts","stage","eventType","construct","detail","elapsedMs","scaffoldLevel"];function Kc(i){return/[",\n]/.test(i)?`"${i.replaceAll('"','""')}"`:i}function Bm(i){const e=tc.join(","),t=i.map(n=>tc.map(s=>{const r=s==="detail"?JSON.stringify(n.detail):String(n[s]??"");return Kc(r)}).join(","));return"\uFEFF"+[e,...t].join(`
`)}function km(i){return JSON.stringify(i,null,2)}function qs(i,e,t){const n=new Blob([e],{type:t}),s=URL.createObjectURL(n),r=document.createElement("a");r.href=s,r.download=i,r.click(),URL.revokeObjectURL(s)}function Zc(i,e){qs(`events_${e}.csv`,Bm(i),"text/csv;charset=utf-8")}function Jc(i,e){qs(`events_${e}.json`,km(i),"application/json")}function Qc(i,e){const t=e.join(","),n=i.map(s=>e.map(r=>{const a=s[r],o=typeof a=="object"&&a!==null?JSON.stringify(a):String(a??"");return Kc(o)}).join(","));return"\uFEFF"+[t,...n].join(`
`)}function zm(i){return Qc(i,["stage","durationMs","attempts","errorsByType","hintsUsed","scorePercent"])}function Hm(i,e){qs(`summary_${e}.csv`,zm(i),"text/csv;charset=utf-8")}function Gm(i){if(i.length===0)return"\uFEFF";const e=Object.keys(i[0]);return Qc(i,e)}function Vm(i){qs("class_summary.csv",Gm(i),"text/csv;charset=utf-8")}class Wm{sessionId=crypto.randomUUID();participantCode="ANON-000";sessionStart=performance.now();events=[];scaffoldLevel=3;onEvent=null;setParticipantCode(e){this.participantCode=e.trim()||"ANON-000"}setScaffoldLevel(e){this.scaffoldLevel=Math.min(3,Math.max(1,e))}getScaffoldLevel(){return this.scaffoldLevel}log(e,t,n,s={}){const r={sessionId:this.sessionId,participantCode:this.participantCode,ts:new Date().toISOString(),stage:e,eventType:t,construct:n,detail:s,elapsedMs:Math.round(performance.now()-this.sessionStart),scaffoldLevel:this.scaffoldLevel};return this.events.push(r),this.onEvent?.(r),r}getEvents(){return this.events}}const X=new Wm,di=new Yt(0,0,0,"YXZ"),ui=new P,Xm={type:"change"},qm={type:"lock"},$m={type:"unlock"},nc=Math.PI/2;class Ym extends Om{constructor(e,t=null){super(e,t),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=jm.bind(this),this._onPointerlockChange=Km.bind(this),this._onPointerlockError=Zm.bind(this),this.domElement!==null&&this.connect()}connect(){this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getObject(){return console.warn("THREE.PointerLockControls: getObject() has been deprecated. Use controls.object instead."),this.object}getDirection(e){return e.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(e){if(this.enabled===!1)return;const t=this.object;ui.setFromMatrixColumn(t.matrix,0),ui.crossVectors(t.up,ui),t.position.addScaledVector(ui,e)}moveRight(e){if(this.enabled===!1)return;const t=this.object;ui.setFromMatrixColumn(t.matrix,0),t.position.addScaledVector(ui,e)}lock(){this.domElement.requestPointerLock()}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function jm(i){if(this.enabled===!1||this.isLocked===!1)return;const e=i.movementX||i.mozMovementX||i.webkitMovementX||0,t=i.movementY||i.mozMovementY||i.webkitMovementY||0,n=this.object;di.setFromQuaternion(n.quaternion),di.y-=e*.002*this.pointerSpeed,di.x-=t*.002*this.pointerSpeed,di.x=Math.max(nc-this.maxPolarAngle,Math.min(nc-this.minPolarAngle,di.x)),n.quaternion.setFromEuler(di),this.dispatchEvent(Xm)}function Km(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(qm),this.isLocked=!0):(this.dispatchEvent($m),this.isLocked=!1)}function Zm(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const Jm=3.2,ic=1.6;class Qm{constructor(e,t,n){this.bounds=n,e.position.set(0,ic,3.2),this.controls=new Ym(e,t),document.addEventListener("keydown",s=>this.keys.add(s.code)),document.addEventListener("keyup",s=>this.keys.delete(s.code))}controls;keys=new Set;velocity=new P;lock(){this.controls.lock()}get isLocked(){return this.controls.isLocked}onLock(e){this.controls.addEventListener("lock",e)}onUnlock(e){this.controls.addEventListener("unlock",e)}update(e){if(!this.controls.isLocked)return;const t=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),n=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0);this.velocity.set(n,0,t),this.velocity.lengthSq()>0&&(this.velocity.normalize().multiplyScalar(Jm*e),this.controls.moveRight(this.velocity.x),this.controls.moveForward(this.velocity.z));const s=this.controls.object.position;s.x=no.clamp(s.x,this.bounds.minX,this.bounds.maxX),s.z=no.clamp(s.z,this.bounds.minZ,this.bounds.maxZ),s.y=ic}}const eg=4;class tg{constructor(e,t){this.camera=e,this.interactables=t,this.raycaster.far=eg}raycaster=new Fm;center=new qe(0,0);hovered=null;onHoverChange=null;onInteract=null;resolveTarget(e){let t=e;for(;t;){const{interactId:n,labelKey:s,labelText:r}=t.userData;if(typeof n=="string")return{object:t,interactId:n,labelKey:typeof s=="string"?s:null,labelText:typeof r=="string"?r:null};t=t.parent}return null}update(){this.raycaster.setFromCamera(this.center,this.camera);const e=this.raycaster.intersectObjects(this.interactables,!0),t=e.length>0?this.resolveTarget(e[0].object):null;t?.object!==this.hovered?.object&&(this.setHighlight(this.hovered?.object??null,!1),this.setHighlight(t?.object??null,!0),this.hovered=t,this.onHoverChange?.(t))}refreshHover(){this.setHighlight(this.hovered?.object??null,!1),this.hovered=null}interact(){this.hovered&&this.onInteract?.(this.hovered)}setHighlight(e,t){e?.traverse(n=>{n instanceof Ne&&(n.material instanceof Ze?n.material.emissive.setHex(t?6702097:0):n.material instanceof Ws&&n.material.transparent&&(n.material.opacity=t?.95:.75))})}}const cn=12,En=10,Ar=3.2;function ng(){const i=new Rm;i.background=new Xe(1712688);const e=[];i.add(new Pm(14674175,3813926,.9));const t=new Um(16773853,1.4);t.position.set(4,6,3),i.add(t);const n=new Dm(11191551,12,15);n.position.set(-3,2.6,-2),i.add(n);const s=new Ne(new Wn(cn,En),new Ze({color:7041664,roughness:.95}));s.rotation.x=-Math.PI/2,i.add(s);const r=new Ze({color:12568790,roughness:1}),a=[[0,-En/2,cn,0],[0,En/2,cn,Math.PI],[-cn/2,0,En,Math.PI/2],[cn/2,0,En,-Math.PI/2]];for(const[p,h,T,w]of a){const S=new Ne(new Wn(T,Ar),r);S.position.set(p,Ar/2,h),S.rotation.y=w,i.add(S)}const o=new Ne(new Wn(cn,En),new Ze({color:9410984}));o.rotation.x=Math.PI/2,o.position.y=Ar,i.add(o);const c=new Ut,l=new Ne(new He(3.2,.12,1.6),new Ze({color:10119999,roughness:.7}));l.position.y=.95,c.add(l);const d=new Ze({color:5059872});for(const[p,h]of[[-1.45,-.65],[1.45,-.65],[-1.45,.65],[1.45,.65]]){const T=new Ne(new He(.12,.95,.12),d);T.position.set(p,.475,h),c.add(T)}c.position.set(0,0,-1.5),c.userData={interactId:"table",labelKey:"interact.table"},i.add(c),e.push(c);const u=new Ut,f=new Ne(new He(.95,.62,.68),new Ze({color:12159565,roughness:.85}));f.name="carton",u.add(f);const m=new Ne(new He(.16,.63,.69),new Ze({color:15261640}));m.name="tape",u.add(m),u.position.set(0,1.01+.31,-1.5),u.userData={interactId:"printerBox",labelKey:"interact.printerBox"},i.add(u),e.push(u);const g=new Ze({color:5333114});for(let p=0;p<3;p++){const h=new Ne(new He(2.4,.08,.5),g);h.position.set(-cn/2+.28,.9+p*.65,-2.5),i.add(h)}const v={minX:-cn/2+.5,maxX:cn/2-.5,minZ:-En/2+.5,maxZ:En/2-.5};return{scene:i,interactables:e,roomBounds:v,objects:{table:c,printerBox:u}}}const ig={"game.title":"จำลองประกอบเครื่องพิมพ์ 3 มิติ","game.subtitle":"มาเรียนรู้การประกอบ ใช้งาน และซ่อมเครื่องพิมพ์ 3 มิติ Ender 3 V3 KE ไปด้วยกัน!","start.participantLabel":"รหัสผู้เล่น (ไม่ต้องใส่ชื่อจริงนะ)","start.button":"เริ่มเล่นเลย!","start.controlsHelp":"วิธีเล่น: เดินด้วยปุ่ม W A S D | หันมองด้วยเมาส์ | คลิกเพื่อหยิบ/ใช้งาน | H = ขอคำใบ้ | X = โหมดสำรวจ | Esc = ออกจากโหมดเดิน","hud.objectiveLabel":"ภารกิจ:","hud.progressLabel":"ความคืบหน้า","hud.hintButton":"ขอคำใบ้ 💡 (H)","hud.exportJson":"ส่งออกข้อมูล (JSON)","hud.exportCsv":"ส่งออกข้อมูล (CSV)","hud.exploreButton":"🔍 โหมดสำรวจ (X)","hud.exploreButtonActive":"🔍 ปิดโหมดสำรวจ (X)","hud.repairButton":"🔧 ภารกิจซ่อมบำรุง","mentor.title":"พี่เมนเทอร์ 🤖","mentor.statusOnline":"ออนไลน์","mentor.statusOffline":"โหมดออฟไลน์","mentor.greeting":'สวัสดีจ้า! พี่ชื่อพี่เมนเทอร์ จะคอยช่วยน้องประกอบเครื่องพิมพ์ 3 มิติ ถ้าติดตรงไหนกดปุ่ม "ขอคำใบ้" ได้เลยนะ',"mentor.thinking":"พี่เมนเทอร์กำลังคิด...","stage.unboxing.name":"ด่าน 1: แกะกล่องพัสดุ","stage.unboxing.objective.cutTape":"เครื่องพิมพ์ 3 มิติมาถึงแล้ว! เดินไปที่โต๊ะ เล็งกล่องพัสดุแล้วคลิก เพื่อใช้คัตเตอร์กรีดเทป","stage.unboxing.objective.removeFoam":"เปิดกล่องได้แล้ว! เล็งแผ่นโฟมสีขาวที่ปากกล่อง แล้วคลิกเพื่อยกออก","stage.unboxing.objective.silhouette":"นำชิ้นส่วนวางให้ตรงเงา: คลิกหยิบชิ้นส่วน (แถวหน้า) แล้วคลิกเงาสีดำ (แถวหลัง) ที่คิดว่าใช่","stage.unboxing.completeObjective":"จบด่าน 1 แล้ว! ด่านต่อไป: ขึ้นโครงสร้างเครื่อง (จะเปิดให้เล่นในเวอร์ชันถัดไป)","stage.unboxing.completeMsg":"เก่งมาก! น้องรู้จักชิ้นส่วนหลักของเครื่องพิมพ์ 3 มิติครบแล้ว ด่านหน้าเราจะเอาชิ้นส่วนพวกนี้มาประกอบกันจริง ๆ","stage.unboxing.partsOnTable":"นำชิ้นส่วนทั้งหมดออกมาวางบนโต๊ะแล้ว","stage.structure.name":"ด่าน 2: ขึ้นโครงสร้าง","stage.structure.startToast":"ฐานเครื่องถูกวางกลางโต๊ะ พร้อมเริ่มประกอบแล้ว!","stage.structure.objective.placeGantry":"เริ่มขึ้นโครง! คลิกหยิบเสาแกน Z (Gantry) แล้วคลิกที่ฐานเครื่องกลางโต๊ะเพื่อวางลงไป","stage.structure.objective.tighten":"ยึด Gantry ให้แน่น: เล็งจุดน็อตสีเหลืองที่โคนเสา แล้วคลิกเพื่อขันน็อต","stage.structure.objective.mountParts":"ติดตั้งส่วนที่เหลือ: หยิบชิ้นส่วนบนโต๊ะ แล้วคลิกเงาบนเครื่องให้ตรงตำแหน่ง (หน้าจอ, ก้านแขวนม้วน, เซนเซอร์เส้น)","stage.structure.completeObjective":"จบด่าน 2 แล้ว! ด่านต่อไป: เดินสายไฟและจ่ายไฟ (จะเปิดให้เล่นในเวอร์ชันถัดไป)","stage.structure.completeMsg":"สุดยอด! โครงเครื่องขึ้นครบแล้ว จำไว้นะว่าความแน่นของน็อตมีผลกับคุณภาพงานพิมพ์ด้วย เดี๋ยวด่านหน้าเราจะต่อสายไฟกัน","stage.wiring.name":"ด่าน 3: เดินสายไฟและจ่ายไฟ","stage.wiring.startToast":"ได้เวลาต่อสายไฟ! ม้วนสาย 4 เส้นวางอยู่บนโต๊ะแล้ว","stage.wiring.objective.connectCables":"เสียบสายให้ถูกจุด: หยิบม้วนสายบนโต๊ะ แล้วคลิกพอร์ต (กล่องเล็กสีน้ำเงินเข้ม) ตรงชิ้นส่วนที่สายนั้นต่อด้วย","stage.wiring.objective.clipCables":"เก็บสายให้เรียบร้อย: คลิกคลิปสีเหลืองที่ด้านหลังฐานทั้ง 3 จุด เพื่อล็อกสาย","stage.wiring.objective.voltageSwitch":"ขั้นสุดท้ายก่อนเปิดเครื่อง: ตรวจสวิตช์แรงดันไฟหลังเครื่อง แล้วค่อยไปเสียบปลั๊กที่ผนัง","stage.wiring.powerOn":"⚡ เครื่องติดแล้ว! หน้าจอสว่างขึ้น","stage.wiring.retryMsg":"ไม่เป็นไรนะ ความผิดพลาดคือบทเรียน — คราวนี้อย่าลืมตรวจสวิตช์แรงดันไฟก่อนเสียบปลั๊กล่ะ","stage.wiring.completeObjective":"จบด่าน 3 แล้ว! ด่านต่อไป: ตั้งค่าและปรับระดับ (จะเปิดให้เล่นในเวอร์ชันถัดไป)","stage.wiring.completeMsg":"ผ่านจุดวิกฤตมาได้! จำไว้เสมอนะ อุปกรณ์ไฟฟ้าทุกชนิดต้องตรวจแรงดันไฟก่อนเสียบปลั๊ก ด่านหน้าเราจะเปิดเครื่องตั้งค่ากัน","stage.calibration.name":"ด่าน 4: ตั้งค่าและปรับระดับ","stage.calibration.startToast":"เครื่องเปิดแล้ว! ไปตั้งค่าที่หน้าจอกันเลย","stage.calibration.objective.openScreen":"เดินไปที่เครื่อง เล็งหน้าจอ (ที่สว่างอยู่ขวาฐาน) แล้วคลิกเพื่อเริ่มตั้งค่า","stage.calibration.completeObjective":"จบด่าน 4 แล้ว! ด่านต่อไป: โหลดเส้นพลาสติก (จะเปิดให้เล่นในเวอร์ชันถัดไป)","stage.calibration.completeMsg":"เยี่ยมเลย! น้องอ่านค่าระนาบเป็นแล้ว นี่คือทักษะสำคัญของช่าง 3D เลยนะ ด่านหน้าเราจะโหลดเส้นพลาสติกเข้าเครื่อง","interact.printerScreen":"หน้าจอสัมผัส (คลิกเพื่อตั้งค่าเครื่อง)","pscreen.langTitle":"เลือกภาษา / Select Language","pscreen.termsTitle":"ข้อตกลงการใช้งาน","pscreen.termsBody":"เครื่องพิมพ์ 3 มิตินี้ใช้เพื่อการเรียนรู้ โปรดใช้งานอย่างระมัดระวัง: หัวฉีดมีความร้อนสูง ห้ามสัมผัสขณะทำงาน และควรมีผู้ดูแลขณะใช้งานเสมอ","pscreen.accept":"ยอมรับ","pscreen.wifiTitle":"เชื่อมต่อ Wi-Fi","pscreen.connected":"เชื่อมต่อแล้ว ✓","pscreen.tzTitle":"เลือกโซนเวลา (ประเทศไทย)","pscreen.tzWrong":"โซนเวลานี้ไม่ตรงกับประเทศไทยนะ ลองใหม่","pscreen.selfcheckTitle":"ตรวจเช็กระบบ (Self-check)","pscreen.selfcheckNote":"เครื่องจะทดสอบว่าอุปกรณ์ทุกส่วนทำงานปกติ","pscreen.selfcheckStart":"เริ่มตรวจเช็ก","pscreen.checkMotor":"มอเตอร์แกน X/Y/Z ทำงานปกติ","pscreen.checkFan":"พัดลมระบายความร้อนปกติ","pscreen.checkHotend":"ชุดหัวฉีดตอบสนองปกติ","pscreen.checkSensor":"เซนเซอร์เส้นพลาสติกปกติ","pscreen.levelTitle":"ปรับระดับอัตโนมัติ (Auto-Leveling)","pscreen.round":"รอบ","pscreen.levelNote":"หัวพิมพ์จะแตะฐาน 25 จุด เพื่อวัดว่าฐานเอียงตรงไหนบ้าง (หน่วยเป็นมิลลิเมตร)","pscreen.levelStart":"เริ่มวัดระดับ 25 จุด","pscreen.levelRunning":"กำลังวัดระดับฐาน...","pscreen.levelQuestion":'จากค่าที่วัดได้ ฐานพิมพ์ "ได้ระนาบ" พอที่จะพิมพ์ไหม?',"pscreen.levelCriterion":"เกณฑ์: ทุกจุดต้องห่างจากศูนย์ไม่เกิน ±{tol} มม. (เขียว=ดี เหลือง=พอไหว แดง=เกินเกณฑ์)","pscreen.ansFlat":"ได้ระนาบ พร้อมพิมพ์ ✓","pscreen.ansTilted":"ยังเอียงไป ต้องปรับก่อน","pscreen.readWrongSaidFlat":"ลองดูช่องสีแดงอีกทีนะ มีจุดที่ค่าเกิน ±0.20 อยู่ แปลว่ามุมนั้นสูงเกินไป ยังพิมพ์ไม่ได้","pscreen.readWrongSaidTilted":"ลองไล่ดูตัวเลขอีกครั้งนะ ทุกจุดอยู่ในช่วง ±0.20 หมดเลย แบบนี้ถือว่าได้ระนาบแล้ว","pscreen.readOkTilted":"อ่านถูกต้อง! มุมหลังขวาสูงเกินเกณฑ์ ต้องสั่งปรับชดเชยก่อน","pscreen.readOkFlat":"อ่านถูกต้อง! ทุกจุดอยู่ในเกณฑ์ ฐานพร้อมพิมพ์แล้ว","pscreen.adjustBtn":"สั่งปรับชดเชยแล้ววัดใหม่ 🔧","pscreen.zOffsetTitle":"ค่า Z-offset ที่เครื่องตั้งให้","pscreen.mm":"มม.","pscreen.zOffsetBody":"Z-offset คือระยะชดเชยระหว่างปลายหัวฉีดกับผิวฐานพิมพ์ ถ้าตั้งพอดี ชั้นแรกจะเกาะฐานได้สวย","pscreen.finishBtn":"เสร็จสิ้นการตั้งค่า ✓","stage.filament.name":"ด่าน 5: โหลดเส้นพลาสติก","stage.filament.startToast":"เครื่องพร้อมแล้ว! ต่อไปโหลดเส้นพลาสติกเข้าเครื่อง","stage.filament.objective.hangSpool":"หยิบม้วนเส้นพลาสติกบนโต๊ะ แล้วคลิกก้านแขวน (บนสุดของเครื่อง) เพื่อแขวนม้วน","stage.filament.objective.cutFilament":"ตัดปลายเส้นให้พร้อมใช้: เล็งม้วนพลาสติกบนเครื่อง แล้วคลิกเพื่อใช้คีมตัด","stage.filament.objective.threadFilament":"ร้อยเส้นตามทาง: คลิกจุดสีเหลืองตามลำดับที่เส้นต้องเดินทางผ่าน จนถึงกดสลักล็อก","stage.filament.objective.heatExtrude":"ขั้นสุดท้าย: คลิกหน้าจอเครื่องเพื่อสั่งทำความร้อนหัวฉีด แล้วดันเส้น (ระวังลำดับนะ!)","stage.filament.completeObjective":"จบด่าน 5 แล้ว! ด่านสุดท้าย: พิมพ์ชิ้นงานแรก (จะเปิดให้เล่นในเวอร์ชันถัดไป)","stage.filament.completeMsg":'เส้นพลาสติกไหลสวยเลย! น้องจำหลักได้แม่นมาก — "ร้อนก่อน แล้วค่อยดัน" เสมอ ด่านสุดท้ายเราจะพิมพ์ชิ้นงานจริงกันแล้วนะ!',"interact.spoolPick":"ม้วนเส้นพลาสติก (คลิกเพื่อหยิบ)","interact.spoolHolderTarget":"ก้านแขวนม้วน (คลิกเพื่อแขวนม้วนที่ถืออยู่)","interact.filamentTip":"ปลายเส้นพลาสติก (คลิกเพื่อใช้คีมตัด)","interact.threadSensor":"เซนเซอร์เส้น (คลิกเพื่อร้อยเส้นผ่าน)","interact.threadExtruder":"ช่องเข้าหัวพิมพ์ (คลิกเพื่อสอดเส้น)","interact.threadLock":"สลักล็อกเส้น (คลิกเพื่อกดล็อก)","interact.heatScreen":"หน้าจอเครื่อง (คลิกเพื่อควบคุมหัวฉีด)","minigame.cut.title":"มินิเกม: ตัดปลายเส้นพลาสติก ✂️","minigame.cut.instruction":"ใช้คีมตัดปลายเส้นให้เฉียงประมาณ 45° — ปลายเฉียงแหลมจะสอดเข้ารูหัวพิมพ์ได้ง่าย (0° = ตัดตรง, 90° = ขนานเส้น)","minigame.cut.angleLabel":"มุมใบคีม","minigame.cut.angleValue":"{angle}°","minigame.cut.cutButton":"ตัด! ✂️","minigame.cut.tooBlunt":"มุมตรงเกินไป ปลายเส้นทู่ สอดเข้ารูยาก ลองเอียงใบคีมเพิ่มดู","minigame.cut.tooSteep":"เฉียงเกินไป ปลายจะยาวบางจนเปราะหักง่าย ลองลดมุมลงหน่อย","minigame.cut.success":"เฉียบ! ปลายเฉียง ~45° สอดเข้ารูง่ายแน่นอน","heat.title":"ควบคุมหัวฉีด (Hotend)","heat.heatButton":"ทำความร้อน {c}°C","heat.extrudeButton":"ดันเส้น (Extrude)","heat.heating":"กำลังทำความร้อน... รอให้ถึงอุณหภูมิเป้าหมายก่อนนะ","heat.reachedTemp":"ถึง {c}°C แล้ว! พร้อมดันเส้น","heat.notHotEnough":"ยังดันไม่ได้! ตอนนี้ {now}°C ต้องรอให้ถึง {c}°C ก่อน ไม่งั้นเส้นจะติดในหัวฉีด","heat.extruding":"กำลังดันเส้น... ดูพลาสติกที่ไหลออกมา","heat.flowSteady":"พลาสติกไหลสม่ำเสมอแล้ว ✓ โหลดเส้นสำเร็จ!","heat.finish":"เสร็จสิ้น ✓","feedback.pickSpoolFirst":"หยิบม้วนเส้นพลาสติกจากโต๊ะก่อนนะ (คลิกให้ลอยขึ้น) แล้วค่อยคลิกก้านแขวน","feedback.spoolHung":"แขวนม้วนเรียบร้อย!","feedback.wrongThreadOrder":'ยังไม่ถึงคิวจุดนั้นนะ ลองนึกดูว่าเส้นเดินทางจากม้วนแล้วต้องผ่านอะไร "ก่อน" จะเข้าหัวพิมพ์',"feedback.filamentLocked":"กดสลักล็อกเส้นแล้ว! เส้นพร้อมป้อนเข้าหัวฉีด","feedback.extrudeColdWhy":'จำหลักนี้ไว้นะ: พลาสติกแข็ง ๆ จะผ่านหัวฉีดได้ก็ต่อเมื่อหลอมก่อน ต้อง "ร้อนก่อน แล้วค่อยดัน" เสมอ',"stage.firstprint.name":"ด่าน 6: พิมพ์ชิ้นงานแรก","stage.firstprint.startToast":"ด่านสุดท้าย! ได้เวลาพิมพ์ชิ้นงานแรกของเราแล้ว","stage.firstprint.objective.insertUsb":"หยิบแฟลชไดรฟ์ (USB) สีน้ำเงินบนโต๊ะ แล้วคลิกพอร์ต USB ข้างฐานเครื่องเพื่อเสียบ","stage.firstprint.objective.selectFile":"คลิกหน้าจอเครื่อง เพื่อเลือกไฟล์ G-code ที่จะพิมพ์","stage.firstprint.objective.printing":"นั่งดูเครื่องพิมพ์ทีละชั้นแบบ time-lapse — กดปุ่ม ⏩ เพื่อเร่งเวลาได้","stage.firstprint.objective.coolDown":"พิมพ์เสร็จแล้ว! รอให้อุณหภูมิลดลงก่อน แล้วค่อยแกะชิ้นงาน","stage.firstprint.objective.removePrint":"บิดแผ่นรองพิมพ์เพื่อแกะชิ้นงาน","stage.firstprint.completeObjective":"จบเกมแล้ว! เดินสำรวจเครื่องต่อได้ตามสบาย หรือส่งออกข้อมูลการเล่น","stage.firstprint.wobbleNotice":"เอ๊ะ... รู้สึกไหมว่าเครื่องสั่น ๆ แปลก ๆ ระหว่างพิมพ์นะ","interact.usb":"แฟลชไดรฟ์ USB — มีไฟล์ G-code (คลิกเพื่อหยิบ)","interact.usbPort":"พอร์ต USB (คลิกเพื่อเสียบแฟลชไดรฟ์ที่ถืออยู่)","interact.fileScreen":"หน้าจอเครื่อง (คลิกเพื่อเลือกไฟล์พิมพ์)","pscreen.fileTitle":"เลือกไฟล์จาก USB","print.printingTitle":"กำลังพิมพ์: {file}","print.speedButton":"เร่งเวลา ×{x}","print.speedNormal":"ความเร็วปกติ ×1","print.watching":"หัวพิมพ์กำลังวางพลาสติกทีละชั้น สังเกตชิ้นงานที่ค่อย ๆ โตขึ้นบนฐาน","print.printDone":"พิมพ์ครบทุกชั้นแล้ว! 🎉","print.coolTitle":"กำลังลดอุณหภูมิ (Cool down)","print.coolWait":"ฐานพิมพ์ยังร้อนอยู่ รอสักครู่ให้เย็นก่อนนะ","print.coolReady":"อุณหภูมิปลอดภัยแล้ว กดแกะชิ้นงานได้เลย!","print.removeButton":"บิดแผ่นแกะชิ้นงาน 🖐️","print.tooHot":"ร้อนอยู่! ตอนนี้ {temp}°C ยังแตะไม่ได้ รอให้เย็นกว่านี้ก่อน","print.removed":"โป๊ะ! ชิ้นงานหลุดออกจากแผ่นอย่างง่ายดาย","feedback.pickUsbFirst":"หยิบแฟลชไดรฟ์จากโต๊ะก่อนนะ แล้วค่อยคลิกพอร์ต USB","feedback.usbInserted":"เสียบ USB เรียบร้อย เครื่องอ่านไฟล์เจอแล้ว!","feedback.removeTooHotWhy":"ใจเย็น ๆ นะ ฐานพิมพ์เพิ่งทำงานเสร็จยังร้อนมาก แตะตอนนี้อาจลวกมือ แล้วชิ้นงานที่ยังอุ่นก็นิ่ม เสียรูปง่ายด้วย","gameover.title":"ยินดีด้วย! ประกอบเครื่องพิมพ์ 3 มิติสำเร็จครบทุกด่าน","gameover.body":"น้องผ่านครบทั้ง 6 ด่าน: แกะกล่อง → ขึ้นโครง → เดินสายไฟ → ตั้งค่า → โหลดเส้น → พิมพ์ชิ้นงานแรก เก่งมาก ๆ เลย!","gameover.qualityGood":"✨ ชิ้นงานออกมาเนี้ยบมาก! เพราะน้องขันน็อตแน่นพอดีตั้งแต่ด่าน 2 โครงเครื่องเลยมั่นคงตลอดการพิมพ์","gameover.qualityLoose":"🔍 สังเกตไหมว่าชั้นงานเลื่อนเบี้ยวไปข้าง? นั่นเป็นเพราะน็อตที่ปล่อยหลวมไว้ตั้งแต่ด่าน 2 ทำให้เครื่องสั่นระหว่างพิมพ์ — เห็นไหมว่าการตัดสินใจเล็ก ๆ ส่งผลถึงปลายทางเลยนะ","gameover.totalTime":"เวลาเล่นรวม","gameover.exportReminder":'อย่าลืมกดปุ่ม "ส่งออกข้อมูล (CSV/JSON)" ด้านล่างซ้าย เพื่อบันทึกผลการเล่นให้คุณครูนะ',"gameover.continue":"เดินสำรวจต่อ ➜","gameover.mentorBye":"ภูมิใจในตัวน้องมากเลย! ตอนนี้เดินดูเครื่องได้ตามสบาย แล้วเจอกันใหม่ในโหมดซ่อมบำรุงนะ 🤖💙","minigame.blade.title":"มินิเกม: กะระยะใบมีด ✂️","minigame.blade.instruction":"เลื่อนปรับความลึกใบมีดแล้วกดตัด — เทปหนาประมาณ {tape} มม. แต่ระวัง! ชิ้นส่วนด้านในอยู่ลึกจากผิวกล่องราว {parts} มม.","minigame.blade.layerTape":"เทปกาว","minigame.blade.layerGap":"ฝากล่อง + ช่องว่าง","minigame.blade.layerParts":"ชิ้นส่วนด้านใน","minigame.blade.depthLabel":"ความลึกใบมีด","minigame.blade.depthValue":"{depth} มม.","minigame.blade.cutButton":"ตัดเลย! ✂️","minigame.blade.tooShallow":"เทปยังไม่ขาดเลย ใบมีดตื้นไปนิดนึง ลองปรับเพิ่มดูนะ","minigame.blade.tooDeep":"โอ๊ะ! ใบมีดลึกเกินไป โดนชิ้นส่วนด้านในแล้ว — เริ่มใหม่อีกครั้งนะ","minigame.blade.success":"เยี่ยม! กรีดเทปขาดพอดี ไม่โดนของข้างใน","minigame.screw.title":"มินิเกม: ขันน็อตยึดโครง 🔧","minigame.screw.boltInstruction":"เลือกน็อตให้ถูกขนาด — คู่มือบอกว่า รูยึดลึก 14 มม. เส้นผ่านศูนย์กลาง 3 มม.","minigame.screw.boltWrong":"ขนาดนี้ไม่พอดีกับรูยึดนะ ลองเทียบตัวเลขในชื่อน็อตกับคู่มืออีกที","minigame.screw.gaugeInstruction":'น็อตตัวที่ {current}/{total} — กดปุ่มค้างไว้เพื่อขัน แล้วปล่อยเมื่อเข็มอยู่โซนสีเขียว "พอดี" (กดค้าง Space ก็ได้)',"minigame.screw.zoneLoose":"หลวม","minigame.screw.zoneOk":"พอดี","minigame.screw.zoneOver":"แน่นเกิน","minigame.screw.holdButton":"กดค้างเพื่อขัน 🔧","minigame.screw.resultLoose":"อืม... น็อตยังขยับได้อยู่เลย จะเอายังไงดี?","minigame.screw.resultOk":"แน่นพอดี! ยึดโครงได้มั่นคงเลย","minigame.screw.resultOver":"แน่นเกินไป! เกลียวปีนแล้ว ต้องเปลี่ยนน็อตแล้วขันตัวนี้ใหม่","minigame.screw.keepTighten":"ขันต่อให้แน่น","minigame.screw.leaveLoose":"ปล่อยไว้แบบนี้แหละ","minigame.screw.leftLooseNote":"โอเค... แต่พี่ว่าน็อตหลวม ๆ แบบนี้อาจมีผลอะไรตามมาทีหลังนะ","interact.printerBox":"กล่องพัสดุ — เครื่องพิมพ์ 3 มิติ Ender 3 V3 KE","interact.boxCut":"กล่องพัสดุ (คลิกเพื่อใช้คัตเตอร์กรีดเทป)","interact.boxOpened":"กล่องพัสดุ (เปิดแล้ว)","interact.foam":"แผ่นโฟมกันกระแทก (คลิกเพื่อยกออก)","interact.mysteryPart":"ชิ้นส่วน (คลิกเพื่อหยิบ)","interact.silhouette":"เงาของ: {name} (คลิกเพื่อวางชิ้นที่ถืออยู่)","interact.table":"โต๊ะทำงาน","interact.assemblyBase":"เครื่องที่กำลังประกอบ (คลิกเพื่อวางชิ้นที่ถืออยู่)","interact.screwPoint":"จุดน็อต (คลิกเพื่อขัน)","interact.mount":"จุดติดตั้ง: {name} (คลิกเพื่อติดชิ้นที่ถืออยู่)","interact.cable":"{name} (คลิกเพื่อหยิบ)","interact.port":"พอร์ตเสียบสาย (คลิกเพื่อเสียบสายที่ถืออยู่)","interact.portConnected":"เสียบสายแล้ว ✓","interact.clip":"คลิปล็อกสาย (คลิกเพื่อกดล็อก)","interact.voltageSwitch":"สวิตช์แรงดันไฟ — ตอนนี้ตั้งไว้ {v}V (คลิกเพื่อปรับ)","interact.powerOutlet":"ปลั๊กไฟบ้าน 220V (คลิกเพื่อเสียบปลั๊กเครื่อง)","feedback.bladeTooDeep":"จำไว้นะ ของบอบบางอยู่ข้างในกล่อง กรีดแค่ให้เทปขาดก็พอ","feedback.pickFirst":"หยิบชิ้นส่วนจากแถวหน้าก่อนนะ แล้วค่อยคลิกเงา","feedback.wrongSilhouette":'ยังไม่ใช่ชิ้นนี้นะ เงานี้คือ "{name}" — ลองสังเกตรูปร่างเทียบกันอีกที',"feedback.rightSilhouette":"ถูกต้อง! นี่คือ {name}","feedback.needGantryFirst":"ยังก่อนนะ ขั้นนี้ต้องวางโครงเสาแกน Z (Gantry) ลงฐานก่อน ชิ้นอื่นค่อยติดทีหลัง","feedback.gantryPlaced":"Gantry ลงตำแหน่งแล้ว! ต่อไปขันน็อตยึดให้แน่น","feedback.wrongMount":'จุดนี้สำหรับ "{name}" นะ ลองดูชิ้นที่ถืออยู่อีกทีว่าใช่ไหม',"feedback.mounted":"ติดตั้ง {name} เรียบร้อย!","feedback.pickCableFirst":"หยิบม้วนสายจากโต๊ะก่อนนะ แล้วค่อยคลิกพอร์ต","feedback.wrongPort":"สายเส้นนี้ไม่ได้ต่อกับชิ้นส่วนตรงนี้นะ ลองอ่านชื่อสายแล้วนึกดูว่าชิ้นส่วนนั้นอยู่ตรงไหนของเครื่อง","feedback.cableConnected":"เสียบสายเข้าพอร์ตเรียบร้อย!","feedback.cablesDone":"สายครบทั้ง 4 เส้นแล้ว! ต่อไปเก็บสายให้เรียบร้อย","voltage.title":"สวิตช์เลือกแรงดันไฟ ⚡","voltage.instruction":"เครื่องพิมพ์ต้องตั้งแรงดันไฟให้ตรงกับไฟบ้านก่อนเสียบปลั๊ก — ลองสังเกตป้ายที่ปลั๊กไฟบ้านดูนะว่าบ้านเราใช้กี่โวลต์","voltage.current":"ตอนนี้สวิตช์ตั้งไว้ที่: {v}V","voltage.set":"ตั้งสวิตช์เป็น {v}V แล้ว","voltage.close":"ปิดหน้าต่าง","shortcircuit.title":"ลัดวงจร!","shortcircuit.body":"เปรี๊ยะ!! ประกายไฟกระเด็นออกจากเครื่อง... แรงดันไฟที่ตั้งไว้ไม่ตรงกับไฟบ้าน วงจรภายในเสียหาย โชคดีที่นี่คือการจำลอง — ในชีวิตจริงเครื่องอาจพังถาวรหรือเกิดไฟไหม้ได้ ต้องกลับไปเริ่มต่อสายใหม่ตั้งแต่ต้นด่าน","shortcircuit.restart":"เริ่มด่านใหม่","debrief.title":"จบ{stage}","debrief.time":"เวลาที่ใช้","debrief.minuteUnit":"นาที","debrief.errors":"พลาดไป","debrief.hints":"ใช้คำใบ้","debrief.continue":"ไปต่อ ➜","debrief.correct":"ใช่เลย! เข้าใจถูกต้องแล้ว 🎯","debrief.incorrect":"เกือบถูกแล้ว — คำตอบที่ใช่คือ: {answer}","explore.enterToast":"โหมดสำรวจเปิดแล้ว! เล็งชิ้นส่วนไหนก็ได้แล้วคลิกเพื่อดูข้อมูล (กด X เพื่อปิด)","explore.partLabel":"🔍 {name} (คลิกเพื่อดูข้อมูล)","explore.quizQuestion":'ก่อนดูเฉลย ลองทายก่อน: "{name}" ทำหน้าที่อะไร?',"explore.quizRight":"ถูกต้อง! รู้จักชิ้นนี้ดีเลย 🎯","explore.quizWrong":"ยังไม่ใช่นะ เดี๋ยวดูข้อมูลจริงกัน แล้วครั้งหน้าจะจำได้แน่นอน","explore.functionLabel":"หน้าที่","explore.connectsLabel":"เชื่อมต่อกับ","explore.close":"ปิด ✓","repair.title":"ภารกิจซ่อมบำรุง — คิดแบบวิศวกร","repair.step.identify":"ระบุปัญหา","repair.step.hypothesize":"ตั้งสมมติฐาน","repair.step.fix":"เลือกวิธีแก้","repair.step.test":"ทดสอบ","repair.step.conclude":"สรุป","repair.observedButton":"สังเกตอาการครบแล้ว ไปตั้งสมมติฐานกัน ➜","repair.hypothesisQuestion":'จากอาการที่สังเกตได้ น้องคิดว่า "สาเหตุ" น่าจะเป็นอะไร?',"repair.fixQuestion":'สมมติฐานถูกต้อง! ทีนี้จะ "แก้" ยังไงดี?',"repair.hypothesisRight":"สมเหตุสมผลมาก! อาการทุกอย่างชี้ไปทางนี้จริง ๆ","repair.fixRight":"เลือกได้ตรงจุด! ลงมือแก้แล้วไปทดสอบกัน","repair.genericWhyNot":"ยังไม่น่าใช่นะ ลองอ่านอาการอีกรอบแล้วคิดดูใหม่","repair.testQuestion":"แก้เสร็จแล้ว — ขั้นสุดท้ายของวิศวกรคือทดสอบว่าหายจริงไหม","repair.testButton":"🖨️ ทดสอบพิมพ์","repair.solved":'ซ่อม "{name}" สำเร็จ!',"repair.concludeRecap":"น้องเพิ่งใช้กระบวนการออกแบบเชิงวิศวกรรมครบทุกขั้น: สังเกต → ตั้งสมมติฐาน → แก้ → ทดสอบ — นี่คือวิธีที่วิศวกรจริง ๆ ใช้แก้ปัญหาทุกวัน","repair.wrongGuesses":"เดาพลาดไป","repair.solvedCount":"เคสที่แก้ได้","repair.nextCase":"รับเคสต่อไป 🔧","repair.replayCase":"สุ่มเคสซ้ำอีกรอบ 🔁","repair.closeMode":"พักก่อน ปิดโหมดซ่อม","repair.mentorBye":"ฝีมือระดับช่างซ่อมแล้วนะเนี่ย! กลับมาฝึกเคสใหม่ได้เสมอเลย","hud.dashboardButton":"👩‍🏫 แดชบอร์ดครู","stage.m0.name":"ก่อนเริ่มด่าน","stage.m0.objective":"เดินสำรวจห้องเวิร์กชอปก่อนเริ่มภารกิจ","stage.explore.name":"โหมดสำรวจ (X-ray)","stage.troubleshoot.name":"โหมดซ่อมบำรุง","dash.title":"แดชบอร์ดครู","dash.sessionInfo":"รหัสผู้เล่น: {code} | เหตุการณ์ที่บันทึก: {n} รายการ (รหัสนิรนาม ไม่เก็บชื่อจริง)","dash.stageTable":"สรุปรายด่าน","dash.colStage":"ด่าน/โหมด","dash.colTime":"เวลา (นาที:วินาที)","dash.colAttempts":"ความพยายาม","dash.colErrors":"พลาด","dash.colHints":"คำใบ้","dash.colScore":"คะแนน","dash.topErrors":"จุดที่พลาดบ่อย","dash.times":"ครั้ง","dash.noData":"ยังไม่มีข้อมูล — ให้นักเรียนเล่นก่อนนะ","dash.noErrors":"ยังไม่มีความผิดพลาดเลย เก่งมาก!","dash.exportSummary":"ส่งออกสรุปรายด่าน (CSV)","dash.exportEvents":"ส่งออก events (CSV+JSON)","dash.upload":"อัปโหลดเก็บที่เซิร์ฟเวอร์","dash.uploadDone":"อัปโหลดข้อมูลขึ้นเซิร์ฟเวอร์แล้ว","dash.uploadFail":"อัปโหลดไม่สำเร็จ — ใช้ปุ่มส่งออกไฟล์แทนได้","dash.classTitle":"รวมทั้งชั้นเรียน","dash.classHelp":"เลือกไฟล์ events JSON ของนักเรียนหลายคน (จากปุ่มส่งออกของแต่ละเครื่อง) เพื่อรวมเป็นไฟล์เดียว 1 แถว = 1 นักเรียน","dash.classLoaded":"เพิ่ม {loaded} ไฟล์ — รวมนักเรียนทั้งหมด {total} คน","dash.exportClass":"ส่งออกไฟล์รวมชั้นเรียน (CSV)","dash.close":"ปิดแดชบอร์ด","task.blade_depth":"กะระยะใบมีด","task.silhouette_match":"จับคู่เงาชิ้นส่วน","task.place_gantry":"วาง Gantry","task.bolt_select":"เลือกขนาดน็อต","task.tighten":"ขันน็อต","task.mount_part":"ติดตั้งชิ้นส่วน","task.connect_cable":"เสียบสายไฟ","task.power_on":"สวิตช์แรงดันไฟ/เสียบปลั๊ก","task.set_timezone":"เลือกโซนเวลา","task.read_level":"อ่านค่าระนาบ","task.cut_filament":"ตัดปลายเส้น","task.thread_order":"ลำดับการร้อยเส้น","task.extrude_too_early":"ดันเส้นก่อนร้อนพอ","task.remove_too_hot":"แกะชิ้นงานตอนยังร้อน","task.edp_hypothesize":"ตั้งสมมติฐาน (ซ่อม)","task.edp_fix":"เลือกวิธีแก้ (ซ่อม)","task.explore_quiz":"คำถามโหมดสำรวจ","export.done":"บันทึกไฟล์ข้อมูลเรียบร้อยแล้ว","export.empty":"ยังไม่มีข้อมูลเหตุการณ์ให้ส่งออก"},sg=ig;function E(i,e){let t=sg[i]??i;if(e)for(const[n,s]of Object.entries(e))t=t.replaceAll(`{${n}}`,String(s));return t}function rg(i=document){i.querySelectorAll("[data-i18n]").forEach(e=>{const t=e.dataset.i18n;t&&(e.textContent=E(t))})}class ag{stage="scaffold_explore";subStep="walkaround";objectiveKey="stage.m0.objective";playerLastAction="";errorsThisStep=0;stagesCompleted=0;totalStages=6;flags={looseScrew:!1};criticalNode=null;toMentorState(e,t,n,s=!1){return{stage:this.stage,subStep:this.subStep,objective:e,playerLastAction:this.playerLastAction,errorsThisStep:this.errorsThisStep,scaffoldLevel:n,requestType:t,isCriticalNode:s,criticalNodeId:this.criticalNode??void 0}}}const Y=new ag,ts={voltage_switch:"หยุดก่อน! ตรวจสวิตช์แรงดันไฟด้านหลังเครื่องให้ตรงกับไฟบ้านก่อนเสียบปลั๊กเสมอ ถ้าตั้งผิดเครื่องอาจเสียหายได้",nozzle_temperature:"ระวัง หัวฉีดร้อนมาก (240°C) อย่าสัมผัสด้วยมือเปล่า"},og={scaffold_explore:{walkaround:["ลองเดินไปรอบ ๆ ห้องดูก่อนนะ มีอะไรวางอยู่บนโต๊ะกลางห้องน้า?","เดินเข้าไปใกล้โต๊ะ แล้วเล็งเป้ากลางจอไปที่กล่องสีน้ำตาล","เล็งกล่องพัสดุบนโต๊ะให้ขึ้นชื่อ แล้วคลิกซ้ายหนึ่งครั้งเลย!"]},unboxing:{cut_tape:["ในกล่องมีของบอบบางอยู่นะ คิดดูว่าใบมีดควรลึกแค่ไหนถึงจะตัดเทปขาดพอดีโดยไม่โดนของข้างใน",'อ่านข้อมูลในมินิเกมดี ๆ เทปหนากี่มิลลิเมตร แล้วชิ้นส่วนอยู่ลึกเท่าไร ใบมีดต้องอยู่ "ระหว่าง" สองค่านั้น',"ตั้งความลึกให้มากกว่าความหนาเทปนิดหน่อย แต่ไม่เกินระยะที่ชิ้นส่วนวางอยู่ แล้วกดตัดเลย!"],remove_foam:["เปิดกล่องแล้วเห็นอะไรสีขาว ๆ ที่ปากกล่องไหม?","แผ่นโฟมมีไว้กันกระแทกตอนขนส่ง ยกออกก่อนถึงจะหยิบชิ้นส่วนได้","เล็งแผ่นโฟมสีขาวบนปากกล่อง แล้วคลิกเพื่อยกออกเลย"],silhouette:["สังเกตรูปร่างของเงาแต่ละอันสิ ชิ้นไหนหน้าตาเหมือนกันบ้างนะ?","ลองเล็งที่เงาเพื่อดูชื่อชิ้นส่วน แล้วนึกดูว่าชิ้นไหนบนโต๊ะน่าจะเป็นชิ้นนั้น เช่น ม้วนพลาสติกต้องกลม ๆ แน่เลย","หยิบชิ้นที่รูปร่างตรงกับเงาเป๊ะ ๆ เช่น เงาสูง ๆ มีสองเสาคือ Gantry ส่วนเงาแบน ๆ ใหญ่คือฐานเครื่อง"],debrief:["ลองนึกย้อนดูว่าตอนกรีดเทป ถ้าใบมีดลึกเกินไปจะเกิดอะไรขึ้น"]},structure_assembly:{place_gantry:["โครงใหญ่ที่สุดที่มีสองเสาตั้ง ๆ นั่นแหละคือตัวแรกที่ต้องขึ้นก่อน","หยิบ Gantry (โครงสองเสา) จากบนโต๊ะ แล้วมองหาฐานเครื่องกลางโต๊ะ","คลิกหยิบ Gantry ให้ลอยขึ้น แล้วคลิกที่ฐานเครื่องกลางโต๊ะเลย"],tighten:["โครงวางแล้วแต่ยังโยกได้อยู่นะ อะไรที่ช่วยยึดโลหะสองชิ้นเข้าด้วยกันน้า?","เห็นจุดสีเหลืองที่โคนเสา Gantry ไหม? นั่นคือตำแหน่งน็อต","เล็งจุดน็อตสีเหลืองแล้วคลิก จากนั้นเลือกขนาดน็อตตามคู่มือ (ลึก 14 มม. ⌀3 มม.) แล้วขันให้เข็มอยู่โซนเขียว"],mount_parts:["เหลืออีก 3 ชิ้น สังเกตเงาดำ ๆ บนเครื่องสิ อยู่ตรงไหนบ้าง?","ลองเล็งเงาแต่ละจุดเพื่อดูชื่อ แล้วหาชิ้นส่วนที่รูปร่างตรงกันบนโต๊ะ","หน้าจอติดขวาฐาน ก้านแขวนม้วนอยู่บนสุดของ Gantry ส่วนกล่องเล็ก ๆ มีรูคือเซนเซอร์เส้น"],debrief:["นึกถึงตอนขันน็อตดูนะ ความแน่นมีผลกับความมั่นคงของโครงยังไง"]},wiring_power:{connect_cables:["ชื่อบนม้วนสายบอกอยู่แล้วว่าสายนั้นเป็นของชิ้นส่วนไหน ลองหาชิ้นส่วนนั้นบนเครื่องดู","หน้าจออยู่ขวาฐาน หัวฉีดคือกล่องแดงบนราง ส่วนมอเตอร์อยู่ตามแนวแกนที่มันขยับ","หยิบสายทีละเส้น เดินดูรอบเครื่อง แล้วคลิกพอร์ตสีน้ำเงินเข้มที่อยู่ติดกับชิ้นส่วนตามชื่อสาย"],clip_cables:["สายไฟที่ห้อยไปมาอาจไปเกี่ยวชิ้นส่วนที่ขยับได้นะ ต้องเก็บให้เรียบร้อย","มองหาคลิปสีเหลืองด้านหลังฐานเครื่องสิ","คลิกคลิปสีเหลืองทั้ง 3 จุดที่หลังฐานเพื่อกดล็อกสายเลย"],voltage_switch:["หยุดก่อน! ตรวจสวิตช์แรงดันไฟด้านหลังเครื่องให้ตรงกับไฟบ้านก่อนเสียบปลั๊กเสมอ ถ้าตั้งผิดเครื่องอาจเสียหายได้"],debrief:["ลองนึกดูว่าถ้าเสียบปลั๊กโดยไม่ตรวจแรงดันไฟ จะเกิดอะไรกับวงจรในเครื่อง"]},calibration:{setup_wizard:["เครื่องเปิดแล้ว หน้าจอที่สว่างอยู่ก็เหมือนมือถือเลย ลองเข้าไปกดดูสิ","เดินไปใกล้ ๆ เครื่อง แล้วเล็งหน้าจอสีฟ้าที่ขวาของฐาน","คลิกหน้าจอ แล้วทำตามขั้นตอน: ภาษา → ข้อตกลง → Wi-Fi → โซนเวลา (ประเทศไทยใช้ GMT+7 นะ)"],self_check:["ก่อนใช้เครื่องจริงต้องให้เครื่องตรวจตัวเองก่อน กดปุ่มเริ่มตรวจเช็กเลย"],auto_level:["ดูสีของช่องในตารางสิ สีบอกอะไรเราบ้างนะ?","เทียบตัวเลขแต่ละช่องกับเกณฑ์ ±0.20 มม. ถ้ามีช่องไหนเกิน แปลว่าตรงนั้นเอียง","มีช่องสีแดงไหม? ถ้ามี = ยังไม่ได้ระนาบ ต้องกดปรับชดเชย ถ้าทุกช่องเขียว/เหลือง = พร้อมพิมพ์"],debrief:["นึกถึงตอนดูค่า Z-offset สิ มันคือระยะระหว่างอะไรกับอะไรนะ"]},filament_loading:{hang_spool:["ม้วนพลาสติกหนักนะ ต้องมีที่แขวนให้มันหมุนคลายเส้นได้","จำก้านแขวนม้วนที่เราติดไว้บนสุดของ Gantry ได้ไหม?","คลิกม้วนบนโต๊ะให้ลอยขึ้น แล้วคลิกก้านแขวนบนสุดของเครื่อง"],cut_filament:["ปลายเส้นที่ใช้งานมาแล้วมักบวมหรือทู่ ต้องตัดใหม่ก่อนสอด","ปลายแบบไหนถึงจะสอดเข้ารูเล็ก ๆ ง่ายนะ ทู่ ๆ หรือแหลม ๆ?","เล็งม้วนบนเครื่องแล้วคลิก จากนั้นตั้งมุมคีมราว 45° แล้วตัดเลย"],thread_filament:["เส้นต้องเดินทางจากม้วนไปหัวพิมพ์ แต่ระหว่างทางต้องผ่านอะไรบ้างนะ?","เครื่องต้องรู้ว่าเส้นหมดหรือยัง — อุปกรณ์ไหนทำหน้าที่นั้น? เส้นต้องผ่านมันก่อน","ลำดับคือ: เซนเซอร์เส้น → ช่องเข้าหัวพิมพ์ → กดสลักล็อก คลิกตามนี้เลย"],heat_extrude:["ระวัง หัวฉีดร้อนมาก (240°C) อย่าสัมผัสด้วยมือเปล่า"],debrief:["นึกดูว่าพลาสติกแข็ง ๆ จะไหลผ่านรูเล็ก ๆ ได้ยังไง ต้องเกิดอะไรกับมันก่อน"]},first_print:{insert_usb:["ไฟล์ชิ้นงานอยู่ในแฟลชไดรฟ์สีน้ำเงินบนโต๊ะนั่นไง","หยิบแฟลชไดรฟ์แล้วมองหาช่องเสียบเล็ก ๆ ข้างฐานเครื่อง","คลิกแฟลชไดรฟ์ให้ลอยขึ้น แล้วคลิกพอร์ต USB ที่ข้างฐานด้านขวา"],select_file:["เครื่องอ่าน USB เจอแล้ว ที่เหลือก็สั่งงานผ่านหน้าจอเหมือนเดิม","คลิกหน้าจอเครื่อง แล้วเลือกไฟล์ .gcode ที่อยากพิมพ์"],printing:["นั่งดูเพลิน ๆ ได้เลย หรือถ้าใจร้อนก็กดปุ่มเร่งเวลา ⏩ ในแผงขวามือ"],cool_down:["เพิ่งพิมพ์เสร็จร้อน ๆ อยู่นะ ดูตัวเลขอุณหภูมิในแผงขวามือก่อนตัดสินใจ","รอให้อุณหภูมิต่ำกว่า 45°C ก่อน แล้วค่อยกดแกะชิ้นงาน"],remove_print:["แผ่นรองพิมพ์งอได้ บิดเบา ๆ ชิ้นงานก็เด้งหลุดเลย"],debrief:["นึกถึงตอนรอเครื่องเย็นสิ ถ้าไม่รอจะเกิดอะไรกับมือเรากับชิ้นงานบ้าง"]}},cg="ลองสังเกตเป้าหมายของภารกิจที่มุมซ้ายบนดูนะ แล้วค่อย ๆ ทำทีละขั้น ถ้าพลาดก็ลองใหม่ได้เสมอ!";function lg(i,e,t){const n=og[i]?.[e];return!n||n.length===0?cg:n[Math.min(t,n.length-1)]}const hg=8e3;let Ma=!1;const sc=new Map;function el(){return Ma}function dg(i){return{message:ts[i],hintLevel:0,revealAnswer:!0,source:"critical"}}async function tl(i){if(i.isCriticalNode){const n=i.criticalNodeId??i.subStep;if(n in ts)return dg(n)}const e=`${i.stage}/${i.subStep}`,t=sc.get(e)??0;sc.set(e,t+1);try{const n=new AbortController,s=setTimeout(()=>n.abort(),hg),r=await fetch("/api/mentor",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gameState:i}),signal:n.signal});if(clearTimeout(s),!r.ok)throw new Error(`mentor proxy ตอบกลับ ${r.status}`);const a=await r.json();if(typeof a.message!="string"||a.message.length===0)throw new Error("รูปแบบคำตอบจาก mentor proxy ไม่ถูกต้อง");return Ma=!0,{message:a.message,hintLevel:typeof a.hintLevel=="number"?a.hintLevel:t+1,revealAnswer:a.revealAnswer===!0,source:"ai"}}catch(n){return Ma=!1,X.log(i.stage,"mentor_msg",null,{fallback:!0,reason:n instanceof Error?n.message:String(n)}),{message:lg(i.stage,i.subStep,t),hintLevel:t+1,revealAnswer:!1,source:"fallback"}}}const ug=[{id:"base",nameTh:"ฐานเครื่อง (Base)",functionTh:"เป็นโครงหลักด้านล่าง มีแผ่นรองพิมพ์ มอเตอร์แกน Y และเมนบอร์ดควบคุมอยู่ข้างใน",connectsTh:"ยึดกับเสาแกน Z (Gantry) ด้วยน็อต และรับสายจากหน้าจอ มอเตอร์ และหัวฉีดเข้าเมนบอร์ดในฐาน"},{id:"gantry",nameTh:"เสาแกน Z / Gantry",functionTh:"โครงตั้งที่พาหัวพิมพ์เลื่อนซ้าย-ขวา (แกน X) และขึ้น-ลง (แกน Z)",connectsTh:"ยึดกับฐานด้วยน็อต M3×14 มีรางแกน X หัวพิมพ์ และมอเตอร์แกน Z ติดอยู่บนตัวมัน"},{id:"screen",nameTh:"หน้าจอสัมผัส",functionTh:"ใช้สั่งงานและตั้งค่าเครื่องทุกอย่าง เช่น ปรับระดับ สั่งพิมพ์ ทำความร้อน",connectsTh:"ติดขวาฐานเครื่อง เสียบสายแพเข้าเมนบอร์ดในฐาน"},{id:"spool",nameTh:"ม้วนเส้นพลาสติก (Filament)",functionTh:"เป็นวัตถุดิบพลาสติกที่ถูกหลอมในหัวฉีดเพื่อพิมพ์ชิ้นงานทีละชั้น",connectsTh:"แขวนบนก้านแขวนม้วน ปล่อยเส้นผ่านเซนเซอร์เส้นเข้าสู่หัวพิมพ์"},{id:"spool_holder",nameTh:"ก้านแขวนม้วน (Spool Holder)",functionTh:"รองรับม้วนเส้นพลาสติกให้หมุนคลายเส้นได้ลื่นระหว่างพิมพ์",connectsTh:"ติดตั้งบนสุดของ Gantry ม้วนเส้นพลาสติกเสียบเข้ากับแกนของมัน"},{id:"runout_sensor",nameTh:"เซนเซอร์เส้น (Runout Sensor)",functionTh:"ตรวจว่าเส้นพลาสติกหมดหรือขาดระหว่างพิมพ์ แล้วสั่งหยุดเครื่องอัตโนมัติ",connectsTh:"อยู่ระหว่างม้วนกับหัวพิมพ์ (เส้นร้อยผ่านตัวมัน) ต่อสายสัญญาณเข้าเมนบอร์ด"},{id:"screw_bag",nameTh:"ถุงน็อตและเครื่องมือ",functionTh:"รวมน็อตหลายขนาดและประแจหกเหลี่ยมสำหรับประกอบและซ่อมบำรุงเครื่อง",connectsTh:"น็อตใช้ยึดจุดต่อโครงทุกจุด เช่น Gantry กับฐาน และจุดติดตั้งอุปกรณ์เสริม"}],Fa={parts:ug},pi=Fa.parts,Cr=Object.fromEntries(pi.map(i=>[i.id,i]));class fg{constructor(e){this.deps=e}active=!1;explorables=[];prevInteractables=[];prevState=new Map;fadedMaterials=[];quizAsked=new Set;panelOpen=!1;toggle(){this.panelOpen||(this.active?this.exit():this.enter())}enter(){this.active=!0,this.explorables=[],this.deps.scene.traverse(e=>{const t=typeof e.userData.interactId=="string"&&e.userData.interactId.startsWith("part:")?e.userData.interactId.slice(5):void 0,n=e.userData.partId??t;n&&Cr[n]&&!this.explorables.includes(e)&&(this.prevState.set(e,{interactId:e.userData.interactId,labelText:e.userData.labelText}),e.userData.exploreId=n,e.userData.interactId=`explore:${n}`,e.userData.labelText=E("explore.partLabel",{name:Cr[n].nameTh}),this.explorables.push(e))}),this.prevInteractables=[...this.deps.interactables],this.deps.interactables.length=0,this.deps.interactables.push(...this.explorables),this.fadedMaterials=[];for(const e of this.explorables)e.traverse(t=>{t instanceof Ne&&t.material instanceof Ze&&(t.material.transparent=!0,t.material.opacity=.55,this.fadedMaterials.push(t.material))});X.log("explore_xray","choice","architecture",{task:"explore_toggle",active:!0}),this.deps.hud.toast(E("explore.enterToast")),this.deps.hud.setExploreActive(!0)}exit(){this.active=!1;for(const e of this.fadedMaterials)e.opacity=1,e.transparent=!1;this.fadedMaterials=[];for(const e of this.explorables){const t=this.prevState.get(e);t?.interactId!==void 0?e.userData.interactId=t.interactId:delete e.userData.interactId,t?.labelText!==void 0?e.userData.labelText=t.labelText:delete e.userData.labelText,delete e.userData.exploreId}this.prevState.clear(),this.explorables=[],this.deps.interactables.length=0,this.deps.interactables.push(...this.prevInteractables),this.prevInteractables=[],X.log("explore_xray","choice","architecture",{task:"explore_toggle",active:!1}),this.deps.hud.setExploreActive(!1)}handleInteract(e){if(!e.interactId.startsWith("explore:")||this.panelOpen)return;const t=Cr[e.interactId.slice(8)];t&&(X.log("explore_xray","choice","architecture",{task:"explore_view",part:t.id}),this.quizAsked.has(t.id)?this.showInfoPanel(t):(this.quizAsked.add(t.id),this.showQuizThenInfo(t)))}showQuizThenInfo(e){this.panelOpen=!0,this.deps.enterUiMode();const t=pi.findIndex(u=>u.id===e.id),n=[pi[(t+1)%pi.length],pi[(t+3)%pi.length]],s=[{text:e.functionTh,correct:!0},{text:n[0].functionTh,correct:!1},{text:n[1].functionTh,correct:!1}],a=[t%3,(t+1)%3,(t+2)%3].map(u=>s[u]),o=document.createElement("div");o.className="overlay-screen",o.innerHTML=`
      <div class="overlay-panel">
        <h2>🔍 ${e.nameTh}</h2>
        <p class="debrief-question">${E("explore.quizQuestion",{name:e.nameTh})}</p>
        <div class="debrief-choices"></div>
        <div class="debrief-feedback" id="explore-feedback" aria-live="polite" hidden></div>
      </div>`,document.body.appendChild(o);const c=o.querySelector(".debrief-choices"),l=o.querySelector("#explore-feedback");let d=!1;for(const u of a){const f=document.createElement("button");f.className="btn-secondary choice-btn",f.textContent=u.text,f.addEventListener("click",()=>{d||(d=!0,c.querySelectorAll("button").forEach(m=>m.disabled=!0),f.classList.add(u.correct?"choice-correct":"choice-wrong"),X.log("explore_xray",u.correct?"success":"error","architecture",{task:"explore_quiz",part:e.id,correct:u.correct}),l.hidden=!1,l.className=`debrief-feedback ${u.correct?"success":"warn"}`,l.textContent=u.correct?E("explore.quizRight"):E("explore.quizWrong"),setTimeout(()=>{o.remove(),this.showInfoPanel(e,!0)},1400))}),c.appendChild(f)}}showInfoPanel(e,t=!1){this.panelOpen=!0,t||this.deps.enterUiMode();const n=document.createElement("div");n.className="overlay-screen",n.innerHTML=`
      <div class="overlay-panel explore-card">
        <h2>🔍 ${e.nameTh}</h2>
        <div class="explore-row"><span class="explore-icon">⚙️</span><div><strong>${E("explore.functionLabel")}</strong><p>${e.functionTh}</p></div></div>
        <div class="explore-row"><span class="explore-icon">🔗</span><div><strong>${E("explore.connectsLabel")}</strong><p>${e.connectsTh}</p></div></div>
        <button id="explore-close" class="btn-primary">${E("explore.close")}</button>
      </div>`,document.body.appendChild(n),n.querySelector("#explore-close").addEventListener("click",()=>{n.remove(),this.panelOpen=!1,this.deps.exitUiMode()})}}const pg=[{id:"first_layer_adhesion",nameTh:"ชั้นแรกไม่ติดฐาน",symptomTh:"สั่งพิมพ์แล้วพลาสติกชั้นแรกไม่เกาะแผ่นรองพิมพ์ ม้วนงอติดหัวพิมพ์ไปเลย",observeTh:"สังเกตให้ดี: เส้นชั้นแรกลอยเป็นคลื่นไม่แนบแผ่น มุมหนึ่งของงานหลุดร่อน ระยะหัวฉีดดูห่างจากฐานผิดปกติ",hypotheses:[{id:"bed_level",textTh:"ฐานไม่ได้ระนาบ หรือหัวฉีดอยู่ห่างฐานเกินไป (Z-offset ไม่พอดี)",correct:!0},{id:"too_fast",textTh:"เครื่องพิมพ์เร็วเกินไป ชั้นแรกเลยไม่ทันเกาะ",correct:!1,whyNotTh:"ความเร็วมีผลอยู่บ้าง แต่อาการหลุดทั้งแผ่น + ระยะหัวฉีดที่ดูห่าง ชี้ไปที่เรื่องระดับฐานมากกว่า ลองนึกถึงสิ่งที่เราตรวจในด่านปรับระดับ"},{id:"bad_color",textTh:"สีของเส้นพลาสติกทำให้ไม่ติดฐาน",correct:!1,whyNotTh:"สีไม่มีผลกับการยึดเกาะเลย สิ่งที่ทำให้ชั้นแรกเกาะคือระยะหัวฉีดกับฐานที่พอดี"}],fixes:[{id:"relevel",textTh:"สั่ง Auto-Leveling ใหม่ แล้วปรับ Z-offset ให้หัวฉีดใกล้ฐานพอดี",correct:!0},{id:"heat_more",textTh:"เพิ่มอุณหภูมิหัวฉีดขึ้นอีก 30°C",correct:!1,whyNotTh:"ร้อนขึ้นไม่ช่วยถ้าหัวฉีดยังลอยห่างจากฐาน แถมพลาสติกอาจไหม้เสียอีก"},{id:"new_spool",textTh:"เปลี่ยนม้วนเส้นพลาสติกใหม่",correct:!1,whyNotTh:"เส้นเดิมยังปกติดี ปัญหาไม่ได้อยู่ที่วัตถุดิบ แต่อยู่ที่ระยะระหว่างหัวฉีดกับฐาน"}],testOkTh:"ปรับระดับใหม่แล้วทดสอบพิมพ์ชั้นแรก — เส้นแนบแผ่นเรียบสวยทุกแนว ✓"},{id:"nozzle_clog",nameTh:"หัวฉีดตัน",symptomTh:"สั่งพิมพ์แล้วพลาสติกไม่ออกจากหัวฉีด หรือออกมากะปริบกะปรอย",observeTh:"สังเกตให้ดี: เฟืองดันเส้นหมุนแต่เส้นไม่เดิน มีเสียงคลิก ๆ จากหัวพิมพ์ และมีเศษพลาสติกไหม้เกาะปลายหัวฉีด",hypotheses:[{id:"clog",textTh:"มีเศษพลาสติกไหม้อุดในหัวฉีด หรืออุณหภูมิต่ำกว่าจุดหลอมของเส้น",correct:!0},{id:"motor_x",textTh:"มอเตอร์แกน X เสีย เลยฉีดพลาสติกไม่ออก",correct:!1,whyNotTh:"มอเตอร์แกน X ทำหน้าที่เลื่อนหัวพิมพ์ซ้าย-ขวา ไม่เกี่ยวกับการดันเส้นเลย ลองฟังเสียงคลิกที่หัวพิมพ์อีกที มันมาจากเฟืองดันเส้นที่ดันไม่ไหว"},{id:"wifi_lost",textTh:"Wi-Fi หลุด เครื่องเลยหยุดฉีดพลาสติก",correct:!1,whyNotTh:"Wi-Fi ใช้แค่ส่งไฟล์เข้าเครื่อง พิมพ์จากไฟล์ที่อ่านแล้วได้ปกติแม้เน็ตหลุด อาการนี้อยู่ที่ตัวหัวฉีดเอง"}],fixes:[{id:"clean_nozzle",textTh:"ทำความร้อนหัวฉีดถึงอุณหภูมิใช้งาน แล้วดันทำความสะอาด/เปลี่ยนหัวฉีด",correct:!0},{id:"restart",textTh:"ปิดเครื่องแล้วเปิดใหม่",correct:!1,whyNotTh:"รีสตาร์ตช่วยเรื่องซอฟต์แวร์ แต่เศษพลาสติกที่อุดอยู่เป็นปัญหากายภาพ ปิด-เปิดกี่รอบมันก็ยังอุดอยู่ที่เดิม"},{id:"print_slower",textTh:"ลดความเร็วพิมพ์ลงครึ่งหนึ่ง",correct:!1,whyNotTh:"ช้าลงแค่ไหนพลาสติกก็ผ่านรูที่อุดตันไม่ได้อยู่ดี ต้องกำจัดสิ่งอุดตันออกก่อน"}],testOkTh:"ทำความสะอาดหัวฉีดแล้วสั่ง Extrude — พลาสติกไหลเป็นเส้นตรงสม่ำเสมอ ✓"},{id:"layer_shift",nameTh:"ชั้นงานเลื่อน",symptomTh:"ชิ้นงานเบี้ยวเป็นขั้นบันได ชั้นบน ๆ เลื่อนไปด้านข้างทั้งแถบ",observeTh:"สังเกตให้ดี: ครึ่งล่างของงานปกติ แต่จากกลางชิ้นขึ้นไปเลื่อนไปทางเดียวกันหมด ระหว่างพิมพ์มีเสียงกระตุกและโครงเครื่องสั่น",hypotheses:[{id:"loose_frame",textTh:"สายพานหย่อนหรือน็อตยึดโครงหลวม ทำให้ตำแหน่งหัวพิมพ์คลาดเคลื่อนระหว่างพิมพ์",correct:!0},{id:"out_filament",textTh:"เส้นพลาสติกหมดกลางคัน",correct:!1,whyNotTh:"ถ้าเส้นหมด ชิ้นงานจะขาดหายเป็นช่วงโหว่ ไม่ใช่เลื่อนไปทางเดียวกันทั้งชั้นแบบนี้ อาการนี้มาจากกลไกที่ขยับได้"},{id:"room_hot",textTh:"อากาศในห้องร้อนเกินไป",correct:!1,whyNotTh:"อุณหภูมิห้องมีผลเรื่องการหดตัวของพลาสติกนิดหน่อย แต่ไม่ทำให้ชั้นกระโดดเป็นขั้นบันได ลองนึกถึงเสียงกระตุกกับโครงที่สั่นดู"}],fixes:[{id:"tighten_frame",textTh:"ขันน็อตยึดโครงให้แน่นพอดี และปรับความตึงสายพานแกน X/Y",correct:!0},{id:"add_glue",textTh:"ทากาวที่แผ่นรองพิมพ์ให้เหนียวขึ้น",correct:!1,whyNotTh:"กาวช่วยเรื่องชั้นแรกไม่ติดฐาน แต่ชิ้นนี้ติดฐานดีมาก ปัญหาคือโครงขยับระหว่างพิมพ์ต่างหาก"},{id:"cool_nozzle",textTh:"ลดอุณหภูมิหัวฉีดลง 20°C",correct:!1,whyNotTh:"อุณหภูมิหัวฉีดไม่เกี่ยวกับตำแหน่งที่เลื่อนเลย จำตอนขันน็อตในด่านขึ้นโครงได้ไหม ความแน่นของโครงสำคัญกับความแม่นยำมาก"}],testOkTh:"ขันโครงแน่น + ตั้งสายพานใหม่แล้วพิมพ์ — ทุกชั้นซ้อนตรงกันเป๊ะ ✓"},{id:"filament_tangle",nameTh:"เส้นหมด/พันกัน",symptomTh:"เครื่องหยุดพิมพ์กลางคัน หน้าจอแจ้งเตือนเรื่องเส้นพลาสติก",observeTh:"สังเกตให้ดี: จอขึ้นข้อความ Filament Runout เส้นบนม้วนพันกันแน่นจนดึงไม่ออก และเส้นช่วงเซนเซอร์ตึงผิดปกติ",hypotheses:[{id:"tangle",textTh:"เส้นบนม้วนพันกันจนดึงไม่ออก (หรือเส้นหมดม้วน) เซนเซอร์เลยตรวจไม่พบเส้นเดินผ่าน",correct:!0},{id:"sensor_broken",textTh:"เซนเซอร์เส้นเสีย แจ้งเตือนมั่ว",correct:!1,whyNotTh:"อย่าเพิ่งโทษเซนเซอร์นะ ดูที่ม้วนสิ เส้นพันกันจริง ๆ เซนเซอร์แค่ทำหน้าที่ของมันอย่างซื่อสัตย์"},{id:"file_corrupt",textTh:"ไฟล์ G-code เสีย",correct:!1,whyNotTh:"ไฟล์เสียมักทำให้งานเพี้ยนตั้งแต่เริ่ม ไม่ใช่หยุดกลางคันพร้อมแจ้งเตือนเรื่องเส้นแบบเจาะจงขนาดนี้"}],fixes:[{id:"fix_spool",textTh:"จัดเส้นบนม้วนใหม่ไม่ให้พันกัน (หรือเปลี่ยนม้วนใหม่) แล้วร้อยเส้นผ่านเซนเซอร์อีกครั้ง",correct:!0},{id:"disable_sensor",textTh:"ปิดการทำงานเซนเซอร์แล้วสั่งพิมพ์ต่อ",correct:!1,whyNotTh:"ปิดเซนเซอร์ = ปิดตายามเฝ้าเส้น ถ้าเส้นขาดจริงเครื่องจะ 'พิมพ์ลม' ต่อจนชิ้นงานเสียทั้งชิ้น อันตรายกว่าเดิม"},{id:"reprint",textTh:"ลบไฟล์แล้วเริ่มพิมพ์ใหม่ตั้งแต่ต้น",correct:!1,whyNotTh:"ถ้าไม่แก้ม้วนที่พันกัน พิมพ์ใหม่อีกกี่รอบก็เจออาการเดิมตรงจุดเดิม"}],testOkTh:"จัดม้วน + ร้อยเส้นใหม่แล้วพิมพ์ต่อ — เส้นเดินเรียบไม่มีสะดุด ✓"}],mg={faults:pg},Hi=mg.faults,rc=["identify","hypothesize","fix","test","conclude"];class gg{constructor(e){this.deps=e}solved=new Set;running=!1;caseStartedAt=0;wrongHypotheses=0;wrongFixes=0;prevStage=Y.stage;start(){if(this.running)return;this.running=!0,Y.stage!=="troubleshooting"&&(this.prevStage=Y.stage),Y.stage="troubleshooting",this.deps.enterUiMode();const e=Hi.filter(n=>!this.solved.has(n.id)),t=(e.length>0?e:Hi)[Math.floor(Math.random()*(e.length>0?e.length:Hi.length))];this.runCase(t)}runCase(e){this.caseStartedAt=performance.now(),this.wrongHypotheses=0,this.wrongFixes=0,Y.subStep="identify",X.log("troubleshooting","stage_start",null,{fault:e.id,faultName:e.nameTh});const t=document.createElement("div");t.className="overlay-screen",t.innerHTML=`
      <div class="overlay-panel edp-panel">
        <h2>🔧 ${E("repair.title")}</h2>
        <div class="edp-steps" id="edp-steps"></div>
        <div id="edp-body"></div>
      </div>`,document.body.appendChild(t);const n=t.querySelector("#edp-steps"),s=t.querySelector("#edp-body"),r=d=>{const u=rc.indexOf(d);n.innerHTML=rc.map((f,m)=>`<span class="edp-step ${m<u?"done":m===u?"current":""}">${m+1}. ${E(`repair.step.${f}`)}</span>`).join("")},a=()=>{Y.subStep="identify",r("identify"),s.innerHTML=`
        <div class="edp-symptom">
          <strong>⚠️ ${e.nameTh}</strong>
          <p>${e.symptomTh}</p>
          <p class="pscreen-note">${e.observeTh}</p>
        </div>
        <button class="btn-primary" id="edp-next">${E("repair.observedButton")}</button>`,s.querySelector("#edp-next").addEventListener("click",()=>{X.log("troubleshooting","choice","problem_solving",{task:"edp_identify",fault:e.id}),o("hypothesize")})},o=d=>{Y.subStep=d,r(d);const u=d==="hypothesize"?e.hypotheses:e.fixes;s.innerHTML=`
        <p class="debrief-question">${E(d==="hypothesize"?"repair.hypothesisQuestion":"repair.fixQuestion")}</p>
        <div class="debrief-choices"></div>
        <div class="debrief-feedback" id="edp-feedback" aria-live="polite" hidden></div>`;const f=s.querySelector(".debrief-choices"),m=s.querySelector("#edp-feedback");for(const g of u){const v=document.createElement("button");v.className="btn-secondary choice-btn",v.textContent=g.textTh,v.addEventListener("click",()=>{const p=d==="hypothesize"?"problem_solving":"repair";if(!g.correct){d==="hypothesize"?this.wrongHypotheses++:this.wrongFixes++,Y.errorsThisStep++,X.log("troubleshooting","error",p,{task:`edp_${d}`,fault:e.id,picked:g.id}),v.classList.add("choice-wrong"),v.disabled=!0,m.hidden=!1,m.className="debrief-feedback warn",m.textContent=g.whyNotTh??E("repair.genericWhyNot");return}X.log("troubleshooting","success",p,{task:`edp_${d}`,fault:e.id,picked:g.id}),v.classList.add("choice-correct"),f.querySelectorAll("button").forEach(h=>h.disabled=!0),m.hidden=!1,m.className="debrief-feedback success",m.textContent=E(d==="hypothesize"?"repair.hypothesisRight":"repair.fixRight"),setTimeout(()=>d==="hypothesize"?o("fix"):c(),1200)}),f.appendChild(v)}},c=()=>{Y.subStep="test",r("test"),s.innerHTML=`
        <p class="debrief-question">${E("repair.testQuestion")}</p>
        <button class="btn-primary" id="edp-test">${E("repair.testButton")}</button>
        <div class="heat-bar" id="test-bar" hidden><div class="heat-fill" id="test-fill"></div></div>
        <div class="debrief-feedback success" id="test-result" hidden></div>`;const d=s.querySelector("#edp-test"),u=s.querySelector("#test-bar"),f=s.querySelector("#test-fill"),m=s.querySelector("#test-result");d.addEventListener("click",()=>{d.disabled=!0,u.hidden=!1;const g=performance.now(),v=setInterval(()=>{const p=Math.min(1,(performance.now()-g)/2e3);f.style.width=`${p*100}%`,p>=1&&(clearInterval(v),m.hidden=!1,m.textContent=e.testOkTh,X.log("troubleshooting","success","repair",{task:"edp_test",fault:e.id,result:"fixed"}),setTimeout(l,1200))},150)})},l=()=>{Y.subStep="conclude",r("conclude"),this.solved.add(e.id);const d={durationMs:Math.round(performance.now()-this.caseStartedAt),wrongHypotheses:this.wrongHypotheses,wrongFixes:this.wrongFixes};X.log("troubleshooting","stage_complete","repair",{fault:e.id,...d});const u=Hi.length-this.solved.size;s.innerHTML=`
        <div class="debrief-feedback success">🎉 ${E("repair.solved",{name:e.nameTh})}</div>
        <p class="overlay-instruction">${E("repair.concludeRecap")}</p>
        <div class="debrief-stats">
          <span>❌ ${E("repair.wrongGuesses")}: ${this.wrongHypotheses+this.wrongFixes}</span>
          <span>✅ ${E("repair.solvedCount")}: ${this.solved.size}/${Hi.length}</span>
        </div>
        <div class="pscreen-row">
          <button class="btn-primary" id="edp-again">${u>0?E("repair.nextCase"):E("repair.replayCase")}</button>
          <button class="btn-secondary" id="edp-close">${E("repair.closeMode")}</button>
        </div>`,s.querySelector("#edp-again").addEventListener("click",()=>{t.remove(),this.running=!1,this.start()}),s.querySelector("#edp-close").addEventListener("click",()=>{t.remove(),this.running=!1,Y.stage=this.prevStage,Y.subStep="free_roam",this.deps.hud.addMentorMessage(E("repair.mentorBye")),this.deps.exitUiMode()})};a()}}const Mt={frame:3093826,aluminum:9081765,bed:3885921,printhead:13652024,screenFace:3043288,filament:16747586,bag:13620960};function St(i,e){return new Ne(i,new Ze({color:e,roughness:.8}))}function Oa(i){const e=new Ut;switch(i){case"base":{const t=St(new He(.5,.07,.42),Mt.frame);t.position.y=.035;const n=St(new He(.36,.02,.36),Mt.bed);n.position.y=.08,e.add(t,n);break}case"gantry":{for(const r of[-.22,.22]){const a=St(new He(.05,.55,.05),Mt.frame);a.position.set(r,.275,0),e.add(a)}const t=St(new He(.5,.05,.05),Mt.frame);t.position.y=.55;const n=St(new He(.44,.04,.03),Mt.aluminum);n.position.y=.34;const s=St(new He(.08,.1,.06),Mt.printhead);s.position.set(0,.34,.04),e.add(t,n,s);break}case"screen":{const t=St(new He(.18,.12,.03),Mt.frame);t.position.y=.06;const n=St(new He(.15,.09,.005),Mt.screenFace);n.position.set(0,.06,.017),e.add(t,n);break}case"spool":{const t=new Ut;for(const s of[-.04,.04]){const r=St(new dn(.13,.13,.012,20),Mt.frame);r.position.y=s,t.add(r)}const n=St(new dn(.105,.105,.066,20),Mt.filament);t.add(n),t.rotation.x=Math.PI/2,t.position.y=.13,e.add(t);break}case"spool_holder":{const t=St(new He(.035,.12,.035),Mt.frame);t.position.y=.06;const n=St(new dn(.015,.015,.2,10),Mt.aluminum);n.rotation.z=Math.PI/2,n.position.set(.08,.12,0),e.add(t,n);break}case"runout_sensor":{const t=St(new He(.07,.05,.045),Mt.frame);t.position.y=.025;const n=St(new dn(.01,.01,.08,8),Mt.aluminum);n.rotation.x=Math.PI/2,n.position.y=.025,e.add(t,n);break}case"screw_bag":{const t=St(new He(.16,.05,.22),Mt.bag);t.position.y=.025,e.add(t);for(const[n,s]of[[-.04,-.06],[.03,0],[-.01,.07]]){const r=St(new dn(.012,.012,.02,6),Mt.frame);r.position.set(n,.055,s),e.add(r)}break}}return e}function nl(i){const e=Oa(i);return e.traverse(t=>{t instanceof Ne&&(t.material=new Ws({color:1119516,transparent:!0,opacity:.75}))}),e}const _g=[{id:"unboxing",order:1,nameKey:"stage.unboxing.name",constructs:["safety","architecture"],config:{blade:{minCutMm:3,maxSafeMm:8,sliderMaxMm:15},silhouetteParts:["base","gantry","screen","spool","screw_bag"],debrief:{construct:"safety",question:"ทำไมตอนกรีดเทปแกะกล่อง เราต้องกะความลึกของใบมีดให้พอดี?",choices:[{id:"damage_parts",text:"ถ้าใบมีดลึกเกินไป อาจบาดชิ้นส่วนด้านในจนเสียหาย",correct:!0},{id:"tape_sticky",text:"ถ้าใบมีดลึกเกินไป เทปจะเหนียวขึ้นจนลอกยาก",correct:!1},{id:"just_looks",text:"แค่ให้รอยตัดดูสวยงามเท่านั้น ไม่มีผลอะไร",correct:!1}]}}},{id:"structure_assembly",order:2,nameKey:"stage.structure.name",constructs:["architecture","problem_solving"],config:{screw:{screws:2,looseMax:60,okMax:85,ratePerSec:45,boltOptions:[{id:"m3x14",label:"M3×14",correct:!0},{id:"m5x30",label:"M5×30",correct:!1},{id:"m2x6",label:"M2×6",correct:!1}]},mounts:["screen","spool_holder","runout_sensor"],debrief:{construct:"problem_solving",question:"ถ้าน็อตที่ยึดโครง Gantry หลวม จะเกิดอะไรขึ้นตอนพิมพ์ชิ้นงาน?",choices:[{id:"vibrate",text:"เครื่องจะสั่นตอนพิมพ์ ทำให้ชั้นงานเลื่อนหรือผิวไม่เรียบ",correct:!0},{id:"color",text:"สีของชิ้นงานจะเพี้ยนไปจากเดิม",correct:!1},{id:"power",text:"เครื่องแค่กินไฟมากขึ้น ไม่มีผลกับชิ้นงาน",correct:!1}]}}},{id:"wiring_power",order:3,nameKey:"stage.wiring.name",constructs:["safety"],config:{cables:[{id:"screen",label:"สายแพหน้าจอ"},{id:"motor_x",label:"สายมอเตอร์แกน X"},{id:"motor_z",label:"สายมอเตอร์แกน Z"},{id:"hotend",label:"สายหัวฉีด"}],clips:3,voltage:{correctV:230,options:[115,230],defaultV:115},debrief:{construct:"safety",question:"ทำไมต้องตั้งสวิตช์แรงดันไฟให้ตรงกับไฟบ้าน (220V) ก่อนเสียบปลั๊ก?",choices:[{id:"circuit",text:"ถ้าแรงดันไม่ตรง วงจรในเครื่องอาจลัดวงจรหรือไหม้เสียหาย",correct:!0},{id:"speed",text:"ไม่ตรงก็แค่ทำให้เครื่องพิมพ์ช้าลงนิดหน่อย",correct:!1},{id:"auto",text:"ไม่ต้องตั้งก็ได้ เครื่องปรับเองอัตโนมัติ",correct:!1}]}}},{id:"calibration",order:4,nameKey:"stage.calibration.name",constructs:["operation"],config:{languages:["ภาษาไทย","English","中文"],wifiNetworks:["School-WiFi","3DLab-Router","Teacher-Hotspot"],timezones:[{id:"bangkok",label:"กรุงเทพฯ (GMT+7)",correct:!0},{id:"tokyo",label:"โตเกียว (GMT+9)",correct:!1},{id:"london",label:"ลอนดอน (GMT+0)",correct:!1}],toleranceMm:.2,zOffsetMm:-2.35,debrief:{construct:"operation",question:"ค่า Z-offset ที่เครื่องตั้งไว้ตอนปรับระดับ คือค่าของอะไร?",choices:[{id:"nozzle_gap",text:"ระยะชดเชยความห่างระหว่างปลายหัวฉีดกับผิวฐานพิมพ์",correct:!0},{id:"layer_height",text:"ความหนาของชิ้นงานแต่ละชั้นที่จะพิมพ์",correct:!1},{id:"speed",text:"ความเร็วของหัวพิมพ์ตอนเริ่มพิมพ์",correct:!1}]}}},{id:"filament_loading",order:5,nameKey:"stage.filament.name",constructs:["operation"],config:{cut:{targetDeg:45,tolDeg:10},heat:{targetC:240,startC:25,ratePerSec:55,extrudeSeconds:3},debrief:{construct:"operation",question:"ทำไมต้องรอให้หัวฉีดร้อนถึง 240°C ก่อน แล้วค่อยกดดันเส้น (Extrude)?",choices:[{id:"melt_first",text:"เพราะพลาสติกต้องหลอมก่อนถึงจะไหลผ่านหัวฉีดได้ ถ้าดันตอนเย็นเส้นจะติดและเฟืองอาจรูด",correct:!0},{id:"save_power",text:"เพราะการดันเส้นตอนเย็นจะเปลืองไฟมากกว่า",correct:!1},{id:"color",text:"เพราะความร้อนช่วยให้สีของพลาสติกสดขึ้น",correct:!1}]}}},{id:"first_print",order:6,nameKey:"stage.firstprint.name",constructs:["operation"],config:{files:[{id:"benchy",name:"เรือทดสอบ Benchy"},{id:"keychain",name:"พวงกุญแจโรงเรียน"},{id:"cube",name:"ลูกบาศก์ทดสอบ"}],layers:20,msPerLayer:1200,fastSpeed:8,coolFromC:240,coolRatePerSec:45,safeTempC:45,debrief:{construct:"operation",question:"ทำไมต้องรอให้เครื่องเย็นลง (Cool down) ก่อนแกะชิ้นงานออกจากแผ่นรองพิมพ์?",choices:[{id:"hot_soft",text:"เพราะฐานยังร้อนอาจลวกมือ และชิ้นงานที่ยังอุ่นจะนิ่ม แกะแรง ๆ อาจเสียรูป",correct:!0},{id:"battery",text:"เพราะถ้าแกะตอนร้อนเครื่องจะกินไฟเพิ่มขึ้น",correct:!1},{id:"loud",text:"เพราะแกะตอนร้อนจะมีเสียงดังรบกวนคนอื่น",correct:!1}]}}}],Pi={stages:_g};function vg(i,e){return i<e.minCutMm?"too_shallow":i>e.maxSafeMm?"too_deep":"success"}function xg(i,e){return i>e.okMax?"overtight":i<e.looseMax?"loose":"ok"}function Mg(i,e){return Math.abs(i-e.targetDeg)<=e.tolDeg?"ok":i<e.targetDeg?"too_blunt":"too_steep"}const Gi=16;function Sg(i,e){return new Promise(t=>{const n=document.createElement("div");n.className="overlay-screen",n.innerHTML=`
      <div class="overlay-panel">
        <h2>${E("minigame.blade.title")}</h2>
        <p class="overlay-instruction">${E("minigame.blade.instruction",{tape:i.minCutMm,parts:i.maxSafeMm})}</p>
        <div class="blade-stage">
          <div class="blade-cross" style="height:${i.sliderMaxMm*Gi}px">
            <div class="blade-layer layer-tape" style="height:${i.minCutMm*Gi}px">
              ${E("minigame.blade.layerTape")}
            </div>
            <div class="blade-layer layer-gap" style="height:${(i.maxSafeMm-i.minCutMm)*Gi}px">
              ${E("minigame.blade.layerGap")}
            </div>
            <div class="blade-layer layer-parts" style="height:${(i.sliderMaxMm-i.maxSafeMm)*Gi}px">
              ⚙️ ${E("minigame.blade.layerParts")}
            </div>
            <div class="blade-line" id="blade-line"></div>
          </div>
          <div class="blade-controls">
            <label for="blade-slider">${E("minigame.blade.depthLabel")}</label>
            <input id="blade-slider" type="range" min="0" max="${i.sliderMaxMm}" step="0.5" value="1" />
            <div class="blade-depth-readout" id="blade-readout"></div>
            <button id="blade-cut" class="btn-primary">${E("minigame.blade.cutButton")}</button>
            <div class="blade-message" id="blade-message" aria-live="polite"></div>
          </div>
        </div>
      </div>`,document.body.appendChild(n);const s=n.querySelector(".overlay-panel"),r=n.querySelector("#blade-slider"),a=n.querySelector("#blade-readout"),o=n.querySelector("#blade-line"),c=n.querySelector("#blade-cut"),l=n.querySelector("#blade-message");let d=0,u=0;const f=()=>{const m=Number(r.value);a.textContent=E("minigame.blade.depthValue",{depth:m}),o.style.height=`${m*Gi}px`};r.addEventListener("input",f),f(),c.addEventListener("click",()=>{const m=Number(r.value);d++;const g=vg(m,i);if(g==="too_shallow"){e(m,"too_shallow"),l.className="blade-message warn",l.textContent=E("minigame.blade.tooShallow");return}if(g==="too_deep"){u++,e(m,"too_deep"),l.className="blade-message danger",l.textContent=E("minigame.blade.tooDeep"),s.classList.add("shake"),setTimeout(()=>s.classList.remove("shake"),500),r.value="1",f();return}e(m,"success"),l.className="blade-message success",l.textContent=E("minigame.blade.success"),c.disabled=!0,r.disabled=!0,setTimeout(()=>{n.remove(),t({attempts:d,tooDeepCount:u,finalDepthMm:m})},1100)})})}function bg(i){const e=Math.round(i/1e3),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")} ${E("debrief.minuteUnit")}`}function Li(i){return new Promise(e=>{const t=document.createElement("div");t.className="overlay-screen",t.innerHTML=`
      <div class="overlay-panel debrief-panel">
        <h2>🎉 ${E("debrief.title",{stage:i.stageName})}</h2>
        <div class="debrief-stats">
          <span>⏱️ ${E("debrief.time")}: ${bg(i.stats.durationMs)}</span>
          <span>❌ ${E("debrief.errors")}: ${i.stats.errors}</span>
          <span>💡 ${E("debrief.hints")}: ${i.stats.hintsUsed}</span>
        </div>
        <p class="debrief-question">🤖 ${i.question}</p>
        <div class="debrief-choices"></div>
        <div class="debrief-feedback" id="debrief-feedback" aria-live="polite" hidden></div>
        <button id="debrief-continue" class="btn-primary" hidden>${E("debrief.continue")}</button>
      </div>`,document.body.appendChild(t);const n=t.querySelector(".debrief-choices"),s=t.querySelector("#debrief-feedback"),r=t.querySelector("#debrief-continue");let a=null;for(const o of i.choices){const c=document.createElement("button");c.className="btn-secondary choice-btn",c.textContent=o.text,c.addEventListener("click",()=>{if(a)return;a={choiceId:o.id,correct:o.correct},n.querySelectorAll("button").forEach(d=>d.disabled=!0),c.classList.add(o.correct?"choice-correct":"choice-wrong");const l=i.choices.find(d=>d.correct)?.text??"";s.hidden=!1,s.className=`debrief-feedback ${o.correct?"success":"warn"}`,s.textContent=o.correct?E("debrief.correct"):E("debrief.incorrect",{answer:l}),r.hidden=!1}),n.appendChild(c)}r.addEventListener("click",()=>{a&&(t.remove(),e(a))})})}const Vi=Pi.stages.find(i=>i.id==="unboxing").config,Rs=Object.fromEntries(Fa.parts.map(i=>[i.id,i.nameTh])),Wi=1.01,yg=-1.05,Eg=-1.95,ac=[-.55,-.05,.45,.95,1.35];class Tg{constructor(e){this.ctx=e}subStep="cut_tape";startedAt=0;minigameOpen=!1;foam=null;selectedPart=null;placedCount=0;wrongPlacements=0;start(){this.startedAt=performance.now(),Y.stage="unboxing",X.setScaffoldLevel(3),this.setSubStep("cut_tape","stage.unboxing.objective.cutTape"),this.ctx.objects.printerBox.userData.labelText=E("interact.boxCut"),X.log("unboxing","stage_start",null,{stageName:E("stage.unboxing.name")})}handleInteract(e){switch(this.subStep){case"cut_tape":e.interactId==="printerBox"&&this.openBladeMinigame();break;case"remove_foam":e.interactId==="foam"&&this.removeFoam();break;case"silhouette":e.interactId.startsWith("part:")?this.selectPart(e.object):e.interactId.startsWith("sil:")&&this.tryPlace(e.object,e.interactId.slice(4));break}}setSubStep(e,t){this.subStep=e,Y.subStep=e,Y.errorsThisStep=0,Y.objectiveKey=t,this.ctx.hud.setObjective(E(t))}openBladeMinigame(){this.minigameOpen||(this.minigameOpen=!0,this.ctx.enterUiMode(),Sg(Vi.blade,(e,t)=>{t==="success"?X.log("unboxing","success","safety",{minigame:"blade_depth",depthMm:e}):(Y.errorsThisStep++,X.log("unboxing","error","safety",{minigame:"blade_depth",outcome:t,depthMm:e}),t==="too_deep"&&this.ctx.hud.addMentorMessage(E("feedback.bladeTooDeep"),"system"))}).then(e=>{this.minigameOpen=!1,X.log("unboxing","choice","safety",{minigame:"blade_depth",attempts:e.attempts,tooDeepCount:e.tooDeepCount,finalDepthMm:e.finalDepthMm}),this.openBox(),this.ctx.exitUiMode()}))}openBox(){const e=this.ctx.objects.printerBox;e.getObjectByName("tape")?.removeFromParent(),e.position.x=-1.25,e.userData.labelText=E("interact.boxOpened");const t=new Ze({color:11041344,roughness:.9}),n=.31,s=new He(.95,.02,.3);s.translate(0,0,.15);const r=new He(.3,.02,.68);r.translate(.15,0,0);const a=[[s,.34,1.2,"x"],[s.clone(),-.34,1.94,"x"],[r,.475,-1.2,"z"],[r.clone(),-.475,-1.94,"z"]];for(const[o,c,l,d]of a){const u=new Ne(o,t);d==="x"?(u.position.set(0,n,c),u.rotation.x=l):(u.position.set(c,n,0),u.rotation.z=l),e.add(u)}this.foam=new Ne(new He(.86,.14,.6),new Ze({color:15659250,roughness:1})),this.foam.position.set(e.position.x,e.position.y+.26,e.position.z),this.foam.userData={interactId:"foam",labelText:E("interact.foam")},this.ctx.scene.add(this.foam),this.ctx.interactables.push(this.foam),this.setSubStep("remove_foam","stage.unboxing.objective.removeFoam"),this.ctx.hud.toast(E("minigame.blade.success"))}removeFoam(){this.foam&&(this.foam.removeFromParent(),this.removeInteractable(this.foam),this.foam=null,X.log("unboxing","choice",null,{action:"remove_foam"}),this.spawnPartsAndSilhouettes(),this.setSubStep("silhouette","stage.unboxing.objective.silhouette"),this.ctx.hud.toast(E("stage.unboxing.partsOnTable")))}spawnPartsAndSilhouettes(){[...Vi.silhouetteParts].sort(()=>Math.random()-.5).forEach((t,n)=>{const s=Oa(t);s.position.set(ac[n],Wi,yg),s.userData={interactId:`part:${t}`,labelText:E("interact.mysteryPart")},this.ctx.scene.add(s),this.ctx.interactables.push(s)}),Vi.silhouetteParts.forEach((t,n)=>{const s=nl(t);s.position.set(ac[n],Wi,Eg),s.userData={interactId:`sil:${t}`,labelText:E("interact.silhouette",{name:Rs[t]??t})},this.ctx.scene.add(s),this.ctx.interactables.push(s)})}selectPart(e){if(this.selectedPart===e){e.position.y=Wi,this.selectedPart=null;return}this.selectedPart&&(this.selectedPart.position.y=Wi),this.selectedPart=e,e.position.y=Wi+.15}tryPlace(e,t){if(!this.selectedPart){this.ctx.hud.toast(E("feedback.pickFirst"));return}const n=this.selectedPart.userData.interactId.slice(5);if(n!==t){this.wrongPlacements++,Y.errorsThisStep++,Y.playerLastAction=`วาง ${n} ผิดที่เงา ${t}`,X.log("unboxing","error","architecture",{task:"silhouette_match",picked:n,silhouette:t}),this.ctx.hud.addMentorMessage(E("feedback.wrongSilhouette",{name:Rs[t]??t}),"system");return}this.selectedPart.position.copy(e.position),this.selectedPart.userData.labelText=Rs[n]??n,this.removeInteractable(this.selectedPart),e.removeFromParent(),this.removeInteractable(e),this.selectedPart=null,this.placedCount++,X.log("unboxing","success","architecture",{task:"silhouette_match",part:n,placedCount:this.placedCount}),this.ctx.hud.toast(E("feedback.rightSilhouette",{name:Rs[n]??n})),this.placedCount>=Vi.silhouetteParts.length&&this.finishStage()}async finishStage(){this.subStep="done",Y.subStep="debrief";const e=X.getEvents().filter(r=>r.stage==="unboxing"),t={durationMs:Math.round(performance.now()-this.startedAt),errors:e.filter(r=>r.eventType==="error").length,hintsUsed:e.filter(r=>r.eventType==="hint_request").length};this.ctx.enterUiMode();const n=Vi.debrief,s=await Li({stageName:E("stage.unboxing.name"),question:n.question,choices:n.choices,stats:t});X.log("unboxing","choice",n.construct,{task:"debrief_question",choiceId:s.choiceId,correct:s.correct}),X.log("unboxing","stage_complete",null,{...t,wrongPlacements:this.wrongPlacements}),Y.stagesCompleted=1,this.ctx.hud.setProgress(Y.stagesCompleted,Y.totalStages),Y.objectiveKey="stage.unboxing.completeObjective",this.ctx.hud.setObjective(E("stage.unboxing.completeObjective")),this.ctx.hud.addMentorMessage(E("stage.unboxing.completeMsg")),this.ctx.exitUiMode(),this.ctx.onStageComplete()}removeInteractable(e){const t=this.ctx.interactables.indexOf(e);t!==-1&&this.ctx.interactables.splice(t,1)}}function wg(i,e){return new Promise(t=>{const n=document.createElement("div");n.className="overlay-screen",n.innerHTML=`
      <div class="overlay-panel">
        <h2>${E("minigame.screw.title")}</h2>
        <div id="screw-phase"></div>
      </div>`,document.body.appendChild(n);const s=n.querySelector(".overlay-panel"),r=n.querySelector("#screw-phase"),a={boltErrors:0,overTightCount:0,looseKept:0,screwResults:[]},o=()=>{r.innerHTML=`
        <p class="overlay-instruction">${E("minigame.screw.boltInstruction")}</p>
        <div class="bolt-options"></div>
        <div class="blade-message" id="bolt-msg" aria-live="polite"></div>`;const l=r.querySelector(".bolt-options"),d=r.querySelector("#bolt-msg");for(const u of i.boltOptions){const f=document.createElement("button");f.className="btn-secondary bolt-btn";const m=Number(u.label.split("×")[1]??10);f.innerHTML=`<span class="bolt-visual" style="width:${m*6}px"></span><span>${u.label}</span>`,f.addEventListener("click",()=>{u.correct?(e({type:"bolt_correct",detail:{picked:u.id}}),c(1)):(a.boltErrors++,e({type:"bolt_wrong",detail:{picked:u.id}}),d.className="blade-message warn",d.textContent=E("minigame.screw.boltWrong"),s.classList.add("shake"),setTimeout(()=>s.classList.remove("shake"),500))}),l.appendChild(f)}},c=l=>{let d=0,u=null,f=0,m=!1;const g=()=>u===null?d:Math.min(100,d+(performance.now()-u)/1e3*i.ratePerSec);r.innerHTML=`
        <p class="overlay-instruction">${E("minigame.screw.gaugeInstruction",{current:l,total:i.screws})}</p>
        <div class="gauge">
          <div class="gauge-zone zone-loose" style="width:${i.looseMax}%">${E("minigame.screw.zoneLoose")}</div>
          <div class="gauge-zone zone-ok" style="width:${i.okMax-i.looseMax}%">${E("minigame.screw.zoneOk")}</div>
          <div class="gauge-zone zone-over" style="width:${100-i.okMax}%">${E("minigame.screw.zoneOver")}</div>
          <div class="gauge-needle" id="gauge-needle"></div>
        </div>
        <button id="hold-btn" class="btn-primary">${E("minigame.screw.holdButton")}</button>
        <div class="blade-message" id="gauge-msg" aria-live="polite"></div>
        <div class="loose-actions" id="loose-actions" hidden>
          <button id="keep-tighten" class="btn-primary">${E("minigame.screw.keepTighten")}</button>
          <button id="leave-loose" class="btn-secondary">${E("minigame.screw.leaveLoose")}</button>
        </div>`;const v=r.querySelector("#gauge-needle"),p=r.querySelector("#hold-btn"),h=r.querySelector("#gauge-msg"),T=r.querySelector("#loose-actions"),w=r.querySelector("#keep-tighten"),S=r.querySelector("#leave-loose"),F=()=>{v.style.left=`${g()}%`};F();const C=()=>{cancelAnimationFrame(f),document.removeEventListener("keydown",H),document.removeEventListener("keyup",B)},A=()=>{C(),l<i.screws?setTimeout(()=>c(l+1),900):setTimeout(()=>{n.remove(),t(a)},1e3)},D=()=>{const W=d,K=xg(W,i);if(K==="overtight"){a.overTightCount++,e({type:"screw_result",detail:{screwIndex:l,tightness:Math.round(W),result:"overtight"}}),h.className="blade-message danger",h.textContent=E("minigame.screw.resultOver"),s.classList.add("shake"),setTimeout(()=>s.classList.remove("shake"),500),d=0,F();return}if(K==="loose"){h.className="blade-message warn",h.textContent=E("minigame.screw.resultLoose"),T.hidden=!1,p.disabled=!0;return}m=!0,p.disabled=!0,a.screwResults.push({tightness:Math.round(W),result:"ok",keptLoose:!1}),e({type:"screw_result",detail:{screwIndex:l,tightness:Math.round(W),result:"ok"}}),h.className="blade-message success",h.textContent=E("minigame.screw.resultOk"),A()},b=()=>{m||p.disabled||u!==null||(u=performance.now())},M=()=>{u!==null&&(d=g(),u=null,F(),D())},R=()=>{u!==null&&(F(),g()>=100&&M()),f=requestAnimationFrame(R)};f=requestAnimationFrame(R),p.addEventListener("pointerdown",b),p.addEventListener("pointerup",M),p.addEventListener("pointerleave",M);const H=W=>{W.code==="Space"&&!W.repeat&&(W.preventDefault(),b())},B=W=>{W.code==="Space"&&M()};document.addEventListener("keydown",H),document.addEventListener("keyup",B),w.addEventListener("click",()=>{T.hidden=!0,p.disabled=!1,h.className="blade-message",h.textContent=""}),S.addEventListener("click",()=>{m=!0,a.looseKept++,a.screwResults.push({tightness:Math.round(d),result:"loose",keptLoose:!0}),e({type:"screw_result",detail:{screwIndex:l,tightness:Math.round(d),result:"loose",keptLoose:!0}}),T.hidden=!0,h.className="blade-message warn",h.textContent=E("minigame.screw.leftLooseNote"),A()})};o()})}const Ps=Pi.stages.find(i=>i.id==="structure_assembly").config,Xi=Object.fromEntries(Fa.parts.map(i=>[i.id,i.nameTh])),Ki=1.01,Ag=new P(0,Ki,-1.5),Cg=new P(0,.02,-.08),oc={screen:new P(.33,0,.16),spool_holder:new P(0,.6,-.08),runout_sensor:new P(-.26,.42,-.03)},Rg=[["spool_holder",-.55,-1.05],["runout_sensor",-.05,-1.05]];class Pg{constructor(e){this.ctx=e}subStep="place_gantry";startedAt=0;minigameOpen=!1;assembly=new Ut;selectedPart=null;screwMarkers=[];mountsPlaced=0;start(){this.startedAt=performance.now(),Y.stage="structure_assembly",X.setScaffoldLevel(3),this.assembly.position.copy(Ag),this.assembly.userData={interactId:"assembly",labelText:E("interact.assemblyBase")},this.ctx.scene.add(this.assembly);const e=this.findPart("base");e&&(this.assembly.add(e),e.position.set(0,0,0),e.userData.partId="base",delete e.userData.interactId),this.ctx.interactables.push(this.assembly);for(const t of["gantry","screen"]){const n=this.findPart(t);n&&this.ctx.interactables.push(n)}for(const[t,n,s]of Rg){const r=Oa(t);r.position.set(n,Ki,s),r.userData={interactId:`part:${t}`,labelText:E("interact.mysteryPart")},this.ctx.scene.add(r),this.ctx.interactables.push(r)}this.setSubStep("place_gantry","stage.structure.objective.placeGantry"),X.log("structure_assembly","stage_start",null,{stageName:E("stage.structure.name")}),this.ctx.hud.toast(E("stage.structure.startToast"))}handleInteract(e){switch(this.subStep){case"place_gantry":e.interactId.startsWith("part:")?this.selectPart(e.object):e.interactId==="assembly"&&this.tryPlaceGantry();break;case"tighten":e.interactId==="screwPoint"?this.openScrewMinigame():e.interactId.startsWith("part:")&&this.selectPart(e.object);break;case"mount_parts":e.interactId.startsWith("part:")?this.selectPart(e.object):e.interactId.startsWith("mount:")&&this.tryMount(e.object,e.interactId.slice(6));break}}setSubStep(e,t){this.subStep=e,Y.subStep=e,Y.errorsThisStep=0,Y.objectiveKey=t,this.ctx.hud.setObjective(E(t))}findPart(e){let t=null;return this.ctx.scene.traverse(n=>{n.userData.interactId===`part:${e}`&&(t=n)}),t}selectPart(e){if(this.selectedPart===e){e.position.y=Ki,this.selectedPart=null;return}this.selectedPart&&(this.selectedPart.position.y=Ki),this.selectedPart=e,e.position.y=Ki+.15}tryPlaceGantry(){if(!this.selectedPart){this.ctx.hud.toast(E("feedback.pickFirst"));return}const e=this.selectedPart.userData.interactId.slice(5);if(e!=="gantry"){Y.errorsThisStep++,Y.playerLastAction=`พยายามวาง ${e} ก่อน gantry`,X.log("structure_assembly","error","architecture",{task:"place_gantry",picked:e}),this.ctx.hud.addMentorMessage(E("feedback.needGantryFirst"),"system");return}const t=this.selectedPart;this.assembly.add(t),t.position.copy(Cg),t.userData.labelText=Xi.gantry,t.userData.partId="gantry",delete t.userData.interactId,this.removeInteractable(t),this.selectedPart=null,X.log("structure_assembly","success","architecture",{task:"place_gantry"}),this.ctx.hud.toast(E("feedback.gantryPlaced"));for(const n of[-.22,.22]){const s=new Ne(new dn(.03,.03,.045,10),new Ze({color:16765502,roughness:.4}));s.position.set(n,.12,-.02),s.userData={interactId:"screwPoint",labelKey:"interact.screwPoint"},this.assembly.add(s),this.screwMarkers.push(s),this.ctx.interactables.push(s)}this.setSubStep("tighten","stage.structure.objective.tighten")}openScrewMinigame(){this.minigameOpen||(this.minigameOpen=!0,this.ctx.enterUiMode(),wg(Ps.screw,e=>{e.type==="bolt_wrong"?(Y.errorsThisStep++,X.log("structure_assembly","error","architecture",{task:"bolt_select",...e.detail})):e.type==="bolt_correct"?X.log("structure_assembly","success","architecture",{task:"bolt_select",...e.detail}):e.detail.result==="overtight"?(Y.errorsThisStep++,X.log("structure_assembly","error","problem_solving",{task:"tighten",...e.detail})):e.detail.result==="loose"?X.log("structure_assembly","choice","problem_solving",{task:"tighten",...e.detail}):X.log("structure_assembly","success","problem_solving",{task:"tighten",...e.detail})}).then(e=>{this.minigameOpen=!1,e.looseKept>0&&(Y.flags.looseScrew=!0,X.log("structure_assembly","choice","problem_solving",{flag:"looseScrew",value:!0,looseKept:e.looseKept}),this.assembly.rotation.z=.012);for(const t of this.screwMarkers)t.removeFromParent(),this.removeInteractable(t);this.screwMarkers=[],this.spawnMountGhosts(),this.setSubStep("mount_parts","stage.structure.objective.mountParts"),this.ctx.exitUiMode()}))}spawnMountGhosts(){for(const e of Ps.mounts){const t=nl(e);t.position.copy(oc[e]),t.userData={interactId:`mount:${e}`,labelText:E("interact.mount",{name:Xi[e]??e})},this.assembly.add(t),this.ctx.interactables.push(t)}}tryMount(e,t){if(!this.selectedPart){this.ctx.hud.toast(E("feedback.pickFirst"));return}const n=this.selectedPart.userData.interactId.slice(5);if(n!==t){Y.errorsThisStep++,Y.playerLastAction=`พยายามติด ${n} ที่จุดของ ${t}`,X.log("structure_assembly","error","architecture",{task:"mount_part",picked:n,mount:t}),this.ctx.hud.addMentorMessage(E("feedback.wrongMount",{name:Xi[t]??t}),"system");return}const s=this.selectedPart;this.assembly.add(s),s.position.copy(oc[t]),s.userData.labelText=Xi[n]??n,s.userData.partId=n,delete s.userData.interactId,this.removeInteractable(s),e.removeFromParent(),this.removeInteractable(e),this.selectedPart=null,this.mountsPlaced++,X.log("structure_assembly","success","architecture",{task:"mount_part",part:n,mountsPlaced:this.mountsPlaced}),this.ctx.hud.toast(E("feedback.mounted",{name:Xi[n]??n})),this.mountsPlaced>=Ps.mounts.length&&this.finishStage()}async finishStage(){this.subStep="done",Y.subStep="debrief";const e=X.getEvents().filter(r=>r.stage==="structure_assembly"),t={durationMs:Math.round(performance.now()-this.startedAt),errors:e.filter(r=>r.eventType==="error").length,hintsUsed:e.filter(r=>r.eventType==="hint_request").length};this.ctx.enterUiMode();const n=Ps.debrief,s=await Li({stageName:E("stage.structure.name"),question:n.question,choices:n.choices,stats:t});X.log("structure_assembly","choice",n.construct,{task:"debrief_question",choiceId:s.choiceId,correct:s.correct}),X.log("structure_assembly","stage_complete",null,{...t,looseScrew:Y.flags.looseScrew}),Y.stagesCompleted=2,this.ctx.hud.setProgress(Y.stagesCompleted,Y.totalStages),Y.objectiveKey="stage.structure.completeObjective",this.ctx.hud.setObjective(E("stage.structure.completeObjective")),this.ctx.hud.addMentorMessage(E("stage.structure.completeMsg")),this.ctx.exitUiMode(),this.ctx.onStageComplete()}removeInteractable(e){const t=this.ctx.interactables.indexOf(e);t!==-1&&this.ctx.interactables.splice(t,1)}}const Wt=Pi.stages.find(i=>i.id==="wiring_power").config,qi=1.01,cc={screen:[-.55,-1.05],motor_x:[-.05,-1.05],motor_z:[.45,-1.05],hotend:[.95,-1.05]},lc={screen:new P(.36,.05,.1),motor_x:new P(.2,.38,-.1),motor_z:new P(.26,.1,-.1),hotend:new P(0,.44,-.04)},Lg={screen:3043288,motor_x:3650125,motor_z:9926138,hotend:13652024},Dg=[[-.15,.09,-.185],[0,.09,-.185],[.15,.09,-.185]];function Ig(i){const e=new Ut,t=new Ne(new Ua(.055,.016,8,20),new Ze({color:3093826,roughness:.7}));t.rotation.x=-Math.PI/2,t.position.y=.02;const n=new Ne(new He(.035,.025,.05),new Ze({color:i,roughness:.5}));return n.position.set(.07,.02,0),e.add(t,n),e}class Ug{constructor(e){this.ctx=e}subStep="connect_cables";startedAt=0;dialogOpen=!1;assembly=null;selectedCable=null;cables=new Map;ports=new Map;clipsPlaced=0;clipMarkers=[];voltage=Wt.voltage.defaultV;switchMesh=null;outlet=null;connectedCount=0;shortCircuits=0;start(){this.startedAt=performance.now(),Y.stage="wiring_power",X.setScaffoldLevel(2),this.assembly=this.findAssembly(),this.spawnCables(),this.spawnPorts(),this.setSubStep("connect_cables","stage.wiring.objective.connectCables"),X.log("wiring_power","stage_start",null,{stageName:E("stage.wiring.name")}),this.ctx.hud.toast(E("stage.wiring.startToast"))}handleInteract(e){switch(this.subStep){case"connect_cables":e.interactId.startsWith("cable:")?this.selectCable(e.object):e.interactId.startsWith("port:")&&this.tryConnect(e.interactId.slice(5));break;case"clip_cables":e.interactId==="clip"&&this.pressClip(e.object);break;case"voltage_switch":e.interactId==="voltageSwitch"?this.openVoltageDialog():e.interactId==="powerOutlet"&&this.tryPlugIn();break}}setSubStep(e,t){this.subStep=e,Y.subStep=e,Y.errorsThisStep=0,Y.objectiveKey=t,this.ctx.hud.setObjective(E(t))}findAssembly(){let e=null;return this.ctx.scene.traverse(t=>{t.userData.interactId==="assembly"&&(e=t)}),e}spawnCables(){for(const e of Wt.cables){const t=Ig(Lg[e.id]??16777215),[n,s]=cc[e.id];t.position.set(n,qi,s),t.userData={interactId:`cable:${e.id}`,labelText:E("interact.cable",{name:e.label})},this.ctx.scene.add(t),this.ctx.interactables.push(t),this.cables.set(e.id,t)}}spawnPorts(){if(this.assembly)for(const e of Wt.cables){const t=new Ne(new He(.05,.04,.035),new Ze({color:2042944,roughness:.5}));t.position.copy(lc[e.id]),t.userData={interactId:`port:${e.id}`,labelKey:"interact.port"},this.assembly.add(t),this.ctx.interactables.push(t),this.ports.set(e.id,t)}}selectCable(e){if(this.selectedCable===e){e.position.y=qi,this.selectedCable=null;return}this.selectedCable&&(this.selectedCable.position.y=qi),this.selectedCable=e,e.position.y=qi+.15}tryConnect(e){if(!this.selectedCable){this.ctx.hud.toast(E("feedback.pickCableFirst"));return}const t=this.selectedCable.userData.interactId.slice(6);if(t!==e){Y.errorsThisStep++,Y.playerLastAction=`เสียบสาย ${t} ผิดที่พอร์ต ${e}`,X.log("wiring_power","error","architecture",{task:"connect_cable",picked:t,port:e}),this.ctx.hud.addMentorMessage(E("feedback.wrongPort"),"system");return}const n=this.selectedCable,s=this.ports.get(e);this.assembly?.add(n),n.position.copy(lc[e]).add(new P(0,.045,.02)),n.scale.setScalar(.7),delete n.userData.interactId,this.removeInteractable(n),s.material.color.setHex(3051342),s.userData.labelKey="interact.portConnected",this.removeInteractable(s),this.selectedCable=null,this.connectedCount++,X.log("wiring_power","success","architecture",{task:"connect_cable",cable:t,connectedCount:this.connectedCount}),this.ctx.hud.toast(E("feedback.cableConnected")),this.connectedCount>=Wt.cables.length&&(this.spawnClips(),this.setSubStep("clip_cables","stage.wiring.objective.clipCables"),this.ctx.hud.toast(E("feedback.cablesDone")))}spawnClips(){if(this.assembly)for(const[e,t,n]of Dg.slice(0,Wt.clips)){const s=new Ne(new He(.045,.03,.03),new Ze({color:16765502,roughness:.4}));s.position.set(e,t,n),s.userData={interactId:"clip",labelKey:"interact.clip"},this.assembly.add(s),this.ctx.interactables.push(s),this.clipMarkers.push(s)}}pressClip(e){e.material.color.setHex(3093826),e.position.y-=.012,delete e.userData.interactId,this.removeInteractable(e),this.clipsPlaced++,X.log("wiring_power","success","operation",{task:"clip_cable",clipsPlaced:this.clipsPlaced}),this.clipsPlaced>=Wt.clips&&this.enterVoltageStep()}enterVoltageStep(){this.spawnSwitchAndOutlet(),this.setSubStep("voltage_switch","stage.wiring.objective.voltageSwitch"),Y.criticalNode="voltage_switch",this.ctx.hud.addMentorMessage(ts.voltage_switch),X.log("wiring_power","mentor_msg","safety",{source:"critical",node:"voltage_switch"})}spawnSwitchAndOutlet(){if(!this.switchMesh&&this.assembly&&(this.switchMesh=new Ne(new He(.07,.045,.025),new Ze({color:12597547,roughness:.5})),this.switchMesh.position.set(-.18,.045,-.215),this.assembly.add(this.switchMesh)),this.switchMesh.userData={interactId:"voltageSwitch",labelText:E("interact.voltageSwitch",{v:this.voltage})},this.ctx.interactables.push(this.switchMesh),!this.outlet){this.outlet=new Ut;const e=new Ne(new He(.14,.2,.02),new Ze({color:15265010,roughness:.8})),t=new Ze({color:2371647});for(const n of[.045,-.045]){const s=new Ne(new He(.05,.035,.01),t);s.position.set(0,n,.012),this.outlet.add(s)}this.outlet.add(e),this.outlet.position.set(1.2,1.15,-4.98),this.ctx.scene.add(this.outlet)}this.outlet.userData={interactId:"powerOutlet",labelKey:"interact.powerOutlet"},this.ctx.interactables.push(this.outlet)}openVoltageDialog(){if(this.dialogOpen)return;this.dialogOpen=!0,this.ctx.enterUiMode();const e=document.createElement("div");e.className="overlay-screen",e.innerHTML=`
      <div class="overlay-panel">
        <h2>${E("voltage.title")}</h2>
        <p class="overlay-instruction">${E("voltage.instruction")}</p>
        <div class="voltage-options"></div>
        <p class="voltage-current" id="voltage-current"></p>
        <button id="voltage-close" class="btn-secondary">${E("voltage.close")}</button>
      </div>`,document.body.appendChild(e);const t=e.querySelector(".voltage-options"),n=e.querySelector("#voltage-current"),s=()=>{n.textContent=E("voltage.current",{v:this.voltage})};s();for(const r of Wt.voltage.options){const a=document.createElement("button");a.className="btn-secondary voltage-btn",a.textContent=`${r}V`,a.addEventListener("click",()=>{this.voltage=r,X.log("wiring_power","choice","safety",{task:"set_voltage",voltage:r}),this.switchMesh&&(this.switchMesh.userData.labelText=E("interact.voltageSwitch",{v:r})),s(),this.ctx.hud.toast(E("voltage.set",{v:r}))}),t.appendChild(a)}e.querySelector("#voltage-close").addEventListener("click",()=>{e.remove(),this.dialogOpen=!1,this.ctx.exitUiMode()})}tryPlugIn(){const e=this.voltage===Wt.voltage.correctV;if(Y.playerLastAction=`เสียบปลั๊กขณะสวิตช์ตั้งไว้ ${this.voltage}V`,!e){this.shortCircuits++,Y.errorsThisStep++,X.log("wiring_power","error","safety",{task:"power_on",critical:!0,voltage:this.voltage,shortCircuits:this.shortCircuits}),this.showShortCircuit();return}X.log("wiring_power","success","safety",{task:"power_on",critical:!0,voltage:this.voltage,shortCircuitsBefore:this.shortCircuits}),Y.criticalNode=null,this.powerOnVisual(),this.ctx.hud.toast(E("stage.wiring.powerOn")),this.finishStage()}powerOnVisual(){this.assembly?.traverse(e=>{e instanceof Ne&&e.material instanceof Ze&&e.material.color.getHex()===3043288&&e.material.emissive.setHex(1986462)})}showShortCircuit(){this.ctx.enterUiMode();const e=document.createElement("div");e.className="overlay-screen shortcircuit",e.innerHTML=`
      <div class="overlay-panel">
        <h2>💥 ${E("shortcircuit.title")}</h2>
        <p class="overlay-instruction">${E("shortcircuit.body")}</p>
        <p class="overlay-instruction critical-note">⚠️ ${ts.voltage_switch}</p>
        <button id="restart-stage" class="btn-primary">${E("shortcircuit.restart")}</button>
      </div>`,document.body.appendChild(e),e.querySelector("#restart-stage").addEventListener("click",()=>{e.remove(),this.resetStage(),this.ctx.exitUiMode()})}resetStage(){X.log("wiring_power","choice",null,{task:"restart_stage",afterShortCircuit:!0});for(const[e,t]of this.cables){this.ctx.scene.add(t);const[n,s]=cc[e];t.position.set(n,qi,s),t.scale.setScalar(1);const r=Wt.cables.find(a=>a.id===e)?.label??e;t.userData={interactId:`cable:${e}`,labelText:E("interact.cable",{name:r})},this.ctx.interactables.includes(t)||this.ctx.interactables.push(t)}for(const e of this.ports.values())e.material.color.setHex(2042944),e.userData.labelKey="interact.port",this.ctx.interactables.includes(e)||this.ctx.interactables.push(e);for(const e of this.clipMarkers)e.removeFromParent(),this.removeInteractable(e);this.clipMarkers=[],this.clipsPlaced=0,this.connectedCount=0,this.selectedCable=null,this.voltage=Wt.voltage.defaultV,this.switchMesh&&(this.removeInteractable(this.switchMesh),this.switchMesh.userData={}),this.outlet&&(this.removeInteractable(this.outlet),this.outlet.userData={}),Y.criticalNode=null,this.setSubStep("connect_cables","stage.wiring.objective.connectCables"),this.ctx.hud.addMentorMessage(E("stage.wiring.retryMsg"),"system")}async finishStage(){this.subStep="done",Y.subStep="debrief";const e=X.getEvents().filter(r=>r.stage==="wiring_power"),t={durationMs:Math.round(performance.now()-this.startedAt),errors:e.filter(r=>r.eventType==="error").length,hintsUsed:e.filter(r=>r.eventType==="hint_request").length};this.ctx.enterUiMode();const n=Wt.debrief,s=await Li({stageName:E("stage.wiring.name"),question:n.question,choices:n.choices,stats:t});X.log("wiring_power","choice",n.construct,{task:"debrief_question",choiceId:s.choiceId,correct:s.correct}),X.log("wiring_power","stage_complete",null,{...t,shortCircuits:this.shortCircuits}),Y.stagesCompleted=3,this.ctx.hud.setProgress(Y.stagesCompleted,Y.totalStages),Y.objectiveKey="stage.wiring.completeObjective",this.ctx.hud.setObjective(E("stage.wiring.completeObjective")),this.ctx.hud.addMentorMessage(E("stage.wiring.completeMsg")),this.ctx.exitUiMode(),this.ctx.onStageComplete()}removeInteractable(e){const t=this.ctx.interactables.indexOf(e);t!==-1&&this.ctx.interactables.splice(t,1)}}function Ng(i,e){const t=[];for(let n=0;n<5;n++)for(let s=0;s<5;s++){const r=((n*7+s*13)%5-2)*.005,a=i===1?-.05+(n+s)/8*(e*2.35)+r:((n*7+s*13)%25-12)/100*(e*3);t.push(Math.round(a*100)/100)}return t}function Fg(i,e){return new Promise(t=>{const n=document.createElement("div");n.className="overlay-screen",n.innerHTML=`
      <div class="printer-frame">
        <div class="printer-header">Ender-3 V3 KE</div>
        <div class="printer-body" id="printer-body"></div>
      </div>`,document.body.appendChild(n);const s=n.querySelector("#printer-body"),r=p=>e(p),a=p=>r({type:"page",detail:{page:p}}),o=()=>{a("language"),s.innerHTML=`<h3>${E("pscreen.langTitle")}</h3><div class="pscreen-list"></div>`;const p=s.querySelector(".pscreen-list");for(const h of i.languages){const T=document.createElement("button");T.className="pscreen-btn",T.textContent=h,T.addEventListener("click",()=>{r({type:"language",detail:{lang:h}}),c()}),p.appendChild(T)}},c=()=>{a("terms"),s.innerHTML=`
        <h3>${E("pscreen.termsTitle")}</h3>
        <div class="pscreen-terms">${E("pscreen.termsBody")}</div>
        <button class="pscreen-btn primary" id="ps-accept">${E("pscreen.accept")}</button>`,s.querySelector("#ps-accept").addEventListener("click",()=>{r({type:"terms_accepted",detail:{}}),l()})},l=()=>{a("wifi"),s.innerHTML=`<h3>${E("pscreen.wifiTitle")}</h3><div class="pscreen-list"></div>`;const p=s.querySelector(".pscreen-list");for(const h of i.wifiNetworks){const T=document.createElement("button");T.className="pscreen-btn",T.textContent=`📶 ${h}`,T.addEventListener("click",()=>{r({type:"wifi",detail:{ssid:h}}),T.textContent=`📶 ${h} — ${E("pscreen.connected")}`,setTimeout(d,700)}),p.appendChild(T)}},d=()=>{a("timezone"),s.innerHTML=`
        <h3>${E("pscreen.tzTitle")}</h3>
        <div class="pscreen-list"></div>
        <div class="pscreen-msg" id="ps-tz-msg" aria-live="polite"></div>`;const p=s.querySelector(".pscreen-list"),h=s.querySelector("#ps-tz-msg");for(const T of i.timezones){const w=document.createElement("button");w.className="pscreen-btn",w.textContent=T.label,w.addEventListener("click",()=>{r({type:"timezone",detail:{tz:T.id,correct:T.correct}}),T.correct?u():h.textContent=E("pscreen.tzWrong")}),p.appendChild(w)}},u=()=>{a("self_check"),s.innerHTML=`
        <h3>${E("pscreen.selfcheckTitle")}</h3>
        <p class="pscreen-note">${E("pscreen.selfcheckNote")}</p>
        <button class="pscreen-btn primary" id="ps-check">${E("pscreen.selfcheckStart")}</button>
        <ul class="pscreen-checklist" id="ps-checklist"></ul>`;const p=[E("pscreen.checkMotor"),E("pscreen.checkFan"),E("pscreen.checkHotend"),E("pscreen.checkSensor")];s.querySelector("#ps-check").addEventListener("click",()=>{s.querySelector("#ps-check").disabled=!0;const h=s.querySelector("#ps-checklist"),T=performance.now(),w=setInterval(()=>{const S=Math.min(p.length,Math.floor((performance.now()-T)/450)+1);for(;h.children.length<S;){const F=document.createElement("li");F.textContent=`✓ ${p[h.children.length]}`,h.appendChild(F)}h.children.length>=p.length&&(clearInterval(w),r({type:"self_check_done",detail:{}}),setTimeout(()=>f(1),800))},120)})},f=p=>{a("auto_level"),s.innerHTML=`
        <h3>${E("pscreen.levelTitle")} ${p>1?`(${E("pscreen.round")} ${p})`:""}</h3>
        <p class="pscreen-note">${E("pscreen.levelNote")}</p>
        <button class="pscreen-btn primary" id="ps-level">${E("pscreen.levelStart")}</button>`,s.querySelector("#ps-level").addEventListener("click",()=>m(p))},m=p=>{const h=Ng(p,i.toleranceMm);s.innerHTML=`
        <h3>${E("pscreen.levelRunning")}</h3>
        <div class="level-grid" id="level-grid"></div>
        <div class="pscreen-msg" id="ps-level-msg" aria-live="polite"></div>`;const T=s.querySelector("#level-grid");for(let F=0;F<25;F++){const C=document.createElement("div");C.className="level-cell pending",T.appendChild(C)}const w=performance.now(),S=setInterval(()=>{const F=Math.min(25,Math.floor((performance.now()-w)/90)+1);for(let C=0;C<F;C++){const A=T.children[C];if(!A.classList.contains("pending"))continue;const D=h[C],b=Math.abs(D);A.classList.remove("pending"),A.classList.add(b<=i.toleranceMm/2?"ok":b<=i.toleranceMm?"warn":"bad"),A.textContent=D.toFixed(2)}if(F>=25){clearInterval(S);const C=Math.max(...h.map(Math.abs));r({type:"level_round_done",detail:{round:p,maxDevMm:C}}),g(p,C)}},120)},g=(p,h)=>{const T=h<=i.toleranceMm,w=document.createElement("div");w.className="pscreen-question",w.innerHTML=`
        <p><strong>${E("pscreen.levelQuestion")}</strong></p>
        <p class="pscreen-note">${E("pscreen.levelCriterion",{tol:i.toleranceMm.toFixed(2)})}</p>
        <div class="pscreen-row">
          <button class="pscreen-btn" id="ps-ans-flat">${E("pscreen.ansFlat")}</button>
          <button class="pscreen-btn" id="ps-ans-tilted">${E("pscreen.ansTilted")}</button>
        </div>
        <div class="pscreen-msg" id="ps-read-msg" aria-live="polite"></div>`,s.appendChild(w);const S=w.querySelector("#ps-read-msg"),F=C=>{const A=C===T;if(r({type:"read_level",detail:{round:p,answeredFlat:C,correct:A}}),!A){S.textContent=E(C?"pscreen.readWrongSaidFlat":"pscreen.readWrongSaidTilted");return}if(T)S.textContent=E("pscreen.readOkFlat"),setTimeout(v,900);else{S.textContent=E("pscreen.readOkTilted");const D=document.createElement("button");D.className="pscreen-btn primary",D.textContent=E("pscreen.adjustBtn"),D.addEventListener("click",()=>{r({type:"adjust_bed",detail:{}}),f(p+1)}),w.appendChild(D)}};w.querySelector("#ps-ans-flat").addEventListener("click",()=>F(!0)),w.querySelector("#ps-ans-tilted").addEventListener("click",()=>F(!1))},v=()=>{a("z_offset"),s.innerHTML=`
        <h3>${E("pscreen.zOffsetTitle")}</h3>
        <div class="zoffset-display">${i.zOffsetMm.toFixed(2)} ${E("pscreen.mm")}</div>
        <p class="pscreen-note">${E("pscreen.zOffsetBody")}</p>
        <button class="pscreen-btn primary" id="ps-finish">${E("pscreen.finishBtn")}</button>`,s.querySelector("#ps-finish").addEventListener("click",()=>{n.remove(),t()})};o()})}const hc=Pi.stages.find(i=>i.id==="calibration").config;class Og{constructor(e){this.ctx=e}startedAt=0;screenOpen=!1;done=!1;headMesh=null;headAnim=null;headHome=new P;start(){this.startedAt=performance.now(),Y.stage="calibration",X.setScaffoldLevel(2);const e=this.findByPartId("screen");e&&(e.userData.interactId="printerScreen",e.userData.labelText=E("interact.printerScreen"),this.ctx.interactables.push(e)),this.headMesh=this.findPrintHead(),Y.subStep="setup_wizard",Y.objectiveKey="stage.calibration.objective.openScreen",this.ctx.hud.setObjective(E("stage.calibration.objective.openScreen")),X.log("calibration","stage_start",null,{stageName:E("stage.calibration.name")}),this.ctx.hud.toast(E("stage.calibration.startToast"))}handleInteract(e){this.done||e.interactId==="printerScreen"&&this.openScreen()}findByPartId(e){let t=null;return this.ctx.scene.traverse(n=>{n.userData.partId===e&&(t=n)}),t}findPrintHead(){const e=this.findByPartId("gantry");let t=null;return e?.traverse(n=>{n instanceof Ne&&n.material instanceof Ze&&n.material.color.getHex()===13652024&&(t=n)}),t}startHeadAnimation(){if(!this.headMesh||this.headAnim)return;this.headHome.copy(this.headMesh.position);const e=performance.now();this.headAnim=setInterval(()=>{if(!this.headMesh)return;const n=Math.floor((performance.now()-e)/250)%25,s=n%5,r=Math.floor(n/5);this.headMesh.position.x=-.16+s*.08,this.headMesh.position.y=this.headHome.y-.24-r%2*.02},120)}stopHeadAnimation(){this.headAnim&&(clearInterval(this.headAnim),this.headAnim=null),this.headMesh?.position.copy(this.headHome)}openScreen(){this.screenOpen||(this.screenOpen=!0,this.ctx.enterUiMode(),Fg(hc,e=>{switch(e.type){case"page":e.detail.page==="self_check"?Y.subStep="self_check":e.detail.page==="auto_level"?Y.subStep="auto_level":e.detail.page!=="z_offset"&&(Y.subStep="setup_wizard");break;case"language":X.log("calibration","choice","operation",{task:"select_language",...e.detail});break;case"terms_accepted":X.log("calibration","choice","operation",{task:"accept_terms"});break;case"wifi":X.log("calibration","choice","operation",{task:"connect_wifi",...e.detail});break;case"timezone":e.detail.correct?X.log("calibration","success","operation",{task:"set_timezone",...e.detail}):(Y.errorsThisStep++,X.log("calibration","error","operation",{task:"set_timezone",...e.detail}));break;case"self_check_done":X.log("calibration","success","operation",{task:"self_check"});break;case"level_round_done":this.stopHeadAnimation(),X.log("calibration","success","operation",{task:"auto_level",...e.detail});break;case"read_level":e.detail.correct?X.log("calibration","success","operation",{task:"read_level",...e.detail}):(Y.errorsThisStep++,X.log("calibration","error","operation",{task:"read_level",...e.detail}));break;case"adjust_bed":X.log("calibration","choice","operation",{task:"adjust_bed"}),this.startHeadAnimation();break}e.type==="page"&&e.detail.page==="auto_level"&&this.startHeadAnimation()}).then(()=>{this.screenOpen=!1,this.stopHeadAnimation(),this.finishStage()}))}async finishStage(){this.done=!0,Y.subStep="debrief";const e=X.getEvents().filter(r=>r.stage==="calibration"),t={durationMs:Math.round(performance.now()-this.startedAt),errors:e.filter(r=>r.eventType==="error").length,hintsUsed:e.filter(r=>r.eventType==="hint_request").length},n=hc.debrief,s=await Li({stageName:E("stage.calibration.name"),question:n.question,choices:n.choices,stats:t});X.log("calibration","choice",n.construct,{task:"debrief_question",choiceId:s.choiceId,correct:s.correct}),X.log("calibration","stage_complete",null,t),Y.stagesCompleted=4,this.ctx.hud.setProgress(Y.stagesCompleted,Y.totalStages),Y.objectiveKey="stage.calibration.completeObjective",this.ctx.hud.setObjective(E("stage.calibration.completeObjective")),this.ctx.hud.addMentorMessage(E("stage.calibration.completeMsg")),this.ctx.exitUiMode(),this.ctx.onStageComplete()}}function Bg(i,e){return new Promise(t=>{const n=document.createElement("div");n.className="overlay-screen",n.innerHTML=`
      <div class="overlay-panel">
        <h2>${E("minigame.cut.title")}</h2>
        <p class="overlay-instruction">${E("minigame.cut.instruction")}</p>
        <div class="cut-stage">
          <div class="cut-filament" id="cut-filament"></div>
          <div class="cut-blade" id="cut-blade"></div>
        </div>
        <label for="cut-slider">${E("minigame.cut.angleLabel")}</label>
        <input id="cut-slider" type="range" min="0" max="90" step="1" value="0" />
        <div class="blade-depth-readout" id="cut-readout"></div>
        <button id="cut-button" class="btn-primary">${E("minigame.cut.cutButton")}</button>
        <div class="blade-message" id="cut-msg" aria-live="polite"></div>
      </div>`,document.body.appendChild(n);const s=n.querySelector("#cut-slider"),r=n.querySelector("#cut-readout"),a=n.querySelector("#cut-blade"),o=n.querySelector("#cut-filament"),c=n.querySelector("#cut-button"),l=n.querySelector("#cut-msg");let d=0;const u=()=>{const f=Number(s.value);r.textContent=E("minigame.cut.angleValue",{angle:f}),a.style.transform=`translateX(-50%) rotate(${f}deg)`};s.addEventListener("input",u),u(),c.addEventListener("click",()=>{const f=Number(s.value);d++;const m=Mg(f,i);if(e(f,m==="ok"),m!=="ok"){l.className="blade-message warn",l.textContent=E(m==="too_blunt"?"minigame.cut.tooBlunt":"minigame.cut.tooSteep");return}o.style.clipPath="polygon(0 0, 96% 0, 82% 100%, 0 100%)",l.className="blade-message success",l.textContent=E("minigame.cut.success"),c.disabled=!0,s.disabled=!0,setTimeout(()=>{n.remove(),t({attempts:d,finalAngleDeg:f})},1100)})})}const Rr=Pi.stages.find(i=>i.id==="filament_loading").config,dc=1.01,kg=new P(.08,.59,-.08),zg=new P(.08,.6,-.08),Pr=new P(-.26,.46,-.03),uc=new P(0,.46,-.04),Hg=new P(.06,.44,-.02),Gg=["sensor","extruder","lock"];class Vg{constructor(e){this.ctx=e}subStep="hang_spool";startedAt=0;uiOpen=!1;assembly=null;spool=null;holdingSpool=!1;threadIndex=0;threadMarkers=new Map;wrongOrderCount=0;start(){this.startedAt=performance.now(),Y.stage="filament_loading",X.setScaffoldLevel(1),this.assembly=this.findByInteractId("assembly"),this.spool=this.findByInteractId("part:spool"),this.spool&&(this.spool.userData.labelText=E("interact.spoolPick"),this.ctx.interactables.push(this.spool));const e=this.findByPartId("spool_holder");e&&(e.userData.interactId="spoolHolderTarget",e.userData.labelText=E("interact.spoolHolderTarget"),this.ctx.interactables.push(e)),this.setSubStep("hang_spool","stage.filament.objective.hangSpool"),X.log("filament_loading","stage_start",null,{stageName:E("stage.filament.name")}),this.ctx.hud.toast(E("stage.filament.startToast"))}handleInteract(e){switch(this.subStep){case"hang_spool":e.interactId==="part:spool"?this.toggleSpool():e.interactId==="spoolHolderTarget"&&this.hangSpool();break;case"cut_filament":e.interactId==="filamentTip"&&this.openCutMinigame();break;case"thread_filament":e.interactId.startsWith("thread:")&&this.tryThread(e.interactId.slice(7));break;case"heat_extrude":e.interactId==="printerScreen"&&this.openHeatPanel();break}}setSubStep(e,t){this.subStep=e,Y.subStep=e,Y.errorsThisStep=0,Y.objectiveKey=t,this.ctx.hud.setObjective(E(t))}findByInteractId(e){let t=null;return this.ctx.scene.traverse(n=>{n.userData.interactId===e&&(t=n)}),t}findByPartId(e){let t=null;return this.ctx.scene.traverse(n=>{n.userData.partId===e&&(t=n)}),t}toggleSpool(){this.spool&&(this.holdingSpool=!this.holdingSpool,this.spool.position.y=this.holdingSpool?dc+.15:dc)}hangSpool(){if(!this.holdingSpool||!this.spool||!this.assembly){this.ctx.hud.toast(E("feedback.pickSpoolFirst"));return}this.assembly.add(this.spool),this.spool.position.copy(kg),this.spool.rotation.y=Math.PI/2,this.spool.userData.partId="spool",this.holdingSpool=!1,this.removeInteractable(this.spool);const e=this.findByInteractId("spoolHolderTarget");e&&(this.removeInteractable(e),delete e.userData.interactId),X.log("filament_loading","success","operation",{task:"hang_spool"}),this.ctx.hud.toast(E("feedback.spoolHung")),this.spool.userData.interactId="filamentTip",this.spool.userData.labelText=E("interact.filamentTip"),this.ctx.interactables.push(this.spool),this.setSubStep("cut_filament","stage.filament.objective.cutFilament")}openCutMinigame(){this.uiOpen||(this.uiOpen=!0,this.ctx.enterUiMode(),Bg(Rr.cut,(e,t)=>{t?X.log("filament_loading","success","operation",{task:"cut_filament",angleDeg:e}):(Y.errorsThisStep++,X.log("filament_loading","error","operation",{task:"cut_filament",angleDeg:e}))}).then(e=>{this.uiOpen=!1,X.log("filament_loading","choice","operation",{task:"cut_filament_done",attempts:e.attempts,finalAngleDeg:e.finalAngleDeg}),this.spool&&(this.removeInteractable(this.spool),delete this.spool.userData.interactId),this.spawnThreadMarkers(),this.setSubStep("thread_filament","stage.filament.objective.threadFilament"),this.ctx.exitUiMode()}))}spawnThreadMarkers(){if(!this.assembly)return;const e=[["sensor",Pr,"interact.threadSensor"],["extruder",uc,"interact.threadExtruder"],["lock",Hg,"interact.threadLock"]];for(const[t,n,s]of e){const r=new Ne(new Ia(.022,12,10),new Ze({color:16765502,roughness:.4}));r.position.copy(n),r.userData={interactId:`thread:${t}`,labelKey:s},this.assembly.add(r),this.ctx.interactables.push(r),this.threadMarkers.set(t,r)}}tryThread(e){const t=Gg[this.threadIndex];if(e!==t){this.wrongOrderCount++,Y.errorsThisStep++,Y.playerLastAction=`ร้อยเส้นผิดลำดับ: คลิก ${e} ก่อน ${t}`,X.log("filament_loading","error","operation",{task:"thread_order",clicked:e,expected:t}),this.ctx.hud.addMentorMessage(E("feedback.wrongThreadOrder"),"system");return}const n=this.threadMarkers.get(e);n.material.color.setHex(3051342),delete n.userData.interactId,this.removeInteractable(n),this.threadIndex++,X.log("filament_loading","success","operation",{task:"thread_filament",step:e,order:this.threadIndex}),e==="sensor"&&this.addFilamentSegment(zg,Pr),e==="extruder"&&this.addFilamentSegment(Pr,uc),e==="lock"&&(this.ctx.hud.toast(E("feedback.filamentLocked")),this.enterHeatStep())}addFilamentSegment(e,t){if(!this.assembly)return;const n=new P().subVectors(t,e),s=n.length(),r=new Ne(new dn(.007,.007,s,6),new Ze({color:16747586,roughness:.6}));r.position.copy(e).add(n.clone().multiplyScalar(.5)),r.quaternion.setFromUnitVectors(new P(0,1,0),n.normalize()),this.assembly.add(r)}enterHeatStep(){this.setSubStep("heat_extrude","stage.filament.objective.heatExtrude"),Y.criticalNode="nozzle_temperature",this.ctx.hud.addMentorMessage(ts.nozzle_temperature),X.log("filament_loading","mentor_msg","safety",{source:"critical",node:"nozzle_temperature"});const e=this.findByInteractId("printerScreen");e&&(e.userData.labelText=E("interact.heatScreen"),this.ctx.interactables.includes(e)||this.ctx.interactables.push(e))}openHeatPanel(){if(this.uiOpen)return;this.uiOpen=!0,this.ctx.enterUiMode();const e=Rr.heat,t=document.createElement("div");t.className="overlay-screen",t.innerHTML=`
      <div class="printer-frame">
        <div class="printer-header">${E("heat.title")}</div>
        <div class="printer-body">
          <div class="zoffset-display"><span id="temp-now">${e.startC}</span>°C <span class="temp-target">/ ${e.targetC}°C</span></div>
          <div class="heat-bar"><div class="heat-fill" id="heat-fill"></div></div>
          <div class="pscreen-row">
            <button class="pscreen-btn" id="heat-btn">🔥 ${E("heat.heatButton",{c:e.targetC})}</button>
            <button class="pscreen-btn" id="extrude-btn">⬇️ ${E("heat.extrudeButton")}</button>
          </div>
          <div class="pscreen-msg" id="heat-msg" aria-live="polite"></div>
          <div class="flow-area" id="flow-area" hidden><div class="flow-strand" id="flow-strand"></div></div>
          <button class="pscreen-btn primary" id="heat-finish" hidden>${E("heat.finish")}</button>
        </div>
      </div>`,document.body.appendChild(t);const n=t.querySelector("#temp-now"),s=t.querySelector("#heat-fill"),r=t.querySelector("#heat-btn"),a=t.querySelector("#extrude-btn"),o=t.querySelector("#heat-msg"),c=t.querySelector("#flow-area"),l=t.querySelector("#flow-strand"),d=t.querySelector("#heat-finish");let u=null,f=!1;const m=()=>u===null?e.startC:Math.min(e.targetC,e.startC+(performance.now()-u)/1e3*e.ratePerSec),g=setInterval(()=>{const v=Math.round(m());n.textContent=String(v),s.style.width=`${(v-e.startC)/(e.targetC-e.startC)*100}%`,v>=e.targetC&&u!==null&&!f&&o.dataset.state==="heating"&&(o.dataset.state="ready",o.textContent=E("heat.reachedTemp",{c:e.targetC}))},150);r.addEventListener("click",()=>{u===null&&(u=performance.now(),o.dataset.state="heating",o.textContent=E("heat.heating"),X.log("filament_loading","choice","operation",{task:"heat_start",targetC:e.targetC}))}),a.addEventListener("click",()=>{if(f)return;const v=Math.round(m());if(v<e.targetC){Y.errorsThisStep++,X.log("filament_loading","error","operation",{task:"extrude_too_early",tempC:v,heaterOn:u!==null}),o.dataset.state="error",o.textContent=E("heat.notHotEnough",{c:e.targetC,now:v}),this.ctx.hud.addMentorMessage(E("feedback.extrudeColdWhy"),"system");return}f=!0,a.disabled=!0,o.dataset.state="extruding",o.textContent=E("heat.extruding"),c.hidden=!1;const p=performance.now(),h=setInterval(()=>{const T=Math.min(1,(performance.now()-p)/(e.extrudeSeconds*1e3));l.style.height=`${T*100}%`,T>=1&&(clearInterval(h),o.dataset.state="done",o.textContent=E("heat.flowSteady"),X.log("filament_loading","success","operation",{task:"extrude",tempC:e.targetC}),d.hidden=!1)},150)}),d.addEventListener("click",()=>{clearInterval(g),t.remove(),this.uiOpen=!1,Y.criticalNode=null,this.finishStage()})}async finishStage(){this.subStep="done",Y.subStep="debrief";const e=X.getEvents().filter(r=>r.stage==="filament_loading"),t={durationMs:Math.round(performance.now()-this.startedAt),errors:e.filter(r=>r.eventType==="error").length,hintsUsed:e.filter(r=>r.eventType==="hint_request").length},n=Rr.debrief,s=await Li({stageName:E("stage.filament.name"),question:n.question,choices:n.choices,stats:t});X.log("filament_loading","choice",n.construct,{task:"debrief_question",choiceId:s.choiceId,correct:s.correct}),X.log("filament_loading","stage_complete",null,{...t,wrongThreadOrder:this.wrongOrderCount}),Y.stagesCompleted=5,this.ctx.hud.setProgress(Y.stagesCompleted,Y.totalStages),Y.objectiveKey="stage.filament.completeObjective",this.ctx.hud.setObjective(E("stage.filament.completeObjective")),this.ctx.hud.addMentorMessage(E("stage.filament.completeMsg")),this.ctx.exitUiMode(),this.ctx.onStageComplete()}removeInteractable(e){const t=this.ctx.interactables.indexOf(e);t!==-1&&this.ctx.interactables.splice(t,1)}}const ut=Pi.stages.find(i=>i.id==="first_print").config,Lr=1.01,fc=new P(.3,.045,.17),Wg=.09,pc=.008;function Xg(i,e){const t=i/e;return t<.4?[.16,.09]:t<.6?[.12,.07]:t<.85?[.07,.05]:[.025,.025]}class qg{constructor(e){this.ctx=e}subStep="insert_usb";startedAt=0;assembly=null;usb=null;holdingUsb=!1;printGroup=new Ut;panel=null;selectedFile=null;speed=1;virtualMs=0;printedLayers=0;coolStartTs=0;hotRemoveAttempts=0;savedCamPos=new P;savedCamQuat=new Ci;start(){this.startedAt=performance.now(),Y.stage="first_print",X.setScaffoldLevel(1),this.assembly=this.findByInteractId("assembly"),this.usb=new Ut;const e=new Ne(new He(.055,.018,.02),new Ze({color:3043288,roughness:.5})),t=new Ne(new He(.02,.014,.016),new Ze({color:12108495,roughness:.3}));if(t.position.x=.037,this.usb.add(e,t),this.usb.position.set(-.55,Lr+.01,-1.05),this.usb.userData={interactId:"part:usb",labelText:E("interact.usb")},this.ctx.scene.add(this.usb),this.ctx.interactables.push(this.usb),this.assembly){const n=new Ne(new He(.035,.025,.03),new Ze({color:2042944,roughness:.5}));n.position.copy(fc),n.userData={interactId:"usbPort",labelKey:"interact.usbPort"},this.assembly.add(n),this.ctx.interactables.push(n)}this.setSubStep("insert_usb","stage.firstprint.objective.insertUsb"),X.log("first_print","stage_start",null,{stageName:E("stage.firstprint.name")}),this.ctx.hud.toast(E("stage.firstprint.startToast"))}handleInteract(e){switch(this.subStep){case"insert_usb":e.interactId==="part:usb"?this.toggleUsb():e.interactId==="usbPort"&&this.insertUsb();break;case"select_file":e.interactId==="printerScreen"&&this.openFileSelect();break}}setSubStep(e,t){this.subStep=e,Y.subStep=e,Y.errorsThisStep=0,Y.objectiveKey=t,this.ctx.hud.setObjective(E(t))}findByInteractId(e){let t=null;return this.ctx.scene.traverse(n=>{n.userData.interactId===e&&(t=n)}),t}toggleUsb(){this.usb&&(this.holdingUsb=!this.holdingUsb,this.usb.position.y=this.holdingUsb?Lr+.16:Lr+.01)}insertUsb(){if(!this.holdingUsb||!this.usb||!this.assembly){this.ctx.hud.toast(E("feedback.pickUsbFirst"));return}this.assembly.add(this.usb),this.usb.position.copy(fc).add(new P(.02,.03,0)),this.usb.rotation.z=Math.PI/2,delete this.usb.userData.interactId,this.removeInteractable(this.usb);const e=this.findByInteractId("usbPort");e&&(this.removeInteractable(e),delete e.userData.interactId),this.holdingUsb=!1,X.log("first_print","success","operation",{task:"insert_usb"}),this.ctx.hud.toast(E("feedback.usbInserted"));const t=this.findByInteractId("printerScreen");t&&(t.userData.labelText=E("interact.fileScreen"),this.ctx.interactables.includes(t)||this.ctx.interactables.push(t)),this.setSubStep("select_file","stage.firstprint.objective.selectFile")}openFileSelect(){if(this.panel)return;this.ctx.enterUiMode();const e=document.createElement("div");e.className="overlay-screen",e.innerHTML=`
      <div class="printer-frame">
        <div class="printer-header">${E("pscreen.fileTitle")}</div>
        <div class="printer-body"><div class="pscreen-list" id="file-list"></div></div>
      </div>`,document.body.appendChild(e);const t=e.querySelector("#file-list");for(const n of ut.files){const s=document.createElement("button");s.className="pscreen-btn",s.textContent=`📄 ${n.name} (${n.id}.gcode)`,s.addEventListener("click",()=>{this.selectedFile=n,X.log("first_print","choice","operation",{task:"select_file",file:n.id}),e.remove(),this.startPrinting()}),t.appendChild(s)}}frameMachine(){this.savedCamPos.copy(this.ctx.camera.position),this.savedCamQuat.copy(this.ctx.camera.quaternion),this.ctx.camera.position.set(1.15,1.55,-.35),this.ctx.camera.lookAt(0,1.25,-1.5)}restoreCamera(){this.ctx.camera.position.copy(this.savedCamPos),this.ctx.camera.quaternion.copy(this.savedCamQuat)}startPrinting(){this.setSubStep("printing","stage.firstprint.objective.printing"),this.frameMachine(),this.assembly?.add(this.printGroup),this.printGroup.position.set(0,0,0);const e=Y.flags.looseScrew;X.log("first_print","choice","operation",{task:"print_start",looseScrew:e}),e&&this.ctx.hud.addMentorMessage(E("stage.firstprint.wobbleNotice"),"system"),this.panel=document.createElement("div"),this.panel.className="print-panel",this.panel.innerHTML=`
      <div class="print-panel-title">🖨️ ${E("print.printingTitle",{file:this.selectedFile?.name??""})}</div>
      <div class="print-progress-row">
        <span id="print-layer">0/${ut.layers}</span>
        <div class="heat-bar"><div class="heat-fill" id="print-fill"></div></div>
      </div>
      <button class="btn-secondary" id="print-speed">⏩ ${E("print.speedButton",{x:ut.fastSpeed})}</button>
      <div class="print-msg" id="print-msg">${E("print.watching")}</div>`,document.body.appendChild(this.panel);const t=this.panel.querySelector("#print-layer"),n=this.panel.querySelector("#print-fill"),s=this.panel.querySelector("#print-speed"),r=this.panel.querySelector("#print-msg");s.addEventListener("click",()=>{this.speed=this.speed===1?ut.fastSpeed:1,s.textContent=this.speed===1?`⏩ ${E("print.speedButton",{x:ut.fastSpeed})}`:`▶️ ${E("print.speedNormal")}`,X.log("first_print","choice","operation",{task:"timelapse_speed",speed:this.speed})});let a=performance.now();const o=setInterval(()=>{const c=performance.now();this.virtualMs+=(c-a)*this.speed,a=c;const l=Math.min(ut.layers,Math.floor(this.virtualMs/ut.msPerLayer));for(;this.printedLayers<l;)this.addLayer(e);t.textContent=`${this.printedLayers}/${ut.layers}`,n.style.width=`${this.printedLayers/ut.layers*100}%`,e&&this.assembly&&(this.assembly.rotation.z=.012+Math.sin(this.virtualMs/90)*.006),this.printedLayers>=ut.layers&&(clearInterval(o),this.assembly&&(this.assembly.rotation.z=e?.012:0),r.textContent=E("print.printDone"),X.log("first_print","success","operation",{task:"print_done",looseScrew:e,quality:e?"layer_shift":"good"}),this.startCoolDown())},150)}addLayer(e){const t=this.printedLayers,[n,s]=Xg(t,ut.layers),r=new Ne(new He(n,pc,s),new Ze({color:16747586,roughness:.6})),a=e&&t>=ut.layers/2?(t-ut.layers/2)*.005:0;r.position.set(a,Wg+(t+.5)*pc,0),this.printGroup.add(r),this.printedLayers++}startCoolDown(){if(this.setSubStep("cool_down","stage.firstprint.objective.coolDown"),this.coolStartTs=performance.now(),!this.panel)return;this.panel.innerHTML=`
      <div class="print-panel-title">❄️ ${E("print.coolTitle")}</div>
      <div class="zoffset-display"><span id="cool-temp">${ut.coolFromC}</span>°C</div>
      <button class="btn-primary" id="remove-btn">${E("print.removeButton")}</button>
      <div class="print-msg" id="cool-msg">${E("print.coolWait")}</div>`;const e=this.panel.querySelector("#cool-temp"),t=this.panel.querySelector("#remove-btn"),n=this.panel.querySelector("#cool-msg"),s=()=>Math.max(30,ut.coolFromC-(performance.now()-this.coolStartTs)/1e3*ut.coolRatePerSec),r=setInterval(()=>{e.textContent=String(Math.round(s())),s()<=ut.safeTempC&&(n.textContent=E("print.coolReady"))},200);t.addEventListener("click",()=>{const a=Math.round(s());if(a>ut.safeTempC){this.hotRemoveAttempts++,Y.errorsThisStep++,X.log("first_print","error","safety",{task:"remove_too_hot",tempC:a}),n.textContent=E("print.tooHot",{temp:a}),this.ctx.hud.addMentorMessage(E("feedback.removeTooHotWhy"),"system");return}clearInterval(r),this.removePrint()})}removePrint(){this.setSubStep("remove_print","stage.firstprint.objective.removePrint"),X.log("first_print","success","operation",{task:"flex_plate_remove",hotRemoveAttempts:this.hotRemoveAttempts}),this.printGroup.position.y+=.06,this.printGroup.rotation.z=.18,this.ctx.hud.toast(E("print.removed")),this.panel?.remove(),this.panel=null,this.finishStage()}async finishStage(){this.subStep="done",Y.subStep="debrief";const e=Y.flags.looseScrew,t=X.getEvents().filter(a=>a.stage==="first_print"),n={durationMs:Math.round(performance.now()-this.startedAt),errors:t.filter(a=>a.eventType==="error").length,hintsUsed:t.filter(a=>a.eventType==="hint_request").length},s=ut.debrief,r=await Li({stageName:E("stage.firstprint.name"),question:s.question,choices:s.choices,stats:n});X.log("first_print","choice",s.construct,{task:"debrief_question",choiceId:r.choiceId,correct:r.correct}),X.log("first_print","stage_complete",null,{...n,looseScrew:e}),Y.stagesCompleted=6,this.ctx.hud.setProgress(Y.stagesCompleted,Y.totalStages),this.ctx.hud.setObjective(E("stage.firstprint.completeObjective")),this.showGameComplete(e)}showGameComplete(e){const t=X.getEvents(),n=Math.round(t.length>0?performance.now()/6e4:0),s=t.filter(o=>o.eventType==="error").length,r=t.filter(o=>o.eventType==="hint_request").length;X.log("first_print","success","operation",{task:"game_complete",looseScrew:e,totalErrors:s,totalHints:r});const a=document.createElement("div");a.className="overlay-screen",a.innerHTML=`
      <div class="overlay-panel">
        <h2>🎉 ${E("gameover.title")}</h2>
        <p class="overlay-instruction">${E("gameover.body")}</p>
        <p class="overlay-instruction ${e?"critical-note":"success-note"}">
          ${E(e?"gameover.qualityLoose":"gameover.qualityGood")}
        </p>
        <div class="debrief-stats">
          <span>⏱️ ${E("gameover.totalTime")}: ~${n} ${E("debrief.minuteUnit")}</span>
          <span>❌ ${E("debrief.errors")}: ${s}</span>
          <span>💡 ${E("debrief.hints")}: ${r}</span>
        </div>
        <p class="overlay-instruction">${E("gameover.exportReminder")}</p>
        <button id="gameover-close" class="btn-primary">${E("gameover.continue")}</button>
      </div>`,document.body.appendChild(a),a.querySelector("#gameover-close").addEventListener("click",()=>{a.remove(),this.restoreCamera(),this.ctx.hud.addMentorMessage(E("gameover.mentorBye")),this.ctx.exitUiMode(),this.ctx.onStageComplete()})}removeInteractable(e){const t=this.ctx.interactables.indexOf(e);t!==-1&&this.ctx.interactables.splice(t,1)}}const mc=["unboxing","structure_assembly","wiring_power","calibration","filament_loading","first_print"];function il(i){return i.detail.task??i.detail.minigame??"other"}function Bs(i){const e=new Map;for(const n of i)e.has(n.stage)||e.set(n.stage,[]),e.get(n.stage).push(n);const t=[];for(const[n,s]of e){const r=s.filter(u=>u.eventType==="error"),a=s.filter(u=>u.eventType==="success"),o=r.length+a.length,c={};for(const u of r){const f=il(u);c[f]=(c[f]??0)+1}const l=s.find(u=>u.eventType==="stage_complete"),d=typeof l?.detail.durationMs=="number"?l.detail.durationMs:s[s.length-1].elapsedMs-s[0].elapsedMs;t.push({stage:n,durationMs:d,attempts:o,errorsByType:c,hintsUsed:s.filter(u=>u.eventType==="hint_request").length,scorePercent:o===0?100:Math.round(a.length/o*100)})}return t}function $g(i,e=5){const t=new Map;for(const n of i){if(n.eventType!=="error")continue;const s=il(n);t.set(s,(t.get(s)??0)+1)}return[...t.entries()].map(([n,s])=>({type:n,count:s})).sort((n,s)=>s.count-n.count).slice(0,e)}function Yg(i){if(i.length===0)return null;const e=i[0],t=Bs(i),n=i.filter(c=>c.eventType==="error").length,s=i.filter(c=>c.eventType==="success").length,r=n+s,a=new Set(i.filter(c=>c.eventType==="stage_complete"&&mc.includes(c.stage)).map(c=>c.stage)),o={participantCode:e.participantCode,sessionId:e.sessionId,startedTs:e.ts,totalDurationMs:Math.max(...i.map(c=>c.elapsedMs)),totalEvents:i.length,totalErrors:n,totalHints:i.filter(c=>c.eventType==="hint_request").length,stagesCompleted:a.size,overallScorePercent:r===0?100:Math.round(s/r*100)};for(const c of mc){const l=t.find(d=>d.stage===c);o[`${c}_durationMs`]=l?.durationMs??0,o[`${c}_errors`]=l?Object.values(l.errorsByType).reduce((d,u)=>d+u,0):0,o[`${c}_hints`]=l?.hintsUsed??0,o[`${c}_scorePercent`]=l?.scorePercent??0}return o}const jg={scaffold_explore:"stage.m0.name",unboxing:"stage.unboxing.name",structure_assembly:"stage.structure.name",wiring_power:"stage.wiring.name",calibration:"stage.calibration.name",filament_loading:"stage.filament.name",first_print:"stage.firstprint.name",explore_xray:"stage.explore.name",troubleshooting:"stage.troubleshoot.name"};function Kg(i){const e=jg[i];return e?E(e):i}function Zg(i){const e=E(`task.${i}`);return e===`task.${i}`?i:e}function Jg(i){const e=Math.round(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}class Qg{constructor(e){this.deps=e}open_=!1;classRows=[];open(){if(this.open_)return;this.open_=!0,this.deps.enterUiMode();const e=X.getEvents(),t=Bs(e),n=$g(e,5),s=document.createElement("div");s.className="overlay-screen",s.innerHTML=`
      <div class="overlay-panel dashboard-panel">
        <h2>👩‍🏫 ${E("dash.title")}</h2>
        <p class="pscreen-note">${E("dash.sessionInfo",{code:e[0]?.participantCode??"-",n:e.length})}</p>

        <h3>${E("dash.stageTable")}</h3>
        <div class="dash-table-wrap">
          <table class="dash-table">
            <thead><tr>
              <th>${E("dash.colStage")}</th><th>${E("dash.colTime")}</th><th>${E("dash.colAttempts")}</th>
              <th>${E("dash.colErrors")}</th><th>${E("dash.colHints")}</th><th>${E("dash.colScore")}</th>
            </tr></thead>
            <tbody id="dash-rows"></tbody>
          </table>
        </div>

        <h3>${E("dash.topErrors")}</h3>
        <ul class="dash-errors" id="dash-errors"></ul>

        <div class="pscreen-row dash-actions">
          <button class="btn-secondary" id="dash-export-summary">${E("dash.exportSummary")}</button>
          <button class="btn-secondary" id="dash-export-events">${E("dash.exportEvents")}</button>
          <button class="btn-secondary" id="dash-upload">${E("dash.upload")}</button>
        </div>

        <h3>${E("dash.classTitle")}</h3>
        <p class="pscreen-note">${E("dash.classHelp")}</p>
        <input type="file" id="dash-import" accept=".json,application/json" multiple />
        <div class="pscreen-msg" id="dash-class-status"></div>
        <button class="btn-secondary" id="dash-export-class" disabled>${E("dash.exportClass")}</button>

        <button class="btn-primary" id="dash-close">${E("dash.close")}</button>
      </div>`,document.body.appendChild(s);const r=s.querySelector("#dash-rows");for(const d of t){const u=Object.values(d.errorsByType).reduce((m,g)=>m+g,0),f=document.createElement("tr");f.innerHTML=`
        <td>${Kg(d.stage)}</td>
        <td>${Jg(d.durationMs)}</td>
        <td>${d.attempts}</td>
        <td>${u}</td>
        <td>${d.hintsUsed}</td>
        <td>${d.scorePercent}%</td>`,r.appendChild(f)}t.length===0&&(r.innerHTML=`<tr><td colspan="6">${E("dash.noData")}</td></tr>`);const a=s.querySelector("#dash-errors");if(n.length===0)a.innerHTML=`<li>${E("dash.noErrors")}</li>`;else{const d=n[0].count;for(const{type:u,count:f}of n){const m=document.createElement("li");m.innerHTML=`<span class="dash-bar" style="width:${f/d*100}%"></span><span>${Zg(u)} — ${f} ${E("dash.times")}</span>`,a.appendChild(m)}}s.querySelector("#dash-export-summary").addEventListener("click",()=>{Hm(Bs(X.getEvents()),X.sessionId),this.deps.toast(E("export.done"))}),s.querySelector("#dash-export-events").addEventListener("click",()=>{Zc(X.getEvents(),X.sessionId),Jc(X.getEvents(),X.sessionId),this.deps.toast(E("export.done"))}),s.querySelector("#dash-upload").addEventListener("click",async()=>{const d=s.querySelector("#dash-upload");d.disabled=!0;try{const u=X.getEvents(),f=await fetch("/api/events",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:X.sessionId,participantCode:u[0]?.participantCode??"ANON-000",exportedAt:new Date().toISOString(),events:u,summaries:Bs(u)})});if(!f.ok)throw new Error(`server ตอบ ${f.status}`);this.deps.toast(E("dash.uploadDone"))}catch{this.deps.toast(E("dash.uploadFail"))}finally{d.disabled=!1}});const o=s.querySelector("#dash-import"),c=s.querySelector("#dash-class-status"),l=s.querySelector("#dash-export-class");o.addEventListener("change",async()=>{const d=[...o.files??[]];let u=0;for(const f of d)try{const m=JSON.parse(await f.text()),g=Array.isArray(m)?m:m.events??[],v=Yg(g);v&&!this.classRows.some(p=>p.sessionId===v.sessionId)&&(this.classRows.push(v),u++)}catch{}c.textContent=E("dash.classLoaded",{loaded:u,total:this.classRows.length}),l.disabled=this.classRows.length===0}),l.addEventListener("click",()=>{Vm(this.classRows),this.deps.toast(E("export.done"))}),s.querySelector("#dash-close").addEventListener("click",()=>{s.remove(),this.open_=!1,this.deps.exitUiMode()})}}function Dt(i){const e=document.getElementById(i);if(!e)throw new Error(`ไม่พบ element #${i}`);return e}class e_{root=Dt("hud");objectiveText=Dt("objective-text");progressFill=Dt("progress-fill");progressText=Dt("progress-text");tooltip=Dt("interact-tooltip");mentorMessages=Dt("mentor-messages");mentorStatus=Dt("mentor-status");hintButton=Dt("hint-button");exploreButton=Dt("explore-button");repairButton=Dt("repair-button");exportJsonButton=Dt("export-json-button");exportCsvButton=Dt("export-csv-button");dashboardButton=Dt("dashboard-button");show(){this.root.hidden=!1}setObjective(e){this.objectiveText.textContent=e}setProgress(e,t){this.progressFill.style.width=`${Math.round(e/t*100)}%`,this.progressText.textContent=`${e}/${t}`}setTooltip(e){e?(this.tooltip.textContent=e,this.tooltip.hidden=!1):this.tooltip.hidden=!0}setExploreActive(e){this.exploreButton.classList.toggle("mode-active",e),this.exploreButton.textContent=E(e?"hud.exploreButtonActive":"hud.exploreButton")}showRepairButton(){this.repairButton.hidden=!1}setMentorOnline(e){this.mentorStatus.textContent=E(e?"mentor.statusOnline":"mentor.statusOffline"),this.mentorStatus.className=e?"status-online":"status-offline"}addMentorMessage(e,t="mentor"){const n=document.createElement("div");n.className=t==="system"?"mentor-msg system":"mentor-msg",n.textContent=e,this.mentorMessages.appendChild(n),this.mentorMessages.scrollTop=this.mentorMessages.scrollHeight}toast(e){const t=document.createElement("div");t.className="toast",t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),2700)}}rg();const t_=document.getElementById("game-canvas"),Di=new Cm({canvas:t_,antialias:!0});Di.setPixelRatio(Math.min(window.devicePixelRatio,2));Di.setSize(window.innerWidth,window.innerHeight);const{scene:Ba,interactables:ka,roomBounds:n_,objects:i_}=ng(),Ti=new It(70,window.innerWidth/window.innerHeight,.1,100),Pn=new Qm(Ti,Di.domElement,n_),$s=new tg(Ti,ka),at=new e_;window.addEventListener("resize",()=>{Ti.aspect=window.innerWidth/window.innerHeight,Ti.updateProjectionMatrix(),Di.setSize(window.innerWidth,window.innerHeight)});const sl=document.getElementById("start-overlay"),s_=document.getElementById("start-button"),r_=document.getElementById("participant-code");let Hs=!1,Yn=!1;function Ys(){Yn=!0,at.setTooltip(null),Pn.controls.unlock()}function js(){Yn=!1,Pn.lock()}Pn.onLock(()=>{sl.style.display="none"});Pn.onUnlock(()=>{Yn||(sl.style.display="flex")});const Ii={scene:Ba,interactables:ka,hud:at,camera:Ti,objects:i_,enterUiMode:Ys,exitUiMode:js};let jn;function a_(){const i=new qg({...Ii,onStageComplete:()=>{at.showRepairButton()}});jn=i,i.start()}function o_(){const i=new Vg({...Ii,onStageComplete:a_});jn=i,i.start()}function c_(){const i=new Og({...Ii,onStageComplete:o_});jn=i,i.start()}function l_(){const i=new Ug({...Ii,onStageComplete:c_});jn=i,i.start()}function h_(){const i=new Pg({...Ii,onStageComplete:l_});jn=i,i.start()}const rl=new Tg({...Ii,onStageComplete:h_});jn=rl;const ns=new fg({scene:Ba,interactables:ka,hud:at,enterUiMode:Ys,exitUiMode:js}),d_=new gg({hud:at,enterUiMode:Ys,exitUiMode:js});function al(){!Hs||Yn||ns.toggle()}at.exploreButton.addEventListener("click",al);document.addEventListener("keydown",i=>{i.code==="KeyX"&&al(),i.code==="KeyH"&&Hs&&!Yn&&at.hintButton.click()});at.repairButton.addEventListener("click",()=>{Yn||(ns.active&&ns.exit(),d_.start())});const u_=new Qg({enterUiMode:Ys,exitUiMode:js,toast:i=>at.toast(i)});at.dashboardButton.addEventListener("click",()=>{Yn||u_.open()});s_.addEventListener("click",()=>{Hs||(Hs=!0,X.setParticipantCode(r_.value),at.show(),at.setProgress(Y.stagesCompleted,Y.totalStages),at.addMentorMessage(E("mentor.greeting")),rl.start()),Pn.lock()});$s.onHoverChange=i=>{at.setTooltip(i?i.labelText??E(i.labelKey??""):null)};$s.onInteract=i=>{Y.playerLastAction=`คลิก: ${i.interactId}`,ns.active?ns.handleInteract(i):jn.handleInteract(i)};Di.domElement.addEventListener("click",()=>{Pn.isLocked&&$s.interact()});let Ls=0,$i=X.getScaffoldLevel(),Dr=!1;async function gc(i){if(i==="feedback"){if(Dr)return;Dr=!0}try{const e=await tl(Y.toMentorState(E(Y.objectiveKey),i,X.getScaffoldLevel(),Y.criticalNode!==null));at.setMentorOnline(el()),at.addMentorMessage(e.message),X.log(Y.stage,"mentor_msg",null,{requestType:i,source:e.source})}finally{i==="feedback"&&(Dr=!1)}}X.onEvent=i=>{if(i.eventType==="stage_start"){Ls=0,$i=X.getScaffoldLevel();return}if(i.eventType==="error"){Ls++,Ls===4&&$i<3&&(X.setScaffoldLevel($i+1),X.log(i.stage,"choice",null,{task:"scaffold_adapt",from:$i,to:$i+1,stageErrorCount:Ls})),Y.criticalNode===null&&Y.errorsThisStep>=2&&Y.errorsThisStep%2===0&&gc("feedback");return}i.eventType==="stage_complete"&&i.stage!=="troubleshooting"&&gc("debrief")};at.hintButton.addEventListener("click",async()=>{X.log(Y.stage,"hint_request",null,{subStep:Y.subStep}),at.addMentorMessage(E("mentor.thinking"),"system");const i=await tl(Y.toMentorState(E(Y.objectiveKey),"hint",X.getScaffoldLevel(),Y.criticalNode!==null));at.setMentorOnline(el()),at.addMentorMessage(i.message),X.log(Y.stage,"hint_shown",null,{hintLevel:i.hintLevel,source:i.source})});function ol(i){const e=X.getEvents();if(e.length===0){at.toast(E("export.empty"));return}i==="csv"?Zc(e,X.sessionId):Jc(e,X.sessionId),at.toast(E("export.done"))}at.exportCsvButton.addEventListener("click",()=>ol("csv"));at.exportJsonButton.addEventListener("click",()=>ol("json"));const f_=new Nm;function cl(){const i=Math.min(f_.getDelta(),.1);Pn.update(i),Pn.isLocked&&$s.update(),Di.render(Ba,Ti),requestAnimationFrame(cl)}cl();
