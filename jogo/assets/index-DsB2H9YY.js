(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=35048,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,R(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ft(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pt(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ht.copy(this).projectOnVector(e),this.sub(ht)}reflect(e){return this.sub(ht.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ht=new V,gt=new mt,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_t.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_t.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_t.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_t=new H,vt=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yt=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bt(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:vt,fromXYZ:yt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:vt,fromXYZ:yt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var xt=bt();function St(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ct(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wt,Tt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wt===void 0&&(wt=Je(`canvas`)),wt.width=e.width,wt.height=e.height;let t=wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=St(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(St(t[e]/255)*255):t[e]=St(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Et=0,Dt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ot(r[t].image)):e.push(Ot(r[t]))}else e=Ot(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var kt=0,At=new V,jt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kt++}),this.uuid=ot(),this.name=``,this.source=new Dt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(At).x}get height(){return this.source.getSize(At).y}get depth(){return this.source.getSize(At).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=300,jt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Dt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pt=class extends Nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ft=class extends jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},It=class extends jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Lt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Rt.setFromMatrixColumn(e,0).length(),i=1/Rt.setFromMatrixColumn(e,1).length(),a=1/Rt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bt,e,Vt)}lookAt(e,t,n){let r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Ht.crossVectors(n,Wt),Ht.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Ht.crossVectors(n,Wt)),Ht.normalize(),Ut.crossVectors(Wt,Ht),r[0]=Ht.x,r[4]=Ut.x,r[8]=Wt.x,r[1]=Ht.y,r[5]=Ut.y,r[9]=Wt.y,r[2]=Ht.z,r[6]=Ut.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Rt.set(r[0],r[1],r[2]).length(),o=Rt.set(r[4],r[5],r[6]).length(),s=Rt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),zt.copy(this);let c=1/a,l=1/o,u=1/s;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=l,zt.elements[5]*=l,zt.elements[6]*=l,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,t.setFromRotationMatrix(zt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rt=new V,zt=new Lt,Bt=new V(0,0,0),Vt=new V(1,1,1),Ht=new V,Ut=new V,Wt=new V,Gt=new Lt,Kt=new mt,qt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kt.setFromEuler(this),this.setFromQuaternion(Kt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER=`XYZ`;var Jt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Yt=0,Xt=new V,Zt=new mt,Qt=new Lt,$t=new V,en=new V,tn=new V,nn=new mt,rn=new V(1,0,0),an=new V(0,1,0),on=new V(0,0,1),sn={type:`added`},cn={type:`removed`},ln={type:`childadded`,child:null},un={type:`childremoved`,child:null},dn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new qt,r=new mt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new H}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.multiply(Zt),this}rotateOnWorldAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.premultiply(Zt),this}rotateX(e){return this.rotateOnAxis(rn,e)}rotateY(e){return this.rotateOnAxis(an,e)}rotateZ(e){return this.rotateOnAxis(on,e)}translateOnAxis(e,t){return Xt.copy(e).applyQuaternion(this.quaternion),this.position.add(Xt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rn,e)}translateY(e){return this.translateOnAxis(an,e)}translateZ(e){return this.translateOnAxis(on,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$t.copy(e):$t.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(en,$t,this.up):Qt.lookAt($t,en,this.up),this.quaternion.setFromRotationMatrix(Qt),r&&(Qt.extractRotation(r.matrixWorld),Zt.setFromRotationMatrix(Qt),this.quaternion.premultiply(Zt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,e,tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};dn.DEFAULT_UP=new V(0,1,0),dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=class extends dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pn={type:`move`},mn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},hn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gn={h:0,s:0,l:0},_n={h:0,s:0,l:0};function vn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vn(i,r,e+1/3),this.g=vn(i,r,e),this.b=vn(i,r,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=hn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}copyLinearToSRGB(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return xt.workingToColorSpace(yn.copy(this),e),Math.round(st(yn.r*255,0,255))*65536+Math.round(st(yn.g*255,0,255))*256+Math.round(st(yn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(yn.copy(this),t);let n=yn.r,r=yn.g,i=yn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ze){xt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,r=yn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gn),e.getHSL(_n);let n=lt(gn.h,_n.h,t),r=lt(gn.s,_n.s,t),i=lt(gn.l,_n.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new U;U.NAMES=hn;var bn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xn=class extends dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sn=new V,Cn=new V,wn=new V,Tn=new V,En=new V,Dn=new V,On=new V,kn=new V,An=new V,jn=new V,Mn=new Mt,Nn=new Mt,Pn=new Mt,Fn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Sn.subVectors(r,t),Cn.subVectors(n,t),wn.subVectors(e,t);let a=Sn.dot(Sn),o=Sn.dot(Cn),s=Sn.dot(wn),c=Cn.dot(Cn),l=Cn.dot(wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tn)!==null&&Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Tn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Tn.x),s.addScaledVector(a,Tn.y),s.addScaledVector(o,Tn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Mn.setScalar(0),Nn.setScalar(0),Pn.setScalar(0),Mn.fromBufferAttribute(e,t),Nn.fromBufferAttribute(e,n),Pn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Mn,i.x),a.addScaledVector(Nn,i.y),a.addScaledVector(Pn,i.z),a}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),Cn.subVectors(e,t),Sn.cross(Cn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),Sn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;En.subVectors(r,n),Dn.subVectors(i,n),kn.subVectors(e,n);let s=En.dot(kn),c=Dn.dot(kn);if(s<=0&&c<=0)return t.copy(n);An.subVectors(e,r);let l=En.dot(An),u=Dn.dot(An);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(En,a);jn.subVectors(e,i);let f=En.dot(jn),p=Dn.dot(jn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Dn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return On.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(On,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(En,a).addScaledVector(Dn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Rn):Rn.fromBufferAttribute(r,t),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),zn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),zn.copy(e.boundingBox)),zn.applyMatrix4(e.matrixWorld),this.union(zn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kn),qn.subVectors(this.max,Kn),Bn.subVectors(e.a,Kn),Vn.subVectors(e.b,Kn),Hn.subVectors(e.c,Kn),Un.subVectors(Vn,Bn),Wn.subVectors(Hn,Vn),Gn.subVectors(Bn,Hn);let t=[0,-Un.z,Un.y,0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,Un.z,0,-Un.x,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,-Un.y,Un.x,0,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0];return!Xn(t,Bn,Vn,Hn,qn)||(t=[1,0,0,0,1,0,0,0,1],!Xn(t,Bn,Vn,Hn,qn))?!1:(Jn.crossVectors(Un,Wn),t=[Jn.x,Jn.y,Jn.z],Xn(t,Bn,Vn,Hn,qn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ln=[new V,new V,new V,new V,new V,new V,new V,new V],Rn=new V,zn=new In,Bn=new V,Vn=new V,Hn=new V,Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new V,Yn=new V;function Xn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Yn.fromArray(e,a);let o=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),s=t.dot(Yn),c=n.dot(Yn),l=r.dot(Yn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Zn=new V,Qn=new B,$n=0,er=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$n++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXY(t,Qn.x,Qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix3(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix4(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyNormalMatrix(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.transformDirection(e),this.setXYZ(t,Zn.x,Zn.y,Zn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.round(e*t)}},tr=class extends er{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nr=class extends er{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rr=class extends er{constructor(e,t,n){super(new Float32Array(e),t,n)}},ir=new In,ar=new V,or=new V,sr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ir.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ar,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(or)),this.expandByPoint(ar.copy(e.center).sub(or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cr=0,lr=new Lt,ur=new dn,dr=new V,fr=new In,pr=new In,mr=new V,hr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?nr:tr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lr.makeRotationFromQuaternion(e),this.applyMatrix4(lr),this}rotateX(e){return lr.makeRotationX(e),this.applyMatrix4(lr),this}rotateY(e){return lr.makeRotationY(e),this.applyMatrix4(lr),this}rotateZ(e){return lr.makeRotationZ(e),this.applyMatrix4(lr),this}translate(e,t,n){return lr.makeTranslation(e,t,n),this.applyMatrix4(lr),this}scale(e,t,n){return lr.makeScale(e,t,n),this.applyMatrix4(lr),this}lookAt(e){return ur.lookAt(e),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,fr.min),this.boundingBox.expandByPoint(mr),mr.addVectors(this.boundingBox.max,fr.max),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(fr.min),this.boundingBox.expandByPoint(fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(fr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(mr.addVectors(fr.min,pr.min),fr.expandByPoint(mr),mr.addVectors(fr.max,pr.max),fr.expandByPoint(mr)):(fr.expandByPoint(pr.min),fr.expandByPoint(pr.max))}fr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mr.fromBufferAttribute(a,t),o&&(dr.fromBufferAttribute(e,t),mr.add(dr)),r=Math.max(r,n.distanceToSquared(mr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new er(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new er(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mr.fromBufferAttribute(e,t),mr.normalize(),e.setXYZ(t,mr.x,mr.y,mr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new er(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _r(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vr=new V,yr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix4(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyNormalMatrix(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.transformDirection(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new er(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.data.array):Math.round(e*t)}},br=new V,xr=new V,Sr=new H,Cr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=br.subVectors(n,t).cross(xr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sr.getNormalMatrix(e),r=this.coplanarPoint(br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wr=0,Tr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Cr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Er=class extends Tr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dr,Or=new V,kr=new V,Ar=new V,jr=new B,Mr=new B,Nr=new Lt,Pr=new V,Fr=new V,Ir=new V,Lr=new B,Rr=new B,zr=new B,Br=class extends dn{constructor(e=new Er){if(super(),this.isSprite=!0,this.type=`Sprite`,Dr===void 0){Dr=new hr;let e=new gr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute(`position`,new yr(e,3,0,!1)),Dr.setAttribute(`uv`,new yr(e,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),kr.setFromMatrixScale(this.matrixWorld),Nr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Ar.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Vr(Pr.set(-.5,-.5,0),Ar,a,kr,r,i),Vr(Fr.set(.5,-.5,0),Ar,a,kr,r,i),Vr(Ir.set(.5,.5,0),Ar,a,kr,r,i),Lr.set(0,0),Rr.set(1,0),zr.set(1,1);let o=e.ray.intersectTriangle(Pr,Fr,Ir,!1,Or);if(o===null&&(Vr(Fr.set(-.5,.5,0),Ar,a,kr,r,i),Rr.set(0,1),o=e.ray.intersectTriangle(Pr,Ir,Fr,!1,Or),o===null))return;let s=e.ray.origin.distanceTo(Or);s<e.near||s>e.far||t.push({distance:s,point:Or.clone(),uv:Fn.getInterpolation(Or,Pr,Fr,Ir,Lr,Rr,zr,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Vr(e,t,n,r,i,a){jr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Mr.copy(jr):(Mr.x=a*jr.x-i*jr.y,Mr.y=i*jr.x+a*jr.y),e.copy(t),e.x+=Mr.x,e.y+=Mr.y,e.applyMatrix4(Nr)}var Hr=new V,Ur=new V,Wr=new V,Gr=new V,Kr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new Lt,Yr=new Kr,Xr=new sr,Zr=new V,Qr=new V,$r=new V,ei=new V,ti=new V,ni=new V,ri=new V,ii=new V,W=class extends dn{constructor(e=new hr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function oi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=ai(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new V;Fn.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=Fn.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=Fn.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=Fn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Fn.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var si=class extends jt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=class extends er{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},li=new Lt,ui=new Lt,di=[],fi=new In,pi=new Lt,mi=new W,hi=new sr,gi=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),fi.copy(e.boundingBox).applyMatrix4(li),this.boundingBox.union(fi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,li),hi.copy(e.boundingSphere).applyMatrix4(li),this.boundingSphere.union(hi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mi.geometry=this.geometry,mi.material=this.material,mi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hi.copy(this.boundingSphere),hi.applyMatrix4(n),e.ray.intersectsSphere(hi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,li),ui.multiplyMatrices(n,li),mi.matrixWorld=ui,mi.raycast(e,di);for(let e=0,n=di.length;e<n;e++){let n=di[e];n.instanceId=i,n.object=this,t.push(n)}di.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_i=new sr,vi=new B(.5,.5),yi=new V,bi=class{constructor(e=new Cr,t=new Cr,n=new Cr,r=new Cr,i=new Cr,a=new Cr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476+vi.distanceTo(e.center),_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yi.x=r.normal.x>0?e.max.x:e.min.x,yi.y=r.normal.y>0?e.max.y:e.min.y,yi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xi=new Lt,Si=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bi),n[e].setFromProjectionMatrix(xi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ci=class extends Tr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wi=new Lt,Ti=new Kr,Ei=new sr,Di=new V,Oi=class extends dn{constructor(e=new hr,t=new Ci){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ei.copy(n.boundingSphere),Ei.applyMatrix4(r),Ei.radius+=i,e.ray.intersectsSphere(Ei)===!1)return;wi.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(wi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Di.fromBufferAttribute(l,n),ki(Di,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Di.fromBufferAttribute(l,a),ki(Di,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ki(e,t,n,r,i,a,o){let s=Ti.distanceSqToPoint(e);if(s<n){let n=new V;Ti.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ai=class extends jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ji=class extends jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mi=class extends jt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ni=class extends Mi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pi=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fi=class e extends hr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rr(c,3)),this.setAttribute(`normal`,new rr(l,3)),this.setAttribute(`uv`,new rr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ii=class e extends hr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new rr(a,3)),this.setAttribute(`normal`,new rr(o,3)),this.setAttribute(`uv`,new rr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Li=class e extends hr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new rr(u,3)),this.setAttribute(`normal`,new rr(d,3)),this.setAttribute(`uv`,new rr(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class e extends hr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new rr(i,3)),this.setAttribute(`normal`,new rr(i.slice(),3)),this.setAttribute(`uv`,new rr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},zi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new Lt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(st(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(st(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bi=class extends zi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vi=class extends Bi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Hi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ui=new V,Wi=new V,Gi=new Hi,Ki=new Hi,qi=new Hi,Ji=class extends zi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Wi.subVectors(r[0],r[1]).add(r[0]),c=Wi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ui.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ui),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Gi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ki.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),qi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Gi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ki.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),qi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Gi.calc(s),Ki.calc(s),qi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Xi(e,t){let n=1-e;return n*n*t}function Zi(e,t){return 2*(1-e)*e*t}function Qi(e,t){return e*e*t}function $i(e,t,n,r){return Xi(e,t)+Zi(e,n)+Qi(e,r)}function ea(e,t){let n=1-e;return n*n*n*t}function ta(e,t){let n=1-e;return 3*n*n*e*t}function na(e,t){return 3*(1-e)*e*e*t}function ra(e,t){return e*e*e*t}function ia(e,t,n,r,i){return ea(e,t)+ta(e,n)+na(e,r)+ra(e,i)}var aa=class extends zi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,i.x,a.x,o.x),ia(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends zi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,i.x,a.x,o.x),ia(e,r.y,i.y,a.y,o.y),ia(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends zi{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends zi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends zi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set($i(e,r.x,i.x,a.x),$i(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends zi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set($i(e,r.x,i.x,a.x),$i(e,r.y,i.y,a.y),$i(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Yi(o,s.x,c.x,l.x,u.x),Yi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:Vi,CatmullRomCurve3:Ji,CubicBezierCurve:aa,CubicBezierCurve3:oa,EllipseCurve:Bi,LineCurve:sa,LineCurve3:ca,QuadraticBezierCurve:la,QuadraticBezierCurve3:ua,SplineCurve:da}),pa=class extends zi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ma=class extends pa{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new la(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new aa(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new da([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Bi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ha=class extends ma{constructor(e){super(e),this.uuid=ot(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ma().fromJSON(n))}return this}};function ga(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=_a(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=wa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ya(a,o,n,s,c,l,0),o}function _a(e,t,n,r,i){let a;if(i===Ja(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ga(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ga(i/r|0,e[i],e[i+1],a);return a&&La(a,a.next)&&(Ka(a),a=a.next),a}function va(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(La(n,n.next)||Ia(n.prev,n,n.next)===0)){if(Ka(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ya(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ka(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?xa(e,r,i,a):ba(e))t.push(c.i,e.i,l.i),Ka(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Sa(va(e),t),ya(e,t,n,r,i,a,2)):o===2&&Ca(e,t,n,r,i,a):ya(va(e),t,n,r,i,a,1);break}}}function ba(e){let t=e.prev,n=e,r=e.next;if(Ia(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Pa(i,s,a,c,o,l,m.x,m.y)&&Ia(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function xa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ia(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ja(p,m,t,n,r),v=ja(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pa(s,u,c,d,l,f,y.x,y.y)&&Ia(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pa(s,u,c,d,l,f,b.x,b.y)&&Ia(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Pa(s,u,c,d,l,f,y.x,y.y)&&Ia(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Pa(s,u,c,d,l,f,b.x,b.y)&&Ia(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Sa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!La(r,i)&&Ra(r,n,n.next,i)&&Ha(r,i)&&Ha(i,r)&&(t.push(r.i,n.i,i.i),Ka(n),Ka(n.next),n=e=i),n=n.next}while(n!==e);return va(n)}function Ca(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Fa(o,e)){let s=Wa(o,e);o=va(o,o.next),s=va(s,s.next),ya(o,t,n,r,i,a,0),ya(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function wa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=_a(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ma(o))}i.sort(Ta);for(let e=0;e<i.length;e++)n=Ea(i[e],n);return n}function Ta(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ea(e,t){let n=Da(e,t);if(!n)return t;let r=Wa(n,e);return va(r,r.next),va(n,n.next)}function Da(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(La(e,n))return n;do{if(La(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Na(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Ha(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Oa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Oa(e,t){return Ia(e.prev,e,t.prev)<0&&Ia(t.next,e,e.next)<0}function ka(e,t,n,r){let i=e;do i.z===0&&(i.z=ja(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Aa(i)}function Aa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ja(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ma(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Na(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Pa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Na(e,t,n,r,i,a,o,s)}function Fa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Va(e,t)&&(Ha(e,t)&&Ha(t,e)&&Ua(e,t)&&(Ia(e.prev,e,t.prev)||Ia(e,t.prev,t))||La(e,t)&&Ia(e.prev,e,e.next)>0&&Ia(t.prev,t,t.next)>0)}function Ia(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function La(e,t){return e.x===t.x&&e.y===t.y}function Ra(e,t,n,r){let i=Ba(Ia(e,t,n)),a=Ba(Ia(e,t,r)),o=Ba(Ia(n,r,e)),s=Ba(Ia(n,r,t));return!!(i!==a&&o!==s||i===0&&za(e,n,t)||a===0&&za(e,r,t)||o===0&&za(n,e,r)||s===0&&za(n,t,r))}function za(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ba(e){return e>0?1:e<0?-1:0}function Va(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ra(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ha(e,t){return Ia(e.prev,e,e.next)<0?Ia(e,t,e.next)>=0&&Ia(e,e.prev,t)>=0:Ia(e,t,e.prev)<0||Ia(e,e.next,t)<0}function Ua(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Wa(e,t){let n=qa(e.i,e.x,e.y),r=qa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ga(e,t,n,r){let i=qa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ka(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function qa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ja(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ya=class{static triangulate(e,t,n=2){return ga(e,t,n)}},Xa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Za(e),Qa(n,e);let a=e.length;t.forEach(Za);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Qa(n,t[e]);let o=Ya.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Za(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Qa(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var $a=class e extends hr{constructor(e=new ha([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new rr(r,3)),this.setAttribute(`uv`,new rr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?eo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Xa.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Xa.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=Xa.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Xa.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){P(e),P(t),P(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function le(e,t,i,a){P(e),P(t),P(a),P(t),P(i),P(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function P(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return to(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fa[i.type]().fromJSON(i)),new e(r,t.options)}},eo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function to(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var no=class e extends Ri{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ro=class e extends Ri{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},io=class e extends hr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rr(p,3)),this.setAttribute(`normal`,new rr(m,3)),this.setAttribute(`uv`,new rr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ao=class e extends hr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new rr(p,3)),this.setAttribute(`normal`,new rr(m,3)),this.setAttribute(`uv`,new rr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},oo=class e extends hr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new rr(c,3)),this.setAttribute(`normal`,new rr(l,3)),this.setAttribute(`uv`,new rr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function so(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lo(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function co(e){let t={};for(let n=0;n<e.length;n++){let r=so(e[n]);for(let e in r)t[e]=r[e]}return t}function lo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function fo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xt.workingColorSpace}var po={clone:so,merge:co},mo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ho=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,go=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mo,this.fragmentShader=ho,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=so(e.uniforms),this.uniformsGroups=uo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_o=class extends go{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vo=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yo=class extends Tr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bo=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function So(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Co(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var wo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},To=class extends wo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Eo=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Do=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oo=class extends wo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=jo(n,t,g,y,r);i[p]=ko(x,o,_,b,m)}return i}};function ko(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ao(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function jo(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ko(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ao(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Mo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Co(e.settings)&&(n.settings={inTangents:So(e.settings.inTangents,Array),outTangents:So(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Co(this.settings)&&(No(this.settings.inTangents,e),No(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Co(this.settings)&&(Po(this.settings.inTangents,e),Po(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Co(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function No(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Po(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Mo.prototype.ValueTypeName=``,Mo.prototype.TimeBufferType=Float32Array,Mo.prototype.ValueBufferType=Float32Array,Mo.prototype.DefaultInterpolation=Pe;var Fo=class extends Mo{constructor(e,t,n){super(e,t,n)}};Fo.prototype.ValueTypeName=`bool`,Fo.prototype.ValueBufferType=Array,Fo.prototype.DefaultInterpolation=Ne,Fo.prototype.InterpolantFactoryMethodLinear=void 0,Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}};Io.prototype.ValueTypeName=`color`;var Lo=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}};Lo.prototype.ValueTypeName=`number`;var Ro=class extends wo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},zo=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName=`quaternion`,zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Mo{constructor(e,t,n){super(e,t,n)}};Bo.prototype.ValueTypeName=`string`,Bo.prototype.ValueBufferType=Array,Bo.prototype.DefaultInterpolation=Ne,Bo.prototype.InterpolantFactoryMethodLinear=void 0,Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Mo{constructor(e,t,n,r){super(e,t,n,r)}};Vo.prototype.ValueTypeName=`vector`;var Ho=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Uo=class extends Ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wo=new Lt,Go=new V,Ko=new V,qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Go.setFromMatrixPosition(e.matrixWorld),t.position.copy(Go),Ko.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ko),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jo=new V,Yo=new mt,Xo=new V,Zo=class extends dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jo,Yo,Xo),Xo.x===1&&Xo.y===1&&Xo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Yo,Xo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jo,Yo,Xo),Xo.x===1&&Xo.y===1&&Xo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Yo,Xo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qo=new V,$o=new B,es=new B,ts=class extends Zo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qo.x,Qo.y).multiplyScalar(-e/Qo.z),Qo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qo.x,Qo.y).multiplyScalar(-e/Qo.z)}getViewSize(e,t){return this.getViewBounds(e,$o,es),t.subVectors(es,$o)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=class extends qo{constructor(){super(new ts(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=at*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rs=class extends Ho{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ns}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},is=class extends qo{constructor(){super(new ts(90,1,.5,500)),this.isPointLightShadow=!0}},as=class extends Ho{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new is}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends Zo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=class extends qo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new ss}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ls=class extends Ho{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},us=-90,ds=1,fs=class extends dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ts(us,ds,e,t);r.layers=this.layers,this.add(r);let i=new ts(us,ds,e,t);i.layers=this.layers,this.add(i);let a=new ts(us,ds,e,t);a.layers=this.layers,this.add(a);let o=new ts(us,ds,e,t);o.layers=this.layers,this.add(o);let s=new ts(us,ds,e,t);s.layers=this.layers,this.add(s);let c=new ts(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ps=class extends ts{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ms=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hs(){this._document.hidden===!1&&this.reset()}var gs=`\\[\\]\\.:\\/`,_s=RegExp(`[\\[\\]\\.:\\/]`,`g`),vs=`[^\\[\\]\\.:\\/]`,ys=`[^`+gs.replace(`\\.`,``)+`]`,bs=`((?:WC+[\\/:])*)`.replace(`WC`,vs),xs=`(WCOD+)?`.replace(`WCOD`,ys),Ss=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vs),Cs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vs),ws=RegExp(`^`+bs+xs+Ss+Cs+`$`),Ts=[`material`,`materials`,`bones`,`map`],Es=class{constructor(e,t,n){let r=n||Ds.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ds=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_s,``)}static parseTrackName(e){let t=ws.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ts.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ds.Composite=Es,Ds.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ds.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ds.prototype.GetterByBindingType=[Ds.prototype._getValue_direct,Ds.prototype._getValue_array,Ds.prototype._getValue_arrayElement,Ds.prototype._getValue_toArray],Ds.prototype.SetterByBindingTypeAndVersioning=[[Ds.prototype._setValue_direct,Ds.prototype._setValue_direct_setNeedsUpdate,Ds.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ds.prototype._setValue_array,Ds.prototype._setValue_array_setNeedsUpdate,Ds.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ds.prototype._setValue_arrayElement,Ds.prototype._setValue_arrayElement_setNeedsUpdate,Ds.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ds.prototype._setValue_fromArray,Ds.prototype._setValue_fromArray_setNeedsUpdate,Ds.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Os(e,t,n,r){let i=ks(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ks(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function As(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function js(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ms={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},Ns={basic:{uniforms:co([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Ms.meshbasic_vert,fragmentShader:Ms.meshbasic_frag},lambert:{uniforms:co([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Ms.meshlambert_vert,fragmentShader:Ms.meshlambert_frag},phong:{uniforms:co([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ms.meshphong_vert,fragmentShader:Ms.meshphong_frag},standard:{uniforms:co([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ms.meshphysical_vert,fragmentShader:Ms.meshphysical_frag},toon:{uniforms:co([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:Ms.meshtoon_vert,fragmentShader:Ms.meshtoon_frag},matcap:{uniforms:co([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Ms.meshmatcap_vert,fragmentShader:Ms.meshmatcap_frag},points:{uniforms:co([G.points,G.fog]),vertexShader:Ms.points_vert,fragmentShader:Ms.points_frag},dashed:{uniforms:co([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ms.linedashed_vert,fragmentShader:Ms.linedashed_frag},depth:{uniforms:co([G.common,G.displacementmap]),vertexShader:Ms.depth_vert,fragmentShader:Ms.depth_frag},normal:{uniforms:co([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Ms.meshnormal_vert,fragmentShader:Ms.meshnormal_frag},sprite:{uniforms:co([G.sprite,G.fog]),vertexShader:Ms.sprite_vert,fragmentShader:Ms.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ms.background_vert,fragmentShader:Ms.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Ms.backgroundCube_vert,fragmentShader:Ms.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ms.cube_vert,fragmentShader:Ms.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ms.equirect_vert,fragmentShader:Ms.equirect_frag},distance:{uniforms:co([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ms.distance_vert,fragmentShader:Ms.distance_frag},shadow:{uniforms:co([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Ms.shadow_vert,fragmentShader:Ms.shadow_frag}};Ns.physical={uniforms:co([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Ms.meshphysical_vert,fragmentShader:Ms.meshphysical_frag};var Ps={r:0,b:0,g:0},Fs=new Lt,Is=new H;Is.set(-1,0,0,0,1,0,0,0,1);function Ls(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new Fi(1,1,1),new go({name:`BackgroundCubeMaterial`,uniforms:so(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Is),l.material.toneMapped=xt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new io(2,2),new go({name:`BackgroundMaterial`,uniforms:so(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ps,fo(e)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Rs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function zs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Bs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Vs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Cr,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Hs=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ai(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fi(5,5,5),i=new go({name:`CubemapFromEquirect`,uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new fs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Us=256,Ws=3,Gs=20,Ks=256,qs=16,Js=3,Ys=new V,Xs=new U,Zs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fs(1,10,null),this._boxMesh=new W(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ys}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Xs));let h=new fs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Us,ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Us:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Qs(e,!1,!1),n=Math.log2(e)-Ws;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ec(),this._integrationMaterial=tc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/qs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Js)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ks*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=nc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Qs(e,t,n){return new Hs(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function $s(e,t,n){return new go({name:e,uniforms:t,vertexShader:Ms.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ec(){return $s(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ks}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tc(){return $s(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qs}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nc(){return $s(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gs}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function rc(){return $s(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ic(){return $s(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ac(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Hs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Zs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Zs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function oc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?nr:tr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function cc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function uc(e,t,n){let r=new WeakMap,i=new Mt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Ft(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function dc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var fc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pc(e,t,n,r,i,a){let o=new Pt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hr;u.setAttribute(`position`,new rr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new rr([0,2,0,0,2,0],2));let d=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new os(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Pt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Mi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var mc=new jt,hc=new Mi(1,1),gc=new Ni(1),_c=new Ft,vc=new It,yc=new Ai,bc=[],xc=[],Sc=new Float32Array(16),Cc=new Float32Array(9),wc=new Float32Array(4);function Tc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bc[i];if(a===void 0&&(a=new Float32Array(i),bc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ec(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Dc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Oc(e,t){let n=xc[t];n===void 0&&(n=new Int32Array(t),xc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function kc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2fv(this.addr,t),Dc(n,t)}}function jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ec(n,t))return;e.uniform3fv(this.addr,t),Dc(n,t)}}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4fv(this.addr,t),Dc(n,t)}}function Nc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;wc.set(r),e.uniformMatrix2fv(this.addr,!1,wc),Dc(n,r)}}function Pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;Cc.set(r),e.uniformMatrix3fv(this.addr,!1,Cc),Dc(n,r)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ec(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Dc(n,t)}else{if(Ec(n,r))return;Sc.set(r),e.uniformMatrix4fv(this.addr,!1,Sc),Dc(n,r)}}function Ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2iv(this.addr,t),Dc(n,t)}}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ec(n,t))return;e.uniform3iv(this.addr,t),Dc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4iv(this.addr,t),Dc(n,t)}}function Bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ec(n,t))return;e.uniform2uiv(this.addr,t),Dc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ec(n,t))return;e.uniform3uiv(this.addr,t),Dc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ec(n,t))return;e.uniform4uiv(this.addr,t),Dc(n,t)}}function Wc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Wc(hc):mc,n.setTexture2D(t||a,i)}function Kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vc,i)}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Wc(gc):yc,n.setTextureCube(t||a,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_c,i)}function Yc(e){switch(e){case 5126:return kc;case 35664:return Ac;case 35665:return jc;case 35666:return Mc;case 35674:return Nc;case 35675:return Pc;case 35676:return Fc;case 5124:case 35670:return Ic;case 35667:case 35671:return Lc;case 35668:case 35672:return Rc;case 35669:case 35673:return zc;case 5125:return Bc;case 36294:return Vc;case 36295:return Hc;case 36296:return Uc;case 35678:case 36198:case 36298:case 36306:case 35682:return Gc;case 35679:case 36299:case 36307:return Kc;case 35680:case 36300:case 36308:case 36293:return qc;case 36289:case 36303:case 36311:case 36292:return Jc}}function Xc(e,t){e.uniform1fv(this.addr,t)}function Zc(e,t){let n=Tc(t,this.size,2);e.uniform2fv(this.addr,n)}function Qc(e,t){let n=Tc(t,this.size,3);e.uniform3fv(this.addr,n)}function $c(e,t){let n=Tc(t,this.size,4);e.uniform4fv(this.addr,n)}function el(e,t){let n=Tc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function tl(e,t){let n=Tc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function nl(e,t){let n=Tc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rl(e,t){e.uniform1iv(this.addr,t)}function il(e,t){e.uniform2iv(this.addr,t)}function al(e,t){e.uniform3iv(this.addr,t)}function ol(e,t){e.uniform4iv(this.addr,t)}function sl(e,t){e.uniform1uiv(this.addr,t)}function cl(e,t){e.uniform2uiv(this.addr,t)}function ll(e,t){e.uniform3uiv(this.addr,t)}function ul(e,t){e.uniform4uiv(this.addr,t)}function dl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Wc(hc):mc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vc,a[e])}function pl(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Wc(gc):yc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=Oc(n,i);Ec(r,a)||(e.uniform1iv(this.addr,a),Dc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_c,a[e])}function hl(e){switch(e){case 5126:return Xc;case 35664:return Zc;case 35665:return Qc;case 35666:return $c;case 35674:return el;case 35675:return tl;case 35676:return nl;case 5124:case 35670:return rl;case 35667:case 35671:return il;case 35668:case 35672:return al;case 35669:case 35673:return ol;case 5125:return sl;case 36294:return cl;case 36295:return ll;case 36296:return ul;case 35678:case 36198:case 36298:case 36306:case 35682:return dl;case 35679:case 36299:case 36307:return fl;case 35680:case 36300:case 36308:case 36293:return pl;case 36289:case 36303:case 36311:case 36292:return ml}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yc(t.type)}},_l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hl(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},yl=/(\w+)(\])?(\[|\.)?/g;function bl(e,t){e.seq.push(t),e.map[t.id]=t}function xl(e,t,n){let r=e.name,i=r.length;for(yl.lastIndex=0;;){let a=yl.exec(r),o=yl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bl(n,l===void 0?new gl(s,e,t):new _l(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vl(s),bl(n,e)),n=e}}}var Sl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var wl=37297,Tl=0;function El(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Dl=new H;function Ol(e){xt._getMatrix(Dl,xt.workingColorSpace,e);let t=`mat3( ${Dl.elements.map(e=>e.toFixed(4))} )`;switch(xt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function kl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+El(e.getShaderSource(t),r)}return i}function Al(e,t){let n=Ol(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var jl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ml(e,t){let n=jl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Nl=new V;function Pl(){return xt.getLuminanceCoefficients(Nl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Nl.x.toFixed(4)}, ${Nl.y.toFixed(4)}, ${Nl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Fl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Rl).join(`
`)}function Il(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ll(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Rl(e){return e!==``}function zl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(e){return e.replace(Vl,Ul)}function Ul(e,t){let n=Ms[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Hl(n)}var Wl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(e){return e.replace(Wl,Kl)}function Kl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ql(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Jl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Yl(e){return Jl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xl={302:`ENVMAP_MODE_REFRACTION`};function Zl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Xl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Ql={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function $l(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Ql[e.combine]||`ENVMAP_BLENDING_NONE`}function eu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Yl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Zl(n),d=$l(n),f=Fl(n),p=Il(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rl).join(`
`),g.length>0&&(g+=`
`)):(h=[ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Rl).join(`
`),g=[ql(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ms.tonemapping_pars_fragment,n.toneMapping===0?``:Ml(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ms.colorspace_pars_fragment,Al(`linearToOutputTexel`,n.outputColorSpace),Pl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Rl).join(`
`)),o=Hl(o),o=zl(o,n),o=Bl(o,n),s=Hl(s),s=zl(s,n),s=Bl(s,n),o=Gl(o),s=Gl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cl(i,i.VERTEX_SHADER,v),x=Cl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=kl(i,b,`vertex`),n=kl(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Sl(i,m),w=Ll(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,wl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tu=0,nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ru(e),t.set(e,n)),n}},ru=class{constructor(e){this.id=tu++,this.code=e,this.usedTimes=0}};function iu(e){return e===1030||e===37490||e===36285}function au(e,t,n,r,i,a){let o=new Jt,s=new nu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ns[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&iu(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&xt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&xt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ns[t];n=po.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new eu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ou(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||su),r.length>1&&r.sort(t||cu),i.length>1&&i.sort(t||cu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function uu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new lu,e.set(t,[i])):n>=r.length?(i=new lu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function du(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function fu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var pu=0;function mu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hu(e){let t=new du,n=fu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new Lt,o=new Lt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(mu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=pu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function gu(e){let t=new hu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function _u(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gu(e),t.set(n,[a])):r>=i.length?(a=new gu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,bu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],xu=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Su=new Lt,Cu=new V,wu=new V;function Tu(e,t,n){let i=new bi,a=new B,s=new B,c=new Mt,l=new bo,u=new xo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new go({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:vu,fragmentShader:yu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new hr;y.setAttribute(`position`,new er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Pt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Mi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Hs(a.x),p.map.depthTexture=new Ni(a.x,m)):(p.map=new Pt(a.x,a.y),p.map.depthTexture=new Mi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Cu),wu.copy(e.position),wu.add(bu[t]),e.up.copy(xu[t]),e.lookAt(wu),e.updateMatrixWorld(),n.makeTranslation(-Cu.x,-Cu.y,-Cu.z),Su.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Su,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Pt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Eu(e,t){function n(){let t=!1,n=new Mt,r=null,i=new Mt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Mt().fromArray(ie),se=new Mt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function Du(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:xt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let P=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=xt.getPrimaries(xt.workingColorSpace),n=t.colorSpace===``?null:xt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Ae(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Os(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Os(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=je(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=je(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=xt.getPrimaries(xt.workingColorSpace),o=t.colorSpace===``?null:xt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ae(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);ge(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=je(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,De(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);Oe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,De(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,De(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=De(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Oe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function De(e){return Math.min(p.maxSamples,e.samples)}function Oe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=P;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Oe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=De(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Oe,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function Ou(e,t){function n(n,r=``){let i,a=xt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Au=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new go({vertexShader:ku,fragmentShader:Au,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new io(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new ju,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=null,ee=new ts;ee.viewport=new Mt;let j=new ts;j.viewport=new Mt;let te=[ee,j],M=new ps,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new mn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new mn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new mn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Pt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Mi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Pt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new ts,o.layers.enable(n),o.viewport=new Mt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Pi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new As;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Nu=new Lt,Pu=new H;Pu.set(-1,0,0,0,1,0,0,0,1);function Fu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,fo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Nu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Pu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Iu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Lu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ru=null;function zu(){return Ru===null&&(Ru=new si(Lu,16,16,k,g),Ru.name=`DFG_LUT`,Ru.minFilter=o,Ru.magFilter=o,Ru.wrapS=t,Ru.wrapT=t,Ru.generateMipmaps=!1,Ru.needsUpdate=!0),Ru}var Bu=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new Mt,pe=new Mt,me=null,he=new U(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new Mt(0,0,_e,ve),Ce=new Mt(0,0,_e,ve),we=!1,Te=new bi,Ee=new Si,De=!1,Oe=!1,ke=new Lt,Ae=new V,je=new Mt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),z(`WebGLRenderer: `+e.message),e}function ct(){Ie=new oc(F),Ie.init(),at=new Ou(F,Ie),Le=new Bs(F,Ie,e,at),I=new Eu(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new lc(F),L=new ou,Be=new Du(F,Ie,I,L,Le,at,Re),Ve=new ac(N),He=new js(F),ot=new Rs(F,He),Ue=new sc(F,He,Re,ot),We=new dc(F,Ue,He,ot,Re),nt=new uc(F,Le,Be),Qe=new Vs(L),Ke=new au(N,Ve,Ie,Le,ot,Qe),qe=new Fu(N,L),Je=new uu,Xe=new _u(Ie),tt=new Ls(N,Ve,I,We,x,s),$e=new Tu(N,We,Le),st=new Iu(F,Re,Le,I),rt=new zs(F,Ie,Re),it=new cc(F,Ie,Re),Re.programs=Ke.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=Je,N.shadowMap=$e,N.state=I,N.info=Re}S!==1009&&(ne=new pc(S,t.width,t.height,o,r,i));let lt=new Mu(N,F);this.xr=lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){lt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),Je.dispose(),Xe.dispose(),Be.dispose(),L.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),Ke.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,_t),lt.removeEventListener(`sessionend`,vt),yt.stop()};function ut(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function dt(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ct(),Re.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function ft(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),B(t)}function B(e){mt(e),L.remove(e)}function mt(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Xe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Qe.init(this.clippingPlanes,Oe),De===!0&&Qe.setGlobalState(this.clippingPlanes,t),ie!==null&&$e.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function H(e){gt&&gt(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new As;yt.setAnimationLoop(H),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){gt=e,lt.setAnimationLoop(e),e===null?yt.stop():yt.start()},lt.addEventListener(`sessionstart`,_t),lt.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Xe.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=Qe.init(this.clippingPlanes,Oe),k=Je.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,N.sortObjects)}bt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ne&&tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Qe.beginShadows();let i=j.state.shadowsArray;if($e.render(i,e,t),De===!0&&Qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);Ne&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(k,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Ne&&tt.render(e),St(k,e,t)}P!==null&&le===0&&(Be.updateMultisampleRenderTarget(P),Be.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ot.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),De===!0&&Qe.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=We.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Qe.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Pt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(0xffffff,.5),N.clear(),Ne&&tt.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Qe.setGlobalState(N.clippingPlanes,r),wt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=Ke.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),At(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Sl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,Be),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=zu()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Nt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Sl.upload(F,kt(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Sl.upload(F,kt(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function It(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};function Vu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new hr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Hu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Hu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Hu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new er(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Uu=4.4,Wu=e=>+(e>=92),Gu={zBot:42,zTop:32,xs:[36,44],half:2},Ku=[{id:`hall`,name:`Salão de Entrada`,x:16,y:14,w:8,h:8,floor:`floor_marble`,wall:`wall_green`,ceil:`ceil_plaster`,H:8.2,snd:`stone`,zone:`indoor`,fog:.05,link:!0},{id:`dining`,name:`Sala de Jantar`,x:7,y:14,w:8,h:6,floor:`floor_wood`,wall:`wall_burgundy`,ceil:`ceil_plaster`,H:3.2,snd:`wood`,zone:`indoor`},{id:`kitchen`,name:`Cozinha`,x:7,y:8,w:8,h:5,floor:`floor_tile`,wall:`wall_tile`,wallTile:!0,ceil:`ceil_plaster`,H:3.2,snd:`tile`,zone:`indoor`},{id:`pantry`,name:`Despensa`,x:3,y:9,w:3,h:3,floor:`floor_wood_dark`,wall:`wall_plaster`,wallTile:!0,ceil:`ceil_plaster`,H:3,snd:`wood`,zone:`indoor`},{id:`gallery`,name:`Galeria`,x:16,y:9,w:8,h:4,floor:`floor_carpet`,wall:`wall_cream`,ceil:`ceil_plaster`,H:3.4,snd:`carpet`,zone:`indoor`},{id:`save`,name:`Quarto de Segurança`,x:18,y:4,w:4,h:4,floor:`floor_wood`,wall:`wall_green`,ceil:`ceil_plaster`,H:3,snd:`wood`,zone:`indoor`,safe:!0},{id:`study`,name:`Escritório`,x:25,y:6,w:7,h:5,floor:`floor_wood_dark`,wall:`wall_blue`,ceil:`ceil_plaster`,H:3.2,snd:`wood`,zone:`indoor`},{id:`library`,name:`Biblioteca`,x:25,y:12,w:10,h:9,floor:`floor_wood`,wall:`wall_burgundy`,ceil:`ceil_plaster`,H:3.4,snd:`wood`,zone:`indoor`},{id:`landing`,name:`Patamar do Porão`,x:50,y:16,w:3,h:3,floor:`floor_stone`,wall:`wall_stone`,wallTile:!0,ceil:`ceil_concrete`,H:2.6,snd:`stone`,zone:`basement`},{id:`cellar`,name:`Adega`,x:54,y:14,w:9,h:7,floor:`floor_stone`,wall:`wall_stone`,wallTile:!0,ceil:`ceil_concrete`,H:2.8,snd:`stone`,zone:`basement`},{id:`cell`,name:`Cela`,x:56,y:9,w:5,h:4,floor:`floor_concrete`,wall:`wall_concrete`,wallTile:!0,ceil:`ceil_concrete`,H:2.8,snd:`stone`,zone:`basement`},{id:`gen`,name:`Sala do Gerador`,x:64,y:14,w:8,h:7,floor:`floor_concrete`,wall:`wall_concrete`,wallTile:!0,ceil:`ceil_concrete`,H:3,snd:`metal`,zone:`basement`},{id:`ctrl`,name:`Sala de Controle`,x:65,y:22,w:5,h:4,floor:`floor_concrete`,wall:`wall_concrete`,wallTile:!0,ceil:`ceil_concrete`,H:2.8,snd:`metal`,zone:`basement`},{id:`morgue`,name:`Necrotério`,x:73,y:14,w:9,h:7,floor:`floor_morgue`,wall:`wall_tile`,wallTile:!0,ceil:`ceil_concrete`,H:3,snd:`tile`,zone:`basement`},{id:`courtyard`,name:`Pátio`,x:8,y:23,w:24,h:15,floor:`floor_cobble`,wall:`wall_stone`,wallTile:!0,ceil:null,H:4.2,snd:`gravel`,zone:`outdoor`,fog:.018},{id:`shed`,name:`Galpão do Jardineiro`,x:3,y:29,w:4,h:4,floor:`floor_wood_dark`,wall:`wall_plaster`,wallTile:!0,ceil:`ceil_plaster`,H:2.8,snd:`wood`,zone:`indoor`},{id:`road`,name:`Estrada`,x:18,y:39,w:4,h:3,floor:`floor_cobble`,wall:`wall_stone`,wallTile:!0,ceil:null,H:3,snd:`gravel`,zone:`outdoor`,fog:.018}],qu=[{id:`d_dining`,tiles:[[15,16]],axis:`v`,kind:`door`,room:`hall`,name:`Sala de Jantar`},{id:`d_kitchen`,tiles:[[10,13]],axis:`h`,kind:`door`,room:`dining`,name:`Cozinha`},{id:`d_pantry`,tiles:[[6,10]],axis:`v`,kind:`door`,room:`kitchen`,name:`Despensa`},{id:`d_galkit`,tiles:[[15,10]],axis:`v`,kind:`door`,room:`gallery`,name:`Cozinha`},{id:`d_galstudy`,tiles:[[24,10]],axis:`v`,kind:`door`,room:`gallery`,name:`Escritório`},{id:`d_galsave`,tiles:[[19,8]],axis:`h`,kind:`door`,room:`gallery`,name:`Quarto de Segurança`},{id:`arch`,tiles:[[19,13],[20,13]],axis:`h`,kind:`arch`,room:`hall`,lintelTo:4.4},{id:`d_lib`,tiles:[[24,17]],axis:`v`,kind:`door`,room:`hall`,lock:`library_key`,name:`Biblioteca`,lockMsg:`Trancada. A fechadura é antiga, de latão.`},{id:`d_studylib`,tiles:[[27,11]],axis:`h`,kind:`door`,room:`study`,lock:`oneway`,side:1,name:`Biblioteca`,lockMsg:`Barrada do outro lado. Não abre deste lado.`},{id:`front`,tiles:[[19,22],[20,22]],axis:`h`,kind:`front`,room:`hall`,lock:`crest_key`,name:`Porta Principal`,lockMsg:`A porta principal está trancada. Há um encaixe em forma de brasão na fechadura.`},{id:`cellar`,tiles:[[2,10]],axis:`v`,kind:`portal`,room:`pantry`,lock:`cellar_key`,name:`Porão`,lockMsg:`A porta do porão está trancada com um cadeado enferrujado.`,portal:{to:[102.4,35,Math.PI/2],label:`Descer ao Porão`}},{id:`b_up`,tiles:[[49,17]],axis:`v`,kind:`portal`,room:`landing`,name:`Escada`,portal:{to:[8,21,Math.PI/2],label:`Subir para a Despensa`}},{id:`b1`,tiles:[[53,17]],axis:`v`,kind:`door`,room:`landing`,name:`Adega`},{id:`b4`,tiles:[[58,13]],axis:`h`,kind:`door`,room:`cellar`,name:`Cela`},{id:`b2`,tiles:[[63,17]],axis:`v`,kind:`door`,room:`cellar`,name:`Gerador`},{id:`b3`,tiles:[[72,17]],axis:`v`,kind:`door`,room:`gen`,lock:`power`,name:`Necrotério`,lockMsg:`A trava elétrica está sem energia.`},{id:`b_ctrl`,tiles:[[67,21]],axis:`h`,kind:`door`,room:`gen`,name:`Sala de Controle`},{id:`gate`,tiles:[[19,38],[20,38]],axis:`h`,kind:`gate`,room:`courtyard`,lock:`boss`,name:`Portão`,lockMsg:`O portão elétrico está trancado. Algo guarda este lugar.`},{id:`shed`,tiles:[[7,31]],axis:`v`,kind:`door`,room:`courtyard`,name:`Galpão`}],Ju=[[`grandStairs`,36,42,0,{}],[`grandStairs`,44,42,0,{}],[`rug`,40,36.6,0,{w:3.3,d:12.6}],[`chandelier`,40,36,0,{y:6.4,r:1.2,chain:1.7,light:{I:15,d:20}}],[`window`,37.4,43.95,180,{y:6.2,h:2.2,w:1.1}],[`window`,42.6,43.95,180,{y:6.2,h:2.2,w:1.1}],[`sideboard`,35,43.7,180,{w:2.4}],[`sideboard`,45,43.7,180,{w:2.4}],[`plant`,33.3,43,0],[`plant`,46.7,43,0],[`statue`,33,29,0],[`statue`,47,29,0],[`painting`,32.06,36,90,{kind:0,y:1.9,w:1.3,h:1.6}],[`painting`,32.06,40.5,90,{kind:1,y:1.9}],[`painting`,47.94,40.5,270,{kind:2,y:1.9}],[`painting`,47.94,30.6,270,{kind:3,y:1.9}],[`sconce`,32.04,34,90],[`sconce`,32.04,42.5,90],[`sconce`,47.96,38,270],[`window`,34,43.95,180,{y:2.1}],[`window`,46,43.95,180,{y:2.1}],[`rug`,22,34,0,{w:6.6,d:3.6,color:`#3a1d1d`}],[`table`,22,34,0,{w:4.6,d:1.6,cloth:`#cfc7ad`}],[`chair`,20.5,32.5,0],[`chair`,22,32.5,0],[`chair`,23.5,32.5,0],[`chair`,20.5,35.5,180],[`chair`,22,35.5,180],[`chair`,23.5,35.5,180],[`chair`,18.9,34,90],[`chair`,25.1,34,270],[`candles`,22,34,0,{y:.8}],[`chandelier`,22,34,0,{y:2.55,r:.7}],[`sideboard`,17.6,28.3,0,{w:2.6}],[`cabinet`,26.8,28.35,0,{w:1.6,h:2.1}],[`fireplace`,14.3,34,90],[`painting`,29.94,30,270,{kind:1}],[`painting`,29.94,38,270,{kind:2}],[`window`,18,39.95,180],[`window`,26,39.95,180],[`plant`,15,39,0],[`counter`,16.4,16.4,0,{w:2.8}],[`stove`,19.8,16.45,0],[`sink`,23,16.4,0],[`counter`,26,16.4,0,{w:2.2}],[`fridge`,28.8,16.5,0],[`table`,22,21.5,0,{w:2.6,d:1.3,color:`#6a5a48`}],[`shelfMetal`,28,25.7,180,{w:1.8}],[`barrel`,15,24.9,0],[`crate`,16.2,25.1,0,{s:.8}],[`window`,23,15.97,0,{y:1.8,h:.9,w:1.2}],[`bulb`,22,21,0,{y:2.6}],[`bulb`,18,23,0,{y:2.6}],[`body`,18,22.5,30],[`shelfMetal`,9,18.3,0,{w:2}],[`shelfMetal`,9,23.7,180,{w:2}],[`barrel`,11,18.9,0],[`crate`,6.9,23,0,{s:.7}],[`bulb`,9,21,0,{y:2.4}],[`rug`,40,22,0,{w:12,d:2.2,color:`#4a1414`}],[`window`,35.2,17.97,0,{y:1.7}],[`window`,44.8,17.97,0,{y:1.7}],[`clock`,42.4,18.4,0],[`painting`,34.4,25.94,180,{kind:0,y:1.9}],[`painting`,45.6,25.94,180,{kind:3,y:1.9}],[`statue`,33.2,19.2,0],[`statue`,46.8,19.2,0],[`sofa`,36,25.2,180,{w:2}],[`sofa`,44,25.2,180,{w:2}],[`sconce`,32.04,24.2,90],[`sconce`,47.96,24.2,270],[`sconce`,37.2,18.04,0],[`sconce`,40.9,18.04,0],[`typewriter`,40,8.5,0],[`chair`,40,9.7,180],[`rug`,40,12,0,{w:4,d:3,color:`#1c2c3c`}],[`cabinet`,36.3,12.5,90,{w:1.6}],[`lamp`,40.5,8.5,0,{y:.82}],[`plant`,43.1,9,0],[`painting`,43.94,12,270,{kind:2}],[`candles`,39.3,8.5,0,{y:.82}],[`safe`,60,12.05,0],[`bookshelf`,53.2,12.3,0,{w:2}],[`bookshelf`,56,12.3,0,{w:2}],[`desk`,56,17.8,0,{w:2.2}],[`chair`,56,16.6,0],[`fireplace`,63.75,17,270],[`rug`,57,17.5,0,{w:4.2,d:3,color:`#2a1a1a`}],[`painting`,50.06,16,90,{kind:1}],[`plant`,62.8,21,0],[`lamp`,55.3,17.8,0,{y:.78}],[`sconce`,50.04,19,90],[`bookshelf`,52.4,24.3,0,{w:2}],[`bookshelf`,59,24.3,0],[`bookshelf`,63,24.3,0],[`bookshelf`,67,24.3,0],[`bookshelf`,69.7,28,270],[`bookshelf`,69.7,32,270],[`bookshelf`,69.7,36,270],[`bookshelf`,69.7,40,270],[`bookshelf`,54,41.7,180],[`bookshelf`,58,41.7,180],[`bookshelf`,62,41.7,180],[`bookshelf`,66,41.7,180],[`bookshelf`,50.3,28,90],[`bookshelf`,50.3,31,90],[`bookshelf`,50.3,39.5,90],[`bookshelf`,58,30.5,0,{w:2.4}],[`bookshelf`,65,37,0,{w:2.4}],[`rug`,60,34.5,0,{w:5.2,d:3.6,color:`#1a2a3a`}],[`table`,60,34.5,0,{w:3,d:1.4}],[`chair`,59,33.2,0],[`chair`,61,33.2,0],[`chair`,59,35.8,180],[`chair`,61.2,35.8,180],[`lamp`,61.2,34.5,0,{y:.8}],[`desk`,66.5,26.4,0,{w:1.4,d:.7}],[`sconce`,50.04,36.8,90],[`sconce`,69.96,26,270],[`sconce`,60,41.96,180],[`chandelier`,62,29,0,{y:2.7,r:.6}],[`bulb`,103,35,0,{y:2.2,light:{I:4,d:8}}],[`pipes`,103,32.3,0,{len:5.5}],[`barrel`,105.2,33,0],[`crate`,100.9,37.2,0,{s:.7}],[`wineRack`,111,28.3,0,{w:2.2}],[`wineRack`,122,28.3,0,{w:2.2}],[`wineRack`,124.6,28.3,0,{w:2.2}],[`barrel`,110,40.6,0],[`barrel`,111.4,41,0],[`barrel`,124.5,40.6,0],[`boxes`,123.6,32,90],[`pillar`,114,32,0,{h:2.8}],[`pillar`,114,38,0,{h:2.8}],[`pillar`,120,32,0,{h:2.8}],[`pillar`,120,38,0,{h:2.8}],[`bulb`,112,35,0,{y:2.4,light:{flicker:.5}}],[`bulb`,122,35,0,{y:2.4}],[`body`,118,39.5,70],[`bars`,114.5,21.5,0,{w:5}],[`bars`,117,19.75,90,{w:3.5}],[`crate`,121.2,18.8,0,{s:.8}],[`shelfMetal`,121.7,22.5,270,{w:2}],[`table`,118.5,24.4,0,{w:1.6,d:.8}],[`bulb`,118,22,0,{y:2.4,light:{flicker:.7,I:5}}],[`generator`,136,29.4,0,{}],[`pipes`,136,28.2,0,{len:12}],[`barrel`,142.6,39.6,0,{explosive:!0}],[`crate`,130,40.3,0,{s:.8}],[`boxes`,140.4,31,0],[`shelfMetal`,128.4,31.5,90,{w:2}],[`pillar`,134,37,0,{h:3}],[`pillar`,140,37,0,{h:3}],[`bulb`,132,35,0,{y:2.6}],[`bulb`,140,35,0,{y:2.6,light:{flicker:.4}}],[`desk`,135,51.4,180,{w:3}],[`shelfMetal`,130.6,48,90,{w:2}],[`shelfMetal`,139.4,48,270,{w:2}],[`crate`,131.8,51,0,{s:.7}],[`bulb`,135,48,0,{y:2.4}],[`drawers`,155,28.5,0,{w:6}],[`drawers`,155,41.5,180,{w:6}],[`slab`,151,35,0],[`slab`,156,35,0,{body:!1}],[`slab`,161,35,0],[`gurney`,149.5,39.8,20],[`desk`,162.6,38,270,{w:2}],[`bulb`,151,33,0,{y:2.7,light:{flicker:.8,I:7}}],[`bulb`,158,35,0,{y:2.7,light:{flicker:.3,I:7}}],[`bulb`,162,31,0,{y:2.7,light:{I:6}}],[`fountain`,40,60,0],[`bench`,34,60,90],[`bench`,46,60,270],[`hedge`,26,54,0,{w:8}],[`hedge`,54,54,0,{w:8}],[`hedge`,22.5,67,0,{w:6}],[`hedge`,57.5,67,0,{w:6}],[`hedge`,33,74,0,{w:4}],[`hedge`,47,74,0,{w:4}],[`deadTree`,19.5,49.5,0],[`deadTree`,60.5,49.5,0],[`deadTree`,19.5,73,0],[`deadTree`,61,73,0],[`deadTree`,31,63,0],[`deadTree`,49,64.5,0],[`statue`,34,50.2,0],[`statue`,46,50.2,0],[`car`,53.8,71.4,0],[`barrel`,31,67,0,{explosive:!0}],[`barrel`,50,66,0,{explosive:!0}],[`barrel`,35.5,71,0,{explosive:!0}],[`barrel`,45,70,0,{explosive:!0}],[`barrel`,51.5,69,0,{explosive:!0}],[`lampPost`,30,50,0],[`lampPost`,50,50,0],[`lampPost`,30,72,0],[`lampPost`,50,73,0],[`lampPost`,40,53,0,{light:{I:6}}],[`tombstone`,22,58,0],[`tombstone`,24.5,58.7,12],[`tombstone`,22.6,61,350],[`tombstone`,25.2,61.5,8],[`crate`,59,60,0,{s:.8}],[`shelfMetal`,6.5,61,90,{w:2}],[`crate`,12.8,64.8,0,{s:.8}],[`table`,10.5,60,0,{w:1.8,d:.9}],[`barrel`,7.2,64.8,0],[`bulb`,10,62,0,{y:2.3}],[`lampPost`,37,81,0,{light:{I:7}}],[`lampPost`,43,83,0]],Yu=[[24,36,2.2],[28,38,1.4],[18,22.5,1.8],[24.5,19.5,1.3],[41.5,36,1.5],[40,20.5,1.6],[46,22,1],[60,28,1.6],[64,38,2],[52,38,1.2],[118,39.5,2],[112,33,1.4],[124,36,1.8],[137,39,1.8],[152,33,1.6],[160,40,2],[40,52,1.6],[28,58,2],[52,62,1.8],[38,70,2.6],[44,56,1]],Xu=[{id:`i_hall_ammo`,kind:`ammo_pistol`,x:35,z:43.7,h:.96,amount:8},{id:`i_hall_note`,kind:`note`,note:`invite`,x:45,z:43.7,h:.96},{id:`i_hall_herb`,kind:`herb`,x:33.6,z:41.4,h:0},{id:`i_din_key`,kind:`key`,item:`cellar_key`,x:17.6,z:28.4,h:.96},{id:`i_din_pistol`,kind:`weapon`,item:`pistol`,x:22.4,z:33.8,h:.83},{id:`i_din_ammo`,kind:`ammo_pistol`,x:24.2,z:33.8,h:.83,amount:8},{id:`i_kit_note`,kind:`note`,note:`kitchen`,x:16.4,z:16.4,h:.93},{id:`i_kit_herb`,kind:`herb`,x:28.6,z:24.4,h:0},{id:`i_kit_ammo`,kind:`ammo_pistol`,x:22,z:21.5,h:.83,amount:6},{id:`i_pan_ammo`,kind:`ammo_pistol`,x:9,z:18.4,h:.76,amount:8},{id:`i_pan_herb`,kind:`herb`,x:6.9,z:23,h:.72},{id:`i_save_note`,kind:`note`,note:`diary`,x:39.4,z:8.6,h:.83},{id:`i_save_herb`,kind:`herb`,x:42.6,z:14,h:0},{id:`i_save_ammo`,kind:`ammo_pistol`,x:38.2,z:14.4,h:0,amount:10},{id:`i_stu_note`,kind:`note`,note:`study`,x:56.5,z:17.8,h:.8},{id:`i_lib_shotgun`,kind:`weapon`,item:`shotgun`,x:66.5,z:26.4,h:.8},{id:`i_lib_fuse`,kind:`key`,item:`fuse`,x:60,z:34.2,h:.82},{id:`i_lib_note`,kind:`note`,note:`library`,x:59.4,z:35,h:.82},{id:`i_lib_shells1`,kind:`ammo_shotgun`,x:53,z:40,h:0,amount:4},{id:`i_lib_shells2`,kind:`ammo_shotgun`,x:68.2,z:33,h:0,amount:4},{id:`i_lib_herb`,kind:`herb`,x:51.6,z:30,h:0},{id:`i_lib_ammo`,kind:`ammo_pistol`,x:56,z:26,h:0,amount:6},{id:`i_lan_ammo`,kind:`ammo_pistol`,x:104.6,z:33.6,h:0,amount:5},{id:`i_cel_herb`,kind:`herb`,x:110,z:39.2,h:0},{id:`i_cel_ammo`,kind:`ammo_pistol`,x:111,z:28.8,h:.5,amount:8},{id:`i_cel_shells`,kind:`ammo_shotgun`,x:124.5,z:39.2,h:0,amount:4},{id:`i_cell_note`,kind:`note`,note:`cell`,x:118.5,z:24.4,h:.83},{id:`i_cell_ammo`,kind:`ammo_pistol`,x:121.5,z:22.2,h:.76,amount:6},{id:`i_cell_herb`,kind:`herb`,x:121.4,z:18.8,h:.82},{id:`i_gen_note`,kind:`note`,note:`generator`,x:130,z:40.2,h:.82},{id:`i_gen_ammo`,kind:`ammo_pistol`,x:129.8,z:31,h:.76,amount:7},{id:`i_ctl_shells`,kind:`ammo_shotgun`,x:130.8,z:47.6,h:.76,amount:4},{id:`i_ctl_ammo`,kind:`ammo_pistol`,x:139.2,z:47.6,h:.76,amount:12},{id:`i_ctl_spray`,kind:`spray`,x:134,z:51.2,h:.8},{id:`i_ctl_note`,kind:`note`,note:`control`,x:136.4,z:51.2,h:.8},{id:`i_mor_crest`,kind:`key`,item:`crest_key`,x:162.5,z:38,h:.8},{id:`i_cyd_herb1`,kind:`herb`,x:33,z:48,h:0},{id:`i_cyd_ammo1`,kind:`ammo_pistol`,x:42.5,z:48.2,h:0,amount:10},{id:`i_cyd_spray`,kind:`spray`,x:22.4,z:63.5,h:0},{id:`i_cyd_shells`,kind:`ammo_shotgun`,x:28.6,z:70.4,h:0,amount:6},{id:`i_cyd_ammo2`,kind:`ammo_pistol`,x:50.5,z:68.4,h:0,amount:10},{id:`i_cyd_herb2`,kind:`herb`,x:58.6,z:61.6,h:0},{id:`i_cyd_ammo3`,kind:`ammo_pistol`,x:59,z:60,h:.82,amount:8},{id:`i_shed_ammo`,kind:`ammo_pistol`,x:10.5,z:60,h:.82,amount:15},{id:`i_shed_shells`,kind:`ammo_shotgun`,x:12.8,z:64.8,h:.82,amount:6},{id:`i_shed_spray`,kind:`spray`,x:6.5,z:61,h:.76},{id:`i_shed_herb`,kind:`herb`,x:6.9,z:64.4,h:0}],Zu=[{id:`z_din1`,type:`zombie`,x:26,z:36.5,yaw:1.2,mode:`lying`,style:0},{id:`z_din2`,type:`zombie`,x:16.6,z:31.4,yaw:2.4,mode:`idle`,style:4},{id:`z_kit1`,type:`zombie`,x:26.5,z:23.2,yaw:3.5,mode:`idle`,style:5},{id:`z_kit2`,type:`zombie`,x:17.5,z:19.5,yaw:.4,mode:`wander`,style:1},{id:`d_gal1`,type:`dog`,x:35.2,z:17.4,yaw:0,mode:`dormant`},{id:`d_gal2`,type:`dog`,x:44.8,z:17.4,yaw:0,mode:`dormant`},{id:`z_stu1`,type:`zombie`,x:53.5,z:19.5,yaw:4.2,mode:`idle`,style:5},{id:`z_lib1`,type:`zombie`,x:64.5,z:29.5,yaw:1,mode:`idle`,style:2},{id:`z_lib2`,type:`zombie`,x:54.5,z:28.5,yaw:.2,mode:`wander`,style:3},{id:`c_lib1`,type:`crawler`,x:66.5,z:39,yaw:3.9,mode:`lying`},{id:`z_lib3`,type:`zombie`,x:52.5,z:38.5,yaw:1.2,mode:`dormant`,style:1},{id:`z_lib4`,type:`zombie`,x:56.5,z:39.5,yaw:1.2,mode:`dormant`,style:0},{id:`z_cel1`,type:`zombie`,x:112,z:31.2,yaw:.6,mode:`idle`,style:3},{id:`z_cel2`,type:`zombie`,x:121,z:38.5,yaw:3,mode:`wander`,style:2},{id:`c_cel1`,type:`crawler`,x:115,z:40.5,yaw:4,mode:`lying`},{id:`z_cage`,type:`zombie`,x:113.6,z:19.4,yaw:.5,mode:`caged`,style:1},{id:`z_gen1`,type:`zombie`,x:132,z:38.8,yaw:.6,mode:`idle`,style:0},{id:`z_gen2`,type:`zombie`,x:140.5,z:32.4,yaw:2.1,mode:`wander`,style:5},{id:`b_mor1`,type:`brute`,x:157,z:38.5,yaw:4.2,mode:`idle`},{id:`z_mor1`,type:`zombie`,x:151,z:34.6,yaw:.5,mode:`lying`,style:5},{id:`z_mor2`,type:`zombie`,x:161,z:34.6,yaw:.5,mode:`lying`,style:2},{id:`z_dr1`,type:`zombie`,x:151.5,z:30.2,yaw:0,mode:`dormant`,style:3},{id:`z_dr2`,type:`zombie`,x:155.5,z:30.2,yaw:0,mode:`dormant`,style:4},{id:`z_dr3`,type:`zombie`,x:159,z:30.2,yaw:0,mode:`dormant`,style:0},{id:`z_cyd1`,type:`zombie`,x:30,z:56.5,yaw:1,mode:`idle`,style:1},{id:`z_cyd2`,type:`zombie`,x:50.5,z:62,yaw:3.5,mode:`wander`,style:3},{id:`z_cyd3`,type:`zombie`,x:25,z:68,yaw:.2,mode:`idle`,style:5},{id:`z_cyd4`,type:`zombie`,x:21,z:60,yaw:1.6,mode:`wander`,style:0},{id:`z_cyd5`,type:`zombie`,x:57,z:54,yaw:3.9,mode:`idle`,style:4},{id:`z_cyd6`,type:`zombie`,x:34,z:73,yaw:5,mode:`wander`,style:2},{id:`boss`,type:`boss`,x:40,z:70.5,yaw:Math.PI,mode:`dormant`}],Qu=e=>({...e,y:e.y+46,level:1,zone:`upper`}),$u=e=>({...e,tiles:e.tiles.map(([e,t])=>[e,t+46])}),ed=([e,t,n,r=0,i={}])=>[e,t,n+92,r,i],td=e=>({...e,z:e.z+92});Ku.push(...[{id:`u_landing`,name:`Mezanino`,x:16,y:14,w:8,h:2,floor:`floor_wood`,wall:`wall_green`,ceil:`ceil_plaster`,H:3.8,snd:`wood`,fog:.05,link:!0},{id:`u_stairL`,name:`Escadaria Oeste`,x:17,y:16,w:2,h:5,floor:`floor_wood`,wall:`wall_green`,ceil:null,H:3.8,camH:3.4,snd:`wood`,noFloor:!0,noRail:!0,link:!0},{id:`u_stairR`,name:`Escadaria Leste`,x:21,y:16,w:2,h:5,floor:`floor_wood`,wall:`wall_green`,ceil:null,H:3.8,camH:3.4,snd:`wood`,noFloor:!0,noRail:!0,link:!0},{id:`u_trophy`,name:`Galeria dos Troféus`,x:16,y:9,w:8,h:4,floor:`floor_carpet`,wall:`wall_burgundy`,ceil:`ceil_plaster`,H:3.8,snd:`carpet`},{id:`u_wcorr`,name:`Ala Oeste`,x:8,y:14,w:8,h:2,floor:`floor_carpet`,wall:`wall_cream`,ceil:`ceil_plaster`,H:3.4,snd:`carpet`,link:!0},{id:`u_ecorr`,name:`Ala Leste`,x:24,y:14,w:8,h:2,floor:`floor_carpet`,wall:`wall_cream`,ceil:`ceil_plaster`,H:3.4,snd:`carpet`,link:!0},{id:`u_master`,name:`Quarto do Dr. Hollow`,x:8,y:9,w:7,h:4,floor:`floor_wood_dark`,wall:`wall_burgundy`,ceil:`ceil_plaster`,H:3.2,snd:`wood`},{id:`u_guest`,name:`Quarto de Hóspedes`,x:8,y:17,w:7,h:3,floor:`floor_wood`,wall:`wall_blue`,ceil:`ceil_plaster`,H:3,snd:`wood`},{id:`u_clara`,name:`Quarto da Clara`,x:25,y:9,w:7,h:4,floor:`floor_wood`,wall:`wall_cream`,ceil:`ceil_plaster`,H:3,snd:`wood`},{id:`u_music`,name:`Sala de Música`,x:25,y:17,w:7,h:3,floor:`floor_wood`,wall:`wall_burgundy`,ceil:`ceil_plaster`,H:3.4,snd:`wood`}].map(Qu)),qu.push(...[{id:`u_d_trophy`,tiles:[[19,13],[20,13]],axis:`h`,kind:`door`,room:`u_landing`,lock:`gallery_key`,name:`Galeria dos Troféus`,lockMsg:`Trancada. A fechadura tem um troféu gravado em latão.`},{id:`u_d_master`,tiles:[[11,13]],axis:`h`,kind:`door`,room:`u_wcorr`,name:`Quarto do Dr. Hollow`},{id:`u_d_guest`,tiles:[[11,16]],axis:`h`,kind:`door`,room:`u_wcorr`,name:`Quarto de Hóspedes`},{id:`u_d_clara`,tiles:[[28,13]],axis:`h`,kind:`door`,room:`u_ecorr`,name:`Quarto da Clara`},{id:`u_d_music`,tiles:[[28,16]],axis:`h`,kind:`door`,room:`u_ecorr`,name:`Sala de Música`}].map($u)),Ju.push(...[[`rug`,40,30,0,{w:13,d:2.2,color:`#4a1414`}],[`sconce`,35.2,28.04,0],[`sconce`,44.8,28.04,0],[`painting`,33.8,28.06,0,{kind:2,y:2,w:1.3,h:1.6}],[`painting`,46.2,28.06,0,{kind:0,y:2,w:1.3,h:1.6}],[`statue`,37,28.95,0],[`statue`,43,28.95,0],[`plant`,33,31.1,0],[`plant`,47,31.1,0],[`rug`,24,30,0,{w:13,d:1.7,color:`#3a1d1d`}],[`sconce`,19.5,28.04,0],[`sconce`,28,28.04,0],[`sconce`,19.5,31.96,180],[`sconce`,28,31.96,180],[`painting`,26.2,28.06,0,{kind:1,y:1.9}],[`painting`,18,28.06,0,{kind:3,y:1.9}],[`window`,16.06,30,90,{y:1.6}],[`body`,20.6,30.7,100],[`plant`,17.3,31,0],[`rug`,23,22,0,{w:5,d:3.6,color:`#2a1a1a`}],[`bed`,23,19.2,0,{color:`#5a3a3a`}],[`cabinet`,28.8,18.7,0,{w:2.2,h:2.3}],[`desk`,16.7,22.5,90,{w:1.8}],[`chair`,18,22.5,90],[`lamp`,16.7,23.3,0,{y:.78}],[`fireplace`,29.75,22.5,270],[`painting`,19.2,18.06,0,{kind:0,y:1.9,w:1.3,h:1.6}],[`window`,26,18.03,0,{y:1.5}],[`sconce`,16.04,20,90],[`plant`,17.2,25,0],[`chandelier`,23,22,0,{y:2.65,r:.6,chain:.5}],[`rug`,23,37.2,0,{w:4.4,d:3,color:`#1c2c3c`}],[`bed`,18.6,38.8,180,{color:`#4a5a5a`}],[`cabinet`,29.1,35,0,{w:1.8,h:2.1}],[`desk`,26,39.3,180,{w:1.6}],[`chair`,26,38.1,180],[`lamp`,27.2,39.3,0,{y:.78}],[`window`,21,39.97,180,{y:1.5}],[`painting`,29.94,37.8,270,{kind:3}],[`sconce`,16.04,36.5,90],[`chandelier`,23,37,0,{y:2.5,r:.55,chain:.5}],[`rug`,56,30,0,{w:13,d:1.7,color:`#3a1d1d`}],[`sconce`,52,28.04,0],[`sconce`,60.5,28.04,0],[`sconce`,52,31.96,180],[`sconce`,60.5,31.96,180],[`painting`,62.2,28.06,0,{kind:2,y:1.9}],[`painting`,50.6,28.06,0,{kind:0,y:1.9}],[`window`,63.94,30,270,{y:1.6}],[`plant`,62.8,31,0],[`rug`,57,22,0,{w:4.4,d:3.4,color:`#3a2a3a`}],[`bed`,52.2,19.3,0,{color:`#7a6a78`}],[`table`,61.5,20,0,{w:1.2,d:.8,color:`#7a5a3a`}],[`chair`,60.7,21.2,180],[`chair`,62.3,21.2,180],[`candles`,61.5,20,0,{y:.8}],[`bookshelf`,56.5,18.4,0,{w:1.6,h:1.8}],[`crate`,62.4,24.4,0,{s:.8}],[`window`,59.5,18.03,0,{y:1.4}],[`painting`,63.94,22.8,270,{kind:1}],[`sconce`,50.04,22,90],[`chandelier`,57,22,0,{y:2.4,r:.5,chain:.5}],[`rug`,57,36.6,0,{w:6,d:3.4,color:`#1c2c3c`}],[`piano`,57,38.7,180],[`chair`,57,37.1,0],[`candles`,58.2,38.7,0,{y:1.15}],[`sofa`,51.2,37,90,{w:2.4}],[`statue`,62.8,35.3,0],[`bookshelf`,63.7,38,270,{w:2.4}],[`chandelier`,57,36.6,0,{y:2.95,r:.7,chain:.5}],[`sconce`,50.04,35.6,90],[`painting`,57,34.06,0,{kind:3,y:1.9}],[`rug`,40,22,0,{w:11,d:3.4,color:`#2a1414`}],[`chandelier`,40,22,0,{y:3.1,r:1,chain:.7,light:{I:5.5,d:14}}],[`pillar`,35.4,20.4,0,{h:3.8}],[`pillar`,44.6,20.4,0,{h:3.8}],[`pillar`,35.4,23.8,0,{h:3.8}],[`pillar`,44.6,23.8,0,{h:3.8}],[`statue`,32.9,18.9,0],[`statue`,47.1,18.9,0],[`statue`,32.9,25.1,180],[`statue`,47.1,25.1,180],[`sconce`,36.5,18.04,0],[`sconce`,40,18.04,0],[`sconce`,43.5,18.04,0],[`sconce`,35.5,25.96,180],[`sconce`,44.5,25.96,180],[`painting`,33.9,18.06,0,{kind:3,y:2,w:1.3,h:1.6}],[`painting`,46.1,18.06,0,{kind:1,y:2,w:1.3,h:1.6}],[`window`,32.06,22,90,{y:1.8}],[`window`,47.94,22,270,{y:1.8}],[`body`,38.4,24.4,20]].map(ed)),Yu.push(...[[20.5,30.3,1.8],[52.5,30.6,1.6],[40,22,2.6],[57.5,23.5,1.4],[24,24.5,1.4],[25.5,36.6,1.6],[60,36.2,1.6],[38.5,30.2,1.4],[43,20,1.5]].map(([e,t,n])=>[e,t+92,n])),Xu.push(...[{id:`i_up_land_herb`,kind:`herb`,x:46.4,z:29.4,h:0},{id:`i_up_land_ammo`,kind:`ammo_pistol`,x:33.8,z:29.4,h:0,amount:8},{id:`i_up_wc_ammo`,kind:`ammo_pistol`,x:18.2,z:29.2,h:0,amount:8},{id:`i_up_ec_spray`,kind:`spray`,x:62.9,z:29.2,h:0},{id:`i_up_ec_smgammo`,kind:`ammo_smg`,x:50.6,z:31.2,h:0,amount:30},{id:`i_up_master_note`,kind:`note`,note:`master`,x:16.7,z:21.9,h:.8},{id:`i_up_master_shells`,kind:`ammo_shotgun`,x:26.6,z:19.4,h:0,amount:6},{id:`i_up_master_herb`,kind:`herb`,x:17.4,z:24.4,h:0},{id:`i_up_master_spray`,kind:`spray`,x:23,z:25,h:0},{id:`i_up_guest_key`,kind:`key`,item:`gallery_key`,x:25.2,z:39.3,h:.8},{id:`i_up_guest_note`,kind:`note`,note:`guest`,x:26.5,z:39.3,h:.8},{id:`i_up_guest_ammo`,kind:`ammo_pistol`,x:28.4,z:36.6,h:0,amount:10},{id:`i_up_guest_herb`,kind:`herb`,x:17.2,z:35.2,h:0},{id:`i_up_clara_note`,kind:`note`,note:`clara`,x:61.5,z:20,h:.83},{id:`i_up_clara_smg`,kind:`weapon`,item:`smg`,x:62.4,z:24.4,h:.82},{id:`i_up_clara_smgammo`,kind:`ammo_smg`,x:61.2,z:25.1,h:0,amount:30},{id:`i_up_clara_herb`,kind:`herb`,x:51.8,z:23.2,h:0},{id:`i_up_music_note`,kind:`note`,note:`music`,x:55.8,z:38.6,h:1.17},{id:`i_up_music_ammo`,kind:`ammo_pistol`,x:51.4,z:39.2,h:0,amount:10},{id:`i_up_music_shells`,kind:`ammo_shotgun`,x:62.8,z:39.2,h:0,amount:4},{id:`i_up_music_smgammo`,kind:`ammo_smg`,x:60.2,z:38.9,h:0,amount:30},{id:`i_up_tr_note`,kind:`note`,note:`warden`,x:46.2,z:20.6,h:0},{id:`i_up_tr_herb`,kind:`herb`,x:46.4,z:25.4,h:0},{id:`i_up_tr_spray`,kind:`spray`,x:33.6,z:25.4,h:0},{id:`i_up_tr_mag1`,kind:`ammo_magnum`,x:33.6,z:20.2,h:0,amount:6,revealOn:`warden`},{id:`i_up_magnum`,kind:`weapon`,item:`magnum`,x:40,z:22,h:.02,revealOn:`warden`},{id:`i_up_tr_mag2`,kind:`ammo_magnum`,x:40.9,z:22.6,h:0,amount:6,revealOn:`warden`}].map(td)),Zu.push(...[{id:`z_up1`,type:`zombie`,x:45.4,z:30.4,yaw:3.3,mode:`idle`,style:4},{id:`z_up2`,type:`zombie`,x:27.5,z:30,yaw:1.5,mode:`wander`,style:3},{id:`z_up3`,type:`zombie`,x:26.5,z:22.5,yaw:4.2,mode:`idle`,style:1},{id:`c_up1`,type:`crawler`,x:23.5,z:36.5,yaw:5,mode:`lying`},{id:`z_up4`,type:`zombie`,x:52.5,z:30.2,yaw:1.2,mode:`idle`,style:5},{id:`b_up1`,type:`brute`,x:61.5,z:30.2,yaw:4.6,mode:`idle`},{id:`z_up5`,type:`zombie`,x:58,z:24,yaw:2.6,mode:`idle`,style:0},{id:`z_up6`,type:`zombie`,x:60,z:36.3,yaw:3.9,mode:`lying`,style:2},{id:`warden`,type:`warden`,x:40,z:19.8,yaw:0,mode:`dormant`}].map(e=>({...e,z:e.z+92})));var nd={invite:{title:`Convite Amassado`,body:`Caro visitante,

A Mansão Hollow tem recebido poucos convidados desde o inverno passado. Se leu esta carta, a porta já se fechou atrás de você. Peço que não procure por mim.

Sigo no meu trabalho. A casa cuida do resto.

— Dr. A. Hollow`},kitchen:{title:`Bilhete do Cozinheiro`,body:`O doutor trancou o cofre do escritório e ninguém mais o abriu. Disse que a senha era a hora exata em que a pequena Clara partiu.

Eu vi o relógio de pé da galeria parar naquela noite. Nunca mais ninguém o consertou. Acho que ele quer que o olhemos todos os dias.

Se eu não voltar do porão, digam à minha irmã que eu tentei.`},diary:{title:`Diário — Dr. Hollow`,body:`12 de março. Clara não acordou. Vou trazê-la de volta. A Essência responde às células quando elas ainda lembram.

2 de abril. Os voluntários não resistem. Dois ficaram "bem" por alguns dias. Depois a fome chegou.

19 de maio. Tranquei os que ficaram. Ezequiel, o caseiro, aceitou a dose maior. Hoje ele é meu guardião e protege o portão.

Este quarto é o único em que ainda consigo dormir.`},study:{title:`Carta Inacabada`,body:`Aos que vierem depois de mim:

O gerador do porão alimenta as trancas elétricas do necrotério e o portão da propriedade. Sem o fusível principal, nada se move. Guardei o fusível na biblioteca, onde guardo tudo que me importa.

O brasão da família abre a porta da frente. Entreguei-o ao último paciente. Não lembro por quê.

Se encontrarem Ezequiel, mirem no que pulsa. É a única coisa nele que ainda sente dor.`},library:{title:`Registro 14 — Projeto Réquiem`,body:`O sujeito G (Ezequiel) apresenta hipertrofia no braço direito e dois núcleos de tecido luminoso, um no peito e outro nas costas. Os núcleos pulsam quando ele ataca. Qualquer dano a eles o fere gravemente.

Observação: os sujeitos do necrotério reagem a luz e a ruído. Os cães do jardim foram soltos na galeria. Esqueci de recolhê-los.`},cell:{title:`Rabiscos na Parede`,body:`DIA 31 — ELE ME OUVE
DIA 32 — ELE ME OUVE
DIA 33 — não olhe para a luz
DIA 34 — a cela não é pra mim, é pra quem vem

(o resto está riscado com unhas)`},generator:{title:`Manual do Gerador G-30`,body:`Insira o fusível principal (30 A) no encaixe frontal e puxe a alavanca.

AVISO: ao ligar, as trancas elétricas do necrotério e do portão externo serão liberadas, e o alarme interno disparará por alguns segundos.

Não ligue o gerador sozinho.`},master:{title:`Carta para Clara`,body:`Minha pequena,

Hoje o papai conseguiu acordar um dos voluntários. Ele abriu os olhos, olhou para mim e não me reconheceu. Chorei, e ele tentou me morder.

Não desisto. Tranquei a Galeria dos Troféus, onde o Carrasco vigia o que restou de mim. A chave ficou com a Marta, no quarto de hóspedes. Ninguém deve entrar lá.

Eu vou te trazer de volta.`},clara:{title:`Desenho de Criança`,body:`Um desenho a giz de cera: uma casa grande, um homem de jaleco e uma menina deitada. Em cima, com letra torta:

"PAPAI DISSE QUE EU VOU ACORDAR LOGO. MAS EU JÁ ESTOU ACORDADA. EU OUÇO TUDO. EU OUÇO ELE CHORAR."

O papel está úmido.`},guest:{title:`Carta de Marta`,body:`Ezequiel,

Sei que o doutor pagou bem pelo seu trabalho, mas eu ouço o que fazem lá embaixo. Esta noite eu vou embora com as crianças da vila. Se você ler isto, venha atrás de nós. Não aceite a dose. NÃO ACEITE A DOSE.

Deixei a chave da Galeria aqui, na escrivaninha. Eu não aguento mais abrir aquela porta para ele.

— Marta`},music:{title:`Partitura: "Canção de Ninar de Clara"`,body:`Uma partitura manuscrita, com uma nota na margem:

"Ela pediu para tocar esta antes de dormir. Toco todas as noites desde então. Às vezes, quando termino, ouço alguém repetir a melodia no andar de cima."

As últimas notas estão borradas.`},warden:{title:`Registro 22 — O Carrasco`,body:`Sujeito W (Brás Carrasco, antigo capataz da propriedade) recebeu a dose mais forte e não parou de crescer. A fome o deixa mais rápido a cada dia; a armadura de couro que ele mesmo costurou impede que as balas comuns o detenham.

Observação: ele investe em linha reta quando enxerga a presa de longe. Fique atrás das colunas e atire quando ele bater de frente.

Se cair, o que ele guardava é seu: a Magnum .44 do meu avô.

— Dr. A. Hollow`},control:{title:`Recado na Sala de Controle`,body:`Se ouvir gemidos vindos do necrotério, NÃO abra as gavetas.

O brasão está na mesa do fundo, ao lado dos pacientes mais calmos. Eles não ficam calmos por muito tempo depois que alguém mexe em algo.

Uma coisa ainda: tem spray médico na gaveta de cima. Guardei para o pior.`}},rd={cellar_key:{name:`Chave do Porão`,icon:`🗝️`,type:`key`,desc:`Uma chave de ferro pesada, coberta de ferrugem. Abre o cadeado da porta do porão, na despensa.`},library_key:{name:`Chave da Biblioteca`,icon:`🔑`,type:`key`,desc:`Uma chave de latão com um livro gravado no cabo. Abre a porta da biblioteca, no salão.`},gallery_key:{name:`Chave da Galeria`,icon:`🔑`,type:`key`,desc:`Uma chave de latão com um troféu gravado. Abre a Galeria dos Troféus, no segundo andar.`},fuse:{name:`Fusível Principal`,icon:`⚡`,type:`key`,desc:`Um fusível de 30 A. Parece ser do gerador do porão.`},crest_key:{name:`Brasão dos Hollow`,icon:`🛡️`,type:`key`,desc:`Um brasão de ferro com a letra H. Encaixa na fechadura da porta principal.`},herb:{name:`Erva Verde`,icon:`🌿`,type:`heal`,heal:35,desc:`Uma erva medicinal comum. Recupera um pouco de saúde. Use com a tecla da barra rápida, H ou pelo inventário.`},spray:{name:`Spray Médico`,icon:`💉`,type:`heal`,heal:100,desc:`Um spray de primeiros socorros. Restaura toda a saúde.`},pistol:{name:`Pistola Sentinela`,icon:`🔫`,type:`weapon`,desc:`A pistola padrão da Divisão Sentinela. Carregador de 12 balas.`},knife:{name:`Faca de Combate`,icon:`🔪`,type:`weapon`,desc:`Silenciosa e sem munição. Corte curto, dano baixo.`},shotgun:{name:`Espingarda Calibre 12`,icon:`🔫`,type:`weapon`,desc:`Devastadora de perto. Carrega um cartucho por vez (6 no tambor).`},smg:{name:`Submetralhadora SMG-9`,icon:`🔫`,type:`weapon`,desc:`Cadência altíssima, pente de 30. Cada bala é fraca, mas o volume de fogo segura uma horda. Usa munição própria de 9 mm.`},magnum:{name:`Magnum .44 "Juiz"`,icon:`🔫`,type:`weapon`,desc:`Um canhão de mão. Seis tiros, recuo brutal e dano enorme: derruba qualquer coisa que ande. Usa munição própria .44.`}},id={start:`Explore a mansão. Encontre uma forma de abrir a porta da frente.`,key:`Procure pistas. O escritório tem um cofre trancado.`,library:`A biblioteca foi aberta. Procure o fusível do gerador.`,fuse:`Leve o fusível ao gerador, no porão. A chave do porão deve estar na casa.`,generator:`A energia voltou. Abra o necrotério e pegue o brasão da família.`,crest:`Use o brasão na porta principal e atravesse o pátio até o portão.`,clear:`Elimine todos os inimigos do pátio. Restantes: {n}.`,enter:`O pátio está limpo. Avance até o portão.`,boss:`Derrote o Guardião e abra o portão.`,escape:`O portão está aberto. Escape!`},K=(e,t,n)=>Math.max(t,Math.min(n,e)),q=(e,t,n)=>e+(t-e)*n,J=(e=0,t=1)=>e+Math.random()*(t-e),ad=e=>e[Math.floor(Math.random()*e.length)],od=(e,t,n,r)=>Math.hypot(e-n,t-r),sd=e=>e*e*(3-2*e);function cd(e,t){let n=(t-e)%(Math.PI*2);return n>Math.PI&&(n-=Math.PI*2),n<-Math.PI&&(n+=Math.PI*2),n}function ld(e,t,n){let r=cd(e,t);return Math.abs(r)<=n?t:e+Math.sign(r)*n}function ud(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}var dd=(e,t,n,r)=>q(e,t,1-Math.exp(-n*r)),fd=new Map,pd=2;function md(e,t=e){let n=document.createElement(`canvas`);n.width=e*pd,n.height=t*pd;let r=n.getContext.bind(n),i=null;return n.getContext=e=>(i||(i=r(e),i.scale(pd,pd)),i),n}function hd(e,t,n,r,i=1){let a=e.getImageData(0,0,e.canvas.width,e.canvas.height),o=a.data,s=ud(i);for(let e=0;e<o.length;e+=4){let t=(s()-.5)*r;o[e]+=t,o[e+1]+=t,o[e+2]+=t}e.putImageData(a,0,0)}function gd(e,t,n,r,i,a=`20,12,6`,o=.22,s=60){for(let c=0;c<i;c++){let i=r()*t,c=r()*n,l=10+r()*s,u=e.createRadialGradient(i,c,0,i,c,l),d=r()*o;u.addColorStop(0,`rgba(${a},${d})`),u.addColorStop(1,`rgba(${a},0)`),e.fillStyle=u,e.fillRect(i-l,c-l,l*2,l*2)}}function _d(e,t,n,r,i,a=`15,10,5`,o=.3){for(let s=0;s<i;s++){let i=r()*t,s=30+r()*n*.6,c=2+r()*7,l=e.createLinearGradient(0,0,0,s),u=r()*o;l.addColorStop(0,`rgba(${a},${u})`),l.addColorStop(1,`rgba(${a},0)`),e.fillStyle=l,e.fillRect(i,0,c,s)}}function vd(t,n=!0,r=!0){let i=new ji(t);return n&&(i.wrapS=i.wrapT=e),r&&(i.colorSpace=ze),i.anisotropy=8,i}function yd({base:e,stripe:t,motif:n,dado:r,seed:i=1,damask:a=!0,plain:o=!1}){let s=md(256,416),c=s.getContext(`2d`),l=ud(i);if(c.fillStyle=e,c.fillRect(0,0,256,416),o)c.fillStyle=t,c.fillRect(0,0,256,416);else{for(let e=0;e<256;e+=32)c.fillStyle=t,c.fillRect(e,0,14,416);if(a){c.fillStyle=n;for(let e=20;e<266.24;e+=52)for(let t=16;t<256;t+=32){let n=e/52%2*0;c.save(),c.translate(t+n+8,e),c.beginPath(),c.moveTo(0,-12),c.quadraticCurveTo(10,0,0,12),c.quadraticCurveTo(-10,0,0,-12),c.fill(),c.beginPath(),c.arc(0,0,3,0,7),c.fill(),c.restore()}}}let u=274.56;c.fillStyle=r,c.fillRect(0,u,256,141.44),c.fillStyle=`rgba(0,0,0,0.35)`,c.fillRect(0,u,256,3),c.fillStyle=`rgba(255,255,255,0.12)`,c.fillRect(0,277.56,256,2),c.fillStyle=`rgba(0,0,0,0.3)`;for(let e=0;e<2;e++)c.strokeStyle=`rgba(0,0,0,.4)`,c.lineWidth=3,c.strokeRect(e*128+14,300.56,100,97.44);return c.fillStyle=`rgba(0,0,0,0.25)`,c.fillRect(0,0,256,12),c.fillStyle=`rgba(255,255,255,0.08)`,c.fillRect(0,12,256,2),gd(c,256,416,l,14,`10,6,3`,.26,70),_d(c,256,274.56,l,8),hd(c,256,416,22,i+7),vd(s)}function bd({base:e,seed:t=3,dark:n=.3,w:r=256,h:i=256}){let a=md(r,i),o=a.getContext(`2d`),s=ud(t);return o.fillStyle=e,o.fillRect(0,0,r,i),gd(o,r,i,s,26,`30,22,12`,n,80),_d(o,r,i,s,8,`25,18,10`,.25),hd(o,r,i,26,t),vd(a)}function xd({base:e=`#4a3322`,plank:t=64,seed:n=5,dark:r=`#241810`}){let i=md(256,256),a=i.getContext(`2d`),o=ud(n);for(let n=0;n<256;n+=t/2)for(let r=0;r<256;r+=128){let i=n/(t/2)%2*64,s=o();a.fillStyle=`#`+new U(e).offsetHSL(0,0,(s-.5)*.06).getHexString(),a.fillRect(n,(r+i)%256,t/2-1,127),a.strokeStyle=`rgba(0,0,0,0.18)`,a.lineWidth=1;for(let e=0;e<4;e++){a.beginPath();let e=n+4+o()*(t/2-8);a.moveTo(e,(r+i)%256),a.lineTo(e+o()*4-2,(r+i)%256+126),a.stroke()}}a.fillStyle=r;for(let e=0;e<256;e+=t/2)a.fillRect(e-1,0,1.5,256);return gd(a,256,256,o,22,`0,0,0`,.3,60),hd(a,256,256,24,n),vd(i)}function Sd({c1:e=`#cfc8bb`,c2:t=`#1c1a1a`,seed:n=9}){let r=md(256),i=r.getContext(`2d`),a=ud(n);for(let n=0;n<2;n++)for(let r=0;r<2;r++)i.fillStyle=(n+r)%2?t:e,i.fillRect(n*128,r*128,128,128);i.strokeStyle=`rgba(80,80,90,.35)`,i.lineWidth=1.2;for(let e=0;e<40;e++){i.beginPath();let e=a()*256,t=a()*256;i.moveTo(e,t);for(let n=0;n<5;n++)e+=(a()-.5)*50,t+=(a()-.5)*50,i.lineTo(e,t);i.stroke()}return i.fillStyle=`rgba(0,0,0,.5)`,i.fillRect(127,0,2,256),i.fillRect(0,127,256,2),i.fillRect(0,0,2,256),i.fillRect(0,0,256,2),gd(i,256,256,a,14,`10,8,4`,.3,50),hd(i,256,256,18,n),vd(r)}function Cd({c1:e=`#d8d6cc`,c2:t=`#8a8a80`,n=4,seed:r=11,grout:i=`#47453e`,stain:a=.35,size:o=256}){let s=o,c=md(s),l=c.getContext(`2d`),u=ud(r),d=s/n;for(let r=0;r<n;r++)for(let i=0;i<n;i++)l.fillStyle=(r+i)%2?t:e,l.fillRect(r*d,i*d,d,d),l.fillStyle=`rgba(0,0,0,${u()*.12})`,l.fillRect(r*d,i*d,d,d);l.strokeStyle=i,l.lineWidth=2;for(let e=0;e<=n;e++)l.beginPath(),l.moveTo(e*d,0),l.lineTo(e*d,s),l.stroke(),l.beginPath(),l.moveTo(0,e*d),l.lineTo(s,e*d),l.stroke();return gd(l,s,s,u,22,`40,10,6`,a,55),hd(l,s,s,24,r),vd(c)}function wd({base:e=`#4b4a47`,seed:t=13,bw:n=64,bh:r=32,mortar:i=`#1d1c1a`,size:a=256,moss:o=!1}){let s=a,c=md(s),l=c.getContext(`2d`),u=ud(t);l.fillStyle=i,l.fillRect(0,0,s,s);for(let t=0;t<s;t+=r){let i=t/r%2*(n/2);for(let a=-n;a<s+n;a+=n)l.fillStyle=`#`+new U(e).offsetHSL(0,0,(u()-.5)*.08).getHexString(),l.fillRect(a+i+2,t+2,n-4,r-4),o&&u()<.35&&(l.fillStyle=`rgba(40,70,30,.35)`,l.fillRect(a+i+2,t+2,n-4,6+u()*10))}return gd(l,s,s,u,20,`5,10,5`,.3,60),_d(l,s,s,u,10,`5,5,5`,.3),hd(l,s,s,28,t),vd(c)}function Td({base:e=`#5a2f26`,seed:t=17}){return wd({base:e,seed:t,bw:48,bh:20,mortar:`#2a2420`,moss:!0})}function Ed({base:e=`#5a1414`,accent:t=`#c9a14a`,seed:n=19}){let r=md(256),i=r.getContext(`2d`),a=ud(n);i.fillStyle=e,i.fillRect(0,0,256,256),i.strokeStyle=t,i.globalAlpha=.35,i.lineWidth=2;for(let e=0;e<256;e+=64)for(let t=0;t<256;t+=64)i.beginPath(),i.moveTo(e+32,t+6),i.lineTo(e+58,t+32),i.lineTo(e+32,t+58),i.lineTo(e+6,t+32),i.closePath(),i.stroke(),i.beginPath(),i.arc(e+32,t+32,6,0,7),i.stroke();return i.globalAlpha=1,gd(i,256,256,a,30,`8,2,2`,.32,50),hd(i,256,256,34,n),vd(r)}function Dd({seed:e=23,base:t=`#4a4a4e`}){let n=md(256),r=n.getContext(`2d`),i=ud(e);r.fillStyle=`#17171a`,r.fillRect(0,0,256,256);for(let e=0;e<256;e+=32)for(let n=0;n<256;n+=32)r.fillStyle=`#`+new U(t).offsetHSL(0,0,(i()-.5)*.1).getHexString(),r.beginPath(),r.ellipse(n+16+i()*4-2,e+16+i()*4-2,14,13,0,0,7),r.fill();return gd(r,256,256,i,26,`10,25,10`,.3,50),hd(r,256,256,34,e),vd(n)}function Od({seed:e=29}){let t=md(256),n=t.getContext(`2d`),r=ud(e);n.fillStyle=`#16200f`,n.fillRect(0,0,256,256);for(let e=0;e<2600;e++){let e=40+r()*40;n.fillStyle=`rgb(${e*.5},${e+20},${e*.3})`,n.fillRect(r()*256,r()*256,1.5,3+r()*4)}return gd(n,256,256,r,24,`40,28,12`,.35,50),hd(n,256,256,20,e),vd(t)}function kd({base:e=`#3a3a38`,seed:t=31,tint:n=`30,35,30`}){let r=md(256),i=r.getContext(`2d`),a=ud(t);i.fillStyle=e,i.fillRect(0,0,256,256),gd(i,256,256,a,36,n,.4,70),_d(i,256,256,a,14,`10,10,10`,.35),i.strokeStyle=`rgba(0,0,0,.4)`,i.lineWidth=1.2;for(let e=0;e<6;e++){i.beginPath();let e=a()*256,t=a()*256;i.moveTo(e,t);for(let n=0;n<6;n++)e+=(a()-.5)*40,t+=a()*30,i.lineTo(e,t);i.stroke()}return hd(i,256,256,34,t),vd(r)}function Ad({base:e=`#5a5d5f`,seed:t=37,rust:n=!0}){let r=md(256),i=r.getContext(`2d`),a=ud(t);i.fillStyle=e,i.fillRect(0,0,256,256);for(let e=0;e<256;e+=4)i.fillStyle=`rgba(255,255,255,${a()*.05})`,i.fillRect(0,e,256,2);return n&&(gd(i,256,256,a,40,`110,50,15`,.5,40),_d(i,256,256,a,10,`90,40,10`,.5)),hd(i,256,256,30,t),vd(r)}function jd({base:e=`#3c2616`,seed:t=41}){let n=md(128,256),r=n.getContext(`2d`),i=ud(t);r.fillStyle=e,r.fillRect(0,0,128,256);for(let e=0;e<40;e++){r.strokeStyle=`rgba(0,0,0,${i()*.25})`,r.beginPath();let e=i()*128;r.moveTo(e,0),r.lineTo(e+i()*6-3,256),r.stroke()}return r.strokeStyle=`rgba(0,0,0,.55)`,r.lineWidth=4,r.strokeRect(14,14,100,93.52),r.strokeRect(14,128,100,100),r.strokeStyle=`rgba(255,220,160,.08)`,r.lineWidth=2,r.strokeRect(18,18,92,85.52),r.strokeRect(18,132,92,92),gd(r,128,256,i,8,`0,0,0`,.3,30),hd(r,128,256,24,t),vd(n)}function Md({seed:e=43}){let t=md(256,256),n=t.getContext(`2d`),r=ud(e);n.fillStyle=`#1a0f08`,n.fillRect(0,0,256,256);for(let e=0;e<4;e++){let t=3;for(;t<248;){let i=8+r()*12,a=64*(.6+r()*.32);n.fillStyle=`hsl(${r()*360},${20+r()*40}%,${14+r()*22}%)`,n.fillRect(t,(e+1)*64-a-4,i,a),n.fillStyle=`rgba(200,170,90,.55)`,n.fillRect(t+1,(e+1)*64-a+6,i-2,2),t+=i+.5,r()<.06&&(t+=14)}n.fillStyle=`#3a2412`,n.fillRect(0,(e+1)*64-4,256,5)}return gd(n,256,256,r,14,`0,0,0`,.4,50),hd(n,256,256,20,e),vd(t)}function Nd(e=47){let t=md(128),n=t.getContext(`2d`),r=ud(e);n.clearRect(0,0,128,128);for(let e=0;e<14;e++){let e=r()*Math.PI*2,t=r()*34,i=8+r()*22,a=64+Math.cos(e)*t,o=64+Math.sin(e)*t,s=n.createRadialGradient(a,o,0,a,o,i);s.addColorStop(0,`rgba(90,6,6,0.95)`),s.addColorStop(.7,`rgba(60,4,4,0.8)`),s.addColorStop(1,`rgba(40,2,2,0)`),n.fillStyle=s,n.fillRect(a-i,o-i,i*2,i*2)}return vd(t,!1)}function Pd(e=53,t=0){let n=md(128,160),r=n.getContext(`2d`),i=ud(e),a=r.createLinearGradient(0,0,0,160),o=[[`#1b2a2a`,`#0b0f0f`],[`#2a2318`,`#0d0b07`],[`#2a1a1e`,`#0e0809`],[`#1a2030`,`#080a10`]][t%4];return a.addColorStop(0,o[0]),a.addColorStop(1,o[1]),r.fillStyle=a,r.fillRect(0,0,128,160),r.fillStyle=`rgba(0,0,0,.65)`,r.beginPath(),r.ellipse(64,60,20,26,0,0,7),r.fill(),r.fillRect(38,84,52,80),r.fillStyle=`rgba(200,190,160,.5)`,r.beginPath(),r.ellipse(64,56,14,18,0,0,7),r.fill(),r.fillStyle=`rgba(0,0,0,.8)`,r.fillRect(56,52,4,4),r.fillRect(68,52,4,4),gd(r,128,160,i,8,`0,0,0`,.5,40),hd(r,128,160,26,e),vd(n,!1)}function Fd(){let e=2048,t=1024,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=ud(77),a=r.createLinearGradient(0,0,0,t);a.addColorStop(0,`#01020a`),a.addColorStop(.45,`#050a1a`),a.addColorStop(.5,`#0b1428`),a.addColorStop(1,`#10182a`),r.fillStyle=a,r.fillRect(0,0,e,t);for(let n=0;n<90;n++){let n=i()*e,a=t*(.12+i()*.3),o=60+i()*140,s=r.createRadialGradient(n,a,0,n,a,o);s.addColorStop(0,`rgba(60,70,110,.07)`),s.addColorStop(1,`rgba(60,70,110,0)`),r.fillStyle=s,r.fillRect(n-o,a-o,o*2,o*2)}for(let n=0;n<1800;n++){let n=i(),a=i()*e,o=i()*t*.48;r.fillStyle=`rgba(255,255,${230+Math.floor(i()*25)},${.15+n*n*.8})`;let s=n>.97?2:1;r.fillRect(a,o,s,s)}for(let n=0;n<26;n++){let n=i()*e,a=t*(.3+i()*.2),o=80+i()*160,s=r.createRadialGradient(n,a,0,n,a,o);s.addColorStop(0,`rgba(24,30,48,.5)`),s.addColorStop(1,`rgba(24,30,48,0)`),r.fillStyle=s,r.fillRect(n-o,a-o*.5,o*2,o)}let o=new ji(n);return o.colorSpace=ze,o.anisotropy=4,o}function Id({seed:e=59}){let t=md(256),n=t.getContext(`2d`),r=ud(e);return n.fillStyle=`#2a241d`,n.fillRect(0,0,256,256),gd(n,256,256,r,30,`8,6,3`,.45,70),n.fillStyle=`rgba(0,0,0,.35)`,n.fillRect(0,0,256,6),n.fillRect(0,250,256,6),hd(n,256,256,24,e),vd(t)}var Ld={wall_green:()=>yd({base:`#26382d`,stripe:`#2d4235`,motif:`#3d5646`,dado:`#2c1c11`,seed:1}),wall_burgundy:()=>yd({base:`#401a1d`,stripe:`#4b2024`,motif:`#66302f`,dado:`#26150e`,seed:2}),wall_cream:()=>yd({base:`#6d6450`,stripe:`#756b55`,motif:`#867b62`,dado:`#2b1b10`,seed:3}),wall_blue:()=>yd({base:`#1d2b3b`,stripe:`#233446`,motif:`#34495e`,dado:`#1f130c`,seed:4}),wall_upper:()=>yd({base:`#2b3a30`,stripe:`#31453a`,motif:`#41594a`,dado:`#2b3a30`,seed:5,plain:!1,damask:!0}),wall_tile:()=>Cd({c1:`#aeb2a6`,c2:`#a0a498`,n:8,seed:6,grout:`#3b3c36`,stain:.5}),wall_plaster:()=>bd({base:`#6a6354`,seed:7,dark:.45}),wall_stone:()=>wd({base:`#4a4a48`,seed:8,moss:!0}),wall_brick:()=>Td({base:`#52291f`,seed:9}),wall_concrete:()=>kd({base:`#3b3d3b`,seed:10}),wall_facade:()=>wd({base:`#6b5f50`,seed:11,bw:96,bh:48,mortar:`#2c2620`,size:256,moss:!0}),floor_wood:()=>xd({base:`#4b3322`,seed:12}),floor_wood_dark:()=>xd({base:`#2f2016`,seed:13,plank:48}),floor_marble:()=>Sd({seed:14}),floor_tile:()=>Cd({c1:`#c9c7bc`,c2:`#2b2b2b`,n:4,seed:15,grout:`#3b3a34`,stain:.45}),floor_stone:()=>wd({base:`#3f3f3d`,seed:16,bw:128,bh:128,mortar:`#161614`,moss:!0}),floor_concrete:()=>kd({base:`#34363a`,seed:17,tint:`10,25,30`}),floor_carpet:()=>Ed({base:`#4d1313`,seed:18}),floor_carpet_green:()=>Ed({base:`#14382a`,accent:`#b0a060`,seed:19}),floor_cobble:()=>Dd({seed:20}),floor_grass:()=>Od({seed:21}),floor_morgue:()=>Cd({c1:`#a9b0ac`,c2:`#9ca39f`,n:4,seed:22,grout:`#40443f`,stain:.6}),ceil_plaster:()=>Id({seed:23}),ceil_concrete:()=>kd({base:`#26282a`,seed:24}),door:()=>jd({base:`#3c2616`,seed:25}),door_metal:()=>Ad({base:`#4b5558`,seed:26}),metal:()=>Ad({base:`#55595b`,seed:27}),metal_rust:()=>Ad({base:`#5a4a3c`,seed:28}),bookshelf:()=>Md({}),wood:()=>jd({base:`#4a301c`,seed:29}),wood_dark:()=>jd({base:`#2a190e`,seed:30}),blood:()=>Nd(),painting0:()=>Pd(61,0),painting1:()=>Pd(62,1),painting2:()=>Pd(63,2),painting3:()=>Pd(64,3),sky:()=>Fd()};function Rd(e){if(!fd.has(e)){if(!Ld[e])throw Error(`Textura desconhecida: `+e);fd.set(e,Ld[e]())}return fd.get(e)}var zd=new Map;function Bd(e,t={}){let n=e+JSON.stringify(t);if(zd.has(n))return zd.get(n);let r=Rd(e),i=new vo({map:r,bumpMap:t.noBump?null:r,bumpScale:t.bump??.8,roughness:t.roughness??.92,metalness:t.metalness??0,color:t.color??0xffffff,emissive:t.emissive??0,side:t.side??0,transparent:!!t.transparent});return zd.set(n,i),i}var Vd=new Map;function Y(e,t={}){let n=e+JSON.stringify(t);return Vd.has(n)||Vd.set(n,new vo({color:e,roughness:t.roughness??.85,metalness:t.metalness??0,emissive:t.emissive??0,emissiveIntensity:t.ei??1,transparent:t.opacity!==void 0&&t.opacity<1,opacity:t.opacity??1,flatShading:t.flat??!1,side:t.side??0})),Vd.get(n)}var Hd=new V;function Ud(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Hd.copy(t),Hd[r]=0,Hd.normalize();let l=.5*o/(o+s),u=1-Hd.angleTo(e)/c;return Math.sign(Hd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Wd=class e extends Fi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Ud(m,c,`z`,`y`,i,n),f[a+1]=1-Ud(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Ud(m,c,`z`,`y`,i,n),f[a+1]=1-Ud(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Ud(m,c,`x`,`z`,i,e),f[a+1]=Ud(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Ud(m,c,`x`,`z`,i,e),f[a+1]=1-Ud(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Ud(m,c,`x`,`y`,i,e),f[a+1]=1-Ud(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Ud(m,c,`x`,`y`,i,e),f[a+1]=1-Ud(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Gd=new Map;function Kd(e,t,n){let r=e+`,`+t+`,`+n;if(!Gd.has(r)){let i=Math.min(e,t,n),a=Math.min(i*.46,.06),o;o=a<.012||i<.04?new Fi(e,t,n):new Wd(e,t,n,1,a),Gd.set(r,o)}return Gd.get(r)}function X(e,t,n,r,i=0,a=0,o=0,s=!0){let c=new W(Kd(e,t,n),r);return c.position.set(i,a,o),c.castShadow=s,c}function qd(e=0,t=0,n=0){let r=new fn;return r.position.set(e,t,n),r}function Jd(e={}){let t=e.scale??1,n=Y(e.skin??`#c9a98b`,{roughness:.8}),r=Y(e.shirt??`#3a4a5a`),i=Y(e.pants??`#2a2a30`),a=Y(e.shoe??`#18120e`),o=Y(e.hair??`#1a120c`),s=Y(`#5a0a0a`,{roughness:.4}),c=qd(),l=qd(0,1.02,0);c.add(l),l.add(X(.34,.2,.2,i,0,0,0));let u=qd(0,.08,0);l.add(u);let d=X(.4,.5,.22,r,0,.26,0);u.add(d),e.jacket&&(u.add(X(.43,.3,.24,Y(e.jacket),0,.14,0)),u.add(X(.1,.12,.06,Y(e.jacket),0,.5,-.1))),u.add(X(.1,.07,.1,n,0,.53,0));let f=qd(0,.54,0);u.add(f),f.add(X(.2,.24,.22,n,0,.11,0)),f.add(X(.205,.08,.225,o,0,.225,-.005)),f.add(X(.207,.2,.05,o,0,.13,-.095)),e.longHair&&f.add(X(.21,.3,.08,o,0,.08,-.1)),e.ponytail&&f.add(X(.06,.22,.06,o,0,.05,-.15));let p=e.eyeColor?Y(e.eyeColor,{emissive:e.eyeColor,ei:1.2}):Y(`#d9d4c0`,{roughness:.5});f.add(X(.035,.03,.02,p,-.05,.13,.112,!1)),f.add(X(.035,.03,.02,p,.05,.13,.112,!1)),e.mouth&&f.add(X(.1,.03,.02,s,0,.04,.112,!1));let m=t=>{let i=qd(t*.26,.46,0);u.add(i);let a=e.shortSleeve?n:e.sleeve?Y(e.sleeve):r;i.add(X(.11,.3,.11,e.jacket?Y(e.jacket):a,0,-.14,0));let o=qd(0,-.29,0);i.add(o),o.add(X(.095,.28,.095,e.jacket?Y(e.jacket):e.longArms?a:n,0,-.14,0));let s=X(.09,.09,.09,n,0,-.31,0);return o.add(s),{sh:i,el:o,hand:s}},h=m(-1),g=m(1),_=t=>{let r=qd(t*.1,-.08,0);l.add(r),r.add(X(.15,.45,.16,i,0,-.22,0));let o=qd(0,-.44,0);return r.add(o),o.add(X(.13,.44,.14,e.shinSkin?n:i,0,-.22,0)),o.add(X(.14,.08,.27,a,0,-.45,.05)),{hp:r,kn:o}},v=_(-1),y={hips:l,spine:u,head:f,armL:h,armR:g,legL:v,legR:_(1),chest:d};if(e.gore){let t=ud(e.seed??1),n=(e,t,n,r,i,a,o=u)=>o.add(X(r,i,a,s,e,t,n,!1));if(n(-.08,.3,.115,.16,.2,.02),n(.1,.15,.115,.1,.12,.02),t()<.6&&n(0,.1,0,.3,.14,.24),f.add(X(.12,.08,.02,s,.03,.17,.112,!1)),t()<.5){let e=Y(`#cfc5a8`);for(let t=0;t<3;t++)u.add(X(.2,.025,.02,e,.04,.2+t*.06,.118,!1))}for(let e=0;e<3;e++){let n=X(.08,.22+t()*.12,.02,r,-.12+e*.12,0,.12,!1);u.add(n)}g.el.add(X(.1,.08,.1,s,0,-.1,0,!1)),v.kn.add(X(.14,.12,.15,s,0,-.1,0,!1))}return c.scale.setScalar(t),{root:c,parts:y,scale:t}}function Yd(){let e=new fn,t=Y(`#1b1c1e`,{metalness:.6,roughness:.35});e.add(X(.05,.06,.2,t,0,0,.1,!1)),e.add(X(.04,.09,.05,Y(`#2a2018`),0,-.07,.03,!1));let n=new dn;n.position.set(0,0,.22),e.add(n),e.userData.muzzle=n,e.rotation.x=Math.PI/2;let r=new fn;return r.add(e),r.userData.muzzle=n,r}function Xd(){let e=new fn,t=Y(`#1b1c1e`,{metalness:.6,roughness:.35}),n=Y(`#4a2e1a`);e.add(X(.045,.045,.62,t,0,0,.3,!1)),e.add(X(.05,.05,.28,n,0,-.03,.22,!1)),e.add(X(.05,.1,.2,n,0,-.04,-.12,!1));let r=new dn;r.position.set(0,0,.62),e.add(r),e.rotation.x=Math.PI/2;let i=new fn;return i.add(e),i.userData.muzzle=r,i}function Zd(){let e=new fn,t=Y(`#1b1c1e`,{metalness:.6,roughness:.35}),n=Y(`#2c2f33`,{metalness:.4,roughness:.5});e.add(X(.055,.075,.36,t,0,0,.18,!1)),e.add(X(.035,.035,.2,t,0,.01,.46,!1)),e.add(X(.036,.15,.05,n,0,-.1,.24,!1)),e.add(X(.045,.1,.045,n,0,-.08,.07,!1)),e.add(X(.04,.05,.16,n,0,0,-.1,!1)),e.add(X(.012,.025,.03,t,0,.05,.4,!1));let r=new dn;r.position.set(0,.01,.6),e.add(r),e.rotation.x=Math.PI/2;let i=new fn;return i.add(e),i.userData.muzzle=r,i}function Qd(){let e=new fn,t=Y(`#aeb4ba`,{metalness:.9,roughness:.22}),n=Y(`#3a2214`,{roughness:.5}),r=Y(`#1b1c1e`,{metalness:.6,roughness:.35});e.add(X(.055,.07,.2,t,0,0,.1,!1)),e.add(X(.04,.045,.3,t,0,.012,.3,!1));let i=new W(new Li(.036,.036,.07,8),r);i.rotation.x=Math.PI/2,i.position.set(0,0,.12),e.add(i),e.add(X(.045,.11,.05,n,0,-.085,0,!1)),e.add(X(.012,.025,.02,r,0,.05,.44,!1));let a=new dn;a.position.set(0,.012,.47),e.add(a),e.rotation.x=Math.PI/2;let o=new fn;return o.add(e),o.userData.muzzle=a,o}function $d(){let e=new fn,t=Y(`#aeb4ba`,{metalness:.8,roughness:.25}),n=Y(`#2a1a12`);e.add(X(.03,.1,.035,n,0,0,0,!1)),e.add(X(.07,.015,.05,Y(`#1b1c1e`,{metalness:.6}),0,.055,0,!1)),e.add(X(.012,.2,.04,t,0,.16,0,!1));let r=X(.012,.05,.02,t,0,.275,-.008,!1);r.rotation.x=.5,e.add(r),e.rotation.x=Math.PI/2;let i=new fn;return i.add(e),i}function ef(){let e=Jd({skin:`#d4a98a`,jacket:`#2e3d44`,shirt:`#7a2e2e`,pants:`#2a3548`,shoe:`#1b1410`,hair:`#1c120c`,ponytail:!0,sleeve:`#2e3d44`});e.root.traverse(e=>{e.isMesh&&(e.castShadow=!0)});let t=Yd(),n=Xd(),r=e.parts.armR.el;t.position.set(0,-.33,0),n.position.set(0,-.3,0),r.add(t),r.add(n),e.pistol=t,e.shotgun=n,n.visible=!1;let i=$d();i.position.set(0,-.33,0),r.add(i),e.knife=i,i.visible=!1;let a=Zd();a.position.set(0,-.3,0),r.add(a),e.smg=a,a.visible=!1;let o=Qd();return o.position.set(0,-.33,0),r.add(o),e.magnum=o,o.visible=!1,e.parts.hips.add(X(.06,.14,.08,Y(`#2a1a10`),.19,-.06,0,!1)),e}var tf=[{skin:`#8f9a7e`,shirt:`#4b5560`,pants:`#2c2b2a`,hair:`#2a2a22`},{skin:`#a3a58d`,shirt:`#6b5a48`,pants:`#1f2430`,hair:`#554a3a`},{skin:`#87907a`,shirt:`#7a7a72`,pants:`#3a3834`,hair:`#111111`},{skin:`#9c9f88`,shirt:`#2f3d2f`,pants:`#2a2622`,hair:`#33291f`},{skin:`#8a8f80`,shirt:`#7b3a3a`,pants:`#242428`,hair:`#1a1410`,longHair:!0},{skin:`#a1a08a`,shirt:`#78756b`,pants:`#3b3b3b`,hair:`#101010`}];function nf(e=null,t=1,n=1){let r=Jd({...e==null?ad(tf):tf[e%tf.length],scale:t,gore:!0,mouth:!0,eyeColor:`#c9c36a`,shortSleeve:Math.random()<.5,shinSkin:Math.random()<.3,seed:n});return r.root.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),r}function rf(){let e=Jd({skin:`#7d8672`,shirt:`#2b2f36`,pants:`#1c1c1e`,hair:`#0c0c0c`,scale:1.28,gore:!0,mouth:!0,eyeColor:`#e0a030`,jacket:`#25282e`,seed:77});return e.parts.armL.sh.scale.set(1.25,1.05,1.25),e.parts.armR.sh.scale.set(1.25,1.05,1.25),e.parts.chest.scale.set(1.3,1.1,1.2),e.root.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e}function af(){let e=Jd({skin:`#6d7365`,shirt:`#1b1b1d`,pants:`#17171a`,hair:`#0a0a0a`,scale:1.55,gore:!0,mouth:!1,eyeColor:`#ff4a22`,jacket:`#2b1f17`,seed:91}),t=e.parts,n=Y(`#0f0f11`,{roughness:.9}),r=Y(`#3b2417`,{roughness:.8}),i=Y(`#8c9298`,{metalness:.85,roughness:.3}),a=Y(`#5a2a14`,{roughness:.6,metalness:.4});t.head.add(X(.27,.32,.29,n,0,.12,0)),t.head.add(X(.06,.028,.02,Y(`#ff4a22`,{emissive:`#ff3a10`,ei:2.2}),-.05,.14,.15,!1)),t.head.add(X(.06,.028,.02,Y(`#ff4a22`,{emissive:`#ff3a10`,ei:2.2}),.05,.14,.15,!1)),t.spine.add(X(.44,.62,.06,r,0,.12,.14)),t.spine.add(X(.46,.06,.26,Y(`#241710`),0,.02,0,!1)),t.spine.add(X(.07,.6,.27,Y(`#241710`),-.13,.28,0,!1)),t.spine.add(X(.07,.6,.27,Y(`#241710`),.13,.28,0,!1));for(let e of[-1,1])t[e<0?`armL`:`armR`].sh.add(X(.2,.07,.2,i,0,.02,0)),t[e<0?`armL`:`armR`].sh.add(X(.05,.14,.05,i,0,.1,0,!1));t.armL.sh.scale.set(1.25,1.05,1.25),t.armR.sh.scale.set(1.35,1.1,1.35),t.chest.scale.set(1.3,1.1,1.25);let o=new fn;o.add(X(.05,.34,.05,Y(`#2a1a10`),0,-.38,0,!1)),o.add(X(.035,.5,.3,i,0,-.78,.1,!1)),o.add(X(.045,.06,.32,a,0,-.55,.1,!1)),t.armR.el.add(o);for(let e=0;e<3;e++)t.hips.add(X(.03,.18+e*.04,.03,i,-.16+e*.1,-.12,.13,!1));return e.root.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e}function of(){let e=nf(2,.92,9);return e.parts.hips.position.y=.3,e.parts.hips.rotation.x=1.42,e.parts.head.rotation.x=-1,e}function sf(){let e=qd(),t=Y(`#2a211c`,{roughness:.95}),n=Y(`#5a1a14`,{roughness:.5}),r=Y(`#ff3010`,{emissive:`#ff2000`,ei:2}),i=qd(0,.62,0);e.add(i),i.add(X(.3,.32,.55,t,0,0,.18)),i.add(X(.26,.26,.42,t,0,-.01,-.22)),i.add(X(.12,.2,.2,n,.09,.08,0,!1));for(let e=0;e<3;e++)i.add(X(.31,.02,.03,Y(`#cfc5a8`),0,.02-e*.06,.2+e*.05,!1));let a=qd(0,.1,.42);i.add(a),a.rotation.x=-.35,a.add(X(.18,.18,.26,t,0,0,.08));let o=qd(0,.04,.22);a.add(o),o.add(X(.2,.2,.24,t,0,0,.05));let s=qd(0,-.05,.14);o.add(s),s.add(X(.13,.05,.2,n,0,0,.08)),o.add(X(.13,.07,.2,t,0,-.01,.2)),o.add(X(.04,.05,.03,r,-.07,.07,.16,!1)),o.add(X(.04,.05,.03,r,.07,.07,.16,!1)),o.add(X(.06,.1,.04,t,-.09,.14,0,!1)),o.add(X(.06,.1,.04,t,.09,.14,0,!1));let c=qd(0,.1,-.42);i.add(c),c.rotation.x=.6,c.add(X(.05,.05,.3,t,0,0,-.14,!1));let l=(e,n)=>{let r=qd(e,-.1,n);i.add(r),r.add(X(.09,.26,.11,t,0,-.12,0));let a=qd(0,-.26,0);return r.add(a),a.add(X(.07,.28,.08,t,0,-.13,0)),a.add(X(.09,.05,.14,t,0,-.27,.03,!1)),{up:r,lo:a}},u=[l(-.12,.35),l(.12,.35),l(-.12,-.3),l(.12,-.3)];return e.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),{root:e,parts:{body:i,neck:a,head:o,jaw:s,tail:c,legs:u}}}function cf(){let e=Jd({skin:`#6b5a58`,shirt:`#2a2020`,pants:`#1a1618`,hair:`#0a0a0a`,scale:1.75,gore:!1,eyeColor:`#ff5a1a`,mouth:!0,shortSleeve:!0,shinSkin:!0,seed:5}),t=e.parts,n=Y(`#4a0c0c`,{roughness:.4}),r=Y(`#cdbfa0`);t.spine.rotation.x=.28,t.head.rotation.x=.1,t.armR.sh.scale.set(2,1.35,2),t.armR.el.scale.set(1,1,1),t.armR.hand.scale.set(1.9,1.8,1.9),t.armL.sh.scale.set(1.1,1.1,1.1);for(let e=0;e<6;e++){let n=X(.05,.2+e%3*.06,.05,r,(e%2-.5)*.18,.12+e*.07,-.14,!0);n.rotation.x=-.5,t.spine.add(n)}t.armR.sh.add(X(.2,.12,.2,r,0,.04,0));let i=new vo({color:0xff6a1a,emissive:0xff5010,emissiveIntensity:2.2,roughness:.4}),a=new W(new no(.13,1),i);a.position.set(0,.26,.14),t.spine.add(a);let o=new W(new no(.1,1),i);o.position.set(-.1,.2,-.14),t.spine.add(o),t.spine.add(X(.22,.2,.04,n,0,.26,.12,!1));for(let e=0;e<5;e++){let e=new W(new no(.06+Math.random()*.06,0),n);e.position.set(J(-.2,.2),J(.05,.5),J(-.12,.12)+(Math.random()<.5?.12:-.12)),t.spine.add(e)}t.armR.hand.visible=!1,t.armR.el.add(X(.07,.16,.07,r,0,-.33,0,!1),X(.12,.07,.12,n,0,-.29,0,!1));let s=Y(`#7a2626`,{roughness:.35}),c=Y(`#4a1212`,{roughness:.4}),l=Y(`#3a2a55`,{roughness:.5}),u=Y(`#b9726a`,{roughness:.3}),d=Y(`#d8cdb0`,{roughness:.5}),f=ud(23),p=(e,t,n,r)=>(e.rotation.set(t,n,r),e),m=(e,t)=>{let{sh:i,el:a}=e;i.add(X(.15,.17,.15,s,0,-.1,0));for(let e of[-1,1])i.add(p(X(.035,.24,.035,c,e*.07,-.13,.05),.08,0,e*.12)),i.add(p(X(.03,.2,.03,u,e*.06,-.12,-.065),-.05,0,-e*.1));i.add(X(.12,.07,.025,c,0,-.2,.062));for(let e=0;e<5;e++){let e=X(.014,.14+f()*.1,.014,l,(f()-.5)*.14,-.1-f()*.08,.07*(f()<.5?1:-1));e.rotation.z=(f()-.5)*.7,i.add(e)}for(let e=0;e<3;e++)i.add(p(X(.035,.13-e*.02,.035,r,(e-1)*.06,.08-e*.012,-.04-e*.012),-.7,0,(e-1)*.5));a.add(X(.125,.18,.125,s,0,-.12,0));for(let e=0;e<4;e++){let t=X(.012,.16+f()*.08,.012,l,(f()-.5)*.1,-.13,.065*(e%2?1:-1));t.rotation.z=(f()-.5)*.6,a.add(t)}for(let e=0;e<3;e++)a.add(p(X(.03,.12,.03,r,.06+f()*.01,-.07-e*.065,-.03),.3,0,-1));if(a.add(X(.14,.03,.14,c,0,-.02,0)),a.add(X(.12,.025,.12,c,0,-.27,0)),t){for(let e=0;e<4;e++)a.add(p(X(.035,.14+f()*.09,.035,r,(f()-.5)*.09,-.34,(f()-.5)*.09),(f()-.5)*.7,0,(f()-.5)*.7));for(let e=0;e<7;e++){let t=e/7*Math.PI*2;a.add(p(X(.026,.12+f()*.1,.026,e%2?s:u,Math.cos(t)*.07,-.33,Math.sin(t)*.07),Math.sin(t)*.5,0,-Math.cos(t)*.5))}a.add(X(.14,.05,.14,n,0,-.29,0));return}e.hand.visible=!1;let o=new fn;o.position.set(0,-.31,0),a.add(o),o.add(X(.13,.11,.06,h,0,-.04,0)),o.add(X(.1,.03,.055,c,0,.005,0));for(let e=0;e<4;e++){let t=(e-1.5)*.034,n=.1-Math.abs(e-1.5)*.012,r=qd(t,-.09,0);o.add(r),r.rotation.x=.35,r.add(X(.026,n,.026,h,0,-n/2,0));let i=qd(0,-n,0);r.add(i),i.rotation.x=.7,i.add(X(.022,n*.85,.022,h,0,-n*.42,0)),i.add(p(X(.012,.06,.012,d,0,-n*.85-.02,.005),.4,0,0))}let m=qd(-.07,-.05,.01);o.add(m),m.rotation.z=.7,m.rotation.x=.3,m.add(X(.03,.08,.03,h,0,-.04,0)),m.add(p(X(.012,.05,.012,d,0,-.095,0),.3,0,0)),e.hand=o},h=Y(`#54413f`,{roughness:.7});t.armL.sh.scale.set(1.45,1.1,1.45),m(t.armL,!1),t.armL.hand.scale.setScalar(1.7),m(t.armR,!0);let g=new fn,_=Y(`#8a2f2f`,{roughness:.32}),v=Y(`#4e1414`,{roughness:.4}),y=Y(`#b0524a`,{roughness:.3}),b=Y(`#7d8a6a`,{roughness:.8}),x=[Y(`#3a4a5a`),Y(`#5a3a2a`),Y(`#2a3a2a`)],S=ud(11),C=(e,t,n,r,i)=>{let a=new W(new no(r,1),i);a.position.set(e,t,n),g.add(a)};C(0,-.75,0,.52,_);for(let e=0;e<14;e++){let t=S()*Math.PI*2,n=(S()-.5)*2.2,r=.46;C(Math.cos(t)*Math.cos(n)*r,-.75+Math.sin(n)*r,Math.sin(t)*Math.cos(n)*r,.16+S()*.16,[_,v,y][e%3])}for(let e=0;e<9;e++){let t=S()*Math.PI*2,n=(S()-.4)*2,r=Math.cos(n),i=Math.cos(t)*r,a=Math.sin(n),o=Math.sin(t)*r,s=new fn;s.position.set(i*.42,-.75+a*.42,o*.42);let c=.34+S()*.2;s.add(X(.11,c,.11,e%3==0?x[e%3]:b,0,c*.5,0,!1)),s.add(X(.1,.1,.12,b,0,c+.04,0,!1)),s.lookAt(s.position.x+i,s.position.y+a,s.position.z+o),s.rotateX(Math.PI/2),g.add(s)}for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.5,n=new fn;n.position.set(Math.cos(t)*.56,-.75+(e%2?.18:-.18),Math.sin(t)*.56),n.add(X(.2,.24,.12,b,0,0,0,!1),X(.04,.035,.02,Y(`#d9d46a`,{emissive:`#c9c36a`,ei:1}),-.05,.04,.065,!1),X(.04,.035,.02,Y(`#d9d46a`,{emissive:`#c9c36a`,ei:1}),.05,.04,.065,!1),X(.1,.05,.02,Y(`#3a0808`),0,-.06,.065,!1)),n.lookAt(n.position.x*2,n.position.y,n.position.z*2),g.add(n)}return g.name=`hammer`,g.position.set(0,-.62,0),g.scale.set(.5,.74,.5),t.armR.el.add(g),e.hammer=g,e.hammerBase=new V(.5,.74,.5),e.core=a,e.core2=o,e.coreMat=i,e.root.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),e}var Z=()=>new fn,lf=`#4a2e1a`,uf=`#2c1a0f`,df=`#6a4529`,ff=(e=lf)=>Y(e,{roughness:.7});function pf(e,t,n,r,i=0,a=0,o=0,s=10,c=!0){let l=new W(new Li(e,t,n,s),r);return l.position.set(i,a,o),l.castShadow=c,l}function mf(e,t,n=0,r=0,i=0,a=10){let o=new W(new ao(e,a,a-2),t);return o.position.set(n,r,i),o.castShadow=!0,o}var hf={table({w:e=2.4,d:t=1.1,h:n=.78,color:r=lf,cloth:i=null}={}){let a=Z(),o=ff(r);a.add(X(e,.06,t,o,0,n,0)),i&&a.add(X(e+.02,.012,t*.7,Y(i),0,n+.035,0,!1));for(let r of[-1,1])for(let i of[-1,1])a.add(X(.09,n,.09,o,r*(e/2-.1),n/2,i*(t/2-.1)));return{g:a,col:[{w:e,d:t}]}},chair({color:e=lf}={}){let t=Z(),n=ff(e);t.add(X(.46,.05,.46,n,0,.46,0)),t.add(X(.46,.55,.05,n,0,.75,-.21));for(let e of[-1,1])for(let r of[-1,1])t.add(X(.05,.46,.05,n,e*.2,.23,r*.2));return{g:t,col:[{w:.45,d:.45}]}},sofa({color:e=`#4a1d22`,w:t=2.2}={}){let n=Z(),r=Y(e,{roughness:.95});return n.add(X(t,.4,.9,r,0,.3,0)),n.add(X(t,.55,.22,r,0,.7,-.35)),n.add(X(.22,.5,.9,r,-t/2+.11,.55,0)),n.add(X(.22,.5,.9,r,t/2-.11,.55,0)),n.add(X(t,.1,.1,ff(uf),0,.05,.4,!1)),{g:n,col:[{w:t,d:.9}]}},bookshelf({w:e=2,h:t=2.6,d:n=.4}={}){let r=Z(),i=ff(uf);r.add(X(e,t,.1,i,0,t/2,-n/2+.05)),r.add(X(.06,t,n,i,-e/2+.03,t/2,0)),r.add(X(.06,t,n,i,e/2-.03,t/2,0)),r.add(X(e,.06,n,i,0,t,0)),r.add(X(e,.06,n,i,0,.03,0));let a=Bd(`bookshelf`,{noBump:!0,roughness:.9}),o=new W(new io(e-.12,t-.1),a);o.position.set(0,t/2,-n/2+.13),o.material.map.repeat.set(1,1),r.add(o);for(let a=1;a<4;a++)r.add(X(e-.1,.03,n-.08,i,0,t/4*a,.02,!1));return{g:r,col:[{w:e,d:n}]}},bed({color:e=`#6a6a58`}={}){let t=Z();return t.add(X(1.5,.35,2.1,ff(uf),0,.28,0)),t.add(X(1.4,.2,1.95,Y(e,{roughness:1}),0,.52,.02)),t.add(X(1.5,1,.08,ff(uf),0,.7,-1.04)),t.add(X(.6,.12,.35,Y(`#c8c2b0`),-.35,.68,-.8,!1)),t.add(X(.6,.12,.35,Y(`#c8c2b0`),.35,.68,-.8,!1)),t.add(X(.5,.01,.6,Y(`#4a0a0a`),.2,.63,.2,!1)),{g:t,col:[{w:1.5,d:2.1}]}},desk({w:e=1.8,d:t=.8}={}){let n=Z(),r=ff(`#3a2314`);return n.add(X(e,.06,t,r,0,.76,0)),n.add(X(.5,.7,t-.05,r,-e/2+.3,.38,0)),n.add(X(.06,.7,t-.05,r,e/2-.08,.38,0)),n.add(X(e-.5,.02,.01,Y(`#1a2a1a`),.1,.8,.05,!1)),{g:n,col:[{w:e,d:t}]}},cabinet({w:e=1.4,h:t=1.9,d:n=.55,color:r=uf}={}){let i=Z(),a=ff(r);return i.add(X(e,t,n,a,0,t/2,0)),i.add(X(.02,t-.2,.02,Y(`#1a1008`),0,t/2,n/2+.005,!1)),i.add(X(.05,.12,.04,Y(`#a88a40`,{metalness:.7}),-.08,t/2,n/2+.02,!1)),i.add(X(.05,.12,.04,Y(`#a88a40`,{metalness:.7}),.08,t/2,n/2+.02,!1)),i.add(X(e+.06,.06,n+.06,a,0,t,0,!1)),{g:i,col:[{w:e,d:n}]}},sideboard({w:e=2}={}){let t=Z(),n=ff(uf);return t.add(X(e,.9,.5,n,0,.45,0)),t.add(X(e+.05,.05,.55,ff(df),0,.92,0)),{g:t,col:[{w:e,d:.5}]}},clock({stopped:e=!1}={}){let t=Z(),n=ff(`#3a2112`);t.add(X(.55,.3,.4,n,0,.15,0)),t.add(X(.4,1.4,.32,n,0,1,0)),t.add(X(.5,.5,.38,n,0,2,0)),t.add(X(.58,.08,.44,n,0,2.3,0));let r=new W(new Ii(.19,20),Y(`#d8d2bc`,{roughness:.6}));r.position.set(0,2,.2),t.add(r);let i=X(.015,.1,.01,Y(`#111`),0,0,0,!1),a=X(.012,.15,.01,Y(`#111`),0,0,0,!1),o=new fn;o.position.set(0,2,.205),i.position.y=.05,o.add(i),o.rotation.z=-.8819444444444445*Math.PI*2;let s=new fn;return s.position.set(0,2,.21),a.position.y=.075,s.add(a),s.rotation.z=-35/60*Math.PI*2,t.add(o),t.add(s),t.add(X(.22,.6,.02,Y(`#080808`),0,1,.17,!1)),t.add(X(.1,.1,.02,Y(`#a88a40`,{metalness:.7}),0,.7,.18,!1)),{g:t,col:[{w:.55,d:.4}]}},bathtub(){let e=Z(),t=Y(`#cfd2cc`,{roughness:.35});return e.add(X(.8,.5,1.8,t,0,.25,0)),e.add(X(.62,.02,1.62,Y(`#5a0a0a`,{roughness:.2}),0,.48,0,!1)),e.add(X(.8,.06,.1,Y(`#8a8a86`,{metalness:.7,roughness:.3}),0,.55,-.85,!1)),{g:e,col:[{w:.8,d:1.8}]}},piano(){let e=Z(),t=Y(`#0d0d0f`,{roughness:.3,metalness:.1});e.add(X(1.7,.9,.7,t,0,.7,0));for(let n of[-1,1])e.add(X(.08,.5,.08,t,n*.75,.25,.2));e.add(X(1.5,.04,.22,Y(`#e8e2d2`),0,.8,.42,!1));for(let t=0;t<14;t++)e.add(X(.03,.03,.12,Y(`#050505`),-.65+t*.1,.83,.4,!1));return e.add(X(1.7,.6,.06,t,0,1.4,-.28)),{g:e,col:[{w:1.7,d:.9}]}},counter({w:e=2}={}){let t=Z();return t.add(X(e,.88,.65,Y(`#6a6a62`,{roughness:.6}),0,.44,0)),t.add(X(e+.04,.05,.7,Y(`#b5b2a6`,{roughness:.4}),0,.9,0)),t.add(X(e*.4,.5,.02,Y(`#3a3a36`),-e*.2,.5,.33,!1)),{g:t,col:[{w:e,d:.65}]}},stove(){let e=Z();e.add(X(.9,.9,.7,Y(`#3a3c3d`,{metalness:.5,roughness:.4}),0,.45,0));for(let t of[-1,1])for(let n of[-1,1])e.add(pf(.13,.13,.02,Y(`#0a0a0a`),t*.2,.92,n*.15,12,!1));return e.add(X(.9,.5,.1,Y(`#2c2e2f`,{metalness:.5}),0,1.15,-.3)),{g:e,col:[{w:.9,d:.7}]}},sink(){let e=Z();return e.add(X(1.4,.88,.65,Y(`#6a6a62`),0,.44,0)),e.add(X(1.44,.05,.7,Y(`#a9a79b`,{metalness:.4,roughness:.4}),0,.9,0)),e.add(X(.5,.04,.4,Y(`#2a2d2e`),0,.915,0,!1)),e.add(pf(.02,.02,.3,Y(`#a0a0a0`,{metalness:.8}),0,1.05,-.2,6,!1)),{g:e,col:[{w:1.4,d:.65}]}},fridge(){let e=Z();return e.add(X(.9,1.9,.75,Y(`#a8aaa4`,{roughness:.5}),0,.95,0)),e.add(X(.03,.5,.04,Y(`#555`),.35,1.2,.4,!1)),e.add(X(.5,.4,.02,Y(`#5a0a0a`),-.05,1,.385,!1)),{g:e,col:[{w:.9,d:.75}]}},shelfMetal({w:e=1.8,h:t=2,d:n=.5}={}){let r=Z(),i=Y(`#4a4c4a`,{metalness:.5,roughness:.6});for(let a of[-1,1])for(let o of[-1,1])r.add(X(.04,t,.04,i,a*(e/2-.02),t/2,o*(n/2-.02)));for(let a=0;a<4;a++){let o=.15+a*(t-.2)/3;r.add(X(e,.03,n,i,0,o,0,!1));let s=ud(Math.floor(e*10+a*7));for(let t=0;t<4;t++)r.add(X(.2+s()*.2,.18+s()*.12,.2,Y([`#5a4a30`,`#3a4a3a`,`#4a3030`,`#555040`][Math.floor(s()*4)]),-e/2+.25+e/4.3*t,o+.12,0,!1))}return{g:r,col:[{w:e,d:n}]}},crate({s:e=.8}={}){let t=Z(),n=ff(`#5a4126`);t.add(X(e,e,e,n,0,e/2,0));for(let n of[.08,e-.08])t.add(X(e+.02,.06,e+.02,ff(uf),0,n,0,!1));return t.add(X(.06,e+.02,e+.02,ff(uf),0,e/2,0,!1)),{g:t,col:[{w:e,d:e}]}},barrel({explosive:e=!1,color:t=`#4a3a22`}={}){let n=Z(),r=e?Y(`#a02418`,{roughness:.5,metalness:.3}):Y(t,{roughness:.8});n.add(pf(.34,.34,.95,r,0,.475,0,12));for(let e of[.2,.75])n.add(pf(.355,.355,.05,Y(`#222`,{metalness:.6}),0,e,0,12,!1));return e&&(n.add(X(.22,.22,.02,Y(`#e8d020`),0,.5,.345,!1)),n.add(X(.05,.14,.02,Y(`#111`),0,.5,.356,!1))),{g:n,col:[{w:.7,d:.7}]}},wineRack({w:e=2.2}={}){let t=Z(),n=ff(uf);t.add(X(e,2,.4,n,0,1,0));for(let n=0;n<5;n++)for(let r=0;r<8;r++){let i=pf(.045,.045,.3,Y([`#1a3a1a`,`#2a1a10`,`#102a1a`][(n+r)%3],{roughness:.3}),-e/2+.15+r*(e-.3)/7,.25+n*.38,.12,6,!1);i.rotation.x=Math.PI/2,t.add(i)}return{g:t,col:[{w:e,d:.4}]}},rug({w:e=3,d:t=2,color:n=`#5a1818`,trim:r=`#b89a50`}={}){let i=Z(),a=new W(new io(e,t),Y(n,{roughness:1}));a.rotation.x=-Math.PI/2,a.position.y=.012,i.add(a);let o=new W(new io(e-.3,t-.3),Y(r,{roughness:1}));o.rotation.x=-Math.PI/2,o.position.y=.014,i.add(o);let s=new W(new io(e-.4,t-.4),Y(n,{roughness:1}));return s.rotation.x=-Math.PI/2,s.position.y=.016,i.add(s),{g:i,col:[]}},painting({kind:e=0,w:t=1,h:n=1.25,y:r=1.7}={}){let i=Z(),a=ff(`#6b5320`);i.add(X(t+.1,n+.1,.06,a,0,r,0,!1));let o=new W(new io(t,n),Bd(`painting`+e%4,{noBump:!0,roughness:.8}));return o.position.set(0,r,.035),i.add(o),{g:i,col:[]}},window({w:e=1.1,h:t=1.7,y:n=1.2,broken:r=!1}={}){let i=Z(),a=ff(`#2a1a10`);i.add(X(e+.2,.1,.18,a,0,n-t/2-.05,.02,!1)),i.add(X(e+.2,.1,.18,a,0,n+t/2+.05,.02,!1)),i.add(X(.1,t,.18,a,-e/2-.05,n,.02,!1)),i.add(X(.1,t,.18,a,e/2+.05,n,.02,!1));let o=new qr({color:1714756}),s=new W(new io(e,t),o);return s.position.set(0,n,-.02),i.add(s),i.add(X(.04,t,.04,a,0,n,0,!1)),i.add(X(e,.04,.04,a,0,n,0,!1)),i.userData.glass=s,{g:i,col:[]}},sconce({color:e=0xffc277}={}){let t=Z();t.add(X(.1,.22,.06,Y(`#3a2e18`,{metalness:.6}),0,1.9,.03,!1));let n=new W(new ao(.07,8,6),new qr({color:e}));return n.position.set(0,2.05,.08),t.add(n),{g:t,col:[]}},lamp({color:e=0xffd08a,y:t=.8}={}){let n=Z();n.add(pf(.12,.14,.04,Y(`#222`),0,.02,0,8,!1)),n.add(pf(.025,.025,.3,Y(`#222`),0,.18,0,6,!1));let r=new W(new Li(.1,.17,.2,10,1,!0),new qr({color:e,side:2}));return r.position.y=.4,n.add(r),{g:n,col:[]}},bulb(){let e=Z(),t=new W(new Li(.008,.008,.7,4),Y(`#111`));t.position.y=.35,e.add(t);let n=new W(new ao(.07,8,6),new qr({color:0xffe2a8}));return e.add(n),e.add(pf(.035,.035,.07,Y(`#333`),0,.09,0,6,!1)),{g:e,col:[]}},candles(){let e=Z();e.add(pf(.08,.1,.03,Y(`#a88a40`,{metalness:.7}),0,.015,0,8,!1)),e.add(pf(.018,.02,.3,Y(`#e0d8b8`),0,.18,0,6,!1));let t=new W(new ao(.025,6,5),new qr({color:0xffb040}));return t.position.y=.36,t.scale.y=1.6,e.add(t),e.userData.flame=t,{g:e,col:[]}},chandelier({r:e=.9,chain:t=1.2}={}){let n=Z(),r=Y(`#4a3a1a`,{metalness:.8,roughness:.4});n.add(pf(.02,.02,t,r,0,t/2,0,6,!1)),n.add(pf(e,e,.04,r,0,0,0,16,!1));for(let t=0;t<8;t++){let r=t/8*Math.PI*2;n.add(pf(.02,.02,.18,Y(`#d8d0b0`),Math.cos(r)*e,.11,Math.sin(r)*e,5,!1));let i=new W(new ao(.03,5,4),new qr({color:0xffc070}));i.position.set(Math.cos(r)*e,.24,Math.sin(r)*e),n.add(i)}return{g:n,col:[]}},fireplace(){let e=Z(),t=Y(`#3a3530`,{roughness:.9});return e.add(X(2,1.4,.5,t,0,.7,0)),e.add(X(2.4,.12,.6,Y(`#2a2622`),0,1.45,0)),e.add(X(1,.85,.3,Y(`#050404`),0,.5,.15,!1)),e.add(X(2,1.4,.4,t,0,2.1,-.05)),{g:e,col:[{w:2.2,d:.6}]}},typewriter(){let e=Z();e.add(X(1.3,.05,.7,ff(`#3a2314`),0,.78,0));for(let t of[-1,1])e.add(X(.06,.78,.6,ff(`#3a2314`),t*.6,.39,0));let t=Y(`#161718`,{metalness:.6,roughness:.4});return e.add(X(.4,.14,.32,t,0,.88,0)),e.add(X(.34,.1,.06,t,0,.98,-.1)),e.add(X(.3,.005,.2,Y(`#e0d8c0`),0,1.06,-.12,!1)),e.add(X(.05,.02,.05,Y(`#d02a1a`,{emissive:`#d02a1a`,ei:1.5}),.15,.96,.1,!1)),{g:e,col:[{w:1.3,d:.7}]}},safe(){let e=Z();e.add(X(.8,.8,.5,Y(`#2e3234`,{metalness:.7,roughness:.4}),0,1.3,0)),e.add(X(.7,.7,.02,Y(`#3a4044`,{metalness:.7}),0,1.3,.255,!1));let t=pf(.12,.12,.04,Y(`#a0a4a6`,{metalness:.9,roughness:.3}),0,1.3,.28,14,!1);return t.rotation.x=Math.PI/2,e.add(t),e.add(X(.18,.08,.02,Y(`#05200a`,{emissive:`#20a040`,ei:1.5}),0,1.55,.27,!1)),{g:e,col:[]}},generator({on:e=!1}={}){let t=Z(),n=Y(`#3d4a3a`,{metalness:.4,roughness:.55});t.add(X(2.4,1.6,1.2,n,0,.8,0)),t.add(X(2.5,.12,1.3,Y(`#222`),0,1.66,0));for(let e=0;e<5;e++)t.add(X(.06,1.2,.04,Y(`#222`),-.8+e*.4,.8,.62,!1));t.add(pf(.18,.18,.5,Y(`#6a6a5a`,{metalness:.6}),.9,1.9,0,10));let r=X(.16,.34,.06,Y(`#050505`),-.9,1,.62,!1);t.add(r);let i=X(.1,.1,.03,Y(`#d02a1a`,{emissive:`#d02a1a`,ei:2}),-.9,1.35,.62,!1);t.add(i),t.userData.led=i,t.userData.slot=r;for(let e=0;e<3;e++){let n=pf(.03,.03,2.4,Y(`#111`),1.2+e*.1,.03,.2*e,5,!1);n.rotation.z=Math.PI/2,t.add(n)}return{g:t,col:[{w:2.4,d:1.2}]}},slab({body:e=!0}={}){let t=Z(),n=Y(`#a8aeab`,{metalness:.6,roughness:.35});t.add(X(.9,.06,2.1,n,0,.88,0));for(let e of[-1,1])for(let r of[-1,1])t.add(X(.06,.88,.06,n,e*.4,.44,r*.95));if(e){let e=Y(`#c8c8c0`,{roughness:1});t.add(X(.5,.18,1.7,e,0,1,.05)),t.add(mf(.14,e,0,1.05,-.88)),t.add(X(.2,.01,.5,Y(`#5a0a0a`),.1,1.095,.2,!1))}return{g:t,col:[{w:.9,d:2.1}]}},drawers({w:e=3,open:t=!1}={}){let n=Z(),r=Y(`#8a9090`,{metalness:.6,roughness:.4});n.add(X(e,2.2,.8,r,0,1.1,0));let i=Math.floor(e/.75),a=[];for(let t=0;t<3;t++)for(let r=0;r<i;r++){let i=X(.66,.6,.04,Y(`#a8aeae`,{metalness:.6,roughness:.35}),-e/2+.4+r*.75,.4+t*.7,.42,!1);i.add(X(.14,.04,.05,Y(`#222`),0,0,.03,!1)),n.add(i),a.push(i)}return n.userData.doors=a,{g:n,col:[{w:e,d:.8}]}},bars({w:e=4}={}){let t=Z(),n=Y(`#2a2a28`,{metalness:.6,roughness:.5}),r=Math.floor(e/.2);for(let i=0;i<=r;i++)t.add(X(.04,2.8,.04,n,-e/2+e/r*i,1.4,0,!1));return t.add(X(e,.06,.06,n,0,.3,0,!1)),t.add(X(e,.06,.06,n,0,2.6,0,!1)),t.add(X(e,.06,.06,n,0,1.3,0,!1)),{g:t,col:[{w:e,d:.15}]}},plant(){let e=Z();e.add(pf(.2,.15,.4,Y(`#5a3a28`),0,.2,0,8));for(let t=0;t<7;t++){let n=X(.04,.5,.2,Y(`#1d3a1c`),0,.65,0,!1);n.rotation.set(J(-.5,.5),t,J(-.5,.5)),e.add(n)}return{g:e,col:[{w:.4,d:.4}]}},statue(){let e=Z(),t=Y(`#6a6a68`,{roughness:.95});return e.add(X(.8,.8,.8,t,0,.4,0)),e.add(X(.3,.9,.2,t,0,1.25,0)),e.add(mf(.14,t,0,1.85,0)),e.add(X(.7,.1,.16,t,0,1.55,0)),{g:e,col:[{w:.8,d:.8}]}},fountain(){let e=Z(),t=Y(`#5a5a56`,{roughness:.95});e.add(pf(1.7,1.8,.7,t,0,.35,0,18));let n=new W(new Li(1.5,1.5,.02,18),new vo({color:727572,roughness:.1,metalness:.3}));return n.position.y=.62,e.add(n),e.add(pf(.22,.3,1.5,t,0,1,0,10)),e.add(pf(.7,.4,.2,t,0,1.6,0,14)),e.add(pf(.12,.2,.9,t,0,2,0,8)),{g:e,col:[{w:3.5,d:3.5}]}},bench(){let e=Z(),t=Y(`#5a5a56`);return e.add(X(1.6,.1,.5,t,0,.5,0)),e.add(X(.12,.5,.5,t,-.65,.25,0)),e.add(X(.12,.5,.5,t,.65,.25,0)),{g:e,col:[{w:1.6,d:.5}]}},hedge({w:e=4,h:t=1.6,d:n=1}={}){let r=Z(),i=Y(`#12240f`,{roughness:1}),a=ud(Math.floor(e*13));r.add(X(e,t,n,i,0,t/2,0));for(let i=0;i<e*3;i++)r.add(X(.5+a()*.4,.4,n+.1,Y(a()<.5?`#1a3014`:`#0e1c0c`,{roughness:1}),-e/2+a()*e,a()*t,0,!1));return{g:r,col:[{w:e,d:n}]}},deadTree(){let e=Z(),t=Y(`#2a2018`,{roughness:1});e.add(pf(.2,.32,3.2,t,0,1.6,0,7));for(let n=0;n<6;n++){let r=pf(.04,.1,1.6,t,0,0,0,5);r.position.set(0,2.2+n*.25,0),r.rotation.set(J(-1,1),n*1.2,J(.6,1.1)),r.translateY(.7),e.add(r)}return{g:e,col:[{w:.6,d:.6}]}},car(){let e=Z(),t=Y(`#2a3038`,{roughness:.5,metalness:.5}),n=Y(`#0a0b0c`);e.add(X(4.2,.7,1.8,t,0,.65,0)),e.add(X(2.2,.6,1.6,t,-.2,1.25,0)),e.add(X(2,.45,1.62,Y(`#0b1620`,{roughness:.2,metalness:.5}),-.2,1.28,0,!1));for(let t of[-1,1])for(let r of[-1,1]){let i=pf(.36,.36,.25,n,t*1.4,.36,r*.9,10,!1);i.rotation.x=Math.PI/2,e.add(i)}return e.add(X(.1,.12,.3,Y(`#e8d080`,{emissive:`#e8d080`,ei:.4}),2.12,.8,.6,!1)),e.add(X(1.2,.04,.9,Y(`#1a1a1a`),0,1,-0,!1)),{g:e,col:[{w:4.2,d:1.8}]}},stairsDown(){let e=Z();for(let t=0;t<6;t++)e.add(X(1.8,.2,.4,Y(`#2a2824`),0,-t*.18+.05,-t*.4+1.2,!1));return e.add(X(1.8,3,.1,Y(`#000000`),0,0,-1.3,!1)),{g:e,col:[]}},grandStairs({n:e=22,w:t=4,run:n=Gu.zBot-Gu.zTop,rise:r=Uu}={}){let i=Z(),a=n/e,o=r/e,s=Y(`#cdc6b6`,{roughness:.4}),c=Y(`#a8a190`,{roughness:.55}),l=Y(`#7a1416`,{roughness:1}),u=Y(`#c9a24a`,{metalness:.85,roughness:.3}),d=Y(`#4a2412`,{roughness:.42}),f=Y(`#dad2ba`,{roughness:.6}),p=t-1.2;for(let n=0;n<e;n++){let r=(n+1)*o,d=-(n+.5)*a;if(i.add(X(t-.3,r,a,c,0,r/2,d)),i.add(X(t-.3,.05,a+.06,s,0,r-.025,d+.03)),i.add(X(p,.014,a-.02,l,0,r+.007,d,!1)),i.add(X(p,o-.005,.014,l,0,r-o/2,d+a/2+.062,!1)),n<e-1){let e=pf(.013,.013,p+.3,u,0,r+.03,d-a/2+.03,6,!1);e.rotation.z=Math.PI/2,i.add(e)}}let m=new ha;m.moveTo(0,0),m.lineTo(0,o),m.lineTo((e-1)*a,e*o),m.lineTo(n,e*o),m.lineTo(n,0),m.closePath();let h=o/a;for(let s of[-1,1]){let c=s*(t/2-.07),l=new $a(m,{depth:.14,bevelEnabled:!1});l.rotateY(Math.PI/2),l.translate(c-.07,0,0);let p=new W(l,d);p.castShadow=!0,i.add(p);for(let t=0;t<e-1;t++){let e=(t+.5)*a,n=o+e*h;i.add(X(.045,.86,.045,f,c,n+.43,-e,!1))}let g=(e-1)*a/2,_=X(.11,.07,Math.hypot((e-1)*a,(e-1)*o),d,c,o+g*h+.88,-g);_.rotation.x=Math.atan2(o,a),i.add(_),i.add(X(.11,.07,.34,d,c,o+.88,.1)),i.add(X(.11,.07,.5,d,c,r+.9,-n+.4)),i.add(X(.2,1.28,.2,d,c,.64,.2)),i.add(mf(.095,u,c,1.36,.2,10)),i.add(X(.2,1.18,.2,d,c,r+.59,-n+.14)),i.add(mf(.095,u,c,r+1.26,-n+.14,10))}return{g:i,col:[{w:.2,d:n+.35,ox:-(t/2+.02),oz:-n/2+.1},{w:.2,d:n+.35,ox:t/2+.02,oz:-n/2+.1},{w:t,d:.3,oz:-n-.15}]}},ladder(){let e=Z(),t=Y(`#4a3a28`);e.add(X(.06,3,.06,t,-.3,1.5,0)),e.add(X(.06,3,.06,t,.3,1.5,0));for(let n=0;n<9;n++)e.add(X(.6,.05,.05,t,0,.2+n*.32,0,!1));return{g:e,col:[]}},gate({w:e=4}={}){let t=Z(),n=Y(`#15161a`,{metalness:.7,roughness:.5}),r=new fn,i=new fn;r.position.x=-e/2,i.position.x=e/2;let a=e/2;for(let[e,t]of[[r,1],[i,-1]]){for(let r=0;r<=9;r++){e.add(X(.05,3.2,.05,n,t*(r*a/9),1.6,0,!1));let i=X(.07,.2,.07,n,t*(r*a/9),3.3,0,!1);e.add(i)}e.add(X(a,.07,.07,n,t*a/2,.4,0,!1)),e.add(X(a,.07,.07,n,t*a/2,2.8,0,!1))}return t.add(r),t.add(i),t.userData.l=r,t.userData.r=i,{g:t,col:[]}},lampPost(){let e=Z();e.add(pf(.06,.1,3.6,Y(`#1a1a1c`,{metalness:.6}),0,1.8,0,6));let t=new W(new ao(.2,8,6),new qr({color:0xffd9a0}));return t.position.y=3.7,e.add(t),{g:e,col:[{w:.25,d:.25}]}},boxes(){let e=Z(),t=hf.crate({s:.8}).g;e.add(t);let n=hf.crate({s:.6}).g;n.position.set(.9,0,.1),n.rotation.y=.4,e.add(n);let r=hf.crate({s:.5}).g;return r.position.set(.1,.8,0),r.rotation.y=.8,e.add(r),{g:e,col:[{w:1.8,d:1,ox:.4}]}},body({color:e=`#4a4a50`}={}){let t=Z(),n=Y(`#8f9a7e`),r=Y(e),i=Y(`#4a0808`);return t.add(X(.4,.2,.6,r,0,.12,0)),t.add(X(.3,.14,.7,Y(`#2a2a30`),0,.1,.65)),t.add(X(.22,.22,.24,n,0,.14,-.45)),t.add(X(.8,.012,.6,i,.1,.01,.1,!1)),{g:t,col:[]}},pillar({h:e=3.2}={}){let t=Z(),n=Y(`#5a554a`,{roughness:.9});return t.add(X(.6,.25,.6,n,0,.125,0)),t.add(X(.46,e-.5,.46,n,0,e/2,0)),t.add(X(.62,.25,.62,n,0,e-.125,0)),{g:t,col:[{w:.6,d:.6}]}},tombstone(){let e=Z(),t=Y(`#5a5a58`);return e.add(X(.6,.9,.15,t,0,.45,0)),e.add(X(.8,.12,.4,t,0,.06,.1)),{g:e,col:[{w:.6,d:.3}]}},gurney(){let e=Z(),t=Y(`#8a8f90`,{metalness:.6});e.add(X(.7,.05,1.8,t,0,.85,0)),e.add(X(.7,.02,1.8,Y(`#b0b0a8`),0,.89,0,!1));for(let n of[-1,1])for(let r of[-1,1])e.add(X(.04,.85,.04,t,n*.3,.42,r*.8));return{g:e,col:[{w:.7,d:1.8}]}},pipes({len:e=4}={}){let t=Z(),n=Y(`#4a4a48`,{metalness:.7,roughness:.5});for(let r=0;r<2;r++){let i=pf(.07,.07,e,n,0,2.6-r*.2,0+r*.18,8,!1);i.rotation.z=Math.PI/2,t.add(i)}return{g:t,col:[]}}};function gf(e){let t=new fn,n=Y(`#d4a838`,{metalness:.8,roughness:.3,emissive:`#6a4a10`,ei:.4}),r=e=>(t.add(e),e);switch(e){case`ammo_pistol`:r(X(.2,.1,.12,Y(`#5a4a2a`),0,.05,0,!1)),r(X(.17,.02,.09,n,0,.11,0,!1)),r(X(.06,.04,.03,Y(`#c8a850`,{metalness:.7}),-.05,.14,0,!1));break;case`ammo_shotgun`:for(let e=0;e<4;e++){let t=pf(.025,.025,.12,Y(`#a02418`),-.07+e*.045,.03,0,8,!1);t.rotation.z=Math.PI/2,r(t);let i=pf(.026,.026,.04,n,-.07+e*.045-.05,.03,0,8,!1);i.rotation.z=Math.PI/2,r(i)}break;case`herb`:for(let e=0;e<6;e++){let t=X(.03,.2,.07,Y(e%2?`#2e8a2a`:`#3aa030`,{emissive:`#0a3a08`,ei:.4}),0,.12,0,!1);t.rotation.set(J(-.6,.6),e*1.05,J(-.5,.5)),r(t)}break;case`spray`:r(pf(.04,.04,.17,Y(`#e8e8e8`,{emissive:`#222`,ei:.3}),0,.09,0,10,!1)),r(pf(.025,.04,.05,Y(`#3a70c0`,{emissive:`#103060`,ei:.5}),0,.2,0,8,!1)),r(X(.05,.05,.005,Y(`#d02a1a`),0,.1,.04,!1));break;case`note`:r(X(.2,.01,.27,Y(`#d8ccA0`,{emissive:`#3a3010`,ei:.4}),0,.01,0,!1)),r(X(.14,.012,.01,Y(`#222`),0,.012,-.05,!1)),r(X(.14,.012,.01,Y(`#222`),0,.012,0,!1)),r(X(.1,.012,.01,Y(`#222`),0,.012,.05,!1));break;case`key`:{let e=new W(new oo(.05,.012,6,12),n);e.position.set(-.1,.03,0),e.rotation.x=Math.PI/2,r(e),r(X(.2,.02,.02,n,.02,.03,0,!1)),r(X(.03,.02,.05,n,.1,.03,.025,!1)),r(X(.03,.02,.04,n,.06,.03,.02,!1));break}case`fuse`:r(pf(.035,.035,.2,Y(`#cfd4d6`,{roughness:.2,opacity:.8,emissive:`#223`,ei:.3}),0,.05,0,10,!1)).rotation.z=Math.PI/2,r(pf(.04,.04,.03,Y(`#9a9a9a`,{metalness:.8}),-.1,.05,0,10,!1)).rotation.z=Math.PI/2,r(pf(.04,.04,.03,Y(`#9a9a9a`,{metalness:.8}),.1,.05,0,10,!1)).rotation.z=Math.PI/2,r(X(.16,.005,.005,Y(`#ffcc30`,{emissive:`#ff9900`,ei:2}),0,.05,0,!1));break;case`crest`:r(pf(.09,.09,.02,n,0,.03,0,6,!1)),r(X(.06,.022,.06,Y(`#a02418`,{emissive:`#601008`,ei:.8}),0,.035,0,!1));break;case`shotgun`:r(_f());break;case`smg`:{let e=Y(`#1b1c1e`,{metalness:.6,roughness:.35}),t=Y(`#2c2f33`,{metalness:.4,roughness:.5});r(X(.46,.07,.06,e,0,.05,0,!1)),r(X(.18,.09,.07,t,-.06,.04,0,!1)),r(X(.05,.16,.05,e,-.04,-.03,0,!1)),r(X(.05,.1,.045,t,-.17,0,0,!1)),r(X(.14,.04,.045,Y(`#4a2e1a`),-.3,.05,0,!1)),r(X(.12,.025,.02,e,.17,.065,0,!1));break}case`magnum`:{let e=Y(`#aeb4ba`,{metalness:.9,roughness:.22}),t=Y(`#3a2214`,{roughness:.5});r(X(.3,.055,.05,e,.06,.07,0,!1)),r(pf(.034,.034,.075,e,-.04,.06,0,10,!1)),r(X(.06,.15,.05,t,-.13,0,0,!1)).rotation.z=.35,r(X(.1,.012,.012,e,.12,.103,0,!1));break}case`ammo_smg`:{let e=Y(`#c8a850`,{metalness:.7,roughness:.3});r(X(.09,.15,.04,Y(`#222428`,{metalness:.5}),0,.075,0,!1));for(let t=0;t<4;t++)r(pf(.011,.011,.03,e,-.03+t*.02,.165,0,6,!1));r(X(.2,.06,.1,Y(`#3a3a2a`),.15,.03,0,!1));break}case`ammo_magnum`:{let e=Y(`#d6b45a`,{metalness:.8,roughness:.25});r(X(.18,.06,.1,Y(`#2a1a10`),0,.03,0,!1));for(let t=0;t<6;t++)r(pf(.017,.017,.07,e,-.07+t%3*.07,.095,-.025+Math.floor(t/3)*.05,8,!1));break}case`pistol`:{let e=Y(`#1b1c1e`,{metalness:.6,roughness:.35});r(X(.2,.05,.05,e,0,.04,0,!1)),r(X(.05,.09,.045,Y(`#2a2018`),-.06,0,0,!1)),r(X(.04,.02,.03,e,0,0,0,!1));break}default:r(X(.1,.1,.1,n,0,.05,0,!1))}return t.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),t}function _f(){let e=new fn,t=Y(`#1b1c1e`,{metalness:.6,roughness:.35}),n=Y(`#4a2e1a`);return e.add(X(.8,.05,.05,t,0,.06,0,!1)),e.add(X(.3,.06,.06,n,-.12,.04,0,!1)),e.add(X(.28,.1,.06,n,-.46,.03,0,!1)),e}var vf=.3,yf=9,bf=5;function xf(e,t,n,r,i,a,o,s,c=0){let l=new Fi(r-e,i-t,a-n);l.translate((e+r)/2,(t+i)/2,(n+a)/2);let u=l.attributes.position,d=l.attributes.normal,f=l.attributes.uv;for(let e=0;e<u.count;e++){let t=Math.abs(d.getX(e)),n=Math.abs(d.getZ(e)),r=u.getX(e),i=u.getY(e),a=u.getZ(e);t>.5?f.setXY(e,a/o,i/s+c):n>.5?f.setXY(e,r/o,i/s+c):f.setXY(e,r/o,a/o)}return l}function Sf(e){let t=new Set,n=e=>{e&&e.isObject3D?e.traverse(e=>t.add(e)):Array.isArray(e)&&e.forEach(n)};Object.values(e.userData).forEach(n),e.updateMatrixWorld(!0);let r=new Lt().copy(e.matrixWorld).invert(),i=new Map,a=[];if(e.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.isSkinnedMesh||t.has(n)||Array.isArray(n.material)||n.material.transparent||!n.visible)return;let o=n.parent,s=!0;for(;o&&o!==e;){if(t.has(o)||!o.visible){s=!1;break}o=o.parent}if(!s||!n.geometry.attributes.uv||!n.geometry.attributes.normal)return;let c=n.material.uuid+`|`+ +!!n.castShadow,l=i.get(c);l||i.set(c,l={mat:n.material,cast:n.castShadow,geos:[]});let u=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let e of Object.keys(u.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&u.deleteAttribute(e);u.applyMatrix4(new Lt().multiplyMatrices(r,n.matrixWorld)),l.geos.push(u),a.push(n)}),a.length<2)i.forEach(e=>e.geos.forEach(e=>e.dispose()));else{for(let e of a)e.parent.remove(e);for(let t of i.values()){let n=new W(Vu(t.geos,!1),t.mat);n.castShadow=t.cast,n.receiveShadow=!0,e.add(n),t.geos.forEach(e=>e.dispose())}}}function Cf(e,t,n,r,i,a){let o=K(e.x,n,i),s=K(e.z,r,a),c=e.x-o,l=e.z-s,u=c*c+l*l;if(u>=t*t)return!1;if(u>1e-9){let n=Math.sqrt(u),r=t-n;e.x+=c/n*r,e.z+=l/n*r}else{let o=e.x-n,s=i-e.x,c=e.z-r,l=a-e.z,u=Math.min(o,s,c,l);u===o?e.x=n-t:u===s?e.x=i+t:e.z=u===c?r-t:a+t}return!0}var wf=new Set([`sconce`,`lamp`,`chandelier`,`bulb`,`lampPost`]),Tf={sconce:{color:0xffb061,I:4.5,d:10,h:2.05,off:.4,flicker:.1},lamp:{color:0xffcc80,I:4.5,d:9,h:1.2,off:0,flicker:.05},chandelier:{color:0xffc27a,I:10,d:15,h:-.3,off:0,flicker:.05,fromY:!0},bulb:{color:0xffe0a8,I:5.5,d:10,h:-.25,off:0,flicker:.12,fromY:!0},candles:{color:0xffa850,I:2.5,d:7,h:.5,off:0,flicker:.5,fromY:!0,plusY:.45},lampPost:{color:0xffd9a0,I:8,d:15,h:3.5,off:0,flicker:.04},fireplace:{color:0xff7a30,I:6,d:10,h:.7,off:.7,flicker:.7}},Ef={near:{in:9,out:26,link:30,losIn:46,losOut:80},med:{in:16,out:40,link:36,losIn:60,losOut:100},far:{in:26,out:60,link:46,losIn:80,losOut:130},max:{in:999,out:999,link:999,losIn:999,losOut:999}},Df=class{constructor(e,t){this.scene=e,this.fx=t,this.rooms=Ku.map((e,t)=>({...e,i:t,level:e.level||0,x0:e.x*2,z0:e.y*2,x1:(e.x+e.w)*2,z1:(e.y+e.h)*2})),this.levelRoot=[new fn,new fn],this.levelRoot.forEach((t,n)=>{t.name=`level`+n,e.add(t)}),this.frame=0,t.levelRoots=this.levelRoot,this.stairs=[],this.portal=new Int32Array(7728).fill(-1),this.roomById={},this.rooms.forEach(e=>this.roomById[e.id]=e),this.walk=new Uint8Array(7728),this.roomIdx=new Int16Array(7728).fill(-1),this.doorTile=Array(7728).fill(null),this.doors=[],this.doorById={},this.colliders=[],this.cellCols=Array.from({length:7728},()=>null),this.lamps=[],this.byType={},this.windows=[],this.barrels=[],this.roomGroups={},this.pool=[],this.pathWalk=new Uint8Array(7728),this.flow=new Int16Array(7728).fill(32767),this.flowQueue=new Int32Array(7728),this.flowTarget=-1,this.time=0,this.blackout=0,this.powerOn=!1,this._buildGrid(),this._buildPortals(),this._buildScene(),this._buildDoors(),this._buildProps(),this._buildSky(),this._buildLights(),this._computePathWalk(),this._buildDecals()}_buildGrid(){for(let e of this.rooms)for(let t=e.y;t<e.y+e.h;t++)for(let n=e.x;n<e.x+e.w;n++){let r=t*84+n;this.walk[r]=1,this.roomIdx[r]=e.i}for(let e of qu){let t=this.roomById[e.room];for(let[n,r]of e.tiles){let i=r*84+n;this.walk[i]=1,this.roomIdx[i]=t.i,this.doorTile[i]=e}}}_buildPortals(){for(let e of Gu.xs)for(let t=Math.floor((e-Gu.half)/2);t<Math.floor((e+Gu.half)/2);t++){let e=Math.floor(Gu.zTop/2),n=Math.floor((Gu.zBot-.01)/2),r=e*84+t,i=(e+46)*84+t,a=n*84+t,o=(n+46)*84+t;this.walk[r]&&this.walk[i]&&(this.portal[r]=i,this.portal[i]=r),this.walk[a]&&this.walk[o]&&(this.portal[o]=a,this.portal[a]=o)}}portalStep(e,t){let n=Math.floor(e/2),r=Math.floor(t/2);if(!this.inBounds(n,r))return null;let i=r*84+n,a=this.portal[i];if(a<0||this.flow[a]>=this.flow[i])return null;let o=Wu(t);return{dz:o===0?92:-92,dy:o===0?-Uu:Uu,level:1-o}}setFrame(e){this.frame=e;for(let t=0;t<2;t++)this.levelRoot[t].position.set(0,(t-e)*Uu,(e-t)*92)}tileIdx(e,t){return t*84+e}inBounds(e,t){return e>=0&&t>=0&&e<84&&t<92}roomAt(e,t){let n=Math.floor(e/2),r=Math.floor(t/2);if(!this.inBounds(n,r))return null;let i=this.roomIdx[r*84+n];return i>=0?this.rooms[i]:null}blocked(e,t){if(!this.inBounds(e,t))return!0;let n=t*84+e;if(!this.walk[n])return!0;let r=this.doorTile[n];return!(!r||r.passable)}camBlocked(e,t){if(!this.sightBlocked(e,t))return!1;if(t>=46&&this.inBounds(e,t)){let n=(t-46)*84+e;if(this.walk[n]&&!this.doorTile[n]&&this.rooms[this.roomIdx[n]].id===`hall`)return!1}return!0}sightBlocked(e,t){if(!this.inBounds(e,t))return!0;let n=t*84+e;if(!this.walk[n])return!0;let r=this.doorTile[n];return!(!r||r.kind===`arch`||r.kind===`gate`||r.open)}rayWall(e,t,n,r,i){let a=Math.hypot(n,r);if(a<1e-6)return i;n/=a,r/=a;let o=Math.floor(e/2),s=Math.floor(t/2);if(this.sightBlocked(o,s))return 0;let c=n>0?1:-1,l=r>0?1:-1,u=n===0?1/0:Math.abs(2/n),d=r===0?1/0:Math.abs(2/r),f=n===0?1/0:(n>0?(o+1)*2-e:e-o*2)/Math.abs(n),p=r===0?1/0:(r>0?(s+1)*2-t:t-s*2)/Math.abs(r),m=0;for(let e=0;e<200;e++){if(f<p?(m=f,o+=c,f+=u):(m=p,s+=l,p+=d),m>=i)return i;if(this.sightBlocked(o,s))return m}return i}los(e,t,n,r){let i=n-e,a=r-t,o=Math.hypot(i,a);return o<.01||this.rayWall(e,t,i,a,o)>=o-.01}stairElev(e,t){let n=t>=92,r=n?t-92:t;for(let t of this.stairs){if(Math.abs(e-t.x)>t.half||r>t.zBot||r<t.zTop)continue;let i=(t.zBot-r)/(t.zBot-t.zTop);return n?-Uu*(1-i):Uu*i}return 0}collide(e,t,n=!0){let r=Math.floor(e.x/2),i=Math.floor(e.z/2),a=!1;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=r+s,l=i+o;if(this.blocked(c,l))Cf(e,t,c*2,l*2,(c+1)*2,(l+1)*2)&&(a=!0);else if(this.inBounds(c,l)){let r=this.cellCols[l*84+c];if(r&&n)for(let n of r)n.active&&!(n.playerPass&&e.isPlayer)&&Cf(e,t,n.x0,n.z0,n.x1,n.z1)&&(a=!0)}}return a}_addCollider(e,t,n,r,i){let a={x0:e,z0:t,x1:n,z1:r,active:!0,tag:i};this.colliders.push(a);let o=Math.floor(e/2),s=Math.floor(n/2),c=Math.floor(t/2),l=Math.floor(r/2);for(let e=c;e<=l;e++)for(let t=o;t<=s;t++){if(!this.inBounds(t,e))continue;let n=e*84+t;(this.cellCols[n]||=[]).push(a)}return a}_buildScene(){let e=new Map,t=(t,n,r,i)=>{let a=t.id+`|`+n;e.has(a)||e.set(a,{r:t,key:n,geos:[],matFn:i}),e.get(a).geos.push(r)},n=()=>Y(`#4a2412`,{roughness:.45}),r=()=>Y(`#dad2ba`,{roughness:.6}),i=(e,t,n,r,i,a)=>{let o=new Fi(r-e,i-t,a-n);return o.translate((e+r)/2,(t+i)/2,(n+a)/2),o},a=(e,t)=>{if(!this.inBounds(e,t))return!1;let n=t*84+e;return this.walk[n]&&!this.doorTile[n]&&this.rooms[this.roomIdx[n]].id===`hall`};for(let e=0;e<92;e++)for(let o=0;o<84;o++){let s=e*84+o;if(!this.walk[s])continue;let c=this.rooms[this.roomIdx[s]],l=c.level,u=o*2,d=e*2,f=u+2,p=d+2;if(!c.noFloor){let e=new io(2,2);if(e.rotateX(-Math.PI/2),e.translate(u+1,0,d+1),t(c,`floor`,e,()=>Bd(c.floor,{roughness:c.floor===`floor_marble`?.35:.9,bump:.5})),l===1){let e=new io(2,2);e.rotateX(Math.PI/2),e.translate(u+1,-.02,d+1),t(c,`under`,e,()=>Bd(`ceil_plaster`,{bump:.3}))}}if(c.ceil){let e=new io(2,2);e.rotateX(Math.PI/2),e.translate(u+1,c.H,d+1),t(c,`ceil`,e,()=>Bd(c.ceil,{bump:.3}))}let m=c.H,h=c.wallTile?2:3.2,g=c.wallTile?m:Math.min(m,3.2),_=l===1&&a(o,e-46),v=[[-1,0,u-vf,d,u,p,`W`],[1,0,f,d,f+vf,p,`E`],[0,-1,u,d-vf,f,d,`N`],[0,1,u,p,f,p+vf,`S`]];for(let[s,y,b,x,S,C,w]of v){let v=o+s,w=e+y;if(this.inBounds(v,w)&&this.walk[w*84+v])continue;let T=`wall`,E=m;if(l===1&&_)T=a(v,w-46)&&!c.noRail?`rail`:`none`;else if(l===0&&c.id===`hall`&&s!==0){let t=(e+46)*84;this.walk[t+o]&&this.walk[t+v]&&(E=Uu)}if(T===`none`)continue;if(T===`rail`){let e=.09,a=y!==0,o=a?u:s<0?u+e-.06:f-e-.06,l=a?f:o+.12,m=a?y<0?d+e-.06:p-e-.06:d,h=a?m+.12:p;t(c,`fascia`,i(o-.02,-.42,m-.02,l+.02,0,h+.02),()=>Bd(c.wall,{bump:.5})),t(c,`railwood`,i(o,.92,m,l,1,h),n),t(c,`railwood`,i(o,.07,m,l,.13,h),n);let g=(o+l)/2,_=(m+h)/2;for(let e=0;e<=10;e++){let n=e/10,o=a?u+n*2:g,s=a?_:d+n*2;t(c,`balu`,i(o-.021,.13,s-.021,o+.021,.92,s+.021),r)}for(let e of[0,1]){let r=a?u+e*2:g,o=a?_:d+e*2;t(c,`railwood`,i(r-.06,0,o-.06,r+.06,1.06,o+.06),n)}continue}let D=b,O=x,k=S,A=C;t(c,`wall`,xf(D,l===1?-1.1:0,O,k,Math.min(g,E),A,2,h),()=>Bd(c.wall,{bump:.7})),!c.wallTile&&E>3.2&&t(c,`wallUp`,xf(D,3.2,O,k,Math.min(m,E),A,2,3.2,-.5),()=>Bd(`wall_upper`,{bump:.5}))}}for(let{r:t,key:n,geos:r,matFn:i}of e.values()){let e=new W(Vu(r,!1),i());e.receiveShadow=!0,e.castShadow=n.startsWith(`wall`)||n===`railwood`||n===`balu`,this._roomGroup(t.id).add(e),r.forEach(e=>e.dispose())}}_roomGroup(e){if(!this.roomGroups[e]){let t=new fn;t.name=`room_`+e,this.levelRoot[this.roomById[e]?this.roomById[e].level:0].add(t),this.roomGroups[e]=t}return this.roomGroups[e]}_buildDoors(){let e=Bd(`door`,{bump:.6,roughness:.75}),t=Y(`#1e1209`,{roughness:.8}),n=Y(`#b08a3a`,{metalness:.8,roughness:.35});for(let r of qu){let i=this.roomById[r.room],a=r.tiles.length,o=a*2,s=(r.tiles.reduce((e,t)=>e+t[0],0)/a+.5)*2,c=(r.tiles.reduce((e,t)=>e+t[1],0)/a+.5)*2,l=r.kind===`front`||r.kind===`gate`,u=Math.min(l?3.1:2.45,i.H-.2),d={def:r,id:r.id,kind:r.kind,axis:r.axis,cx:s,cz:c,w:o,H:u,room:i,lock:r.lock||null,locked:!!r.lock,open:!1,t:0,sign:1,passable:r.kind===`arch`,tiles:r.tiles,group:new fn,leaves:[],portal:r.portal||null,name:r.name};d.group.position.set(s,0,c),r.axis===`v`&&(d.group.rotation.y=Math.PI/2);let f=this._roomGroup(i.id);r.kind;{let e=Math.max(0,(r.lintelTo??i.H)-u);if(e>.02){let t=new W(new Fi(o,e,.5),Bd(i.wall,{bump:.4}));t.position.set(0,u+e/2,0),t.castShadow=!0,t.receiveShadow=!0,d.group.add(t)}let n=e=>{let n=new W(new Fi(.12,u,.56),t);n.position.set(e,u/2,0),n.castShadow=!0,d.group.add(n)};n(-o/2+.06),n(o/2-.06);let a=new W(new Fi(o,.12,.56),t);a.position.set(0,u-.06,0),d.group.add(a)}if(r.kind!==`arch`){let t=(t,i,a)=>{let o=new fn;o.position.set(i,0,0);let s;if(r.kind===`gate`){s=new fn;let e=Y(`#15161a`,{metalness:.7,roughness:.5}),n=Math.round(t/.22);for(let r=0;r<=n;r++){let i=X(.05,u,.05,e,r*(t-.1)/n+.05,u/2,0,!0);s.add(i);let a=X(.07,.22,.07,e,r*(t-.1)/n+.05,u+.08,0,!1);s.add(a)}s.add(X(t,.08,.08,e,t/2,.45,0,!0)),s.add(X(t,.08,.08,e,t/2,u-.3,0,!0)),s.add(X(t,.08,.08,e,t/2,u*.6,0,!1)),s.position.x=a<0?-t:0,a<0&&(s.position.x=-t),Sf(s),o.add(s)}else{let r=l?Bd(`door`,{color:0xaa9080,bump:.8,roughness:.7}):e;s=new W(new Fi(t-.05,u-.04,.09),r),s.position.set(a*t/2,u/2-.02,0),s.castShadow=!0,s.receiveShadow=!0,o.add(s);let i=new W(new ao(.045,8,6),n);i.position.set(a*(t-.2),1.05,.07),o.add(i);let c=i.clone();if(c.position.z=-.07,o.add(c),l){let e=new W(new oo(.16,.025,6,14),n);e.position.set(a*(t-.5),1.6,.07),o.add(e)}}return d.group.add(o),d.leaves.push({pivot:o,dirSign:a}),o};a===2?(t(o/2,-o/2+.02,1),t(o/2,o/2-.02,-1)):t(o-.06,-o/2+.03,1)}f.add(d.group),this.doors.push(d),this.doorById[d.id]=d;for(let[e,t]of r.tiles)this.doorTile[t*84+e]=d;d.rooms=new Set;for(let[e,t]of r.tiles){let n=r.axis===`v`?[[e-1,t],[e+1,t]]:[[e,t-1],[e,t+1]];for(let[e,t]of n){let n=this.inBounds(e,t)?this.roomIdx[t*84+e]:-1;n>=0&&d.rooms.add(this.rooms[n].id)}}}}openDoor(e,t,n){e.open||(e.open=!0,e.sign=e.axis===`h`?n>e.cz?1:-1:t<e.cx?1:-1)}closeDoor(e){e.open=!1}updateDoors(e){for(let t of this.doors){if(t.kind===`arch`)continue;let n=+!!t.open;t.t!==n&&(t.t+=Math.sign(n-t.t)*e/.7,t.t=K(t.t,0,1)),t.passable=t.open&&t.t>.55;let r=(t.kind===`gate`?1.55:1.7)*(t.t*t.t*(3-2*t.t)),i=t.sign;t.leaves.forEach((e,n)=>{e.pivot.rotation.y=r*i*e.dirSign*(t.axis===`h`?1:-1)})}}_buildProps(){for(let[e,t,n,r=0,i={}]of Ju){let a=hf[e];if(!a){console.warn(`prop desconhecido`,e);continue}let{g:o,col:s}=a(i);if(o.position.set(t,i.y??0,n),o.rotation.y=r*Math.PI/180,o.traverse(e=>{e.isMesh&&(e.receiveShadow=!0)}),wf.has(e)){let e=[];o.traverse(t=>{t.isMesh&&t.material.isMeshBasicMaterial&&(t.userData.baseColor=t.material.color.clone(),e.push(t))}),o.userData.glow=e}Sf(o);let c=this.roomAt(t,n)||this.roomAt(t+Math.sin(o.rotation.y)*.4,n+Math.cos(o.rotation.y)*.4);(c?this._roomGroup(c.id):this.levelRoot[Wu(n)]).add(o);let l={type:e,x:t,z:n,rot:r,opts:i,g:o,room:c};c&&e!==`barrel`&&Object.keys(o.userData).length===0&&((this._staticByRoom||={})[c.id]=((this._staticByRoom||{})[c.id]||[]).concat(o)),(this.byType[e]||=[]).push(l);let u=o.rotation.y,d=Math.cos(u),f=Math.sin(u);for(let a of s){let s=a.ox??0,u=a.oz??0,p=t+s*d+u*f,m=n-s*f+u*d,h=Math.round(r/90)%2==0,g=(h?a.w:a.d)/2,_=(h?a.d:a.w)/2,v=this._addCollider(p-g,m-_,p+g,m+_,e);l.collider=v,a.pass&&(v.playerPass=!0),e===`barrel`&&i.explosive&&this.barrels.push({x:t,z:n,g:o,col:v,hp:25,dead:!1,room:c})}let p=Tf[e];if(p){let r=i.light||{},a=Math.sin(u),s=Math.cos(u),d=p.fromY?(i.y??0)+(p.plusY??0)+(p.h<0?p.h:0):p.h;this.lamps.push({x:t+a*p.off,z:n+s*p.off,y:p.fromY&&p.h>=0?(i.y??0)+p.h:d,color:new U(r.color??p.color),I:(r.I??p.I)*yf,d:r.d??p.d,flicker:r.flicker??p.flicker,phase:Math.random()*100,s:0,slot:-1,room:c,type:e,level:c?c.level:Wu(n),on:!wf.has(e),elec:wf.has(e),glow:o.userData.glow||null,entry:l})}e===`grandStairs`&&this.stairs.push({x:t,zBot:n,zTop:n-(Gu.zBot-Gu.zTop),half:Gu.half}),e===`window`&&this.windows.push(l),e===`candles`&&(l.flame=o.userData.flame)}for(let[e,t]of Object.entries(this._staticByRoom||{}))this._mergeRoomStatics(e,t)}_mergeRoomStatics(e,t){let n=this._roomGroup(e);n.updateMatrixWorld(!0);let r=new Lt().copy(n.matrixWorld).invert(),i=new Map,a=[];for(let e of t)e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh||!e.visible||e.isInstancedMesh||Array.isArray(e.material)||e.material.transparent)return;let t=e.parent;for(;t&&t!==n;){if(!t.visible)return;t=t.parent}let o=e.material.uuid+`|`+ +!!e.castShadow,s=i.get(o);s||i.set(o,s={mat:e.material,cast:e.castShadow,geos:[]});let c=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();for(let e of Object.keys(c.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&c.deleteAttribute(e);c.applyMatrix4(new Lt().multiplyMatrices(r,e.matrixWorld)),s.geos.push(c),a.push(e)});for(let e of a)e.parent&&e.parent.remove(e);for(let e of i.values()){let t=new W(Vu(e.geos,!1),e.mat);t.castShadow=e.cast,t.receiveShadow=!0,t.name=`static_merged`,n.add(t),e.geos.forEach(e=>e.dispose())}}breakWindow(e){if(e.broken)return;e.broken=!0;let t=e.g.userData.glass;t&&(t.visible=!1);let n=new V;e.g.getWorldPosition(n),n.y=e.opts.y??1.5,this.fx.glass(n,40)}_buildDecals(){for(let[e,t,n]of Yu)this.fx.decal(e,t,n)}_buildSky(){let t=Rd(`sky`);this.sky=new W(new ao(300,24,16),new qr({map:t,side:1,fog:!1,depthWrite:!1})),this.sky.renderOrder=-10,this.scene.add(this.sky);let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=r.createRadialGradient(128,128,0,128,128,128);i.addColorStop(0,`rgba(235,240,255,1)`),i.addColorStop(.22,`rgba(225,232,250,1)`),i.addColorStop(.26,`rgba(160,180,225,0.45)`),i.addColorStop(.6,`rgba(90,110,170,0.12)`),i.addColorStop(1,`rgba(60,80,140,0)`),r.fillStyle=i,r.fillRect(0,0,256,256),r.fillStyle=`rgba(150,160,190,.35)`;for(let[e,t,n]of[[112,118,10],[140,104,7],[124,142,8],[100,98,5]])r.beginPath(),r.arc(e,t,n,0,7),r.fill();this.moon=new Br(new Er({map:new ji(n),fog:!1,depthWrite:!1,transparent:!0})),this.moon.scale.set(150,150,1),this.moon.position.set(-140,140,-190),this.scene.add(this.moon);let a=Rd(`floor_grass`).clone();a.repeat.set(60,60),a.wrapS=a.wrapT=e,a.needsUpdate=!0;let o=new W(new io(320,320),new vo({map:a,roughness:1,color:6715238}));o.rotation.x=-Math.PI/2,o.position.set(40,-.05,40),o.receiveShadow=!1,this.levelRoot[0].add(o),this.ambient=new ls(3817560,.35),this.scene.add(this.ambient),this.hemi=new Uo(4214896,1578e3,.18),this.scene.add(this.hemi),this.moonLight=new cs(9085144,0),this.moonLight.position.set(-40,80,-50),this.scene.add(this.moonLight),this.scene.fog=new bn(395019,.045),this.scene.background=new U(131846)}_buildLights(){for(let e=0;e<bf;e++){let e=new as(0xffc080,0,14,2);e.castShadow=!1,this.scene.add(e),this.pool.push(e)}this.lampSlot=Array(bf).fill(null)}_computePathWalk(){for(let e=0;e<7728;e++)this.pathWalk[e]=this.walk[e];for(let e of this.colliders){if(e.tag===`bars`)continue;let t=Math.floor((e.x0-.3)/2),n=Math.floor((e.x1+.3)/2),r=Math.floor((e.z0-.3)/2),i=Math.floor((e.z1+.3)/2);for(let a=r;a<=i;a++)for(let r=t;r<=n;r++){if(!this.inBounds(r,a))continue;let t=(r+.5)*2,n=(a+.5)*2;t>e.x0-.6&&t<e.x1+.6&&n>e.z0-.6&&n<e.z1+.6&&!this.doorTile[a*84+r]&&(e.x1-e.x0)*(e.z1-e.z0)>.9&&(this.pathWalk[a*84+r]=0)}}}buildFlow(e,t){let n=Math.floor(e/2),r=Math.floor(t/2),i=r*84+n;if(!this.inBounds(n,r))return;this.flow.fill(32767);let a=this.flowQueue,o=0,s=0;for(this.flow[i]=0,a[s++]=i;o<s;){let e=a[o++],t=this.flow[e],n=e%84,r=e/84|0,c=[[n+1,r],[n-1,r],[n,r+1],[n,r-1]];for(let[e,n]of c){if(!this.inBounds(e,n))continue;let r=n*84+e;if(this.flow[r]!==32767||!this.walk[r])continue;let o=this.doorTile[r];o&&!o.passable&&o.kind!==`arch`||!this.pathWalk[r]&&r!==i||(this.flow[r]=t+1,a[s++]=r)}let l=this.portal[e];l>=0&&this.flow[l]===32767&&this.pathWalk[l]&&(this.flow[l]=t+1,a[s++]=l)}this.flowTarget=i}flowStep(e,t){let n=Math.floor(e/2),r=Math.floor(t/2);if(!this.inBounds(n,r))return null;let i=r*84+n,a=this.flow[i],o=-1,s=-1;a===32767&&(a=32766);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!t&&!e)continue;let i=n+t,c=r+e;if(!this.inBounds(i,c))continue;let l=c*84+i,u=this.flow[l];if(u===32767||t&&e&&(this.flow[r*84+i]===32767||this.flow[c*84+n]===32767))continue;let d=u+(t&&e?.4:0);d<a&&(a=d,o=i,s=c)}return o<0?null:{x:(o+.5)*2,z:(s+.5)*2,d:a}}update(e,t,n,r){this.time+=e,this.updateDoors(e),this.sky.position.copy(t),this.moon.position.set(t.x-140,140,t.z-190);let i=Wu(n.z);if(i!==this.frame&&this.setFrame(i),this._visT=(this._visT||0)-e,this._visT<=0){this._visT=.12;for(let e of this.rooms){let t=this.roomGroups[e.id];if(!t)continue;if(e.level!==i&&!e.link){t.visible=!1;continue}let r=n.x,a=n.z+(e.level-i)*92,o=K(r,e.x0,e.x1),s=K(a,e.z0,e.z1),c=Math.hypot(r-o,a-s),l=this.view||Ef.med,u=e.zone===`outdoor`?l.losOut:l.losIn,d=c<(e.level===i?e.zone===`outdoor`?l.out:l.in:l.link);if(!d&&e.level===i&&c<u){let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2,i=Math.min(1.2,(e.x1-e.x0)/4),c=Math.min(1.2,(e.z1-e.z0)/4),l=[[t,n],[e.x0+i,e.z0+c],[e.x1-i,e.z0+c],[e.x0+i,e.z1-c],[e.x1-i,e.z1-c],[t,e.z0+c],[t,e.z1-c],[e.x0+i,n],[e.x1-i,n],[o,s]];for(let[e,t]of l)if(this.los(r,a,e,t)){d=!0;break}}t.visible=d}}if(this._pw!==this.powerOn){this._pw=this.powerOn;for(let e of this.lamps)if(e.elec&&(e.on=this.powerOn,e.glow))for(let t of e.glow)t.material.color.copy(t.userData.baseColor),this.powerOn||t.material.color.multiplyScalar(.1)}let a=this.roomAt(n.x,n.z),o=a?a.zone:r||`indoor`,s=a&&a.fog?a.fog:o===`basement`?.055:.042;this.scene.fog.density=dd(this.scene.fog.density,s,2,e);let c=o===`outdoor`;this.moonLight.intensity=dd(this.moonLight.intensity,c?.9:0,2,e),this.ambient.intensity=dd(this.ambient.intensity,(c?.85:o===`basement`?.55:.62)*(this.powerOn||c?1:.4),2,e),this.hemi.intensity=dd(this.hemi.intensity,(c?.6:.3)*(this.powerOn||c?1:.5),2,e),this.scene.fog.color.setHex(c?659226:395019),this.scene.background.setHex(131846),this.moonLight.position.set(n.x-40,80,n.z-50),this.moonLight.target.position.set(n.x,0,n.z),this.moonLight.target.updateMatrixWorld(),this._updateLamps(e,n,a);let l=this.byType.candles;if(l)for(let e of l)e.flame&&(e.flame.scale.y=1.5+Math.sin(this.time*14+e.x)*.3)}_updateLamps(e,t,n){let r=this.frame,i=[],a=new Set;if(n){a.add(n.id);for(let e of this.doors)(e.open||e.kind===`arch`||e.kind===`gate`)&&e.rooms.has(n.id)&&e.rooms.forEach(e=>a.add(e))}for(let e of this.lamps){if(!e.on&&e.s<.02)continue;let o=e.level!==r;if(o&&!(e.room&&e.room.link))continue;e.fx=e.x,e.fy=e.y+(e.level-r)*Uu,e.fz=e.z+(r-e.level)*92;let s=Math.hypot(e.fx-t.x,e.fz-t.z,(e.fy-((t.elev||0)+1.2))*.4)+(o?4:0);e.room&&n&&e.room.id!==n.id&&!(e.room.link&&n.link)&&(s+=a.has(e.room.id)?5:30),i.push([s,e])}i.sort((e,t)=>e[0]-t[0]);let o=new Set;for(let e=0;e<Math.min(4,i.length);e++)i[e][0]<28&&o.add(i[e][1]);for(let e=0;e<bf;e++){let t=this.lampSlot[e];t&&!o.has(t)&&t.s<.02&&(t.slot=-1,this.lampSlot[e]=null)}for(let e of o){if(e.slot>=0)continue;let t=this.lampSlot.indexOf(null);t>=0&&(e.slot=t,this.lampSlot[t]=e,e.s=0)}for(let t=0;t<bf;t++){let n=this.pool[t],i=this.lampSlot[t];if(!i){n.intensity=0;continue}let a=o.has(i)&&i.on?1:0;i.s=dd(i.s,a,5,e);let s=this.time+i.phase,c=1;i.flicker>0&&(c=1-i.flicker*(.5+.5*Math.sin(s*11)*Math.sin(s*7.3+1)+(Math.random()<.02?.4:0))*.7),this.blackout>0&&(c*=.05),n.position.set(i.x,i.y+(i.level-r)*Uu,i.z+(r-i.level)*92),n.color.copy(i.color),n.distance=i.d,n.intensity=i.I*i.s*c}}floorSurface(e,t){let n=this.roomAt(e,t);return n?n.snd:`stone`}setBlackout(e){this.blackout=e}},Of=500,kf=80,Af=class{constructor(e){this.scene=e;let t=this.dummy=new dn,n=new Fi(1,1,1),r=new qr({color:0xffffff});this.chunks=new gi(n,r,Of),this.chunks.frustumCulled=!1,this.chunks.instanceMatrix.setUsage(We),this.chunkData=[];for(let e=0;e<Of;e++)this.chunkData.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,g:9,size:.05,rest:!1}),t.position.set(0,-100,0),t.scale.setScalar(0),t.updateMatrix(),this.chunks.setMatrixAt(e,t.matrix),this.chunks.setColorAt(e,new U(1,1,1));e.add(this.chunks),this.chunkCursor=0;let i=new no(.5,1),a=new qr({color:0xffffff,transparent:!0,opacity:.18,depthWrite:!1});this.smoke=new gi(i,a,kf),this.smoke.frustumCulled=!1,this.smokeData=[];for(let e=0;e<kf;e++)this.smokeData.push({life:0,max:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,s0:.3,s1:1.2}),t.position.set(0,-100,0),t.scale.setScalar(0),t.updateMatrix(),this.smoke.setMatrixAt(e,t.matrix),this.smoke.setColorAt(e,new U(.4,.4,.4));e.add(this.smoke),this.smokeCursor=0,this.tracers=[];let o=new Fi(1,1,1);for(let t=0;t<10;t++){let t=new W(o,new qr({color:0xffe0a0,transparent:!0,opacity:.8,blending:2,depthWrite:!1}));t.visible=!1,t.userData.life=0,e.add(t),this.tracers.push(t)}this.tracerCursor=0,this.flash=new as(0xffc070,0,14,1.6),this.flash.userData.t=0,e.add(this.flash),this.flashT=0,this.flashPeak=0,this.decals=[];let s=new qr({map:Rd(`blood`),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,color:0xaa8888}),c=new io(1,1);for(let t=0;t<64;t++){let t=new W(c,s);t.rotation.x=-Math.PI/2,t.visible=!1,t.renderOrder=1,e.add(t),this.decals.push(t)}this.decalCursor=0;let l=new Float32Array(420);this.dustPos=l;for(let e=0;e<140;e++)l[e*3]=J(-8,8),l[e*3+1]=J(0,3.5),l[e*3+2]=J(-8,8);let u=new hr;u.setAttribute(`position`,new er(l,3));let d=document.createElement(`canvas`);d.width=d.height=32;let f=d.getContext(`2d`),p=f.createRadialGradient(16,16,0,16,16,16);p.addColorStop(0,`rgba(255,255,255,1)`),p.addColorStop(1,`rgba(255,255,255,0)`),f.fillStyle=p,f.fillRect(0,0,32,32),this.dust=new Oi(u,new Ci({map:new ji(d),color:0xc9bfa6,size:.05,transparent:!0,opacity:.4,sizeAttenuation:!0,depthWrite:!1})),this.dust.frustumCulled=!1,this.dustOrigin=new V,e.add(this.dust),this.t=0}_spawnChunk(e,t,n,r,i,a,o,s,c,l=9){let u=this.chunkCursor++%Of,d=this.chunkData[u];d.life=d.max=o,d.x=e,d.y=t,d.z=n,d.vx=r,d.vy=i,d.vz=a,d.size=s,d.g=l,d.rest=!1,this.chunks.setColorAt(u,c),this.chunks.instanceColor.needsUpdate=!0}blood(e,t,n=10,r=1){let i=new U;for(let a=0;a<n*r;a++){i.setRGB(.35+Math.random()*.25,.02,.02);let n=J(1.5,5);this._spawnChunk(e.x,e.y,e.z,t.x*n*.6+J(-1.5,1.5),t.y*n*.4+J(.5,3),t.z*n*.6+J(-1.5,1.5),J(.5,1.1),J(.03,.07)*r,i.clone(),11)}}sparks(e,t=8,n=0xffd070){let r=new U(n);for(let n=0;n<t;n++)this._spawnChunk(e.x,e.y,e.z,J(-3,3),J(.5,3.5),J(-3,3),J(.2,.5),.035,r,9)}debris(e,t=10,n=5591112){let r=new U(n);for(let n=0;n<t;n++)this._spawnChunk(e.x,e.y,e.z,J(-2.5,2.5),J(.5,3),J(-2.5,2.5),J(.6,1.2),J(.03,.08),r,10)}glass(e,t=30){let n=new U(0x9fc4d6);for(let r=0;r<t;r++)this._spawnChunk(e.x+J(-.6,.6),e.y+J(-.5,.5),e.z+J(-.2,.2),J(-2.5,2.5),J(.5,3),J(-2.5,2.5),J(.8,1.6),J(.03,.08),n,10)}puff(e,t=4,n=1.4,r=[.35,.35,.35],i=.8,a=1.6){for(let o=0;o<t;o++){let t=this.smokeCursor++%kf,o=this.smokeData[t];o.life=o.max=J(a*.7,a*1.2),o.x=e.x+J(-.3,.3),o.y=e.y+J(-.1,.3),o.z=e.z+J(-.3,.3),o.vx=J(-.5,.5),o.vy=i*J(.6,1.2),o.vz=J(-.5,.5),o.s0=n*.3,o.s1=n*J(.8,1.3),this.smoke.setColorAt(t,new U(r[0],r[1],r[2]))}this.smoke.instanceColor.needsUpdate=!0}explosion(e){let t=new U;for(let n=0;n<60;n++)t.setRGB(1,.35+Math.random()*.5,.05),this._spawnChunk(e.x,e.y+.5,e.z,J(-7,7),J(1,8),J(-7,7),J(.4,1),J(.08,.2),t.clone(),6);this.puff({x:e.x,y:e.y+.6,z:e.z},10,3,[.15,.13,.12],1.4,2.4),this.puff({x:e.x,y:e.y+.6,z:e.z},5,2.4,[1,.45,.1],.8,.7),this.flashLight(e,0xff8a30,60,.7)}flashLight(e,t=0xffc070,n=8,r=.07){this.flash.position.set(e.x,e.y,e.z),this.flash.color.setHex(t),this.flashPeak=n,this.flashT=r,this.flashDur=r,this.flash.intensity=n}tracer(e,t){let n=this.tracers[this.tracerCursor++%this.tracers.length],r=e.distanceTo(t);n.position.copy(e).lerp(t,.5),n.lookAt(t),n.scale.set(.012,.012,r),n.visible=!0,n.userData.life=.05}decal(e,t,n=1.2){let r=this.decals[this.decalCursor++%this.decals.length];if(this.levelRoots){let e=this.levelRoots[+(t>=92)];r.parent!==e&&e.add(r)}r.position.set(e,.015+this.decalCursor%7*8e-4,t),r.rotation.z=Math.random()*6.28,r.scale.setScalar(n*J(.8,1.3)),r.visible=!0}update(e,t){this.t+=e;let n=this.dummy;for(let t=0;t<Of;t++){let r=this.chunkData[t];if(r.life<=0)continue;if(r.life-=e,r.life<=0){n.position.set(0,-100,0),n.scale.setScalar(0),n.updateMatrix(),this.chunks.setMatrixAt(t,n.matrix);continue}r.rest||(r.vy-=r.g*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.y<.03&&(r.y=.03,r.rest=!0,r.vx=r.vy=r.vz=0));let i=r.size*Math.min(1,r.life/.25+.001);n.position.set(r.x,r.y,r.z),n.scale.setScalar(i),n.rotation.set(r.life*6,r.life*4,0),n.updateMatrix(),this.chunks.setMatrixAt(t,n.matrix)}this.chunks.instanceMatrix.needsUpdate=!0;for(let t=0;t<kf;t++){let r=this.smokeData[t];if(r.life<=0)continue;if(r.life-=e,r.life<=0){n.position.set(0,-100,0),n.scale.setScalar(0),n.updateMatrix(),this.smoke.setMatrixAt(t,n.matrix);continue}r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e;let i=1-r.life/r.max,a=(r.s0+(r.s1-r.s0)*i)*Math.min(1,r.life*2);n.position.set(r.x,r.y,r.z),n.scale.setScalar(a),n.rotation.set(0,0,0),n.updateMatrix(),this.smoke.setMatrixAt(t,n.matrix)}this.smoke.instanceMatrix.needsUpdate=!0;for(let t of this.tracers)t.visible&&(t.userData.life-=e,t.userData.life<=0&&(t.visible=!1));this.flashT>0&&(this.flashT-=e,this.flash.intensity=Math.max(0,this.flashPeak*(this.flashT/this.flashDur)),this.flashT<=0&&(this.flash.intensity=0));let r=this.dustPos,i=this.dust.position;t&&i.set(t.x,0,t.z);for(let t=0;t<r.length;t+=3)r[t]+=Math.sin(this.t*.3+t)*.1*e,r[t+1]+=Math.sin(this.t*.2+t*2)*.04*e-.02*e,r[t+2]+=Math.cos(this.t*.25+t)*.1*e,r[t+1]<0&&(r[t+1]=3.5),r[t]>8&&(r[t]-=16),r[t]<-8&&(r[t]+=16),r[t+2]>8&&(r[t+2]-=16),r[t+2]<-8&&(r[t+2]+=16);this.dust.geometry.attributes.position.needsUpdate=!0}},jf=class{constructor(){this.ctx=null,this.volume=.8,this.ready=!1,this.zone=`indoor`,this.tension=0,this.targetTension=0,this.safe=!1,this.boss=!1,this._evTimer=6,this._mbTimer=0,this._bossTimer=0,this._noteIdx=0,this.layers={}}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.volume;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=6,n.attack.value=.003,n.release.value=.2,this.master.connect(n),n.connect(t.destination),this.reverb=t.createConvolver();let r=t.sampleRate*2.4,i=t.createBuffer(2,r,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<r;e++)t[e]=(Math.random()*2-1)*(1-e/r)**2.6}this.reverb.buffer=i,this.wet=t.createGain(),this.wet.gain.value=.55,this.reverb.connect(this.wet),this.wet.connect(this.master);let a=t.createBuffer(1,t.sampleRate*2,t.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;this.noiseBuf=a,this._buildAmbient(),this.ready=!0}setVolume(e){this.volume=e,this.master&&(this.master.gain.value=e)}_buildAmbient(){let e=this.ctx,t=(t,n,r)=>{let i=e.createOscillator();i.type=t,i.frequency.value=n;let a=e.createGain();return a.gain.value=r,i.connect(a),i.start(),{o:i,gn:a}},n=e.createGain();n.gain.value=0;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=180,r.Q.value=3,[t(`sawtooth`,55,.5),t(`sawtooth`,55.6,.5),t(`triangle`,82.4,.4)].forEach(e=>e.gn.connect(r)),r.connect(n),n.connect(this.master);let i=e.createOscillator();i.frequency.value=.07;let a=e.createGain();a.gain.value=60,i.connect(a),a.connect(r.frequency),i.start(),this.layers.drone=n;let o=e.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=420,s.Q.value=.8;let c=e.createGain();c.gain.value=0,o.connect(s),s.connect(c),c.connect(this.master),o.start();let l=e.createOscillator();l.frequency.value=.11;let u=e.createGain();u.gain.value=250,l.connect(u),u.connect(s.frequency),l.start(),this.layers.wind=c;let d=e.createBufferSource();d.buffer=this.noiseBuf,d.loop=!0;let f=e.createBiquadFilter();f.type=`lowpass`,f.frequency.value=140;let p=e.createGain();p.gain.value=.04,d.connect(f),f.connect(p),p.connect(this.master),d.start(),this.layers.room=p;let m=e.createGain();m.gain.value=0,[t(`sine`,466.2,.5),t(`sine`,493.9,.5),t(`sine`,311.1,.4)].forEach(e=>e.gn.connect(m)),m.connect(this.master);let h=e.createOscillator();h.frequency.value=5.5;let g=e.createGain();g.gain.value=.3,h.connect(g),g.connect(m.gain),h.start(),this.layers.tension=m;let _=t(`sawtooth`,100,.25),v=e.createBiquadFilter();v.type=`lowpass`,v.frequency.value=400;let y=e.createGain();y.gain.value=0,_.gn.connect(v),v.connect(y),y.connect(this.master),this.layers.hum=y}setZone(e){this.zone=e}setTension(e){this.targetTension=K(e,0,1)}setHum(e){this.ready&&this.layers.hum.gain.setTargetAtTime(e*.02,this.ctx.currentTime,.5)}setListener(e,t){if(!this.ready)return;this.lpos=e,this.lfwd=t;let n=this.ctx.listener;n.positionX?(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=t.x,n.forwardY.value=0,n.forwardZ.value=t.z,n.upX.value=0,n.upY.value=1,n.upZ.value=0):n.setPosition&&(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,0,t.z,0,1,0))}update(e,t){if(!this.ready)return;let n=this.ctx.currentTime;this.tension+=(this.targetTension-this.tension)*Math.min(1,e*.8);let r=this.zone!==`outdoor`,i=(this.safe?0:.035+this.tension*.05)*(this.boss?1.6:1)*.18;if(this.layers.drone.gain.setTargetAtTime(i,n,.8),this.layers.wind.gain.setTargetAtTime(r?.002:.011,n,1),this.layers.tension.gain.setTargetAtTime((this.tension*.018+(this.boss?.012:0))*.2,n,.5),this.layers.room.gain.setTargetAtTime(this.zone===`basement`?.07:.035,n,1),!this.safe&&(this._evTimer-=e,this._evTimer<=0)){this._evTimer=J(16,36);let e=t&&t.playerPos?{x:t.playerPos.x+J(-14,14),y:1.5,z:t.playerPos.z+J(-14,14)}:null,n=Math.random();n<.4?this.creak(e,.2):n<.75?this.thump(e,.2):this.distantMoan(e,.2)}if(this.safe&&(this._mbTimer-=e,this._mbTimer<=0)){let e=[659.3,587.3,523.3,493.9,440,523.3,493.9,392,440,493.9,523.3,587.3],t=e[this._noteIdx++%e.length];this._tone({type:`sine`,f0:t,dur:1.6,gain:.04,attack:.005,wet:.7}),this._tone({type:`sine`,f0:t*2.01,dur:.9,gain:.015,attack:.005,wet:.7}),this._mbTimer=.42+(this._noteIdx%12==0?.8:0)}this.boss&&(this._bossTimer-=e,this._bossTimer<=0&&(this._bossTimer=.55,this._tone({type:`sine`,f0:90,f1:38,dur:.35,gain:.18,attack:.002}),Math.random()<.5&&this._tone({type:`sawtooth`,f0:98*ad([1,1.06,1.5]),dur:.5,gain:.02,attack:.1,filter:500})))}_route(e,t,n=.15,r=1){let i=this.ctx,a=e;if(t){let o=this.lpos||{x:0,y:1.5,z:0},s=this.lfwd||{x:0,z:1},c=t.x-o.x,l=(t.y??1.2)-o.y,u=t.z-o.z,d=Math.hypot(c,l,u),f=Math.hypot(c,u)||1,p=(c*-s.z+u*s.x)/f,m=(c*s.x+u*s.z)/f,h=this.occluder?this.occluder(t):!1,g=i.createBiquadFilter();g.type=`lowpass`;let _=h?520+Math.max(0,600-d*30):Math.max(2200,15e3-d*380);m<0&&(_*=1+m*.62),g.frequency.value=Math.max(380,_),g.Q.value=.5;let v=i.createGain();v.gain.value=(h?.6:1)*(t.vol||1)*1.35,e.connect(g),g.connect(v);let y=i.createPanner();y.panningModel=`HRTF`,y.distanceModel=`inverse`,y.refDistance=3.2,y.rolloffFactor=1.05,y.maxDistance=120,y.positionX?(y.positionX.value=t.x,y.positionY.value=t.y??1.2,y.positionZ.value=t.z):y.setPosition(t.x,t.y??1.2,t.z),v.connect(y);let b=y;if(i.createStereoPanner){let e=i.createStereoPanner();e.pan.value=Math.max(-.85,Math.min(.85,p*.75)),y.connect(e),b=e}a=b,n=Math.min(.9,(h?n*.6:n)+Math.min(.3,d/60)),setTimeout(()=>{try{y.disconnect(),g.disconnect(),v.disconnect(),b.disconnect()}catch{}},(r+1.5)*1e3)}if(a.connect(this.master),n>0){let e=i.createGain();e.gain.value=n,a.connect(e),e.connect(this.reverb),setTimeout(()=>{try{e.disconnect()}catch{}},(r+3)*1e3)}}_env(e,t,n,r,i){e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(i,t+Math.max(n,.001)),e.gain.exponentialRampToValueAtTime(1e-4,t+r)}_noise({dur:e=.2,filter:t=`bandpass`,freq:n=1e3,f1:r=null,q:i=1,gain:a=.3,attack:o=.002,pos:s=null,wet:c=.15,delay:l=0}){if(!this.ready)return;let u=this.ctx,d=u.currentTime+l,f=u.createBufferSource();f.buffer=this.noiseBuf,f.loop=!0;let p=u.createBiquadFilter();p.type=t,p.frequency.setValueAtTime(n,d),p.Q.value=i,r&&p.frequency.exponentialRampToValueAtTime(r,d+e);let m=u.createGain();this._env(m,d,o,e,a),f.connect(p),p.connect(m),this._route(m,s,c,e),f.start(d,Math.random()),f.stop(d+e+.05)}_tone({type:e=`sine`,f0:t=200,f1:n=null,dur:r=.3,gain:i=.2,attack:a=.005,pos:o=null,wet:s=.1,filter:c=0,vib:l=0,delay:u=0}){if(!this.ready)return;let d=this.ctx,f=d.currentTime+u,p=d.createOscillator();p.type=e,p.frequency.setValueAtTime(t,f),n&&p.frequency.exponentialRampToValueAtTime(n,f+r);let m=d.createGain();this._env(m,f,a,r,i);let h=p;if(c){let e=d.createBiquadFilter();e.type=`lowpass`,e.frequency.value=c,p.connect(e),h=e}if(l){let e=d.createOscillator();e.frequency.value=l;let n=d.createGain();n.gain.value=t*.06,e.connect(n),n.connect(p.frequency),e.start(f),e.stop(f+r+.05)}h.connect(m),this._route(m,o,s,r),p.start(f),p.stop(f+r+.05)}_v(e,t){return e&&{x:e.x,y:e.y,z:e.z,vol:(e.vol||1)*t}}_voice({f0:e=100,f1:t=null,dur:n=1,formants:r=[[500,6,1],[1100,8,.6]],gain:i=.2,attack:a=.08,vib:o=5,vibDepth:s=.035,trem:c=0,noise:l=.2,pos:u=null,wet:d=.3,delay:f=0,type:p=`sawtooth`,jitter:m=.02}){if(!this.ready)return;let h=this.ctx,g=h.currentTime+f,_=h.createOscillator();if(_.type=p,_.frequency.setValueAtTime(e,g),t&&_.frequency.exponentialRampToValueAtTime(Math.max(20,t),g+n),o){let t=h.createOscillator();t.frequency.value=o*J(.9,1.1);let r=h.createGain();r.gain.value=e*s,t.connect(r),r.connect(_.frequency),t.start(g),t.stop(g+n+.1)}if(m){let t=h.createOscillator();t.frequency.value=J(13,23);let r=h.createGain();r.gain.value=e*m,t.connect(r),r.connect(_.frequency),t.start(g),t.stop(g+n+.1)}let v=h.createGain();v.gain.value=1,_.connect(v);let y=null;if(l>0){let e=h.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0,y=h.createGain(),y.gain.value=l,e.connect(y),e.start(g,Math.random()),e.stop(g+n+.1)}let b=h.createGain();if(this._env(b,g,a,n,i),c){let e=h.createOscillator();e.frequency.value=c;let t=h.createGain();t.gain.value=i*.35,e.connect(t),t.connect(b.gain),e.start(g),e.stop(g+n+.1)}for(let[e,t,i,a]of r){let r=h.createBiquadFilter();r.type=`bandpass`,r.Q.value=t,r.frequency.setValueAtTime(e,g),a&&r.frequency.linearRampToValueAtTime(a,g+n);let o=h.createGain();o.gain.value=i,v.connect(r),y&&y.connect(r),r.connect(o),o.connect(b)}this._route(b,u,d,n),_.start(g),_.stop(g+n+.1)}shot(e=`pistol`,t=null){this.ready&&(e===`shotgun`?(this._noise({dur:.035,filter:`highpass`,freq:2200,gain:1,wet:.1,pos:t}),this._noise({dur:.45,filter:`bandpass`,freq:3200,f1:260,q:.6,gain:.95,wet:.55,pos:t}),this._noise({dur:.55,filter:`lowpass`,freq:1400,f1:120,gain:.8,wet:.5,pos:t}),this._tone({type:`sine`,f0:125,f1:28,dur:.55,gain:1,pos:t}),this._tone({type:`triangle`,f0:75,f1:30,dur:.4,gain:.55,pos:t}),this._noise({dur:.6,filter:`lowpass`,freq:900,f1:150,gain:.28,delay:.13,wet:.7,pos:t}),this._noise({dur:.7,filter:`lowpass`,freq:600,f1:120,gain:.14,delay:.29,wet:.8,pos:t}),[.95,1.07].forEach((e,n)=>this._tone({type:`sine`,f0:3300+n*900,dur:.07,gain:.05,delay:e,pos:t}))):e===`smg`?(this._noise({dur:.025,filter:`highpass`,freq:3600,gain:.7,wet:.08,pos:t}),this._noise({dur:.11,filter:`bandpass`,freq:4200,f1:700,q:.8,gain:.5,wet:.35,pos:t}),this._tone({type:`sine`,f0:240,f1:70,dur:.12,gain:.5,pos:t}),this._noise({dur:.25,filter:`lowpass`,freq:900,f1:200,gain:.1,delay:.07,wet:.7,pos:t})):e===`magnum`?(this._noise({dur:.03,filter:`highpass`,freq:2600,gain:1,wet:.1,pos:t}),this._noise({dur:.38,filter:`bandpass`,freq:2600,f1:220,q:.6,gain:.9,wet:.55,pos:t}),this._tone({type:`sine`,f0:150,f1:24,dur:.6,gain:1.1,pos:t}),this._tone({type:`triangle`,f0:70,f1:28,dur:.45,gain:.6,pos:t}),this._noise({dur:.7,filter:`lowpass`,freq:800,f1:110,gain:.3,delay:.14,wet:.8,pos:t}),this._noise({dur:.8,filter:`lowpass`,freq:520,f1:100,gain:.16,delay:.32,wet:.85,pos:t})):(this._noise({dur:.03,filter:`highpass`,freq:3e3,gain:.9,wet:.1,pos:t}),this._noise({dur:.2,filter:`bandpass`,freq:3800,f1:420,q:.7,gain:.7,wet:.45,pos:t}),this._tone({type:`sine`,f0:190,f1:42,dur:.26,gain:.85,pos:t}),this._tone({type:`triangle`,f0:95,f1:45,dur:.18,gain:.35,pos:t}),this._noise({dur:.4,filter:`lowpass`,freq:1100,f1:160,gain:.2,delay:.1,wet:.7,pos:t}),this._noise({dur:.5,filter:`lowpass`,freq:700,f1:140,gain:.09,delay:.22,wet:.8,pos:t}),[.34,.41,.47].forEach((e,n)=>this._tone({type:`sine`,f0:3600+n*700,dur:.06,gain:.04,delay:e,pos:t}))))}dryFire(){this._noise({dur:.05,freq:3e3,q:4,gain:.25,wet:.05}),this._tone({type:`square`,f0:1200,dur:.03,gain:.04})}reload(e=`pistol`){(e===`shotgun`?[0,.35,.7]:e===`magnum`?[0,.3,.6,1.2,1.7,2.1]:e===`smg`?[0,.5,1,1.4]:[0,.45,.9]).forEach((e,t)=>{this._noise({dur:.06,freq:1400+t*400,q:5,gain:.3,delay:e,wet:.05}),this._tone({type:`square`,f0:220+t*90,dur:.05,gain:.04,delay:e})})}pump(){this._noise({dur:.08,freq:900,q:3,gain:.35}),this._noise({dur:.08,freq:1300,q:3,gain:.35,delay:.18})}step(e=`wood`,t=1,n=null){let r={wood:[380,2.5],stone:[700,3],tile:[1100,4],carpet:[220,1],grass:[300,1],metal:[1500,5],gravel:[900,1.5]}[e]||[400,2];this._noise({dur:.09,filter:`bandpass`,freq:r[0]*J(.85,1.15),q:r[1],gain:.16*t,wet:e===`stone`||e===`tile`?.35:.12,pos:n}),this._tone({type:`sine`,f0:90,f1:55,dur:.07,gain:.1*t,pos:n})}hurt(){this._noise({dur:.3,filter:`bandpass`,freq:900,f1:500,q:2,gain:.35,wet:.2}),this._tone({type:`sawtooth`,f0:320,f1:190,dur:.35,gain:.12,filter:1200,vib:28})}enemyStep(e,t,n=`wood`){t=this._v(t,2.4);let r=n===`stone`||n===`tile`||n===`gravel`;e===`dog`?(this._noise({dur:.05,filter:`bandpass`,freq:r?2600:1500,q:3,gain:.16,pos:t,wet:.2}),this._noise({dur:.05,filter:`bandpass`,freq:r?2200:1300,q:3,gain:.12,pos:t,wet:.2,delay:.07})):e===`brute`?(this._tone({type:`sine`,f0:75,f1:38,dur:.22,gain:.5,pos:t,wet:.3}),this._noise({dur:.14,filter:`lowpass`,freq:500,gain:.35,pos:t,wet:.3})):e===`crawler`?this._noise({dur:.28,filter:`bandpass`,freq:420,f1:260,q:1.4,gain:.22,pos:t,wet:.2}):(this._noise({dur:.11,filter:`bandpass`,freq:r?900:380,q:2,gain:.26,pos:t,wet:.25}),this._tone({type:`sine`,f0:85,f1:50,dur:.1,gain:.2,pos:t}))}grabStart(e){e=this._v(e,1.6),this._noise({dur:.35,filter:`lowpass`,freq:900,f1:200,gain:.7,pos:e,wet:.2}),this._tone({type:`sawtooth`,f0:220,f1:110,dur:.6,gain:.25,filter:1e3,vib:24,pos:e}),this._tone({type:`sine`,f0:70,f1:30,dur:.5,gain:.8})}lunge(e){e=this._v(e,1.6),this._noise({dur:.22,filter:`bandpass`,freq:400,f1:2200,q:1.2,gain:.55,pos:e,wet:.2}),this._tone({type:`sine`,f0:200,f1:90,dur:.2,gain:.3,pos:e})}qteTick(){this._tone({type:`sine`,f0:700,dur:.05,gain:.07})}qteCue(){this._tone({type:`sine`,f0:95,f1:55,dur:.18,gain:.7}),this._noise({dur:.06,filter:`highpass`,freq:3e3,gain:.25})}qteHit(){this._tone({type:`sine`,f0:660,dur:.12,gain:.18}),this._tone({type:`sine`,f0:990,dur:.18,gain:.14,delay:.07}),this._noise({dur:.18,filter:`lowpass`,freq:1800,f1:300,gain:.5,wet:.2})}qteMiss(){this._tone({type:`sawtooth`,f0:180,f1:70,dur:.3,gain:.2,filter:700})}struggle(){this._noise({dur:.1,filter:`bandpass`,freq:700,q:1.5,gain:.32,wet:.1}),this._tone({type:`sine`,f0:140,f1:70,dur:.1,gain:.3})}bite(e){e=this._v(e,1.8),this._noise({dur:.18,filter:`bandpass`,freq:1400,f1:500,q:2,gain:.55,pos:e,wet:.15}),this._noise({dur:.25,filter:`lowpass`,freq:700,gain:.5,pos:e,wet:.15,delay:.04}),this._tone({type:`sawtooth`,f0:260,f1:120,dur:.3,gain:.2,filter:900,vib:30,pos:e})}breakFree(e){this._noise({dur:.25,filter:`lowpass`,freq:1800,f1:200,gain:.8,pos:e,wet:.25}),this._tone({type:`sine`,f0:120,f1:35,dur:.35,gain:.9,pos:e})}jumpscare(e=`zombie`){let t=e===`dog`,n=e===`boss`;this._tone({type:`sawtooth`,f0:t?500:380,f1:t?1500:1900,dur:1.1,gain:.32,attack:.004,filter:5e3,vib:38}),this._tone({type:`square`,f0:t?740:560,f1:t?2100:2600,dur:.9,gain:.12,attack:.004,filter:6e3,vib:55}),this._noise({dur:.9,filter:`highpass`,freq:1800,gain:.55,attack:.002}),this._noise({dur:.35,filter:`lowpass`,freq:600,f1:60,gain:1,attack:.001}),this._tone({type:`sine`,f0:90,f1:n?18:30,dur:.9,gain:1,attack:.001})}death(){this._tone({type:`sawtooth`,f0:280,f1:80,dur:1.2,gain:.18,filter:900,vib:14}),this._tone({type:`sine`,f0:60,f1:30,dur:1.4,gain:.5})}slash(e=!1){this._noise({dur:.16,filter:`bandpass`,freq:3200,f1:1200,q:1.5,gain:.35,attack:.01}),this._tone({type:`sine`,f0:900,f1:400,dur:.12,gain:.04,attack:.005}),e&&this._noise({dur:.1,filter:`bandpass`,freq:600,q:3,gain:.5,delay:.07})}flesh(e,t=!1){this._noise({dur:.12,filter:`lowpass`,freq:900,q:1,gain:t?.7:.5,wet:.2,pos:e}),this._tone({type:`sine`,f0:t?150:100,f1:50,dur:.12,gain:.5,pos:e})}groan(e,t=0){e=this._v(e,3.4);let n=92*[[1,0],[.88,1],[1.18,2]][t%3][0]*J(.9,1.15),r=J(1.2,2),i=t%2?[[330,7,1,620],[880,9,.7,1150],[2300,12,.18]]:[[420,7,1,760],[1e3,8,.6,1300],[2600,12,.2]];this._voice({f0:n*1.25,f1:n*.78,dur:r,formants:i,gain:.3,attack:.25,vib:J(4,7),trem:J(3,6),noise:.45,pos:e,wet:.4}),this._noise({dur:r*.7,filter:`bandpass`,freq:1800,q:1.2,gain:.025,attack:.3,pos:e,wet:.3,delay:.1})}zombieAttack(e){e=this._v(e,2.2),this._voice({f0:190,f1:85,dur:.55,formants:[[700,5,1,450],[1400,7,.8,900],[2800,10,.3]],gain:.34,attack:.03,vib:22,noise:.7,pos:e,wet:.3}),this._noise({dur:.3,filter:`bandpass`,freq:2200,q:1,gain:.12,pos:e,delay:.05})}zombieHurt(e){e=this._v(e,2),this._voice({f0:170,f1:110,dur:.38,formants:[[520,6,1,700],[1250,8,.6],[2500,10,.2]],gain:.26,attack:.02,vib:9,noise:.5,pos:e,wet:.3})}zombieDie(e,t=`zombie`){e=this._v(e,2.2);let n=t===`brute`?.65:1;this._voice({f0:150*n,f1:48*n,dur:1.4,formants:[[500,6,1,280],[1e3,8,.6,500],[2200,10,.15]],gain:.3,attack:.04,vib:6,trem:5,noise:.5,pos:e,wet:.5}),this._noise({dur:.5,filter:`lowpass`,freq:500,gain:.35,pos:e,delay:.9,wet:.3}),this._tone({type:`sine`,f0:70,f1:30,dur:.3,gain:.5,delay:1,pos:e})}brute(e){e=this._v(e,2.2),this._voice({f0:78,f1:42,dur:1.1,formants:[[320,5,1,500],[700,6,.8],[1500,8,.3]],gain:.42,attack:.05,vib:11,trem:9,noise:.5,pos:e,wet:.5})}crawlerHiss(e){e=this._v(e,2.4),this._noise({dur:.9,filter:`bandpass`,freq:4200,f1:2600,q:2.5,gain:.16,attack:.1,pos:e,wet:.25}),this._voice({f0:120,f1:70,dur:.9,formants:[[600,6,1],[1500,8,.5]],gain:.14,attack:.1,vib:30,noise:.8,pos:e,wet:.3})}growl(e){e=this._v(e,2.2),this._voice({f0:62,f1:48,dur:1.1,formants:[[260,6,1],[620,7,.7],[1500,8,.2]],gain:.28,attack:.1,vib:4,trem:24,noise:.7,pos:e,wet:.3})}bark(e){e=this._v(e,2);let t=(t,n)=>this._voice({f0:420*n,f1:230*n,dur:.17,formants:[[760,6,1,600],[1700,9,.7],[3100,12,.25]],gain:.42,attack:.006,vib:0,noise:.9,pos:e,wet:.45,delay:t,jitter:.04});t(0,1),t(.24,.93),this._noise({dur:.1,filter:`highpass`,freq:2500,gain:.18,pos:e})}dogYelp(e){e=this._v(e,2),this._voice({f0:800,f1:1400,dur:.22,formants:[[1200,8,1],[2600,10,.5]],gain:.25,attack:.01,vib:14,noise:.2,pos:e,wet:.3})}stairsStep(){for(let e=0;e<6;e++)this._noise({dur:.07,filter:`lowpass`,freq:520,f1:180,gain:.32,attack:.002,delay:e*.075,wet:.2}),this._tone({type:`sine`,f0:95,f1:55,dur:.09,gain:.3,attack:.002,delay:e*.075})}ghostAppear(e){this._noise({dur:2.2,filter:`bandpass`,freq:1500,f1:3200,q:8,gain:.1,attack:1,pos:e,wet:.8}),this._voice({f0:540,f1:520,dur:2.2,formants:[[900,12,1],[2300,14,.5]],gain:.06,attack:1.2,vib:5,vibDepth:.02,noise:.15,type:`sine`,pos:e,wet:.9}),[0,.5,1].forEach((t,n)=>this._tone({type:`sine`,f0:[880,740,659][n],dur:.9,gain:.025,attack:.02,delay:t,pos:e,wet:.9}))}ghostWail(e){this._voice({f0:520,f1:900,dur:.7,formants:[[1100,10,1,1700],[2600,14,.5]],gain:.12,attack:.1,vib:7,noise:.35,type:`sawtooth`,pos:e,wet:.9})}ghostSuck(){this._noise({dur:.34,filter:`bandpass`,freq:300,f1:4200,q:3,gain:.45,attack:.04,wet:.5}),this._tone({type:`sine`,f0:60,f1:28,dur:.34,gain:.5,attack:.02}),this._tone({type:`sawtooth`,f0:220,f1:1400,dur:.34,gain:.05,attack:.1,filter:1800,wet:.7})}ghostScream(){this._voice({f0:620,f1:2100,dur:1.1,formants:[[1400,6,1,2300],[3200,8,.8],[800,6,.6]],gain:.55,attack:.003,vib:30,trem:14,noise:.5,wet:.75}),this._voice({f0:655,f1:2250,dur:1,formants:[[1500,7,1],[3400,9,.7]],gain:.3,attack:.003,vib:38,noise:.4,wet:.7,delay:.03}),this._voice({f0:930,f1:3e3,dur:.9,formants:[[2e3,8,1],[4200,10,.5]],gain:.22,attack:.004,vib:46,noise:.3,type:`square`,wet:.6}),this._voice({f0:310,f1:150,dur:1.2,formants:[[700,5,1],[1500,7,.6]],gain:.28,attack:.01,vib:11,noise:.45,wet:.8,delay:.08}),this._noise({dur:.9,filter:`highpass`,freq:2200,gain:.5,attack:.002,wet:.6}),this._tone({type:`sine`,f0:90,f1:24,dur:.9,gain:1,attack:.002}),this._noise({dur:.25,filter:`lowpass`,freq:400,gain:.9,attack:.001,wet:.2}),this._tone({type:`sine`,f0:6200,dur:1.4,gain:.05,attack:.3,delay:.5,wet:.2})}bossRoar(e){this._tone({type:`sawtooth`,f0:70,f1:35,dur:2.4,gain:.5,attack:.1,filter:500,vib:9,pos:e,wet:.6}),this._tone({type:`sawtooth`,f0:140,f1:60,dur:2,gain:.25,attack:.1,filter:900,vib:17,pos:e,wet:.6}),this._noise({dur:2.2,filter:`bandpass`,freq:500,q:1.5,gain:.35,attack:.15,pos:e,wet:.5})}rumble(e,t=8){this._tone({type:`sine`,f0:34,f1:52,dur:t,gain:.7,attack:Math.min(2,t*.4),pos:null,wet:.3}),this._tone({type:`sawtooth`,f0:48,f1:30,dur:t,gain:.22,attack:Math.min(2.5,t*.5),filter:180,vib:7,wet:.4}),this._noise({dur:t,filter:`lowpass`,freq:140,f1:320,gain:.7,attack:Math.min(2.5,t*.5),wet:.3});for(let n=0;n<Math.floor(t*1.6);n++)this._noise({dur:.5,filter:`lowpass`,freq:500,f1:120,gain:.12+Math.random()*.12,delay:Math.random()*t,pos:e,wet:.5})}crack(e){this._noise({dur:.09,filter:`highpass`,freq:2200,gain:.8,attack:.001,pos:this._v(e,2),wet:.4}),this._noise({dur:.5,filter:`bandpass`,freq:900,f1:200,q:2,gain:.7,attack:.002,pos:this._v(e,2),wet:.5}),this._tone({type:`sine`,f0:120,f1:36,dur:.5,gain:.8,pos:this._v(e,2),wet:.4})}dig(e){this._noise({dur:.32,filter:`bandpass`,freq:1400,f1:500,q:1.2,gain:.5,attack:.02,pos:this._v(e,2),wet:.3}),this._noise({dur:.12,filter:`lowpass`,freq:700,gain:.45,delay:.18,pos:this._v(e,2),wet:.3})}armBurst(e){e=this._v(e,2.4),this._noise({dur:1.2,filter:`lowpass`,freq:2400,f1:120,gain:1,attack:.003,pos:e,wet:.5}),this._tone({type:`sine`,f0:110,f1:24,dur:1,gain:1,pos:e,wet:.4}),this._noise({dur:.4,filter:`bandpass`,freq:500,f1:1400,q:3,gain:.5,delay:.05,pos:e,wet:.4}),this._voice({f0:80,f1:50,dur:.9,formants:[[500,6,1],[900,8,.6]],gain:.35,attack:.02,noise:.4,pos:e,wet:.5})}thrown(e){e=this._v(e,2),this._noise({dur:.5,filter:`bandpass`,freq:300,f1:1200,q:2,gain:.6,attack:.01,pos:e,wet:.4}),this._voice({f0:150,f1:260,dur:.7,formants:[[800,8,1],[1200,10,.5]],gain:.35,attack:.02,vib:8,noise:.3,pos:e,wet:.5})}bodyLand(e){e=this._v(e,2),this._tone({type:`sine`,f0:90,f1:28,dur:.45,gain:.9,pos:e,wet:.4}),this._noise({dur:.3,filter:`lowpass`,freq:600,f1:150,gain:.8,pos:e,wet:.4}),this._noise({dur:.18,filter:`bandpass`,freq:400,q:2,gain:.4,delay:.05,pos:e,wet:.3})}suck(e){e=this._v(e,1.8),this._noise({dur:1.3,filter:`bandpass`,freq:300,f1:1800,q:4,gain:.35,attack:.3,pos:e,wet:.5}),this._voice({f0:110,f1:330,dur:1.2,formants:[[600,8,1],[1e3,10,.5]],gain:.22,attack:.1,vib:9,noise:.35,pos:e,wet:.6})}squelch(e){e=this._v(e,2.2),this._noise({dur:.35,filter:`bandpass`,freq:250,f1:900,q:5,gain:.9,attack:.003,pos:e,wet:.4}),this._noise({dur:.2,filter:`bandpass`,freq:1100,f1:400,q:6,gain:.5,delay:.08,pos:e,wet:.4}),this._tone({type:`sine`,f0:140,f1:40,dur:.4,gain:.8,pos:e,wet:.4})}hammerForm(e){e=this._v(e,2.2),this._tone({type:`sine`,f0:70,f1:22,dur:1.4,gain:1,pos:e,wet:.5}),this._noise({dur:1,filter:`bandpass`,freq:200,f1:700,q:3,gain:.8,attack:.01,pos:e,wet:.5});for(let t=0;t<5;t++)this.squelch({x:e.x,y:e.y,z:e.z})}bossScream(){let e=(e,t,n,r=.6)=>this._voice({f0:e,f1:t,dur:3.1,formants:[[780,7,1,520],[1250,9,.7,1500],[2600,12,.35,1800]],gain:n,attack:.12,vib:7,vibDepth:.03,trem:11,noise:.28,type:`sawtooth`,wet:r,jitter:.04});e(95,140,.55),e(70,105,.45),e(190,260,.2),e(48,36,.4,.5),this._tone({type:`sawtooth`,f0:55,f1:32,dur:3.2,gain:.3,attack:.15,filter:420,vib:14,wet:.5}),this._noise({dur:3,filter:`bandpass`,freq:900,f1:380,q:1.2,gain:.35,attack:.1,wet:.5}),this._noise({dur:.5,filter:`highpass`,freq:3e3,gain:.3,attack:.01,delay:.1,wet:.5})}bossThud(e){this._tone({type:`sine`,f0:80,f1:25,dur:.5,gain:.9,pos:e,wet:.4}),this._noise({dur:.35,filter:`lowpass`,freq:400,gain:.6,pos:e})}slam(e){this._tone({type:`sine`,f0:100,f1:22,dur:.8,gain:1,pos:e,wet:.5}),this._noise({dur:.6,filter:`lowpass`,freq:1200,f1:100,gain:.8,pos:e,wet:.5})}explosion(e){this._noise({dur:1.4,filter:`lowpass`,freq:3e3,f1:80,gain:1,pos:e,wet:.6}),this._tone({type:`sine`,f0:90,f1:20,dur:1.2,gain:1,pos:e})}glass(e){for(let t=0;t<7;t++)this._noise({dur:.15,filter:`highpass`,freq:3500+t*500,q:4,gain:.3,delay:t*.04,pos:e,wet:.3});this._noise({dur:.35,filter:`highpass`,freq:2500,gain:.5,pos:e})}creak(e=null,t=1){let n=J(70,130);this._tone({type:`sawtooth`,f0:n,f1:n*J(1.3,1.8),dur:J(.7,1.4),gain:.05*t,attack:.1,filter:900,vib:11,pos:e,wet:.5}),this._noise({dur:1,filter:`bandpass`,freq:600,f1:1300,q:8,gain:.03*t,pos:e,wet:.5})}thump(e=null,t=1){this._tone({type:`sine`,f0:70,f1:30,dur:.4,gain:.5*t,pos:e,wet:.6}),this._noise({dur:.2,filter:`lowpass`,freq:300,gain:.3*t,pos:e,wet:.6})}distantMoan(e=null,t=1){this._tone({type:`sawtooth`,f0:90,f1:65,dur:2.2,gain:.05*t,attack:.5,filter:500,vib:5,pos:e,wet:.8})}doorOpen(e){this.creak(e),this._noise({dur:.1,filter:`lowpass`,freq:500,gain:.25,pos:e})}doorClose(e){this._tone({type:`sine`,f0:110,f1:40,dur:.25,gain:.5,pos:e}),this._noise({dur:.12,filter:`lowpass`,freq:700,gain:.35,pos:e})}doorLocked(e){for(let t=0;t<3;t++)this._noise({dur:.07,freq:500+t*80,q:6,gain:.3,delay:t*.09,pos:e});this._tone({type:`square`,f0:140,dur:.05,gain:.07})}unlock(){this._noise({dur:.05,freq:3e3,q:8,gain:.35}),this._noise({dur:.05,freq:2e3,q:8,gain:.35,delay:.12}),this._tone({type:`sine`,f0:880,dur:.4,gain:.07,delay:.2,wet:.5})}pickup(){this._tone({type:`sine`,f0:880,dur:.5,gain:.1,wet:.5}),this._tone({type:`sine`,f0:1320,dur:.6,gain:.07,delay:.08,wet:.5})}keyPickup(){this.pickup(),this._tone({type:`sine`,f0:1760,dur:.9,gain:.06,delay:.2,wet:.7}),this._noise({dur:.1,freq:6e3,q:5,gain:.15})}heal(){this._tone({type:`sine`,f0:440,f1:880,dur:.6,gain:.1,wet:.5}),this._noise({dur:.5,filter:`highpass`,freq:3e3,gain:.07})}paper(){this._noise({dur:.25,filter:`highpass`,freq:2500,q:.5,gain:.18,attack:.05})}typewriter(){for(let e=0;e<6;e++)this._noise({dur:.04,freq:2200,q:6,gain:.25,delay:e*.1,wet:.2});this._tone({type:`sine`,f0:1500,dur:.6,gain:.07,delay:.7,wet:.5})}saved(){[523.3,659.3,784,1046.5].forEach((e,t)=>this._tone({type:`sine`,f0:e,dur:1.2,gain:.08,delay:t*.14,wet:.7}))}heartbeat(e=1){this._tone({type:`sine`,f0:62,f1:40,dur:.18,gain:.5*e}),this._tone({type:`sine`,f0:58,f1:38,dur:.2,gain:.35*e,delay:.17})}stinger(e=!1){let t=e?.5:.28;[233,247,277,311,466].forEach((n,r)=>this._tone({type:`sawtooth`,f0:n,f1:n*.97,dur:e?2:1.2,gain:t*.12,attack:.01,filter:1400,wet:.6})),this._noise({dur:.4,filter:`highpass`,freq:3e3,gain:t*.6,attack:.005}),this._tone({type:`sine`,f0:70,f1:28,dur:.8,gain:t})}powerOn(){this._tone({type:`sawtooth`,f0:40,f1:110,dur:3,gain:.3,attack:1.2,filter:600,wet:.5}),this._noise({dur:3,filter:`bandpass`,freq:200,f1:900,q:3,gain:.2,attack:1.2,wet:.4}),this._tone({type:`sine`,f0:60,dur:.6,gain:.7,delay:2.9})}slamDoor(){this._tone({type:`sine`,f0:90,f1:25,dur:.7,gain:1,wet:.6}),this._noise({dur:.5,filter:`lowpass`,freq:900,f1:120,gain:.8,wet:.7})}drawer(e){this._noise({dur:.5,filter:`bandpass`,freq:700,f1:300,q:4,gain:.35,pos:e,wet:.5}),this._tone({type:`sine`,f0:60,dur:.25,gain:.5,delay:.4,pos:e})}click(){this._noise({dur:.03,freq:2500,q:5,gain:.15})}ending(){[261.6,329.6,392,523.3].forEach((e,t)=>this._tone({type:`sine`,f0:e,dur:4,gain:.07,attack:.4,delay:t*.4,wet:.8}))}},Mf=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressedKeys=new Set,this.mouse={0:!1,2:!1},this.mousePressed={0:!1,2:!1},this.dx=0,this.dy=0,this.locked=!1,this.testMode=!1,this.enabled=!0,this.onLockChange=null,this.onAnyKey=null,window.addEventListener(`keydown`,e=>{[`Tab`,`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.pressedKeys.add(e.code),this.onAnyKey&&this.onAnyKey(e))}),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>{this.keys.clear(),this.mouse[0]=this.mouse[2]=!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`contextmenu`,e=>e.preventDefault());let t=e=>{if(e.buttons===void 0||this.testMode)return;let t=!!(e.buttons&1)&&!e.ctrlKey,n=!!(e.buttons&2)||!!(e.buttons&1)&&e.ctrlKey;t&&!this.mouse[0]&&(this.mousePressed[0]=!0),n&&!this.mouse[2]&&(this.mousePressed[2]=!0),this.mouse[0]=t,this.mouse[2]=n};window.addEventListener(`mousedown`,e=>{this.testMode?(e.button===0||e.button===2)&&(this.mouse[e.button]=!0,this.mousePressed[e.button]=!0):t(e)},!0),window.addEventListener(`mouseup`,e=>{this.testMode?(e.button===0||e.button===2)&&(this.mouse[e.button]=!1):(t(e),(e.button===2||e.button===0&&e.ctrlKey)&&(this.mouse[2]=!1))},!0),window.addEventListener(`mousemove`,e=>{t(e),(this.locked||this.testMode)&&(this.dx+=e.movementX||0,this.dy+=e.movementY||0)},!0),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===e,this.locked||(this.mouse[0]=this.mouse[2]=!1),this.onLockChange&&this.onLockChange(this.locked)})}lock(){try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(e){return this.keys.has(e)}pressed(e){return this.pressedKeys.has(e)}moveVec(){let e=0,t=0;this.down(`KeyW`)&&(t+=1),this.down(`KeyS`)&&--t,this.down(`KeyD`)&&(e+=1),this.down(`KeyA`)&&--e;let n=Math.hypot(e,t);return n>1&&(e/=n,t/=n),{x:e,z:t}}run(){return this.down(`ShiftLeft`)||this.down(`ShiftRight`)}aim(){return this.mouse[2]||this.down(`KeyQ`)}fireHeld(){return this.mouse[0]||this.down(`KeyF`)}firePressed(){return this.mousePressed[0]||this.pressed(`KeyF`)}takeLook(e){let t=this.dx,n=this.dy;this.dx=0,this.dy=0;let r=1.9*e/.0022;return this.down(`ArrowLeft`)&&(t-=r),this.down(`ArrowRight`)&&(t+=r),this.down(`ArrowUp`)&&(n-=r*.7),this.down(`ArrowDown`)&&(n+=r*.7),{dx:t,dy:n}}endFrame(){this.pressedKeys.clear(),this.mousePressed[0]=this.mousePressed[2]=!1}},Nf={pistol:{id:`pistol`,name:`Pistola Sentinela`,mag:12,dmg:20,rate:.27,reload:1.35,spread:.01,pellets:1,range:45,noise:30,kind:`pistol`,ammoType:`pistol`},knife:{id:`knife`,name:`Faca de Combate`,mag:0,dmg:17,rate:.5,reload:0,spread:0,pellets:0,range:2.2,noise:5,kind:`knife`,ammoType:null},shotgun:{id:`shotgun`,name:`Espingarda Calibre 12`,mag:6,dmg:14,rate:.95,reload:.55,spread:.055,pellets:8,range:20,noise:42,kind:`shotgun`,ammoType:`shotgun`},smg:{id:`smg`,name:`Submetralhadora SMG-9`,mag:30,dmg:11,rate:.082,reload:1.75,spread:.026,pellets:1,range:34,noise:36,kind:`smg`,ammoType:`smg`},magnum:{id:`magnum`,name:`Magnum .44 "Juiz"`,mag:6,dmg:105,rate:.8,reload:2.5,spread:.005,pellets:1,range:60,noise:52,kind:`magnum`,ammoType:`magnum`}},Pf=2.6,Ff=4.7,If=1.35,Lf=class{constructor(e){this.game=e,this.x=40,this.z=41,this.y=0,this.elev=0,this.isPlayer=!0,this.camYaw=Math.PI,this.pitch=0,this.kick=0,this.bodyYaw=Math.PI,this.health=100,this.maxHealth=100,this.dead=!1,this.radius=.34,this.vx=0,this.vz=0,this.speed=0,this.aimT=0,this.aiming=!1,this.running=!1,this.fireCd=0,this.reloadT=0,this.reloading=!1,this.shoveCd=0,this.shoveT=0,this.invuln=0,this.hurtT=0,this.stepD=0,this.lastFireT=-10,this.flashOn=!0,this.animT=0,this.equip=`pistol`,this.hotbar=[`knife`,null,null,null,null],this.weapons={pistol:{owned:!0,mag:12,res:12},shotgun:{owned:!1,mag:0,res:0},smg:{owned:!1,mag:0,res:0},magnum:{owned:!1,mag:0,res:0},knife:{owned:!0,mag:0,res:0}},this.items={},this.notes=[],this.camPos=new V,this.pivot=new V,this.fwd3=new V(0,0,-1),this.fov=68,this.model=ef(),e.scene.add(this.model.root),this.model.root.position.set(this.x,0,this.z);let t=this.flash=new rs(0xfff0d0,0,26,.5,.55,.4);t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.25,t.shadow.camera.far=26,t.shadow.bias=-4e-4,t.shadow.normalBias=.03,e.scene.add(t),e.scene.add(t.target),this.flashTarget=1,this.flashI=0,this._applyEquip()}get wp(){return Nf[this.equip]}get ws(){return this.weapons[this.equip]}_applyEquip(){for(let e of[`pistol`,`shotgun`,`knife`,`smg`,`magnum`])this.model[e].visible=this.equip===e}setEquip(e){this.weapons[e]&&this.weapons[e].owned&&this.equip!==e&&(this.equip=e,this.reloading=!1,this.reloadT=0,this._applyEquip(),this.game.audio.click(),this.game.ui.refreshWeapon())}addToHotbar(e){if(this.hotbar.includes(e))return;let t=this.hotbar.indexOf(null);t>=0&&(this.hotbar[t]=e),this.game.ui&&(this.game.ui._hubSig=null)}useSlot(e){let t=this.hotbar[e];t&&(this.weapons[t]?this.setEquip(t):this.game.useHeal(t))}swapSlots(e,t){e<0||t<0||e>4||t>4||([this.hotbar[e],this.hotbar[t]]=[this.hotbar[t],this.hotbar[e]],this.game.ui._hubSig=null,this.game.ui.refreshWeapon())}addItem(e,t=1){this.items[e]=(this.items[e]||0)+t,(e===`herb`||e===`spray`)&&this.addToHotbar(e)}hasItem(e){return(this.items[e]||0)>0}removeItem(e,t=1){this.items[e]=Math.max(0,(this.items[e]||0)-t),this.items[e]||delete this.items[e]}addAmmo(e,t){let n=this.weapons[e];n.res+=t,n.owned,this.game.ui.refreshWeapon()}heal(e){return this.health>=this.maxHealth?!1:(this.health=Math.min(this.maxHealth,this.health+e),this.game.audio.heal(),!0)}hurt(e,t,n,r=`zombie`,i=.8,a=null){if(this.dead||this.invuln>0||this.game.godmode)return!1;let o=this.game.grab;if(o&&o.active&&a!==o.enemy&&(e*=.25,i=0),this.health-=e,r===`boss`&&(this.invuln=.45),this.hurtT=.35,this.game.audio.hurt(),this.game.ui.damageFlash(K(e/35,.4,1)),this.game.shake(K(e/25,.3,1),.35),i>0){let e=this.x-t,r=this.z-n,a=Math.hypot(e,r)||1;this.vx+=e/a*i*5,this.vz+=r/a*i*5}return this.reloading=!1,this.health<=0&&(this.health=0,this.killer=r,this.die()),!0}die(){this.dead||(this.game.grab&&this.game.grab.cancel(),this.dead=!0,this.reloading=!1,this.game.audio.death(),this.game.onPlayerDeath())}respawn(e,t,n){this.x=e,this.z=t,this.camYaw=n,this.bodyYaw=n,this.pitch=0,this.dead=!1,this.vx=this.vz=0,this.invuln=1.5,this.game.grab&&this.game.grab.cancel(),this.model.root.rotation.x=0,this.model.root.position.y=0,this.elev=0,this.deadT=0}update(e,t){let n=this.game;n.input;let r=n.world;if(this.animT+=e,this.fireCd=Math.max(0,this.fireCd-e),this.shoveCd=Math.max(0,this.shoveCd-e),this.shoveT=Math.max(0,this.shoveT-e),this.invuln=Math.max(0,this.invuln-e),this.hurtT=Math.max(0,this.hurtT-e),this.kick=dd(this.kick,0,9,e),this.elev=dd(this.elev,r.stairElev(this.x,this.z),16,e),this.dead){this._updateDead(e),this._updateCamera(e);return}if(t.look){let{dx:e,dy:r}=t.look,i=.0022*n.settings.sens*(this.aimT>.5?.7:1);this.camYaw-=e*i,this.pitch=K(this.pitch-r*i*(n.settings.invert?-1:1),-.95,1)}this.aiming=t.aim,this.aimT=dd(this.aimT,+!!this.aiming,12,e);let i=t.move,a=Math.sin(this.camYaw),o=Math.cos(this.camYaw),s=a,c=o,l=-o,u=a,d=s*i.z+l*i.x,f=c*i.z+u*i.x,p=Math.hypot(d,f)>.05,m=this.health<=30?.82:1;this.running=t.run&&p&&!this.aiming&&!this.reloading&&i.z>-.5;let h=this.aiming?If:this.running?Ff:Pf;this.reloading&&(h*=.6),this.shoveT>0&&(h*=.3),h*=m;let g=p?d*h:0,_=p?f*h:0,v=p?14:12;this.vx=dd(this.vx,g,v,e),this.vz=dd(this.vz,_,v,e);let y=this.x,b=this.z;if(this.x+=this.vx*e,this.z+=this.vz*e,r.collide(this,this.radius),this.speed=Math.hypot(this.x-y,this.z-b)/Math.max(e,1e-4),p&&this.speed>.6){this.stepD+=this.speed*e;let t=this.running?1.7:1.35;if(this.stepD>t){this.stepD=0;let e=r.floorSurface(this.x,this.z);n.audio.step(e,this.running?1.2:this.aiming?.5:.8),n.enemies.noise(this.x,this.z,this.running?7:2.5)}}this.aiming||n.time-this.lastFireT<.6||this.shoveT>0?this.bodyYaw=ld(this.bodyYaw,this.camYaw,e*18):p?this.bodyYaw=ld(this.bodyYaw,Math.atan2(this.vx,this.vz),e*11):Math.abs(cd(this.bodyYaw,this.camYaw))>1.9&&(this.bodyYaw=ld(this.bodyYaw,this.camYaw,e*4)),this._weapons(e,t),this._updateModel(e,p),this._updateCamera(e),this._updateFlash(e)}_weapons(e,t){let n=this.game,r=this.wp,i=this.ws;for(let e=0;e<5;e++)t[`equip`+(e+1)]&&this.useSlot(e);if(this.slashT=Math.max(0,(this.slashT||0)-e),t.reload&&!this.reloading&&i.mag<r.mag&&i.res>0&&this._startReload(),this.reloading&&(this.reloadT-=e,this.reloadT<=0)){if(r.kind===`shotgun`)i.mag++,i.res--,n.ui.refreshWeapon(),i.mag<r.mag&&i.res>0&&!t.fire?(this.reloadT=r.reload,n.audio.pump()):(this.reloading=!1,n.audio.pump());else{let e=Math.min(r.mag-i.mag,i.res);i.mag+=e,i.res-=e,this.reloading=!1,n.ui.refreshWeapon()}}r.kind===`knife`?(t.fire&&this.fireCd<=0&&!n.ui.anyOpen&&this._slash(),t.shove&&this.shoveCd<=0&&this._shove()):(t.fire&&this.fireCd<=0&&!n.ui.anyOpen&&(this.reloading&&r.kind===`shotgun`&&i.mag>0&&(this.reloading=!1),this.reloading||(i.mag>0?this._fire():(this.fireCd=.35,n.audio.dryFire(),i.res>0&&this._startReload()))),t.shove&&this.shoveCd<=0&&!this.reloading&&this._shove())}_slash(){let e=this.game,t=this.wp;this.fireCd=t.rate,this.slashT=.3,this.lastFireT=-10,this.bodyYaw=this.camYaw;let n={x:Math.sin(this.camYaw),z:Math.cos(this.camYaw)},r=null,i=99;for(let n of e.enemies.list){if(n.dead||n.state===`dormant`)continue;let e=n.x-this.x,a=n.z-this.z,o=Math.hypot(e,a);o>t.range+n.radius||Math.abs(cd(this.camYaw,Math.atan2(e,a)))>.75||o<i&&(i=o,r=n)}if(e.audio.slash(!!r),e.enemies.noise(this.x,this.z,t.noise),!r)return;let a=r;a.type===`boss`||a.state,a.hit(t.dmg,`body`,{x:n.x,y:.1,z:n.z},{x:a.x-n.x*a.radius,y:1.2,z:a.z-n.z*a.radius},`knife`),e.ui.hitMarker(),e.shake(.15,.1)}_startReload(){let e=this.wp;this.reloading=!0,this.reloadT=e.reload,this.game.audio.reload(e.kind)}_fire(){let e=this.game,t=this.wp,n=this.ws;n.mag--,this.fireCd=t.rate,this.lastFireT=e.time,e.ui.refreshWeapon(),e.audio.shot(t.kind),t.kind===`shotgun`&&setTimeout(()=>e.audio.pump(),450),e.enemies.noise(this.x,this.z,t.noise),this.kick+=t.kind===`shotgun`?.12:t.kind===`magnum`?.2:t.kind===`smg`?.025:.05,e.shake(t.kind===`shotgun`?.35:t.kind===`magnum`?.55:t.kind===`smg`?.07:.12,.15),this.recoilT=.12;let r=this.fwd3.clone(),i=this.camPos,a=new V(this.x,1.5+this.elev,this.z),o=Math.max(0,a.clone().sub(i).dot(r)),s=i.clone().addScaledVector(r,o),c=t.spread*(this.aiming?1:3.2)*(this.speed>1?1.7:1)*(this.running?1.4:1),l=new V,u=this.model[this.equip];this.model.root.updateMatrixWorld(!0),u.userData.muzzle.getWorldPosition(l),e.fx.flashLight(l,0xffc070,t.kind===`shotgun`||t.kind===`magnum`?70:40,.07),e.fx.puff(l,1,.5,[.45,.45,.45],.3,.7),e.fx.sparks(l,3,0xffe0a0);let d=!1;for(let e=0;e<t.pellets;e++){let e=r.clone();e.x+=(Math.random()-.5)*2*c,e.y+=(Math.random()-.5)*2*c,e.z+=(Math.random()-.5)*2*c,e.normalize(),this._traceBullet(s,e,t,l)&&(d=!0)}d&&e.ui.hitMarker()}_traceBullet(e,t,n,r){let i=this.game,a=i.world,o=n.range,s=Math.hypot(t.x,t.z);if(s>1e-4){let n=a.rayWall(e.x,e.z,t.x/s,t.z/s,o*s)/s;n<o&&(o=n)}let c=a.roomAt(e.x,e.z);if(t.y<-.001){let n=(e.y-this.elev)/-t.y;n<o&&(o=n)}else if(t.y>.001&&c&&c.ceil){let n=(c.H-e.y)/t.y;n<o&&(o=n)}let l=o<n.range,u=i.enemies.rayHit(e,t,o),d=null;for(let n of a.barrels){if(n.dead)continue;let r=n.x-e.x,i=.5-e.y,a=n.z-e.z,s=r*t.x+i*t.y+a*t.z;if(s<0||s>o)continue;let c=r*r+i*i+a*a-s*s;if(c>.4*.4)continue;let l=s-Math.sqrt(.16-c);l>0&&l<o&&(!d||l<d.t)&&(d={b:n,t:l})}let f=new V;return u&&(!d||u.t<d.t)?(f.set(u.point.x,u.point.y,u.point.z),u.e.hit(n.dmg*(n.kind===`shotgun`?K(1.25-u.t/12,.35,1.2):1),u.part,{x:t.x,y:t.y,z:t.z},u.point,n.kind),n.kind===`shotgun`?Math.random()<.3&&i.fx.tracer(r,f):i.fx.tracer(r,f),!0):d?(f.copy(e).addScaledVector(t,d.t),i.fx.tracer(r,f),i.fx.sparks(f,6),i.damageBarrel(d.b,30),!0):(f.copy(e).addScaledVector(t,o),l&&(i.fx.sparks(f,4,0xffe8b0),i.fx.debris(f,3),Math.random()<.5&&i.fx.puff(f,1,.4,[.4,.38,.35],.2,.6)),(n.kind!==`shotgun`||Math.random()<.25)&&i.fx.tracer(r,f),!1)}_shove(){let e=this.game;this.shoveCd=.9,this.shoveT=.35,e.audio.click(),this.bodyYaw=this.camYaw;let t={x:Math.sin(this.camYaw),z:Math.cos(this.camYaw)},n=!1;for(let r of e.enemies.list){if(r.dead||r.state===`dormant`||r.state===`lying`)continue;let e=r.x-this.x,i=r.z-this.z;if(Math.hypot(e,i)>1.9+r.radius||Math.abs(cd(this.camYaw,Math.atan2(e,i)))>.9)continue;if(n=!0,r.type===`boss`){r.knockX+=t.x*.3,r.knockZ+=t.z*.3;continue}r.state=r.state===`caged`?`caged`:`stagger`,r.stateT=r.type===`brute`?.6:1.2,r.cd=Math.max(r.cd,.5),r.alerted=!0;let a=r.type===`brute`?1.2:3.2;r.knockX+=t.x*a,r.knockZ+=t.z*a,r.hp-=5,r.hp<=0&&r.die(t)}n&&(e.audio.flesh({x:this.x+t.x,y:1.2,z:this.z+t.z}),e.shake(.25,.15)),e.enemies.noise(this.x,this.z,6)}_updateModel(e,t){let n=this.model,r=n.parts,i=n.root,a=this.animT;i.position.set(this.x,this.elev,this.z),i.rotation.y=this.bodyYaw,this.speed/Ff;let o=this.running?11:8,s=Math.sin(a*o),c=(this.running?.85:.55)*K(this.speed/2.6,0,1);r.legL.hp.rotation.x=s*c,r.legR.hp.rotation.x=-s*c,r.legL.kn.rotation.x=Math.max(0,-s)*c*1.2,r.legR.kn.rotation.x=Math.max(0,s)*c*1.2,r.hips.position.y=1.02+Math.abs(s)*.03*K(this.speed/2.6,0,1.2),r.spine.rotation.x=this.running?.18:.04,this.aimT;let l=K(this.pitch+this.kick*.6,-.9,.9),u=-(Math.PI/2+l*.85),d=-.35,f=(this.recoilT||0)>0?.15:0;this.recoilT=Math.max(0,(this.recoilT||0)-e);let p,m,h=-.04,g=.04,_=-.1,v=-.1,y=this.aimT>.15||this.game.time-this.lastFireT<.5,b=this.equip===`shotgun`||this.equip===`smg`;if(y){let e=Math.max(this.aimT,+(this.game.time-this.lastFireT<.5));p=q(d,u+f,e),m=q(.1,b?u+.05:u-.12,e),h=q(-.04,-.28,e),g=q(.04,b?.4:.3,e),_=q(-.1,-.05,e),v=q(-.1,b?-.5:-.35,e)}else p=d+(this.running?s*.3:s*.08),m=-s*(this.running?.7:.45)*K(this.speed/2.6,0,1),_=-.5,v=this.running?-.9:-.2;if(this.reloading&&(p=-.9,m=-1.1+Math.sin(a*14)*.08,v=-1,g=.3),this.slashT>0&&this.equip===`knife`){let e=1-this.slashT/.3;p=-1.2+1.9*Math.sin(e*Math.PI)*(e<.5?-.4:1)-.3,h=-.5+e*.9,_=-.4-Math.sin(e*Math.PI)*.6}if(this.shoveT>0){let e=1-this.shoveT/.35;p=-1.5*Math.sin(e*Math.PI),m=-1.3*Math.sin(e*Math.PI),h=0,g=0}r.armR.sh.rotation.x=p,r.armL.sh.rotation.x=m,r.armR.sh.rotation.z=h,r.armL.sh.rotation.z=g,r.armR.el.rotation.x=_,r.armL.el.rotation.x=v,r.head.rotation.x=-l*.6,this.hurtT>0&&(r.spine.rotation.x=-.35*(this.hurtT/.35)),i.visible=!(this.game.grab&&this.game.grab.k>.5)&&!(this.game.bosscine&&this.game.bosscine.active&&this.game.bosscine.t>.9&&this.game.bosscine.t<19.5)}_updateDead(e){this.deadT=(this.deadT||0)+e;let t=K(this.deadT/.8,0,1),n=t*t*(3-2*t),r=this.model.root;r.rotation.x=-Math.PI/2*n,r.position.y=.13*n,r.position.set(this.x,.13*n,this.z),this.aimT=dd(this.aimT,0,4,e),this.flashI=dd(this.flashI,0,3,e),this.flash.intensity=this.flashI}_updateCamera(e){let t=this.game,n=t.world,r=this.aimT,i=q(3.3,1.7,r),a=q(.8,.85,r),o=K(this.pitch+this.kick,-1,1.1),s=Math.cos(o),c=Math.sin(o),l=Math.sin(this.camYaw),u=Math.cos(this.camYaw);this.fwd3.set(s*l,c,s*u);let d=new V(s*l,c,s*u),f=new V(-u,0,l),p=(this.dead?.4:1.52)+this.elev,m=this.pivot.set(this.x,p,this.z),h=new V().copy(m).addScaledVector(f,a).addScaledVector(d,-i);h.y+=q(.35,.12,r);let g=new V().subVectors(h,m),_=g.length();g.divideScalar(_);let v=_;for(let e=.3;e<=_;e+=.12){let t=m.x+g.x*e,r=m.z+g.z*e,i=Math.floor(t/2),a=Math.floor(r/2);if(n.camBlocked(i,a)){v=Math.max(.35,e-.35);break}if(n.roomAt(t,r)){let o=t-i*2,s=r-a*2,c=.22;if(o<c&&n.camBlocked(i-1,a)||o>1.78&&n.camBlocked(i+1,a)||s<c&&n.camBlocked(i,a-1)||s>1.78&&n.camBlocked(i,a+1)){v=Math.max(.35,e-.1);break}}}this.camPos.copy(m).addScaledVector(g,v);let y=n.roomAt(this.camPos.x,this.camPos.z),b=y?y.ceil?y.H-.12:y.camH??20:3;this.camPos.y=K(this.camPos.y,.25+this.elev,b);let x=t.shakeAmt,S=t.camera;S.position.copy(this.camPos),x>.001&&(S.position.x+=(Math.random()-.5)*x*.12,S.position.y+=(Math.random()-.5)*x*.12,S.position.z+=(Math.random()-.5)*x*.12);let C=t.grab;C&&C.k>.001?C.blendCamera(S,this.camPos.x+d.x*20,this.camPos.y+d.y*20,this.camPos.z+d.z*20):S.lookAt(this.camPos.x+d.x*20,this.camPos.y+d.y*20,this.camPos.z+d.z*20);let w=t.bosscine;w&&w.active&&w.applyCamera(S),x>.001&&(S.rotation.z+=(Math.random()-.5)*x*.01);let T=q(68,52,r)+(t.grab?t.grab.fovAdd:0)+(w&&w.active?w.fovAdd:0);Math.abs(S.fov-T)>.05&&(S.fov=dd(S.fov,T,10,e),S.updateProjectionMatrix()),this.fwd3.copy(d),this.camRight=f}_updateFlash(e){let t=this.flash;this.game.world.roomAt(this.x,this.z);let n=+!!this.flashOn;this.flashI=dd(this.flashI,n*14,8,e),t.intensity=this.flashI*(this.game.world.blackout>0?.6:1)*(Math.random()<.004?.4:1);let r=this.camRight,i=new V(this.x+r.x*.2+Math.sin(this.camYaw)*.15,1.45+this.elev,this.z+r.z*.2+Math.cos(this.camYaw)*.15);t.position.copy(i);let a=this.fwd3,o=this.camPos.x+a.x*14,s=this.camPos.y+a.y*14,c=this.camPos.z+a.z*14;t.target.position.set(o,s,c),t.target.updateMatrixWorld()}},Rf={zombie:{hp:60,walk:.9,run:1.45,dmg:14,range:1.25,windup:.62,cd:1.5,r:.33,sense:11,headMult:2.6,scale:1},brute:{hp:190,walk:1,run:1.5,dmg:30,range:1.55,windup:.85,cd:1.9,r:.45,sense:12,headMult:1.6,scale:1.28},crawler:{hp:38,walk:1.2,run:2.3,dmg:9,range:1.05,windup:.4,cd:1.1,r:.3,sense:10,headMult:2,scale:1},dog:{hp:36,walk:3.5,run:6.4,dmg:9,range:1.15,leap:2.6,windup:.32,cd:1.5,r:.3,sense:30,headMult:2,scale:1},warden:{hp:820,walk:1.5,run:2.5,dmg:46,range:2.1,windup:.6,cd:1.15,r:.55,sense:18,headMult:1.5,scale:1.55},boss:{hp:560,walk:2,run:2.6,dmg:30,range:3,windup:.9,cd:1,r:.9,sense:60,headMult:1.2,scale:1.75}},zf=e=>e.cfg.dmg,Bf={easy:{dmg:.6,hp:.8},normal:{dmg:1,hp:1},hard:{dmg:1.4,hp:1.25}},Vf=class{constructor(e,t){this.def=e,this.game=t,this.id=e.id,this.type=e.type,this.cfg=Rf[e.type],this.x=e.x,this.z=e.z,this.spawnX=e.x,this.spawnZ=e.z,this.yaw=e.yaw||0,this.hpMax=this.cfg.hp*(Bf[t.settings.diff]||Bf.normal).hp,this.hp=this.hpMax,this.state=`idle`,this.mode=e.mode,this.animT=Math.random()*10,this.stateT=0,this.cd=0,this.groanT=J(2,8),this.alerted=!1,this.loseT=0,this.stagger=0,this.dead=!1,this.fall=0,this.hasHit=!1,this.vx=0,this.vz=0,this.speedNow=0,this.stuckT=0,this.lastX=this.x,this.lastZ=this.z,this.sidestep=0,this.pose={armP:0,armS:.1,spine:.1,headX:.2,headZ:0,leg:0},this.group=new fn,this.body=new fn,this.group.add(this.body),this.model=this._build(),this.body.add(this.model.root),this.level=Wu(e.z),this.elev=0,t.world.levelRoot[this.level].add(this.group);let n=t.player,r=this;this.px=0,this.pz=0,this.sameFloor=!0,this.pp=new Proxy(n,{get(e,t){if(t===`x`)return r.px;if(t===`z`)return r.pz;let n=e[t];return typeof n==`function`?n.bind(e):n}}),this.group.position.set(this.x,0,this.z),this.group.rotation.y=this.yaw,this.radius=this.cfg.r,this.knockX=0,this.knockZ=0,this.deathT=0;let i=e.mode;i===`dormant`?(this.state=`dormant`,this.group.visible=!1):i===`lying`?(this.state=`lying`,this._setFallen()):i===`caged`?this.state=`caged`:i===`wander`?(this.state=`wander`,this.wanderT=J(1,4),this.wanderYaw=this.yaw):this.state=`idle`}_build(){switch(this.type){case`brute`:return rf();case`warden`:return af();case`crawler`:return of();case`dog`:return sf();case`boss`:return cf();default:return nf(this.def.style??null,.97+Math.random()*.08,this.id.length*7)}}_setFallen(){this.type===`dog`?(this.body.rotation.z=Math.PI/2,this.body.position.y=.22):this.type===`crawler`?(this.body.position.y=0,this.model.parts.hips.rotation.x=1.5):(this.body.rotation.x=-Math.PI/2,this.body.position.y=.13)}get pos(){return{x:this.x,z:this.z}}get forward(){return{x:Math.sin(this.yaw),z:Math.cos(this.yaw)}}hitSpheres(){let e=this.forward,t=this.cfg.scale,n=[],r=(e,t,r,i,a)=>n.push({x:this.x+e,y:t+this.elev,z:this.z+r,r:i,part:a});if(this.state===`dormant`||this.dead)return n;if(this.type===`dog`){let t=this.leapY||0;r(e.x*.62,.8+t,e.z*.62,.24,`head`),r(e.x*.1,.66+t,e.z*.1,.36,`body`),r(-e.x*.3,.58+t,-e.z*.3,.28,`body`)}else if(this.state===`lying`)r(0,.25,0,.55,`body`);else if(this.type===`crawler`)r(e.x*.75,.4,e.z*.75,.22,`head`),r(e.x*.25,.42,e.z*.25,.32,`body`),r(-e.x*.45,.3,-e.z*.45,.28,`body`);else if(this.type===`boss`){let t=new V,i=this.model;i.core.getWorldPosition(t),n.push({x:t.x,y:t.y,z:t.z,r:.34,part:`weak`}),i.core2.getWorldPosition(t),n.push({x:t.x,y:t.y,z:t.z,r:.3,part:`weak`}),r(e.x*.4,3,e.z*.4,.4,`head`),r(e.x*.2,2.3,e.z*.2,.8,`body`),r(0,1.6,0,.7,`body`),r(0,.8,0,.55,`body`)}else r(0,1.72*t,0,.2*t+.04,`head`),r(0,1.33*t,0,.3*t,`body`),r(0,.95*t,0,.28*t,`body`),r(0,.45*t,0,.22*t,`leg`);return n}hit(e,t,n,r,i=`bullet`){if(this.dead||this.state===`dormant`)return 0;let a=this.game;this.state===`lying`&&this.wake(!0);let o=1;t===`head`?o=this.cfg.headMult:t===`leg`&&(o=.7),this.type===`boss`&&(o=t===`weak`?2.4:t===`head`?.9:.4),this.type===`warden`&&(o=t===`head`?1.5:t===`leg`?.5:.7);let s=e*o;if(this.hp-=s,a.audio.flesh({x:r.x,y:r.y,z:r.z},t===`head`||t===`weak`),this.type===`dog`?a.audio.dogYelp({x:this.x,y:.8,z:this.z}):this.type!==`boss`&&Math.random()<.55&&a.audio.zombieHurt({x:this.x,y:1.4,z:this.z}),a.fx.blood(r,n,this.type===`boss`?14:9,this.type===`boss`?1.4:1),this.alerted=!0,this.loseT=0,(this.state===`idle`||this.state===`wander`||this.state===`lying`||this.state===`caged`)&&this.state!==`caged`&&(this.state=`chase`),this.type!==`boss`){let e=i===`shotgun`||i===`magnum`||t===`head`;this.type===`warden`?i===`magnum`&&Math.random()<.2&&this.state!==`charge`&&(this.stagger=.45,this.state=`stagger`,this.stateT=.45):(this.type!==`brute`||e)&&(e||Math.random()<.3)&&(this.stagger=e?.7:.35,this.state!==`caged`&&this.state!==`rising`&&(this.state=`stagger`,this.stateT=this.stagger)),t===`leg`&&Math.random()<.35&&this.type===`zombie`&&(this.cripple=!0);let r=this.type===`warden`?.25:1,a=i===`shotgun`?2.2:i===`magnum`?2.6:.5;this.knockX+=n.x*a*r,this.knockZ+=n.z*a*r}else this.bossHurt=(this.bossHurt||0)+s,t===`weak`&&(this.model.coreMat.emissiveIntensity=6);return this.hp<=0&&this.die(n),s}die(e){if(this.dead)return;this.dead=!0,this.state=`dead`,this.deathT=0;let t=this.game;this.type===`dog`?t.audio.dogYelp({x:this.x,y:.8,z:this.z}):this.type!==`boss`&&t.audio.zombieDie({x:this.x,y:1.2,z:this.z},this.type),this.group.rotation.y=this.yaw,t.fx.decal(this.x,this.z,this.type===`boss`?3.2:1.6),t.onEnemyKilled(this),this.fallDirX=e?e.x:0,this.fallDirZ=e?e.z:0}wake(e=!1){this.state===`lying`&&(this.state=`rising`,this.stateT=0,this.alerted=!0,this.game.audio.groan({x:this.x,y:1,z:this.z},1))}alert(){this.dead||this.state===`dormant`||this.state===`caged`||this.state===`rising`||(this.state===`lying`?this.wake():(this.state!==`chase`&&this.state!==`attack`&&this.state!==`stagger`&&(this.state=`chase`,this.alerted||(this.alerted=!0,this.game.onEnemyNotice(this))),this.alerted=!0,this.loseT=0))}activate(e=`chase`){this.dead||(this.group.visible=!0,this.alerted=!0,e===`rise`?(this.state=`rising`,this.stateT=0,this._setFallen(),this.body.position.y=.13):this.state=`chase`,this.game.audio.groan({x:this.x,y:1,z:this.z},Math.floor(J(0,3))))}update(e){let t=this.game,n=this.pp,r=t.player;if(this.state===`dormant`||this._cine)return;this.px=r.x,this.pz=r.z+(this.level-Wu(r.z))*92,this.sameFloor=Math.abs(Wu(r.z)*Uu+r.elev-(this.level*Uu+this.elev))<2.4,Number.isFinite(this.yaw)||(this.yaw=0),Number.isFinite(this.x)&&Number.isFinite(this.z)||(this.x=this.spawnX??0,this.z=this.spawnZ??0);let i=od(this.x,this.z,n.x,n.z);if(!this.dead&&this.type!==`boss`&&this.state!==`lying`&&this.state!==`rising`&&(this.elev=t.world.stairElev(this.x,this.z)),this.group.position.y=this.type===`boss`?this.group.position.y:this.elev,this.group.visible=this.type===`boss`||i<11||i<42&&t.world.los(this.x,this.z,n.x,n.z),this.dead){this._updateDead(e);return}if(i>70&&this.state!==`chase`)return;if(this.animT+=e,this.cd=Math.max(0,this.cd-e),Math.abs(this.knockX)+Math.abs(this.knockZ)>.01){let t=Math.min(1,e*7),n=this.knockX*t,r=this.knockZ*t;this.x+=n,this.z+=r,this.knockX-=n,this.knockZ-=r,this._collide()}let a=this._canSee(n,i);switch(this.state){case`idle`:this._idle(e,a,i);break;case`wander`:this._wander(e,a,i);break;case`lying`:{let e=n.running&&n.speed>2?10:7;!n.dead&&this.sameFloor&&(i<2.6||i<e&&t.world.los(this.x,this.z,n.x,n.z))&&this.wake();break}case`rising`:this._rising(e);break;case`caged`:this._caged(e,i);break;case`stagger`:this._stagger(e);break;case`chase`:this._chase(e,a,i);break;case`attack`:this._attack(e,i);break;case`charge`:this._charge(e);break;case`grab`:this.speedNow=0}if(this.sameFloor&&(this.state===`chase`||this.state===`attack`)&&this.type!==`dog`&&this.type!==`boss`&&i<this.radius+.42&&i>.001){let t=(this.radius+.42-i)/i;this.x+=(this.x-n.x)*t*Math.min(1,e*8),this.z+=(this.z-n.z)*t*Math.min(1,e*8),this._collide()}this._steps(e,i),this._groan(e,i),this._animate(e),this.group.position.x=this.x,this.group.position.z=this.z,this.group.rotation.y=this.yaw}_canSee(e,t){if(t>this.cfg.sense||!this.sameFloor)return!1;if(t<2.2)return!0;let n=e.x-this.x,r=e.z-this.z;return Math.abs(cd(this.yaw,Math.atan2(n,r)))>(this.alerted?3.2:1.15)?!1:this.game.world.los(this.x,this.z,e.x,e.z)}_idle(e,t){t&&!this.pp.dead&&this.alert()}_wander(e,t){if(t&&!this.pp.dead)this.alert();else if(this.wanderT-=e,this.wanderT<=0&&(this.wanderT=J(2,5),this.wanderYaw=J(-Math.PI,Math.PI),this.wanderGo=Math.random()<.6),this.yaw=ld(this.yaw,this.wanderYaw,e*1.2),this.wanderGo){let t=.55,n=this.x,r=this.z;this.x+=Math.sin(this.yaw)*t*e,this.z+=Math.cos(this.yaw)*t*e,this._collide(),Math.hypot(this.x-n,this.z-r)<t*e*.4&&(this.wanderT=0),this.speedNow=t}else this.speedNow=0}_rising(e){this.stateT+=e;let t=this.type===`boss`?3.4:2,n=K(this.stateT/t,0,1),r=n*n*(3-2*n);this.type===`boss`?this.group.position.y=-3.2*(1-r):this.type===`dog`?(this.body.rotation.z=Math.PI/2*(1-r),this.body.position.y=.22*(1-r)):this.type===`crawler`?this.model.parts.hips.rotation.x=q(1.5,1.42,r):(this.body.rotation.x=-Math.PI/2*(1-r),this.body.position.y=.13*(1-r)),this.pose.armP=q(.4,-1.3,r),this.speedNow=0,this._applyPose(e,0),n>=1&&(this.state=`chase`,this.alerted=!0,this.group.position.y=0,this.body.rotation.x=0,this.body.position.y=0,this.game.onEnemyNotice(this),this.type===`boss`&&this.game.onBossRisen(this))}_caged(e,t){if(t<9){let t=Math.atan2(this.pp.x-this.x,this.pp.z-this.z);this.yaw=ld(this.yaw,t,e*2)}this.speedNow=0}_stagger(e){this.stateT-=e,this.speedNow=0,this.stateT<=0&&(this.state=`chase`)}_chase(e,t,n){let r=this.game,i=this.pp,a=r.world;if(i.dead){this.state=`idle`;return}if(this._levelCheck(),!t&&n>16){if(this.loseT+=e,this.loseT>12&&this.type!==`boss`&&this.type!==`dog`){this.state=`wander`,this.wanderT=2,this.wanderYaw=this.yaw,this.wanderGo=!1,this.alerted=!1;return}}else this.loseT=0;let o=this.cfg,s=this.type===`boss`?this.enraged?3.4:o.run:n<12||t?o.run:o.walk;if(this.cripple&&(s*=.55),this.type===`warden`&&this.enraged&&(s*=1.35),(this.type===`zombie`||this.type===`brute`)&&(s*=.85+.3*Math.sin(this.animT*.7+this.id.length)),this.type===`boss`){this._bossBrain(e,n);return}if(this.type===`warden`&&this._wardenBrain(e,t,n))return;if(this.type===`dog`){let t=Math.atan2(i.x-this.x,i.z-this.z);if(this.backoffT>0||n<1.2||n<1.7&&this.cd>0){this.backoffT=Math.max(0,(this.backoffT||0)-e),this.yaw=ld(this.yaw,t,e*8);let n=this.x-i.x,r=this.z-i.z,a=Math.hypot(n,r)||1,o=Math.sin(this.animT*1.3+this.id.length)*.6;this.x+=(n/a+-r/a*o)*3.6*e,this.z+=(r/a+n/a*o)*3.6*e,this._collide(),this.speedNow=3.6;return}if(n<o.leap&&n>1.2&&this.cd<=0&&!i.dead&&this.sameFloor&&a.los(this.x,this.z,i.x,i.z)){this._startAttack();return}}else if(n<o.range&&this.cd<=0&&!i.dead&&this.sameFloor){this._startAttack();return}let c=i.x,l=i.z;if(!(a.los(this.x,this.z,i.x,i.z)&&n<9)){let e=a.flowStep(this.x,this.z);e&&(c=e.x,l=e.z)}let u=c-this.x,d=l-this.z,f=Math.hypot(u,d)||1,p=u/f,m=d/f;if(this.sidestep>0){this.sidestep-=e;let t=-m*this.sideDir,n=p*this.sideDir;p=p*.4+t*.9,m=m*.4+n*.9}for(let e of r.enemies.list){if(e===this||e.dead||e.state===`dormant`||e.state===`lying`||e.state===`caged`)continue;let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n);r<.9&&r>.001&&(p+=t/r*(.9-r)*1.2,m+=n/r*(.9-r)*1.2)}let h=Math.hypot(p,m)||1;p/=h,m/=h;let g=Math.atan2(p,m),_=this.type===`dog`?9:3.2;this.yaw=ld(this.yaw,g,e*_);let v=Math.cos(cd(this.yaw,g)),y=s*K(v,.15,1);this.x+=Math.sin(this.yaw)*y*e,this.z+=Math.cos(this.yaw)*y*e,this.speedNow=y,this._collide(),this.stuckT+=e,this.stuckT>.6&&(Math.hypot(this.x-this.lastX,this.z-this.lastZ)<s*.25*.6&&n>o.range*1.2&&(this.sidestep=J(.5,1.1),this.sideDir=Math.random()<.5?1:-1),this.lastX=this.x,this.lastZ=this.z,this.stuckT=0)}_levelCheck(){let e=this.game.world,t=e.portalStep(this.x,this.z);if(!t)return;this.z+=t.dz,this.lastZ+=t.dz,this.level=t.level,this.elev+=t.dy,e.levelRoot[this.level].add(this.group);let n=this.game.player;this.px=n.x,this.pz=n.z+(this.level-Wu(n.z))*92}_wardenBrain(e,t,n){let r=this.game.world,i=this.pp;return this.chargeCd=Math.max(0,(this.chargeCd??1.5)-e),!this.enraged&&this.hp<this.hpMax*.5?(this.enraged=!0,this.state=`stagger`,this.stateT=1.1,this.chargeCd=.8,this.game.audio.brute({x:this.x,y:1.4,z:this.z,vol:3}),this.game.audio.stinger(!1),this.game.shake(.6,.5),!0):this.chargeCd<=0&&this.sameFloor&&t&&n>3.2&&n<15&&!i.dead&&r.los(this.x,this.z,i.x,i.z)?(this.state=`charge`,this.stateT=0,this.hasHit=!1,this.speedNow=0,this.chargeYaw=this.yaw,this.game.audio.brute({x:this.x,y:1.4,z:this.z,vol:2.6}),this.game.audio.stinger(!1),!0):!1}_charge(e){let t=this.game,n=this.pp,r=this.enraged?.55:.7;if(this.stateT+=e,this.stateT<r)this.yaw=ld(this.yaw,Math.atan2(n.x-this.x,n.z-this.z),e*5),this.chargeYaw=this.yaw,this.speedNow=0;else if(this.stateT<r+1){let r=this.enraged?9:8,i=this.x,a=this.z;this.x+=Math.sin(this.chargeYaw)*r*e,this.z+=Math.cos(this.chargeYaw)*r*e,this._collide(),this.speedNow=r,this.yaw=this.chargeYaw;let o=(Bf[t.settings.diff]||Bf.normal).dmg;if(!this.hasHit&&this.sameFloor&&od(this.x,this.z,n.x,n.z)<1.55&&(this.hasHit=!0,n.hurt(zf(this)*1.2*o,this.x,this.z,`warden`,2.2,this),t.shake(.8,.4)),Math.hypot(this.x-i,this.z-a)<r*e*.35){t.audio.explosion&&t.audio.explosion({x:this.x,y:1,z:this.z}),t.shake(.6,.4),t.fx.debris({x:this.x+Math.sin(this.chargeYaw)*.6,y:1.2,z:this.z+Math.cos(this.chargeYaw)*.6},10),this.state=`stagger`,this.stateT=this.enraged?1.3:1.6,this.chargeCd=J(2,3.5),this.speedNow=0;return}}else this.state=`stagger`,this.stateT=this.enraged?.45:.7,this.chargeCd=this.enraged?J(1.2,2.2):J(2.5,4),this.speedNow=0}_startAttack(){this.state=`attack`,this.stateT=0,this.hasHit=!1,this.speedNow=0,this.leapY=0,this.leapStarted=!1,this.type===`brute`||this.type===`warden`?this.game.audio.brute({x:this.x,y:1.4,z:this.z}):this.type===`crawler`?this.game.audio.crawlerHiss({x:this.x,y:.4,z:this.z}):this.type!==`dog`&&this.game.audio.zombieAttack({x:this.x,y:1.3,z:this.z}),this.type===`dog`&&this.game.audio.bark({x:this.x,y:1,z:this.z})}_attack(e,t){let n=this.game,r=this.pp,i=this.cfg;this.stateT+=e;let a=Math.atan2(r.x-this.x,r.z-this.z);if(this.stateT<i.windup&&(this.yaw=ld(this.yaw,a,e*4)),this.type===`dog`){let t=.4;if(this.stateT<i.windup)this.leapY=0;else{if(!this.leapStarted){this.leapStarted=!0;let e=od(this.x,this.z,r.x,r.z);this.leapV=K((e-1)/t,0,9),this.leapYaw=Math.atan2(r.x-this.x,r.z-this.z),this.yaw=this.leapYaw,n.audio.bark({x:this.x,y:1,z:this.z})}let a=K((this.stateT-i.windup)/t,0,1);this.leapY=Math.sin(a*Math.PI)*.62,a<1&&(this.x+=Math.sin(this.leapYaw)*this.leapV*e,this.z+=Math.cos(this.leapYaw)*this.leapV*e,this._collide());let o=od(this.x,this.z,r.x,r.z);if(o<.8){let e=(.8-o)/(o||1);this.x+=(this.x-r.x)*e,this.z+=(this.z-r.z)*e,this._collide()}if(!this.hasHit&&a>.45&&o<1.7&&n.world.los(this.x,this.z,r.x,r.z)){this.hasHit=!0;let e=(Bf[n.settings.diff]||Bf.normal).dmg;r.hurt(i.dmg*e,this.x,this.z,this.type,.5,this)&&n.grab.tryStart(this)}a>=1&&this.stateT>i.windup+t+.2&&(this.leapY=0,this.state=`chase`,this.cd=i.cd,this.backoffT=.9)}}else{if(!this.hasHit&&this.stateT>=i.windup){this.hasHit=!0;let e=i.range*1.35;if(od(this.x,this.z,r.x,r.z)<e&&n.world.los(this.x,this.z,r.x,r.z)){let e=(Bf[n.settings.diff]||Bf.normal).dmg;r.hurt(i.dmg*e,this.x,this.z,this.type,.8,this)&&this.type!==`warden`&&n.grab.tryStart(this)}}this.stateT>i.windup+.45&&(this.state=`chase`,this.cd=i.cd)}}_groan(e,t){if(this.groanT-=e,this.groanT<=0&&this.type!==`dog`&&this.type!==`boss`){let e=K(1-t/16,0,1),n=this.state===`chase`?J(2,4.2):J(3.5,8);if(this.groanT=n*(1-e*.5),t<40&&this.state!==`lying`){let t=1.1+e*1.9,n={x:this.x,y:1.4,z:this.z,vol:t};this.type===`brute`||this.type===`warden`?this.game.audio.brute(n):this.type===`crawler`?this.game.audio.crawlerHiss({x:this.x,y:.4,z:this.z,vol:t}):this.game.audio.groan(n,Math.floor(J(0,3)))}}this.type===`dog`&&this.state===`chase`&&this.groanT<=0&&(this.groanT=J(1.5,3),this.game.audio.growl({x:this.x,y:1,z:this.z}))}_collide(){this.game.world.collide(this,this.radius,this.type!==`boss`)}_steps(e,t){if(t>22||this.speedNow<.5||this.type===`boss`||this.state!==`chase`&&this.state!==`wander`)return;let n={zombie:1.05,brute:1.5,warden:1.6,crawler:.9,dog:.75}[this.type]||1.1;this._stepD=(this._stepD||0)+this.speedNow*e,this._stepD>=n&&(this._stepD=0,this.game.audio.enemyStep(this.type===`warden`?`brute`:this.type,{x:this.x,y:.2,z:this.z},this.game.world.floorSurface(this.x,this.z)))}_updateDead(e){this.deathT+=e;let t=K(this.deathT/(this.type===`boss`?2:.7),0,1),n=t*t*(3-2*t);this.type===`dog`?(this.body.rotation.z=Math.PI/2*n,this.body.position.y=.22*n):this.type===`crawler`?(this.model.parts.hips.rotation.x=q(1.42,1.55,n),this.model.parts.hips.position.y=q(.3,.12,n)):this.type===`boss`?(this.body.rotation.x=-Math.PI/2*n*.92,this.body.position.y=.3*n,this.model.coreMat.emissiveIntensity=Math.max(0,2.2*(1-n))):(this.body.rotation.x=-Math.PI/2*n,this.body.position.y=.13*n,this.model.parts.armL.sh.rotation.x=q(this.model.parts.armL.sh.rotation.x,.4,n*.2)),this.type,this._limp(e)}_limp(e){let t=this.model.parts;t.armL&&(t.armL.sh.rotation.x=dd(t.armL.sh.rotation.x,.3,6,e),t.armR.sh.rotation.x=dd(t.armR.sh.rotation.x,.3,6,e),t.legL.hp.rotation.x=dd(t.legL.hp.rotation.x,0,6,e),t.legR.hp.rotation.x=dd(t.legR.hp.rotation.x,0,6,e))}_animate(e){if(this.type===`dog`){this._animDog(e);return}let t=this.state,n=this.animT,r=this.pose,i,a=K(this.speedNow/1.4,0,1.4);if(this.type===`crawler`)this._animCrawler(e);else{if(t===`attack`){let e=this.stateT/this.cfg.windup;i=e<1?{armP:-1.9-e*.5,armS:.15,spine:-.05,headX:-.15,headZ:0,leg:0}:{armP:-.9,armS:.1,spine:.45,headX:.5,headZ:0,leg:0}}else if(t===`grab`){let e=this.game.grab,t=e.snap;if(e.phase===`seize`){let t=e.t;i=t<.2?{armP:-2.6,armS:.32,spine:-.3,headX:-.5,headZ:0,leg:0}:t<.6?{armP:-1.7,armS:.12,spine:.62,headX:.3,headZ:0,leg:0}:{armP:-1.5+Math.sin(n*12)*.1,armS:.18,spine:.4,headX:-.1+Math.sin(n*11)*.25,headZ:Math.sin(n*8)*.18,leg:0}}else{let r=e.phase===`qte`?e.ringT:0,a=Math.min(1,r/.78);i={armP:-1.55+Math.sin(n*14)*.08,armS:.18,spine:.32-.22*a+.3*Math.max(0,t)-.35*Math.max(0,-t),headX:.1-.55*a+.95*Math.max(0,t)-.5*Math.max(0,-t),headZ:Math.sin(n*8)*.12,leg:0}}}else i=t===`charge`?this.stateT<.85?{armP:-2.5,armS:.4,spine:-.35,headX:-.4,headZ:0,leg:0}:{armP:-1.2,armS:.1,spine:.55,headX:.35,headZ:0,leg:1}:t===`stagger`?{armP:-.4+Math.sin(n*22)*.3,armS:.5,spine:-.45,headX:-.4,headZ:.3,leg:0}:t===`chase`?{armP:-1.3+Math.sin(n*1.3)*.1,armS:.12,spine:.16,headX:.15,headZ:Math.sin(n*1.1)*.12,leg:1}:t===`caged`?{armP:-1.45+Math.sin(n*6)*.25,armS:.1,spine:.2,headX:.15,headZ:Math.sin(n*3)*.2,leg:0}:t===`wander`?{armP:-.25+Math.sin(n*.9)*.08,armS:.12,spine:.14,headX:.35,headZ:Math.sin(n*.6)*.2,leg:1}:{armP:.08+Math.sin(n*.7)*.05,armS:.08,spine:.12,headX:.38,headZ:Math.sin(n*.5)*.22,leg:0};if(t===`grab`&&this.game.grab.kind===`leg`){let e=this.game.grab,t=e.phase===`qte`?Math.min(1,e.ringT/.78):0;i={armP:-2.85+Math.sin(n*12)*.1,armS:.22,spine:-.18-.1*t,headX:-.85+Math.sin(n*11)*.15-.25*t,headZ:Math.sin(n*8)*.16,leg:0}}r.armP=dd(r.armP,i.armP,9,e),r.armS=dd(r.armS,i.armS,9,e),r.spine=dd(r.spine,i.spine,8,e),r.headX=dd(r.headX,i.headX,8,e),r.headZ=dd(r.headZ,i.headZ,8,e),r.leg=dd(r.leg,a*(this.cripple?.7:1),8,e),this._applyPose(e,a)}}_applyPose(e,t){let n=this.model.parts,r=this.pose,i=this.animT;if(!n.armL)return;let a=this.type===`boss`?4.5:5.2*K(this.speedNow,.5,2.2),o=Math.sin(i*a),s=r.leg*.55;n.legL.hp.rotation.x=o*s,n.legR.hp.rotation.x=-o*s,n.legL.kn.rotation.x=Math.max(0,-o)*s*1.1,n.legR.kn.rotation.x=Math.max(0,o)*s*1.1,this.cripple&&(n.legR.hp.rotation.x*=.4,n.legR.kn.rotation.x=.5),n.armL.sh.rotation.x=r.armP+(this.state===`chase`?Math.sin(i*2.1)*.08:0),n.armR.sh.rotation.x=r.armP+(this.state===`chase`?Math.cos(i*2.3)*.08:0),n.armL.sh.rotation.z=-r.armS,n.armR.sh.rotation.z=r.armS,n.armL.el.rotation.x=r.armP<-.8?-.25:-.15,n.armR.el.rotation.x=r.armP<-.8?-.2:-.1,n.spine.rotation.x=r.spine,n.head.rotation.x=r.headX,n.head.rotation.z=r.headZ,n.hips.position.y=(this.type,1.02+Math.abs(o)*.02*r.leg),n.hips.rotation.z=o*.05*r.leg}_animCrawler(e){let t=this.model.parts,n=this.animT,r=K(this.speedNow/1.5,0,1.5),i=Math.sin(n*7),a=this.state===`attack`||this.state===`grab`;t.armL.sh.rotation.x=-Math.PI/2+i*.55*r-(a?.5:0),t.armR.sh.rotation.x=-Math.PI/2-i*.55*r-(a?.5:0),t.armL.sh.rotation.z=-.2,t.armR.sh.rotation.z=.2,t.armL.el.rotation.x=-.2,t.armR.el.rotation.x=-.2,t.legL.hp.rotation.x=i*.25*r,t.legR.hp.rotation.x=-i*.25*r,t.head.rotation.x=-1+Math.sin(n*3)*.1,t.hips.rotation.x=1.42+(a?-.25:0),t.hips.position.y=.3+Math.abs(i)*.02}_animDog(e){let t=this.model.parts,n=this.animT,r=K(this.speedNow/6,0,1.2),i=6+r*10;t.legs.forEach((e,t)=>{let a=t===0||t===3?0:Math.PI,o=Math.sin(n*i+a);e.up.rotation.x=o*.9*r,e.lo.rotation.x=+Math.max(0,-o)*r});let a=this.state===`attack`,o=a&&!this.leapStarted,s=a&&this.leapStarted;if(this.state!==`attack`&&(this.leapY=0),s?(this.body.position.y=this.leapY,this._leapOn=!0):this._leapOn&&=(this.body.position.y=0,!1),t.body.position.y=.62+Math.abs(Math.sin(n*i))*.06*r-(o?.16:0),t.body.rotation.x=s?-.55:o?.22:0,s?t.legs.forEach((e,t)=>{e.up.rotation.x=t<2?-1:.7,e.lo.rotation.x=t<2?.2:.9}):o&&t.legs.forEach((e,t)=>{e.up.rotation.x=t<2?.5:-.5,e.lo.rotation.x=.6}),t.jaw.rotation.x=s?.9:o?.35+Math.sin(n*30)*.08:this.state===`chase`?.25+Math.sin(n*12)*.1:.05,t.tail.rotation.y=Math.sin(n*9)*.5,t.neck.rotation.x=this.state===`idle`?-.1:-.45,this.state===`stagger`&&(t.body.rotation.x=.4),this.state===`grab`){let e=this.game.grab,r=e.snap;if(e.phase===`seize`){let r=e.t;r<.2?(t.jaw.rotation.x=.5+Math.sin(n*40)*.1,t.body.rotation.x=.25):r<.6?(t.jaw.rotation.x=.95,t.body.rotation.x=-.6):(t.jaw.rotation.x=.1+Math.abs(Math.sin(n*16))*.8,t.body.rotation.x=-1+Math.sin(n*9)*.22)}else{let i=e.phase===`qte`?e.ringT:0,a=Math.min(1,i/.78);t.jaw.rotation.x=K(.15+a*.85-Math.max(0,r)*.8,0,1),t.body.rotation.x=-1+Math.sin(n*7)*.18-a*.12+Math.max(0,r)*.25}t.legs.forEach((e,t)=>{t<2?(e.up.rotation.x=-.6+Math.sin(n*11+t*1.7)*.5,e.lo.rotation.x=.5+Math.sin(n*11+t)*.3):(e.up.rotation.x=.9+Math.sin(n*6+t)*.25,e.lo.rotation.x=.35)}),t.neck.rotation.x=-.2+Math.sin(n*14)*.15,t.tail.rotation.x=.9,t.tail.rotation.y=Math.sin(n*8)*.4}}_bossBrain(e,t){let n=this.game,r=this.pp;if(this.cfg,this.bossT=(this.bossT||0)+e,this.model.parts,!this.enraged&&this.hp<this.hpMax*.5){this.enraged=!0,this.state=`stagger`,this.stateT=1.6,n.audio.bossRoar({x:this.x,y:2,z:this.z}),n.shake(.6,1.2),n.onBossEnraged(this);return}if((this.bossHurt||0)>this.hpMax*.22){this.bossHurt=0,this.state=`stagger`,this.stateT=1.3,this.attackKind=null,n.audio.bossRoar({x:this.x,y:2,z:this.z});return}if(this.attackKind){this._bossAttack(e,t);return}if(this.recoverT>0){this.recoverT-=e,this.speedNow=0,this.yaw=ld(this.yaw,Math.atan2(r.x-this.x,r.z-this.z),e*.9);return}this.model.coreMat.emissiveIntensity=dd(this.model.coreMat.emissiveIntensity,2.2+Math.sin(this.animT*5)*.8+(this.enraged?1.5:0),5,e);let i=Math.atan2(r.x-this.x,r.z-this.z);this.yaw=ld(this.yaw,i,e*(this.enraged?2.4:1.6));let a=this.enraged?3.2:2.2,o=this.forward;if(t>2.8?(this.x,this.z,this.x+=o.x*a*e,this.z+=o.z*a*e,this._collide(),this.speedNow=a,this._stepT=(this._stepT||0)-e,this._stepT<=0&&(this._stepT=.55,n.audio.bossThud({x:this.x,y:.5,z:this.z}),n.shake(.12,.2))):this.speedNow=.5,this._stkT=(this._stkT||0)+e,this._stkT>1){let e=Math.hypot(this.x-(this._stkX??this.x),this.z-(this._stkZ??this.z));t>4.5&&e<a*.25&&(this._side=J(.7,1.2),this._sideDir=Math.random()<.5?1:-1),this._stkX=this.x,this._stkZ=this.z,this._stkT=0}if(this._side>0&&(this._side-=e,this.x+=-o.z*this._sideDir*a*e,this.z+=o.x*this._sideDir*a*e,this._collide()),this.cd<=0){let e=Math.random();t<3.6?this._bossStart(e<.55?`swing`:`slam`):t<12&&e<.6?this._bossStart(`charge`):t<5?this._bossStart(`slam`):this.cd=.4}}_bossStart(e){this.attackKind=e,this.stateT=0,this.hasHit=!1;let t=this.game;this.windupT=e===`swing`?1.05:e===`slam`?1.25:1,this.enraged&&(this.windupT*=.8),t.audio.growl({x:this.x,y:2,z:this.z}),this.speedNow=0}_bossRecover(e){this.attackKind=null,this.cd=e,this.speedNow=0,this.recoverT=this.enraged?.9:1.3}_bossAttack(e,t){let n=this.game,r=this.pp;this.stateT+=e;let i=this.attackKind,a=this.windupT,o=Math.atan2(r.x-this.x,r.z-this.z);this.stateT<a*.8&&i!==`charge`&&(this.yaw=ld(this.yaw,o,e*2.5)),i===`charge`&&this.stateT<a&&(this.yaw=ld(this.yaw,o,e*4),this.chargeDirX=Math.sin(this.yaw),this.chargeDirZ=Math.cos(this.yaw));let s=(Bf[n.settings.diff]||Bf.normal).dmg,c=this.forward;if(i===`slam`){if(!this.hasHit&&this.stateT>=a){this.hasHit=!0;let e=this.x+c.x*2.4,t=this.z+c.z*2.4;n.audio.slam({x:e,y:.3,z:t}),n.shake(.9,.6),n.fx.puff({x:e,y:.3,z:t},8,2,[.3,.28,.25],.5,1.4),n.fx.debris({x:e,y:.3,z:t},24);let i=od(e,t,r.x,r.z);i<3.2&&r.hurt(K(36*s*(1-i/5),14,60),e,t,`boss`,2,this),this.enraged&&this.game.spawnBossShockwave&&this.game.spawnBossShockwave(e,t)}this.stateT>a+.9&&this._bossRecover(this.enraged?2.2:3)}else if(i===`swing`){if(!this.hasHit&&this.stateT>=a){this.hasHit=!0,n.audio.bossThud({x:this.x,y:1.5,z:this.z});let e=od(this.x,this.z,r.x,r.z),t=Math.abs(cd(this.yaw,Math.atan2(r.x-this.x,r.z-this.z)));e<3.9&&t<1.1&&r.hurt(30*s,this.x,this.z,`boss`,1.5,this)}this.stateT>a+.7&&this._bossRecover(this.enraged?1.9:2.6)}else if(i===`charge`){if(this.stateT>=a&&this.stateT<a+.95){let t=this.enraged?12.5:10,i=this.x,o=this.z;this.x+=this.chargeDirX*t*e,this.z+=this.chargeDirZ*t*e;let c=this.game.world.collide(this,this.radius,!1);this.yaw=Math.atan2(this.chargeDirX,this.chargeDirZ),this.speedNow=t,this._stepT=(this._stepT||0)-e,this._stepT<=0&&(this._stepT=.18,n.shake(.2,.15),n.audio.bossThud({x:this.x,y:.5,z:this.z}));let l=od(this.x,this.z,r.x,r.z);if(!this.hasHit&&l<1.9&&(this.hasHit=!0,r.hurt(34*s,this.x,this.z,`boss`,2.5,this)),c&&Math.hypot(this.x-i,this.z-o)<t*e*.5){this.stateT=a+1,n.shake(1,.7),n.audio.slam({x:this.x,y:.5,z:this.z}),this.state=`stagger`,this.stateT=1.6,this.attackKind=null,this.cd=2.2,this.recoverT=0,n.fx.debris({x:this.x+this.chargeDirX,y:1.2,z:this.z+this.chargeDirZ},20);return}n.damageBarrelsNear&&n.damageBarrelsNear(this.x,this.z,1.6,100)}this.stateT>a+1.5&&(this._bossRecover(this.enraged?2.4:3.2),this.speedNow=0)}}_bossAnim(e){let t=this.model.parts,n=this.animT,r=this.pose,i=this.attackKind,a=this.state,o=K(this.speedNow/3,0,1.4),s=-.5,c=-.4,l=.3,u=0,d=.15;if(a===`stagger`)s=-.2,c=-.2,l=-.2,d=-.4;else if(i===`slam`){let e=this.stateT/this.windupT;e<1?(s=-2.7*Math.min(1,e*1.3)-.2,c=s*.8,l=-.15):(s=.1,c=0,l=.7,d=.5)}else if(i===`swing`){let e=this.stateT/this.windupT;e<1?(s=-1.6,c=-.4,l=.25,u=.9*Math.min(1,e*1.4)):(s=-1.5,l=.3,u=-1)}else i===`charge`?(s=-.3,c=-.3,l=.7,d=.4):(s=-.7+Math.sin(n*1.7)*.1,c=-.5+Math.cos(n*1.9)*.1);r.armP=dd(r.armP,s,12,e),r.armS=dd(r.armS,c,12,e),r.spine=dd(r.spine,l,8,e),r.leg=dd(r.leg,o,8,e),t.armR.sh.rotation.x=r.armP,t.armL.sh.rotation.x=r.armS,t.armR.sh.rotation.z=.15,t.armL.sh.rotation.z=-.15,t.armR.el.rotation.x=-.3,t.armL.el.rotation.x=-.3,t.spine.rotation.x=r.spine,t.spine.rotation.y=dd(t.spine.rotation.y,u,10,e),t.head.rotation.x=d;let f=Math.sin(n*4.5),p=r.leg*.5;t.legL.hp.rotation.x=f*p,t.legR.hp.rotation.x=-f*p,t.legL.kn.rotation.x=Math.max(0,-f)*p,t.legR.kn.rotation.x=Math.max(0,f)*p,t.hips.position.y=1.02+Math.abs(f)*.03*r.leg,this.model.core.scale.setScalar(1+Math.sin(n*6)*.12),this.model.core2.scale.setScalar(1+Math.cos(n*6)*.12)}},Hf=class{constructor(e){this.game=e,this.list=[],this.byId={},this.flowT=0}spawnAll(){for(let e of Zu){let t=new Vf(e,this.game);e.type===`boss`&&(t._animate=function(e){this._bossAnim(e)},t.group.position.y=-3.2),this.list.push(t),this.byId[t.id]=t}}update(e){let t=this.game;this.flowT-=e,this.flowT<=0&&(this.flowT=.22,t.world.buildFlow(t.player.x,t.player.z));for(let t of this.list)t.update(e)}noise(e,t,n){let r=Wu(t);for(let i of this.list)i.dead||i.state===`dormant`||i.state===`caged`||od(i.x,i.z+(r-i.level)*92,e,t)<(i.level===r?n:n*.5)&&i.alert()}activate(e,t){let n=this.byId[e];return n&&n.activate(t),n}aliveCount(){return this.list.filter(e=>!e.dead&&e.state!==`dormant`).length}rayHit(e,t,n){let r=null;for(let i of this.list)if(!(i.dead||i.state===`dormant`)&&!(Math.abs(i.x-e.x)>n+3||Math.abs(i.z-e.z)>n+3))for(let a of i.hitSpheres()){if(a.x+a.y+a.z+a.r!==a.x+a.y+a.z+a.r||Math.abs(a.x+a.y+a.z)===1/0)continue;let o=a.x-e.x,s=a.y-e.y,c=a.z-e.z,l=o*t.x+s*t.y+c*t.z;if(l<0)continue;let u=o*o+s*s+c*c-l*l;if(u>a.r*a.r)continue;let d=l-Math.sqrt(a.r*a.r-u);d<0||d>n||(!r||d<r.t)&&(r={e:i,t:d,part:a.part,point:{x:e.x+t.x*d,y:e.y+t.y*d,z:e.z+t.z*d}})}return r}},Q=e=>document.getElementById(e),Uf=class{constructor(e){this.game=e,this.modal=null,this.prevModal=null,this.promptEl=Q(`prompt`),this.subEl=Q(`subtitle`),this.ecg=Q(`ecg`),this.ecgCtx=this.ecg.getContext(`2d`),this.ecgBuf=Array(220).fill(35),this.ecgPhase=0,this.ecgAcc=0,this.subTimer=null,this.objTimer=null,this.invSel=null,this.keypad=null,this.hitT=0,this._wire()}get anyOpen(){return!!this.modal}_wire(){let e=this.game;Q(`btn-new`).onclick=()=>e.newGame(),Q(`btn-continue`).onclick=()=>e.continueGame(),Q(`btn-controls`).onclick=()=>this.show(`controls`,`title`),Q(`btn-options`).onclick=()=>this.show(`options`,`title`),Q(`btn-resume`).onclick=()=>e.resume(),Q(`btn-pause-options`).onclick=()=>this.show(`options`,`pause`),Q(`btn-pause-controls`).onclick=()=>this.show(`controls`,`pause`),Q(`btn-quit`).onclick=()=>e.toTitle(),document.querySelectorAll(`.btn-back`).forEach(e=>e.onclick=()=>this.back()),Q(`btn-retry`).onclick=()=>e.retry(),Q(`btn-restart`).onclick=()=>e.newGame(),Q(`btn-over-menu`).onclick=()=>e.toTitle(),Q(`btn-end-menu`).onclick=()=>e.toTitle(),Q(`keypad-ok`).onclick=()=>this.keypadSubmit(),Q(`keypad-cancel`).onclick=()=>this.closeModal(),Q(`note`).onclick=()=>this.closeModal(),Q(`opt-sens`).oninput=t=>{e.settings.sens=parseFloat(t.target.value),e.saveSettings()},Q(`opt-vol`).oninput=t=>{e.settings.vol=parseFloat(t.target.value),e.audio.setVolume(e.settings.vol),e.saveSettings()},Q(`opt-view`).onchange=t=>{e.settings.view=t.target.value,e.applyQuality(),e.saveSettings()},Q(`opt-quality`).onchange=t=>{e.settings.quality=t.target.value,e.applyQuality(),e.saveSettings()},Q(`opt-diff`).onchange=t=>{e.settings.diff=t.target.value,e.saveSettings()},Q(`opt-invert`).onchange=t=>{e.settings.invert=t.target.checked,e.saveSettings()},window.addEventListener(`keydown`,e=>this._key(e))}syncOptions(){let e=this.game.settings;Q(`opt-sens`).value=e.sens,Q(`opt-vol`).value=e.vol,Q(`opt-quality`).value=e.quality,Q(`opt-view`).value=e.view||`med`,Q(`opt-diff`).value=e.diff,Q(`opt-invert`).checked=!!e.invert}show(e,t=null){this.modal&&this.modal!==e&&Q(this.modal).classList.add(`hidden`),this.prevModal=t,this.modal=e,Q(e).classList.remove(`hidden`),e===`options`&&this.syncOptions(),e!==`title`&&e!==`intro`&&this.game.input.unlock()}hideModal(){this.modal&&Q(this.modal).classList.add(`hidden`),this.modal=null}back(){let e=this.prevModal;this.hideModal(),e&&this.show(e)}closeModal(){let e=this.modal;return e?e===`inventory`||e===`map`||e===`note`||e===`keypad`?(e===`keypad`&&(this.keypad=null),this.hideModal(),this.game.onModalClosed(e),!0):e===`controls`||e===`options`?(this.back(),!0):!1:!1}_key(e){let t=this.modal;if(t===`keypad`&&this.keypad){let t=this.keypad;e.code===`ArrowUp`?(t.d[t.i]=(t.d[t.i]+1)%10,this._renderKeypad()):e.code===`ArrowDown`?(t.d[t.i]=(t.d[t.i]+9)%10,this._renderKeypad()):e.code===`ArrowLeft`?(t.i=(t.i+3)%4,this._renderKeypad()):e.code===`ArrowRight`?(t.i=(t.i+1)%4,this._renderKeypad()):/^Digit[0-9]$/.test(e.code)?(t.d[t.i]=parseInt(e.code.slice(5),10),t.i=Math.min(3,t.i+1),this._renderKeypad()):e.code===`Enter`?this.keypadSubmit():e.code===`Escape`&&this.closeModal()}else t===`note`&&(e.code===`KeyE`||e.code===`Enter`||e.code===`Space`)&&this.closeModal(),t===`intro`&&this.introNext()}showHUD(e){Q(`hud`).classList.toggle(`hidden`,!e)}setPrompt(e,t=`E`){e?(this._promptText!==e&&(this.promptEl.innerHTML=`<kbd>${t}</kbd>${e}`,this._promptText=e),this.promptEl.classList.add(`on`)):(this.promptEl.classList.remove(`on`),this._promptText=null)}toast(e){let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,Q(`toasts`).appendChild(t),setTimeout(()=>t.classList.add(`out`),3200),setTimeout(()=>t.remove(),3800)}subtitle(e,t=4200){this.subEl.textContent=e,this.subEl.classList.add(`on`),clearTimeout(this.subTimer),this.subTimer=setTimeout(()=>this.subEl.classList.remove(`on`),t)}setObjective(e,t=!0){let n=Q(`objective`);n.innerHTML=`<b>OBJETIVO</b>${e}`,this.objText=e,t&&(n.classList.add(`show`),clearTimeout(this.objTimer),this.objTimer=setTimeout(()=>n.classList.remove(`show`),7e3))}damageFlash(e=1){let t=Q(`damage`);t.style.transition=`none`,t.style.opacity=String(e),requestAnimationFrame(()=>{t.style.transition=`opacity .6s`,t.style.opacity=`0`})}fadeIn(e=4e3){let t=Q(`fade`);t.style.transition=`none`,t.style.opacity=`1`,t.offsetWidth,requestAnimationFrame(()=>requestAnimationFrame(()=>{t.style.transition=`opacity ${e}ms cubic-bezier(.35,.05,.25,1)`,t.style.opacity=`0`}))}fade(e,t=600){let n=Q(`fade`);n.style.transition=`opacity ${t}ms`,n.style.opacity=e?`1`:`0`}hitMarker(){this.hitT=.15}refreshWeapon(){let e=this.game.player;if(!e)return;let t=e.wp,n=e.ws;Q(`weapon-name`).textContent=t.name,Q(`ammo-mag`).textContent=n.mag,Q(`ammo-res`).textContent=n.res;let r=t.kind===`knife`;r?(Q(`ammo-mag`).textContent=`∞`,Q(`ammo-res`).textContent=``,Q(`ammo-sep`).style.display=`none`):Q(`ammo-sep`).style.display=``,Q(`ammo`).classList.toggle(`low`,!r&&n.mag<=Math.ceil(t.mag*.25)),Q(`weapon-hint`).textContent=r?``:e.reloading?`RECARREGANDO`:n.mag===0?n.res>0?`PRESSIONE R`:`SEM MUNIÇÃO`:``,this._hub(e)}_hub(e){let t={knife:[`🔪`,`Faca`],pistol:[`🔫`,`Pistola`],shotgun:[`🔫`,`Espingarda`],smg:[`🔫`,`SMG`],magnum:[`🔫`,`Magnum`],herb:[`🌿`,`Erva`],spray:[`💉`,`Spray`]},n=e.hotbar.map(t=>{if(!t)return`-`;let n=e.weapons[t];return n?`${t}:${n.mag}:${n.res}:${+(e.equip===t)}`:`${t}:${e.items[t]||0}`}).join(`|`);if(n===this._hubSig)return;this._hubSig=n;let r=Q(`weapon-hub`);r&&(r.innerHTML=``,e.hotbar.forEach((n,i)=>{let a=document.createElement(`div`);if(!n){a.className=`wslot void`,a.innerHTML=`<b>${i+1}</b>`,r.appendChild(a);return}let o=e.weapons[n],[s,c]=t[n],l,u=!1;if(o)l=n===`knife`?`∞`:`${o.mag}/${o.res}`,u=n!==`knife`&&o.mag===0&&o.res===0;else{let t=e.items[n]||0;l=`x`+t,u=t===0}a.className=`wslot`+(o&&e.equip===n?` on`:``)+(o?``:` heal`)+(u&&!o?` locked`:``),a.innerHTML=`<b>${i+1}</b><span class="wi">${s}</span><span class="wn">${c}</span><span class="wa${u?` empty`:``}">${l}</span>`,r.appendChild(a)}))}_renderHotbarEditor(){let e=this.game.player,t=Q(`inv-hotbar`);if(!t)return;let n={knife:[`🔪`,`Faca de Combate`],pistol:[`🔫`,`Pistola Sentinela`],shotgun:[`🔫`,`Espingarda Calibre 12`],smg:[`🔫`,`Submetralhadora SMG-9`],magnum:[`🔫`,`Magnum .44 "Juiz"`],herb:[`🌿`,`Erva Verde`],spray:[`💉`,`Spray Médico`]};t.innerHTML=`<div class="hb-title">BARRA RÁPIDA <span>arraste ou use ▲▼ para organizar</span></div>`,e.hotbar.forEach((r,i)=>{let a=document.createElement(`div`);a.className=`hb-row`+(r?``:` empty`),a.draggable=!!r,a.dataset.i=i;let[o,s]=r?n[r]||[`❔`,r]:[``,`vazio`];a.innerHTML=`<b>${i+1}</b><span class="ic">${o}</span><span class="nm">${s}</span>`;let c=(t,n)=>{let r=document.createElement(`button`);r.textContent=t,r.disabled=i+n<0||i+n>4,r.onclick=t=>{t.stopPropagation(),e.swapSlots(i,i+n),this._renderHotbarEditor()},a.appendChild(r)};c(`▲`,-1),c(`▼`,1),a.ondragstart=e=>{e.dataTransfer.setData(`text/plain`,String(i)),a.classList.add(`drag`)},a.ondragend=()=>a.classList.remove(`drag`),a.ondragover=e=>{e.preventDefault(),a.classList.add(`over`)},a.ondragleave=()=>a.classList.remove(`over`),a.ondrop=t=>{t.preventDefault();let n=parseInt(t.dataTransfer.getData(`text/plain`),10);!Number.isNaN(n)&&n!==i&&e.swapSlots(n,i),this._renderHotbarEditor()},t.appendChild(a)})}updateHUD(e){let t=this.game.player,n=Q(`crosshair`);n.classList.toggle(`on`,t.aimT>.5&&!t.dead),n.classList.toggle(`enemy`,this.hitT>0),this.hitT=Math.max(0,this.hitT-e);let r=t.wp.spread*(t.speed>1?1.7:1)*600;n.style.setProperty(`--sp`,r+(this.hitT>0?6:0)+`px`),Q(`weapon-hint`).textContent=t.wp.kind===`knife`?``:t.reloading?`RECARREGANDO`:t.ws.mag===0?t.ws.res>0?`PRESSIONE R`:`SEM MUNIÇÃO`:``,this._hub(t);let i=t.health/t.maxHealth,a=Q(`health-label`),o,s;i>.6?(o=`#58d058`,s=`BOM`):i>.3?(o=`#e0b030`,s=`ATENÇÃO`):(o=`#e03a2a`,s=`PERIGO`),a.textContent=s,a.style.color=o,this._drawECG(e,i,o);let c=this.game.enemies&&this.game.enemies.byId.boss,l=Q(`boss-bar`);c&&this.game.bossActive&&!c.dead?(l.classList.remove(`hidden`),l.querySelector(`i`).style.width=K(c.hp/c.hpMax,0,1)*100+`%`):l.classList.add(`hidden`)}_drawECG(e,t,n){let r=this.ecgCtx,i=.9+(1-t)*1.8;for(this.ecgAcc+=e*70;this.ecgAcc>=1;){--this.ecgAcc,this.ecgPhase+=i/70;let e=this.ecgPhase%1,n=0,r=t>.3?1:.55;e<.1?n=.12*Math.sin(e/.1*Math.PI):e>.18&&e<.22?n=-.15:e>=.22&&e<.28?n=1-Math.abs((e-.25)/.03):e>=.28&&e<.33?n=-.35:e>.5&&e<.62&&(n=.22*Math.sin((e-.5)/.12*Math.PI)),this.ecgBuf.push(35-n*28*r),this.ecgBuf.shift()}r.clearRect(0,0,220,70),r.strokeStyle=n,r.lineWidth=2,r.shadowColor=n,r.shadowBlur=6,r.beginPath();for(let e=0;e<220;e++)e===0?r.moveTo(e,this.ecgBuf[e]):r.lineTo(e,this.ecgBuf[e]);r.stroke(),r.shadowBlur=0}openInventory(){this.show(`inventory`),this.renderInventory(),Q(`inv-objective`).textContent=`Objetivo: `+(this.objText||`—`)}renderInventory(){let e=this.game.player,t=Q(`inv-list`);t.innerHTML=``,this._renderHotbarEditor();let n=[];for(let t of[`pistol`,`shotgun`,`smg`,`magnum`,`knife`])e.weapons[t]&&e.weapons[t].owned&&n.push({k:`weapon`,id:t,def:rd[t],qty:t===`knife`?`∞`:`${e.weapons[t].mag}/${e.weapons[t].res}`});for(let[t,r]of Object.entries(e.items))n.push({k:rd[t].type,id:t,def:rd[t],qty:r>1?`x`+r:``});for(let t of e.notes)n.push({k:`note`,id:t,def:{name:nd[t].title,icon:`📄`,desc:`Arquivo coletado. Clique em Ler para reler.`},qty:``});this.invSel&&n.find(e=>e.id===this.invSel)||(this.invSel=n.length?n[0].id:null);for(let r of n){let n=document.createElement(`div`);n.className=`inv-item`+(this.invSel===r.id?` sel`:``)+(r.k===`weapon`&&e.equip===r.id?` equipped`:``),n.innerHTML=`<span class="ic">${r.def.icon}</span><span>${r.def.name}</span><span class="qty">${r.qty}</span>`,n.onclick=()=>{this.invSel=r.id,this.renderInventory()},t.appendChild(n)}let r=n.find(e=>e.id===this.invSel),i=Q(`inv-actions`);if(i.innerHTML=``,!r){Q(`inv-title`).textContent=`Vazio`,Q(`inv-desc`).textContent=``;return}Q(`inv-title`).textContent=r.def.name,Q(`inv-desc`).textContent=r.def.desc;let a=(e,t)=>{let n=document.createElement(`button`);n.textContent=e,n.onclick=t,i.appendChild(n)};r.k===`weapon`&&a(`Equipar`,()=>{e.setEquip(r.id),this.renderInventory()}),r.k===`heal`&&a(`Usar`,()=>{this.game.useHeal(r.id),this.renderInventory()}),r.k===`note`&&a(`Ler`,()=>{this.hideModal(),this.openNote(r.id,!0)})}openNote(e,t=!1){let n=nd[e];if(!n)return;let r=this.game.player;r.notes.includes(e)||(r.notes.push(e),this.toast(`Arquivo adicionado: `+n.title)),Q(`note-title`).textContent=n.title,Q(`note-body`).textContent=n.body,this.show(`note`),this.game.audio.paper()}openText(e,t){Q(`note-title`).textContent=e,Q(`note-body`).textContent=t,this.show(`note`),this.game.audio.paper()}openKeypad({title:e,code:t,onSuccess:n}){this.keypad={d:[0,0,0,0],i:0,code:t,onSuccess:n},Q(`keypad-title`).textContent=e,Q(`keypad-msg`).textContent=``,this.show(`keypad`),this._renderKeypad()}_renderKeypad(){let e=this.keypad,t=Q(`keypad-digits`);t.innerHTML=``;for(let n=0;n<4;n++){let r=document.createElement(`div`);r.className=`kd`+(e.i===n?` sel`:``),r.innerHTML=`<div class="arr up">▲</div><div class="num">${e.d[n]}</div><div class="arr dn">▼</div>`,r.onclick=()=>{e.i=n,this._renderKeypad()},r.querySelector(`.up`).onclick=t=>{t.stopPropagation(),e.i=n,e.d[n]=(e.d[n]+1)%10,this._renderKeypad(),this.game.audio.click()},r.querySelector(`.dn`).onclick=t=>{t.stopPropagation(),e.i=n,e.d[n]=(e.d[n]+9)%10,this._renderKeypad(),this.game.audio.click()},t.appendChild(r)}}keypadSubmit(){let e=this.keypad;if(e){if(e.d.join(``)===e.code){let t=e.onSuccess;this.keypad=null,this.hideModal(),this.game.onModalClosed(`keypad`),t&&t()}else Q(`keypad-msg`).textContent=`Combinação incorreta.`,this.game.audio.doorLocked()}}openMap(){this.show(`map`),this.renderMap()}renderMap(){let e=this.game,t=e.player,n=Q(`mapcanvas`),r=n.getContext(`2d`),i=n.width,a=n.height;r.fillStyle=`#050403`,r.fillRect(0,0,i,a);let o=e.world.roomAt(t.x,t.z),s=e=>e.zone===`basement`?`b`:e.zone===`upper`?`u`:`g`,c=o?s(o):`g`;Q(`map-title`).textContent=c===`b`?`MAPA — PORÃO`:c===`u`?`MAPA — SEGUNDO ANDAR`:`MAPA — TÉRREO E PÁTIO`;let l=e.world.rooms.filter(e=>s(e)===c),u=1e9,d=1e9,f=-1e9,p=-1e9;for(let e of l)u=Math.min(u,e.x0),d=Math.min(d,e.z0),f=Math.max(f,e.x1),p=Math.max(p,e.z1);let m=Math.min((i-60)/(f-u),(a-60)/(p-d)),h=(i-(f-u)*m)/2-u*m,g=(a-(p-d)*m)/2-d*m,_=e=>e*m+h,v=e=>e*m+g;r.font=`12px Georgia`,r.textAlign=`center`;for(let t of l){let n=e.visited.has(t.id);r.fillStyle=n?t.id===(o&&o.id)?`rgba(120,90,30,.55)`:`rgba(70,60,45,.7)`:`rgba(25,22,18,.5)`,r.fillRect(_(t.x0),v(t.z0),(t.x1-t.x0)*m,(t.z1-t.z0)*m),r.strokeStyle=n?`#b8a878`:`#3a342a`,r.lineWidth=2,r.strokeRect(_(t.x0),v(t.z0),(t.x1-t.x0)*m,(t.z1-t.z0)*m),n&&(r.fillStyle=`#d8cca8`,r.fillText(t.name,_((t.x0+t.x1)/2),v((t.z0+t.z1)/2)))}for(let t of e.world.doors)s(e.world.roomById[t.def.room])===c&&(r.fillStyle=t.open||t.kind===`arch`?`#6aa84f`:t.locked?`#d04a3a`:`#c9a14a`,r.fillRect(_(t.cx)-5,v(t.cz)-5,10,10));for(let t of e.pickups)!t.taken&&e.visited.has(t.room)&&(t.kind===`key`||t.kind===`weapon`)&&(r.fillStyle=`#ffd24a`,r.beginPath(),r.arc(_(t.x),v(t.z),4,0,7),r.fill());r.save(),r.translate(_(t.x),v(t.z)),r.rotate(-t.bodyYaw+Math.PI),r.fillStyle=`#6aff6a`,r.beginPath(),r.moveTo(0,9),r.lineTo(6,-6),r.lineTo(-6,-6),r.closePath(),r.fill(),r.restore(),r.textAlign=`left`,r.fillStyle=`#9d9479`,r.font=`12px "Courier New"`,r.fillText(`● porta aberta   ● porta trancada   ● porta fechada   ● item importante`,14,a-12)}playIntro(e,t){this.introLines=e,this.introI=0,this.introDone=t,this.show(`intro`),this._introShow()}_introShow(){let e=Q(`intro-text`);e.style.opacity=`0`,e.textContent=this.introLines[this.introI],requestAnimationFrame(()=>{e.style.transition=`opacity 1.2s`,e.style.opacity=`1`}),clearTimeout(this.introTimer),this.introTimer=setTimeout(()=>this.introNext(),5200)}introNext(){if(this.modal===`intro`){if(this.introI++,this.introI>=this.introLines.length){clearTimeout(this.introTimer),this.hideModal();let e=this.introDone;this.introDone=null,e&&e()}else this._introShow()}}},Wf={zombie:{skin:`#7d8a6a`,dark:`#1a1f14`,eye:`#e8e4c8`,glow:`#c9b14a`},brute:{skin:`#8a6a5e`,dark:`#201210`,eye:`#f0d8b0`,glow:`#d8742a`},crawler:{skin:`#6e7468`,dark:`#14160f`,eye:`#dcd8c0`,glow:`#9fb04a`},dog:{skin:`#2a211c`,dark:`#0c0807`,eye:`#ff3010`,glow:`#ff2000`},ghost:{skin:`#dfe8f5`,dark:`#000`,eye:`#000`,glow:`#9fc4ff`},boss:{skin:`#6b5a58`,dark:`#120b0b`,eye:`#ff7a2a`,glow:`#ff5a1a`}};function Gf(e){let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)}function Kf(e,t,n,r){let i=.55+.35*Math.abs(Math.sin(n*16)),a=e.createRadialGradient(0,-40,40,0,0,330);a.addColorStop(0,r.skin),a.addColorStop(1,`#0d0f0a`),e.fillStyle=a,e.beginPath(),e.ellipse(0,0,250,320,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(20,0,0,.55)`,e.lineWidth=3;for(let t=0;t<14;t++){let n=Gf(t+1)*Math.PI*2,r=60+Gf(t+9)*120;e.beginPath(),e.moveTo(Math.cos(n)*r,Math.sin(n)*r*1.2);for(let i=1;i<5;i++)e.lineTo(Math.cos(n+(Gf(t*3+i)-.5)*.7)*(r+i*34),Math.sin(n+(Gf(t*5+i)-.5)*.7)*(r+i*40)*1.2);e.stroke()}for(let t of[-1,1])e.fillStyle=r.dark,e.beginPath(),e.ellipse(t*95,-70,62,52,t*.2,0,Math.PI*2),e.fill(),e.shadowColor=r.glow,e.shadowBlur=30,e.fillStyle=r.eye,e.beginPath(),e.ellipse(t*95+Math.sin(n*25)*3,-66,22,20,0,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.fillStyle=`#000`,e.beginPath(),e.arc(t*95,-64,6,0,Math.PI*2),e.fill();e.fillStyle=r.dark,e.beginPath(),e.moveTo(0,-20),e.lineTo(-22,50),e.lineTo(22,50),e.closePath(),e.fill();let o=70+i*130;e.fillStyle=`#1b0405`,e.beginPath(),e.ellipse(0,130+o*.2,118,o,0,0,Math.PI*2),e.fill(),e.fillStyle=`#7a0f12`,e.beginPath(),e.ellipse(0,150+o*.45,70,o*.35,0,0,Math.PI*2),e.fill(),e.fillStyle=`#d9d0b0`;for(let t=-5;t<=5;t++){let n=t*20,r=26+Gf(t+40)*16;e.beginPath(),e.moveTo(n-9,130+o*.2-o*.92),e.lineTo(n+9,130+o*.2-o*.92),e.lineTo(n,130+o*.2-o*.92+r),e.fill(),e.beginPath(),e.moveTo(n-9,130+o*.2+o*.92),e.lineTo(n+9,130+o*.2+o*.92),e.lineTo(n,130+o*.2+o*.92-r*.8),e.fill()}e.fillStyle=`rgba(140,10,12,.9)`;for(let t=-3;t<=3;t++)e.fillRect(t*28+Gf(t+3)*10,150,9,40+Gf(t+20)*120+n*90);e.fillStyle=`#0b0907`;for(let t=0;t<26;t++){let n=-200+t*16;e.fillRect(n,-310+Math.abs(n)*.18+Gf(t)*22,6,70+Gf(t+70)*70)}}function qf(e,t,n){let r=.6+.4*Math.abs(Math.sin(t*20)),i=e.createRadialGradient(0,-20,30,0,0,340);i.addColorStop(0,`#4a3a32`),i.addColorStop(1,n.dark),e.fillStyle=i,e.beginPath(),e.ellipse(0,-20,240,290,0,0,Math.PI*2),e.fill(),e.fillStyle=n.skin;for(let t of[-1,1])e.beginPath(),e.moveTo(t*150,-170),e.lineTo(t*230,-340),e.lineTo(t*60,-250),e.fill();for(let t of[-1,1])e.shadowColor=n.glow,e.shadowBlur=45,e.fillStyle=n.eye,e.beginPath(),e.ellipse(t*90,-90,30,18,t*.35,0,Math.PI*2),e.fill(),e.shadowBlur=0,e.fillStyle=`#000`,e.fillRect(t*90-3,-104,6,28);e.fillStyle=`#1c1511`,e.beginPath(),e.ellipse(0,40,105,85,0,0,Math.PI*2),e.fill(),e.fillStyle=`#050303`,e.beginPath(),e.ellipse(0,-5,32,22,0,0,Math.PI*2),e.fill();let a=60+r*120;e.fillStyle=`#240607`,e.beginPath(),e.ellipse(0,120+a*.3,112,a,0,0,Math.PI*2),e.fill(),e.fillStyle=`#8a1216`,e.beginPath(),e.ellipse(0,150+a*.5,62,a*.4,0,0,Math.PI*2),e.fill(),e.fillStyle=`#ece4cc`;for(let t=-4;t<=4;t++){let n=t*24,r=120+a*.3-a*.9,i=120+a*.3+a*.9,o=Math.abs(t)===3?1.7:1;e.beginPath(),e.moveTo(n-10,r),e.lineTo(n+10,r),e.lineTo(n,r+44*o),e.fill(),e.beginPath(),e.moveTo(n-10,i),e.lineTo(n+10,i),e.lineTo(n,i-40*o),e.fill()}e.fillStyle=`rgba(170,20,20,.8)`;for(let n=-3;n<=3;n++)e.fillRect(n*30,150,8,30+Gf(n+6)*110+t*100)}function Jf(e,t,n){let r=Math.min(1,t/.12);e.fillStyle=`#04040a`,e.beginPath(),e.ellipse(0,-10,300,400,0,0,Math.PI*2),e.fill(),e.strokeStyle=`#04040a`,e.lineCap=`round`;for(let n=0;n<34;n++){let r=-2.7+n*.16,i=250+Gf(n+3)*60,a=6+Gf(n+8)*10,o=Math.cos(r)*i*.8,s=Math.sin(r)*i*1.05-40;e.lineWidth=a,e.beginPath(),e.moveTo(o,s);let c=220+Gf(n+12)*260,l=Math.sin(t*7+n*1.7)*40;e.bezierCurveTo(o+l,s-c*.4,o-l*1.4,s-c*.8,o+Math.sin(t*5+n)*60,s-c),e.stroke()}for(let n=0;n<18;n++){let r=-270+n*30+Math.sin(t*6+n)*6;e.fillRect(r,150,12,260+Gf(n+5)*120+Math.sin(t*5+n)*18)}for(let n of[-1,1]){let i=90+70*r+Math.sin(t*9+n)*10;for(let r=0;r<5;r++){let a=70+r*46+(r===0?-30:0),o=n*(520-i*.9),s=n*(210+r*6+Math.sin(t*13+r)*8),c=a-120-Gf(r+30)*60+Math.sin(t*8+r*2)*14;e.strokeStyle=`#c8d4ea`,e.lineWidth=12-r*.9,e.beginPath(),e.moveTo(n*640,a+200),e.quadraticCurveTo(o,a+40,s,c),e.stroke(),e.strokeStyle=`#05060c`,e.lineWidth=3,e.beginPath(),e.moveTo(s,c),e.lineTo(s-n*6,c-22),e.stroke()}}let i=e.createRadialGradient(0,-30,30,0,0,260);i.addColorStop(0,`#f3f7ff`),i.addColorStop(.7,`#b9c8e0`),i.addColorStop(1,`#5a6884`),e.fillStyle=i,e.beginPath(),e.ellipse(0,0,190,255,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(15,20,40,.55)`,e.lineWidth=2.5;for(let t=0;t<9;t++){let n=(Gf(t+50)-.5)*300,r=-200+Gf(t+60)*120;e.beginPath(),e.moveTo(n,r);for(let i=0;i<5;i++)n+=(Gf(t*7+i)-.5)*70,r+=38+Gf(t*3+i)*30,e.lineTo(n,r);e.stroke()}for(let i of[-1,1])e.fillStyle=`#000`,e.beginPath(),e.ellipse(i*72,-40,40,62+r*8,i*.12,0,Math.PI*2),e.fill(),e.fillRect(i*72-7,-10,14,170+Math.sin(t*9+i)*16),e.fillRect(i*72+i*20-3,0,6,110+Math.sin(t*7+i*2)*20),e.shadowColor=n.glow,e.shadowBlur=30,e.fillStyle=`#e6f0ff`,e.beginPath(),e.arc(i*72+Math.sin(t*30)*2.5,-34,5,0,Math.PI*2),e.fill(),e.shadowBlur=0;let a=Math.min(1,t/.18),o=150+120*a+40*Math.abs(Math.sin(t*11)),s=50+22*a,c=Math.sin(t*17)*4;e.fillStyle=`#000`,e.beginPath(),e.ellipse(c,62+o/2,s,o/2,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(8,10,20,.8)`,e.lineWidth=3;for(let t=0;t<9;t++)e.beginPath(),e.moveTo(-50+t*12.5,62+o*.85),e.lineTo(-50+t*12.5+(Gf(t)-.5)*20,62+o+70),e.stroke();e.fillStyle=`#dfe6f2`;for(let t=-3;t<=3;t++){let n=c+t*12,r=66+Math.abs(t)*3;e.beginPath(),e.moveTo(n-3.5,r),e.lineTo(n+3.5,r),e.lineTo(n,r+30+Gf(t+80)*12),e.fill()}}function Yf(e,t,n){let r=e.getContext(`2d`),i=e.width,a=e.height,o=Wf[t]||Wf.zombie;if(r.setTransform(1,0,0,1,0,0),r.fillStyle=`#000`,r.fillRect(0,0,i,a),n<(t===`ghost`?.015:.05))return;let s=r.createRadialGradient(i/2,a/2,20,i/2,a/2,Math.max(i,a)*.7);t===`ghost`?(s.addColorStop(0,`rgba(20,30,${70+Math.sin(n*40)*25},1)`),s.addColorStop(1,`#000`)):(s.addColorStop(0,`rgba(${90+Math.sin(n*40)*30},0,0,1)`),s.addColorStop(1,`#000`)),r.fillStyle=s,r.fillRect(0,0,i,a);let c=Math.min(1,(n-(t===`ghost`?.015:.05))/(t===`ghost`?.09:.22)),l=1-(1-c)**3;if(t===`ghost`){let e=c-1;l=1+3.2*e*e*e+2.2*e*e}let u=(t===`boss`?1.35:1)*Math.min(i/560,a/700)*1.25*(.3+1.25*l)*(1+(c>=1?Math.sin(n*38)*.025:0))*(t===`ghost`?1+Math.max(0,n-.2)*.12:1),d=c>=1?16:4;if(r.save(),r.translate(i/2+(Math.random()-.5)*d*2,a/2+20+(Math.random()-.5)*d*2),r.rotate((Math.random()-.5)*.04),r.scale(u,u),t===`dog`?qf(r,n,o):t===`ghost`?Jf(r,n,o):Kf(r,t,n,o),r.restore(),t===`ghost`&&(r.save(),r.globalCompositeOperation=`lighter`,r.globalAlpha=.22,r.drawImage(e,Math.sin(n*31)*16,0),r.drawImage(e,-Math.sin(n*27)*22,4),r.restore(),Math.random()<.45))for(let t=0;t<3;t++){let t=Math.random()*a,n=8+Math.random()*40,o=(Math.random()-.5)*120;r.drawImage(e,0,t,i,n,o,t,i,n)}Math.random()<.12&&(r.fillStyle=`rgba(120,0,0,.3)`,r.fillRect(0,0,i,a)),r.fillStyle=`rgba(0,0,0,.16)`;for(let e=0;e<a;e+=4)r.fillRect(0,e,i,1);let f=r.createRadialGradient(i/2,a/2,Math.min(i,a)*.25,i/2,a/2,Math.max(i,a)*.75);f.addColorStop(0,`rgba(0,0,0,0)`),f.addColorStop(1,`rgba(0,0,0,.85)`),r.fillStyle=f,r.fillRect(0,0,i,a),t===`ghost`&&n>.56&&(r.fillStyle=`rgba(0,0,0,${Math.min(1,(n-.56)/.14)})`,r.fillRect(0,0,i,a))}var Xf=class{constructor(){this.canvas=document.createElement(`canvas`),this.canvas.id=`jumpscare`,Object.assign(this.canvas.style,{position:`fixed`,inset:`0`,width:`100%`,height:`100%`,zIndex:`60`,display:`none`,pointerEvents:`none`,background:`#000`}),document.body.appendChild(this.canvas),this.on=!1,this.raf=0}start(e){this.stop();let t=this.canvas;t.width=Math.min(1280,window.innerWidth),t.height=Math.round(t.width*window.innerHeight/window.innerWidth),t.style.display=`block`,this.on=!0;let n=performance.now(),r=()=>{this.on&&(Yf(t,e,(performance.now()-n)/1e3),this.raf=requestAnimationFrame(r))};r()}stop(){this.on=!1,cancelAnimationFrame(this.raf),this.canvas.style.display=`none`}},Zf=1.4,Qf=.78,$f=[{id:`perf`,err:.05,val:1,label:`PERFEITO!`},{id:`great`,err:.1,val:.5,label:`ÓTIMO!`},{id:`good`,err:.17,val:.25,label:`BOM`},{id:`poor`,err:.26,val:1/6,label:`RUIM`}],ep=1.5,tp=.95,np=.55,rp={hand:{name:`MÃO`,msg:`Ele segurou sua MÃO!`,head:{f:.95,r:.1,y:1.22},yawOff:-.08,pitch:-.36,limb:{s:{f:.1,r:.3,y:.9},e:{f:.6,r:.1,y:1.14},rest:{f:.12,r:.34,y:.72}}},arm:{name:`BRAÇO`,msg:`Ele agarrou seu BRAÇO!`,head:{f:.62,r:.7,y:1.12},yawOff:-.6,pitch:-.42,limb:{s:{f:0,r:.3,y:1.38},e:{f:.46,r:.62,y:1},rest:{f:.02,r:.4,y:.95}}},shoulder:{name:`OMBRO`,msg:`Ele agarrou seu OMBRO!`,head:{f:.2,r:-.66,y:1.48},yawOff:.95,pitch:-.2,limb:{s:{f:0,r:-.3,y:1.42},e:{f:.05,r:-.4,y:.98},rest:{f:0,r:-.3,y:.95}}},leg:{name:`PERNA`,msg:`Ele agarrou sua PERNA!`,head:{f:.5,r:.3,y:.36},yawOff:-.2,pitch:-1.1,limb:{s:{f:0,r:.14,y:.95},e:{f:.3,r:.22,y:.12},rest:{f:.05,r:.16,y:.1}}}},ip={zombie:{y:1.72,fwd:0},brute:{y:1.72,fwd:0},crawler:{y:.42,fwd:.75},dog:{y:.8,fwd:.62}},ap=e=>1-(1-K(e,0,1))**3,op=class{constructor(e){this.game=e,this.active=!1,this.k=0,this.chance=.25,this.enemy=null,this.kind=null,this.def=null,this.t=0,this.phase=`seize`,this.ringT=0,this.pause=0,this.hits=0,this.snap=0,this.fovAdd=0,this.shakeT=0,this.cued=!1,this.limb=null,this.grip=null,this._gripAt=null,this.el=document.getElementById(`grab`),this.$=e=>document.getElementById(e)}tryStart(e){let t=this.game.player;return this.active||t.dead||e.type===`boss`||e.dead||this.game.bosscine&&this.game.bosscine.active||(t.grabImmune||0)>0||Math.random()>=this.chance?!1:(this.start(e),!0)}start(e,t=null){let n=this.game,r=n.player,i=t;i||=e.type===`crawler`?`leg`:e.type===`dog`?Math.random()<.5?`arm`:`hand`:[`hand`,`arm`,`shoulder`,`leg`][Math.floor(Math.random()*4)],this.active=!0,this.enemy=e,this.kind=i,this.def=rp[i],this.t=0,this.phase=`seize`,this.ringT=0,this.pause=ep,this.progress=0,this.snap=0,this.cued=!1,this.shakeT=0,this.sx=e.x,this.sz=e.z,this.sy=e.group.position.y||0,this.faceYaw=Math.atan2(e.x-r.x,e.z-r.z),r.invuln=Math.max(r.invuln,1.6),this.corr={x:0,z:0,y:0},this._hv=new V,e.state=`grab`,e.stateT=0,e.speedNow=0,e.alerted=!0,r.reloading=!1,r.vx=r.vz=0,this._buildLimb(),document.body.classList.add(`grabbing`),this.el&&this.el.classList.add(`on`),this._ui(`seize`);let a=()=>({x:this.enemy?this.enemy.x:e.x,y:1.2,z:this.enemy?this.enemy.z:e.z});n.after(.12,()=>{this.active&&n.audio.lunge(a())}),n.after(.55,()=>{this.active&&(n.audio.grabStart(a()),n.shake(1,.45),this.fovAdd=-9,this.shakeT=.35,r.hurtT=.35,n.ui.damageFlash(.7))}),n.after(.95,()=>{this.active&&(e.type===`dog`?n.audio.growl(a()):n.audio.zombieAttack(a()))}),this.fovAdd=6}_w(e,t=new V){let n=this.game.player,r=Math.sin(n.camYaw),i=Math.cos(n.camYaw);return t.set(n.x+r*e.f-i*e.r,e.y,n.z+i*e.f+r*e.r)}_buildLimb(){this._clearLimb();let e=this.game,t=new fn,n=new vo({color:this.kind===`leg`?`#2a3548`:`#2e3d44`,roughness:.85}),r=new vo({color:`#d4a98a`,roughness:.7}),i=new vo({color:`#1b1410`,roughness:.8}),a=new W(new Fi(1,1,1),n),o=new W(new Fi(1,1,1),this.kind===`leg`?i:r);t.add(a,o),this.limbParts={limb:a,tip:o},this.limb=t,e.scene.add(t);let s=new fn,c=new vo({color:`#8d9a86`,roughness:.8}),l=new vo({color:`#2a2216`,roughness:.8});if(this.enemy.type!==`dog`)for(let e of[-1,1]){let t=new fn;t.add(new W(new Fi(.07,.15,.14),c));for(let n=0;n<4;n++){let r=new W(new Fi(.1,.028,.026),c);r.position.set(-e*.085,-.055+n*.037,0),r.rotation.z=-e*.25,t.add(r);let i=new W(new Fi(.02,.026,.022),l);i.position.set(-e*.14,-.06+n*.037,0),t.add(i)}t.position.x=e*.1,s.add(t)}this.grip=s,e.scene.add(s),s.visible=!1,this.limb.visible=!1,this._placeLimb(0,0)}_clearLimb(){let e=this.game.scene;for(let t of[this.limb,this.grip])t&&(e.remove(t),t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}));this.limb=null,this.grip=null,this._gripAt=null}_placeLimb(e,t){let n=this.def,r=this._w(n.limb.s),i=this._w(n.limb.e),a=this._w(n.limb.rest).lerp(i,e);a.x+=(Math.random()-.5)*t,a.y+=(Math.random()-.5)*t,a.z+=(Math.random()-.5)*t;let o=new V().subVectors(a,r),s=o.length(),c=new V().addVectors(r,a).multiplyScalar(.5),{limb:l,tip:u}=this.limbParts,d=this.kind===`leg`?.2:this.kind===`shoulder`?.26:.13;l.position.copy(c),l.scale.set(d,d,Math.max(.05,s)),l.lookAt(a);let f=this.kind===`leg`?.3:this.kind===`shoulder`?1e-4:.13;u.position.copy(a),u.scale.set(this.kind===`leg`?.16:.12,this.kind===`leg`?.12:.1,f),u.lookAt(a.clone().add(o));let p=o.clone().normalize();this.kind===`leg`&&u.position.addScaledVector(p,.1),this.limb.visible=this.k>.25,this._gripAt={E:a,dn:p}}_updateGrip(e){if(!this.grip||!this._gripAt)return;let{E:t,dn:n}=this._gripAt;this.grip.position.copy(t).addScaledVector(n,-.13),this.grip.lookAt(t.clone().add(n));let r=e<.14?1e-4:1+Math.max(0,.6-(e-.14)*3),i=this.snap>.3?.82:1;this.grip.scale.setScalar(Math.max(1e-4,r*i)),this.grip.visible=this.k>.3}_placeEnemy(e){let t=this.enemy,n=this.game.player,r=this.def,i=this._w(r.head),a=n.x-i.x,o=n.z-i.z,s=Math.hypot(a,o)||1,c=ip[t.type]||ip.zombie,l=t.cfg.scale||1,u=this.shakeT>0?(Math.random()-.5)*.06:0,d=Math.sin(this.t*14)*.015,f=this.kind===`leg`&&(t.type===`zombie`||t.type===`brute`),p,m,h,g;if(t.type===`dog`){let e=this.def.head.r>=0?1:-1,t=Math.sin(n.camYaw),r=Math.cos(n.camYaw),a=-r*e,o=t*e,s=t,c=r,l=-a*.92+s*.3,u=-o*.92+c*.3;h=Math.atan2(l,u),p=i.x+a*.34,m=i.z+o*.34,g=i.y-1.29}else f?(h=Math.atan2(a,o),p=i.x+-a/s*1.72*l,m=i.z+-o/s*1.72*l,g=.15):(h=Math.atan2(a,o),p=i.x-a/s*c.fwd,m=i.z-o/s*c.fwd,g=i.y-c.y*l);let _=t.model&&t.model.parts&&t.model.parts.head;if(_&&this.t>.6){_.getWorldPosition(this._hv);let t=this.corr,n=Math.min(1,e*14);t.x=K(t.x+(i.x-this._hv.x)*n,-1.6,1.6),t.z=K(t.z+(i.z-this._hv.z)*n,-1.6,1.6),t.y=K(t.y+(i.y-this._hv.y)*n,-1.8,1.8)}p+=this.corr.x,m+=this.corr.z,g+=this.corr.y,t.type===`dog`&&(g=Math.max(g,.02));let v=this.snap*.14;p-=a/s*v,m-=o/s*v;let y=K((this.t-.2)/.35,0,1),b=ap(y),x=Math.sin(y*Math.PI)*(t.type===`dog`?.5:.42);t.x=q(this.sx,p+u,b),t.z=q(this.sz,m+u,b),t.yaw=this.t<.2?Math.atan2(n.x-t.x,n.z-t.z):t.type===`dog`?ld(t.yaw,h,e*14):h,t.grabY=q(this.sy,g+d,b),t.group.position.y=t.grabY+x,f&&(t.body.rotation.x=Math.PI/2*b,t.body.position.y=.13*b)}update(e){let t=this.game,n=t.player;if((n.grabImmune||0)>0&&(n.grabImmune=Math.max(0,n.grabImmune-e)),this.k=this.active?ap((this.t-.42)/.55):dd(this.k,0,9,e),this.k<.01&&(this.k=0),this.fovAdd=dd(this.fovAdd,0,6,e),this.snap=dd(this.snap,0,7,e),this.limb&&!this.active&&this.k===0&&(this._clearLimb(),document.body.classList.remove(`grabbing`)),!this.active)return;let r=this.enemy;n.dead||!r||r.dead||r.state!==`grab`?this.end(!1,!n.dead):(this.t+=e,this.shakeT=Math.max(0,this.shakeT-e),this.t<.45&&(n.camYaw=ld(n.camYaw,this.faceYaw,e*14),n.bodyYaw=ld(n.bodyYaw,this.faceYaw,e*14)),this._placeEnemy(e),this._placeLimb(ap(this.t/.25),this.shakeT>0?.06:.012),this._updateGrip(this.t),this.phase===`seize`?this.t>=ep&&this._beginRing():this.phase===`pause`?(this.pause-=e,this.pause<=0&&this._beginRing()):this.phase===`qte`&&(this.ringT+=e/Zf,!this.cued&&this.ringT>=Qf&&(this.cued=!0,this.snap=1,t.audio.qteCue(),t.shake(.25,.1)),this.ringT>=1&&this._miss(!0)),this._ui(this.phase))}_beginRing(){this.phase=`qte`,this.ringT=0,this.cued=!1,this.game.audio.qteTick()}press(){if(!this.active||this.phase!==`qte`)return;let e=Math.abs(this.ringT-Qf)*Zf,t=$f.find(t=>e<=t.err);t?this._hit(t):this._miss(!1)}_hit(e){let t=this.game;this.progress=Math.min(1,this.progress+e.val),this.snap=-Math.max(.4,e.val*1.2),this.shakeT=.25,this.fovAdd=-6,t.audio.qteHit(),t.shake(.3+e.val*.5,.2),this._flash(e.id,e.label),this.progress>=.999?this.end(!0):(this.phase=`pause`,this.pause=np,this.ringT=0)}_miss(e){let t=this.game,n=t.player,r=this.enemy;this.phase=`pause`,this.pause=tp,this.ringT=0,this.snap=1,this.shakeT=.3,this._flash(`bad`,e?`MUITO TARDE!`:`ERROU!`),t.audio.qteMiss(),t.audio.bite({x:r.x,y:1.3,z:r.z});let i={easy:.7,normal:1,hard:1.3}[t.settings.diff]||1;n.hurt(r.cfg.dmg*.75*i,r.x,r.z,r.type,0,r)}end(e){if(!this.active)return;let t=this.game,n=t.player,r=this.enemy;if(this.active=!1,this.el&&this.el.classList.remove(`on`,`ok`,`bad`),this._flash,r&&(r.group.position.y=0,r.grabY=0,r.type!==`dog`&&r.type!==`crawler`&&!r.dead&&(r.body.rotation.x=0,r.body.position.y=0),!r.dead&&r.state===`grab`)){let i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a)||1;r.x=n.x+i/o*1.2,r.z=n.z+a/o*1.2,r.state=`stagger`,r.stateT=e?2.2:.8,r.cd=1.6,e&&(r.knockX+=i/o*4.8,r.knockZ+=a/o*4.8),t.world.collide(r,r.radius)}e?(n.grabImmune=3,n.invuln=Math.max(n.invuln,.6),t.audio.breakFree({x:n.x,y:1.2,z:n.z}),t.shake(1,.4),this.fovAdd=10,t.ui.subtitle(`Você se soltou!`,1500)):n.grabImmune=Math.max(n.grabImmune||0,1),this.enemy=null}cancel(){this.active&&this.end(!1),this.k=0,this._clearLimb(),document.body.classList.remove(`grabbing`),this.el&&this.el.classList.remove(`on`,`ok`,`bad`),this.game.player.grabImmune=0}_flash(e,t){let n=this.$(`grab-result`);n&&(n.textContent=t,n.className=e,n.offsetWidth,n.classList.add(`show`),this.el&&(this.el.classList.remove(`ok`,`bad`),this.el.offsetWidth,this.el.classList.add(e===`bad`?`bad`:`ok`)))}_ui(e){let t=this.$(`grab-outer`),n=this.$(`grab-target`),r=this.$(`grab-key`);if(!t)return;let i=this.$(`grab-title`);i&&this.def&&(i.textContent=this.def.msg,i.style.opacity=this.t>.6?`1`:`0`);let a=this.$(`grab-ring`);a&&(a.style.opacity=this.t>1?`1`:`0`);let o=this.$(`grab-how`),s=this.$(`grab-legend`),c=this.t>1?`1`:`0`;o&&(o.style.opacity=c),s&&(s.style.opacity=c);let l=e===`qte`?2.9-1.9*(this.ringT/Qf):2.9;t.style.transform=`translate(-50%,-50%) scale(${Math.max(.5,l).toFixed(3)})`,t.style.opacity=e===`qte`?String(K(.25+this.ringT*1.6,0,1)):`0`;let u=Math.abs(this.ringT-Qf)*Zf,d=e===`qte`&&u<=$f[3].err,f=e===`qte`&&u<=$f[0].err;t.classList.toggle(`inwin`,d),n.classList.toggle(`inwin`,d),r.classList.toggle(`inwin`,d),n.classList.toggle(`perf`,f);let p=document.querySelector(`#grab-bar i`);p&&(p.style.width=Math.round(K(this.progress,0,1)*100)+`%`);let m=this.$(`grab-bar`);m&&(m.style.opacity=this.t>1?`1`:`0`)}blendCamera(e,t,n,r){let i=this.game.player,a=this.def||rp.hand,o=this.k*this.k*(3-2*this.k),s=i.camYaw+a.yawOff+Math.sin(this.t*1.7)*.015,c=a.pitch+Math.sin(this.t*1.3)*.01-this.snap*.03,l=this.shakeT>0?.035:.006,u=new V(i.x+Math.sin(i.camYaw)*.05,1.58+Math.sin(this.t*2.2)*.012-this.snap*.025,i.z+Math.cos(i.camYaw)*.05);u.x+=(Math.random()-.5)*l,u.y+=(Math.random()-.5)*l,u.z+=(Math.random()-.5)*l;let d=Math.cos(c),f=new V(u.x+Math.sin(s)*d*20,u.y+Math.sin(c)*20,u.z+Math.cos(s)*d*20);e.position.lerp(u,o),e.lookAt(q(t,f.x,o),q(n,f.y,o),q(r,f.z,o))}},sp=[{id:`g_dining`,room:`dining`,trig:{x:26,z:34,r:2.6},mode:`appear`,at:{x:16.5,z:34}},{id:`g_pantry`,room:`pantry`,trig:{x:9,z:21,r:1.7},mode:`behind`},{id:`g_kitchen`,room:`kitchen`,trig:{x:22,z:21,r:2.6},mode:`rush`,at:{x:28.2,z:17.6}},{id:`g_study`,room:`study`,trig:{x:57,z:17,r:2.6},mode:`behind`},{id:`g_library`,room:`library`,trig:{x:60,z:30,r:3.2},mode:`appear`,at:{x:67,z:38}},{id:`g_cellar`,room:`cellar`,trig:{x:117,z:35,r:3.2},mode:`rush`,at:{x:110,z:30}},{id:`g_morgue`,room:`morgue`,trig:{x:155,z:36,r:3.2},mode:`behind`},{id:`g_wcorr`,room:`u_wcorr`,trig:{x:25,z:122,r:2.6},mode:`rush`,at:{x:16.8,z:122}},{id:`g_clara`,room:`u_clara`,trig:{x:57,z:114,r:3},mode:`appear`,at:{x:63,z:111.4}},{id:`g_music`,room:`u_music`,trig:{x:57,z:128.6,r:2.4},mode:`behind`},{id:`g_courtyard`,room:`courtyard`,trig:{x:24,z:52,r:3.2},mode:`appear`,at:{x:40,z:50},noBoss:!0}],cp=class{constructor(e){this.game=e,this.cur=null,this.cool=40,this.mats=[],this.root=this._build(),this.root.visible=!1,e.scene.add(this.root)}_build(){let e=Jd({skin:`#dfe8f5`,shirt:`#dfe8f5`,pants:`#dfe8f5`,hair:`#07070b`,scale:.98,gore:!1,mouth:!1,seed:9});this.parts=e.parts;let t=new qr({color:0xcfe0ff,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),n=new qr({color:0,transparent:!0,opacity:0,depthWrite:!1,fog:!1});this.mats=[t,n],e.root.traverse(e=>{e.isMesh&&(e.material=t,e.castShadow=!1,e.receiveShadow=!1)});let r=e.parts;r.head.add(X(.05,.08,.02,n,-.055,.14,.115,!1),X(.05,.08,.02,n,.055,.14,.115,!1),X(.07,.1,.02,n,0,.04,.115,!1)),r.head.add(X(.012,.16,.02,n,-.055,.04,.116,!1),X(.012,.16,.02,n,.055,.04,.116,!1)),r.head.add(X(.26,.5,.06,t,0,-.1,-.1,!1),X(.04,.55,.2,t,-.13,-.08,-.02,!1),X(.04,.55,.2,t,.13,-.08,-.02,!1));let i=new qr({color:328970,transparent:!0,opacity:0,depthWrite:!1});this.mats.push(i);for(let e of r.head.children.slice(-3))e.material=i;return r.hips.add(X(.5,.95,.34,t,0,-.55,0,!1)),this.dress=r.hips.children[r.hips.children.length-1],r.legL&&(r.legL.hp.visible=!1,r.legR.hp.visible=!1),e.root.scale.setScalar(1),e.root}_alpha(e){for(let t of this.mats)t.opacity=e}_pick(){let e=this.game,t=e.player,n=e.flags;if(this.cool>0||e.state!==`playing`||t.dead||e.grab.active||e.ui.modal||e.bossActive)return null;let r=e.world.roomAt(t.x,t.z);if(!r||r.id===`save`)return null;let i=n.ghostsSeen||{};for(let a of sp){if(i[a.id]||a.room!==r.id||a.noBoss&&n.bossTriggered||Math.hypot(t.x-a.trig.x,t.z-a.trig.z)>a.trig.r)continue;let o=!1;for(let n of e.enemies.list)if(!n.dead&&n.state===`chase`&&Math.hypot(n.x-t.x,n.z-t.z)<14){o=!0;break}if(!o)return a}return null}_spawn(e){let t=this.game,n=t.player,r,i;if(e.mode===`behind`){let e=Math.sin(n.camYaw),a=Math.cos(n.camYaw),o=2;for(r=i=null;o>=1.1;o-=.3){let s=n.x-e*o,c=n.z-a*o;if(t.world.los(n.x,n.z,s,c)){r=s,i=c;break}}if(r===null)return!1}else r=e.at.x,i=e.at.z;this.cur={d:e,mode:e.mode,t:0,state:`in`,x:r,z:i,lookT:0,wail:0,scareT:0},this.root.visible=!0,this.root.position.set(r,0,i),this._alpha(0);let a=t.flags;return a.ghostsSeen=a.ghostsSeen||{},a.ghostsSeen[e.id]=!0,t.audio.ghostAppear({x:r,y:1.4,z:i}),!0}update(e){let t=this.game,n=t.player;if(this.cool=Math.max(0,this.cool-e),!this.cur){let e=this._pick();e&&this._spawn(e);return}let r=this.cur,i=this.parts;if(r.t+=e,n.dead||t.grab.active){this._end();return}let a=n.x-r.x,o=n.z-r.z,s=Math.hypot(a,o),c=Math.atan2(r.x-n.x,r.z-n.z),l=Math.abs(cd(n.camYaw,c));if(r.state===`in`||r.state===`wait`){let c=K(r.t/.6,0,1)*(.68+Math.sin(r.t*23)*.06+(Math.random()<.05?-.25:0));if(this._alpha(Math.max(0,c)),this.root.rotation.y=Math.atan2(a,o),this.root.position.set(r.x,.2+Math.sin(r.t*1.7)*.07,r.z),i.head.rotation.z=.28+Math.sin(r.t*1.1)*.05,i.armL.sh.rotation.x=.05,i.armR.sh.rotation.x=.05,r.mode===`appear`){let i=t.world.los(n.x,n.z,r.x,r.z);l<.4&&i&&s<24?r.lookT+=e:r.lookT=Math.max(0,r.lookT-e*.5),(s<4.3||r.lookT>1||r.t>11)&&this._scare()}else r.mode===`rush`?r.t>.9&&(r.state=`rush`,t.audio.ghostWail({x:r.x,y:1.4,z:r.z})):r.mode===`behind`&&(r.t>3.2&&!r.whispered&&(r.whispered=!0,t.audio.ghostAppear({x:r.x,y:1.4,z:r.z})),(r.t>.6&&l<.75||r.t>7)&&this._scare())}else if(r.state===`rush`){let n=s||1;r.x+=a/n*8*e,r.z+=o/n*8*e,r.wail-=e,r.wail<=0&&(r.wail=.28,t.audio.ghostWail({x:r.x,y:1.4,z:r.z})),this._alpha(.72+Math.sin(r.t*40)*.08),this.root.rotation.y=Math.atan2(a,o),this.root.position.set(r.x,.2+Math.sin(r.t*9)*.05,r.z),i.armL.sh.rotation.x=-1.5,i.armR.sh.rotation.x=-1.5,i.head.rotation.z=Math.sin(r.t*18)*.15,s<1.6&&this._scare()}else if(r.state===`scare`){r.scareT+=e;let n=t.camera,i=new V;n.getWorldDirection(i);let a=r.scareT,o=.34;if(a<o){let e=K(a/o,0,1),t=e*e*(3-2*e),s=Math.floor(e*5)/5,c=n.position.x+i.x*1.35,l=n.position.z+i.z*1.35,u=Math.min(1,t*.5+s*.5);this.root.position.set(r.sx+(c-r.sx)*u+(Math.random()-.5)*.05,.1+.1*u,r.sz+(l-r.sz)*u+(Math.random()-.5)*.05),this.root.rotation.y=Math.atan2(n.position.x-this.root.position.x,n.position.z-this.root.position.z),this.parts.armL.sh.rotation.x=-1.7*t,this.parts.armR.sh.rotation.x=-1.7*t,this.parts.head.rotation.z=Math.sin(a*60)*.25*t,this.parts.head.rotation.x=-.5*t,this._alpha(Math.random()<.2?.2:.95)}else r.hit||(r.hit=!0,t.jumpscare.start(`ghost`),t.audio.ghostScream(),t.shake(1.6,1)),this._alpha(0),a>=1.06&&this._end()}}_scare(){let e=this.game,t=this.cur;t&&t.state!==`scare`&&(t.state=`scare`,t.scareT=0,t.hit=!1,t.sx=this.root.position.x,t.sz=this.root.position.z,this.parts.head.rotation.z=0,e.audio.ghostSuck(),e.shake(.4,.4),e.world.setBlackout(1),this.cool=40)}_end(){let e=this.game;this.root.visible=!1,this._alpha(0),this.cur&&this.cur.state===`scare`&&(e.world.setBlackout(0),e.player.dead||e.jumpscare.stop()),this.cur=null}reset(){this.cur&&!this.game.player.dead&&this.game.jumpscare.stop(),this.cur&&this.cur.state===`scare`&&this.game.world.setBlackout(0),this.cur=null,this.root.visible=!1,this._alpha(0),this.cool=40}},$={look:1.4,crack0:1,crack1:6.4,crawl0:2.2,crawl1:6.6,dig0:6.6,dig1:9,burstL:9.2,burstR:11.7,rise0:14,rise1:17,scream0:15.2,scream1:18.4,fuse0:15.6,back0:19.4,end:20.8},lp=15,up=(e,t,n)=>sd(K((n-e)/(t-e),0,1));function dp(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.clearRect(0,0,512,512);let n=7,r=()=>(n=n*16807%0x7fffffff,n/0x7fffffff),i=(e,n,a,o,s,c)=>{let l=e,u=n,d=a;t.beginPath(),t.moveTo(l,u);let f=Math.max(3,Math.floor(o/14));for(let e=0;e<f;e++)d+=(r()-.5)*.8,l+=Math.cos(d)*o/f,u+=Math.sin(d)*o/f,t.lineTo(l,u),c<3&&r()<.28&&i(l,u,d+(r()<.5?-1:1)*(.5+r()*.6),o*.45,s*.6,c+1);t.lineWidth=s,t.strokeStyle=`#050302`,t.lineCap=`round`,t.stroke(),t.lineWidth=s+3,t.strokeStyle=`rgba(40,30,22,0.45)`,t.globalCompositeOperation=`destination-over`,t.stroke(),t.globalCompositeOperation=`source-over`};for(let e=0;e<11;e++)i(256,256,e/11*Math.PI*2+r()*.4,160+r()*90,9+r()*4,0);let a=new ji(e);return a.colorSpace=ze,a}var fp=class{constructor(e){this.game=e,this.active=!1,this.t=0,this.fovAdd=0,this.group=new fn,this.group.visible=!1,e.scene.add(this.group);let t=dp();this.cracks=new W(new io(10,10),new qr({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,opacity:0})),this.cracks.rotation.x=-Math.PI/2,this.cracks.position.y=.03,this.cracks.renderOrder=3,this.hole=new W(new Ii(1,28),new qr({color:328450,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.hole.rotation.x=-Math.PI/2,this.hole.position.y=.035,this.hole.renderOrder=4,this.hole.scale.setScalar(.001),this.group.add(this.cracks,this.hole);let n=e=>{let t=document.createElement(`div`);return t.style.cssText=`position:fixed;left:0;right:0;${e}:0;height:0;background:#000;z-index:20;pointer-events:none;transition:height 1s ease`,document.body.appendChild(t),t};this.barT=n(`top`),this.barB=n(`bottom`),this.armProps=[]}courtyardCleared(){let e=this.game.enemies.list.filter(e=>e.id.startsWith(`z_cyd`));return e.length>0&&e.every(e=>e.dead)}courtyardLeft(){return this.game.enemies.list.filter(e=>e.id.startsWith(`z_cyd`)&&!e.dead).length}start(e=!1){let t=this.game,n=t.player,r=t.enemies.byId.boss;if(this.active||!r)return;this.active=!0,this.t=0,this.skippable=e,this.done={},this.C={x:r.spawnX,z:r.spawnZ},this.boss=r,this.P=r.model.parts,r.state=`dormant`,r.group.visible=!0,r.alerted=!0,r.group.position.set(this.C.x,-6,this.C.z),r.group.rotation.y=Math.PI,r.yaw=Math.PI,r.model.hammer.scale.setScalar(.001),this.group.visible=!0,this.group.position.set(this.C.x,0,this.C.z),this.cracks.material.opacity=0,this.cracks.scale.setScalar(.1),this.hole.scale.setScalar(.001),this.eye0=new V(t.camera.position.x,t.camera.position.y,t.camera.position.z),r.group.updateMatrixWorld(!0);let i=new V,a=new V;this.P.armL.sh.getWorldPosition(i),this.P.armR.sh.getWorldPosition(a),this.sideL=Math.sign(i.x-this.C.x)||-1,this.sideR=-this.sideL,this.shoulderOff={L:Math.abs(i.x-this.C.x),R:Math.abs(a.x-this.C.x)},this._makeArmProps(),this.zs=[],t.enemies.list.filter(e=>e.id.startsWith(`z_cyd`)).forEach((e,t)=>{e._cine=!0,e.group.visible=!0;let n=t%2==0?this.sideL:this.sideR,r=e.x-this.C.x,i=e.z-this.C.z,a=Math.hypot(r,i)||1,o=Math.min(a,8.5+t%3),s=this.C.x+r/a*o,c=this.C.z+i/a*o,l={x:this.C.x+n*(1.5+J(0,.8)),z:this.C.z+J(-1.3,1.5)},u={e,side:n,i:t,sx:s,sz:c,rx:l.x,rz:l.z,x:s,z:c,y:0,vx:0,vy:0,vz:0,mode:`wait`,t0:$.crawl0+t*.37%1.6,spin:[J(-5,5),J(-5,5),J(-5,5)],thrown:!1,landed:!1,fuseAt:$.fuse0+t*.28,fuseFrom:null,scale0:1};e.group.position.set(s,0,c),this.zs.push(u)}),n.invuln=Math.max(n.invuln,3),t.flags.bossTriggered=!0,t.audio.boss=!1,t.audio.setTension(.6),this.barT.style.height=this.barB.style.height=`11vh`,document.body.classList.add(`cine`),this.snd={}}_makeArmProps(){for(let e of this.armProps)this.group.remove(e.g);this.armProps=[];let e=this.P,t=(e,t,n,r)=>{let i=new fn,a=e.clone(!0);a.position.set(0,0,0),a.rotation.set(-Math.PI,0,0),a.rotation.z=0,a.traverse(e=>{e.name===`hammer`&&(e.visible=!1)}),i.scale.setScalar(1.75),i.add(a),i.rotation.y=Math.PI;let o=new fn;o.add(i),o.position.set(t*n,-20,0),this.group.add(o),o.updateMatrixWorld(!0);let s=new In().setFromObject(o),c=s.max.y-s.min.y,l=-1.15*c-(s.min.y+20),u=-.03*c-(s.min.y+20);return o.position.y=l,o.visible=!1,{g:o,arm:a,yHide:l,yShow:u,h:c,side:t,base:t*n}};this.armProps.push(t(e.armL.sh,this.sideL,this.shoulderOff.L,!1)),this.armProps.push(t(e.armR.sh,this.sideR,this.shoulderOff.R,!0))}update(e){if(!this.active)return;let t=this.game,n=t.audio,r=this.C;this.skippable&&t.input&&t.input.pressed&&t.input.pressed(`Space`)&&this.t<$.back0-1&&this._skipTo($.back0-.5),this.t+=e;let i=this.t;t.player.invuln=Math.max(t.player.invuln,1);let a=(e,t,n)=>({x:e,y:t,z:n}),o=i<$.scream1?.12+.35*up($.crack0,$.burstL,i)+.3*up($.rise0,$.rise1,i):0;o>0&&t.shake(o,.22),!this.snd.rumble&&i>.1&&(this.snd.rumble=1,n.rumble(a(r.x,0,r.z),$.burstL+1)),!this.snd.rumble2&&i>$.rise0-.2&&(this.snd.rumble2=1,n.rumble(a(r.x,0,r.z),4.5));let s=up($.crack0,$.crack1,i);this.cracks.material.opacity=K(s*3,0,1),this.cracks.scale.setScalar(.1+.9*s),this.hole.scale.setScalar(.001+1.35*up($.dig0+.4,$.burstL,i));for(let[e,o]of[[1,1],[2,2],[3,3.2],[4,4.4],[5,5.6]])!this.snd[`ck`+e]&&i>o&&(this.snd[`ck`+e]=1,n.crack(a(r.x+J(-1.5,1.5),0,r.z+J(-1.5,1.5))),t.fx.debris(a(r.x+J(-1.2,1.2),.1,r.z+J(-1.2,1.2)),8,4866102));for(let t of this.zs)this._zombie(t,e,i);i>$.dig0&&i<$.burstL&&(this._digT=(this._digT||0)-e,this._digT<=0&&(this._digT=.28,n.dig(a(r.x,0,r.z)),t.fx.puff(a(r.x+J(-1,1),.1,r.z+J(-1,1)),2,1,[.34,.27,.2],1.2,1.1),t.fx.debris(a(r.x+J(-.8,.8),.3,r.z+J(-.8,.8)),4,3813416))),this._arm(0,$.burstL,i,!0),this._arm(1,$.burstR,i,!1),this._boss(i,e),i>=$.back0&&!this.snd.back&&(this.snd.back=1,this.barT.style.height=this.barB.style.height=`0`),i>=$.end&&this.finish()}_skipTo(e){this.t=e-.001;for(let e of this.zs)e.mode=`fused`,e.e.group.visible=!1;this.boss.model.hammer.scale.copy(this.boss.model.hammerBase),this.snd.rumble=this.snd.rumble2=1;for(let e=1;e<=5;e++)this.snd[`ck`+e]=1;this.skipped=!0}_zombie(e,t,n){let r=e.e,i=r.model.parts,a=this.C,o=this.game,s=(e,t,n)=>{r.group.position.set(e,t,n)};if(e.mode===`fused`)return;let c=e.side===this.sideL?$.burstL:$.burstR;if(e.mode===`wait`||e.mode===`crawl`||e.mode===`dig`){if(n<e.t0)e.mode=`wait`;else if(n<$.dig0+e.i%3*.2&&od(e.x,e.z,e.rx,e.rz)>.12){e.mode=`crawl`;let i=e.rx-e.x,a=e.rz-e.z,o=Math.hypot(i,a),s=K(o/Math.max(.5,$.dig0-.4-n),.5,4.2);e.x+=i/o*Math.min(o,s*t),e.z+=a/o*Math.min(o,s*t),r.yaw=Math.atan2(i,a)}else if(e.mode!==`dig`&&n<c){e.mode=`dig`;let t=a.x-e.x,n=a.z-e.z;r.yaw=Math.atan2(t,n)}r.group.rotation.y=r.yaw;let l=n+e.i*.7;r.body.rotation.set(1.28,0,0),r.body.position.y=.2;let u=e.mode===`crawl`;e.mode;let d=Math.sin(l*(u?6:8));e.mode===`wait`?(r.body.rotation.set(-Math.PI/2,0,0),r.body.position.y=.13):(i.armL.sh.rotation.x=u?-2.5+d*.6:-2.2+Math.max(0,d)*1.4,i.armR.sh.rotation.x=u?-2.5-d*.6:-2.2+Math.max(0,-d)*1.4,i.legL.hp.rotation.x=u?d*.5:0,i.legR.hp.rotation.x=u?-d*.5:0,i.head.rotation.x=-.7),s(e.x,0,e.z),n>=c&&!e.thrown&&this._throw(e),u&&Math.random()<t*5&&o.fx.puff({x:e.x,y:.1,z:e.z},1,.6,[.3,.25,.2],.4,.8)}else if(e.mode===`air`)e.vy-=lp*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,r.body.rotation.x+=e.spin[0]*t,r.body.rotation.z+=e.spin[1]*t,r.body.position.y=0,i.armL.sh.rotation.x=-2.8,i.armR.sh.rotation.x=-2.8,i.legL.hp.rotation.x=.8,i.legR.hp.rotation.x=-.8,e.y<=0&&e.vy<0&&(e.y=0,e.mode=`landed`,e.landT=0,o.audio.bodyLand({x:e.x,y:.3,z:e.z}),o.shake(.35,.25),o.fx.puff({x:e.x,y:.1,z:e.z},4,1.4,[.34,.27,.2],.8,1.3),o.fx.blood({x:e.x,y:.2,z:e.z},{x:0,y:1,z:0},6,.8),r.body.rotation.set(-Math.PI/2,0,J(-.5,.5)),r.body.position.y=.13),s(e.x,e.y,e.z);else if(e.mode===`landed`)e.landT+=t,s(e.x,0,e.z),n>=e.fuseAt&&(e.mode=`lift`,e.t1=n,e.fuseFrom=new V(e.x,0,e.z),o.audio.suck({x:e.x,y:.5,z:e.z}));else if(e.mode===`lift`){let i=K((n-e.t1)/1.45,0,1),a=i*i*(3-2*i),c=new V;this.boss.model.hammer.getWorldPosition(c);let l=Math.sin(K(i*1.6,0,1)*Math.PI/2)*2.6*(1-a),u=q(e.fuseFrom.x,c.x,a),d=q(e.fuseFrom.z,c.z,a),f=q(e.fuseFrom.y,c.y,a)+l;r.body.rotation.x+=(3+i*12)*t,r.body.rotation.z+=4*t,r.body.position.y=0;let p=q(1,.35,a);r.group.scale.setScalar(p),s(u,f,d),i>.35&&Math.random()<t*20&&o.fx.blood({x:u,y:f+.5,z:d},{x:c.x-u,y:.2,z:c.z-d},2,.6),i>=1&&(e.mode=`fused`,r.group.visible=!1,r.group.scale.setScalar(1),this.fused=(this.fused||0)+1,o.audio.squelch({x:c.x,y:c.y,z:c.z}),o.shake(.5,.3),o.fx.blood({x:c.x,y:c.y,z:c.z},{x:0,y:1,z:0},14,1))}}_throw(e){let t=this.game,n=e.e;e.thrown=!0,e.mode=`air`,e.y=.4,e.vy=J(11.5,14),e.vx=e.side*J(2.6,4.6),e.vz=J(-1.8,1.2),t.audio.thrown({x:e.x,y:.5,z:e.z}),t.fx.debris({x:e.x,y:.3,z:e.z},10,3813416),n.body.rotation.set(0,0,0)}_arm(e,t,n,r){let i=this.armProps[e],a=this.game,o=a.audio,s=this.C;if(n<t-.05){i.g.visible=!1;return}i.g.visible=!0;let c=up(t,t+.28,n),l=1-K((n-(t+.28))/.6,0,1);i.g.position.y=q(i.yHide,i.yShow,c)+Math.sin((n-t)*40)*.05*l,i.g.position.x=i.base+Math.sin(n*9)*.03,r?i.arm.rotation.z=Math.sin(n*5)*.12:i.arm.rotation.z=Math.sin(n*4.2)*.1,n>$.rise0+.3&&(i.g.position.y=q(i.g.position.y,i.yHide,K((n-$.rise0-.3)/.5,0,1)),n>$.rise0+.9&&(i.g.visible=!1));let u=`burst`+e;if(!this.snd[u]&&n>=t){this.snd[u]=1;let e=s.x+i.base;o.armBurst({x:e,y:.5,z:s.z}),a.shake(1,.7),a.fx.debris({x:e,y:.2,z:s.z},40,3813416),a.fx.puff({x:e,y:.3,z:s.z},6,1.5,[.2,.16,.12],1.2,1.6),a.fx.blood({x:e,y:.4,z:s.z},{x:0,y:1,z:0},10,.7),a.fx.explosion}}_boss(e,t){let n=this.boss,r=this.P,i=this.game,a=i.audio,o=this.C;if(e<$.rise0){n.group.position.y=-6;return}let s=up($.rise0,$.rise1,e);n.group.position.set(o.x,q(-4.7,0,s),o.z),n.group.visible=!0;let c=up($.rise1-.6,$.scream1-.2,e),l=new V;n.group.updateMatrixWorld(!0);let u=(e,t)=>{e.sh.getWorldPosition(l);let n={x:o.x+t*1.05,y:.08,z:o.z-1.05},r=n.y-l.y,i=-(n.z-l.z);return{x:-Math.atan2(i,-r),z:(this.sideL,0)}},d=u(r.armL,this.sideL),f=u(r.armR,this.sideR);r.armL.sh.rotation.x=q(d.x,-.55,c),r.armR.sh.rotation.x=q(f.x,-.6,c),r.armL.sh.rotation.z=q(-.28,-.3,c),r.armR.sh.rotation.z=q(.28,.3,c);let p=Math.sin(K(s,0,1)*Math.PI);r.armL.el.rotation.x=-.25-p*.5,r.armR.el.rotation.x=-.25-p*.5;let m=+(this.t>$.scream0&&this.t<$.scream1),h=up($.scream0,$.scream0+.7,e)*(1-up($.scream1-.6,$.scream1,e));r.spine.rotation.x=q(.3,-.45,h),r.head.rotation.x=q(.15,-.95,h)+Math.sin(e*38)*.03*m,r.hips.position.y=1.02,r.legL.hp.rotation.x=0,r.legR.hp.rotation.x=0,r.legL.kn.rotation.x=0,r.legR.kn.rotation.x=0,this.boss.pose.armP=r.armR.sh.rotation.x,this.boss.pose.armS=r.armL.sh.rotation.x,n.model.core.scale.setScalar(1+Math.sin(e*9)*.15+m*.4),n.model.core2.scale.setScalar(1+Math.cos(e*9)*.15+m*.4),n.model.coreMat.emissiveIntensity=2.2+m*3,!this.snd.scream&&e>=$.scream0&&(this.snd.scream=1,a.bossScream(),i.audio.stinger(!0),i.fx.puff({x:o.x,y:.4,z:o.z},6,2,[.2,.16,.12],1,1.8),i.fx.debris({x:o.x,y:.4,z:o.z},40,3813416)),m&&Math.random()<t*4&&i.fx.puff({x:o.x+J(-2.5,2.5),y:.2,z:o.z+J(-2.5,2.5)},1,1.3,[.2,.16,.12],.6,1.4),m&&i.shake(.8,.2);let g=this.zs.length||1,_=this.fused||0,v=K(_/g,0,1);this._hs=dd(this._hs??.001,.12+.88*v,8,t);let y=_===0?.001:this._hs,b=1+Math.sin(e*30)*.04*(_>0&&_<g);n.model.hammer.scale.set(n.model.hammerBase.x*y*b,n.model.hammerBase.y*y*b,n.model.hammerBase.z*y*b),_>=g&&!this.snd.hdone&&(this.snd.hdone=1,a.hammerForm(pp(n)),i.shake(.9,.5),i.fx.blood(pp(n),{x:0,y:1,z:0},30,1.2))}applyCamera(e){if(!this.active){this.fovAdd=0;return}let t=this.t,n=this.C,r=up(0,$.look,t),i=1-up($.back0,$.end,t),a=Math.min(r,i);if(a<=.001)return;let o=up(.4,4.5,t),s=Math.sin(t*.18)*1.6,c=up($.rise0,$.scream0+.5,t),l=new V(n.x+s*(1-c*.5),q(2.1,1.35,c),n.z-q(7.6,6.4,c)),u=new V().lerpVectors(this.eye0,l,o),d=0;d=q(d,.5,up($.dig0,$.burstL,t)),d=q(d,2.4,up($.burstL-.2,$.burstL+.5,t)),d=q(d,1.6,up($.burstL+1.6,$.burstR-.2,t)),d=q(d,2.6,up($.burstR-.2,$.burstR+.5,t)),d=q(d,1.8,up($.burstR+1.8,$.rise0,t)),d=q(d,2.8,up($.rise0+.8,$.scream0+.9,t)),d=q(d,2.2,up($.scream1-.8,$.back0,t));let f=new V(n.x,d,n.z),p=e.quaternion.clone(),m=e.position.clone();e.position.lerpVectors(m,u,a);let h=new Lt().lookAt(e.position,f,new V(0,1,0)),g=new mt().setFromRotationMatrix(h);e.quaternion.slerpQuaternions(p,g,a),this.fovAdd=(-6*c+6*up($.scream0,$.scream0+1,t)*(1-up($.scream1,$.back0,t)))*a}finish(){if(!this.active)return;let e=this.game,t=this.boss;this.active=!1,this.fovAdd=0,document.body.classList.remove(`cine`),this.barT.style.height=this.barB.style.height=`0`;for(let e of this.zs)e.e.group.visible=!1,e.e.group.scale.setScalar(1);this.group.visible=!1;for(let e of this.armProps)e.g.visible=!1;t.group.position.set(this.C.x,0,this.C.z),t.body.position.y=0,t.body.rotation.x=0,t.model.hammer.scale.copy(t.model.hammerBase),t.model.coreMat.emissiveIntensity=2.2,t.pose.armP=-.5,t.pose.armS=-.4,t.pose.spine=.3,t.state=`chase`,t.alerted=!0,t.cd=1.8,t.recoverT=0,t.stateT=0,e.onBossRisen(),e.audio.boss=!0,e.bossActive=!0,e.setObjective(`boss`),e.flags.bossSeen=!0,e.ui.subtitle(`O Guardião despertou.`,3500)}cancel(){this.active=!1,this.fovAdd=0,document.body.classList.remove(`cine`),this.group.visible=!1,this.barT.style.height=this.barB.style.height=`0`;for(let e of this.armProps)e.g.visible=!1}};function pp(e){let t=new V;return e.model.hammer.getWorldPosition(t),{x:t.x,y:t.y,z:t.z}}var mp={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},hp=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},gp=new os(-1,1,1,-1,0,1),_p=new class extends hr{constructor(){super(),this.setAttribute(`position`,new rr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new rr([0,2,0,0,2,0],2))}},vp=class{constructor(e){this._mesh=new W(_p,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gp)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},yp=class extends hp{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof go?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=po.clone(e.uniforms),this.material=new go({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vp(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},bp=class extends hp{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},xp=class extends hp{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Sp=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new B);this._width=n.width,this._height=n.height,t=new Pt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new yp(mp),this.copyPass.material.blending=0,this.timer=new ms}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}bp!==void 0&&(r instanceof bp?n=!0:r instanceof xp&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new B);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Cp=class extends hp{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},wp={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Tp=class e extends hp{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new B(256,256):new B(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pt(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Pt(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Pt(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=wp;this.highPassUniforms=po.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new go({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=po.clone(mp.uniforms),this.blendMaterial=new go({uniforms:this.copyUniforms,vertexShader:mp.vertexShader,fragmentShader:mp.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new qr,this._fsQuad=new vp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new B(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new go({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new B(.5,.5)},direction:{value:new B(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new go({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Tp.BlurDirectionX=new B(1,0),Tp.BlurDirectionY=new B(0,1);var Ep={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Dp=class extends hp{constructor(){super(),this.isOutputPass=!0,this.uniforms=po.clone(Ep.uniforms),this.material=new _o({name:Ep.name,uniforms:this.uniforms,vertexShader:Ep.vertexShader,fragmentShader:Ep.fragmentShader}),this._fsQuad=new vp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Op=class extends xn{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Fi;e.deleteAttribute(`uv`);let t=new vo({side:1}),n=new vo,r=new as(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new W(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new gi(e,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new W(e,kp(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new W(e,kp(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new W(e,kp(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new W(e,kp(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new W(e,kp(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new W(e,kp(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function kp(e){return new yo({color:0,emissive:0xffffff,emissiveIntensity:e})}var Ap=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.quality=`med`,this.w=innerWidth,this.h=innerHeight;try{let n=new Zs(e);t.environment=n.fromScene(new Op,.04).texture,t.environmentIntensity=.16,n.dispose()}catch{}let r=new Pt(this.w,this.h,{type:g,samples:2});this.composer=new Sp(e,r),this.composer.addPass(new Cp(t,n)),this.bloom=new Tp(new B(this.w,this.h),.14,.5,1.4),this.composer.addPass(this.bloom),this.composer.addPass(new Dp),this.setQuality(this.quality)}setQuality(e){this.quality=e,this.on=e===`high`,this.bloom.enabled=!0,this.bloom.strength=.16,this.setSize(this.w,this.h)}setSize(e,t){this.w=e,this.h=t,this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t)}render(){this.on?this.composer.render():this.renderer.render(this.scene,this.camera)}},jp=`hollow_manor_save_v1`,Mp=`hollow_manor_settings_v1`,Np=`1035`,Pp=e=>document.getElementById(e),Fp=[`Vale Cinzento, 1993.
Onze pessoas desapareceram em três meses.`,`Todos os rastros levam à Mansão Hollow,
abandonada desde a morte da pequena Clara.`,`Você é a agente Lia Duarte, da Divisão Sentinela.
O reforço não chegou.`,`A porta se fechou atrás de você.
A casa já sabe que você está aqui.`],Ip={smg:{mag:30,start:30},magnum:{mag:6,start:6}},Lp=new class{constructor(){this.settings=Object.assign({sens:1,vol:.8,quality:`med`,view:`med`,diff:`normal`,invert:!1},this._loadJSON(Mp)||{}),this.state=`loading`,this.time=0,this.shakeAmt=0,this.shakeDecay=1,this.timers=[],this.flags={},this.stats={kills:0,saves:0,deaths:0,time:0},this.visited=new Set,this.pickups=[],this.interactables=[],this.bossActive=!1,this.godmode=!1,this.lastNotice=-99,this.tension=0,this.titleT=0}_loadJSON(e){try{return JSON.parse(localStorage.getItem(e))}catch{return null}}saveSettings(){try{localStorage.setItem(Mp,JSON.stringify(this.settings))}catch{}}async init(){let e=Pp(`loading-bar`).firstElementChild,t=async t=>{e.style.width=t+`%`,await new Promise(e=>setTimeout(e,30))},n=Pp(`view`);this.renderer=new Bu({canvas:n,antialias:!0,powerPreference:`high-performance`}),this.renderer.outputColorSpace=ze,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.25,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.scene=new xn,this.camera=new ts(68,innerWidth/innerHeight,.08,400),this.scene.add(this.camera),this.fill=new as(0x9aa6c8,9,8,2),this.scene.add(this.fill),this.input=new Mf(n),new URLSearchParams(location.search).has(`test`)&&(this.input.testMode=!0,this.testMode=!0),this.audio=new jf,this.audio.volume=this.settings.vol,await t(10),this.fx=new Af(this.scene),await t(30),this.world=new Df(this.scene,this.fx),await t(60),this.ui=new Uf(this),this.jumpscare=new Xf,this.player=new Lf(this),this.enemies=new Hf(this),this.grab=new op(this),this.ghosts=new cp(this),this.bosscine=new fp(this),this.enemies.spawnAll(),await t(80),this._buildPickups(),this._buildSpecials(),this.applyQuality(),window.addEventListener(`resize`,()=>this._resize()),this._resize(),this._wireInput(),await t(100),this.ui.syncOptions(),Pp(`btn-continue`).disabled=!localStorage.getItem(jp),this.toTitle(!0),Pp(`loading`).style.opacity=`0`,setTimeout(()=>Pp(`loading`).classList.add(`hidden`),900),this.last=performance.now(),requestAnimationFrame(e=>this.loop(e))}_resize(){let e=innerWidth,t=innerHeight;this.renderer.setSize(e,t,!1),this.post&&this.post.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=Pp(`grain`);this._grainDrawn||(n.width=512,n.height=288,this._grainDrawn=!0,this._drawGrain())}_drawGrain(){let e=Pp(`grain`),t=e.getContext(`2d`),n=t.createImageData(e.width,e.height);for(let e=0;e<n.data.length;e+=4){let t=Math.random()*255;n.data[e]=n.data[e+1]=n.data[e+2]=t,n.data[e+3]=255}t.putImageData(n,0,0)}applyQuality(){let e=this.settings.quality,t=window.devicePixelRatio||1;this.renderer.setPixelRatio(e===`low`?1:e===`med`?Math.min(t,1.25):Math.min(t,1.5));let n=this.player.flash,r=e===`low`?512:1024;n.shadow.mapSize.x!==r&&(n.shadow.mapSize.set(r,r),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),this.fx.dust.visible=e!==`low`,this.world.view=Ef[this.settings.view]||Ef.med,this.post||=new Ap(this.renderer,this.scene,this.camera),this.post.setQuality(e),this._resize()}_buildPickups(){for(let e of Xu){let t=gf(e.kind===`key`?e.item===`fuse`?`fuse`:e.item===`crest_key`?`crest`:`key`:e.kind===`weapon`?e.item:e.kind);t.position.set(e.x,e.h+.02,e.z),t.rotation.y=Math.random()*6;let n=this.world.levelRoot[Wu(e.z)];n.add(t);let r=e.kind===`key`||e.kind===`weapon`?0xffd070:e.kind===`herb`?7405440:e.kind===`spray`?8438015:e.kind===`note`?0xffffff:0xffc060,i=new W(new ro(.035,0),new qr({color:r,transparent:!0,opacity:.9,blending:2,depthWrite:!1}));i.position.set(e.x,e.h+.3,e.z),n.add(i);let a=this.world.roomAt(e.x,e.z);this.pickups.push({...e,mesh:t,glint:i,taken:!1,hidden:!!e.revealOn,room:a?a.id:null,phase:Math.random()*6})}}_buildSpecials(){let e=this.world;this.clock=e.byType.clock[0],this.safe=e.byType.safe[0],this.typewriter=e.byType.typewriter[0],this.generator=e.byType.generator[0],this.drawers=e.byType.drawers[0],this.safeOpen=!1,this.drawerDoors=this.drawers.g.userData.doors,this.drawerOpenT=0}_wireInput(){let e=this.input;e.onLockChange=e=>{e||this.state!==`playing`||this.ui.modal||this.testMode||this.player.dead||this.pause()},Pp(`view`).addEventListener(`click`,()=>{this.audio.init(),this.state!==`playing`||this.ui.modal||e.locked||this.testMode||e.lock()}),window.addEventListener(`keydown`,e=>{this.audio.init(),e.repeat||this.state===`playing`&&(this.grab.active&&e.code!==`Escape`?e.code===`KeyE`&&this.grab.press():e.code===`Escape`?this.ui.modal?this.ui.modal===`pause`?this.resume():this.ui.closeModal():this.pause():e.code===`Tab`||e.code===`KeyI`?this.ui.modal===`inventory`?this.ui.closeModal():!this.ui.modal&&!this.player.dead&&this.openInventory():e.code===`KeyM`?this.ui.modal===`map`?this.ui.closeModal():!this.ui.modal&&!this.player.dead&&(this.ui.openMap(),this.freezeForModal()):e.code===`KeyE`&&!this.ui.modal?this.interact():e.code===`KeyH`&&!this.ui.modal?this.quickHeal():e.code===`KeyL`&&!this.ui.modal&&(this.player.flashOn=!this.player.flashOn,this.audio.click()))})}freezeForModal(){this.input.unlock()}openInventory(){this.ui.openInventory(),this.freezeForModal()}onModalClosed(e){this.state===`playing`&&!this.testMode&&this.input.lock()}toTitle(e=!1){this.state=`title`,this.bossActive=!1,this.ui.hideModal(),this.ui.showHUD(!1),this.ui.show(`title`),Pp(`gameover`).classList.add(`hidden`),Pp(`ending`).classList.add(`hidden`),this.ui.fade(!1),this.audio.safe=!1,this.audio.boss=!1,this.audio.setTension(.2),Pp(`btn-continue`).disabled=!localStorage.getItem(jp),this.player.model.root.visible=!1,this.player.flash.intensity=0,this.titleT=0,e||this.input.unlock()}resetWorldState(){this.grab.cancel(),this.ghosts.reset();let e=this.world;for(let t of e.doors)t.open=!1,t.t=0,t.locked=!!t.lock,t.passable=t.kind===`arch`,t.sign=1,t.leaves.forEach(e=>e.pivot.rotation.y=0);for(let t of e.barrels)t.dead=!1,t.hp=25,t.g.visible=!0,t.col.active=!0;for(let t of e.windows)t.broken=!1,t.g.userData.glass&&(t.g.userData.glass.visible=!0);e.powerOn=!1,e.blackout=0,this.generator.g.userData.led&&(this.generator.g.userData.led.material=this.generator.g.userData.led.material.clone(),this.generator.g.userData.led.material.color.set(`#d02a1a`),this.generator.g.userData.led.material.emissive.set(`#d02a1a`));for(let e of this.drawerDoors)e.position.z=.42;this.drawerOpenT=0,this.drawersOpened=!1,this.safeOpen=!1;for(let e of this.pickups)e.taken=!1,e.hidden=!!e.revealOn,e.mesh.visible=!e.hidden,e.glint.visible=!e.hidden;for(let e of this.enemies.list)e.group.parent&&e.group.parent.remove(e.group);this.enemies.list=[],this.enemies.byId={},this.enemies.spawnAll(),this.bosscine.cancel(),this.timers=[],this.flags={},this.visited=new Set,this.bossActive=!1,this.audio.boss=!1,this.enemies.flowT=0}newGame(){this.audio.init();try{localStorage.removeItem(jp)}catch{}this.ui.hideModal(),Pp(`gameover`).classList.add(`hidden`),Pp(`ending`).classList.add(`hidden`),this.resetWorldState();let e=this.player;e.health=100,e.dead=!1,e.items={},e.notes=[],e.weapons={pistol:{owned:!1,mag:0,res:0},shotgun:{owned:!1,mag:0,res:0},smg:{owned:!1,mag:0,res:0},magnum:{owned:!1,mag:0,res:0},knife:{owned:!0,mag:0,res:0}},e.equip=`knife`,e.hotbar=[`knife`,null,null,null,null],e._applyEquip(),e.respawn(40,41,Math.PI),this.stats={kills:0,saves:0,deaths:0,time:0},this.state=`intro`,this.ui.fade(!0,200),this.player.model.root.visible=!0,this.audio.setTension(.3),setTimeout(()=>this.ui.playIntro(Fp,()=>this.beginPlay()),250),this.ui.show(`intro`)}beginPlay(){this.state=`playing`,this.ui.showHUD(!0),this.ui.refreshWeapon(),this.ui.fadeIn(4500),this.ui.setObjective(id.start),this.visited.add(`hall`),this.audio.slamDoor(),this.after(.4,()=>this.shake(.6,.6)),this.after(4,()=>this.ui.subtitle(`A porta está trancada por fora... preciso encontrar outra saída.`,5e3)),this.after(10.5,()=>{this.player.weapons.pistol.owned||this.ui.subtitle(`Só tenho uma faca. A sala de jantar fica à esquerda... talvez haja algo útil.`,5e3)}),this.after(17,()=>{this.world.powerOn||this.ui.subtitle(`A mansão está sem energia... só tenho a lanterna. Deve haver um gerador em algum lugar.`,5500)}),this.testMode||(this.input.lock(),setTimeout(()=>{this.state===`playing`&&!this.input.locked&&!this.ui.modal&&this.pause()},700))}continueGame(){this.audio.init();let e=this._loadJSON(jp);e?(this.ui.hideModal(),Pp(`gameover`).classList.add(`hidden`),Pp(`ending`).classList.add(`hidden`),this.applySave(e),this.state=`playing`,this.ui.showHUD(!0),this.ui.refreshWeapon(),this.ui.fadeIn(2600),this.player.model.root.visible=!0,this.ui.setObjective(this.currentObjective(),!0),this.testMode||(this.input.lock(),setTimeout(()=>{this.state===`playing`&&!this.input.locked&&!this.ui.modal&&this.pause()},700))):this.newGame()}retry(){localStorage.getItem(jp)?this.continueGame():this.newGame()}pause(){this.state!==`playing`||this.ui.modal||(Pp(`pause-objective`).textContent=`Objetivo: `+(this.ui.objText||`—`),this.ui.show(`pause`))}resume(){this.ui.hideModal(),this.testMode||this.input.lock()}saveGame(){let e=this.player,t=this.world,n={v:1,x:e.x,z:e.z,yaw:e.camYaw,health:e.health,equip:e.equip,hotbar:e.hotbar,weapons:e.weapons,items:e.items,notes:e.notes,flags:this.flags,taken:this.pickups.filter(e=>e.taken).map(e=>e.id),doors:t.doors.filter(e=>e.open).map(e=>e.id),unlocked:t.doors.filter(e=>!e.locked&&e.lock).map(e=>e.id),killed:this.enemies.list.filter(e=>e.dead).map(e=>e.id),barrels:t.barrels.map(e=>e.dead),windows:t.windows.map(e=>!!e.broken),visited:[...this.visited],stats:this.stats,safeOpen:this.safeOpen,power:t.powerOn,obj:this.ui.objText};try{return localStorage.setItem(jp,JSON.stringify(n)),!0}catch{return!1}}applySave(e){this.resetWorldState();let t=this.player,n=this.world;t.health=e.health,t.dead=!1,t.items=e.items||{},t.notes=e.notes||[],t.weapons=e.weapons;for(let e of[`knife`,`smg`,`magnum`])t.weapons[e]||(t.weapons[e]={owned:e===`knife`,mag:0,res:0});t.equip=e.equip,t._applyEquip(),t.hotbar=Array.isArray(e.hotbar)&&e.hotbar.length===5?e.hotbar:(()=>{let e=[null,null,null,null,null],n=t=>{let n=e.indexOf(null);n>=0&&(e[n]=t)};return n(`knife`),t.weapons.pistol.owned&&n(`pistol`),t.weapons.shotgun.owned&&n(`shotgun`),t.items.herb&&n(`herb`),t.items.spray&&n(`spray`),e})(),t.respawn(e.x,e.z,e.yaw),this.flags=e.flags||{},this.stats=e.stats||this.stats,this.visited=new Set(e.visited||[]),this.safeOpen=!!e.safeOpen;for(let t of this.pickups)e.taken.includes(t.id)&&(t.taken=!0,t.mesh.visible=!1,t.glint.visible=!1);if((e.killed||[]).includes(`warden`))for(let e of this.pickups)e.revealOn===`warden`&&(e.hidden=!1);for(let t of n.doors)e.unlocked.includes(t.id)&&(t.locked=!1),e.doors.includes(t.id)&&(t.open=!0,t.t=1,t.passable=!0,t.sign=1,this._setDoorPose(t));(e.barrels||[]).forEach((e,t)=>{if(e){let e=n.barrels[t];e.dead=!0,e.g.visible=!1,e.col.active=!1}}),(e.windows||[]).forEach((e,t)=>{e&&n.breakWindow(n.windows[t])}),e.power&&this._powerOnInstant();for(let t of this.enemies.list)e.killed.includes(t.id)?(t.dead=!0,t.state=`dead`,t.group.visible=!0,t.deathT=5,t._setFallen(),t.type===`dog`&&(t.body.rotation.z=Math.PI/2)):t.state===`dormant`&&this._eventDoneFor(t.id)&&(t.group.visible=!0,t.state=`wander`,t.wanderT=2,t.wanderYaw=t.yaw);if(this.flags.drawers){for(let e of this.drawerDoors)e.position.z=1.4;this.drawersOpened=!0}if(this.flags.bossTriggered){let e=this.enemies.byId.boss;e.dead||(e.group.position.set(e.spawnX,0,e.spawnZ),e.group.visible=!0,e.body.position.y=0,e.model.hammer.scale.copy(e.model.hammerBase),e.state=`chase`,e.alerted=!0,this.bossActive=!0,this.audio.boss=!0);for(let e of this.enemies.list)e.id.startsWith(`z_cyd`)&&(e.dead=!0,e.state=`dead`,e._cine=!0,e.group.visible=!1)}if(this.flags.bossDead){let e=n.doorById.gate;e.open=!0,e.t=1,e.passable=!0,this._setDoorPose(e)}e.obj&&(this.ui.objText=e.obj)}_eventDoneFor(e){return e.startsWith(`d_gal`)?!!this.flags.dogs:e===`z_lib3`||e===`z_lib4`?!!this.flags.blackout:e===`warden`?!!this.flags.warden:e.startsWith(`z_dr`)?!!this.flags.drawers:!1}_setDoorPose(e){let t=e.kind===`gate`?1.55:1.7;e.leaves.forEach(n=>{n.pivot.rotation.y=t*e.sign*n.dirSign*(e.axis===`h`?1:-1)})}currentObjective(){let e=this.flags,t=this.player;return e.bossDead?id.escape:e.bossTriggered?id.boss:e.frontOpen?this._courtObjective():t.hasItem(`crest_key`)?id.crest:this.world.powerOn?id.generator:t.hasItem(`fuse`)?id.fuse:e.libOpen?id.library:e.clue?id.key:id.start}_courtObjective(){let e=this.bosscine.courtyardLeft();return e>0?id.clear.replace(`{n}`,e):id.enter}setObjective(e){this.ui.setObjective(id[e],!0)}after(e,t){this.timers.push({t:this.time+e,fn:t})}shake(e,t=.3){this.shakeAmt=Math.max(this.shakeAmt,e),this.shakeDecay=Math.max(.2,t)}useHeal(e){let t=this.player,n=rd[e];t.hasItem(e)?t.health>=t.maxHealth?this.ui.toast(`Saúde já está completa.`):t.heal(n.heal)&&(t.removeItem(e),this.ui.toast(`${n.name} usada.`)):this.ui.toast(`Você não tem ${n.name}.`)}quickHeal(){let e=this.player;e.dead||(e.hasItem(`herb`)&&e.health<e.maxHealth?this.useHeal(`herb`):e.hasItem(`spray`)&&e.health<e.maxHealth?this.useHeal(`spray`):e.health>=e.maxHealth?this.ui.toast(`Saúde já está completa.`):this.ui.toast(`Você não tem itens de cura.`))}damageBarrel(e,t){e.dead||(e.hp-=t,e.hp<=0&&this.explodeBarrel(e))}damageBarrelsNear(e,t,n,r){for(let i of this.world.barrels)!i.dead&&od(i.x,i.z,e,t)<n&&this.damageBarrel(i,r)}explodeBarrel(e){if(e.dead)return;e.dead=!0,e.g.visible=!1,e.col.active=!1;let t={x:e.x,y:.4,z:e.z};this.fx.explosion(t),this.audio.explosion(t),this.fx.decal(e.x,e.z,3),this.shake(1,.8),this.enemies.noise(e.x,e.z,45);let n=5.5,r=this.player,i=od(r.x,r.z,e.x,e.z);i<n&&r.hurt(K(60*(1-i/n)+12,10,65),e.x,e.z,`blast`,2);for(let t of this.enemies.list){if(t.dead||t.state===`dormant`)continue;let r=od(t.x,t.z,e.x,e.z);if(r<n){let n=(t.type===`boss`?110:220)*(1-r/6.5),i={x:(t.x-e.x)/(r||1),y:.3,z:(t.z-e.z)/(r||1)};t.hit(n,`body`,i,{x:t.x,y:1,z:t.z},`blast`),!t.dead&&t.type!==`boss`&&(t.knockX+=i.x*4,t.knockZ+=i.z*4),t.type===`boss`&&(t.bossHurt=(t.bossHurt||0)+n*.6)}}for(let t of this.world.barrels)!t.dead&&od(t.x,t.z,e.x,e.z)<4.2&&this.after(.18+Math.random()*.12,()=>this.damageBarrel(t,999))}onEnemyNotice(e){this.time-this.lastNotice>6&&(this.lastNotice=this.time,this.audio.stinger(e.type===`boss`))}onEnemyKilled(e){if(this.stats.kills++,e.type===`warden`&&(this.flags.wardenDead=!0,this.after(1.4,()=>{for(let e of this.pickups)e.revealOn===`warden`&&(e.hidden=!1);this.audio.stinger(!1),this.ui.subtitle(`O Carrasco caiu. Algo brilha no chão, onde ele estava...`,5e3)})),e.type===`boss`&&this.onBossDead(e),e.id.startsWith(`z_cyd`)&&this.flags.frontOpen&&!this.flags.bossTriggered){let e=this.bosscine.courtyardLeft();this.ui.setObjective(this._courtObjective(),!0),e===0&&this.ui.subtitle(`O pátio está em silêncio... silêncio demais.`,4e3)}}onBossRisen(){this.bossActive=!0}onBossEnraged(){this.ui.subtitle(`O Guardião está furioso!`,3e3);for(let e of[`z_cyd1`,`z_cyd3`]){let t=this.enemies.byId[e];t&&!t.dead&&t.alert()}}spawnBossShockwave(){}onBossDead(e){this.flags.bossDead=!0,this.bossActive=!1,this.audio.boss=!1,this.ui.toast(`O Guardião caiu.`),this.audio.stinger(!0),this.fx.explosion({x:e.x,y:1.5,z:e.z}),this.audio.explosion({x:e.x,y:1,z:e.z}),this.shake(1,1.2),this.setObjective(`escape`),this.after(2.5,()=>{let e=this.world.doorById.gate;e.locked=!1,this.world.openDoor(e,40,70),this.audio.unlock(),this.ui.subtitle(`O portão se abriu. Hora de ir embora.`,4500)})}onPlayerDeath(){this.stats.deaths++,this.audio.boss=!1;let e=document.getElementById(`deathtext`),t=this.player.killer||`zombie`,n=[`zombie`,`brute`,`crawler`,`dog`,`boss`,`warden`].includes(t);this.ui.showHUD(!1),this.ui.fade(!0,1400),this.after(.6,()=>{e&&e.classList.add(`on`)});let r=2.6;n&&this.after(r,()=>{this.state!==`dead`&&(e&&(e.style.transition=`none`,e.classList.remove(`on`)),this.jumpscare.start(t),this.audio.jumpscare(t),this.shake(1,.6))}),this.after(n?4.1:r,()=>{this.jumpscare.stop(),e&&(e.classList.remove(`on`),e.style.transition=``),this.ui.hideModal(),this.ui.show(`gameover`),this.ui.showHUD(!1),this.state=`dead`})}_interactCandidates(){let e=this.player,t=this.world,n=[],r=Math.sin(e.camYaw),i=Math.cos(e.camYaw),a=t=>{let a=t.x-e.x,o=t.z-e.z,s=Math.hypot(a,o);if(s>t.reach)return;let c=s>.01?(a*r+o*i)/s:1;c<.15&&s>.9||(t.d=s-c*.4,n.push(t))};for(let e of this.pickups)e.taken||e.hidden||a({kind:`pickup`,it:e,x:e.x,z:e.z,reach:2.05});for(let e of t.doors)e.kind!==`arch`&&(e.open||a({kind:`door`,door:e,x:e.cx,z:e.cz,reach:e.w>2.5?3.4:2.7}));return a({kind:`clock`,x:this.clock.x,z:this.clock.z+.6,reach:1.9}),a({kind:`safe`,x:this.safe.x,z:this.safe.z+.6,reach:1.9}),a({kind:`typewriter`,x:this.typewriter.x,z:this.typewriter.z+.7,reach:1.9}),a({kind:`generator`,x:this.generator.x,z:this.generator.z+1.1,reach:2}),n.sort((e,t)=>e.d-t.d),n}_describe(e){let t=this.player;switch(e.kind){case`pickup`:{let t=e.it;return t.kind===`note`?`Ler: `+nd[t.note].title:t.kind===`key`||t.kind===`weapon`?`Pegar `+rd[t.item].name:`Pegar `+{ammo_pistol:`Munição de Pistola`,ammo_shotgun:`Cartuchos 12`,ammo_smg:`Munição de SMG`,ammo_magnum:`Munição .44 Magnum`,herb:`Erva Verde`,spray:`Spray Médico`}[t.kind]}case`door`:{let n=e.door;return n.locked&&rd[n.lock]&&t.hasItem(n.lock)?`Usar `+rd[n.lock].name:n.locked&&n.lock===`power`&&this.world.powerOn?`Abrir `+n.name:n.portal?n.locked?`Examinar `+n.name:n.portal.label:n.locked?n.lock===`oneway`?this._onewaySide(n)?`Destrancar a barra`:`Examinar porta`:`Examinar `+(n.kind===`front`?`a porta principal`:n.kind===`gate`?`o portão`:`a porta`):`Abrir `+(n.name?n.name:`porta`)}case`clock`:return`Examinar relógio`;case`safe`:return this.safeOpen?`Cofre aberto`:`Abrir cofre`;case`typewriter`:return`Salvar jogo (máquina de escrever)`;case`generator`:return this.world.powerOn?`Gerador funcionando`:t.hasItem(`fuse`)?`Inserir fusível no gerador`:`Examinar gerador`}return``}_onewaySide(e){let t=this.player;return(e.axis===`h`?t.z>e.cz?1:-1:t.x>e.cx?1:-1)===e.def.side}interact(){if(this.player.dead||this.ui.modal)return;let e=this._interactCandidates();if(!e.length)return;let t=e[0];switch(this.audio.init(),t.kind){case`pickup`:this.pickup(t.it);break;case`door`:this.useDoor(t.door);break;case`clock`:this.ui.subtitle(`Os ponteiros do relógio de pé estão parados: 10:35.`,5e3),this.flags.clock=!0,this.audio.click();break;case`safe`:if(this.safeOpen){this.ui.subtitle(`O cofre está vazio.`);break}this.ui.openKeypad({title:`COFRE DO DR. HOLLOW`,code:Np,onSuccess:()=>this.openSafe()}),this.freezeForModal();break;case`typewriter`:this.useTypewriter();break;case`generator`:this.useGenerator()}}openSafe(){this.safeOpen=!0,this.audio.unlock(),this.player.addItem(`library_key`),this.player.weapons.pistol.res+=8,this.ui.toast(`Você pegou: Chave da Biblioteca`),this.ui.toast(`Munição de pistola +8`),this.audio.keyPickup(),this.ui.refreshWeapon(),this.flags.libOpen=!0,this.setObjective(`library`)}useTypewriter(){this.audio.typewriter(),this.stats.saves++;let e=this.saveGame();this.after(.9,()=>{this.audio.saved(),this.ui.toast(e?`Jogo salvo.`:`Não foi possível salvar.`),Pp(`btn-continue`).disabled=!1})}useGenerator(){let e=this.player;this.world.powerOn?this.ui.subtitle(`O gerador está zumbindo.`):e.hasItem(`fuse`)?(e.removeItem(`fuse`),this.audio.unlock(),this.ui.toast(`Fusível inserido.`),this.after(.7,()=>this.powerOn())):(this.ui.subtitle(`O gerador está desligado. Falta o fusível principal.`,4500),this.audio.doorLocked())}_powerOnInstant(){let e=this.world;e.powerOn=!0,this.audio.setHum(1);let t=this.generator.g.userData.led;t&&(t.material=t.material.clone(),t.material.color.set(`#40ff60`),t.material.emissive.set(`#40ff60`)),e.doorById.b3.locked=!1;for(let t of e.lamps)t.room&&t.room.zone===`basement`&&(t.I*=1)}powerOn(){this._powerOnInstant(),this.audio.powerOn(),this.shake(.5,2),this.world.setBlackout(0),this.setObjective(`generator`),this.ui.toast(`Energia restabelecida.`),this.enemies.noise(this.generator.x,this.generator.z,45),this.flags.power=!0,this.after(2.8,()=>{this.ui.subtitle(`As trancas elétricas foram liberadas... algo despertou no necrotério.`,5e3),this.audio.stinger(!1)})}pickup(e){let t=this.player;switch(e.taken=!0,e.mesh.visible=!1,e.glint.visible=!1,e.kind){case`ammo_pistol`:t.weapons.pistol.res+=e.amount,this.ui.toast(`Munição de pistola +${e.amount}`),this.audio.pickup();break;case`ammo_smg`:t.weapons.smg.res+=e.amount,this.ui.toast(`Munição de SMG +${e.amount}`),this.audio.pickup();break;case`ammo_magnum`:t.weapons.magnum.res+=e.amount,this.ui.toast(`Munição .44 Magnum +${e.amount}`),this.audio.pickup();break;case`ammo_shotgun`:t.weapons.shotgun.res+=e.amount,this.ui.toast(`Cartuchos calibre 12 +${e.amount}`),this.audio.pickup();break;case`herb`:t.addItem(`herb`),this.ui.toast(`Você pegou: Erva Verde`),this.audio.pickup();break;case`spray`:t.addItem(`spray`),this.ui.toast(`Você pegou: Spray Médico`),this.audio.pickup();break;case`weapon`:if(e.item===`pistol`){t.weapons.pistol.owned=!0,t.weapons.pistol.mag=12,t.weapons.pistol.res+=12,t.addToHotbar(`pistol`),this.ui.toast(`Você pegou: Pistola Sentinela (tecla ${t.hotbar.indexOf(`pistol`)+1})`),this.audio.keyPickup(),t.setEquip(`pistol`);break}if(e.item===`smg`||e.item===`magnum`){let n=t.weapons[e.item],r=Ip[e.item];n.owned=!0,n.mag=r.mag,t.addToHotbar(e.item),this.ui.toast(`Você pegou: ${rd[e.item].name} (tecla ${t.hotbar.indexOf(e.item)+1})`),this.audio.keyPickup(),t.setEquip(e.item);break}t.addToHotbar(`shotgun`),t.weapons.shotgun.owned=!0,t.weapons.shotgun.mag=Math.min(6,t.weapons.shotgun.res+3),t.weapons.shotgun.res=Math.max(0,+t.weapons.shotgun.res)+0,this.ui.toast(`Você pegou: Espingarda Calibre 12 (tecla ${t.hotbar.indexOf(`shotgun`)+1})`),this.audio.keyPickup(),t.setEquip(`shotgun`);break;case`key`:t.addItem(e.item),this.ui.toast(`Você pegou: `+rd[e.item].name),this.audio.keyPickup(),e.item===`fuse`&&this.onFusePicked(),e.item===`crest_key`&&this.onCrestPicked();break;case`note`:this.audio.paper(),this.ui.openNote(e.note),this.freezeForModal(),e.note===`kitchen`&&(this.flags.clue=!0,this.setObjective(`key`))}this.ui.refreshWeapon()}onFusePicked(){this.setObjective(`fuse`),this.flags.blackout||(this.flags.blackout=!0,this.after(1,()=>{this.world.setBlackout(1),this.audio.stinger(!0),this.shake(.5,.8),this.ui.subtitle(`As luzes... algo se move entre as estantes.`,4e3),this.after(1,()=>{this.enemies.activate(`z_lib3`,`chase`),this.enemies.activate(`z_lib4`,`chase`)}),this.after(2.8,()=>this.world.setBlackout(0))}))}onCrestPicked(){this.setObjective(`crest`),this.flags.drawers||(this.flags.drawers=!0,this.after(1,()=>{this.audio.stinger(!0),this.ui.subtitle(`As gavetas... estão se abrindo.`,4e3),this.drawersOpened=!0,this.drawerOpenT=0,[`z_dr1`,`z_dr2`,`z_dr3`].forEach((e,t)=>this.after(.8+t*.9,()=>{this.audio.drawer({x:this.enemies.byId[e].x,y:1,z:this.enemies.byId[e].z}),this.enemies.activate(e,`rise`)}));for(let e of[`z_mor1`,`z_mor2`])this.enemies.byId[e].wake();this.enemies.byId.b_mor1.alert()}))}useDoor(e){let t=this.player,n=this.world;if(e.locked){if(e.lock===`oneway`){(e.axis===`h`?t.z>e.cz?1:-1:t.x>e.cx?1:-1)===e.def.side?(e.locked=!1,this.audio.unlock(),this.ui.toast(`Você levantou a barra.`),n.openDoor(e,t.x,t.z),this.audio.doorOpen({x:e.cx,y:1,z:e.cz})):(this.ui.subtitle(e.def.lockMsg),this.audio.doorLocked({x:e.cx,y:1,z:e.cz}));return}if(e.lock===`power`){if(n.powerOn)e.locked=!1;else{this.ui.subtitle(e.def.lockMsg),this.audio.doorLocked({x:e.cx,y:1,z:e.cz});return}}else if(e.lock===`boss`){if(this.flags.bossDead)e.locked=!1;else{this.ui.subtitle(e.def.lockMsg),this.audio.doorLocked({x:e.cx,y:1,z:e.cz});return}}else if(t.hasItem(e.lock))t.removeItem(e.lock),e.locked=!1,this.audio.unlock(),this.ui.toast(`${rd[e.lock].name} usada.`),e.id===`front`&&(this.flags.frontOpen=!0,this.ui.setObjective(this._courtObjective(),!0));else{this.ui.subtitle(e.def.lockMsg||`Está trancada.`),this.audio.doorLocked({x:e.cx,y:1,z:e.cz});return}}e.portal?this.usePortal(e):(n.openDoor(e,t.x,t.z),this.audio.doorOpen({x:e.cx,y:1,z:e.cz}))}usePortal(e){this.goTo(e.portal.to,{x:e.cx,z:e.cz},e.id)}goTo(e,t,n){let[r,i,a]=e;this.audio.doorOpen({x:t.x,y:1,z:t.z}),this.ui.fade(!0,500),this.state=`transition`,this.after(.6,()=>{let e=this.player;e.x=r,e.z=i,e.camYaw=a,e.bodyYaw=a,e.vx=e.vz=0,e.pitch=0,e.elev=0,this.state=`playing`,this.ui.fade(!1,700),this.audio.doorClose({x:r,y:1,z:i}),n===`cellar`&&this.ui.subtitle(`Cheiro de mofo e algo pior...`,3500)})}_checkStairs(){let e=this.player,t=this.world;if(this.state!==`playing`||e.dead||this.grab.active||this.bosscine.active)return;let n=e.z>=92;for(let r of t.stairs)if(!(Math.abs(e.x-r.x)>r.half)){if(!n&&e.z<r.zTop+.45&&e.z>r.zTop-.2&&e.elev>3.7){e.z+=92,e.elev-=Uu,t.setFrame(1),this.flags.upSeen||(this.flags.upSeen=!0,this.ui.subtitle(`O andar de cima... a madeira range como se a casa respirasse.`,4500));return}if(n&&e.z-92>r.zBot-.6&&e.z-92<r.zBot+.3&&e.elev<-4.4+.9){e.z-=92,e.elev+=Uu,t.setFrame(0);return}}}loop(e){requestAnimationFrame(e=>this.loop(e));let t=Math.min(.05,(e-this.last)/1e3);this.last=e,t>0||(t=.016);try{this.manual||this.step(t)}catch(e){console.error(`Erro no loop:`,e),this.errors=(this.errors||0)+1,this.errors<5&&(window.__lastError=String(e&&e.stack||e))}{let e=this.player,t=this.camera.position;this.fill.position.set(e.x+(e.x-t.x)*.25,2.3+e.elev,e.z+(e.z-t.z)*.25)}this.post?this.post.render():this.renderer.render(this.scene,this.camera),this.input.endFrame()}advance(e,t=1/30){let n=Math.max(1,Math.round(e/t));for(let e=0;e<n;e++){try{this.step(t)}catch(e){throw window.__lastError=String(e&&e.stack||e),e}this.input.endFrame()}}step(e){if(this.time+=e,this.timers.length){let e=this.timers.filter(e=>e.t<=this.time);e.length&&(this.timers=this.timers.filter(e=>e.t>this.time),e.forEach(e=>e.fn()))}this.shakeAmt=Math.max(0,this.shakeAmt-e/this.shakeDecay*1.6);let t=this.player,n=this.world;if(this.state===`title`||this.state===`intro`){this._titleCamera(e),n.update(e,this.camera.position,{x:40,z:38},`indoor`),this.fx.update(e,this.camera.position),this.ui.syncAmbientTitle;return}let r=!!this.ui.modal||this.state===`transition`;(this.state===`playing`||this.state===`dead`||this.state===`transition`)&&(!r||this.state===`dead`?this._gameStep(e):n.update(1e-4,this.camera.position,t,`indoor`));let i=t.fwd3;this.audio.setListener({x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z},{x:i.x,z:i.z}),this.audio.ctxPlayer=t,this.audio.occluder=e=>!this.world.los(t.x,t.z,e.x,e.z),this.audio.update(r?0:e,{playerPos:{x:t.x,z:t.z}}),this.fx.update(r?0:e,this.camera.position),this.ui.updateHUD(e),Math.random()<.3&&this._drawGrain()}_gameStep(e){let t=this.player,n=this.world,r=this.input;this.stats.time+=e;let i=(r.locked||this.testMode)&&!this.ui.modal&&this.state===`playing`;!i&&!this.testMode&&!this.ui.modal&&this.state===`playing`&&!t.dead?(this._unlockT=(this._unlockT||0)+e,this._unlockT>.6&&(this._unlockT=0,this.pause())):this._unlockT=0;let a=i?{look:r.takeLook(e),move:r.moveVec(),run:r.run(),aim:r.aim(),fire:r.fireHeld(),reload:r.pressed(`KeyR`),shove:r.pressed(`Space`),equip1:r.pressed(`Digit1`),equip2:r.pressed(`Digit2`),equip3:r.pressed(`Digit3`),equip4:r.pressed(`Digit4`),equip5:r.pressed(`Digit5`)}:{look:null,move:{x:0,z:0},run:!1,aim:!1,fire:!1,reload:!1,shove:!1};if((this.grab.active||this.bosscine.active)&&(a.look=null,a.move={x:0,z:0},a.run=a.aim=a.fire=a.reload=a.shove=!1,a.equip1=a.equip2=a.equip3=a.equip4=a.equip5=!1),this.grab.update(e),this.ghosts.update(e),this.bosscine.update(e),this._checkStairs(),t.update(e,a),n.update(e,this.camera.position,t,`indoor`),this.enemies.update(e),this._updateWorldEvents(e),this._updatePickups(e),this._updateZoneAudio(e),this.state===`playing`&&!this.ui.modal&&!t.dead&&!this.grab.active&&!this.bosscine.active){let e=this._interactCandidates();this.ui.setPrompt(e.length?this._describe(e[0]):null)}else this.ui.setPrompt(null)}_updatePickups(e){let t=this.player,n=this.time;for(let r of this.pickups){if(r.taken)continue;let i=od(r.x,r.z,t.x,t.z)<14&&!r.hidden;if(r.mesh.visible=i,r.glint.visible=i,!i)continue;r.mesh.rotation.y+=e*.8;let a=.8+Math.sin(n*3+r.phase)*.35;r.glint.scale.setScalar(a*1.2),r.glint.rotation.y+=e*2,r.glint.rotation.x+=e*1.3,r.glint.position.y=r.h+.28+Math.sin(n*2+r.phase)*.05}}_updateWorldEvents(e){let t=this.player,n=this.world,r=this.flags,i=n.roomAt(t.x,t.z);if(i&&!this.visited.has(i.id)&&this.visited.add(i.id),this.curRoom=i,!r.dogs&&i&&i.id===`gallery`&&t.x>36&&t.x<44&&t.z>19&&t.z<25&&(r.dogs=!0,n.windows.filter(e=>e.room&&e.room.id===`gallery`&&e.z<18.5).forEach(e=>n.breakWindow(e)),this.audio.glass({x:t.x,y:1.5,z:18}),this.audio.stinger(!0),this.shake(.5,.5),this.after(.15,()=>{this.enemies.activate(`d_gal1`,`chase`),this.enemies.activate(`d_gal2`,`chase`)}),this.ui.subtitle(`Cães! Vieram pelas janelas!`,3500)),!r.warden&&i&&i.id===`u_trophy`&&!t.dead&&!this.grab.active&&!this.bosscine.active){r.warden=!0;let e=this.enemies.byId.warden;this.audio.stinger(!0),this.shake(.5,.7),this.ui.subtitle(`Os troféus tremem... algo enorme está se levantando.`,4200),this.after(.9,()=>{e&&!e.dead&&e.activate(`rise`)})}if(!r.bossTriggered&&i&&i.id===`courtyard`&&t.z>57&&!t.dead&&!this.grab.active&&!this.bosscine.active&&this.bosscine.courtyardCleared()&&this.bosscine.start(!!r.bossSeen),r.bossDead&&i&&i.id===`road`&&!r.ended&&(r.ended=!0,this.endGame()),this.drawersOpened){this.drawerOpenT=Math.min(1,this.drawerOpenT+e*.8);let t=this.drawerOpenT;this.drawerDoors.forEach((e,n)=>{(n%4==1||n%3==0)&&(e.position.z=q(.42,1.1,t*t))})}this.audio.safe=!!(i&&i.safe),this.audio.setZone(i?i.zone:`indoor`);let a=0;for(let e of this.enemies.list)e.dead||e.state===`dormant`||(e.state===`chase`||e.state===`attack`)&&(a=Math.max(a,K(1-od(e.x,e.z,t.x,t.z)/16,0,1)));this.audio.setTension(i&&i.safe?0:Math.max(a,this.bossActive?.8:.12+(i&&i.zone===`basement`?.15:0))),t.health<=30&&!t.dead&&(this._hbT=(this._hbT||0)-e,this._hbT<=0&&(this._hbT=.9,this.audio.heartbeat(.9)))}_updateZoneAudio(){}endGame(){this.state=`ending`,this.audio.ending(),this.audio.setTension(0),this.ui.fade(!0,2500);let e=this.stats,t=Math.floor(e.time/60),n=Math.floor(e.time%60);Pp(`ending-text`).textContent=`O portão se fechou atrás de você. Na estrada, o sol ainda não nasceu, mas a mansão já parece menor. Lia Duarte não olha para trás. Onze nomes ficam na ficha do caso. Hoje, pelo menos, um deles tem um fim.`,Pp(`ending-stats`).innerHTML=`Tempo: ${t}min ${String(n).padStart(2,`0`)}s<br/>Inimigos derrotados: ${e.kills}<br/>Salvamentos: ${e.saves}<br/>Mortes: ${e.deaths}`,this.after(2.6,()=>{this.ui.showHUD(!1),this.ui.hideModal(),this.ui.show(`ending`),this.ui.fade(!1,500)})}_titleCamera(e){this.titleT+=e;let t=this.titleT*.08,n=this.camera;n.position.set(40+Math.sin(t)*3,2.1+Math.sin(t*1.7)*.15,40.5+Math.cos(t*.7)*1.5),n.lookAt(40+Math.sin(t*.5)*2,2,30),n.fov=62,n.updateProjectionMatrix(),this.player.fwd3.set(0,0,-1)}};window.game=Lp,Lp.init().catch(e=>{console.error(e),window.__initError=String(e&&e.stack||e),document.getElementById(`loading`).firstElementChild.textContent=`Erro ao carregar: `+e.message}),window.__TAURI__&&addEventListener(`keydown`,async e=>{if(e.code!==`F11`)return;e.preventDefault();let t=window.__TAURI__.window.getCurrentWindow();await t.setFullscreen(!await t.isFullscreen())});