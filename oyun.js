(()=>{var Oh=0,Hc=1,Bh=2;var ls=1,Hh=2,Xs=3,Xn=0,qt=1,Je=2,Tn=0,Ys=1,cs=2,Gc=3,Vc=4,Gh=5;var us=100,Vh=101,Wh=102,qh=103,Xh=104,Yh=200,$h=201,Zh=202,Kh=203,Wc=204,qc=205,Jh=206,jh=207,Qh=208,ed=209,td=210,id=211,nd=212,sd=213,rd=214,no=0,Ps=1,so=2,Ls=3,ro=4,ao=5,oo=6,lo=7,Xc=0,ad=1,od=2,Pi=0,Yc=1,$c=2,Zc=3,Kc=4,Jc=5,jc=6,Qc=7;var eu=300,wn=301,Yn=302,jr=303,Qr=304,co=1e3,ji=1001,uo=1002,kt=1003,Vo=1004;var tu=1005;var Jt=1006,ld=1007;var An=1008;var pi=1009,iu=1010,nu=1011,$s=1012,Wo=1013,Si=1014,ci=1015,ui=1016,qo=1017,Xo=1018,hs=1020,su=35902,ru=35899,au=1021,ou=1022,Wi=1023,Qi=1026,cn=1027,Yo=1028,$o=1029,$n=1030,Zo=1031;var Ko=1033,ea=33776,ta=33777,ia=33778,na=33779,Jo=35840,jo=35841,Qo=35842,el=35843,tl=36196,il=37492,nl=37496,sl=37488,rl=37489,sa=37490,al=37491,ol=37808,ll=37809,cl=37810,ul=37811,hl=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,vl=37818,xl=37819,yl=37820,_l=37821,bl=36492,Ml=36494,Sl=36495,El=36283,Tl=36284,ra=36285,wl=36286;var Mr=2300,ho=2301,to=2302,Ac=2303,Rc=2400,Cc=2401,Ic=2402;var cd=3200;var Al=0,ud=1,Rn="",xi="srgb",Sr="srgb-linear",Er="linear",_t="srgb";var io=7680;var hd=519,dd=512,fd=513,pd=514,lu=515,md=516,gd=517,cu=518,uu=519,vd=35044,hu=35048;var du="300 es",Ci=2e3,Ns=2001;function kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Df.Float16Array=Float16Array);function zf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xd(){let n=Tr("canvas");return n.style.display="block",n}var Ju={},ks=null;function fu(...n){let e="THREE."+n.shift();ks?ks("log",e,...n):console.log(e,...n)}function yd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=yd(n);let e="THREE."+n.shift();if(ks)ks("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=yd(n);let e="THREE."+n.shift();if(ks)ks("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ii(...n){let e=n.join(" ");e in Ju||(Ju[e]=!0,He(...n))}function _d(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var bd={[no]:no,[so]:oo,[ro]:ro,[Ls]:ao,[Ps]:Ps,[oo]:so,[lo]:lo,[ao]:Ls},en=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ql=Math.PI/180,fo=180/Math.PI;function Zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[e&255]+ii[e>>8&255]+"-"+ii[e>>16&15|64]+ii[e>>24&255]+"-"+ii[t&63|128]+ii[t>>8&255]+"-"+ii[t>>16&255]+ii[t>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Uf(n,e){return(n%e+e)%e}function ec(n,e,t){return(1-t)*n+t*e}function Rl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ff(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Of(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=pu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*v;g<0&&(h=-h,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),b=Math.sin(y);m=Math.sin(m*y)/b,o=Math.sin(o*y)/b,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+v*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+l*d-c*h,e[t+1]=l*p+u*h+c*f-o*d,e[t+2]=c*p+u*d+o*h-l*f,e[t+3]=u*p-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ju.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*u,this.y=i+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new I,ju=new Zt,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],y=s[1],b=s[4],_=s[7],S=s[2],M=s[5],x=s[8];return r[0]=a*v+o*y+l*S,r[3]=a*g+o*b+l*M,r[6]=a*m+o*_+l*x,r[1]=c*v+u*y+f*S,r[4]=c*g+u*b+f*M,r[7]=c*m+u*_+f*x,r[2]=h*v+d*y+p*S,r[5]=h*g+d*b+p*M,r[8]=h*m+d*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=t*f+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=f*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new qe,Qu=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bf(){let n={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rn?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sr]:{primaries:e,whitePoint:i,transfer:Er,toXYZ:Qu,fromXYZ:eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Qu,fromXYZ:eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),n}var ht=Bf();function Sn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gs===void 0&&(gs=Tr("canvas")),gs.width=e.width,gs.height=e.height;let s=gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Sn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sn(t[i]/255)*255):t[i]=Sn(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hf=0,Ds=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nc(s[a].image)):r.push(nc(s[a]))}else r=nc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Gf=0,sc=new I,li=class n extends en{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ji,s=ji,r=Jt,a=An,o=Wi,l=pi,c=n.DEFAULT_ANISOTROPY,u=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Zs(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case co:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case co:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=eu;li.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,_=(d+1)/2,S=(m+1)/2,M=(u+h)/4,x=(f+v)/4,w=(p+g)/4;return b>_&&b>S?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=x/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=w/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends en{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wr=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ke=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,f,h,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,f,h,d,p,v,g)}set(e,t,i,s,r,a,o,l,c,u,f,h,d,p,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,d=l*f,p=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,v=o*f;t[0]=l*u,t[4]=p*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+p,t[10]=h-v*f}else if(e.order==="XZY"){let h=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vf,e,Wf)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Nn.crossVectors(i,gi),Nn.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Nn.crossVectors(i,gi)),Nn.normalize(),Sa.crossVectors(gi,Nn),s[0]=Nn.x,s[4]=Sa.x,s[8]=gi.x,s[1]=Nn.y,s[5]=Sa.y,s[9]=gi.y,s[2]=Nn.z,s[6]=Sa.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],b=i[7],_=i[11],S=i[15],M=s[0],x=s[4],w=s[8],P=s[12],A=s[1],L=s[5],z=s[9],N=s[13],U=s[2],G=s[6],X=s[10],B=s[14],J=s[3],W=s[7],Q=s[11],de=s[15];return r[0]=a*M+o*A+l*U+c*J,r[4]=a*x+o*L+l*G+c*W,r[8]=a*w+o*z+l*X+c*Q,r[12]=a*P+o*N+l*B+c*de,r[1]=u*M+f*A+h*U+d*J,r[5]=u*x+f*L+h*G+d*W,r[9]=u*w+f*z+h*X+d*Q,r[13]=u*P+f*N+h*B+d*de,r[2]=p*M+v*A+g*U+m*J,r[6]=p*x+v*L+g*G+m*W,r[10]=p*w+v*z+g*X+m*Q,r[14]=p*P+v*N+g*B+m*de,r[3]=y*M+b*A+_*U+S*J,r[7]=y*x+b*L+_*G+S*W,r[11]=y*w+b*z+_*X+S*Q,r[15]=y*P+b*N+_*B+S*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],v=e[7],g=e[11],m=e[15],y=l*d-c*h,b=o*d-c*f,_=o*h-l*f,S=a*d-c*u,M=a*h-l*u,x=a*f-o*u;return t*(v*y-g*b+m*_)-i*(p*y-g*S+m*M)+s*(p*b-v*S+m*x)-r*(p*_-v*M+g*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],v=e[13],g=e[14],m=e[15],y=t*o-i*a,b=t*l-s*a,_=t*c-r*a,S=i*l-s*o,M=i*c-r*o,x=s*c-r*l,w=u*v-f*p,P=u*g-h*p,A=u*m-d*p,L=f*g-h*v,z=f*m-d*v,N=h*m-d*g,U=y*N-b*z+_*L+S*A-M*P+x*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return e[0]=(o*N-l*z+c*L)*G,e[1]=(s*z-i*N-r*L)*G,e[2]=(v*x-g*M+m*S)*G,e[3]=(h*M-f*x-d*S)*G,e[4]=(l*A-a*N-c*P)*G,e[5]=(t*N-s*A+r*P)*G,e[6]=(g*_-p*x-m*b)*G,e[7]=(u*x-h*_+d*b)*G,e[8]=(a*z-o*A+c*w)*G,e[9]=(i*A-t*z-r*w)*G,e[10]=(p*M-v*_+m*y)*G,e[11]=(f*_-u*M-d*y)*G,e[12]=(o*P-a*L-l*w)*G,e[13]=(t*L-i*P+s*w)*G,e[14]=(v*b-p*S-g*y)*G,e[15]=(u*S-f*b+h*y)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,v=a*u,g=a*f,m=o*f,y=l*c,b=l*u,_=l*f,S=i.x,M=i.y,x=i.z;return s[0]=(1-(v+m))*S,s[1]=(d+_)*S,s[2]=(p-b)*S,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(h+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+b)*x,s[9]=(g-y)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),l=vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fi.copy(this);let c=1/a,u=1/o,f=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=u,Fi.elements[5]*=u,Fi.elements[6]*=u,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,t.setFromRotationMatrix(Fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Ci,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Ci)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ns)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ci,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Ci)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ns)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vs=new I,Fi=new Ke,Vf=new I(0,0,0),Wf=new I(1,1,1),Nn=new I,Sa=new I,gi=new I,th=new Ke,ih=new Zt,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(th,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qf=0,nh=new I,xs=new Zt,xn=new Ke,Ea=new I,dr=new I,Xf=new I,Yf=new Zt,sh=new I(1,0,0),rh=new I(0,1,0),ah=new I(0,0,1),oh={type:"added"},$f={type:"removed"},ys={type:"childadded",child:null},rc={type:"childremoved",child:null},ac=!0,oc=!0,Ot=class n extends en{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new hi,i=new Zt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new qe}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(sh,e)}rotateY(e){return this.rotateOnAxis(rh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return nh.copy(e).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sh,e)}translateY(e){return this.translateOnAxis(rh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ea.copy(e):Ea.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(dr,Ea,this.up):xn.lookAt(Ea,dr,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(xn),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),ys.child=e,this.dispatchEvent(ys),ys.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($f),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Yf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=e}};Ot.DEFAULT_UP=new I(0,1,0);var it=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new it;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function lc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Uf(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=lc(a,r,e+1/3),this.g=lc(a,r,e),this.b=lc(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=xi){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let i=Md[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return ht.workingToColorSpace(ni.copy(this),e),Math.round(Qe(ni.r*255,0,255))*65536+Math.round(Qe(ni.g*255,0,255))*256+Math.round(Qe(ni.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(ni.copy(this),t);let i=ni.r,s=ni.g,r=ni.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=xi){ht.workingToColorSpace(ni.copy(this),e);let t=ni.r,i=ni.g,s=ni.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Qn),Oi.s===0&&(Oi.h=Qn.h),Qn.s===0&&(Qn.h=Oi.h);let i=ec(Oi.h,Qn.h,t),s=ec(Oi.s,Qn.s,t),r=ec(Oi.l,Qn.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new he;he.NAMES=Md;var Ar=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Un=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new I,yn=new I,cc=new I,_n=new I,_s=new I,bs=new I,lh=new I,uc=new I,hc=new I,dc=new I,fc=new nt,pc=new nt,mc=new nt,Rr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bi.subVectors(e,t),s.cross(Bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Bi.subVectors(s,t),yn.subVectors(i,t),cc.subVectors(e,t);let a=Bi.dot(Bi),o=Bi.dot(yn),l=Bi.dot(cc),c=yn.dot(yn),u=yn.dot(cc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(a,_n.y),l.addScaledVector(o,_n.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(e,t),pc.fromBufferAttribute(e,i),mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fc,r.x),a.addScaledVector(pc,r.y),a.addScaledVector(mc,r.z),a}static isFrontFacing(e,t,i,s){return Bi.subVectors(i,t),yn.subVectors(e,t),Bi.cross(yn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Bi.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,i),bs.subVectors(r,i),uc.subVectors(e,i);let l=_s.dot(uc),c=bs.dot(uc);if(l<=0&&c<=0)return t.copy(i);hc.subVectors(e,s);let u=_s.dot(hc),f=bs.dot(hc);if(u>=0&&f<=u)return t.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(_s,a);dc.subVectors(e,r);let d=_s.dot(dc),p=bs.dot(dc);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(bs,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return lh.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(lh,o);let m=1/(g+v+h);return a=v*m,o=h*m,t.copy(i).addScaledVector(_s,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hi):Hi.fromBufferAttribute(r,a),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fr),wa.subVectors(this.max,fr),Ms.subVectors(e.a,fr),Ss.subVectors(e.b,fr),Es.subVectors(e.c,fr),!gc(Kf,Ms,Ss,Es,wa)))return!1;kn.subVectors(Ss,Ms),Dn.subVectors(Es,Ss),es.subVectors(Ms,Es);let t=[0,-kn.z,kn.y,0,-Dn.z,Dn.y,0,-es.z,es.y,kn.z,0,-kn.x,Dn.z,0,-Dn.x,es.z,0,-es.x,-kn.y,kn.x,0,-Dn.y,Dn.x,0,-es.y,es.x,0];return gc(t,Ms,Ss,Es,wa)?(Aa.crossVectors(kn,Dn),t=[Aa.x,Aa.y,Aa.z],gc(t,Ms,Ss,Es,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bn=[new I,new I,new I,new I,new I,new I,new I,new I],Hi=new I,Ta=new tn,Ms=new I,Ss=new I,Es=new I,kn=new I,Dn=new I,es=new I,fr=new I,wa=new I,Aa=new I,ts=new I,Kf=[1,0,0,0,1,0,0,0,1];function gc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ts.fromArray(n,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vt=new I,Ra=new ee,Jf=0,St=class extends en{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vd,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?pu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ff(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Of(e,this.array)}};var Fs=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Os=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var De=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}},jf=new tn,pr=new I,vc=new I,nn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(vc)),this.expandByPoint(pr.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qf=0,Ri=new Ke,xc=new Ot,Ts=new I,vi=new tn,mr=new tn,Ki=new I,Ca=new I,Ia=new I,lt=class n extends en{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?Os:Fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return xc.lookAt(e),xc.updateMatrix(),this.applyMatrix4(xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,vi.min),Ia.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Ia)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(vi.min,mr.min),Ia.addVectors(vi.max,mr.max),vi.expandByPoint(Ca),vi.expandByPoint(Ia)):(vi.expandByPoint(mr.min),vi.expandByPoint(mr.max))}vi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ki.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ki));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ki.fromBufferAttribute(o,c),l&&(Ts.fromBufferAttribute(e,c),Ki.add(Ts)),s=Math.max(s,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new St(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new I,l[P]=new I;let u=new I,f=new I,h=new I,d=new ee,p=new ee,v=new ee,g=new I,m=new I;function y(P,A,L){c[P]=c[A]=c[L]=1,u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),f.sub(u),h.sub(u),p.sub(d),v.sub(d);let z=1/(p.x*v.y-v.x*p.y);isFinite(z)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(z),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(z),o[P].add(g),o[A].add(g),o[L].add(g),l[P].add(m),l[A].add(m),l[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,A=b.length;P<A;++P){let L=b[P],z=L.start,N=L.count;for(let U=z,G=Math.min(e.count,z+N);U<G;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new I,S=new I,M=new I,x=new I;function w(P){M.fromBufferAttribute(s,P),x.copy(M);let A=o[P];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,A);let z=S.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,z)}for(let P=0,A=i.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,f=new I;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new St(h,u,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=e(h,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new I,ep=new I,tp=new qe,yi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yc.subVectors(i,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tp.getNormalMatrix(e),s=this.coplanarPoint(yc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ip=0,sn=class extends en{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Ys,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=qc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new he().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mn=new I,_c=new I,Pa=new I,La=new I,rs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_c.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),La.copy(this.origin).sub(_c);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pa),o=La.dot(this.direction),l=-La.dot(Pa),c=La.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_c).addScaledVector(Pa,h),d}intersectSphere(e,t){if(e.radius<0)return null;Mn.subVectors(e.center,this.origin);let i=Mn.dot(this.direction),s=Mn.dot(Mn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,g=t.z-a.z,m=i.x-a.x,y=i.y-a.y,b=i.z-a.z,_=Math.abs(l),S=Math.abs(c),M=Math.abs(u),x,w,P,A,L,z,N,U,G,X,B,J;if(_>=S&&_>=M?(P=l,z=f,G=p,J=m,l>=0?(x=c,w=u,A=h,L=d,N=v,U=g,X=y,B=b):(x=u,w=c,A=d,L=h,N=g,U=v,X=b,B=y)):S>=M?(P=c,z=h,G=v,J=y,c>=0?(x=u,w=l,A=d,L=f,N=g,U=p,X=b,B=m):(x=l,w=u,A=f,L=d,N=p,U=g,X=m,B=b)):(P=u,z=d,G=g,J=b,u>=0?(x=l,w=c,A=f,L=h,N=p,U=v,X=m,B=y):(x=c,w=l,A=h,L=f,N=v,U=p,X=y,B=m)),P===0)return null;let W=x/P,Q=w/P,de=1/P,Ee=A-W*z,Xe=L-Q*z,Y=N-W*G,xe=U-Q*G,we=X-W*J,ze=B-Q*J,ye=we*xe-ze*Y,Ue=Ee*ze-Xe*we,Ct=Y*Xe-xe*Ee;if(s){if(ye<0||Ue<0||Ct<0)return null}else if((ye<0||Ue<0||Ct<0)&&(ye>0||Ue>0||Ct>0))return null;let Fe=ye+Ue+Ct;if(Fe===0)return null;let tt=de*(ye*z+Ue*G+Ct*J);return(Fe>0?tt<0:tt>0)?null:this.at(tt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ch=new Ke,is=new rs,Na=new nn,uh=new I,ka=new I,Da=new I,za=new I,hh=new I,dh=new I,fh=new I,Ua=new ee,Fa=new ee,Oa=new ee,bc=new nt,Ba=new nt,ph=new I,Ha=new I,bt=class extends Ot{constructor(e=new lt,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ba.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(bc.fromBufferAttribute(a[c],t),o?Ba.addScaledVector(bc,f):Ba.addScaledVector(bc.sub(i),f))}i.add(Ba)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(Na.containsPoint(is.origin)===!1&&(is.intersectSphere(Na,uh)===null||is.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(ch.copy(r).invert(),is.copy(e.ray).applyMatrix4(ch),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=o.getX(_),x=o.getX(_+1),w=o.getX(_+2);s=Ga(this,m,e,i,c,u,f,M,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);s=Ga(this,a,e,i,c,u,f,y,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=y,S=b;_<S;_+=3){let M=_,x=_+1,w=_+2;s=Ga(this,m,e,i,c,u,f,M,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let y=g,b=g+1,_=g+2;s=Ga(this,a,e,i,c,u,f,y,b,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function np(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Xn,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:n}}function Ga(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ka),n.getVertexAttribute("position",l,Da),n.getVertexAttribute("position",c,za);let u=np(n,e,t,i,ka,Da,za,ph);if(u){let f=new I;Rr.getBarycoord(ph,ka,Da,za,f),s&&(n.getVertexAttribute("uv",o,Ua),n.getVertexAttribute("uv",l,Fa),n.getVertexAttribute("uv",c,Oa),u.uv=new ee().addScaledVector(Ua,f.x).addScaledVector(Fa,f.y).addScaledVector(Oa,f.z)),r&&(n.getVertexAttribute("uv1",o,Ua),n.getVertexAttribute("uv1",l,Fa),n.getVertexAttribute("uv1",c,Oa),u.uv1=new ee().addScaledVector(Ua,f.x).addScaledVector(Fa,f.y).addScaledVector(Oa,f.z)),a&&(n.getVertexAttribute("normal",o,hh),n.getVertexAttribute("normal",l,dh),n.getVertexAttribute("normal",c,fh),u.normal=new I().addScaledVector(hh,f.x).addScaledVector(dh,f.y).addScaledVector(fh,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};Rr.getNormal(ka,Da,za,h.normal),u.face=h,u.barycoord=f}return u}var Cr=class extends li{constructor(e=null,t=1,i=1,s,r,a,o,l,c=kt,u=kt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class extends St{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Ke,mh=new Ke,Va=[],gh=new tn,sp=new Ke,gr=new bt,vr=new nn,di=class extends bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ws),gh.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ws),vr.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),mh.multiplyMatrices(i,ws),gr.matrixWorld=mh,gr.raycast(e,Va);for(let a=0,o=Va.length;a<o;a++){let l=Va[a];l.instanceId=r,l.object=this,t.push(l)}Va.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Cr(new Float32Array(s*this.count),s,this.count,Yo,ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new nn,rp=new ee(.5,.5),Wa=new I,On=class{constructor(e=new yi,t=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,d-u,m-p,S-y).normalize(),s[1].setComponents(c+a,d+u,m+p,S+y).normalize(),s[2].setComponents(c+o,d+f,m+v,S+b).normalize(),s[3].setComponents(c-o,d-f,m-v,S-b).normalize(),i)s[4].setComponents(l,h,g,_).normalize(),s[5].setComponents(c-l,d-h,m-g,S-_).normalize();else if(s[4].setComponents(c-l,d-h,m-g,S-_).normalize(),t===Ci)s[5].setComponents(c+l,d+h,m+g,S+_).normalize();else if(t===Ns)s[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=rp.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Wa.x=s.normal.x>0?e.max.x:e.min.x,Wa.y=s.normal.y>0?e.max.y:e.min.y,Wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=new Ke,vo=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new On),i[s].setFromProjectionMatrix(vh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new On),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var xo=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yo=new I,_o=new I,xh=new Ke,xr=new rs,qa=new nn,Mc=new I,yh=new I,bo=class extends Ot{constructor(e=new lt,t=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)yo.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=yo.distanceTo(_o);e.setAttribute("lineDistance",new De(i,1))}else He("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;xh.copy(s).invert(),xr.copy(e.ray).applyMatrix4(xh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=u.getX(v),y=u.getX(v+1),b=Xa(this,e,xr,l,m,y,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(p-1),g=u.getX(d),m=Xa(this,e,xr,l,v,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=Xa(this,e,xr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Xa(this,e,xr,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xa(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(yo.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),t.distanceSqToSegment(yo,_o,Mc,yh)>i)return;Mc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Mc);if(!(c<e.near||c>e.far))return{distance:c,point:yh.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var _h=new I,bh=new I,Ir=class extends bo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)_h.fromBufferAttribute(t,s),bh.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+_h.distanceTo(bh);e.setAttribute("lineDistance",new De(i,1))}else He("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mh=new Ke,Pc=new rs,Ya=new nn,$a=new I,Gi=class extends Ot{constructor(e=new lt,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Mh.copy(s).invert(),Pc.copy(e.ray).applyMatrix4(Mh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,v=d;p<v;p++){let g=c.getX(p);$a.fromBufferAttribute(f,g),Sh($a,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,v=d;p<v;p++)$a.fromBufferAttribute(f,p),Sh($a,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sh(n,e,t,i,s,r,a){let o=Pc.distanceSqToPoint(n);if(o<t){let l=new I;Pc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pr=class extends li{constructor(e=[],t=wn,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lr=class extends li{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends li{constructor(e,t,i=Si,s,r,a,o=kt,l=kt,c,u=Qi,f=1){if(u!==Qi&&u!==cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nr=class extends Vi{constructor(e,t=Si,i=wn,s,r,a=kt,o=kt,l,c=Qi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class n extends lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(f,2));function p(v,g,m,y,b,_,S,M,x,w,P){let A=_/x,L=S/w,z=_/2,N=S/2,U=M/2,G=x+1,X=w+1,B=0,J=0,W=new I;for(let Q=0;Q<X;Q++){let de=Q*L-N;for(let Ee=0;Ee<G;Ee++){let Xe=Ee*A-z;W[v]=Xe*y,W[g]=de*b,W[m]=U,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=M>0?1:-1,u.push(W.x,W.y,W.z),f.push(Ee/x),f.push(1-Q/w),B+=1}}for(let Q=0;Q<w;Q++)for(let de=0;de<x;de++){let Ee=h+de+G*Q,Xe=h+de+G*(Q+1),Y=h+(de+1)+G*(Q+1),xe=h+(de+1)+G*Q;l.push(Ee,Xe,xe),l.push(Xe,Y,xe),J+=6}o.addGroup(d,J,P),d+=J,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _i=class n extends lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,v=[],g=i/2,m=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(d,2));function y(){let _=new I,S=new I,M=0,x=(t-e)/i;for(let w=0;w<=r;w++){let P=[],A=w/r,L=A*(t-e)+e;for(let z=0;z<=s;z++){let N=z/s,U=N*l+o,G=Math.sin(U),X=Math.cos(U);S.x=L*G,S.y=-A*i+g,S.z=L*X,f.push(S.x,S.y,S.z),_.set(G,x,X).normalize(),h.push(_.x,_.y,_.z),d.push(N,1-A),P.push(p++)}v.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let A=v[P][w],L=v[P+1][w],z=v[P+1][w+1],N=v[P][w+1];(e>0||P!==0)&&(u.push(A,L,N),M+=3),(t>0||P!==r-1)&&(u.push(L,z,N),M+=3)}c.addGroup(m,M,0),m+=M}function b(_){let S=p,M=new ee,x=new I,w=0,P=_===!0?e:t,A=_===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let z=0;z<=s;z++){let U=z/s*l+o,G=Math.cos(U),X=Math.sin(U);x.x=P*X,x.y=g*A,x.z=P*G,f.push(x.x,x.y,x.z),h.push(0,A,0),M.x=G*.5+.5,M.y=X*.5*A+.5,d.push(M.x,M.y),p++}for(let z=0;z<s;z++){let N=S+z,U=L+z;_===!0?u.push(U,U+1,N):u.push(U+1,U,N),w+=3}c.addGroup(m,w,_===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class n extends _i{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},So=class n extends lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new I,_=new I,S=new I;for(let M=0;M<t.length;M+=3)d(t[M+0],b),d(t[M+1],_),d(t[M+2],S),l(b,_,S,y)}function l(y,b,_,S){let M=S+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let P=y.clone().lerp(_,w/M),A=b.clone().lerp(_,w/M),L=M-w;for(let z=0;z<=L;z++)z===0&&w===M?x[w][z]=P:x[w][z]=P.clone().lerp(A,z/L)}for(let w=0;w<M;w++)for(let P=0;P<2*(M-w)-1;P++){let A=Math.floor(P/2);P%2===0?(h(x[w][A+1]),h(x[w+1][A]),h(x[w][A])):(h(x[w][A+1]),h(x[w+1][A+1]),h(x[w+1][A]))}}function c(y){let b=new I;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let y=new I;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(_,1-S)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],S=a[y+4],M=Math.max(b,_,S),x=Math.min(b,_,S);M>.9&&x<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function p(){let y=new I,b=new I,_=new I,S=new I,M=new ee,x=new ee,w=new ee;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),_.set(r[P+6],r[P+7],r[P+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),S.copy(y).add(b).add(_).divideScalar(3);let L=g(S);v(M,A+0,y,L),v(x,A+2,b,L),v(w,A+4,_,L)}}function v(y,b,_,S){S<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new Ke;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Bs=class extends bi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eo=class extends Bs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Eh=new I,Th=new I,Sc=new mu,Ec=new mu,Tc=new mu,Hs=class extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Th.subVectors(s[0],s[1]).add(s[0]),c=Th);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Eh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),Sc.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,v,g),Ec.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,v,g),Tc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(Sc.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Ec.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Tc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Sc.calc(l),Ec.calc(l),Tc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ap(n,e){let t=1-n;return t*t*e}function op(n,e){return 2*(1-n)*n*e}function lp(n,e){return n*n*e}function _r(n,e,t,i){return ap(n,e)+op(n,t)+lp(n,i)}function cp(n,e){let t=1-n;return t*t*t*e}function up(n,e){let t=1-n;return 3*t*t*n*e}function hp(n,e){return 3*(1-n)*n*n*e}function dp(n,e){return n*n*n*e}function br(n,e,t,i,s){return cp(n,e)+up(n,t)+hp(n,i)+dp(n,s)}var zr=class extends bi{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(br(e,s.x,r.x,a.x,o.x),br(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends bi{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(br(e,s.x,r.x,a.x,o.x),br(e,s.y,r.y,a.y,o.y),br(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ur=class extends bi{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends bi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fr=class extends bi{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends bi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(_r(e,s.x,r.x,a.x),_r(e,s.y,r.y,a.y),_r(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(wh(o,l.x,c.x,u.x,f.x),wh(o,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Hs,CubicBezierCurve:zr,CubicBezierCurve3:To,EllipseCurve:Bs,LineCurve:Ur,LineCurve3:wo,QuadraticBezierCurve:Fr,QuadraticBezierCurve3:Ao,SplineCurve:Or}),Ro=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bn=class extends Ro{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ur(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Fr(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new zr(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Or(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Bs(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gs=class extends Bn{constructor(e){super(e),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Bn().fromJSON(s))}return this}};function fp(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Sd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=xp(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let u=o,f=l;for(let h=t;h<s;h+=t){let d=n[h],p=n[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Br(r,a,t,o,l,c,0),a}function Sd(n,e,t,i,s){let r;if(s===Cp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ah(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ah(a/i|0,n[a],n[a+1],r);return r&&Vs(r,r.next)&&(Gr(r),r=r.next),r}function as(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vs(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Gr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Br(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Sp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mp(n,i,s,r):pp(n)){e.push(l.i,n.i,c.i),Gr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=gp(as(n),e),Br(n,e,t,i,s,r,2)):a===2&&vp(n,e,t,i,s,r):Br(as(n),e,t,i,s,r,1);break}}}function pp(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&yr(s,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mp(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),v=Math.max(o,l,c),g=Math.max(u,f,h),m=Nc(d,p,e,t,i),y=Nc(v,g,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=m&&_&&_.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&yr(o,u,l,f,c,h,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&yr(o,u,l,f,c,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&yr(o,u,l,f,c,h,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&yr(o,u,l,f,c,h,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gp(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Vs(i,s)&&Td(i,t,t.next,s)&&Hr(i,s)&&Hr(s,i)&&(e.push(i.i,t.i,s.i),Gr(t),Gr(t.next),t=n=s),t=t.next}while(t!==n);return as(t)}function vp(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wp(a,o)){let l=wd(a,o);a=as(a,a.next),l=as(l,l.next),Br(a,e,t,i,s,r,0),Br(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xp(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Sd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Tp(c))}s.sort(yp);for(let r=0;r<s.length;r++)t=_p(s[r],t);return t}function yp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function _p(n,e){let t=bp(n,e);if(!t)return e;let i=wd(t,n);return as(i,i.next),as(t,t.next)}function bp(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Vs(n,t))return t;do{if(Vs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ed(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Hr(t,n)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Mp(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Mp(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Sp(n,e,t,i){let s=n;do s.z===0&&(s.z=Nc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ep(s)}function Ep(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Nc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Tp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ed(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function yr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Ed(n,e,t,i,s,r,a,o)}function wp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Ap(n,e)&&(Hr(n,e)&&Hr(e,n)&&Rp(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Vs(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vs(n,e){return n.x===e.x&&n.y===e.y}function Td(n,e,t,i){let s=Ka(Nt(n,e,t)),r=Ka(Nt(n,e,i)),a=Ka(Nt(t,i,n)),o=Ka(Nt(t,i,e));return!!(s!==r&&a!==o||s===0&&Za(n,t,e)||r===0&&Za(n,i,e)||a===0&&Za(t,n,i)||o===0&&Za(t,e,i))}function Za(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ka(n){return n>0?1:n<0?-1:0}function Ap(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Td(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hr(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function Rp(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wd(n,e){let t=kc(n.i,n.x,n.y),i=kc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ah(n,e,t,i){let s=kc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Gr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Dc=class{static triangulate(e,t,i=2){return fp(e,t,i)}},ss=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Rh(e),Ch(i,e);let a=e.length;t.forEach(Rh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ch(i,t[l]);let o=Dc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Rh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ch(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Vr=class n extends lt{constructor(e=new Gs([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ip,b,_=!1,S,M,x,w;if(m){b=m.getSpacedPoints(u),_=!0,h=!1;let j=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,j),M=new I,x=new I,w=new I}h||(g=0,d=0,p=0,v=0);let P=o.extractPoints(c),A=P.shape,L=P.holes;!ss.isClockWise(A)&&(A=A.reverse());for(let j=0,ce=L.length;j<ce;j++){let ae=L[j];ss.isClockWise(ae)&&(L[j]=ae.reverse())}function N(j){let ae=10000000000000001e-36,Te=j[0];for(let ge=1;ge<=j.length;ge++){let Ye=ge%j.length,Ne=j[Ye],st=Ne.x-Te.x,ct=Ne.y-Te.y,gt=st*st+ct*ct,D=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Te.x),Math.abs(Te.y)),Ht=ae*D*D;if(gt<=Ht){j.splice(Ye,1),ge--;continue}Te=Ne}}N(A),L.forEach(N);let U=L.length,G=A;for(let j=0;j<U;j++){let ce=L[j];A=A.concat(ce)}function X(j,ce,ae){return ce||Be("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ce,ae)}let B=A.length;function J(j,ce,ae){let Te,ge,Ye,Ne=j.x-ce.x,st=j.y-ce.y,ct=ae.x-j.x,gt=ae.y-j.y,D=Ne*Ne+st*st,Ht=Ne*gt-st*ct;if(Math.abs(Ht)>Number.EPSILON){let rt=Math.sqrt(D),Et=Math.sqrt(ct*ct+gt*gt),oe=ce.x-st/rt,Dt=ce.y+Ne/rt,Oe=ae.x-gt/Et,We=ae.y+ct/Et,R=((Oe-oe)*gt-(We-Dt)*ct)/(Ne*gt-st*ct);Te=oe+Ne*R-j.x,ge=Dt+st*R-j.y;let E=Te*Te+ge*ge;if(E<=2)return new ee(Te,ge);Ye=Math.sqrt(E/2)}else{let rt=!1;Ne>Number.EPSILON?ct>Number.EPSILON&&(rt=!0):Ne<-Number.EPSILON?ct<-Number.EPSILON&&(rt=!0):Math.sign(st)===Math.sign(gt)&&(rt=!0),rt?(Te=-st,ge=Ne,Ye=Math.sqrt(D)):(Te=Ne,ge=st,Ye=Math.sqrt(D/2))}return new ee(Te/Ye,ge/Ye)}let W=[];for(let j=0,ce=G.length,ae=ce-1,Te=j+1;j<ce;j++,ae++,Te++)ae===ce&&(ae=0),Te===ce&&(Te=0),W[j]=J(G[j],G[ae],G[Te]);let Q=[],de,Ee=W.concat();for(let j=0,ce=U;j<ce;j++){let ae=L[j];de=[];for(let Te=0,ge=ae.length,Ye=ge-1,Ne=Te+1;Te<ge;Te++,Ye++,Ne++)Ye===ge&&(Ye=0),Ne===ge&&(Ne=0),de[Te]=J(ae[Te],ae[Ye],ae[Ne]);Q.push(de),Ee=Ee.concat(de)}let Xe;if(g===0)Xe=ss.triangulateShape(G,L);else{let j=[],ce=[];for(let ae=0;ae<g;ae++){let Te=ae/g,ge=d*Math.cos(Te*Math.PI/2),Ye=p*Math.sin(Te*Math.PI/2)+v;for(let Ne=0,st=G.length;Ne<st;Ne++){let ct=X(G[Ne],W[Ne],Ye);Ue(ct.x,ct.y,-ge),Te===0&&j.push(ct)}for(let Ne=0,st=U;Ne<st;Ne++){let ct=L[Ne];de=Q[Ne];let gt=[];for(let D=0,Ht=ct.length;D<Ht;D++){let rt=X(ct[D],de[D],Ye);Ue(rt.x,rt.y,-ge),Te===0&&gt.push(rt)}Te===0&&ce.push(gt)}}Xe=ss.triangulateShape(j,ce)}let Y=Xe.length,xe=p+v;for(let j=0;j<B;j++){let ce=h?X(A[j],Ee[j],xe):A[j];_?(x.copy(S.normals[0]).multiplyScalar(ce.x),M.copy(S.binormals[0]).multiplyScalar(ce.y),w.copy(b[0]).add(x).add(M),Ue(w.x,w.y,w.z)):Ue(ce.x,ce.y,0)}for(let j=1;j<=u;j++)for(let ce=0;ce<B;ce++){let ae=h?X(A[ce],Ee[ce],xe):A[ce];_?(x.copy(S.normals[j]).multiplyScalar(ae.x),M.copy(S.binormals[j]).multiplyScalar(ae.y),w.copy(b[j]).add(x).add(M),Ue(w.x,w.y,w.z)):Ue(ae.x,ae.y,f/u*j)}for(let j=g-1;j>=0;j--){let ce=j/g,ae=d*Math.cos(ce*Math.PI/2),Te=p*Math.sin(ce*Math.PI/2)+v;for(let ge=0,Ye=G.length;ge<Ye;ge++){let Ne=X(G[ge],W[ge],Te);Ue(Ne.x,Ne.y,f+ae)}for(let ge=0,Ye=L.length;ge<Ye;ge++){let Ne=L[ge];de=Q[ge];for(let st=0,ct=Ne.length;st<ct;st++){let gt=X(Ne[st],de[st],Te);_?Ue(gt.x,gt.y+b[u-1].y,b[u-1].x+ae):Ue(gt.x,gt.y,f+ae)}}}we(),ze();function we(){let j=s.length/3;if(h){let ce=0,ae=B*ce;for(let Te=0;Te<Y;Te++){let ge=Xe[Te];Ct(ge[2]+ae,ge[1]+ae,ge[0]+ae)}ce=u+g*2,ae=B*ce;for(let Te=0;Te<Y;Te++){let ge=Xe[Te];Ct(ge[0]+ae,ge[1]+ae,ge[2]+ae)}}else{for(let ce=0;ce<Y;ce++){let ae=Xe[ce];Ct(ae[2],ae[1],ae[0])}for(let ce=0;ce<Y;ce++){let ae=Xe[ce];Ct(ae[0]+B*u,ae[1]+B*u,ae[2]+B*u)}}i.addGroup(j,s.length/3-j,0)}function ze(){let j=s.length/3,ce=0;ye(G,ce),ce+=G.length;for(let ae=0,Te=L.length;ae<Te;ae++){let ge=L[ae];ye(ge,ce),ce+=ge.length}i.addGroup(j,s.length/3-j,1)}function ye(j,ce){let ae=j.length;for(;--ae>=0;){let Te=ae,ge=ae-1;ge<0&&(ge=j.length-1);for(let Ye=0,Ne=u+g*2;Ye<Ne;Ye++){let st=B*Ye,ct=B*(Ye+1),gt=ce+Te+st,D=ce+ge+st,Ht=ce+ge+ct,rt=ce+Te+ct;Fe(gt,D,Ht,rt)}}}function Ue(j,ce,ae){l.push(j),l.push(ce),l.push(ae)}function Ct(j,ce,ae){tt(j),tt(ce),tt(ae);let Te=s.length/3,ge=y.generateTopUV(i,s,Te-3,Te-2,Te-1);pt(ge[0]),pt(ge[1]),pt(ge[2])}function Fe(j,ce,ae,Te){tt(j),tt(ce),tt(Te),tt(ce),tt(ae),tt(Te);let ge=s.length/3,Ye=y.generateSideWallUV(i,s,ge-6,ge-3,ge-2,ge-1);pt(Ye[0]),pt(Ye[1]),pt(Ye[3]),pt(Ye[1]),pt(Ye[2]),pt(Ye[3])}function tt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function pt(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Pp(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lc[s.type]().fromJSON(s)),new n(i,e.options)}},Ip={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-f),new ee(h,1-p),new ee(v,1-m)]:[new ee(o,1-l),new ee(u,1-f),new ee(d,1-p),new ee(g,1-m)]}};function Pp(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wr=class n extends So{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},an=class n extends lt{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,f=new I,h=new ee,d=new I,p=new I,v=new I,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=t;y++){let b=i+y*u*s,_=Math.sin(b),S=Math.cos(b);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*_,f.y=e[M].y,f.z=e[M].x*S,a.push(f.x,f.y,f.z),h.x=y/t,h.y=M/(e.length-1),o.push(h.x,h.y);let x=l[3*M+0]*_,w=l[3*M+1],P=l[3*M+0]*S;c.push(x,w,P)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let _=b+y*e.length,S=_,M=_+e.length,x=_+e.length+1,w=_+1;r.push(S,M,w),r.push(x,w,M)}this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("uv",new De(o,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var wt=class n extends lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],p=[],v=[],g=[];for(let m=0;m<u;m++){let y=m*h-a;for(let b=0;b<c;b++){let _=b*f-r;p.push(_,-y,0),v.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let b=y+c*m,_=y+c*(m+1),S=y+1+c*(m+1),M=y+1+c*m;d.push(b,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},qr=class n extends lt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],f=e,h=(t-e)/s,d=new I,p=new ee;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let v=0;v<s;v++){let g=v*(i+1);for(let m=0;m<i;m++){let y=m+g,b=y,_=y+i+1,S=y+i+2,M=y+1;o.push(b,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var on=class n extends lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new I,h=new I,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let y=[],b=m/i,_=a+b*o,S=e*Math.cos(_),M=Math.sqrt(e*e-S*S),x=0;m===0&&a===0?x=.5/t:m===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let P=w/t,A=s+P*r;f.x=-M*Math.cos(A),f.y=S,f.z=M*Math.sin(A),p.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(P+x,1-b),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let b=u[m][y+1],_=u[m][y],S=u[m+1][y],M=u[m+1][y+1];(m!==0||a>0)&&d.push(b,_,M),(m!==i-1||l<Math.PI)&&d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new De(p,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ln=class n extends lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new I,d=new I,p=new I;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,_=(s+1)*v+g;l.push(m,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ih(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ih(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ri(n){let e={};for(let t=0;t<n.length;t++){let i=ds(n[t]);for(let s in i)e[s]=i[s]}return e}function Ih(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Ad={clone:ds,merge:ri},Np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Np,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends En{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Io=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ja(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gn=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,o=2*t-i;break;case Ic:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=e,l=2*i-t;break;case Ic:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,y=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,b=(-1-d)*g+(1.5+d)*v+.5*p,_=d*g-d*v;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+y*a[c+S]+b*a[l+S]+_*a[f+S];return r}},No=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ko=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Do=class extends Gn{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(s-t),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*h+p*2,y=f[m],b=f[m+1],_=e*h+p*2,S=u[_],M=u[_+1],x=zp(i,t,y,S,s);r[p]=Rd(x,v,b,M,g)}return r}};function Rd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Rd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Dp(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ja(e.settings)&&(i.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Do(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break;case Ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ja(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ja(this.settings)&&(Lh(this.settings.inTangents,e),Lh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===to,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let v=t[f+p];if(v!==t[h+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=ho;var Vn=class extends Mi{constructor(e,t,i){super(e,t,i)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Mr;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Mi{constructor(e,t,i,s){super(e,t,i,s)}};zo.prototype.ValueTypeName="color";var Uo=class extends Mi{constructor(e,t,i,s){super(e,t,i,s)}};Uo.prototype.ValueTypeName="number";var Fo=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Zt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xr=class extends Mi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};Xr.prototype.ValueTypeName="quaternion";Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Mi{constructor(e,t,i){super(e,t,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Mr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Mi{constructor(e,t,i,s){super(e,t,i,s)}};Oo.prototype.ValueTypeName="vector";var Bo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new Bo,Ho=class{constructor(e){this.manager=e!==void 0?e:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ws=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yr=class extends Ws{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wc=new Ke,Nh=new I,kh=new I,$r=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(wc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ns||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ja=new I,Qa=new Zt,Ji=new I,Zr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ja,Qa,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zn=new I,Dh=new ee,zh=new ee,Kt=class extends Zr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(Ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,zh),t.subVectors(zh,Dh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ql*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zc=class extends $r{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0}},qn=class extends Ws{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},os=class extends Zr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends $r{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Ws{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rs=-90,Cs=1,qs=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Rs,Cs,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Rs,Cs,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Rs,Cs,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Rs,Cs,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Rs,Cs,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Go=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",Up=new RegExp("["+vu+"]","g"),xu="[^"+vu+"]",Fp="[^"+vu.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",xu),Bp=/(WCOD+)?/.source.replace("WCOD",Fp),Hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),Gp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),Vp=new RegExp("^"+Op+Bp+Hp+Gp+"$"),Wp=["material","materials","bones","map"],eo=["__proto__","constructor","prototype"],Fc=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(e){let t=Vp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(eo.includes(i)||eo.includes(t.objectIndex)||eo.includes(s)||eo.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Fc;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ly=new Float32Array(1);var Uh=new Ke,Jr=class{constructor(e,t,i=0,s=1/0){this.ray=new rs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uh),this}intersectObject(e,t=!0,i=[]){return Oc(e,this,i,t),i.sort(Fh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Oc(e[s],this,i,t);return i.sort(Fh),i}};function Fh(n,e){return n.distance-e.distance}function Oc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Oc(r[a],e,t,!0)}}var Bc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function yu(n,e,t,i){let s=qp(i);switch(t){case au:return n*e;case Yo:return n*e/s.components*s.byteLength;case $o:return n*e/s.components*s.byteLength;case $n:return n*e*2/s.components*s.byteLength;case Zo:return n*e*2/s.components*s.byteLength;case ou:return n*e*3/s.components*s.byteLength;case Wi:return n*e*4/s.components*s.byteLength;case Ko:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jo:case el:return Math.max(n,16)*Math.max(e,8)/4;case Jo:case Qo:return Math.max(n,8)*Math.max(e,8)/2;case tl:case il:case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case sa:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case El:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ra:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qp(n){switch(n){case pi:case iu:return{byteLength:1,components:1};case $s:case nu:case ui:return{byteLength:2,components:1};case qo:case Xo:return{byteLength:2,components:4};case Si:case Wo:case ci:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qp(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let f=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let v=h[d],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];n.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,Jm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,jm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,S0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,yg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:em,alphahash_pars_fragment:tm,alphamap_fragment:im,alphamap_pars_fragment:nm,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:um,beginnormal_vertex:hm,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:xm,color_fragment:ym,color_pars_fragment:_m,color_pars_vertex:bm,color_vertex:Mm,common:Sm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Tm,displacementmap_vertex:wm,emissivemap_fragment:Am,emissivemap_pars_fragment:Rm,colorspace_fragment:Cm,colorspace_pars_fragment:Im,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Nm,envmap_pars_vertex:km,envmap_physical_pars_fragment:qm,envmap_vertex:Dm,fog_vertex:zm,fog_pars_vertex:Um,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:Hm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Wm,lights_toon_fragment:Xm,lights_toon_pars_fragment:Ym,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Km,lights_physical_pars_fragment:Jm,lights_fragment_begin:jm,lights_fragment_maps:Qm,lights_fragment_end:e0,lightprobes_pars_fragment:t0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:h0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:v0,normal_fragment_maps:x0,normal_pars_fragment:y0,normal_pars_vertex:_0,normal_vertex:b0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:S0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:T0,iridescence_pars_fragment:w0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:I0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:z0,shadowmap_vertex:U0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:B0,skinning_vertex:H0,skinnormal_vertex:G0,specularmap_fragment:V0,specularmap_pars_fragment:W0,tonemapping_fragment:q0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:$0,uv_pars_fragment:Z0,uv_pars_vertex:K0,uv_vertex:J0,worldpos_vertex:j0,background_vert:Q0,background_frag:eg,backgroundCube_vert:tg,backgroundCube_frag:ig,cube_vert:ng,cube_frag:sg,depth_vert:rg,depth_frag:ag,distance_vert:og,distance_frag:lg,equirect_vert:cg,equirect_frag:ug,linedashed_vert:hg,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:vg,meshmatcap_frag:xg,meshnormal_vert:yg,meshnormal_frag:_g,meshphong_vert:bg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:Eg,meshtoon_vert:Tg,meshtoon_frag:wg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Ig,sprite_vert:Pg,sprite_frag:Lg},la=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fi(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:Tn});r.uniforms.tEquirect.value=t;let a=new bt(s,r),o=t.minFilter;return t.minFilter===An&&(t.minFilter=Jt),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Pl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qs(1,10,null),this._boxMesh=new bt(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===wn||e.mapping===Yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(n,e,t){return new la(n,{minFilter:An,generateMipmaps:e,type:ui,colorSpace:Sr,depthBuffer:t})}function js(n,e,t){return new si({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:qt,blending:Tn,depthTest:!1,depthWrite:!1})}function Id(n){return js(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(n){return js(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ng=256,Ld=256,kg=512,Mu=class{constructor(e){this._cubeMapGenerator=new Pl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Rl(6/r),16),Ng),o=Math.min(2*a,Ld),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ll(a,!1,!1),i.texture.minFilter=Jt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dg());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wn||e.mapping===Yn?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Rl(s),Ld),kg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dg(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Me={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},hn={basic:{uniforms:ri([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:ri([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:ri([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:ri([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:ri([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new he(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:ri([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:ri([Me.points,Me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:ri([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:ri([Me.common,Me.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:ri([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:ri([Me.sprite,Me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:ri([Me.common,Me.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:ri([Me.lights,Me.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};hn.physical={uniforms:ri([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Cl={r:0,b:0,g:0},zg=new Ke,jd=new qe;jd.set(-1,0,0,0,1,0,0,0,1);function Ug(n,e,t,i,s,r){let a=new he(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function v(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===wn||x===Yn||x===jr||x===Qr)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=e.get(M)}return M}function g(S){let M=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Mu(n)),x.renderTarget=p.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let M=!1,x=v(S);x===null?b(a,o):x&&x.isColor&&(b(x,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new bt(new fi(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ds(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=ht.getTransfer(x.colorSpace)!==_t,(u!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new bt(new wt(2,2),new si({name:"BackgroundMaterial",uniforms:ds(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ht.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function b(S,M){S.getRGB(Cl,gu(n)),t.buffers.color.setClear(Cl.r,Cl.g,Cl.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:m,addToRenderList:y,dispose:_}}function Fg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,z,N,U,G){let X=!1,B=f(L,U,N,z);r!==B&&(r=B,c(r.object)),X=d(L,U,N,G),X&&p(L,U,N,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(L,z,N,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function f(L,z,N,U){let G=U.wireframe===!0,X=i[z.id];X===void 0&&(X={},i[z.id]=X);let B=L.isInstancedMesh===!0?L.id:0,J=X[B];J===void 0&&(J={},X[B]=J);let W=J[N.id];W===void 0&&(W={},J[N.id]=W);let Q=W[G];return Q===void 0&&(Q=h(l()),W[G]=Q),Q}function h(L){let z=[],N=[],U=[];for(let G=0;G<t;G++)z[G]=0,N[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:U,object:L,attributes:{},index:null}}function d(L,z,N,U){let G=r.attributes,X=z.attributes,B=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let de=G[W],Ee=X[W];if(Ee===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Ee=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Ee=L.instanceColor)),de===void 0||de.attribute!==Ee||Ee&&de.data!==Ee.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(L,z,N,U){let G={},X=z.attributes,B=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let de=X[W];de===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(de=L.instanceColor));let Ee={};Ee.attribute=de,de&&de.data&&(Ee.data=de.data),G[W]=Ee,B++}r.attributes=G,r.attributesNum=B,r.index=U}function v(){let L=r.newAttributes;for(let z=0,N=L.length;z<N;z++)L[z]=0}function g(L){m(L,0)}function m(L,z){let N=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;N[L]=1,U[L]===0&&(n.enableVertexAttribArray(L),U[L]=1),G[L]!==z&&(n.vertexAttribDivisor(L,z),G[L]=z)}function y(){let L=r.newAttributes,z=r.enabledAttributes;for(let N=0,U=z.length;N<U;N++)z[N]!==L[N]&&(n.disableVertexAttribArray(N),z[N]=0)}function b(L,z,N,U,G,X,B){B===!0?n.vertexAttribIPointer(L,z,N,G,X):n.vertexAttribPointer(L,z,N,U,G,X)}function _(L,z,N,U){v();let G=U.attributes,X=N.getAttributes(),B=z.defaultAttributeValues;for(let J in X){let W=X[J];if(W.location>=0){let Q=G[J];if(Q===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let de=Q.normalized,Ee=Q.itemSize,Xe=e.get(Q);if(Xe===void 0)continue;let Y=Xe.buffer,xe=Xe.type,we=Xe.bytesPerElement,ze=xe===n.INT||xe===n.UNSIGNED_INT||Q.gpuType===Wo;if(Q.isInterleavedBufferAttribute){let ye=Q.data,Ue=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Ct=Q.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe,ye.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)g(W.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Fe=0;Fe<W.locationSize;Fe++)b(W.location+Fe,Ee/W.locationSize,xe,de,Ue*we,(Ct+Ee/W.locationSize*Fe)*we,ze)}else{if(Q.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)m(W.location+ye,Q.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ye=0;ye<W.locationSize;ye++)g(W.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ye=0;ye<W.locationSize;ye++)b(W.location+ye,Ee/W.locationSize,xe,de,Ee*we,Ee/W.locationSize*ye*we,ze)}}else if(B!==void 0){let de=B[J];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(W.location,de);break;case 3:n.vertexAttrib3fv(W.location,de);break;case 4:n.vertexAttrib4fv(W.location,de);break;default:n.vertexAttrib1fv(W.location,de)}}}}y()}function S(){P();for(let L in i){let z=i[L];for(let N in z){let U=z[N];for(let G in U){let X=U[G];for(let B in X)u(X[B].object),delete X[B];delete U[G]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let z=i[L.id];for(let N in z){let U=z[N];for(let G in U){let X=U[G];for(let B in X)u(X[B].object),delete X[B];delete U[G]}}delete i[L.id]}function x(L){for(let z in i){let N=i[z];for(let U in N){let G=N[U];if(G[L.id]===void 0)continue;let X=G[L.id];for(let B in X)u(X[B].object),delete X[B];delete G[L.id]}}}function w(L){for(let z in i){let N=i[z],U=L.isInstancedMesh===!0?L.id:0,G=N[U];if(G!==void 0){for(let X in G){let B=G[X];for(let J in B)u(B[J].object),delete B[J];delete G[X]}delete N[U],Object.keys(N).length===0&&delete i[z]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Og(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pi&&x!==ci&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:M}}function Hg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new yi,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,b=y*4,_=m.clippingState||null;l.value=_,_=u(p,h,b,d);for(let S=0;S!==b;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,p){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=d;b!==v;++b,_+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var Nd=256,Gg=3,Vg=20,Qd=256,ef=16,Wg=3,qg=new I,Xg=new he,Js=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=qg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Xg));let g=new qs(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nd,Rl(e))}_fromTexture(e,t){e.mapping===wn||e.mapping===Yn?this._setSize(e.image.length===0?Nd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ll(e,!1,!1),i=Math.log2(e)-Gg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=$g());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ef);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Qd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Yg(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qd}u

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
	`)}function $g(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function Zg(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vg}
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
	`)}function Kg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===jr||d===Qr)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new la(p.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===jr||d===Qr,v=d===wn||d===Yn;if(p||v){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new Js(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Js(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===jr?h.mapping=wn:d===Qr&&(h.mapping=Yn),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Jg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ii("WebGLRenderer: "+i+" extension not supported."),s}}}function jg(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let g in v)e.update(v[g],n.ARRAY_BUFFER)}function f(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,b=g.count>=65535?Os:Fs,_=new b(Math.ceil(y/3)*6,1),S=_.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,P=0;w<y;w+=3){let A=x[w+0],L=x[w+1],z=x[w+2];S[P++]=A,S[P++]=L,S[P++]=L,S[P++]=z,S[P++]=z,S[P++]=A}}else{m=g.version;for(let x=0,w=0;x<y;x+=3){let P=x+0,A=x+1,L=x+2;S[w++]=P,S[w++]=A,S[w++]=A,S[w++]=L,S[w++]=L,S[w++]=P}}_.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,_)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Qg(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function c(f,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,f*a,d),t.update(h,i,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ev(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tv(n,e,t){let i=new WeakMap,s=new nt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==f){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*S*4*f),x=new wr(M,_,S,f);x.type=ci,x.needsUpdate=!0;let w=b*4;for(let A=0;A<f;A++){let L=g[A],z=m[A],N=y[A],U=_*S*4*A;for(let G=0;G<L.count;G++){let X=G*w;d===!0&&(s.fromBufferAttribute(L,G),M[U+X+0]=s.x,M[U+X+1]=s.y,M[U+X+2]=s.z,M[U+X+3]=0),p===!0&&(s.fromBufferAttribute(z,G),M[U+X+4]=s.x,M[U+X+5]=s.y,M[U+X+6]=s.z,M[U+X+7]=0),v===!0&&(s.fromBufferAttribute(N,G),M[U+X+8]=s.x,M[U+X+9]=s.y,M[U+X+10]=s.z,M[U+X+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new ee(_,S)},i.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function iv(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var nv={[Yc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function sv(n,e,t,i,s,r){let a=new Ft(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new lt;u.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new bt(u,f),d=new os(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,b=[],_=!1,S=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){b=M,_=b.length>0&&b[0].isRenderPass===!0;let x=a.width,w=a.height;b.length>0&&o===null&&(o=new Ft(x,w,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new Ft(x,w,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Vi(x,w),r===!0&&(c.format=cn,c.type=hs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<b.length;A++){let L=b[A];L.setSize&&L.setSize(x,w),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===Pi&&b.length===0)return!1;if(y=x,x!==null){let w=x.width,P=x.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return _===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Pi,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let P=a,A=o;for(let L=0;L<b.length;L++){let z=b[L];z.enabled!==!1&&(z.render(M,A,P,w),z.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,f.defines={},ht.getTransfer(p)===_t&&(f.defines.SRGB_TRANSFER="");let L=nv[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var tf=new li,nf=new Vi(1,1),sf=new Nr(1),rf=new wr,af=new go,of=new Pr,kd=[],Dd=[],zd=new Float32Array(16),Ud=new Float32Array(9),Fd=new Float32Array(4);function Qs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function av(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function lv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function cv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Fd.set(i),n.uniformMatrix2fv(this.addr,!1,Fd),Yt(t,i)}}function uv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;Ud.set(i),n.uniformMatrix3fv(this.addr,!1,Ud),Yt(t,i)}}function hv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,i))return;zd.set(i),n.uniformMatrix4fv(this.addr,!1,zd),Yt(t,i)}}function dv(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function gv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Dl(n){return n.version===0&&(n.compareFunction=uu,n.needsUpdate=!0),n}function _v(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Dl(nf):r=tf,t.setTexture2D(e||r,s)}function bv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||af,s)}function Mv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Dl(sf):r=of,t.setTextureCube(e||r,s)}function Sv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||rf,s)}function Ev(n){switch(n){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return uv;case 35676:return hv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return vv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}function Tv(n,e){n.uniform1fv(this.addr,e)}function wv(n,e){let t=Qs(e,this.size,2);n.uniform2fv(this.addr,t)}function Av(n,e){let t=Qs(e,this.size,3);n.uniform3fv(this.addr,t)}function Rv(n,e){let t=Qs(e,this.size,4);n.uniform4fv(this.addr,t)}function Cv(n,e){let t=Qs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iv(n,e){let t=Qs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Pv(n,e){let t=Qs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lv(n,e){n.uniform1iv(this.addr,e)}function Nv(n,e){n.uniform2iv(this.addr,e)}function kv(n,e){n.uniform3iv(this.addr,e)}function Dv(n,e){n.uniform4iv(this.addr,e)}function zv(n,e){n.uniform1uiv(this.addr,e)}function Uv(n,e){n.uniform2uiv(this.addr,e)}function Fv(n,e){n.uniform3uiv(this.addr,e)}function Ov(n,e){n.uniform4uiv(this.addr,e)}function Bv(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Dl(nf):a=tf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hv(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||af,r[a])}function Gv(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Dl(sf):a=of;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Vv(n,e,t){let i=this.cache,s=e.length,r=kl(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rf,r[a])}function Wv(n){switch(n){case 5126:return Tv;case 35664:return wv;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Nv;case 35668:case 35672:return kv;case 35669:case 35673:return Dv;case 5125:return zv;case 36294:return Uv;case 36295:return Fv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}var Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},Eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function Od(n,e){n.seq.push(e),n.map[e.id]=e}function qv(n,e,t){let i=n.name,s=i.length;for(_u.lastIndex=0;;){let r=_u.exec(i),a=_u.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Od(t,c===void 0?new Su(o,n,e):new Eu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Tu(o),Od(t,f)),t=f}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);qv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Bd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Xv=37297,Yv=0;function $v(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Hd=new qe;function Zv(n){ht._getMatrix(Hd,ht.workingColorSpace,n);let e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case Er:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$v(n.getShaderSource(e),o)}else return r}function Kv(n,e){let t=Zv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[Yc]:"Linear",[$c]:"Reinhard",[Zc]:"Cineon",[Kc]:"ACESFilmic",[jc]:"AgX",[Qc]:"Neutral",[Jc]:"Custom"};function jv(n,e){let t=Jv[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new I;function Qv(){ht.getLuminanceCoefficients(Il);let n=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ex(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function tx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ix(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function oa(n){return n!==""}function Vd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(n){return n.replace(nx,sx)}function sx(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wu(t)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(rx,ax)}function ax(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var ox={[ls]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function lx(n){return ox[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cx={[Yn]:"ENVMAP_MODE_REFRACTION"};function ux(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hx={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[ad]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function dx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hx[n.combine]||"ENVMAP_BLENDING_NONE"}function fx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=lx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ux(t),f=dx(t),h=ex(t),d=tx(r),p=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(oa).join(`
`),g.length>0&&(g+=`
`)):(v=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),g=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?et.tonemapping_pars_fragment:"",t.toneMapping!==Pi?jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Kv("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),a=wu(a),a=Vd(a,t),a=Wd(a,t),o=wu(o),o=Vd(o,t),o=Wd(o,t),a=qd(a),o=qd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+a,b=m+g+o,_=Bd(s,s.VERTEX_SHADER,y),S=Bd(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",U=L.trim(),G=z.trim(),X=N.trim(),B=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,S);else{let W=Gd(s,_,"vertex"),Q=Gd(s,S,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?He("WebGLProgram: Program Info Log:",U):(G===""||X==="")&&(J=!1);J&&(A.diagnostics={runnable:B,programLog:U,vertexShader:{log:G,prefix:v},fragmentShader:{log:X,prefix:g}})}s.deleteShader(_),s.deleteShader(S),x=new Ks(s,p),w=ix(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Xv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var px=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ru(e),t.set(e,i)),i}},Ru=class{constructor(e){this.id=px++,this.code=e,this.usedTimes=0}};function mx(n){return n===$n||n===sa||n===ra}function gx(n,e,t,i,s,r){let a=new zs,o=new Au,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,P,A,L,z){let N=A.fog,U=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||G,X),J=h[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,de=Q!==void 0?Q.length:0,Ee=0;U.morphAttributes.position!==void 0&&(Ee=1),U.morphAttributes.normal!==void 0&&(Ee=2),U.morphAttributes.color!==void 0&&(Ee=3);let Xe,Y,xe,we;if(J){let be=hn[J];Xe=be.vertexShader,Y=be.fragmentShader}else{Xe=x.vertexShader,Y=x.fragmentShader;let be=o.getVertexShaderStage(x),je=o.getFragmentShaderStage(x);o.update(x,be,je),xe=be.id,we=je.id}let ze=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,Ct=L.isBatchedMesh===!0,Fe=!!x.map,tt=!!x.matcap,pt=!!B,j=pt&&B.isPMREMTexture===!0,ce=!!x.aoMap,ae=!!x.lightMap,Te=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ye=!!x.displacementMap,Ne=!!x.emissiveMap,st=!!x.metalnessMap,ct=!!x.roughnessMap,gt=x.anisotropy>0,D=x.clearcoat>0,Ht=x.diffuseRoughness>0,rt=x.dispersion>0,Et=x.retroreflectivity>0,oe=x.iridescence>0,Dt=x.sheen>0,Oe=x.transmission>0,We=gt&&!!x.anisotropyMap,R=D&&!!x.clearcoatMap,E=D&&!!x.clearcoatNormalMap,F=D&&!!x.clearcoatRoughnessMap,te=Ht&&!!x.diffuseRoughnessMap,K=oe&&!!x.iridescenceMap,le=oe&&!!x.iridescenceThicknessMap,fe=Dt&&!!x.sheenColorMap,$=Dt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ue=!!x.specularColorMap,Ae=!!x.specularIntensityMap,C=Oe&&!!x.transmissionMap,q=Oe&&!!x.thicknessMap,ie=!!x.gradientMap,re=!!x.alphaMap,ve=x.alphaTest>0,_e=!!x.alphaHash,Ge=!!x.extensions,ne=Pi;x.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Ze=j?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Pe={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Xe,fragmentShader:Y,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ct,batchingColor:Ct&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:tt,envMap:pt,envMapMode:pt&&B.mapping,envMapPMREM:j,envMapMaxLod:j?Ze.length-1:null,envMapSize:j?Ze[0].width:null,aoMap:ce,lightMap:ae,bumpMap:Te,normalMap:ge,displacementMap:Ye,emissiveMap:Ne,normalMapObjectSpace:ge&&x.normalMapType===ud,normalMapTangentSpace:ge&&x.normalMapType===Al,packedNormalMap:ge&&x.normalMapType===Al&&mx(x.normalMap.format),metalnessMap:st,roughnessMap:ct,anisotropy:gt,anisotropyMap:We,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:F,diffuseRoughness:Ht,diffuseRoughnessMap:te,dispersion:rt,retroreflection:Et,iridescence:oe,iridescenceMap:K,iridescenceThicknessMap:le,sheen:Dt,sheenColorMap:fe,sheenRoughnessMap:$,specularMap:Z,specularColorMap:ue,specularIntensityMap:Ae,transmission:Oe,transmissionMap:C,thicknessMap:q,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Ys&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ve,alphaHash:_e,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:ce&&d(x.aoMap.channel),lightMapUv:ae&&d(x.lightMap.channel),bumpMapUv:Te&&d(x.bumpMap.channel),normalMapUv:ge&&d(x.normalMap.channel),displacementMapUv:Ye&&d(x.displacementMap.channel),emissiveMapUv:Ne&&d(x.emissiveMap.channel),metalnessMapUv:st&&d(x.metalnessMap.channel),roughnessMapUv:ct&&d(x.roughnessMap.channel),anisotropyMapUv:We&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:Z&&d(x.specularMap.channel),specularColorMapUv:ue&&d(x.specularColorMap.channel),specularIntensityMapUv:Ae&&d(x.specularIntensityMap.channel),transmissionMapUv:C&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||gt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Fe||re),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Je,flipSided:x.side===qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ge&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&x.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=h[x.type],P;if(w){let A=hn[w];P=Ad.clone(A.uniforms)}else P=x.uniforms;return P}function b(x,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new fx(n,w,x,s),c.push(P),u.set(w,P)),P}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:M}}function vx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Yd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $d(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,g,m){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=g,y.group=m),e++,y}function l(h,d,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let b=o(h,d,p,v,g,m);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function c(h,d,p,v,g,m){let y=o(h,d,p,v,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,d){t.length>1&&t.sort(h||xx),i.length>1&&i.sort(d||Yd),s.length>1&&s.sort(d||Yd)}function f(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function yx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new $d,n.set(i,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function _x(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new he};break;case"SpotLight":t={position:new I,direction:new I,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function bx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mx=0;function Sx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ex(n){let e=new _x,t=bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ke,a=new Ke;function o(c){let u=0,f=0,h=0,d=0,p=0,v=0,g=0,m=0,y=0,b=0,_=0,S=0,M=0,x=0,w=0,P=0;c.sort(Sx);for(let L=0,z=c.length;L<z;L++){let N=c[L],U=N.color,G=N.intensity,X=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===$n?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=U.r*G,f+=U.g*G,h+=U.b*G;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,Q=t.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=B;let de=W.getViewportCount();for(let Ee=0;Ee<de;Ee++)i.sunShadowMatrix[v+Ee]=W.getMatrix(Ee),i.sunShadowCascade[v+Ee]=W._cascadeData[Ee];v+=de,p++}i.sun[d]=J,d++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,Q=t.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[g]=Q,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=N.shadow.matrix,S++}i.directional[g]=J,g++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(U).multiplyScalar(G),J.distance=X,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[y]=J;let W=N.shadow;if(N.map&&(i.spotLightMap[w]=N.map,w++,W.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[y]=W.matrix,N.castShadow){let Q=t.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[y]=Q,i.spotShadowMap[y]=B,x++}y++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(U).multiplyScalar(G),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=J,b++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let W=N.shadow,Q=t.get(N);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=N.shadow.matrix,M++}i.point[m]=J,m++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(G),J.groundColor.copy(N.groundColor).multiplyScalar(G),i.hemi[_]=J,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let A=i.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=y,i.rectArea.length=b,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=w,i.version=Mx++)}function l(c,u){let f=0,h=0,d=0,p=0,v=0,g=0,m=u.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(_.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Zd(n){let e=new Ex(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Tx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Zd(n),e.set(s,[o])):r>=a.length?(o=new Zd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Cx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Kd=new Ke,aa=new I,bu=new I;function Ix(n,e,t){let i=new On,s=new ee,r=new ee,a=new nt,o=new Io,l=new Po,c={},u=t.maxTextureSize,f={[Xn]:qt,[qt]:Xn,[Je]:Je},h=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:wx,fragmentShader:Ax}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new lt;p.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new bt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let m=this.type;this.render=function(M,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Hh&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Tn),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=m!==this.type;N&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=M.length;U<G;U++){let X=M[U],B=X.shadow;if(B===void 0){He("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();s.multiply(J),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,B.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Xs){if(X.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ft(s.x,s.y,{format:$n,type:ui,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new Vi(s.x,s.y,ci),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Qi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt}else X.isPointLight?(B.map=new la(s.x),B.map.depthTexture=new Nr(s.x,Si)):(B.map=new Ft(s.x,s.y),B.map.depthTexture=new Vi(s.x,s.y,Si)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Qi,this.type===ls?(B.map.depthTexture.compareFunction=W?cu:lu,B.map.depthTexture.minFilter=Jt,B.map.depthTexture.magFilter=Jt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,w);let de=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let Ee=0;Ee<Q;Ee++){let Xe=B.getCamera(Ee);if(X.isPointLight){let Y=B.camera,xe=B.matrix,we=X.distance||Y.far;we!==Y.far&&(Y.far=we,Y.updateProjectionMatrix()),aa.setFromMatrixPosition(X.matrixWorld),Y.position.copy(aa),bu.copy(Y.position),bu.add(Rx[Ee]),Y.up.copy(Cx[Ee]),Y.lookAt(bu),Y.updateMatrixWorld(),xe.makeTranslation(-aa.x,-aa.y,-aa.z),Kd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Kd,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(Ee);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(a)}i=B.getFrustum(Ee),_(x,w,Xe,X,de,this.type)}B.isPointLightShadow!==!0&&this.type===Xs&&y(B,w),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,L)};function y(M,x){let w=e.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ft(s.x,s.y,{format:$n,type:ui}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,w,h,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function b(M,x,w,P){let A=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=A.uuid,N=x.uuid,U=c[z];U===void 0&&(U={},c[z]=U);let G=U[N];G===void 0&&(G=A.clone(),U[N]=G,x.addEventListener("dispose",S)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Xs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=n.properties.get(A);z.light=w}return A}function _(M,x,w,P,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Xs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let U=e.update(M),G=M.material;if(Array.isArray(G)){let X=U.groups;for(let B=0,J=X.length;B<J;B++){let W=X[B],Q=G[W.materialIndex];if(Q&&Q.visible){let de=b(M,Q,P,L);M.onBeforeShadow(n,M,x,w,U,de,W),n.renderBufferDirect(w,null,U,de,M,W),M.onAfterShadow(n,M,x,w,U,de,W)}}}else if(G.visible){let X=b(M,G,P,L);M.onBeforeShadow(n,M,x,w,U,X,null),n.renderBufferDirect(w,null,U,X,M,null),M.onAfterShadow(n,M,x,w,U,X,null)}}let N=M.children;for(let U=0,G=N.length;U<G;U++)_(N[U],x,w,P,A,L)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let P=c[w],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function Px(n,e){function t(){let C=!1,q=new nt,ie=null,re=new nt(0,0,0,0);return{setMask:function(ve){ie!==ve&&!C&&(n.colorMask(ve,ve,ve,ve),ie=ve)},setLocked:function(ve){C=ve},setClear:function(ve,_e,Ge,ne,Ze){Ze===!0&&(ve*=ne,_e*=ne,Ge*=ne),q.set(ve,_e,Ge,ne),re.equals(q)===!1&&(n.clearColor(ve,_e,Ge,ne),re.copy(q))},reset:function(){C=!1,ie=null,re.set(-1,0,0,0)}}}function i(){let C=!1,q=!1,ie=null,re=null,ve=null;return{setReversed:function(_e){if(q!==_e){let Ge=e.get("EXT_clip_control");_e?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),q=_e;let ne=ve;ve=null,this.setClear(ne)}},getReversed:function(){return q},setTest:function(_e){_e?ye(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(_e){ie!==_e&&!C&&(n.depthMask(_e),ie=_e)},setFunc:function(_e){if(q&&(_e=bd[_e]),re!==_e){switch(_e){case no:n.depthFunc(n.NEVER);break;case Ps:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case Ls:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=_e}},setLocked:function(_e){C=_e},setClear:function(_e){ve!==_e&&(ve=_e,q&&(_e=1-_e),n.clearDepth(_e))},reset:function(){C=!1,ie=null,re=null,ve=null,q=!1}}}function s(){let C=!1,q=null,ie=null,re=null,ve=null,_e=null,Ge=null,ne=null,Ze=null;return{setTest:function(Pe){C||(Pe?ye(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Pe){q!==Pe&&!C&&(n.stencilMask(Pe),q=Pe)},setFunc:function(Pe,be,je){(ie!==Pe||re!==be||ve!==je)&&(n.stencilFunc(Pe,be,je),ie=Pe,re=be,ve=je)},setOp:function(Pe,be,je){(_e!==Pe||Ge!==be||ne!==je)&&(n.stencilOp(Pe,be,je),_e=Pe,Ge=be,ne=je)},setLocked:function(Pe){C=Pe},setClear:function(Pe){Ze!==Pe&&(n.clearStencil(Pe),Ze=Pe)},reset:function(){C=!1,q=null,ie=null,re=null,ve=null,_e=null,Ge=null,ne=null,Ze=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,b=null,_=null,S=null,M=null,x=null,w=new he(0,0,0),P=0,A=!1,L=null,z=null,N=null,U=null,G=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let Q=null,de={},Ee=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),Y=new nt().fromArray(Ee),xe=new nt().fromArray(Xe);function we(C,q,ie,re){let ve=new Uint8Array(4),_e=n.createTexture();n.bindTexture(C,_e),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<ie;Ge++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(q+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return _e}let ze={};ze[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(n.DEPTH_TEST),a.setFunc(Ls),ge(!1),Ye(Hc),ye(n.CULL_FACE),ae(Tn);function ye(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ue(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function Ct(C,q){return C===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===q&&h[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),h[n.DRAW_FRAMEBUFFER]=q,h[n.READ_FRAMEBUFFER]=q,!0):h[C]===q?!1:(n.bindFramebuffer(C,q),h[C]=q,!0)}function Fe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),h[C]||null}function tt(C,q){let ie=p,re=!1;if(C){ie=d.get(q),ie===void 0&&(ie=[],d.set(q,ie));let ve=C.textures;if(ie.length!==ve.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,Ge=ve.length;_e<Ge;_e++)ie[_e]=n.COLOR_ATTACHMENT0+_e;ie.length=ve.length,re=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,re=!0);re&&n.drawBuffers(ie)}function pt(C){return v!==C?(n.useProgram(C),v=C,!0):!1}let j={[us]:n.FUNC_ADD,[Vh]:n.FUNC_SUBTRACT,[Wh]:n.FUNC_REVERSE_SUBTRACT};j[qh]=n.MIN,j[Xh]=n.MAX;let ce={[Yh]:n.ZERO,[$h]:n.ONE,[Zh]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[td]:n.SRC_ALPHA_SATURATE,[Qh]:n.DST_COLOR,[Jh]:n.DST_ALPHA,[Kh]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[jh]:n.ONE_MINUS_DST_ALPHA,[id]:n.CONSTANT_COLOR,[nd]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(C,q,ie,re,ve,_e,Ge,ne,Ze,Pe){if(C===Tn){g===!0&&(Ue(n.BLEND),g=!1);return}if(g===!1&&(ye(n.BLEND),g=!0),C!==Gh){if(C!==m||Pe!==A){if((y!==us||S!==us)&&(n.blendEquation(n.FUNC_ADD),y=us,S=us),Pe)switch(C){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFunc(n.ONE,n.ONE);break;case Gc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",C);break}else switch(C){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gc:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",C);break}b=null,_=null,M=null,x=null,w.set(0,0,0),P=0,m=C,A=Pe}return}ve=ve||q,_e=_e||ie,Ge=Ge||re,(q!==y||ve!==S)&&(n.blendEquationSeparate(j[q],j[ve]),y=q,S=ve),(ie!==b||re!==_||_e!==M||Ge!==x)&&(n.blendFuncSeparate(ce[ie],ce[re],ce[_e],ce[Ge]),b=ie,_=re,M=_e,x=Ge),(ne.equals(w)===!1||Ze!==P)&&(n.blendColor(ne.r,ne.g,ne.b,Ze),w.copy(ne),P=Ze),m=C,A=!1}function Te(C,q){C.side===Je?Ue(n.CULL_FACE):ye(n.CULL_FACE);let ie=C.side===qt;q&&(ie=!ie),ge(ie),C.blending===Ys&&C.transparent===!1?ae(Tn):ae(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let re=C.stencilWrite;o.setTest(re),re&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),st(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function Ye(C){C!==Oh?(ye(n.CULL_FACE),C!==z&&(C===Hc?n.cullFace(n.BACK):C===Bh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),z=C}function Ne(C){C!==N&&(B&&n.lineWidth(C),N=C)}function st(C,q,ie){C?(ye(n.POLYGON_OFFSET_FILL),(U!==q||G!==ie)&&(U=q,G=ie,a.getReversed()&&(q=-q,ie=-ie),n.polygonOffset(q,ie))):Ue(n.POLYGON_OFFSET_FILL)}function ct(C){C?ye(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function gt(C){C===void 0&&(C=n.TEXTURE0+X-1),Q!==C&&(n.activeTexture(C),Q=C)}function D(C,q,ie){ie===void 0&&(Q===null?ie=n.TEXTURE0+X-1:ie=Q);let re=de[ie];re===void 0&&(re={type:void 0,texture:void 0},de[ie]=re),(re.type!==C||re.texture!==q)&&(Q!==ie&&(n.activeTexture(ie),Q=ie),n.bindTexture(C,q||ze[C]),re.type=C,re.texture=q)}function Ht(){let C=de[Q];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function oe(){try{n.texSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Dt(){try{n.texSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function R(){try{n.texStorage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function E(){try{n.texStorage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function F(){try{n.texImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function te(){try{n.texImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function K(C){return f[C]!==void 0?f[C]:n.getParameter(C)}function le(C,q){f[C]!==q&&(n.pixelStorei(C,q),f[C]=q)}function fe(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function $(C){xe.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),xe.copy(C))}function Z(C,q){let ie=c.get(q);ie===void 0&&(ie=new WeakMap,c.set(q,ie));let re=ie.get(C);re===void 0&&(re=n.getUniformBlockIndex(q,C.name),n.uniformBlockBinding(q,re,re),ie.set(C,re))}function ue(C,q,ie){let ve=c.get(q).get(C);l[ve]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,ie),l[ve]=ie)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,de={},h={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,y=null,b=null,_=null,S=null,M=null,x=null,w=new he(0,0,0),P=0,A=!1,L=null,z=null,N=null,U=null,G=null,Y.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Ue,bindFramebuffer:Ct,getBoundFramebuffer:Fe,drawBuffers:tt,useProgram:pt,setBlending:ae,setMaterial:Te,setFlipSided:ge,setCullFace:Ye,setLineWidth:Ne,setPolygonOffset:st,setScissorTest:ct,activeTexture:gt,bindTexture:D,unbindTexture:Ht,compressedTexImage2D:rt,compressedTexImage3D:Et,texImage2D:F,texImage3D:te,pixelStorei:le,getParameter:K,updateUBOMapping:Z,uniformBlockBinding:ue,texStorage2D:R,texStorage3D:E,texSubImage2D:oe,texSubImage3D:Dt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:We,scissor:fe,viewport:$,reset:Ae}}function Lx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return g?new OffscreenCanvas(R,E):Tr("canvas")}function y(R,E,F){let te=1,K=We(R);if((K.width>F||K.height>F)&&(te=F/Math.max(K.width,K.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(te*K.width),fe=Math.floor(te*K.height);h===void 0&&(h=m(le,fe));let $=E?m(le,fe):h;return $.width=le,$.height=fe,$.getContext("2d").drawImage(R,0,0,le,fe),He("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+le+"x"+fe+")."),$}else return"data"in R&&He("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function b(R){return R.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){n.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,E,F,te,K,le=!1){if(R!==null){if(n[R]!==void 0)return n[R];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===n.RED&&(F===n.FLOAT&&($=n.R32F),F===n.HALF_FLOAT&&($=n.R16F),F===n.UNSIGNED_BYTE&&($=n.R8),F===n.UNSIGNED_SHORT&&fe&&($=fe.R16_EXT),F===n.SHORT&&fe&&($=fe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.R8UI),F===n.UNSIGNED_SHORT&&($=n.R16UI),F===n.UNSIGNED_INT&&($=n.R32UI),F===n.BYTE&&($=n.R8I),F===n.SHORT&&($=n.R16I),F===n.INT&&($=n.R32I)),E===n.RG&&(F===n.FLOAT&&($=n.RG32F),F===n.HALF_FLOAT&&($=n.RG16F),F===n.UNSIGNED_BYTE&&($=n.RG8),F===n.UNSIGNED_SHORT&&fe&&($=fe.RG16_EXT),F===n.SHORT&&fe&&($=fe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.RG8UI),F===n.UNSIGNED_SHORT&&($=n.RG16UI),F===n.UNSIGNED_INT&&($=n.RG32UI),F===n.BYTE&&($=n.RG8I),F===n.SHORT&&($=n.RG16I),F===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.RGB8UI),F===n.UNSIGNED_SHORT&&($=n.RGB16UI),F===n.UNSIGNED_INT&&($=n.RGB32UI),F===n.BYTE&&($=n.RGB8I),F===n.SHORT&&($=n.RGB16I),F===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&($=n.RGBA8UI),F===n.UNSIGNED_SHORT&&($=n.RGBA16UI),F===n.UNSIGNED_INT&&($=n.RGBA32UI),F===n.BYTE&&($=n.RGBA8I),F===n.SHORT&&($=n.RGBA16I),F===n.INT&&($=n.RGBA32I)),E===n.RGB&&(F===n.UNSIGNED_SHORT&&fe&&($=fe.RGB16_EXT),F===n.SHORT&&fe&&($=fe.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){let Z=le?Er:ht.getTransfer(K);F===n.FLOAT&&($=n.RGBA32F),F===n.HALF_FLOAT&&($=n.RGBA16F),F===n.UNSIGNED_BYTE&&($=Z===_t?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&fe&&($=fe.RGBA16_EXT),F===n.SHORT&&fe&&($=fe.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(R,E){let F;return R?E===null||E===Si||E===hs?F=n.DEPTH24_STENCIL8:E===ci?F=n.DEPTH32F_STENCIL8:E===$s&&(F=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Si||E===hs?F=n.DEPTH_COMPONENT24:E===ci?F=n.DEPTH_COMPONENT32F:E===$s&&(F=n.DEPTH_COMPONENT16),F}function w(R,E){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==kt&&R.minFilter!==Jt?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){let E=new WeakRef(R);i.get(R).__ref=E,p.add(E),v.register(R,E,E)}function A(R){let E=i.get(R).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(R){N(R.target)}function z(R){U(R.target)}function N(R){R.removeEventListener("dispose",L),A(R),X(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function U(R){R.removeEventListener("dispose",z),A(R),J(R)}function G(){for(let R of p){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):N(E))}p.clear(),f.clear()}function X(R){let E=i.get(R);if(E.__webglInit===void 0)return;let F=R.source,te=d.get(F);if(te){let K=te[E.__cacheKey];K.usedTimes--,K.usedTimes===0&&B(R),Object.keys(te).length===0&&d.delete(F)}i.remove(R)}function B(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let F=R.source,te=d.get(F);delete te[E.__cacheKey],a.memory.textures--}function J(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let F=R.depthTexture;if(F&&F.renderTarget===R&&N(F),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let le=0;le<E.__webglFramebuffer[K].length;le++)n.deleteFramebuffer(E.__webglFramebuffer[K][le]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let te=R.textures;for(let K=0,le=te.length;K<le;K++){let fe=i.get(te[K]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(te[K])}i.remove(R)}let W=0;function Q(){W=0}function de(){return W}function Ee(R){W=R}function Xe(){let R=W;return R>=s.maxTextures&&He("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function Y(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function xe(R,E){let F=i.get(R);if(R.isVideoTexture&&Dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){let te=R.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(F,R,E);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+E)}function we(R,E){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ae(F,R,E);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+E)}function ze(R,E){let F=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){ae(F,R,E);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+E)}function ye(R,E){let F=i.get(R);if(R.version>0&&F.__version!==R.version){Te(F,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+E)}let Ue={[co]:n.REPEAT,[ji]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},Ct={[kt]:n.NEAREST,[Vo]:n.NEAREST_MIPMAP_NEAREST,[tu]:n.NEAREST_MIPMAP_LINEAR,[Jt]:n.LINEAR,[ld]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},Fe={[dd]:n.NEVER,[uu]:n.ALWAYS,[fd]:n.LESS,[lu]:n.LEQUAL,[pd]:n.EQUAL,[cu]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function tt(R,E){let F=E.magFilter,te=E.minFilter;if(E.type===ci&&E.format!==Qi&&E.format!==cn&&e.has("OES_texture_float_linear")===!1&&((F!==kt||te!==kt&&te!==Vo)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=kt,te=te!==kt&&te!==Jt&&E.mipmaps.length>0?Vo:kt),n.texParameteri(R,n.TEXTURE_WRAP_S,Ue[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ue[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ue[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ct[F]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ct[te]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kt||E.minFilter!==tu&&E.minFilter!==An||E.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function pt(R,E){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),P(E));let te=E.source,K=d.get(te);K===void 0&&(K={},d.set(te,K));let le=Y(E);if(le!==R.__cacheKey){K[le]===void 0&&(K[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[le].usedTimes++;let fe=K[R.__cacheKey];fe!==void 0&&(K[R.__cacheKey].usedTimes--,fe.usedTimes===0&&B(E)),R.__cacheKey=le,R.__webglTexture=K[le].texture}return F}function j(R,E,F){return Math.floor(Math.floor(R/F)/E)}function ce(R,E,F,te){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,F,te,E.data);else{le.sort((Ae,C)=>Ae.start-C.start);let fe=0;for(let Ae=1;Ae<le.length;Ae++){let C=le[fe],q=le[Ae],ie=C.start+C.count,re=j(q.start,E.width,4),ve=j(C.start,E.width,4);q.start<=ie+1&&re===ve&&j(q.start+q.count-1,E.width,4)===re?C.count=Math.max(C.count,q.start+q.count-C.start):(++fe,le[fe]=q)}le.length=fe+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ae=0,C=le.length;Ae<C;Ae++){let q=le[Ae],ie=Math.floor(q.start/4),re=Math.ceil(q.count/4),ve=ie%E.width,_e=Math.floor(ie/E.width),Ge=re,ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,ve,_e,Ge,ne,F,te,E.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function ae(R,E,F){let te=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=n.TEXTURE_3D);let K=pt(R,E),le=E.source;t.bindTexture(te,R.__webglTexture,n.TEXTURE0+F);let fe=i.get(le);if(le.version!==fe.__version||K===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ne=ht.getPrimaries(ht.workingColorSpace),Ze=E.colorSpace===Rn?null:ht.getPrimaries(E.colorSpace),Pe=E.colorSpace===Rn||ne===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Z=y(E.image,!1,s.maxTextureSize);Z=Oe(E,Z);let ue=r.convert(E.format,E.colorSpace),Ae=r.convert(E.type),C=M(E.internalFormat,ue,Ae,E.normalized,E.colorSpace,E.isVideoTexture);tt(te,E);let q,ie=E.mipmaps,re=E.isVideoTexture!==!0,ve=fe.__version===void 0||K===!0,_e=le.dataReady,Ge=w(E,Z);if(E.isDepthTexture)C=x(E.format===cn,E.type),ve&&(re?t.texStorage2D(n.TEXTURE_2D,1,C,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,C,Z.width,Z.height,0,ue,Ae,null));else if(E.isDataTexture)if(ie.length>0){re&&ve&&t.texStorage2D(n.TEXTURE_2D,Ge,C,ie[0].width,ie[0].height);for(let ne=0,Ze=ie.length;ne<Ze;ne++)q=ie[ne],re?_e&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,q.width,q.height,ue,Ae,q.data):t.texImage2D(n.TEXTURE_2D,ne,C,q.width,q.height,0,ue,Ae,q.data);E.generateMipmaps=!1}else re?(ve&&t.texStorage2D(n.TEXTURE_2D,Ge,C,Z.width,Z.height),_e&&ce(E,Z,ue,Ae)):t.texImage2D(n.TEXTURE_2D,0,C,Z.width,Z.height,0,ue,Ae,Z.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,C,ie[0].width,ie[0].height,Z.depth);for(let ne=0,Ze=ie.length;ne<Ze;ne++)if(q=ie[ne],E.format!==Wi)if(ue!==null)if(re){if(_e)if(E.layerUpdates.size>0){let Pe=yu(q.width,q.height,E.format,E.type);for(let be of E.layerUpdates){let je=q.data.subarray(be*Pe/q.data.BYTES_PER_ELEMENT,(be+1)*Pe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,be,q.width,q.height,1,ue,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,Z.depth,ue,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,C,q.width,q.height,Z.depth,0,q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,Z.depth,ue,Ae,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,C,q.width,q.height,Z.depth,0,ue,Ae,q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&ve&&t.texStorage2D(n.TEXTURE_2D,Ge,C,ie[0].width,ie[0].height);for(let ne=0,Ze=ie.length;ne<Ze;ne++)q=ie[ne],E.format!==Wi?ue!==null?re?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,q.width,q.height,ue,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,C,q.width,q.height,0,q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?_e&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,q.width,q.height,ue,Ae,q.data):t.texImage2D(n.TEXTURE_2D,ne,C,q.width,q.height,0,ue,Ae,q.data)}else if(E.isDataArrayTexture)if(re){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ge,C,Z.width,Z.height,Z.depth),_e)if(E.layerUpdates.size>0){let ne=yu(Z.width,Z.height,E.format,E.type);for(let Ze of E.layerUpdates){let Pe=Z.data.subarray(Ze*ne/Z.data.BYTES_PER_ELEMENT,(Ze+1)*ne/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,Z.width,Z.height,1,ue,Ae,Pe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ae,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,ue,Ae,Z.data);else if(E.isData3DTexture)re?(ve&&t.texStorage3D(n.TEXTURE_3D,Ge,C,Z.width,Z.height,Z.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,Ae,Z.data)):t.texImage3D(n.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,ue,Ae,Z.data);else if(E.isFramebufferTexture){if(ve)if(re)t.texStorage2D(n.TEXTURE_2D,Ge,C,Z.width,Z.height);else{let ne=Z.width,Ze=Z.height;for(let Pe=0;Pe<Ge;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,C,ne,Ze,0,ue,Ae,null),ne>>=1,Ze>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ne=n.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ne){ne.appendChild(Z),f.add(E),ne.onpaint=je=>{let Gt=je.changedElements;for(let zi of f)Gt.includes(zi.image)&&(zi.needsUpdate=!0)},ne.requestPaint();return}let Ze;try{Ze=ne.getElementImageDefaultSize(Z)}catch(je){if(je.name!=="InvalidStateError")throw je;ne.requestPaint();return}let Pe=Math.ceil(Ze.width),be=Math.ceil(Ze.height);if(Pe===0||be===0)return;(ve||R.__width!==Pe||R.__height!==be)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pe,be,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Pe,R.__height=be),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Pe,height:be}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(re&&ve){let ne=We(ie[0]);t.texStorage2D(n.TEXTURE_2D,Ge,C,ne.width,ne.height)}for(let ne=0,Ze=ie.length;ne<Ze;ne++)q=ie[ne],re?_e&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,ue,Ae,q):t.texImage2D(n.TEXTURE_2D,ne,C,ue,Ae,q);E.generateMipmaps=!1}else if(re){if(ve){let ne=We(Z);t.texStorage2D(n.TEXTURE_2D,Ge,C,ne.width,ne.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ae,Z)}else t.texImage2D(n.TEXTURE_2D,0,C,ue,Ae,Z);b(E)&&E.mipmapsAutoUpdate===!0&&_(te),fe.__version=le.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Te(R,E,F){if(E.image.length!==6)return;let te=pt(R,E),K=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+F);let le=i.get(K);if(K.version!==le.__version||te===!0){t.activeTexture(n.TEXTURE0+F);let fe=ht.getPrimaries(ht.workingColorSpace),$=E.colorSpace===Rn?null:ht.getPrimaries(E.colorSpace),Z=E.colorSpace===Rn||fe===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=E.isCompressedTexture||E.image[0].isCompressedTexture,Ae=E.image[0]&&E.image[0].isDataTexture,C=[];for(let be=0;be<6;be++)!ue&&!Ae?C[be]=y(E.image[be],!0,s.maxCubemapSize):C[be]=Ae?E.image[be].image:E.image[be],C[be]=Oe(E,C[be]);let q=C[0],ie=r.convert(E.format,E.colorSpace),re=r.convert(E.type),ve=M(E.internalFormat,ie,re,E.normalized,E.colorSpace),_e=E.isVideoTexture!==!0,Ge=le.__version===void 0||te===!0,ne=K.dataReady,Ze=w(E,q);tt(n.TEXTURE_CUBE_MAP,E);let Pe;if(E.isDepthTexture){if(ve=x(E.format===cn,E.type),Ge)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,q.width,q.height);else for(let be=0;be<6;be++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,q.width,q.height,0,ie,re,null)}else if(ue){_e&&Ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,ve,q.width,q.height);for(let be=0;be<6;be++){Pe=C[be].mipmaps;for(let je=0;je<Pe.length;je++){let Gt=Pe[je];E.format!==Wi?ie!==null?_e?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,0,0,Gt.width,Gt.height,ie,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,ve,Gt.width,Gt.height,0,Gt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,0,0,Gt.width,Gt.height,ie,re,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je,ve,Gt.width,Gt.height,0,ie,re,Gt.data)}}}else{if(Pe=E.mipmaps,_e&&Ge){Pe.length>0&&Ze++;let be=We(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,ve,be.width,be.height)}for(let be=0;be<6;be++)if(Ae){_e?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,C[be].width,C[be].height,ie,re,C[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,C[be].width,C[be].height,0,ie,re,C[be].data);for(let je=0;je<Pe.length;je++){let zi=Pe[je].image[be].image;_e?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,0,0,zi.width,zi.height,ie,re,zi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,ve,zi.width,zi.height,0,ie,re,zi.data)}}else{_e?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie,re,C[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,ie,re,C[be]);for(let je=0;je<Pe.length;je++){let Gt=Pe[je];_e?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,0,0,ie,re,Gt.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,je+1,ve,ie,re,Gt.image[be])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),le.__version=K.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function ge(R,E,F,te,K,le){let fe=r.convert(F.format,F.colorSpace),$=r.convert(F.type),Z=M(F.internalFormat,fe,$,F.normalized,F.colorSpace),ue=i.get(E),Ae=i.get(F);if(Ae.__renderTarget=E,!ue.__hasExternalTextures){let C=Math.max(1,E.width>>le),q=Math.max(1,E.height>>le);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,le,Z,C,q,E.depth,0,fe,$,null):t.texImage2D(K,le,Z,C,q,0,fe,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,K,Ae.__webglTexture,0,Et(E)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,K,Ae.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(R,E,F){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let te=E.depthTexture,K=te&&te.isDepthTexture?te.type:null,le=x(E.stencilBuffer,K),fe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),le,E.width,E.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),le,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,R)}else{let te=E.textures;for(let K=0;K<te.length;K++){let le=te[K],fe=r.convert(le.format,le.colorSpace),$=r.convert(le.type),Z=M(le.internalFormat,fe,$,le.normalized,le.colorSpace);oe(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),Z,E.width,E.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),Z,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Z,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(R,E,F){let te=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(E.depthTexture);K.__renderTarget=E;let le=te?E.depthTexture.image[0]:E.depthTexture.image;(!K.__webglTexture||le.width!==E.width||le.height!==E.height)&&(le.width=E.width,le.height=E.height,E.depthTexture.needsUpdate=!0),te?ye(E.depthTexture,0):xe(E.depthTexture,0);let fe=K.__webglTexture,$=Et(E),Z=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,ue=E.depthTexture.format===cn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Qi)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,fe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,fe,0);else if(E.depthTexture.format===cn)oe(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,fe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(R){let E=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let K=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",K)};te.addEventListener("dispose",K),E.__depthDisposeCallback=K}E.__boundDepthTexture=te}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(F)for(let te=0;te<6;te++)Ne(E.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],R,0):Ne(E.__webglFramebuffer,R,0);else if(F){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=n.createRenderbuffer(),Ye(E.__webglDepthbuffer[te],R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,le)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ye(E.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(R,E,F){let te=i.get(R);E!==void 0&&ge(te.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&st(R)}function gt(R){let E=R.texture,F=i.get(R),te=i.get(E);R.addEventListener("dispose",z),P(R);let K=R.textures,le=R.isWebGLCubeRenderTarget===!0,fe=K.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=E.version,a.memory.textures++),le){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let Z=0;Z<E.mipmaps.length;Z++)F.__webglFramebuffer[$][Z]=n.createFramebuffer()}else F.__webglFramebuffer[$]=n.createFramebuffer()}else{if(E.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)F.__webglFramebuffer[$]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(fe)for(let $=0,Z=K.length;$<Z;$++){let ue=i.get(K[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&oe(R)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let Z=K[$];F.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let ue=r.convert(Z.format,Z.colorSpace),Ae=r.convert(Z.type),C=M(Z.internalFormat,ue,Ae,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=Et(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,C,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,F.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),tt(n.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)ge(F.__webglFramebuffer[$][Z],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else ge(F.__webglFramebuffer[$],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let $=0,Z=K.length;$<Z;$++){let ue=K[$],Ae=i.get(ue),C=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Ae.__webglTexture),tt(C,ue),ge(F.__webglFramebuffer,R,ue,n.COLOR_ATTACHMENT0+$,C,0),b(ue)&&_(C)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),tt($,E),E.mipmaps.length>0)for(let Z=0;Z<E.mipmaps.length;Z++)ge(F.__webglFramebuffer[Z],R,E,n.COLOR_ATTACHMENT0,$,Z);else ge(F.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,$,0);b(E)?_($):E.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&st(R)}function D(R){let E=R.textures;for(let F=0,te=E.length;F<te;F++){let K=E[F];if(b(K)&&K.mipmapsAutoUpdate===!0){let le=S(R),fe=i.get(K).__webglTexture;t.bindTexture(le,fe),_(le),t.unbindTexture()}}}let Ht=[];function rt(R){if(R.samples>0){if(oe(R)===!1){let E=R.textures,F=R.width,te=R.height,K=n.COLOR_BUFFER_BIT,le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(R),$=E.length>1;if($)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(E[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,F,te,0,0,F,te,K,n.NEAREST),l===!0&&(Ht.length=0,Ht.push(n.COLOR_ATTACHMENT0+ue),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(E[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Et(R){return Math.min(s.maxSamples,R.samples)}function oe(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(R){let E=a.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Oe(R,E){let F=R.colorSpace,te=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==Sr&&F!==Rn&&(ht.getTransfer(F)===_t?(te!==Wi||K!==pi)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",F)),E}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xe,this.resetTextureUnits=Q,this.getTextureUnits=de,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=ze,this.setTextureCube=ye,this.rebindTextures=ct,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=oe,this.dispose=G}function Nx(n,e){function t(i,s=Rn){let r,a=ht.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===nu)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===ou)return n.RGB;if(i===Wi)return n.RGBA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===cn)return n.DEPTH_STENCIL;if(i===Yo)return n.RED;if(i===$o)return n.RED_INTEGER;if(i===$n)return n.RG;if(i===Zo)return n.RG_INTEGER;if(i===Ko)return n.RGBA_INTEGER;if(i===ea||i===ta||i===ia||i===na)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===jo||i===Qo||i===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===il||i===nl||i===sl||i===rl||i===sa||i===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tl||i===il)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sl)return r.COMPRESSED_R11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ol||i===ll||i===cl||i===ul||i===hl||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===xl||i===yl||i===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ol)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===El||i===Tl||i===ra||i===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===El)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new si({vertexShader:kx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends en{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Cu,m={},y=t.getContextAttributes(),b=null,_=null,S=[],M=[],x=new ee,w=null,P=null,A=new Kt;A.viewport=new nt;let L=new Kt;L.viewport=new nt;let z=[A,L],N=new Go,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let xe=S[Y];return xe===void 0&&(xe=new Us,S[Y]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Y){let xe=S[Y];return xe===void 0&&(xe=new Us,S[Y]=xe),xe.getGripSpace()},this.getHand=function(Y){let xe=S[Y];return xe===void 0&&(xe=new Us,S[Y]=xe),xe.getHandSpace()};function X(Y){let xe=M.indexOf(Y.inputSource);if(xe===-1)return;let we=S[xe];we!==void 0&&(we.update(Y.inputSource,Y.frame,c||a),we.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<S.length;Y++){let xe=M[Y];xe!==null&&(M[Y]=null,S[Y].disconnect(xe))}U=null,G=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),d=null,h=null,f=null,s=null,_=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ze=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?cn:Qi,ze=y.stencil?hs:Si);let Ue={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Ft(h.textureWidth,h.textureHeight,{format:Wi,type:pi,depthTexture:new Vi(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ft(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let xe=0;xe<Y.removed.length;xe++){let we=Y.removed[xe],ze=M.indexOf(we);ze>=0&&(M[ze]=null,S[ze].disconnect(we))}for(let xe=0;xe<Y.added.length;xe++){let we=Y.added[xe],ze=M.indexOf(we);if(ze===-1){for(let Ue=0;Ue<S.length;Ue++)if(Ue>=M.length){M.push(we),ze=Ue;break}else if(M[Ue]===null){M[Ue]=we,ze=Ue;break}if(ze===-1)break}let ye=S[ze];ye&&ye.connect(we)}}function W(Y,xe){xe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(xe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let xe=Y.near,we=Y.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),N.near=L.near=A.near=xe,N.far=L.far=A.far=we,(U!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,G=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let ze=Y.parent,ye=N.cameras;W(N,ze);for(let Ue=0;Ue<ye.length;Ue++)W(ye[Ue],ze);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,N,ze)};function Q(Y,xe,we){we===null?Y.matrix.copy(xe.matrixWorld):(Y.matrix.copy(we.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(xe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(xe.projectionMatrix),Y.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return m[Y]};let de=null;function Ee(Y,xe){if(u=xe.getViewerPose(c||a),p=xe,u!==null){let we=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ze=!1;we.length!==N.cameras.length&&(N.cameras.length=0,ze=!0);for(let Fe=0;Fe<we.length;Fe++){let tt=we[Fe],pt=null;if(d!==null)pt=d.getViewport(tt);else{let ce=f.getViewSubImage(h,tt);pt=ce.viewport,Fe===0&&(e.setRenderTargetTextures(_,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(_))}let j=z[Fe];j===void 0&&(j=new Kt,j.layers.enable(Fe),j.viewport=new nt,z[Fe]=j),j.matrix.fromArray(tt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(tt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(pt.x,pt.y,pt.width,pt.height),Fe===0&&(N.matrix.copy(j.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ze===!0&&N.cameras.push(j)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Fe=f.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(ye&&ye.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<we.length;Fe++){let tt=we[Fe].camera;if(tt){let pt=m[tt];pt||(pt=new kr,m[tt]=pt);let j=f.getCameraImage(tt);pt.sourceTexture=j}}}}for(let we=0;we<S.length;we++){let ze=M[we],ye=S[we];ze!==null&&ye!==void 0&&ye.update(ze,xe,c||a)}de&&de(Y,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let Xe=new Jd;Xe.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){de=Y},this.dispose=function(){}}},zx=new Ke,lf=new qe;lf.set(-1,0,0,0,1,0,0,0,1);function Ux(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,gu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),b=y.envMap,_=y.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fx(n,e,t,i){let s={},r={};function a(y,b){let _=b.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",g));let S=b.program;i.updateUBOMapping(y,S);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let b=n.createBuffer(),_=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,x=_.length;M<x;M++){let w=_[M];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)u(w[P],M,P,S);else u(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,b,_,S){if(h(y,b,_,S)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let A=x[P],L=v(A,!0);f(A,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function f(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function h(y,b,_,S){let M=y.value,x=b+"_"+_;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],P=!1;for(let A=0;A<M.length;A++)d(M[A],w,A)===!0&&(P=!0);return P}return d(M,S,x)}function d(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let S=b[_];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,_=0,S=16;for(let x=0,w=b.length;x<w;x++){let P=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,L=P.length;A<L;A++){let z=P[A],N=Array.isArray(z.value)?z.value:[z.value],U=Array.isArray(b[x])||Array.isArray(z.value),G=_;for(let B=0,J=N.length;B<J;B++){let W=N[B],Q=v(W,U),de=_%S,Ee=de%Q.boundary,Xe=de+Ee;_+=Ee,Xe!==0&&S-Xe<Q.storage&&(_+=S-Xe),B===0&&(G=_),_+=Q.storage}let X=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new X((_-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let M=_%S;return M>0&&(_+=S-M),y.__size=_,y.__cache={},this}function v(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(y){let b=y.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function Bx(){return un===null&&(un=new Cr(Ox,16,16,$n,ui),un.name="DFG_LUT",un.minFilter=Jt,un.magFilter=Jt,un.wrapS=ji,un.wrapT=ji,un.generateMipmaps=!1,un.needsUpdate=!0),un}var Nl=class{constructor(e={}){let{canvas:t=xd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=pi}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,g=new Set([Ko,Zo,$o]),m=new Set([pi,Si,$s,hs,qo,Xo]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,z=null,N=null,U=null,G=null;this._outputColorSpace=xi;let X=0,B=0,J=null,W=-1,Q=null,de=new nt,Ee=new nt,Xe=null,Y=new he(0),xe=0,we=t.width,ze=t.height,ye=1,Ue=null,Ct=null,Fe=new nt(0,0,we,ze),tt=new nt(0,0,we,ze),pt=!1,j=new On,ce=new vo,ae=!1,Te=!1,ge=new Ke,Ye=new I,Ne=new nt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function gt(){return J===null?ye:1}let D=i;function Ht(T,k){return t.getContext(T,k)}let rt,Et,oe,Dt,Oe,We,R,E,F,te,K,le,fe,$,Z,ue,Ae,C,q,ie,re,ve,_e;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",be,!1),D===null){let k="webgl2";if(D=Ht(k,T),D===null)throw Ht(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(T){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Be("WebGLRenderer: "+T.message),T}function Ge(){rt=new Jg(D),rt.init(),re=new Nx(D,rt),Et=new Bg(D,rt,e,re),oe=new Px(D,rt),Et.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),N=D.createFramebuffer(),U=D.createFramebuffer(),G=D.createFramebuffer(),Dt=new ev(D),Oe=new vx,We=new Lx(D,rt,oe,Oe,Et,re,Dt),R=new Kg(A),E=new Qp(D),ve=new Fg(D,E),F=new jg(D,E,Dt,ve),te=new iv(D,F,E,ve,Dt),C=new tv(D,Et,We),Z=new Hg(Oe),K=new gx(A,R,rt,Et,ve,Z),le=new Ux(A,Oe),fe=new yx,$=new Tx(rt),Ae=new Ug(A,R,oe,te,p,l),ue=new Ix(A,te,Et),_e=new Fx(D,Dt,Et,oe),q=new Og(D,rt,Dt),ie=new Qg(D,rt,Dt),Dt.programs=K.programs,A.capabilities=Et,A.extensions=rt,A.properties=Oe,A.renderLists=fe,A.shadowMap=ue,A.state=oe,A.info=Dt}v!==pi&&(P=new sv(v,t.width,t.height,o,s,r));let ne=new Iu(A,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(T){T===void 0||T===ye||(ye=T,this.setSize(we,ze,!1))},this.getSize=function(T){return T.set(we,ze)},this.setSize=function(T,k,V=!0){if(ne.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}we=T,ze=k,t.width=Math.floor(T*ye),t.height=Math.floor(k*ye),V===!0&&(t.style.width=T+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(we*ye,ze*ye).floor()},this.setDrawingBufferSize=function(T,k,V){we=T,ze=k,ye=V,t.width=Math.floor(T*V),t.height=Math.floor(k*V),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(v===pi){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(de)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,k,V,O){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,k,V,O),oe.viewport(de.copy(Fe).multiplyScalar(gt()).round())},this.getScissor=function(T){return T.copy(tt)},this.setScissor=function(T,k,V,O){T.isVector4?tt.set(T.x,T.y,T.z,T.w):tt.set(T,k,V,O),oe.scissor(Ee.copy(tt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(T){oe.setScissorTest(pt=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){Ct=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,V=!0){let O=0;if(T){let H=!1;if(J!==null){let pe=J.texture.format;H=g.has(pe)}if(H){let pe=J.texture.type,Re=m.has(pe),me=Ae.getClearColor(),Se=Ae.getClearAlpha(),ke=me.r,Ve=me.g,ut=me.b;Re?(y[0]=ke,y[1]=Ve,y[2]=ut,y[3]=Se,D.clearBufferuiv(D.COLOR,0,y)):(b[0]=ke,b[1]=Ve,b[2]=ut,b[3]=Se,D.clearBufferiv(D.COLOR,0,b))}else O|=D.COLOR_BUFFER_BIT}k&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P!==null&&P.dispose(),Ae.dispose(),fe.dispose(),$.dispose(),We.dispose(),Oe.dispose(),R.dispose(),te.dispose(),F.dispose(),ve.dispose(),_e.dispose(),K.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Hu),ne.removeEventListener("sessionend",Gu),Kn.stop()};function Ze(T){T.preventDefault(),fu("WebGLRenderer: Context Lost."),L=!0}function Pe(){fu("WebGLRenderer: Context Restored."),L=!1;let T=Dt.autoReset,k=ue.enabled,V=ue.autoUpdate,O=ue.needsUpdate,H=ue.type;Ge(),Dt.autoReset=T,ue.enabled=k,ue.autoUpdate=V,ue.needsUpdate=O,ue.type=H}function be(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function je(T){let k=T.target;k.removeEventListener("dispose",je),Gt(k)}function Gt(T){zi(T),Oe.remove(T)}function zi(T){let k=Oe.get(T).programs;k!==void 0&&(k.forEach(function(V){K.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,V,O,H,pe){k===null&&(k=st);let Re=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=Pf(T,k,V,O,H);oe.setMaterial(O,Re);let Se=V.index,ke=1;if(O.wireframe===!0){if(Se=F.getWireframeAttribute(V),Se===void 0)return;ke=2}let Ve=V.drawRange,ut=V.attributes.position,Ie=Ve.start*ke,at=(Ve.start+Ve.count)*ke;pe!==null&&(Ie=Math.max(Ie,pe.start*ke),at=Math.min(at,(pe.start+pe.count)*ke)),Se!==null?(Ie=Math.max(Ie,0),at=Math.min(at,Se.count)):ut!=null&&(Ie=Math.max(Ie,0),at=Math.min(at,ut.count));let zt=at-Ie;if(zt<0||zt===1/0)return;ve.setup(H,O,me,V,Se);let Rt,Tt=q;if(Se!==null&&(Rt=E.get(Se),Tt=ie,Tt.setIndex(Rt)),H.isMesh)O.wireframe===!0?(oe.setLineWidth(O.wireframeLinewidth*gt()),Tt.setMode(D.LINES)):Tt.setMode(D.TRIANGLES);else if(H.isLine){let ei=O.linewidth;ei===void 0&&(ei=1),oe.setLineWidth(ei*gt()),H.isLineSegments?Tt.setMode(D.LINES):H.isLineLoop?Tt.setMode(D.LINE_LOOP):Tt.setMode(D.LINE_STRIP)}else H.isPoints?Tt.setMode(D.POINTS):H.isSprite&&Tt.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ei=H._multiDrawStarts,Ce=H._multiDrawCounts,oi=H._multiDrawCount,vt=Se?E.get(Se).bytesPerElement:1,Jn=Oe.get(O).currentProgram.getUniforms();for(let ti=0;ti<oi;ti++)Jn.setValue(D,"_gl_DrawID",ti),Tt.render(ei[ti]/vt,Ce[ti])}else if(H.isInstancedMesh)Tt.renderInstances(Ie,zt,H.count);else if(V.isInstancedBufferGeometry){let ei=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,ei);Tt.renderInstances(Ie,zt,Ce)}else Tt.render(Ie,zt)};function Bu(T,k,V,O){z!==null&&T.isNodeMaterial&&z.setObject(O,T),ae===!0&&Z.setState(T,V,!1),T.transparent===!0&&T.side===Je&&T.forceSinglePass===!1?(T.side=qt,T.needsUpdate=!0,hr(T,k,O),T.side=Xn,T.needsUpdate=!0,hr(T,k,O),T.side=Je):hr(T,k,O)}this.compile=function(T,k,V=null){V===null&&(V=T),z!==null&&z.renderStart(T,k,V),M=$.get(V),M.init(k),w.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),T!==V&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),Te=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,Te),ae===!0&&Z.setGlobalState(this.clippingPlanes,k),z!==null&&ue.render(M.state.shadowsArray,V,k);let O=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Re=0;Re<pe.length;Re++){let me=pe[Re];Bu(me,V,k,H),O.add(me)}else Bu(pe,V,k,H),O.add(pe)}),M=w.pop(),z!==null&&z.renderEnd(),O},this.compileAsync=function(T,k,V=null){let O=this.compile(T,k,V);return new Promise(H=>{function pe(){if(O.forEach(function(Re){let Se=Oe.get(Re).currentProgram;(Se===void 0||Se.isReady())&&O.delete(Re)}),O.size===0){H(T);return}setTimeout(pe,10)}rt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Jl=null;function Cf(T){Jl&&Jl(T)}function Hu(){Kn.stop()}function Gu(){Kn.start()}let Kn=new Jd;Kn.setAnimationLoop(Cf),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(T){Jl=T,ne.setAnimationLoop(T),T===null?Kn.stop():Kn.start()},ne.addEventListener("sessionstart",Hu),ne.addEventListener("sessionend",Gu),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(T,k);let V=ne.enabled===!0&&ne.isPresenting===!0,O=P!==null&&(J===null||V)&&P.begin(A,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,J),M=$.get(T,w.length),M.init(k),M.state.textureUnits=We.getTextureUnits(),w.push(M),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ce.setFromArrayCamera(k):j.setFromProjectionMatrix(ge,Ci,k.reversedDepth),Te=this.localClippingEnabled,ae=Z.init(this.clippingPlanes,Te),S=fe.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Re=A.xr.getDepthSensingMesh();Re!==null&&jl(Re,k,-1/0,A.sortObjects)}jl(T,k,0,A.sortObjects),S.finish(),z!==null&&z.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(Ue,Ct),ct=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,ct&&Ae.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ae===!0&&Z.beginShadows();let H=M.state.shadowsArray;if(ue.render(H,T,k),ae===!0&&Z.endShadows(),(O&&P.hasRenderPass())===!1){let Re=S.opaque,me=S.transmissive;if(M.setupLights(),k.isArrayCamera){let Se=k.cameras;if(me.length>0)for(let ke=0,Ve=Se.length;ke<Ve;ke++){let ut=Se[ke];Wu(Re,me,T,ut)}ct&&Ae.render(T);for(let ke=0,Ve=Se.length;ke<Ve;ke++){let ut=Se[ke];Vu(S,T,ut,ut.viewport)}}else me.length>0&&Wu(Re,me,T,k),ct&&Ae.render(T),Vu(S,T,k)}J!==null&&B===0&&(We.updateMultisampleRenderTarget(J),We.updateRenderTargetMipmap(J)),O&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),ve.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(M=w[w.length-1],We.setTextureUnits(M.state.textureUnits),ae===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,z!==null&&z.renderEnd()};function jl(T,k,V,O){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Re=k.isArrayCamera?ce:j;if(!T.frustumCulled||T.intersectsFrustum(Re)){O&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let me=te.update(T),Se=T.material;Se.visible&&S.push(T,me,Se,V,Ne.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Re=k.isArrayCamera?ce:j;if(!T.frustumCulled||T.intersectsFrustum(Re)){let me=te.update(T),Se=T.material;if(O&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ne.copy(me.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Se)){let ke=me.groups;for(let Ve=0,ut=ke.length;Ve<ut;Ve++){let Ie=ke[Ve],at=Se[Ie.materialIndex];at&&at.visible&&S.push(T,me,at,V,Ne.z,Ie,k)}}else Se.visible&&S.push(T,me,Se,V,Ne.z,null,k)}}}let pe=T.children;for(let Re=0,me=pe.length;Re<me;Re++)jl(pe[Re],k,V,O)}function Vu(T,k,V,O){let{opaque:H,transmissive:pe,transparent:Re}=T;M.setupLightsView(V),ae===!0&&Z.setGlobalState(A.clippingPlanes,V),O&&oe.viewport(de.copy(O)),H.length>0&&ba(H,k,V),pe.length>0&&ba(pe,k,V),Re.length>0&&ba(Re,k,V),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Wu(T,k,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){let Ie=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new Ft(1,1,{generateMipmaps:!0,type:Ie?ui:pi,minFilter:An,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let pe=M.state.transmissionRenderTarget[O.id],Re=O.viewport||de;pe.setSize(Re.z*A.transmissionResolutionScale,Re.w*A.transmissionResolutionScale);let me=A.getRenderTarget(),Se=A.getActiveCubeFace(),ke=A.getActiveMipmapLevel();A.setRenderTarget(pe),A.getClearColor(Y),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),ct&&Ae.render(V);let Ve=A.toneMapping;A.toneMapping=Pi;let ut=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),ae===!0&&Z.setGlobalState(A.clippingPlanes,O),ba(T,V,O),We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let at=0,zt=k.length;at<zt;at++){let Rt=k[at],{object:Tt,geometry:ei,material:Ce,group:oi}=Rt;if(Ce.side===Je&&Tt.layers.test(O.layers)){let vt=Ce.side;Ce.side=qt,Ce.needsUpdate=!0,qu(Tt,V,O,ei,Ce,oi),Ce.side=vt,Ce.needsUpdate=!0,Ie=!0}}Ie===!0&&(We.updateMultisampleRenderTarget(pe),We.updateRenderTargetMipmap(pe))}A.setRenderTarget(me,Se,ke),A.setClearColor(Y,xe),ut!==void 0&&(O.viewport=ut),A.toneMapping=Ve}function ba(T,k,V){let O=k.isScene===!0?k.overrideMaterial:null;for(let H=0,pe=T.length;H<pe;H++){let Re=T[H],{object:me,geometry:Se,group:ke}=Re,Ve=Re.material;Ve.allowOverride===!0&&O!==null&&(Ve=O),me.layers.test(V.layers)&&qu(me,k,V,Se,Ve,ke)}}function qu(T,k,V,O,H,pe){z!==null&&H.isNodeMaterial&&z.setObject(T,H),T.onBeforeRender(A,k,V,O,H,pe),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(A,k,V,O,T,pe),H.transparent===!0&&H.side===Je&&H.forceSinglePass===!1?(H.side=qt,H.needsUpdate=!0,A.renderBufferDirect(V,k,O,H,T,pe),H.side=Xn,H.needsUpdate=!0,A.renderBufferDirect(V,k,O,H,T,pe),H.side=Je):A.renderBufferDirect(V,k,O,H,T,pe),T.onAfterRender(A,k,V,O,H,pe)}function Xu(T){let k=0;for(let V of T)V.texture!==null&&k++;return k}function hr(T,k,V){k.isScene!==!0&&(k=st);let O=Oe.get(T),H=M.state.lights,pe=M.state.shadowsArray,Re=H.state.version,me=K.getParameters(T,H.state,pe,k,V,M.state.lightProbeGridArray),Se=K.getProgramCacheKey(me),ke=O.programs;O.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,O.fog=k.fog;let Ve=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;O.envMap=R.get(T.envMap||O.environment,Ve),O.envMapRotation=O.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",je),ke=new Map,O.programs=ke,O.programVariants=new Map);let ut=ke.get(Se);if(ut!==void 0){if(O.currentProgram===ut&&O.lightsStateVersion===Re)return $u(T,me),ut}else me.uniforms=K.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,V,me),T.onBeforeCompile(me,A),ut=K.acquireProgram(me,Se),ke.set(Se,ut),O.uniforms=me.uniforms;let Ie=O.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=Z.uniform),$u(T,me),O.needsLights=Nf(T),O.lightsStateVersion=Re,O.needsLights&&(Ie.ambientLightColor.value=H.state.ambient,Ie.sunLights.value=H.state.sun,Ie.sunLightShadows.value=H.state.sunShadow,Ie.directionalLights.value=H.state.directional,Ie.directionalLightShadows.value=H.state.directionalShadow,Ie.spotLights.value=H.state.spot,Ie.spotLightShadows.value=H.state.spotShadow,Ie.rectAreaLights.value=H.state.rectArea,Ie.ltc_1.value=H.state.rectAreaLTC1,Ie.ltc_2.value=H.state.rectAreaLTC2,Ie.pointLights.value=H.state.point,Ie.pointLightShadows.value=H.state.pointShadow,Ie.hemisphereLights.value=H.state.hemi,Ie.sunShadowMatrix.value=H.state.sunShadowMatrix,Ie.sunShadowCascade.value=H.state.sunShadowCascade,Ie.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ie.spotLightMatrix.value=H.state.spotLightMatrix,Ie.spotLightMap.value=H.state.spotLightMap,Ie.pointShadowMatrix.value=H.state.pointShadowMatrix),O.numLightProbeGrids=Xu(M.state.lightProbeGridArray),O.currentProgram=ut,O.uniformsList=null,ut}function If(T,k,V,O,H){let pe=Oe.get(T),Re=pe.currentProgram.id+","+O+","+H,me=pe.programVariants.get(Re);return me===void 0?(me=hr(T,k,V),pe.programVariants.set(Re,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=H),me}function Yu(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ks.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function $u(T,k){let V=Oe.get(T);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function Pf(T,k,V,O,H){k.isScene!==!0&&(k=st),We.resetTextureUnits();let pe=k.fog,Re=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?k.environment:null,me=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ht.workingColorSpace,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,ke=R.get(O.envMap||Re,Se),Ve=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ut=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ie=!!V.morphAttributes.position,at=!!V.morphAttributes.normal,zt=!!V.morphAttributes.color,Rt=Pi;O.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Rt=A.toneMapping);let Tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ei=Tt!==void 0?Tt.length:0,Ce=Oe.get(O),oi=M.state.lights;if(ae===!0&&(Te===!0||T!==Q)){let It=T===Q&&O.id===W;Z.setState(O,T,It)}let vt=!1,Jn=!1;O.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==oi.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==ke||O.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Z.numPlanes||Ce.numIntersection!==Z.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==ut||Ce.morphTargets!==Ie||Ce.morphNormals!==at||Ce.morphColors!==zt||Ce.morphTargetsCount!==ei||Ce.numLightProbeGrids!==Xu(M.state.lightProbeGridArray)?vt=!0:(Ce.outputColorSpace!==me||Ce.toneMapping!==Rt)&&(Jn=!0):(vt=!0,Ce.__version=O.version);let ti=Ce.currentProgram;(vt===!0||Jn===!0)&&(ti=Jn===!0?If(O,k,H,me,Rt):hr(O,k,H),z&&O.isNodeMaterial&&z.onUpdateProgram(O,ti,Ce));let Ma=!1,Ln=!1,jn=!1,mt=ti.getUniforms(),$t=Ce.uniforms;if(oe.useProgram(ti.program)&&(Ma=!0,Ln=!0,jn=!0),O.id!==W&&(W=O.id,Ln=!0),Ma||Q!==T){oe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(D,"projectionMatrix",T.projectionMatrix),mt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Wt=mt.map.cameraPosition;Wt!==void 0&&Wt.setValue(D,Ye.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&mt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ln=!0,jn=!0)}if(Ce.needsLights&&(oi.state.sunShadowMap.length>0&&mt.setValue(D,"sunShadowMap",oi.state.sunShadowMap,We),oi.state.directionalShadowMap.length>0&&mt.setValue(D,"directionalShadowMap",oi.state.directionalShadowMap,We),oi.state.spotShadowMap.length>0&&mt.setValue(D,"spotShadowMap",oi.state.spotShadowMap,We),oi.state.pointShadowMap.length>0&&mt.setValue(D,"pointShadowMap",oi.state.pointShadowMap,We)),H.isSkinnedMesh){mt.setOptional(D,H,"bindMatrix"),mt.setOptional(D,H,"bindMatrixInverse");let It=H.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(D,"boneTexture",It.boneTexture,We))}H.isBatchedMesh&&(mt.setOptional(D,H,"batchingTexture"),mt.setValue(D,"batchingTexture",H._matricesTexture,We),mt.setOptional(D,H,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",H._indirectTexture,We),mt.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",H._colorsTexture,We));let Ui=V.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&C.update(H,V,ti),(Ln||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,mt.setValue(D,"receiveShadow",H.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&k.environment!==null&&($t.envMapIntensity.value=k.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=Bx()),Ln){if(mt.setValue(D,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&Lf($t,jn),pe&&O.fog===!0&&le.refreshFogUniforms($t,pe),le.refreshMaterialUniforms($t,O,ye,ze,M.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let It=_,Wt=0;for(let Zi of M.state.lightProbeGridArray)Zi.texture!==null&&(It.textures[Wt]=Zi.texture,It.min[Wt]=Zi.boundingBox.min,It.max[Wt]=Zi.boundingBox.max,It.resolution[Wt]=Zi.resolution,It.intensity[Wt]=Zi.intensity,Wt++);for(let Zi in It)It[Zi].length=Wt;$t.probesSH.value=It.textures,$t.probesMin.value=It.min,$t.probesMax.value=It.max,$t.probesResolution.value=It.resolution,$t.probesIntensity.value=It.intensity}Ks.upload(D,Yu(Ce),$t,We)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ks.upload(D,Yu(Ce),$t,We),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&mt.setValue(D,"center",H.center),mt.setValue(D,"modelViewMatrix",H.modelViewMatrix),mt.setValue(D,"normalMatrix",H.normalMatrix),mt.setValue(D,"modelMatrix",H.matrixWorld),O.uniformsGroups!==void 0){let It=O.uniformsGroups;for(let Wt=0,Zi=It.length;Wt<Zi;Wt++){let Ku=It[Wt];_e.update(Ku,ti),_e.bind(Ku,ti)}}return ti}function Lf(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Nf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,k,V){let O=Oe.get(T);O.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Oe.get(T.texture).__webglTexture=k,Oe.get(T.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let V=Oe.get(T);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,V=0){J=T,X=k,B=V;let O=null,H=!1,pe=!1;if(T){let me=Oe.get(T);if(me.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(D.FRAMEBUFFER,me.__webglFramebuffer),de.copy(T.viewport),Ee.copy(T.scissor),Xe=T.scissorTest,oe.viewport(de),oe.scissor(Ee),oe.setScissorTest(Xe),W=-1;return}else if(me.__webglFramebuffer===void 0)We.setupRenderTarget(T);else if(me.__hasExternalTextures)We.rebindTextures(T,Oe.get(T.texture).__webglTexture,Oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ve=T.depthTexture;if(me.__boundDepthTexture!==Ve){if(Ve!==null&&Oe.has(Ve)&&(T.width!==Ve.image.width||T.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(T)}}let Se=T.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let ke=Oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[k])?O=ke[k][V]:O=ke[k],H=!0):T.samples>0&&We.useMultisampledRTT(T)===!1?O=Oe.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[V]:O=ke,de.copy(T.viewport),Ee.copy(T.scissor),Xe=T.scissorTest}else de.copy(Fe).multiplyScalar(ye).round(),Ee.copy(tt).multiplyScalar(ye).round(),Xe=pt;if(V!==0&&(O=N),oe.bindFramebuffer(D.FRAMEBUFFER,O)&&oe.drawBuffers(T,O),oe.viewport(de),oe.scissor(Ee),oe.setScissorTest(Xe),H){let me=Oe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,me.__webglTexture,V)}else if(pe){let me=k;for(let Se=0;Se<T.textures.length;Se++){let ke=Oe.get(T.textures[Se]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Se,ke.__webglTexture,V,me)}}else if(T!==null&&V!==0){let me=Oe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,me.__webglTexture,V)}W=-1};function Zu(T){let k=Oe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Et.textureFormatReadable(T.format),k.__typeReadable=Et.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,V,O,H,pe,Re,me=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Array.isArray(Se)&&(Se=Se[0]),Se){let ke=oe.getBoundFramebuffer(D.READ_FRAMEBUFFER);oe.bindFramebuffer(D.READ_FRAMEBUFFER,Se);try{let Ve=T.textures[me],ut=Ve.format,Ie=Ve.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me);let at=Zu(Ve);if(at.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-O&&V>=0&&V<=T.height-H&&D.readPixels(k,V,O,H,re.convert(ut),re.convert(Ie),pe)}finally{oe.bindFramebuffer(D.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,k,V,O,H,pe,Re,me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Array.isArray(Se)&&(Se=Se[0]),Se)if(k>=0&&k<=T.width-O&&V>=0&&V<=T.height-H){let ke=oe.getBoundFramebuffer(D.READ_FRAMEBUFFER);oe.bindFramebuffer(D.READ_FRAMEBUFFER,Se);let Ve=T.textures[me],ut=Ve.format,Ie=Ve.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+me);let at=Zu(Ve);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.bufferData(D.PIXEL_PACK_BUFFER,pe.byteLength,D.STREAM_READ),D.readPixels(k,V,O,H,re.convert(ut),re.convert(Ie),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),oe.bindFramebuffer(D.READ_FRAMEBUFFER,ke);let Rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await _d(D,Rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,zt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(zt),D.deleteSync(Rt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,V=0){let O=Math.pow(2,-V),H=Math.floor(T.image.width*O),pe=Math.floor(T.image.height*O),Re=k!==null?k.x:0,me=k!==null?k.y:0;We.setTexture2D(T,0),oe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Re,me,H,pe),oe.unbindTexture()},this.copyTextureToTexture=function(T,k,V=null,O=null,H=0,pe=0){let Re,me,Se,ke,Ve,ut,Ie,at,zt,Rt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(V!==null)Re=V.max.x-V.min.x,me=V.max.y-V.min.y,Se=V.isBox3?V.max.z-V.min.z:1,ke=V.min.x,Ve=V.min.y,ut=V.isBox3?V.min.z:0;else{let mt=Math.pow(2,-H);Re=Math.floor(T.width*mt),me=Math.floor(T.height*mt),T.isDataArrayTexture?Se=Rt.depth:T.isData3DTexture?Se=Math.floor(Rt.depth*mt):Se=1,ke=0,Ve=0,ut=0}O!==null?(Ie=O.x,at=O.y,zt=O.z):(Ie=0,at=0,zt=0);let Tt=re.convert(k.format),ei=re.convert(k.type),Ce;k.isData3DTexture?(We.setTexture3D(k,0),Ce=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(We.setTexture2DArray(k,0),Ce=D.TEXTURE_2D_ARRAY):(We.setTexture2D(k,0),Ce=D.TEXTURE_2D),oe.activeTexture(D.TEXTURE0),oe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),oe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),oe.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let oi=oe.getParameter(D.UNPACK_ROW_LENGTH),vt=oe.getParameter(D.UNPACK_IMAGE_HEIGHT),Jn=oe.getParameter(D.UNPACK_SKIP_PIXELS),ti=oe.getParameter(D.UNPACK_SKIP_ROWS),Ma=oe.getParameter(D.UNPACK_SKIP_IMAGES);oe.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),oe.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,ut);let Ln=T.isDataArrayTexture||T.isData3DTexture,jn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let mt=Oe.get(T),$t=Oe.get(k),Ui=Oe.get(mt.__renderTarget),It=Oe.get($t.__renderTarget);oe.bindFramebuffer(D.READ_FRAMEBUFFER,Ui.__webglFramebuffer),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Wt=0;Wt<Se;Wt++)Ln&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(T).__webglTexture,H,ut+Wt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(k).__webglTexture,pe,zt+Wt)),D.blitFramebuffer(ke,Ve,ke+Re,Ve+me,Ie,at,Ie+Re,at+me,D.DEPTH_BUFFER_BIT,D.NEAREST);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Oe.has(T)){let mt=Oe.get(T),$t=Oe.get(k);oe.bindFramebuffer(D.READ_FRAMEBUFFER,U),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Ui=0;Ui<Se;Ui++)Ln?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.__webglTexture,H,ut+Ui):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,H),jn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,pe,zt+Ui):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,pe),H!==0?D.blitFramebuffer(ke,Ve,ke+Re,Ve+me,Ie,at,Ie+Re,at+me,D.COLOR_BUFFER_BIT,D.NEAREST):jn?D.copyTexSubImage3D(Ce,pe,Ie,at,zt+Ui,ke,Ve,Re,me):D.copyTexSubImage2D(Ce,pe,Ie,at,ke,Ve,Re,me);oe.bindFramebuffer(D.READ_FRAMEBUFFER,null),oe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else jn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ce,pe,Ie,at,zt,Re,me,Se,Tt,ei,Rt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,pe,Ie,at,zt,Rt.width,Rt.height,Se,Tt,Rt.data):D.texSubImage3D(Ce,pe,Ie,at,zt,Re,me,Se,Tt,ei,Rt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,pe,Ie,at,Re,me,Tt,ei,Rt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,pe,Ie,at,Rt.width,Rt.height,Tt,Rt.data):D.texSubImage2D(D.TEXTURE_2D,pe,Ie,at,Re,me,Tt,ei,Rt);oe.pixelStorei(D.UNPACK_ROW_LENGTH,oi),oe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt),oe.pixelStorei(D.UNPACK_SKIP_PIXELS,Jn),oe.pixelStorei(D.UNPACK_SKIP_ROWS,ti),oe.pixelStorei(D.UNPACK_SKIP_IMAGES,Ma),pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(Ce),oe.unbindTexture()},this.initRenderTarget=function(T){Oe.get(T).__webglFramebuffer===void 0&&We.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?We.setTextureCube(T,0):T.isData3DTexture?We.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?We.setTexture2DArray(T,0):We.setTexture2D(T,0),oe.unbindTexture()},this.resetState=function(){X=0,B=0,J=null,oe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var fn=`
#ifndef PI
#define PI 3.14159265
#endif
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
vec3 h13(float p){vec3 q=fract(vec3(p)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
const mat2 M2=mat2(.8,.6,-.6,.8);
float fbm2(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=M2*p*2.03+7.1;a*=.5;}return s;}
float fbm3(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n3(p);p=p*2.02+vec3(3.1,1.7,5.3);p.xz=M2*p.xz;a*=.5;}return s;}
float sirt(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){float n=1.-abs(2.*n3(p)-1.);s+=a*n*n;p=p*2.1+vec3(1.7,9.2,3.3);p.xz=M2*p.xz;a*=.5;}return s;}
vec3 kivrim(vec3 p){const float e=.1;float a=n3(p+vec3(0,e,0)),b=n3(p-vec3(0,e,0)),c=n3(p+vec3(0,0,e)),d=n3(p-vec3(0,0,e)),f=n3(p+vec3(e,0,0)),g=n3(p-vec3(e,0,0));
 vec3 q=p+31.4;float a2=n3(q+vec3(0,e,0)),b2=n3(q-vec3(0,e,0)),c2=n3(q+vec3(0,0,e)),d2=n3(q-vec3(0,0,e)),f2=n3(q+vec3(e,0,0)),g2=n3(q-vec3(e,0,0));
 return vec3((a2-b2)-(c-d),(c2-d2)-(f2-g2),(f-g)-(a-b))/(2.*e);}
vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h22(i+g);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}
mat2 don(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float doy(float x){return clamp(x,0.,1.);}
vec3 kara(float t){ // kara cisim ışıması, t 0..1
 return vec3(smoothstep(0.,.45,t)*1.6,pow(max(t-.18,0.),1.6)*1.7,pow(max(t-.5,0.),2.2)*2.6);}
vec3 yildiz(vec3 d,float yog,float t){vec3 c=vec3(0);for(int k=0;k<2;k++){float s=k==0?190.:90.;vec3 p=d*s,i=floor(p);vec3 r=h33(i);if(r.x<yog*(k==0?1.:.35)){vec3 o=(h33(i+7.)-.5)*.5;float q=length(fract(p)-.5-o);float b=exp(-q*q*(k==0?46.:120.));float g=pow(r.y,5.)*7.+.25;c+=b*g*mix(vec3(.65,.8,1.3),vec3(1.4,.95,.6),r.z)*(.75+.25*sin(t*(2.+r.z*5.)+r.y*40.));}}return c;}
`,cf="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";var ft=(n,e,t)=>n+(e-n)*t,jt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),se=(n,e,t)=>(t=jt((t-n)/(e-n)),t*t*(3-2*t)),Li=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i));function Qt(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var mi=()=>({poz:1,bloom:.5,esik:1,isin:0,isinRenk:new he(1,.9,.7),gunes:new I(0,.2,-1),odak:8,acik:.5,hareket:.6,doyum:1.05,kontrast:1.06,golge:new he(0,0,0),kazanc:new he(1,1,1),ca:.6,vinyet:.35,gren:.035,isi:0}),zl=class{constructor(e,t=!0){let i=this.r=new Nl({canvas:e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:t});i.toneMapping=Pi,i.autoClear=!0,i.info.autoReset=!1,i.shadowMap.enabled=!0,i.shadowMap.type=ls,this.sahne=new Un,this.kam=new Kt(42,16/9,.08,3e3),this.bak=mi(),this.bant=0,this.karart=1,this.beyaz=0,this.beyazRenk=new he(1,1,1),this.dalgalar=Array.from({length:4},()=>new nt(0,0,0,0)),this.dk=0,this.yansimaAcik=!0,this.onceki=new Ke,this.ilk=!0,this.t=0,this.dort=new bt(new wt(2,2)),this.dort.frustumCulled=!1,this.ds=new Un,this.ds.add(this.dort),this.dk0=new os(-1,1,1,-1,0,1),this.pmrem=new Js(i),this.ynKam=new Kt,this.ynMat=new Ke,this.u={tYansima:{value:null},uYansimaMat:{value:this.ynMat},uYansimaVar:{value:0}},this.kur()}gec(e,t,i=cf){return new si({vertexShader:i,fragmentShader:fn+e,uniforms:t,depthTest:!1,depthWrite:!1,blending:Tn})}kur(){let e=i=>({value:i});this.mAz=this.gec(`varying vec2 u;uniform sampler2D a;uniform vec2 px;uniform float esik,ilk;
      vec3 s(vec2 o){vec3 c=min(texture2D(a,u+o*px).rgb,vec3(60.));if(ilk>.5){float l=max(c.r,max(c.g,c.b));c*=max(0.,l-esik)/max(l,1e-4);c/=1.+l*.04;}return c;}
      void main(){vec3 c=s(vec2(0))*.125;c+=(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125;c+=(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,2))+s(vec2(0,-2)))*.0625;c+=(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;gl_FragColor=vec4(max(c,0.),1.);}`,{a:e(null),px:e(new ee),esik:e(1),ilk:e(0)}),this.mCok=this.gec(`varying vec2 u;uniform sampler2D a,b;uniform vec2 px;uniform float g;
      void main(){vec3 c=vec3(0);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)c+=texture2D(a,u+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,u).rgb+c/16.*g,1.);}`,{a:e(null),b:e(null),px:e(new ee),g:e(1)}),this.mIsinMaske=this.gec("varying vec2 u;uniform sampler2D a,d;uniform vec2 g;uniform float oran;void main(){float z=texture2D(d,u).r;vec3 c=min(texture2D(a,u).rgb,vec3(9.));vec2 q=(u-g)*vec2(oran,1.);float m=step(.99995,z)*exp(-dot(q,q)*2.2);gl_FragColor=vec4(c*m,1.);}",{a:e(null),d:e(null),g:e(new ee),oran:e(1.78)}),this.mIsin=this.gec("varying vec2 u;uniform sampler2D a;uniform vec2 g;uniform float k,t;void main(){vec2 d=(g-u)*k/20.;float j=h21(gl_FragCoord.xy+t);vec3 c=vec3(0);float w=1.,s=0.;vec2 p=u+d*j;for(int i=0;i<20;i++){c+=texture2D(a,p).rgb*w;s+=w;w*=.95;p+=d;}gl_FragColor=vec4(c/s,1.);}",{a:e(null),g:e(new ee),k:e(1),t:e(0)});let t="uniform vec2 yu;float mes(float z){return yu.x*yu.y/(yu.y-z*(yu.y-yu.x));}";this.mBokeh=this.gec(`varying vec2 u;uniform sampler2D a,d;uniform vec2 px;uniform float odak,acik,t;${t}
      float coc(float z){return clamp((z-odak)/z*acik,-1.,1.);}
      void main(){float z0=mes(texture2D(d,u).r),c0=coc(z0);vec3 c=min(texture2D(a,u).rgb,vec3(40.));float w=1.;float an=h21(gl_FragCoord.xy+t)*6.283;
      for(int i=1;i<34;i++){float r=sqrt(float(i)/34.),q=float(i)*2.39996+an;vec2 o=vec2(cos(q),sin(q))*r;vec2 p=u+o*px*13.;float z=mes(texture2D(d,p).r),k=coc(z);float kk=z<z0?abs(k):min(abs(k),abs(c0)*1.6);float s=smoothstep(r-.12,r+.06,kk);vec3 e=min(texture2D(a,p).rgb,vec3(40.));c+=e*s;w+=s;}
      gl_FragColor=vec4(c/w,smoothstep(.06,.32,abs(c0)));}`,{a:e(null),d:e(null),px:e(new ee),odak:e(8),acik:e(.5),t:e(0),yu:e(new ee)}),this.mHar=this.gec(`varying vec2 u;uniform sampler2D a,d,b;uniform mat4 ters,onceki;uniform float g,t,bk;
      vec3 al(vec2 p){vec3 c=texture2D(a,p).rgb;vec4 k=texture2D(b,p);return mix(c,k.rgb,k.a*bk);}
      void main(){float z=texture2D(d,u).r;vec4 w=ters*vec4(vec3(u,z)*2.-1.,1.);w/=w.w;vec4 q=onceki*w;vec2 p=q.xy/q.w*.5+.5;vec2 h=(u-p)*g;float l=length(h);h*=min(1.,.045/max(l,1e-5));
      vec3 c=al(u);if(l>.0008){float j=h21(gl_FragCoord.xy+t)-.5;float n=1.;for(int i=0;i<9;i++){float k=(float(i)+j)/9.-.5;c+=al(clamp(u+h*k,.001,.999));n++;}c/=n;}gl_FragColor=vec4(c,1.);}`,{a:e(null),d:e(null),b:e(null),ters:e(new Ke),onceki:e(new Ke),g:e(1),t:e(0),bk:e(1)}),this.mSon=this.gec(`varying vec2 u;uniform sampler2D a,bl,is,hud;uniform float poz,bloom,isin,doyum,kontrast,ca,vinyet,gren,isi,bant,karart,beyaz,t,oran;uniform vec3 golge,kazanc,isinRenk,beyazRenk;uniform vec4 dl[4];
      vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      void main(){vec2 p=u;
      for(int i=0;i<4;i++){vec2 q=(p-dl[i].xy)*vec2(oran,1.);float r=length(q),k=exp(-pow((r-dl[i].z)*16.,2.))*dl[i].w;p-=normalize(q+1e-5)/vec2(oran,1.)*k*.045;}
      if(isi>0.){float m=smoothstep(.72,.15,u.y);p+=(vec2(n2(vec2(u.x*34.,u.y*52.-t*3.2)),n2(vec2(u.x*30.+9.,u.y*48.-t*2.7)))-.5)*.0042*isi*m;}
      vec2 k=p-.5;float r2=dot(k,k);vec2 o=k*r2*ca*.018;
      vec3 c=vec3(texture2D(a,p+o).r,texture2D(a,p).g,texture2D(a,p-o).b);
      vec3 b=texture2D(bl,p).rgb;c+=b*bloom;c+=texture2D(is,p).rgb*isinRenk*isin;
      c*=poz*mix(1.,smoothstep(.95,.12,r2*1.7),vinyet);c=mix(c,beyazRenk*6.,beyaz);
      c=aces(c*1.35);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,doyum);c=(c-.5)*kontrast+.5;c=c*kazanc+golge*(1.-l)*(1.-l);c=clamp(c,0.,1.);
      c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
      float g=h21(gl_FragCoord.xy+fract(t*7.13)*411.)-.5;c+=g*gren*(1.-.6*l);
      c*=1.-karart;float y=abs(u.y-.5)*2.;c*=1.-smoothstep(1.-bant-.001,1.-bant,y);
      vec4 h=texture2D(hud,u);c=c*(1.-h.a)+h.rgb;gl_FragColor=vec4(c,1.);}`,{a:e(null),bl:e(null),is:e(null),hud:e(null),poz:e(1),bloom:e(1),isin:e(0),doyum:e(1),kontrast:e(1),ca:e(1),vinyet:e(.3),gren:e(.03),isi:e(0),bant:e(0),karart:e(0),beyaz:e(0),t:e(0),oran:e(1.78),golge:e(null),kazanc:e(null),isinRenk:e(null),beyazRenk:e(null),dl:e(this.dalgalar)})}boyut(e,t,i=this.ornek??4){this.ornek=i,this.w=e,this.h=t,this.r.setPixelRatio(1),this.r.setSize(e,t,!1),this.kam.aspect=e/t,this.kam.updateProjectionMatrix();for(let o of["rt","rh","ry","rb","ri1","ri2"])this[o]?.dispose();this.rk?.forEach(o=>o.dispose());let s={type:ui,depthBuffer:!1},r=(o,l)=>Math.max(2,Math.round(o/l)),a=new Vi(e,t,Si);this.rt=new Ft(e,t,{type:ui,samples:i,depthTexture:a}),this.rh=new Ft(e,t,s),this.rb=new Ft(r(e,2),r(t,2),s),this.ry=new Ft(r(e,2),r(t,2),{type:ui,generateMipmaps:!0,minFilter:An}),this.u.tYansima.value=this.ry.texture,this.ri1=new Ft(r(e,4),r(t,4),s),this.ri2=new Ft(r(e,4),r(t,4),s),this.rk=[];for(let o=0;o<14;o++){let l=2**(o%7+1);this.rk.push(new Ft(r(e,l),r(t,l),s))}}tam(e,t){this.dort.material=e,this.r.setRenderTarget(t),this.r.render(this.ds,this.dk0)}dalga(e,t=1){let i=e.clone().project(this.kam);if(i.z>1)return;this.dalgalar[this.dk++%4].set(i.x*.5+.5,i.y*.5+.5,0,t)}dalgaIlerle(e){for(let t of this.dalgalar)t.z+=e*1.5,t.w*=Math.exp(-e*3.4)}ortam(e){let t=this.pmrem.fromScene(e,0,.1,4e3);this.sahne.environment?.dispose?.(),this._e?.dispose(),this._e=t,this.sahne.environment=t.texture}yansit(){let e=this.kam,t=this.ynKam,i=e.getWorldPosition(new I),s=e.getWorldQuaternion(new Zt),r=new I(0,0,-1).applyQuaternion(s),a=new I(0,1,0).applyQuaternion(s);if(this.u.uYansimaVar.value=0,!this.yansimaAcik||i.y<.05)return;t.position.set(i.x,-i.y,i.z),t.up.set(a.x,-a.y,a.z),t.lookAt(i.x+r.x,-i.y-r.y,i.z+r.z),t.near=e.near,t.far=e.far,t.updateMatrixWorld(),t.projectionMatrix.copy(e.projectionMatrix),this.ynMat.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse);let o=new yi(new I(0,1,0),.02).applyMatrix4(t.matrixWorldInverse),l=new nt(o.normal.x,o.normal.y,o.normal.z,o.constant),c=t.projectionMatrix.elements,u=new nt((Math.sign(l.x)+c[8])/c[0],(Math.sign(l.y)+c[9])/c[5],-1,(1+c[10])/c[14]);l.multiplyScalar(2/l.dot(u)),c[2]=l.x,c[6]=l.y,c[10]=l.z+1,c[14]=l.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.layers.set(0),this.r.setRenderTarget(this.ry),this.r.render(this.sahne,t),this.u.uYansimaVar.value=1}ciz(e,t){let{r:i,kam:s,bak:r}=this;if(this.t+=e,i.info.reset(),s.aspect<1.25){let b=s.fov;s.fov=Math.min(86,2*Math.atan(Math.tan(b*Math.PI/360)*Math.min(2.1,1.25/s.aspect))*180/Math.PI),s.updateProjectionMatrix(),s.fov=b}s.updateMatrixWorld(),s.layers.enable(1);let a=this.sahne.matrixWorldAutoUpdate;this.sahne.updateMatrixWorld(),this.sahne.matrixWorldAutoUpdate=!1,this.yansit(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,i.setRenderTarget(this.rt),i.render(this.sahne,s),this.sahne.matrixWorldAutoUpdate=a;let o=this.rt.depthTexture,l=this.rt.texture,c=[s.near,s.far],u=r.gunes.clone().multiplyScalar(1e3).add(s.position).project(s),f=u.z<1?1:0,h=u.x*.5+.5,d=u.y*.5+.5,p=r.isin*f*jt(1.9-Math.max(Math.abs(u.x),Math.abs(u.y))),v=null;if(p>.01){this.set(this.mIsinMaske,{a:l,d:o,oran:this.w/this.h}),this.mIsinMaske.uniforms.g.value.set(h,d),this.tam(this.mIsinMaske,this.ri1);for(let[b,_,S]of[[.42,this.ri1,this.ri2],[.8,this.ri2,this.ri1]])this.set(this.mIsin,{a:_.texture,k:b,t:this.t}),this.mIsin.uniforms.g.value.set(h,d),this.tam(this.mIsin,S);v=this.ri1.texture}this.set(this.mBokeh,{a:l,d:o,odak:r.odak,acik:r.acik,t:this.t%10}),this.mBokeh.uniforms.px.value.set(1/(1080*this.w/this.h),1/1080),this.mBokeh.uniforms.yu.value.set(...c),this.tam(this.mBokeh,this.rb);let g=new Ke().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);this.ilk&&(this.onceki.copy(g),this.ilk=!1),this.set(this.mHar,{a:l,d:o,b:this.rb.texture,g:r.hareket*jt(e*60,0,1.2),t:this.t%10,bk:r.acik>.01?1:0}),this.mHar.uniforms.ters.value.copy(g).invert(),this.mHar.uniforms.onceki.value.copy(this.onceki),this.tam(this.mHar,this.rh),this.onceki.copy(g);let m=this.rk,y=this.rh;for(let b=0;b<7;b++)this.set(this.mAz,{a:y.texture,esik:r.esik,ilk:b?0:1}),this.mAz.uniforms.px.value.set(1/y.width,1/y.height),this.tam(this.mAz,m[b]),y=m[b];for(let b=5;b>=0;b--){let _=b===5?m[6]:m[b+8];this.set(this.mCok,{a:_.texture,b:m[b].texture,g:.92}),this.mCok.uniforms.px.value.set(1/_.width,1/_.height),this.tam(this.mCok,m[b+7])}this.set(this.mSon,{a:this.rh.texture,bl:m[7].texture,is:v,hud:t,poz:r.poz,bloom:r.bloom*.32,isin:v?p:0,isinRenk:r.isinRenk,doyum:r.doyum,kontrast:r.kontrast,ca:r.ca,vinyet:r.vinyet,gren:r.gren,isi:r.isi,golge:r.golge,kazanc:r.kazanc,bant:this.bant,karart:this.karart,beyaz:this.beyaz,beyazRenk:this.beyazRenk,t:this.t%100,oran:this.w/this.h}),this.tam(this.mSon,null)}set(e,t){for(let i in t)e.uniforms[i].value=t[i]}};var ca=new I;function Ni(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ca.copy(e),ca[i]=0,ca.normalize();let c=.5*a/(a+o),u=1-ca.angleTo(n)/l;return Math.sign(ca[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Cn=class n extends fi{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,u=new I(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new I,g=.5/a;for(let m=0,y=0;m<f.length;m+=3,y+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=u.x*Math.sign(l.x)+c.x*r,f[m+1]=u.y*Math.sign(l.y)+c.y*r,f[m+2]=u.z*Math.sign(l.z)+c.z*r,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[y+0]=Ni(v,c,"z","y",r,i),d[y+1]=1-Ni(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[y+0]=1-Ni(v,c,"z","y",r,i),d[y+1]=1-Ni(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[y+0]=1-Ni(v,c,"x","z",r,e),d[y+1]=Ni(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[y+0]=1-Ni(v,c,"x","z",r,e),d[y+1]=1-Ni(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[y+0]=1-Ni(v,c,"x","y",r,e),d[y+1]=1-Ni(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[y+0]=Ni(v,c,"x","y",r,e),d[y+1]=1-Ni(v,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var dt=[];{let n=0,e=[1,3,6,8,10];for(let t=0;t<88;t++){let i=21+t,s=i%12,r=e.includes(s);dt.push({i:t,m:i,pc:s,siyah:r,w:r?n-.5:n,z:r?-(n-.5):-n,okt:t<3?0:Math.min(8,1+Math.floor((t-3)/12))}),r||n++}}var Hx="attribute float aBas;attribute vec4 aIsik;attribute vec3 aBil;varying vec3 vL,vW;varying vec4 vIs;varying vec3 vBil;varying vec3 vNW;",Gx=`varying vec3 vL,vW,vNW;varying vec4 vIs;varying vec3 vBil;uniform float uT,uYansimaVar,uNabiz;uniform sampler2D tYansima;uniform mat4 uYansimaMat;uniform vec4 uVur[6];
${fn}
vec3 gokkusagi(float x){return .5+.5*cos(6.283*(x+vec3(0.,.33,.67)));}
void desen(int o,vec3 L,vec3 W,float si,inout vec3 c,inout float ro,inout float me,inout vec3 em,inout vec3 bm){
 float ust=smoothstep(.6,.95,vNW.y);vec2 q=abs(vNW.y)>.55?W.xz:abs(vNW.x)>.6?W.yz+vec2(W.x,0.):W.xy+vec2(0.,W.z);
 if(o==0){float n=fbm3(W*1.7+uT*.05);c=mix(vec3(.012,.014,.03),vec3(.05,.04,.09),n);ro=.12;em+=vec3(.25,.35,1.)*pow(n,5.)*1.6+step(.9965,h21(floor(q*42.)))*vec3(1.6,1.8,2.4)*(.5+.5*sin(uT*3.+q.x*20.));}
 else if(o==1){vec2 v=vor(q*vec2(.9,1.3)+fbm2(q*2.)*.7);float k=smoothstep(.16,.0,v.y-v.x);float n=fbm2(q*6.);c=mix(vec3(.16,.14,.135),vec3(.33,.30,.28),n);if(si>.5)c*=.12;ro=.55+.35*n;em+=kara(.30+.42*k*(.6+.4*sin(uT*1.6+n*9.)))*k*(si>.5?.8:1.5);bm.xz+=(n-.5)*.5;}
 else if(o==2){float n=fbm2(q*1.8);vec3 g=gokkusagi(n*1.6+W.x*.18+dot(vNW,vec3(.3))+uT*.03);c=si>.5?vec3(.01,.03,.05):mix(vec3(.62,.80,.84),g,.22);ro=.1+.12*n;float ka=pow(1.-abs(n2(q*2.3+uT*.55)-n2(q*2.9-uT*.42)),12.);em+=vec3(.10,.42,.55)*ka*ust*.9;}
 else if(o==3){float n=fbm2(q*3.1),y=smoothstep(.46,.72,n+.28*smoothstep(1.4,3.2,abs(L.x))+.22*smoothstep(.25,.5,abs(L.z)));c=mix(vec3(.66,.58,.42),vec3(.44,.36,.23),fbm2(q*vec2(1.,14.)));if(si>.5)c=vec3(.05,.035,.02);c=mix(c,mix(vec3(.05,.11,.02),vec3(.16,.24,.04),n2(q*24.)),y);ro=mix(.42,.95,y);bm.xz+=(n2(q*30.)-.5)*y*.9;}
 else if(o==4){float d=fbm2(q*vec2(2.,22.));float k=smoothstep(.012,.0,abs(fbm2(q*vec2(1.1,2.1)+3.)-.5))*.35;c=mix(vec3(.88,.82,.70),vec3(.80,.72,.57),d)*(1.-k);if(si>.5)c=vec3(.012,.010,.009);ro=si>.5?.12:.2+.1*d;}
 else if(o==5){c=si>.5?vec3(.015,.017,.022):vec3(.74,.77,.82);ro=.24;me=si>.5?.6:.15;float e=smoothstep(.455,.47,abs(L.z))*step(si,.5);vec3 r=mix(vec3(.05,.7,1.6),vec3(1.6,.12,.8),step(.5,h11(floor(vBil.y))));float ak=fract(L.x*.16-uT*.8+h11(vBil.y+3.));em+=r*e*(.9+4.*pow(ak,8.));if(si>.5){float iz=step(.93,fract(L.x*3.))*step(abs(L.z),.17);em+=r*iz*.8;}}
 else if(o==6){float n=fbm3(vec3(q*1.1,uT*.16)),a=pow(1.-abs(2.*n-1.),5.);c=si>.5?vec3(.04,.07,.10):vec3(.72,.86,.90);ro=.07;vec3 r=mix(vec3(.25,1.1,.85),vec3(1.2,.75,.35),n2(q*.5+uT*.1));em+=r*(a*.75+.10)*(si>.5?1.4:1.);}
 else if(o==7){vec2 v=vor(q*vec2(1.6,2.1));float k=smoothstep(.09,.0,v.y-v.x),n=fbm2(q*5.);c=mix(vec3(.05,.043,.04),vec3(.21,.17,.15),n);if(si>.5)c*=.3;ro=.8;em+=kara(.25+.42*k*(.5+.5*sin(uT*2.3+vBil.y*2.+n*7.)))*k*2.2;bm.xz+=(n-.5)*.8;}
 else{c=vec3(.95);ro=.08;em+=vec3(.55,.62,.75)*(.35+.25*uNabiz);}
}`,Ul=class{constructor(e){let t=this.grup=new it;this.m=e,this.u={uT:{value:0},uNabiz:{value:0},uVur:{value:Array.from({length:6},()=>new nt(0,0,-99,0))},...e.u},this.bas=new Float32Array(88),this.hiz=new Float32Array(88),this.basili=new Uint8Array(88),this.isik=Array.from({length:88},()=>({r:0,g:0,b:0,k:0,sabit:0})),this.vur=[],this.dus=new Float32Array(88),this.gor=new Float32Array(88).fill(1);let i=new Cn(6.4,1.05,.955,3,.055);i.translate(0,-.525,0);let s=new Cn(4.1,.95,.6,4,.07);{let c=s.attributes.position;for(let u=0;u<c.count;u++)c.getY(u)>0&&(c.setZ(u,c.getZ(u)*.8),c.getX(u)>1.5&&c.setX(u,c.getX(u)-.22));s.computeVertexNormals(),s.translate(-1.15,.1,0)}this.ag=[];for(let c of[0,1]){let u=dt.filter(v=>v.siyah==!!c),f=c?s:i,h=u.length;f.setAttribute("aBas",new rn(new Float32Array(h),1)),f.setAttribute("aIsik",new rn(new Float32Array(h*4),4)),f.setAttribute("aBil",new rn(new Float32Array(u.flatMap(v=>[v.okt,v.i,c])),3));let d=new Hn({color:16777215,roughness:.25,clearcoat:c?1:.6,clearcoatRoughness:.08,envMapIntensity:c?1:.8});this.yama(d,c);let p=new di(f,d,h);p.frustumCulled=!1,p.castShadow=!!c,p.receiveShadow=!0,p.layers.set(c?0:1),p.T=u,t.add(p),this.ag.push(p)}let r=53.5,a=this.lake=new Hn({color:328966,roughness:.16,clearcoat:1,clearcoatRoughness:.04}),o=-25.5,l=(c,u,f,h,d,p=1)=>{let v=new bt(new Cn(f,h,r,2,Math.min(f,h)*.2),d);return v.position.set(c,u,o),v.receiveShadow=!0,v.castShadow=!0,v.layers.set(p),t.add(v),v};this.govde=[l(-.1,-1.75,8.1,1.1,a),l(3.62,-.95,.62,.95,a),l(-3.42,.02,.26,.14,new En({color:9047314,roughness:1}),0),l(-3.66,.12,.2,.3,new En({color:13211210,roughness:.22,metalness:1}),0),l(-4.05,-.3,.62,1.5,a,0)],e.sahne.add(t)}govdeGor(e){for(let t of this.govde)t.visible=e}yama(e,t){e.onBeforeCompile=i=>{Object.assign(i.uniforms,this.u),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
`+Hx).replace("#include <begin_vertex>","vec3 transformed=position;transformed.y-=aBas*(position.x+3.2)/6.4*.46;vL=position;vIs=aIsik;vBil=aBil;vNW=normalize(mat3(instanceMatrix)*normal);vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;"),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Gx).replace("#include <color_fragment>","vec3 dC=vec3(1),dE=vec3(0),dB=vec3(0);float dR=.25,dM=0.;desen(int(vBil.x+.5),vL,vW,vBil.z,dC,dR,dM,dE,dB);diffuseColor.rgb=dC;").replace("#include <roughnessmap_fragment>","float roughnessFactor=dR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=dM;").replace("#include <normal_fragment_maps>","normal=normalize(normal+(viewMatrix*vec4(dB*.25,0.)).xyz);").replace("#include <emissivemap_fragment>",`{float us=.3+.7*smoothstep(.5,.9,vNW.y);float ke=us*max(smoothstep(.36,.49,abs(vL.z)*${t?"1.55":"1."}),smoothstep(2.7,3.2,vL.x));float ic=.35+.65*exp(-pow((vL.x-(${t?"-.4":"1.7"}))*.55,2.));totalEmissiveRadiance+=dE+vIs.rgb*vIs.a*(ke*1.25+ic*.26);
          for(int i=0;i<6;i++){vec4 v=uVur[i];float y=uT-v.z;if(y<2.2){float d=length(vW.xz-v.xy);float h=exp(-pow((d-y*9.)*1.5,2.))*exp(-y*2.1)*v.w;totalEmissiveRadiance+=mix(vIs.rgb+.05,vec3(1.,.8,.6),.6)*h*.9*us;}}}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(1.6));clearcoatSpecularDirect=min(clearcoatSpecularDirect,vec3(1.6));`).replace("#include <opaque_fragment>",`${t?"":"if(uYansimaVar>.5){vec4 q=uYansimaMat*vec4(vW.x,0.,vW.z,1.);vec2 p=q.xy/q.w+normal.xz*.0;vec3 G=normalize(cameraPosition-vW);float fr=.045+.95*pow(1.-clamp(dot(normalize(vNW),G),0.,1.),5.);float ust=smoothstep(.8,.99,vNW.y);vec3 yn=textureLod(tYansima,clamp(p,.002,.998),dR*7.).rgb;outgoingLight+=min(yn,vec3(12.))*fr*ust*(1.-dR*.8)*1.25;}"}
          #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"tus"+t}yak(e,t,i=1,s=0){let r=new he(t),a=this.isik[e];a.r=r.r,a.g=r.g,a.b=r.b,a.k=Math.max(a.k,i),a.sabit=s}vurus(e,t,i=1){this.vur.push({z:dt[e].z,t,g:i}),this.vur.length>10&&this.vur.shift();let s=dt[e];this.u.uVur.value.pop(),this.u.uVur.value.unshift(new nt(s.siyah?-.9:1.9,s.z,t,i)),this.hiz[e]+=9*i}yukseklik(e){return-this.bas[e]*(dt[e].siyah?.25:.37)+this.dus[e]}guncelle(e,t){this.u.uT.value=e;let i=Math.max(1,Math.ceil(t*120)),s=t/i;for(let r of this.ag){let a=r.geometry.attributes.aBas,o=r.geometry.attributes.aIsik,l=new Ke,c=new hi,u=new Zt;r.T.forEach((f,h)=>{let d=f.i,p=this.basili[d]?1:0;for(let y of this.vur){let b=Math.abs(f.z-y.z),_=e-y.t,S=b-_*13;_<2.5&&b>.3&&(p+=.3*y.g*Math.exp(-S*S*.35)*Math.exp(-_*1.6))}for(let y=0;y<i;y++)this.hiz[d]+=((p-this.bas[d])*620-this.hiz[d]*26)*s,this.bas[d]+=this.hiz[d]*s;let v=this.isik[d];v.k=v.k>v.sabit?v.sabit+(v.k-v.sabit)*Math.exp(-t*1.9):v.sabit,a.setX(h,jt(this.bas[d],-.35,1.3)),o.setXYZW(h,v.r,v.g,v.b,v.k);let g=this.dus[d],m=this.gor[d];c.set(g*.11*Math.sin(d*7.3),g*.05*Math.cos(d*3.1),g*.14*Math.cos(d*5.7)),l.compose(new I((d%2?1:-1)*Math.min(16,g*3.4),g,f.z+g*.25),u.setFromEuler(c),new I(m,m,m)),r.setMatrixAt(h,l)}),a.needsUpdate=o.needsUpdate=r.instanceMatrix.needsUpdate=!0}}};var ua=150,ha=80,da=26,fa=24,Pu=5.2,Fl=.42,ki=(n,e,t)=>Math.exp(-(((n-e)/t)**2)),Vx=`varying vec2 vS;varying vec3 vWP,vLP;uniform float uT,uA,uB,uK,uNabiz,uTirnak;${fn}
void cag(int e,vec2 s,vec3 p,float tir,inout vec3 c,inout float ro,inout float me,inout vec3 em,inout float bm,inout float fr){
 float sirtY=sin(s.y);float ek=exp(-pow((s.x-1.02)/.17,2.))+exp(-pow((s.x-2.18)/.24,2.));
 float kir=ek*smoothstep(.1,.8,sirtY)*(sin(s.x*62.+n2(vec2(s.x*9.,s.y*4.))*5.)*.5+.5);
 if(e==0||e==8){float a=fbm3(p*2.4+vec3(0,-uT*.7,uT*.2));vec3 r=e==0?mix(vec3(.35,.55,1.6),vec3(1.5,1.1,.7),a):mix(vec3(.6,.9,1.5),vec3(1.5,1.3,1.05),a);c=vec3(.03);ro=.3;em+=r*(.05+1.5*pow(a,3.2));fr=2.0;}
 else if(e==1){vec2 v=vor(vec2(s.x*2.4,s.y*1.25)+fbm2(vec2(s.x,s.y)*3.)*.6);float k=smoothstep(.17,.0,v.y-v.x),n=fbm3(p*6.);c=mix(vec3(.035,.03,.03),vec3(.14,.12,.11),n);ro=.7;em+=kara(.42+.42*k+.1*sin(uT*2.+s.x*3.))*k*3.4;bm=n*.9-k*.7;fr=.15;if(tir>.5){em+=kara(.62)*1.3;}}
 else if(e==2){float n=fbm3(p*3.+uT*.15);c=mix(vec3(.10,.32,.40),vec3(.35,.65,.70),n);ro=.08;float nk=pow(max(0.,sin(s.x*11.-uT*4.)),12.)*smoothstep(.35,.0,abs(fract(s.y*1.2732)-.5));em+=vec3(.05,.45,.55)*(.22+.35*n)+vec3(.3,1.6,1.5)*nk*1.2;fr=1.5;}
 else if(e==3){vec2 q=vec2(s.x*7.5,s.y*3.82);q.x+=.5*mod(floor(q.y),2.);vec2 v=vor(q*1.05);float k=smoothstep(.0,.35,v.y-v.x);c=mix(vec3(.05,.07,.025),mix(vec3(.22,.27,.09),vec3(.42,.33,.12),n2(vec2(s.x*2.,s.y))),k);c=mix(c,vec3(.55,.47,.28),smoothstep(-.1,-.75,sirtY));ro=.42;bm=k*1.6;fr=.12;if(tir>.5){c=mix(vec3(.10,.075,.05),vec3(.03),smoothstep(.5,.0,s.x));ro=.2;bm=n2(vec2(s.y*30.,s.x*3.))*.3;}}
 else if(e==4){float n=fbm3(p*5.),gz=n2(vec2(s.x*85.,s.y*48.));c=vec3(.56,.335,.245)*mix(.90,1.08,n);c=mix(c,vec3(.62,.27,.22),.55*smoothstep(.75,.05,s.x)+.40*ek);c=mix(c,vec3(.42,.21,.15),kir*.42);c*=mix(1.,1.12,smoothstep(.0,-.9,sirtY));ro=.46+.12*gz;bm=-kir*.55+gz*.035;
   float pi=smoothstep(-.25,-.8,sirtY)*smoothstep(.95,.6,s.x);bm+=pi*(sin(length(vec2(s.x-.42,(s.y+1.57)*.33)*vec2(1.,1.))*230.)*.5+.5)*.10;em+=vec3(.42,.075,.035)*.10;fr=.07;
   if(tir>.5){c=mix(vec3(.80,.52,.45),vec3(.92,.86,.80),smoothstep(.17,.10,s.x));c=mix(c,vec3(.90,.72,.66),smoothstep(.63,.70,s.x+.10*cos(s.y*2.)));ro=.2;bm=0.;em*=.6;}}
 else if(e==5){float pa=smoothstep(.02,.0,abs(fract(s.x*1.55+.1)-.5)-.0)*1.;float l=smoothstep(.035,.015,abs(fract(s.x*1.9)-.5))+smoothstep(.05,.02,abs(abs(s.y-1.57)-.72))*step(.25,s.x);c=vec3(.56,.58,.62)*mix(.85,1.,n2(vec2(s.x*3.,s.y*90.)));me=1.;ro=.2+.12*n2(vec2(s.x*3.,s.y*90.));c=mix(c,vec3(.02),min(l,1.));bm=-l*2.;vec3 r=vec3(.08,.85,1.6);float hal=exp(-pow((s.x-1.02)/.045,2.))+exp(-pow((s.x-2.18)/.05,2.));em+=r*hal*3.2+r*step(.5,l)*pow(fract(s.x*.6-uT*1.3),7.)*3.;fr=.12;if(tir>.5){c=vec3(.01,.02,.03);me=0.;ro=.05;em+=vec3(.06,.5,.9)*(.35+.65*step(.55,fract(s.x*9.+uT)))*step(.4,h21(floor(vec2(s.x*26.,s.y*14.+uT*3.))));}}
 else if(e==6){float a=fbm3(p*1.6+vec3(0,-uT*.35,0)),d=pow(1.-abs(2.*a-1.),9.);c=mix(vec3(.90,.91,.93),vec3(.95,.80,.52),smoothstep(.62,.66,fbm3(p*2.1+9.)));me=smoothstep(.62,.66,fbm3(p*2.1+9.));ro=mix(.12,.2,me);em+=mix(vec3(.2,1.2,.9),vec3(1.4,.8,.3),a)*d*1.7;fr=.6;if(tir>.5){c=vec3(.95,.75,.4);me=1.;ro=.12;}}
 else if(e==7){float n=fbm3(p*4.),k=smoothstep(.54,.60,fbm3(p*3.+vec3(0,-uT*.25,0)));c=mix(vec3(.09,.075,.07),vec3(.24,.20,.18),n);ro=.9;em+=kara(.35+.5*k*n)*k*3.;bm=n*1.8;fr=.1;}
}
void parmakYuzey(vec2 s,vec3 p,float tir,inout vec3 c,inout float ro,inout float me,inout vec3 em,inout float bm,inout float fr){
 cag(int(uA+.5),s,p,tir,c,ro,me,em,bm,fr);
 if(uK>.001){vec3 c2=vec3(1),e2=vec3(0);float r2=.4,m2=0.,b2=0.,f2=0.;cag(int(uB+.5),s,p,tir,c2,r2,m2,e2,b2,f2);float n=fbm3(p*3.5)*.55+s.x*.13,o=uK*1.35-.12;float k=smoothstep(o+.03,o-.03,n);c=mix(c,c2,k);ro=mix(ro,r2,k);me=mix(me,m2,k);em=mix(em,e2,k);bm=mix(bm,b2,k);fr=mix(fr,f2,k);em+=vec3(2.6,1.9,1.2)*exp(-pow((n-o)*26.,2.))*step(.002,uK)*step(uK,.999);}
}`,pa=class{constructor(e){this.m=e,this.grup=new it,e.sahne.add(this.grup),this.poz=new I(1.9,0,0),this.beta=.36,this.lean=[.3,.92,1.16],this.leanH=[...this.lean],this.ez=0,this.yat=0,this.cag=0,this.u={uT:{value:0},uA:{value:0},uB:{value:0},uK:{value:0},uNabiz:{value:0},uTirnak:{value:0},uCoz:{value:3.3}},this.et=this.ag(ua,ha,0),this.tir=this.ag(da,fa,1);{let t=new lt,i=369,s=[];t.setAttribute("position",new St(new Float32Array(i*3),3));let r=[];for(let a=0;a<=40;a++)for(let o=0;o<=8;o++)if(r.push(a/40,o/8),a<40&&o<8){let l=a*9+o;s.push(l,l+9,l+1,l+9,l+10,l+1)}t.setAttribute("uv",new De(r,2)),t.setIndex(s),this.yuzM=new si({uniforms:{uT:this.u.uT,k:{value:0}},transparent:!0,depthWrite:!1,side:Je,blending:cs,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:fn+"varying vec2 v;uniform float uT,k;void main(){float r=pow(abs(cos(v.x*62.+v.y*1.5)),26.);float ke=smoothstep(.90,1.,v.y);float a=smoothstep(0.,.05,v.x)*smoothstep(1.,.95,v.x);vec3 c=mix(vec3(.03,.42,.55),vec3(.75,.25,.95),v.y)*(.22+.55*r+1.6*ke+.5*n2(vec2(v.x*9.,v.y*4.-uT)));c+=vec3(.4,1.6,1.4)*pow(.5+.5*sin(v.x*24.-uT*4.),10.)*(1.-v.y)*.5;gl_FragColor=vec4(c*a*k,1.);}"}),this.yuz=new bt(t,this.yuzM),this.yuz.frustumCulled=!1,this.grup.add(this.yuz),this.yuzK=0}this.isik=new qn(16777215,0,9,1.8),this.isik.position.set(0,.5,0),this.grup.add(this.isik)}ag(e,t,i){let s=new lt,r=(e+1)*(t+1),a=[];s.setAttribute("position",new St(new Float32Array(r*3),3)),s.setAttribute("normal",new St(new Float32Array(r*3),3)),s.setAttribute("aS",new St(new Float32Array(r*2),2));for(let c=0;c<e;c++)for(let u=0;u<t;u++){let f=c*(t+1)+u,h=f+t+1;a.push(f,h,f+1,h,h+1,f+1)}s.setIndex(a);let o=new Hn({roughness:.4,clearcoat:i?1:.15,clearcoatRoughness:.2,side:Je,envMapIntensity:1});o.onBeforeCompile=c=>{Object.assign(c.uniforms,this.u),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aS;varying vec2 vS;varying vec3 vWP,vLP;`).replace("#include <begin_vertex>","vec3 transformed=position;vS=aS;float sa=aS.x;vLP=vec3(cos(aS.y)*.36,sa,sin(aS.y)*.36);vWP=(modelMatrix*vec4(position,1.)).xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uCoz;`+Vx).replace("#include <color_fragment>",`vec3 pC=vec3(1),pE=vec3(0);float pR=.4,pM=0.,pB=0.,pF=0.;float coz=(vS.x-uCoz)/1.5+(fbm3(vLP*4.+vec3(0,-uT*.8,0))-.5)*.9;if(coz>.5)discard;parmakYuzey(vS,vLP,${i}.,pC,pR,pM,pE,pB,pF);diffuseColor.rgb=pC;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=pR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=pM;").replace("#include <normal_fragment_maps>","{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(pB),hy=dFdy(pB);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);vec3 gr=sign(de)*(hx*r1+hy*r2);normal=normalize(abs(de)*normal-gr*.022);}").replace("#include <emissivemap_fragment>","{vec3 G=normalize(vViewPosition);float f=pow(1.-abs(dot(G,normal)),2.6);vec3 kr=int(uA+.5)==4?vec3(1.,.35,.22):vec3(.7,.9,1.3);totalEmissiveRadiance+=pE+kr*f*pF*.55;totalEmissiveRadiance+=mix(vec3(1.6,1.1,.55),vec3(.5,1.,1.7),.5+.5*sin(vS.x*2.))*smoothstep(.12,.5,coz)*1.9;}")},o.customProgramCacheKey=()=>"parmak"+i;let l=new bt(s,o);return l.castShadow=!i,l.receiveShadow=!i,l.frustumCulled=!1,l.userData={r:e,a:t,tir:i},this.grup.add(l),l}kesit(e,t){let i=jt(e/Fl),s=Math.sqrt(Math.max(0,1-(1-i)**2.15)),r=this.pence,a=(.352+.05*se(.2,3,e)+.03*ki(e,1.02,.2)-.018*ki(e,1.6,.3)+.052*ki(e,2.18,.28))*s,o=Math.sin(t),l=Math.cos(t),c=(.275+.07*se(.3,2.2,e)+.052*ki(e,2.18,.26)+.026*ki(e,1.02,.19))*s,u=(.318+.075*ki(e,.42,.34)-.036*ki(e,1.02,.15)+.055*ki(e,1.6,.4)-.045*ki(e,2.18,.2)+.07*ki(e,2.9,.5))*s,f=o>0?c:u,h=2.25,d=Math.pow(Math.pow(Math.abs(l),h)+Math.pow(Math.abs(o),h),-1/h),p=a*l*d,v=f*o*d,g=se(.86,.66,e)*se(.02,.16,e)*se(.35,.75,o);v-=.018*g;let m=ki(e,.74,.05)*se(.2,.7,o)+ki(Math.abs(l),.84,.09)*(o>0?1:0)*se(.8,.66,e)*se(.06,.2,e);return v+=.016*m,[p,v]}tirnakK(e,t){let i=e/da,s=t/fa*2-1,r=this.pence||0,a=ft(.1+.09*s*s-r*.47,.7-.13*s**4,i),o=Math.PI/2-s*1*(1-.06*(1-i))*(1-r*.5*(1-i)),[l,c]=this.kesit(Math.max(.1,a),o),u=Math.sqrt(Math.max(0,1-Math.abs(s)**5)),f=Math.sqrt(jt((1-i)/.14));return[a,l,c-.01+.034*u*f+(1-i)**3*.01+(a<.1?-r*(.1-a)*.55:0)+r*.1*Math.sin(Math.PI*Math.min(1,(1-i)*1.2))*(1-s*s),o]}egri(){let[e,t,i]=this.lean,s=240,r=Pu/s,a=this.P||=new Float32Array((s+1)*3),o=0,l=0;for(let c=0;c<=s;c++){let u=c*r,f=e+(t-e)*se(.78,1.28,u)+(i-t)*se(1.86,2.5,u);a[c*3]=o,a[c*3+1]=l,a[c*3+2]=f,o+=Math.sin(f)*r,l+=Math.cos(f)*r}this.pn=s}noktalar(e){let t=jt(e/Pu)*this.pn,i=Math.min(this.pn-1,Math.floor(t)),s=t-i,r=this.P,a=e<0?e:0,o=ft(r[i*3+2],r[i*3+5],s);return[ft(r[i*3],r[i*3+3],s)+Math.sin(o)*a,ft(r[i*3+1],r[i*3+4],s)+Math.cos(o)*a,o]}doldur(){this.egri();let e=Math.cos(this.beta),t=Math.sin(this.beta),i=1+this.ez*.1,s=9,r=(o,l,c,u,f,h,d)=>{let[p,v,g]=this.noktalar(u),m=Math.sin(g),y=Math.cos(g),b=p-h*y,_=v+h*m,S=(l*(o.userData.a+1)+c)*3,M=o.geometry.attributes.position.array,x=this.yat*_*.5;M[S]=e*b*1+t*f*i,M[S+1]=_,M[S+2]=t*b-e*f*i+x,M[S+1]<s&&(s=M[S+1]);let w=o.geometry.attributes.aS.array;w[S/3*2]=Math.max(0,u),w[S/3*2+1]=d},a=Math.round((this.pence||0)*200)/200;if(this.kpn!==a){this.kpn=a;let o=this.kE||=new Float32Array((ua+1)*(ha+1)*4),l=this.kT||=new Float32Array((da+1)*(fa+1)*4),c=0;for(let u=0;u<=ua;u++){let f=u/ua,h=f<.25?Fl*(1-Math.cos(f/.25*Math.PI/2)):Fl+(f-.25)/.75*(Pu-Fl);for(let d=0;d<=ha;d++){let p=d/ha*Math.PI*2,[v,g]=this.kesit(h,p);o[c++]=h,o[c++]=v,o[c++]=g,o[c++]=p}}c=0;for(let u=0;u<=da;u++)for(let f=0;f<=fa;f++){let[h,d,p,v]=this.tirnakK(u,f);l[c++]=h,l[c++]=d,l[c++]=p,l[c++]=v}}{let o=this.kE,l=this.kT,c=0;for(let u=0;u<=ua;u++)for(let f=0;f<=ha;f++,c+=4)r(this.et,u,f,o[c],o[c+1],o[c+2],o[c+3]);c=0;for(let u=0;u<=da;u++)for(let f=0;f<=fa;f++,c+=4)r(this.tir,u,f,l[c],l[c+1],l[c+2],l[c+3])}if(this.alt=s,this.yuzK>.01){let o=this.yuz.geometry.attributes.position,l=this.u.uT.value;for(let c=0;c<=40;c++){let u=c/40,f=.55+u*2.75,[h,d,p]=this.noktalar(f),v=Math.sin(p),g=Math.cos(p),m=this.kesit(f,Math.PI/2)[1]*.9;for(let y=0;y<=8;y++){let b=y/8,_=m+b*1.25*Math.sin(Math.PI*Math.min(1,u*.82+.12))**.7*this.yuzK*(1+.08*Math.cos(u*62)),S=Math.sin(l*3.2-u*5+b*1.4)*.22*b*this.yuzK,M=h-_*g-b*.35*v*-1;o.setXYZ(c*9+y,e*M+t*S,d+_*v-s,t*M-e*S)}}o.needsUpdate=!0}for(let o of[this.et,this.tir]){let{r:l,a:c,tir:u}=o.userData,f=o.geometry.attributes.position.array,h=o.geometry.attributes.normal.array,d=c+1;if(u)for(let p=0;p<f.length;p+=3)f[p+1]-=s;else for(let p=0;p<f.length;p+=3)f[p+1]-=s;for(let p=0;p<=l;p++)for(let v=0;v<=c;v++){let g=Math.max(0,p-1),m=Math.min(l,p+1),y=u?Math.max(0,v-1):(v-1+c)%c,b=u?Math.min(c,v+1):(v+1)%c,_=(g*d+v)*3,S=(m*d+v)*3,M=(p*d+y)*3,x=(p*d+b)*3;!u&&p===0&&(_=d*3*1+(v+c/2)%c*3,S=d*3*1+v*3,M=d*3+((v+c*.75)%c|0)*3,x=d*3+((v+c*.25)%c|0)*3);let w=f[S]-f[_],P=f[S+1]-f[_+1],A=f[S+2]-f[_+2],L=f[x]-f[M],z=f[x+1]-f[M+1],N=f[x+2]-f[M+2],U=P*N-A*z,G=A*L-w*N,X=w*z-P*L,B=Math.hypot(U,G,X)||1,J=(p*d+v)*3;h[J]=U/B,h[J+1]=G/B,h[J+2]=X/B}o.geometry.attributes.position.needsUpdate=o.geometry.attributes.normal.needsUpdate=o.geometry.attributes.aS.needsUpdate=!0}}don(e){this.u.uA.value=this.cag,this.u.uB.value=e,this.u.uK.value=.001,this.gecis=0,this.yeni=e}hemen(e){this.cag=this.u.uA.value=this.u.uB.value=e,this.u.uK.value=0,this.gecis=null}guncelle(e,t){this.u.uT.value=e,this.gecis!=null&&(this.gecis+=t/1.8,this.u.uK.value=jt(this.gecis),this.gecis>=1&&this.hemen(this.yeni));let i=this.gecis>.4?this.yeni:this.cag;this.pence=Li(this.pence||0,i===3?1:0,4,t),this.tir.visible=![0,8,2].includes(i),this.yuzK=Li(this.yuzK,this.yuzgec??(i===2?1:0),2.2,t),this.yuz.visible=this.yuzK>.01,this.yuzM.uniforms.k.value=this.yuzK;for(let r=0;r<3;r++)this.lean[r]=Li(this.lean[r],this.leanH[r],26,t);this.doldur(),this.grup.position.copy(this.poz);let s=[[.5,.65,1.3,7],[1.4,.42,.1,14],[.25,1.1,1.2,7],[1,.8,.4,1.5],[1,.7,.45,2],[.3,.9,1.4,6],[.7,1.1,.9,6],[1.3,.4,.12,10],[1.1,1.15,1.3,16]][i];this.isik.color.setRGB(s[0],s[1],s[2]),this.isik.intensity=Li(this.isik.intensity,s[3],3,t)}};var xt={uT:{value:0},uNabiz:{value:0},uIl:{value:0},uG:{value:new I(0,.3,-1)},uVur:{value:[]},uPx:{value:1080},uYt:{value:0}},Le=(n,e,t={},i={})=>new si({vertexShader:fn+`uniform float uT,uNabiz,uIl,uPx,uYt;uniform vec3 uG;uniform vec4 uVur[6];
`+n,fragmentShader:fn+`uniform float uT,uNabiz,uIl,uYt;uniform vec3 uG;uniform vec4 uVur[6];
`+e,uniforms:{...xt,...t},...i}),At={transparent:!0,depthWrite:!1,blending:cs},uf=3e4,Ol=class{constructor(e){this.m=e;let t=this.grup=new it;e.sahne.add(t),this.r=Qt(5),this.i=0,this.kirli=[];let i=this.geo=new lt;for(let[l,c]of[["position",3],["aV",3],["aC",3],["aZ",4]]){let u=new St(new Float32Array(uf*c),c);u.setUsage(hu),i.setAttribute(l,u)}i.attributes.aZ.array.fill(-99),this.nok=new Gi(i,Le(`attribute vec3 aV,aC;attribute vec4 aZ;varying vec3 c;varying float a,ty,sd;varying vec2 yon;
      void main(){float y=uT-aZ.x,o=mod(aZ.y,10.),L=aZ.z;ty=floor(aZ.y/10.);float k=y/L;sd=h11(position.x*91.+aZ.x*37.);vec3 p=position;float d=ty==3.?.9:2.2;p+=aV*(1.-exp(-d*y))/d;
      if(ty==0.)p+=vec3(0,.9*y,0)+(kivrim(p*.45+uT*.1))*y*.55;else if(ty==1.)p+=vec3(sin(uT*3.+sd*20.)*.12,1.5*y,cos(uT*2.6+sd*9.)*.12);else if(ty==2.)p+=vec3(sin(uT*1.7+sd*20.)*.45*y,-.35*y,cos(uT*1.3+sd*9.)*.35*y);else if(ty==3.)p.y-=2.6*y*y;else if(ty==4.)p+=vec3(0,1.3*y,0);else p+=kivrim(p*.3+uT*.05)*y*.9;
      a=(y<0.||y>L)?0.:smoothstep(0.,.06,k)*pow(1.-k,ty==3.?1.:1.6);c=aC;if(ty==0.)c*=.6+.8*h11(floor(uT*12.)+sd*50.);
      vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=a>0.?min(uPx*o*.02/-m.z*(ty==3.?1.-.5*k:1.),uPx*.22):0.;if(-m.z<.35)gl_PointSize=0.;}`,"varying vec3 c;varying float a,ty,sd;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),v;if(ty==1.){v=smoothstep(1.,.86,r)*smoothstep(.55,.95,r)+.9*smoothstep(.28,.0,length(p-vec2(-.35,-.4)));}else if(ty==4.){vec2 q=abs(p);v=step(max(q.x,q.y),.62)*(.35+.65*step(.45,max(q.x,q.y)));}else if(ty==2.){p=don(uT*2.+sd*30.)*p;p.y*=2.2+sin(uT*5.+sd*20.);v=smoothstep(1.,.7,length(p));}else v=exp(-r*r*5.)*smoothstep(1.,.7,r)*1.4;gl_FragColor=vec4(c*v*a,1.);}",{},At)),this.nok.frustumCulled=!1,t.add(this.nok),this.huz=[];let s=new _i(1,1,1,40,1,!0);s.translate(0,.5,0);for(let l=0;l<12;l++){let c={r:{value:new he},k:{value:0},s:{value:l*7.1}},u=new bt(s,Le("varying vec2 v;varying vec3 n,g;void main(){v=uv;vec4 w=modelMatrix*vec4(position,1.);n=normalize(vec3(normal.x,0.,normal.z));g=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}","varying vec2 v;varying vec3 n,g;uniform vec3 r;uniform float k,s;void main(){float f=pow(min(1.,abs(dot(normalize(vec3(n.x,0.,n.z)),normalize(vec3(g.x,0.,g.z))))),9.)*1.5;float a=pow(clamp(1.-v.y,0.,1.),3.2)*(.5+.5*n2(vec2(v.x*30.+s,v.y*5.-uT*1.6)))*f*smoothstep(0.,.02,v.y);gl_FragColor=vec4(r*a*k,1.);}",c,{...At,side:Je}));u.visible=!1,u.frustumCulled=!1,t.add(u),this.huz.push({m:u,u:c,k:0,son:0,sabit:null})}this.IZ=90;let r=new lt;r.setAttribute("position",new St(new Float32Array(this.IZ*6),3)),r.setAttribute("aK",new St(new Float32Array(this.IZ*4),2));let a=[];for(let l=0;l<this.IZ-1;l++)a.push(l*2,l*2+1,l*2+2,l*2+1,l*2+3,l*2+2);r.setIndex(a),this.izU={r:{value:new he(1,.8,.5)},k:{value:1}},this.iz=new bt(r,Le("attribute vec2 aK;varying vec2 v;void main(){v=aK;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}","varying vec2 v;uniform vec3 r;uniform float k;void main(){float e=1.-abs(v.y);gl_FragColor=vec4(r*(pow(e,3.)*2.2+.35*e)*pow(1.-v.x,1.8)*k*(.7+.5*n2(vec2(v.x*30.-uT*5.,v.y*2.))),1.);}",this.izU,{...At,side:Je})),this.iz.frustumCulled=!1,t.add(this.iz),this.izP=[],this.hal=[];let o=new ln(1,.012,6,120);for(let l=0;l<10;l++){let c=new bt(o,new Fn({...At,color:0}));c.visible=!1,t.add(c),this.hal.push({m:c,t:9,c:new he,h:1,s:1})}this.hi=0,this.t=0}sac(e,t,{tur:i=0,renk:s=[1,.6,.2],renk2:r=null,hiz:a=3,yuk:o=2,boy:l=3,omur:c=1.6,yay:u=.3,disk:f=0}={}){let{r:h}=this,d=this.geo.attributes;for(let p=0;p<t;p++){let v=this.i=(this.i+1)%uf,g=h()*6.283,m=Math.sqrt(h()),y=a*(.3+h()),b=f?(h()-.5)*.3:h(),_=r?h():0;d.position.setXYZ(v,e.x+(h()-.5)*u*2,e.y+h()*u*.4,e.z+(h()-.5)*u*2),d.aV.setXYZ(v,Math.cos(g)*m*y,b*o*1.6,Math.sin(g)*m*y);for(let[S,M]of["setX","setY","setZ"].entries())d.aC[M](v,s[S]+((r||s)[S]-s[S])*_);d.aZ.setXYZW(v,this.t+h()*.05,i*10+Math.min(9.9,l*(.4+h()*1.1)),c*(.4+h()*.9),0),this.kirli.push(v)}}huzme(e,t,{k:i=1,gen:s=.55,boy:r=9,sabit:a=null}={}){let o=this.huz.find(l=>l.sabit===null&&l.k<.01)||this.huz.filter(l=>l.sabit===null).sort((l,c)=>l.k-c.k)[0];if(o)return o.k=i,o.sabit=a,o.u.r.value.set(...t),o.m.position.copy(e),o.m.scale.set(s,r,s),o.m.visible=!0,o}halka(e,t,i=1,s=6){let r=this.hal[this.hi++%10];r.t=0,r.h=s,r.s=i,r.c.setRGB(...t),r.m.position.copy(e),r.m.rotation.set(Math.PI/2,0,0),r.m.visible=!0}guncelle(e,t,i){if(this.t=e,this.kirli.length){let c=Math.min(...this.kirli),u=Math.max(...this.kirli);for(let[f,h]of Object.entries(this.geo.attributes))h.clearUpdateRanges(),h.addUpdateRange(c*h.itemSize,(u-c+1)*h.itemSize),h.needsUpdate=!0;this.kirli=[]}for(let c of this.huz)c.sabit!==null?c.k+=(c.sabit-c.k)*(1-Math.exp(-t*5)):c.k*=Math.exp(-t*2.6),c.u.k.value=c.k,c.m.visible=c.k>.01;for(let c of this.hal){c.t+=t;let u=c.t/.9;c.m.visible=u<1,u<1&&(c.m.scale.setScalar(.3+c.h*(1-(1-u)**3)),c.m.material.color.copy(c.c).multiplyScalar(c.s*(1-u)**2))}this.izP.unshift(i.clone()),this.izP.length>this.IZ&&this.izP.pop();let s=this.iz.geometry.attributes.position,r=this.iz.geometry.attributes.aK,a=this.m.kam.position,o=new I,l=new I;for(let c=0;c<this.IZ;c++){let u=this.izP[Math.min(c,this.izP.length-1)],f=this.izP[Math.min(c+1,this.izP.length-1)],h=this.izP[Math.max(0,Math.min(c,this.izP.length-1)-1)];o.subVectors(h,f),l.subVectors(a,u).cross(o).normalize().multiplyScalar(.13*(1-c/this.IZ)*(o.lengthSq()>1e-8?1:0)),s.setXYZ(c*2,u.x+l.x,u.y+l.y,u.z+l.z),s.setXYZ(c*2+1,u.x-l.x,u.y-l.y,u.z-l.z),r.setXY(c*2,c/this.IZ,1),r.setXY(c*2+1,c/this.IZ,-1)}s.needsUpdate=r.needsUpdate=!0}};function ai(n,{kutu:e=30,boy:t=2,renk:i=[1,1,1],hiz:s=[0,.3,0],sal:r=1,parla:a=1,tur:o=0,taban:l=-99}={}){let c=Qt(n),u=new lt,f=new Float32Array(n*3);for(let d=0;d<f.length;d++)f[d]=c();u.setAttribute("position",new St(f,3));let h=new Gi(u,Le("uniform vec3 hiz;uniform float kutu,boy,sal,taban;varying float a,s;void main(){vec3 p=position*kutu+hiz*uT*(.5+position.y);vec3 k=cameraPosition+normalize(-vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z))*kutu*.38;p=mod(p-k+kutu*.5,kutu)-kutu*.5+k;s=h11(dot(position,vec3(71.,133.,37.)));p+=(kivrim(p*.16+uT*.06))*sal;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float d=-m.z;a=smoothstep(kutu*.62,kutu*.25,d)*smoothstep(.4,1.6,d)*step(taban,p.y);gl_PointSize=a>0.?min(uPx*boy*.012*(.35+1.3*s*s)/d,uPx*.05):0.;}","uniform vec3 renk;uniform float parla,tur;varying float a,s;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);float v=tur>.5?smoothstep(1.,.85,r)*smoothstep(.5,.95,r)+.8*smoothstep(.3,0.,length(p+vec2(.35,.4))):exp(-r*r*5.);gl_FragColor=vec4(renk*v*a*mix(1.,pow(.5+.5*sin(uT*(1.+3.*s)+s*50.),3.)*2.,parla),1.);}",{hiz:{value:new I(...s)},kutu:{value:e},boy:{value:t},sal:{value:r},renk:{value:new I(...i)},parla:{value:a},tur:{value:o},taban:{value:l}},At));return h.frustumCulled=!1,h}var $e=(n,e,t)=>new I(n,e,t),Bt="vec3 sisle(vec3 c,vec3 w,float k){vec3 d=w-cameraPosition;float l=length(d);d/=l;return mix(c,gokS(normalize(vec3(d.x,max(d.y,.015),d.z))),1.-exp(-l*k));}",Zn="varying vec3 w,n;varying vec2 v;void main(){v=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",ot=(n,e,t=0,i=0,s=0)=>{let r=new bt(n,e);return r.position.set(t,i,s),r.frustumCulled=!1,r};function qi(n,e,t,{boy:i=900,bol:s=260,y:r=-6,u:a={},z:o=-26,ek:l=""}={}){let c=new wt(1,1,s,s);c.rotateX(-Math.PI/2);let u=c.attributes.position;for(let h=0;h<u.count;h++){let d=p=>Math.sign(p)*Math.abs(p*2)**2.3*.5*i;u.setX(h,d(u.getX(h))),u.setZ(h,d(u.getZ(h)))}let f=Le(`varying vec3 w,n;float yuk(vec2 p){${e}}void main(){vec4 q=modelMatrix*vec4(position,1.);float e=.35+length(position.xz)*.01;q.y+=yuk(q.xz);n=normalize(vec3(yuk(q.xz-vec2(e,0))-yuk(q.xz+vec2(e,0)),2.*e,yuk(q.xz-vec2(0,e))-yuk(q.xz+vec2(0,e))));w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`varying vec3 w,n;${n}${Bt}${l}void main(){vec3 N=normalize(n);${t}}`,a);return ot(c,f,0,r,o)}function Lt(n,e,t,i,s=1){let r=Qt(s),a=new di(e,t,n),o=new Ot,l=0;for(let c=0;c<n;c++)o.position.set(0,0,0),o.rotation.set(0,0,0),o.scale.setScalar(1),i(o,r,c)!==!1&&(o.updateMatrix(),a.setMatrixAt(l++,o.matrix));return a.count=l,a.frustumCulled=!1,a}var yt="varying vec3 w,n,l;varying float id;varying vec2 v;",Ut=(n="",e="")=>`${yt}${n}void main(){v=uv;l=position;id=h31(vec3(instanceMatrix[3].xz*.137,instanceMatrix[3].y*.31+float(gl_InstanceID)*.013));vec3 p=position;vec4 q=modelMatrix*instanceMatrix*vec4(p,1.);n=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);${e}w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,Wx="for(int i=0;i<6;i++){float y=uT-uVur[i].z;if(y<4.){float d=length(o.xz-uVur[i].xy);q.y+=2.6*uVur[i].w*exp(-pow((d-y*16.)*.16,2.))*exp(-y*.8);}}",hf={ad:"BAŞLANGIÇ",gok:"vec3 gokS(vec3 d){return vec3(.002,.003,.008);}vec3 gok(vec3 d){float a=fbm3(d*2.4+3.),b=fbm3(d*4.+vec3(9,uT*.01,2));vec3 c=vec3(.10,.06,.24)*pow(a,3.)*2.2+vec3(.02,.12,.22)*pow(b,4.)*3.;return c+yildiz(d,.05,uT)*1.2;}",gunes:$e(-.4,.5,-.7),gunesRenk:10467583,gunesSid:1.2,ortam:.7,sis:[131848,.012],bak:{...mi(),poz:1.05,bloom:.9,acik:.5,vinyet:.55},kur(){let n=new it;return n.add(ai(5e3,{kutu:26,boy:1.6,renk:[.5,.7,1.6],hiz:[0,.05,.2]})),{g:n,f(){}}}},df={ad:"ATEŞ",gok:`vec3 gokS(vec3 d){float h=max(d.y,0.);return mix(vec3(.32,.060,.020),vec3(.012,.009,.015),smoothstep(0.,.34,h))+vec3(1.3,.42,.10)*pow(max(dot(d,uG),0.),22.)*.40;}
   vec3 gok(vec3 d){vec3 c=gokS(d);if(d.y>-.02){vec2 p=d.xz/(d.y+.16);float a=fbm2(p*1.1+uT*vec2(.03,.05)),b=fbm2(p*2.7+a*2.+uT*.06);float k=smoothstep(.32,.78,a*.6+b*.5);vec3 alt=mix(vec3(.012,.009,.012),vec3(.55,.095,.02),pow(max(0.,1.-d.y*2.4),3.)*(.35+b));c=mix(c,alt,k*.92*smoothstep(-.01,.12,d.y));float s=dot(d,normalize(uG));c+=vec3(3.2,1.1,.3)*smoothstep(.9945,.9965,s)*(1.-k*.75);
   float sm=floor(uT*1.3),z=fract(uT*1.3);float sk=step(.72,h11(sm))*exp(-z*9.)*(.6+.4*sin(z*90.));c+=vec3(.55,.5,.9)*sk*k*exp(-length(p-vec2(h11(sm+3.)*4.-2.,-2.5))*1.1)*4.;}return c;}`,gunes:$e(.45,.24,-.86).normalize(),gunesRenk:16747077,gunesSid:2.2,ortam:.8,sis:[2361348,.01],yer:[16734744,.7],bak:{...mi(),poz:.92,bloom:.8,isin:.5,isinRenk:new he(1,.45,.15),acik:.55,isi:1,kontrast:1.12,golge:new he(.012,.002,0),kazanc:new he(1.04,.98,.93)},kur(){let n=new it,e=this.gok;n.add(qi(e,"float a=fbm2(p*.03+uT*.01);return a*5.+fbm2(p*.16)*1.6-3.+smoothstep(30.,220.,abs(p.x))*9.*fbm2(p*.012+4.);","vec2 p=w.xz*.11;vec2 q=p+vec2(fbm2(p*1.3+uT*.03),fbm2(p*1.3+4.-uT*.025))*1.5;vec2 vv=vor(q);float k=smoothstep(.22,.0,vv.y-vv.x),b=fbm2(q*2.6+uT*.05);float s=pow(k,1.4)+smoothstep(.52,.78,b)*.75;vec3 c=mix(vec3(.035,.022,.02),vec3(.10,.07,.06),b)*(.4+.8*max(dot(N,uG),0.));c+=kara(.24+.62*clamp(s,0.,1.15)+.06*uNabiz)*clamp(s*1.6,0.,1.6)*2.1;gl_FragColor=vec4(sisle(c,w,.0036),1.);",{y:-7}));let t=new _i(1,1,1,6,1);t.translate(0,-.5,0);let i=Le(Ut("varying float ust;",`vec4 o=modelMatrix*instanceMatrix*vec4(0,0,0,1.);ust=position.y+.0;${Wx}`),`${yt}varying float ust;${e}${Bt}void main(){vec3 N=normalize(n);float h=w.y;float nn=fbm3(w*1.3);vec3 c=mix(vec3(.022,.018,.018),vec3(.085,.07,.066),nn);float dif=max(dot(N,uG),0.);c*=.35+1.5*dif;c+=vec3(1.,.22,.03)*exp(-(h+7.5)*.42)*.9*(1.-max(N.y,0.));float r=length(l.xz);float ke=N.y>.5?smoothstep(.80,.87,r):0.;c+=kara(.62)*ke*.55*step(.35,id);if(N.y>.5&&id>.86)c+=kara(.55+.25*nn+.2*uNabiz)*1.7;gl_FragColor=vec4(sisle(c,w,.0036),1.);}`);n.add(Lt(2600,t,i,(p,v,g)=>{let m=g%2?1:-1,y=16-v()*104,b=v()**1.4*40,_=1.02,S=Math.round((7.6+b)/(_*1.74)),M=m*(S*_*1.74+(m>0?1.2:0)),x=Math.round(y/(_*1.5));p.position.set(M+(x&1)*_*.87,-5.2+Math.max(0,Math.sin(x*.55+m)*1.3+v()*1.4)+b*.24+(v()<.06?3:0),x*_*1.5),p.scale.set(_*.985,26,_*.985)},11));let s=[];for(let p=0;p<=40;p++){let v=p/40;s.push(new ee(5+62*v**1.7*1,50*(1-v)**1.35))}let r=new an(s.reverse(),90),a=Le("varying vec3 w,n,l;void main(){vec3 p=position;float a=atan(p.z,p.x);float k=fbm2(vec2(a*5.,p.y*.05));p.xz*=1.+(k-.5)*.45*smoothstep(48.,20.,p.y);p.y+=(fbm3(p*.13)-.5)*7.*smoothstep(50.,38.,p.y);l=p;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;n=normalize(normal+(vec3(fbm3(p*.2),0.,fbm3(p*.2+8.))-.5)*1.5);gl_Position=projectionMatrix*viewMatrix*q;}",`varying vec3 w,n,l;${e}${Bt}void main(){float a=atan(l.z,l.x);float r=abs(fbm2(vec2(a*3.2+fbm2(l.xy*.08)*1.1,l.y*.028+uT*.03))-.5);float k=smoothstep(.035,.0,r)*smoothstep(2.,38.,l.y);k=max(k,smoothstep(45.5,48.5,l.y));vec3 c=vec3(.04,.028,.026)*(.4+max(dot(normalize(n),uG),0.)*1.4);c+=kara(.5+.42*k)*k*3.4;gl_FragColor=vec4(sisle(c,w,.0032),1.);}`,{},{side:Je}),o=[[86,-9,-205,1.25],[-120,-9,-235,1.5],[-38,-9,-330,1.2]];for(let[p,v,g,m]of o){let y=ot(r,a,p,v,g);y.scale.setScalar(m),n.add(y)}let l=14e3,c=new lt,u=new Float32Array(l*3),f=Qt(3);for(let p=0;p<u.length;p++)u[p]=f();c.setAttribute("position",new St(u,3));for(let[p,v,g,m]of o){let y=new Gi(c,Le("uniform float s0;varying float a;void main(){float L=4.+3.*position.x,y=mod(uT+position.y*L+s0,L);float an=position.z*6.283,h=(16.+22.*position.x)*(.75+.4*sin(uT*.9+s0));vec3 p=vec3(cos(an)*y*(1.+5.*fract(position.x*17.)),h*y-6.2*y*y,sin(an)*y*(1.+5.*fract(position.x*31.)));p.y+=48.;vec4 m=viewMatrix*modelMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;a=1.-y/L;gl_PointSize=uPx*(.35+1.2*fract(position.x*53.))*1.5/-m.z;}","varying float a;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(kara(.35+.6*a)*exp(-r*r*4.)*2.2*a,1.);}",{s0:{value:p}},At));y.position.set(p,v,g),y.scale.setScalar(m),y.frustumCulled=!1,n.add(y);let b=ot(new wt(170,230),Le("varying vec2 v;varying vec3 w;void main(){v=uv;vec4 q=modelMatrix*vec4(0,0,0,1.);vec3 sag=normalize(cross(vec3(0,1,0),cameraPosition-q.xyz));vec3 p=q.xyz+sag*position.x+vec3(0,1,0)*(position.y+115.);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",`varying vec2 v;varying vec3 w;uniform float s0;${e}void main(){vec2 p=v*vec2(1.7,2.3);p.x+=(v.y*v.y)*.35*sin(s0);float y=uT*.055;vec2 q=vec2(fbm2(p*2.+vec2(s0,-y*2.)),fbm2(p*2.+vec2(5.2,-y*2.6)));float f=fbm2(p*3.2+q*1.7+vec2(0,-y*4.));float gen=.05+.30*pow(v.y,.75);float m=smoothstep(gen,gen*.25,abs(v.x-.5-(v.y*v.y)*.12*sin(s0)+(q.x-.5)*.16));float a=m*smoothstep(.28,.62,f)*smoothstep(1.,.62,v.y)*smoothstep(.0,.03,v.y);vec3 c=mix(vec3(.025,.016,.016),vec3(.22,.085,.05),f*f);c+=kara(.75-.5*v.y)*pow(f,2.5)*exp(-v.y*5.5)*5.;gl_FragColor=vec4(mix(c,gokS(normalize(w-cameraPosition)),.35),a*.96);}`,{s0:{value:p*.1}},{transparent:!0,depthWrite:!1}),p,v+43*m,g);n.add(b)}let h=new wt(1,1),d=new di(h,Le("varying vec2 v;varying float a;void main(){v=uv;float s=float(gl_InstanceID),L=2.6+2.*h11(s),y=mod(uT+h11(s+9.)*L,L)/L,dn=floor((uT+h11(s+9.)*L)/L);vec3 r=h13(s*7.+dn*13.);vec3 b=vec3((r.x-.5)*190.,70.+30.*r.y,-70.-150.*r.z)+vec3(0,0,cameraPosition.z);vec3 d=normalize(vec3(.42,-1.,.16));vec3 p=b+d*y*120.;vec3 ya=normalize(cross(d,cameraPosition-p));float bo=26.*(.5+r.x);p+=-d*(uv.y)*bo+ya*(uv.x-.5)*2.2*(.4+r.z);a=smoothstep(0.,.15,y)*smoothstep(1.,.9,y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec2 v;varying float a;void main(){float x=abs(v.x-.5)*2.;float g=mix(.9,.08,pow(v.y,.5));float k=smoothstep(g,0.,x)*pow(1.-v.y,2.2);k*=.6+.8*n2(vec2(v.x*4.,v.y*18.+uT*20.));gl_FragColor=vec4(kara(.95-.6*v.y)*k*a*5.,1.);}",{},{...At,side:Je}),20);return d.frustumCulled=!1,n.add(d),n.add(ai(9e3,{kutu:46,boy:2,renk:[2.6,.75,.12],hiz:[.5,1.6,.4],sal:2.2})),{g:n,f(){}}}},er={ad:"SU",gok:`vec3 gokS(vec3 d){float h=d.y*.5+.5;return mix(vec3(.001,.022,.05),vec3(.035,.36,.46),pow(h,2.6))+vec3(.12,.5,.5)*pow(max(dot(d,uG),0.),5.)*.55;}
   vec3 gok(vec3 d){vec3 c=gokS(d);if(d.y>.08){vec2 p=d.xz/d.y*3.2;float a=pow(1.-abs(n2(p*1.7+uT*.5)-n2(p*2.1-uT*.42+9.)),9.),b=pow(1.-abs(n2(p*4.+uT*.7)-n2(p*4.6-uT*.6+3.)),10.);c+=vec3(.55,1.3,1.25)*(a*.8+b*.4)*smoothstep(.12,.95,d.y)*1.3;}return c;}`,gunes:$e(.18,.86,-.48).normalize(),gunesRenk:10482431,gunesSid:2.6,ortam:1.1,sis:[275007,.022],yer:[678502,.8],bak:{...mi(),poz:1.1,bloom:.85,isin:0,acik:.62,kontrast:1.1,golge:new he(0,.01,.016),kazanc:new he(.95,1.02,1.04),doyum:1.08},kur(){let n=new it,e=this.gok;n.add(qi(e+"float kaus(vec2 p){float a=n2(p+uT*.45)-n2(p*1.27-uT*.38+7.);float b=n2(p*2.1-uT*.5)-n2(p*2.5+uT*.44+3.);return pow(1.-abs(a),11.)+.5*pow(1.-abs(b),11.);}","return fbm2(p*.05)*5.+fbm2(p*.4)*.5-2.5+smoothstep(12.,60.,abs(p.x))*fbm2(p*.03+7.)*22.;","float r=fbm2(w.xz*vec2(.7,.25)+fbm2(w.xz*.2)*3.);vec3 c=mix(vec3(.035,.09,.09),vec3(.13,.20,.17),r);float L=max(dot(N,uG),0.);c*=.25+1.1*L;c+=vec3(.18,.75,.72)*kaus(w.xz*.35)*L*.42;vec2 q=w.xz*.9;float m=step(.90,h21(floor(q)));float pk=m*exp(-pow(length(fract(q)-.5)*5.,2.));c+=mix(vec3(.05,1.3,1.1),vec3(1.1,.25,.9),h21(floor(q)+4.))*pk*(.6+.6*sin(uT*2.+h21(floor(q)+8.)*40.))*1.3;gl_FragColor=vec4(sisle(c,w,.016),1.);",{y:-8,bol:220}));let i=new wt(1,1);n.add(Lt(34,i,Le(Ut("","vec3 b=(modelMatrix*instanceMatrix*vec4(0,0,0,1.)).xyz;vec3 e=normalize(vec3(.22,1.,-.5));vec3 y=normalize(cross(e,cameraPosition-b));q.xyz=b+e*position.y*62.+y*position.x*length(instanceMatrix[0].xyz)*(1.6-uv.y*.8);"),`${yt}void main(){float a=smoothstep(0.,.5,v.x)*smoothstep(1.,.5,v.x);float f=.35+.65*n2(vec2(v.x*7.+id*30.,uT*.35+id*9.));gl_FragColor=vec4(vec3(.10,.55,.58)*a*f*smoothstep(0.,.35,v.y)*.17*(.5+id),1.);}`,{},{...At,side:Je}),(g,m)=>{g.position.set((m()-.5)*90,14,8-m()*90),g.scale.setScalar(2+m()*7)},4));let s=new wt(1,1,1,26);s.translate(0,.5,0);let r=Le(Ut("","float h=length(instanceMatrix[1].xyz);vec3 b=instanceMatrix[3].xyz;float y=position.y*h;float s=uT*.7+id*30.;q.xyz=(modelMatrix*vec4(b,1.)).xyz+vec3(sin(s+y*.33)*y*.10+cos(y*1.3+id*50.)*.25,y,cos(s*.8+y*.28)*y*.08);vec3 yn=normalize(vec3(cos(id*60.+y*.7),0,sin(id*60.+y*.7)));float gn=(.16+.34*pow(abs(sin(y*1.9+id*9.)),.7))*(1.-pow(position.y,6.));q.xyz+=yn*position.x*gn*2.;n=normalize(cross(yn,vec3(0,1,0)));"),`${yt}${e}${Bt}void main(){float d=abs(v.x-.5)*2.;vec3 c=mix(vec3(.05,.16,.03),vec3(.32,.30,.04),v.y*.7+.3*id);float tr=.25+1.5*pow(max(dot(normalize(w-cameraPosition),uG),0.),3.)+.6*v.y;c*=tr;c*=.7+.3*smoothstep(.12,.02,d);c+=vec3(.1,.9,.7)*pow(v.y,7.)*.35*(.5+.5*sin(uT*2.+id*40.));gl_FragColor=vec4(sisle(c,w,.018),1.);}`,{},{side:Je});n.add(Lt(1500,s,r,(g,m,y)=>{let b=y%2?1:-1,_=Math.floor(m()*26),S=b*(9+_*7.3%26),M=12-_*13.7%96;g.position.set(S+(m()-.5)*6,-9+(Math.abs(S)>18?3:0),M+(m()-.5)*6),g.scale.set(1,9+m()*17,1)},8));let a=[];for(let g=0;g<=26;g++){let m=g/26,y=m*1.92;a.push(new ee(Math.sin(y)*(1+.06*Math.sin(y*6)),Math.cos(y)*.82))}let o=new an(a,48),l="vec3 jy(float id,float t){float s=id*60.;return vec3(sin(t*.10+s)*4.,sin(t*.23+s*1.7)*2.2+pow(.5+.5*sin(t*1.7+s),2.)*.35,cos(t*.08+s*1.3)*4.);}",c="mix(mix(vec3(.12,1.0,1.25),vec3(1.25,.28,1.0),step(.5,id)),vec3(1.4,.75,.25),step(.82,id))",u=Le(Ut(l,"float na=.5+.5*sin(uT*1.7+id*60.-position.y*.9);vec3 p2=position;p2.xz*=1.+.20*na*(1.-position.y);p2.y*=1.06-.16*na;p2.xz*=1.+.05*sin(atan(p2.z,p2.x)*8.)*smoothstep(.2,-.4,p2.y);q=modelMatrix*instanceMatrix*vec4(p2,1.);q.xyz+=jy(id,uT);"),`${yt}${e}void main(){vec3 G=normalize(cameraPosition-w);float f=pow(1.-abs(dot(G,normalize(n))),2.1);float a=atan(l.z,l.x);float dm=pow(abs(cos(a*8.)),14.)*smoothstep(.85,.1,l.y)*.55;float ic=exp(-pow(length(l.xz)*2.6-abs(cos(a*2.))*.9,2.)*3.)*smoothstep(-.1,.7,l.y);vec3 r=${c};float ns=.75+.6*pow(.5+.5*sin(uT*1.7+id*60.+1.),3.);vec3 c=r*(f*1.25+dm*.6+ic*1.1+.045)*ns;float uz=length(cameraPosition-w);gl_FragColor=vec4(c*exp(-uz*.022),1.);}`,{},{...At,side:Je}),f=(g,m,y)=>{let b=y%2?1:-1,_=b*(6.5+m()**1.5*26);g.position.set(_-1,-1+m()*13,8-m()*78),g.scale.setScalar(.5+m()**2*2.3)};n.add(Lt(64,o,u,f,21));let h=[];{let g=[],m=[],y=[],b=0;for(let S=0;S<22;S++){let M=S/22*6.283,x=S%3?.92:.32,w=S%3?3.4:2.3;for(let P=0;P<=26;P++){for(let A of[-1,1])g.push(Math.cos(M)*x,-.25-P/26*w,Math.sin(M)*x),m.push(A,P/26);P<26&&y.push(b,b+1,b+2,b+1,b+3,b+2),b+=2}}let _=new lt;_.setAttribute("position",new De(g,3)),_.setAttribute("uv",new De(m,2)),_.setAttribute("normal",new De(new Array(g.length).fill(.5),3)),_.setIndex(y),h.push(_)}n.add(Lt(64,h[0],Le(Ut(l,"vec3 p2=position;float k=uv.y;float an=atan(p2.z,p2.x);p2.x+=sin(uT*1.4+k*5.+an*2.+id*50.)*.34*k;p2.z+=cos(uT*1.2+k*4.4+an*3.+id*50.)*.34*k;p2.xz*=1.-.35*k;q=modelMatrix*instanceMatrix*vec4(p2,1.);q.xyz+=jy(id,uT);vec3 yn=normalize(cross(vec3(0,1,0),cameraPosition-q.xyz));q.xyz+=yn*uv.x*.035*length(instanceMatrix[0].xyz)*(1.-k*.8)*(1.+.9*sin(k*40.+an*5.));"),`${yt}void main(){vec3 r=${c};float na=pow(.5+.5*sin(uT*3.-v.y*9.+id*60.),5.);gl_FragColor=vec4(r*(.28+1.3*na)*(1.-v.y)*(1.-abs(v.x)*.7)*exp(-length(cameraPosition-w)*.022)*.8,1.);}`,{},{...At,side:Je}),f,21));let d=new Dr(.11,.62,7,5);d.rotateX(Math.PI/2),d.scale(.55,1.25,1);{let g=d.attributes.position;for(let m=0;m<g.count;m++)g.getZ(m)<-.2&&g.setY(m,g.getY(m)*.5)}let p=new wt(.02,.26,1,1),v=Le(Ut("vec3 yol(float s,float k){float a=s*.16;return vec3(sin(a)*15.+sin(a*2.3+k)*3.-2.,3.6+sin(a*1.7+k)*2.6,-26.+cos(a)*24.+cos(a*1.9)*4.);}","float gr=floor(id*3.);float s=uT*1.35*(.92+.12*fract(id*31.))+gr*13.+fract(id*97.)*7.;vec3 b=yol(s,gr),e=yol(s+.06,gr);vec3 z=normalize(e-b),x=normalize(cross(vec3(0,1,0),z)),y=cross(z,x);vec3 of=(h33(vec3(id*77.,id*13.,gr))-.5)*vec3(5.,3.4,5.)+vec3(sin(uT+id*40.),cos(uT*1.3+id*20.),sin(uT*.8+id*70.))*.35;vec3 p2=position*1.15;p2.x+=sin(uT*13.+id*90.-position.z*7.)*.10*smoothstep(.3,-.4,position.z);q=vec4(b+of+x*p2.x+y*p2.y+z*p2.z,1.);n=normalize(x*normal.x+y*normal.y+z*normal.z);"),`${yt}${e}${Bt}void main(){vec3 N=normalize(n),G=normalize(cameraPosition-w);float s=pow(max(dot(reflect(-G,N),uG),0.),6.);vec3 c=mix(vec3(.05,.20,.28),vec3(.62,.86,.92),smoothstep(.5,-.6,N.y))*(.35+.6*max(dot(N,uG),0.));c+=vec3(1.1,1.5,1.4)*s*1.5+vec3(1.3,.55,.12)*smoothstep(.02,.0,abs(l.y))*.35;gl_FragColor=vec4(sisle(c,w,.018),1.);}`);return n.add(Lt(2600,d,v,(g,m)=>{g.position.set(m()*99,m()*99,m()*99)},5)),n.add(ai(8e3,{kutu:34,boy:1.5,renk:[.18,.9,.85],hiz:[.12,.1,.05],sal:1.6}),ai(700,{kutu:30,boy:6,renk:[.35,.8,.85],hiz:[0,1.7,0],sal:.6,tur:1,parla:0})),{g:n,f(){}}}};function Lu(n,e=14){let t=new Hs(n.map(a=>$e(a[0],a[1],a[2]))),i=n.length*6,s=[],r=[];for(let a=0;a<=i;a++){let o=a/i,l=t.getPoint(o),c=t.getTangent(o),u=$e(0,0,1),f=$e().crossVectors(c,u).normalize();u.crossVectors(f,c).normalize();let h=o*(n.length-1),d=Math.min(n.length-2,Math.floor(h)),p=h-d,v=p*p*(3-2*p),g=n[d][3]*(1-v)+n[d+1][3]*v;for(let m=0;m<=e;m++){let y=m/e*6.2832;if(s.push(l.x+(u.x*Math.cos(y)+f.x*Math.sin(y))*g,l.y+(u.y*Math.cos(y)+f.y*Math.sin(y))*g,l.z+(u.z*Math.cos(y)+f.z*Math.sin(y))*g),a<i&&m<e){let b=a*(e+1)+m;r.push(b,b+1,b+e+1,b+1,b+e+2,b+e+1)}}}return{pos:s,ix:r}}function ff(n){let e=[],t=[],i=[];for(let{pos:r,ix:a,e:o}of n){let l=e.length/3;e.push(...r);for(let c=0;c<r.length/3;c++)t.push(...o);i.push(...a.map(c=>c+l))}let s=new lt;return s.setAttribute("position",new De(e,3)),s.setAttribute("aE",new De(t,3)),s.setIndex(i),s.computeVertexNormals(),s}function Nu(){let n=[{...Lu([[0,0,0,.5],[.1,4,0,.36],[0,9,.1,.26],[0,14,0,.12]],7),e:[0,0,0]}],e=Qt(9);for(let t=0;t<9;t++){let i=6.5+t*.95,s=4.4*(1-t/11)*(.8+e()*.4),r=11;for(let a=0;a<r;a++){let o=a/r*6.283+t*.7+e()*.3,l=Math.cos(o),c=Math.sin(o),u=[],f=[],h=5;for(let d=0;d<=h;d++){let p=d/h,v=s*p,g=i+Math.sin(p*2.2)*.9-p*p*1.2,m=.55*Math.sin(Math.min(1,p*1.15+.08)*Math.PI)+.03;if(u.push(l*v-c*m,g-.12,c*v+l*m,l*v,g+.14,c*v,l*v+c*m,g-.12,c*v-l*m),d<h){let y=d*3;f.push(y,y+1,y+3,y+1,y+4,y+3,y+1,y+2,y+4,y+2,y+5,y+4)}}n.push({pos:u,ix:f,e:[1,0,0]})}}return ff(n)}function qx(){let n=(e,t,i)=>({...Lu([[e,7.6,t,1.25],[e+.25,5,t*1.08,.95],[e-.15,2.6,t*1.1,.62],[e+.05,.5,t*1.1,.66],[e+.1,0,t*1.1,.7]],10),e:[1,i,e]});return ff([{...Lu([[-15,5.2,0,.06],[-11.5,5.4,0,.28],[-8,6.6,0,.75],[-4.6,8.1,0,1.75],[-1.2,8.6,0,2.55],[2,8.9,0,2.35],[4.4,10,0,1.45],[6.6,12.6,0,.92],[8.6,16,0,.66],[10.4,19,0,.5],[11.7,20.6,0,.5],[12.7,20.9,0,.6],[13.8,20.4,0,.44],[14.6,20,0,.2]],18),e:[0,0,0]},n(-3.4,1.35,0),n(-3.4,-1.35,3.14),n(3,1.3,1.9),n(3,-1.3,5)])}var fs={ad:"DEVLER",gok:`vec3 gokS(vec3 d){float h=max(d.y,0.),s=max(dot(d,uG),0.);vec3 c=mix(vec3(.86,.47,.22),vec3(.10,.21,.33),smoothstep(0.,.5,h));return c*.72+vec3(2.1,1.05,.42)*(pow(s,9.)*.34+pow(s,70.)*.7);}
   vec3 gok(vec3 d){vec3 c=gokS(d);c+=vec3(9.,5.6,2.6)*smoothstep(.9985,.9991,dot(d,uG));if(d.y>.015){vec2 p=d.xz/(d.y+.10);float a=fbm2(p*.62+uT*.012),b=fbm2(p*1.9+a*1.8+uT*.02);float k=smoothstep(.44,.80,a*.62+b*.45)*smoothstep(.015,.16,d.y);float is=fbm2(p*.62+uT*.012+normalize(uG.xz)*.28);vec3 r=mix(vec3(.22,.19,.24),vec3(1.5,.86,.46),clamp((a-is)*3.4+.45,0.,1.));c=mix(c,r,k*.85);}return c;}`,gunes:$e(-.22,.185,-.95).normalize(),gunesRenk:16761466,gunesSid:5.2,ortam:.95,sis:[6964516,.01],yer:[7035434,.7],bak:{...mi(),poz:.84,bloom:.55,isin:.42,isinRenk:new he(1,.74,.42),acik:.55,kontrast:1.1,golge:new he(.004,.01,.012),kazanc:new he(1.04,1,.92)},kur(){let n=new it,e=this.gok,t="float a=fbm2(p*.021);return a*9.-4.+fbm2(p*.14)*1.3+smoothstep(40.,240.,abs(p.x))*34.*pow(fbm2(p*.0085+3.),1.6);",i="vec3 sis3(vec3 c,vec3 w){c=sisle(c,w,.0030);vec3 d=w-cameraPosition;float l=length(d);float al=exp(-max(w.y+4.5,0.)*.34)*(1.-exp(-l*.012));vec3 g=gokS(normalize(vec3(d.x,max(d.y,0.)+.02,d.z)));return mix(c,g*1.04,al*.55*(.5+.8*n2(w.xz*.05+uT*.05)));}";n.add(qi(e,t,"float t=fbm2(w.xz*.5);vec3 c=mix(vec3(.030,.042,.014),vec3(.13,.11,.045),t);float L=max(dot(N,uG),0.);c*=.35+2.2*L;c+=vec3(.5,.38,.09)*pow(max(dot(normalize(w-cameraPosition),uG),0.),4.)*n2(w.xz*9.)*.35;gl_FragColor=vec4(sis3(c,w),1.);",{y:-6,ek:i}));let s=(p,v)=>0,r=p=>p,a=Le(`attribute vec3 aE;${yt}varying float e;float yuk(vec2 p){${t}}void main(){v=uv;e=aE.x;l=position;id=h11(instanceMatrix[3].x*.31+instanceMatrix[3].z*.17);vec4 o=modelMatrix*instanceMatrix*vec4(0,0,0,1.);vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);q.y+=yuk(o.xz);float s=position.y*.02;q.x+=sin(uT*.9+id*30.+position.y*.2)*s*(1.+e*1.5);q.y+=e*sin(uT*2.2+position.x*1.3+id*20.)*.08;n=normalize(mat3(instanceMatrix)*normal);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`${yt}varying float e;${e}${Bt}${i}void main(){vec3 c=e>.5?mix(vec3(.016,.034,.012),vec3(.050,.066,.020),id):vec3(.055,.036,.022);vec3 V=normalize(w-cameraPosition);c*=.5+1.6*max(dot(normalize(n),uG),0.);c+=vec3(.42,.30,.07)*e*pow(max(dot(V,uG),0.),6.)*.22;gl_FragColor=vec4(sis3(c,w),1.);}`,{},{side:Je});n.add(Lt(420,Nu(),a,(p,v,g)=>{let m=g%2?1:-1,y=15+v()**1.3*130;if(p.position.set(m*y,-6.4,25-v()*260),Math.abs(p.position.x+45)<24&&p.position.z<-60||Math.abs(p.position.x+27)<17&&p.position.z>-80)return!1;p.rotation.y=v()*6,p.scale.setScalar(.65+v()*1.25)},31));let o=new wt(1,1,2,12);o.translate(0,.5,0);let l=Le(`${yt}float yuk(vec2 p){${t}}void main(){v=uv;id=h11(instanceMatrix[3].x*3.1+instanceMatrix[3].z*1.7+float(gl_InstanceID)*.1);vec4 o=modelMatrix*instanceMatrix*vec4(0,0,0,1.);float L=length(instanceMatrix[1].xyz),k=uv.y;vec3 p=vec3(position.x*L*.42,sin(k*1.9)*L*.62,k*k*L*.85);p.y+=abs(position.x)*-.18*L;p.x+=sin(uT*1.6+id*30.+k*2.)*.09*k*L;vec3 X=normalize(instanceMatrix[0].xyz),Z=normalize(instanceMatrix[2].xyz);vec4 q=vec4(o.xyz+X*p.x+vec3(0,1,0)*p.y+Z*p.z,1.);q.y+=yuk(o.xz);n=normalize(vec3(0,1,0)-Z*.6);w=q.xyz;l=p;gl_Position=projectionMatrix*viewMatrix*q;}`,`${yt}${e}${Bt}${i}void main(){float x=abs(v.x-.5)*2.;float g=pow(sin(clamp(v.y*1.02+.03,0.,1.)*PI),.65)*(1.-v.y*.35);float d=fract(v.y*17.-x*1.1);float a=step(x,g)*step(abs(d-.5),.36*(1.-x/max(g,.01)*.55))+step(x,.035);if(a<.5)discard;vec3 V=normalize(w-cameraPosition);vec3 c=mix(vec3(.018,.050,.012),vec3(.075,.105,.025),v.y)*(.55+.8*id);c+=vec3(.46,.42,.09)*pow(max(dot(V,uG),0.),4.)*.20;gl_FragColor=vec4(sis3(c,w),1.);}`,{},{side:Je});n.add(Lt(5200,o,l,(p,v,g)=>{let m=g%2?1:-1,y=Math.floor(g/9),b=Qt(y*71+3),_=5.8+b()**1.6*34;p.position.set(m*_+(v()-.5)*.3,-6.2,14-b()*88),p.rotation.y=g%9/9*6.283+v()*.5,p.scale.setScalar(1.5+b()*2.3+v()*.6)},41));let c=Le(`attribute vec3 aE;${yt}uniform float gun;float yuk(vec2 p){${t}}void main(){vec3 p=position;id=instanceMatrix[3].x*.013;float f=uT*.85+instanceMatrix[3].z;if(aE.x>.5){float k=clamp((7.6-p.y)/7.6,0.,1.);float s=sin(f+aE.y);p.x+=s*1.5*k;p.y+=max(0.,cos(f+aE.y))*1.0*k*k;}else{float bo=smoothstep(3.,14.,p.x);p.y+=sin(f*2.)*.12+sin(f*.5+p.x*.1)*bo*1.1;p.z+=sin(f*.42+p.x*.08)*bo*2.2;float ku=smoothstep(-3.,-15.,p.x);p.z+=sin(f*.8+p.x*.35)*ku*1.6;}l=p;vec4 o=instanceMatrix*vec4(0,0,0,1.);vec4 q=modelMatrix*instanceMatrix*vec4(p,1.);vec3 yn=normalize(instanceMatrix[0].xyz);q.xyz+=yn*uYt*1.35;q.y+=yuk((modelMatrix*o).xz+yn.xz*uYt*1.35);n=normalize(mat3(instanceMatrix)*normal);w=q.xyz;v=vec2(0);gl_Position=projectionMatrix*viewMatrix*q;}`,`${yt}${e}${Bt}${i}void main(){vec3 N=normalize(n),V=normalize(w-cameraPosition);vec2 vv=vor(l.xy*2.2+l.z*1.3);N=normalize(N+(vec3(fbm3(l*2.),fbm3(l*2.+5.),fbm3(l*2.+9.))-.5)*.5);vec3 c=mix(vec3(.10,.085,.07),vec3(.24,.19,.14),fbm3(l*.7))*(.75+.4*smoothstep(0.,.3,vv.y-vv.x));c=mix(c,vec3(.30,.26,.2),smoothstep(.2,-.8,N.y)*.5);c*=.32+1.9*max(dot(N,uG),0.);float ke=pow(1.-abs(dot(N,V)),3.);c+=vec3(2.,1.05,.45)*ke*(.25+pow(max(dot(V,uG),0.),2.))*.75;gl_FragColor=vec4(sis3(c,w),1.);}`),u=qx(),f=[[-46,-92,.3,1.55],[-30,-118,.15,1.15],[34,-72,2.75,1.25],[62,-130,2.9,1.7],[-84,-150,.2,1.8],[16,-170,3,1.2]],h=Lt(f.length,u,c,(p,v,g)=>{p.position.set(f[g][0],-6.2,f[g][1]),p.rotation.y=f[g][2],p.scale.setScalar(f[g][3])});n.add(h);let d=new lt;return d.setAttribute("position",new De([0,0,1.3,.16,0,.3,-.16,0,.3,.16,0,.3,2.4,0,.15,.1,0,-.6,2.4,0,.15,5,0,-1.1,.1,0,-.6,-.16,0,.3,-.1,0,-.6,-2.4,0,.15,-2.4,0,.15,-.1,0,-.6,-5,0,-1.1,.16,0,.3,.1,0,-.6,-.1,0,-.6,.16,0,.3,-.1,0,-.6,-.16,0,.3,0,.1,1.2,0,.12,2.7,0,.35,.9],3)),d.computeVertexNormals(),n.add(Lt(16,d,Le(Ut("","float s=uT*.10+id*20.,R=26.+30.*id;vec3 b=vec3(sin(s)*R,19.+14.*fract(id*7.),-62.+cos(s)*R),z=normalize(vec3(cos(s),.0,-sin(s))),x=normalize(cross(vec3(0,1,0),z));float f=sin(uT*3.4+id*50.);vec3 p2=position*1.1;p2.y+=abs(p2.x)*(f*.45+.10)+max(0.,abs(p2.x)-2.4)*(-f)*.35;q=vec4(b+x*p2.x+vec3(0,1,0)*p2.y+z*p2.z,1.);n=vec3(0,1,0);"),`${yt}${e}${Bt}void main(){vec3 V=normalize(w-cameraPosition);vec3 c=vec3(.07,.045,.035)+vec3(.9,.38,.12)*pow(max(dot(V,uG),0.),3.)*.35;gl_FragColor=vec4(sisle(c,w,.007),1.);}`,{},{side:Je}),(p,v)=>{p.position.set(v()*90,v()*50,v()*70)},77)),n.add(ai(5e3,{kutu:30,boy:1.7,renk:[1.5,1,.42],hiz:[.25,.06,.1],sal:1.4})),{g:n,f(){}}}};function mf(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new lt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){let f=n[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let h=0;h<n.length;++h){let d=n[h].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(let u in r){let f=pf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let v=0;v<a[u].length;++v)d.push(a[u][v][h]);let p=pf(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function pf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?ci:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new St(a,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let h=0,d=u.count;h<d;h++)for(let p=0;p<t;p++){let v=u.getComponent(h,p);o.setComponent(h+f,p,v)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Xx=new Float64Array(1),wb=new Int32Array(Xx.buffer);var ma=(n,e,t,i,s,r,a=0)=>{let o=new fi(n,e,t).toNonIndexed();return o.translate(0,e/2,0),o.rotateY(a),o.translate(i,s,r),o},tr=(n,e,t,i,s=40,r=1)=>{let a=new an(n.map(o=>new ee(o[0]*r,o[1]*r)),s).toNonIndexed();return a.translate(e,t,i),a},gf=(n,e,t,i,s,r=24)=>tr([[n,0],[0,e]],t,i,s,r),Ei=(n,e,t,i,s,r,a=28)=>tr([[n,0],[e,t]],i,s,r,a),ps=(n,e,t,i,s=1)=>{let r=[];for(let a=0;a<=20;a++){let o=a/20*Math.PI/2;r.push([Math.cos(o)*n,Math.sin(o)*n*s])}return tr(r,e,t,i,44)},ga=n=>{let e=mf(n.map(t=>{let i=t.index?t.toNonIndexed():t;for(let s of Object.keys(i.attributes))["position","normal","uv"].includes(s)||i.deleteAttribute(s);return i}));return e.computeVertexNormals(),e},Bl=(n,e,t,i=.7)=>[Ei(i,i*.82,t*.62,n,0,e),Ei(i*1.55,i*1.55,.5,n,t*.62,e),Ei(i*.72,i*.66,t*.2,n,t*.62,e),Ei(i*1.3,i*1.3,.45,n,t*.81,e),Ei(i*.56,i*.5,t*.06,n,t*.81,e),gf(i*.8,t*.15,n,t*.87,e)],ir={ad:"İNSAN",gok:`vec3 gokS(vec3 d){float h=max(d.y,0.);return mix(vec3(.060,.050,.085),vec3(.005,.009,.028),smoothstep(0.,.34,h))+vec3(.30,.12,.05)*exp(-h*15.)*(.30+uIl*.35);}
   vec3 gok(vec3 d){vec3 c=gokS(d);if(d.y>-.02){vec3 e=normalize(vec3(.62,.50,.60));float b=dot(d,e);vec3 q=d*3.2;float f=fbm3(q+fbm3(q*1.7)*1.1),gn=exp(-b*b*11.);float to=smoothstep(.42,.70,fbm3(d*6.+4.))*exp(-b*b*34.);vec3 mw=mix(vec3(.10,.13,.30),vec3(.80,.52,.42),exp(-b*b*50.))*gn*pow(f,1.7)*2.0*(1.-to*.85);float uf=smoothstep(.0,.20,d.y);c+=mw*uf*.75;c+=yildiz(d,.075+.16*gn,uT)*uf*1.15;}
   vec3 ay=normalize(vec3(-.50,.36,-.78));float m=dot(d,ay);vec3 u=normalize(cross(ay,vec3(0,1,0))),v=cross(u,ay);vec2 p=vec2(dot(d,u),dot(d,v))/.040;float r=length(p);if(r<1.&&m>0.){float n=fbm2(p*2.6+3.),z=sqrt(1.-r*r);c=mix(c,vec3(1.25,1.18,1.02)*(.42+.75*n)*smoothstep(-.35,.7,dot(vec3(p,z),normalize(vec3(.6,.35,.7))))*1.5,smoothstep(1.,.96,r));}c+=vec3(.42,.46,.58)*pow(max(m,0.),260.)*.5+vec3(.10,.12,.18)*pow(max(m,0.),20.);return c;}`,gunes:$e(-.5,.36,-.78).normalize(),gunesRenk:12175615,gunesSid:1.5,ortam:1.5,sis:[1380118,.01],yer:[3810324,.8],bak:{...mi(),poz:1.22,bloom:.75,isin:.1,isinRenk:new he(.7,.8,1),acik:.55,kontrast:1.08,golge:new he(.006,.006,.016),kazanc:new he(1.03,1,.97),doyum:1.06},kur(){let n=new it,e=this.gok,t=[[-13.5,-4.2,-22],[15,-4.2,-12],[-17,-4.2,-46],[19,-4.2,-38]],i=`vec3 atesle(vec3 w,vec3 N){vec3 c=vec3(0);vec3 A[4]=vec3[4](${t.map(b=>`vec3(${b[0].toFixed(1)},${(b[1]+1.6).toFixed(1)},${b[2].toFixed(1)})`).join(",")});for(int i=0;i<4;i++){vec3 d=A[i]-w;float l=dot(d,d);float t=.75+.35*n2(vec2(uT*7.,float(i)*9.));c+=vec3(1.,.36,.09)*t*30./(6.+l)*max(.15+.85*dot(N,normalize(d)),0.);}return c;}`;n.add(qi(e,"return fbm2(p*.03)*3.5-1.5+fbm2(p*.2)*.6+smoothstep(50.,260.,abs(p.x))*36.*pow(fbm2(p*.009+2.),1.5);","float t=fbm2(w.xz*.8);vec3 c=mix(vec3(.05,.045,.035),vec3(.13,.11,.075),t);c*=.10+.5*max(dot(N,uG),0.)*vec3(.7,.8,1.1)+atesle(w,N);gl_FragColor=vec4(sisle(c,w,.006),1.);",{y:-5,ek:i}));let s=ga([new Cn(1.5,5.2,.72,3,.12).translate(0,2.6,0),new Cn(3.5,1.5,.8,3,.14).translate(.25,5.7,0)]),r=Le(Ut(),`${yt}${e}${Bt}${i}
      float kab(vec2 p){float s=1e3;vec2 q=p-vec2(0.,4.3);s=min(s,abs(length(q*vec2(1.,1.7))-.42)-.05);s=min(s,max(abs(q.x-.62+q.y*.3)-.05,abs(q.y+.05)-.35));s=min(s,length((p-vec2(.1,3.15)-vec2(sin(p.y*7.)*.12,0.))*vec2(1.,.28))-.10);for(int i=0;i<4;i++){vec2 k=p-vec2(-.42+float(i)*.28,1.9);s=min(s,max(abs(k.x)-.045,abs(k.y)-.34));}s=min(s,max(abs(abs(p.y-1.35)-.10)-.03,abs(p.x)-.6));vec2 b=p-vec2(.3,5.7);s=min(s,abs(length(b*vec2(.7,1.))-.34)-.045);s=min(s,max(abs(b.y+.02),abs(b.x-.9)-.4)-.05);return s;}
      void main(){vec3 N=normalize(n);float f=fbm3(l*3.);float k=kab(l.xy);float o=smoothstep(.03,-.02,k)*step(.32,abs(l.z));vec3 c=mix(vec3(.30,.24,.17),vec3(.46,.39,.29),f)*(1.-.65*o);c*=.12+.5*max(dot(N,uG),0.)*vec3(.7,.8,1.1)+atesle(w,normalize(N+(f-.5)*.4))*1.05;c+=vec3(1.6,.7,.2)*o*(.02+.9*uIl)*(.7+.3*sin(uT*2.+l.y));gl_FragColor=vec4(sisle(c,w,.006),1.);}`);n.add(Lt(26,s,r,(b,_,S)=>{let M=S%2?1:-1,x=S>>1;b.position.set(M*(8.2+x%3*3.6+_()*1.6),-5.2,2-x*6.4-_()*2),b.rotation.set((_()-.5)*.1,M*-.35+(_()-.5)*.7+(M>0?Math.PI:0),(_()-.5)*.1),b.scale.setScalar(1.05+_()*.55)},12));let a=new wt(3.4,5.4);a.translate(0,2.5,0);for(let[b,_]of t.entries()){n.add(ot(a,Le("varying vec2 v;void main(){v=uv;vec4 q=modelMatrix*vec4(0,0,0,1.);vec3 s=normalize(cross(vec3(0,1,0),cameraPosition-q.xyz));gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz+s*position.x+vec3(0,position.y,0),1.);}","varying vec2 v;uniform float s0;void main(){vec2 p=(v-vec2(.5,.06))*vec2(2.,1.);float n=fbm2(vec2(p.x*2.6,p.y*2.4-uT*1.7)+s0)-.5;p.x+=n*.75*p.y;float g=.34*(1.-pow(p.y,.7))+.02;float f=smoothstep(g,0.,abs(p.x)+n*.32*p.y)*smoothstep(-.04,.05,p.y);gl_FragColor=vec4(kara(.30+f*.62)*f*3.0,1.);}",{s0:{value:b*7}},At),..._));let S=ga([0,1,2,3,4].map(M=>new _i(.14,.17,2.2,7).rotateZ(1.25).rotateY(M*1.26).translate(0,.25,0)));n.add(ot(S,new En({color:1182214,roughness:1}),_[0],_[1]-.2,_[2]))}let o=(b=1)=>Le("uniform float ac;varying vec3 w,n,l;varying float y0;void main(){l=position;vec3 p=position;float H=position.y;p.y-=(1.-ac)*46.;p.xz+=(h22(vec2(floor(H*.3),1.))-.5)*(1.-ac)*3.;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",`uniform float ac,tur;varying vec3 w,n,l;${e}${Bt}void main(){vec3 N=normalize(n);float f=fbm3(l*.6);vec3 c=mix(vec3(.26,.21,.16),vec3(.40,.34,.26),f);float si=max(smoothstep(.06,.0,abs(fract(l.y*.55)-.5)-.44),0.);c*=1.-.35*step(.46,abs(fract(l.y*.55)-.5));c*=.10+.95*max(dot(N,uG),0.)*vec3(.62,.72,1.);float zem=exp(-max(l.y,0.)*.085);c+=vec3(1.,.42,.12)*zem*.34*(.5+.5*max(-N.z*0.+N.x*.3+.5,0.));
      if(tur>.5&&abs(N.y)<.35){vec2 q=vec2(atan(N.x,N.z)*2.4+dot(l.xz,vec2(N.z,-N.x))*.9,l.y*.75);vec2 i=floor(q),k=fract(q)-.5;float pe=step(abs(k.x),.20)*step(abs(k.y+.05),.28)*step(.45,h21(i+floor(l.xz*.13)*3.));c+=vec3(1.7,.92,.34)*pe*1.25*ac;}
      c+=vec3(2.4,1.4,.6)*exp(-pow((l.y-ac*60.+4.)*.22,2.))*step(ac,.995)*1.5;gl_FragColor=vec4(sisle(c,w,.0042),1.);}`,{ac:{value:0},tur:{value:b}}),l=b=>tr([[b,0],[0,b*.92]],0,0,0,4),c=(b,_)=>{let S=[];for(let M=0;M<b;M++)for(let x of[0,1])S.push(Ei(.72,.6,8,M*2.5-b*1.25,1.6,x*_,18),ma(1.7,.5,1.7,M*2.5-b*1.25,9.5,x*_));return S},u=ga([l(26),l(19).translate(-40,0,16),l(12).translate(-64,0,30)]),f=ga([ma(26,1.6,14,-1.25,0,5),...c(10,10),ma(26.5,1.6,13.5,-1.25,10,5),tr([[15.5,0],[0,5]],0,0,0,4).rotateY(Math.PI/4).scale(1.18,1,.62).translate(-1.25,11.6,5)]),h=(b,_,S)=>[ma(20,9,20,0,0,0),Ei(8.4,8.4,3,0,9,0),ps(8.3,0,12,0,.92),ps(5.4,0,8.6,10,.9),ps(5.4,0,8.6,-10,.9),ps(3.2,9,9,9),ps(3.2,-9,9,9),ps(3.2,9,9,-9),ps(3.2,-9,9,-9),Ei(.22,.05,3,0,19.4,0,8),...Bl(13,13,36),...Bl(-13,13,36),...Bl(13,-13,36),...Bl(-13,-13,36)].map(x=>x.scale(S,S,S).translate(b,0,_)),d=(b,_,S)=>[Ei(5,4.6,24,0,0,0),Ei(5.3,5.3,.8,0,24,0),Ei(4.4,4.3,4.4,0,24.8,0),Ei(5,5,.5,0,29.2,0),gf(4.7,9.5,0,29.6,0,40),Ei(.18,.04,3,0,39,0,8)].map(M=>M.scale(S,S,S).translate(b,0,_)),p=Qt(8),v=[];for(let b=0;b<260;b++){let _=(p()-.5)*250,S=-18+p()*46,M=3+p()*7;v.push(ma(4+p()*4,M,4+p()*4,_,0,S,p()*.4)),p()<.6&&v.push(tr([[4.2,0],[0,2.2]],_,M,S,4))}let g=ga([...h(-52,-10,1.15),...h(66,-26,.95),...d(24,4,1.12),...v]);this.an=[[u,0,[78,-6,-170],-.3],[f,0,[-44,-5,-92],.42],[g,1,[0,-6,-215],0]].map(([b,_,S,M])=>{let x=o(_),w=ot(b,x,...S);return w.rotation.y=M,n.add(w),x.uniforms.ac});let m=new an([[0,1.5],[.55,1.35],[.72,.8],[.6,.2],[.46,0]].map(b=>new ee(...b)),14);this.fen=Le(Ut("uniform float ac;","float s=id*50.;float y=mod(uT*(.55+.5*id)+id*60.,60.);q=modelMatrix*instanceMatrix*vec4(position,1.);q.y+=y*1.0-8.-(1.-ac)*70.;q.x+=sin(uT*.23+s)*2.6;q.z+=cos(uT*.19+s*1.3)*2.6;"),`${yt}${e}${Bt}void main(){float a=smoothstep(1.6,.0,l.y);vec3 c=mix(vec3(.75,.16,.03),vec3(2.7,1.35,.42),a*a)*(.85+.15*sin(uT*9.+id*90.));gl_FragColor=vec4(sisle(c,w,.0045),1.);}`,{ac:{value:0}},{side:Je}),n.add(Lt(620,m,this.fen,(b,_)=>{let S=_()<.5?-1:1;b.position.set(S*(7+_()**1.2*95),0,0-_()*190),b.scale.setScalar(.55+_()*.75)},3)),n.add(ai(5e3,{kutu:30,boy:1.7,renk:[2.2,.8,.22],hiz:[.25,1,.1],sal:1.7}));let y=[0,0,0];return{g:n,f:(b,_,S)=>{let M=xt.uIl.value*5;this.an.forEach((x,w)=>{x.value=se(1.4+w*1.15,2.4+w*1.15,M)}),this.fen.uniforms.ac.value=se(4,5,M)}}}},vf={ad:"MAKİNE",gok:`vec3 gokS(vec3 d){float h=max(d.y,0.);return mix(mix(vec3(.34,.06,.26),vec3(.05,.16,.30),smoothstep(-.6,.6,d.x)),vec3(.006,.009,.028),smoothstep(0.,.36,h))*.72;}
   vec3 gok(vec3 d){vec3 c=gokS(d);if(d.y>.0){vec2 p=d.xz/(d.y+.12);float a=fbm2(p*1.2+uT*.02),b=fbm2(p*3.+a*2.);c+=mix(vec3(.45,.08,.34),vec3(.04,.24,.42),smoothstep(-.6,.6,d.x))*smoothstep(.42,.85,a*.6+b*.5)*exp(-d.y*4.)*.8;c+=yildiz(d,.03,uT)*smoothstep(.12,.5,d.y);
   for(int i=0;i<4;i++){float k=float(i);vec3 e=normalize(vec3(sin(k*1.7+.4),.55+.2*k,cos(k*2.3)));float b2=abs(dot(d,e));vec3 u=normalize(cross(e,vec3(0,1,0)));float an=atan(dot(d,cross(e,u)),dot(d,u));float z=abs(fract(an*14.+uT*.10*(1.+k*.3))-.5);c+=vec3(1.4,1.7,2.2)*smoothstep(.0022,.0,b2)*smoothstep(.04,.0,z)*smoothstep(.05,.3,d.y);}
   }return c;}`,gunes:$e(-.35,.55,-.6).normalize(),gunesRenk:9417983,gunesSid:1.3,ortam:1.5,sis:[1181726,.011],yer:[16726688,.35],bak:{...mi(),poz:1.08,bloom:.95,acik:.55,kontrast:1.1,ca:1.1,golge:new he(.004,.002,.016),kazanc:new he(.98,1,1.05),doyum:1.12},kur(){let n=new it,e=this.gok;n.add(qi(e,"return 0.;","vec2 p=w.xz;vec2 b=abs(fract(p/9.)-.5);float yol=smoothstep(.36,.42,max(b.x,b.y));vec3 c=vec3(.006,.007,.012);float n=fbm2(p*.6);vec3 V=normalize(w-cameraPosition);vec3 R=reflect(V,normalize(vec3((n-.5)*.10,1.,(fbm2(p*.6+5.)-.5)*.10)));c+=gokS(R)*.55;float s=step(.42,b.x);float ak=p.y*.22+uT*mix(2.4,-2.1,step(0.,fract(p.x/9.)-.5));float ar=smoothstep(.93,1.,fract(ak+h11(floor(p.x/9.+.5))*7.))*smoothstep(.485,.46,b.x)*smoothstep(.43,.45,b.x);c+=mix(vec3(3.2,.35,.12),vec3(2.6,2.4,2.),step(0.,fract(p.x/9.)-.5))*ar*yol*2.;float ak2=p.x*.2+uT*1.9;float ar2=smoothstep(.95,1.,fract(ak2+h11(floor(p.y/9.+.5))*5.))*smoothstep(.485,.46,b.y)*smoothstep(.43,.45,b.y);c+=vec3(.3,1.5,2.4)*ar2*2.;c+=vec3(.5,.10,.42)*yol*.05;gl_FragColor=vec4(sisle(c,w,.0055),1.);",{y:-13,bol:60}));let t=new fi(1,1,1);t.translate(0,.5,0);let i=Le(Ut("varying vec3 bo;","vec4 o=modelMatrix*instanceMatrix*vec4(0,0,0,1.);vec3 S=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));float ek=(.10+.22*step(.6,id))*uNabiz*S.y*pow(.5+.5*sin(id*80.+floor(uT*3.2)*2.4),2.);for(int i=0;i<6;i++){float y=uT-uVur[i].z;if(y<4.){float d=length(o.xz-uVur[i].xy);ek+=S.y*.55*uVur[i].w*exp(-pow((d-y*42.)*.08,2.))*exp(-y*.9);}}float H=S.y+ek;q.y=o.y+position.y*H*smoothstep(0.,1.,uYt*.9-length(o.xz-vec2(0.,-26.))*.006);bo=vec3(S.x,H,S.z);"),`${yt}varying vec3 bo;${e}${Bt}void main(){vec3 N=normalize(n);float yan=step(abs(N.y),.5);vec2 q=vec2(abs(N.x)>.5?l.z*bo.z:l.x*bo.x,l.y*bo.y);vec2 a=vec2(.62,.80);vec2 i=floor(q/a),k=fract(q/a)-.5;float s=h21(i+id*91.);float pe=step(abs(k.x),.36)*step(abs(k.y),.30);float ya=step(.66+.22*sin(id*40.),s);ya*=mix(1.,step(.5,fract(uT*.35*s+s*9.)),step(.965,s));vec3 r=mix(vec3(1.5,.95,.5),vec3(.45,.95,1.6),step(.45,fract(id*7.)));r=mix(r,vec3(1.7,.25,1.1),step(.90,fract(id*13.)));vec3 c=vec3(.008,.010,.018)+gokS(reflect(normalize(w-cameraPosition),N))*.22;c+=r*pe*ya*yan*(.35+.9*fract(s*17.));float ke=max(smoothstep(.485,.497,abs(l.x)),smoothstep(.485,.497,abs(l.z)));float ne=step(.80,id);vec3 nr=mix(vec3(.05,1.2,2.2),vec3(2.3,.10,1.1),step(.90,id));c+=nr*ne*(ke*yan+(1.-yan)*max(ke,.05))*(.55+1.3*uNabiz);c+=vec3(2.6,.12,.08)*step(.993,l.y)*step(length(l.xz),.12)*step(.5,fract(uT*.8+id*9.));gl_FragColor=vec4(sisle(c,w,.0055),1.);}`);n.add(Lt(3e3,t,i,(d,p)=>{let v=Math.round((p()-.5)*46),g=Math.round(4-p()*44);if(Math.abs(v)<2)return!1;let m=Math.abs(v)*9,y=p();d.position.set(v*9+(p()<.5?2.1:-2.1),-13,g*9+(p()<.5?2.1:-2.1));let b=7+p()**3*62*Math.min(1,.3+m/110)+(m>30?p()*16:0);d.scale.set(2.7+y*1.4,b,2.7+p()*1.4)},6));let s=(d,p,v)=>{let g=new Gs;for(let S=0;S<p*4;S++){let M=S/(p*4)*6.2832,x=S%4<2?d:d*.86,w=S%4===0||S%4===1?0:.02;g[S?"lineTo":"moveTo"](Math.cos(M+w)*x,Math.sin(M+w)*x)}g.closePath();for(let S=0;S<6;S++){let M=new Bn,x=S/6*6.283;M.absellipse(Math.cos(x)*d*.52,Math.sin(x)*d*.52,d*.19,d*.19,0,6.283,!0),g.holes.push(M)}let m=new Bn;m.absellipse(0,0,d*.1,d*.1,0,6.283,!0),g.holes.push(m);let y=new Vr(g,{depth:v,bevelSize:.06,bevelThickness:.06,bevelSegments:2,curveSegments:14}).translate(0,0,-v/2),b=y.attributes.position,_=y.attributes.uv;for(let S=0;S<b.count;S++)_.setXY(S,b.getX(S)/d,b.getY(S)/d);return y},r=(d,p)=>Le(Zn.replace("varying vec2 v;","varying vec2 v;varying vec3 l,no,mk;").replace("v=uv;","v=uv;l=position;no=normal;mk=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;"),`varying vec3 w,n,l,no,mk;varying vec2 v;uniform vec3 r,ne;${e}${Bt}
      // torna izi: parlama merkezden yelpaze gibi açılır
      float yel(vec3 T,vec3 V,vec3 p,float k){vec3 H=normalize(normalize(p-w)-V);float d=dot(T,H);return pow(max(1.-d*d,0.),k);}
      void main(){vec3 N=normalize(n),V=normalize(w-cameraPosition);float q=length(v),yuz=smoothstep(.8,.95,abs(normalize(no).z));vec3 ra=normalize(w-mk+1e-4),T=normalize(cross(N,ra));float iz=n2(vec2(q*190.,2.))*.55+n2(vec2(q*61.,7.))*.45;float f=fbm2(l.xy*.9+4.);
      float ol=0.;for(int i=0;i<4;i++){float a=i==0?.285:i==1?.36:i==2?.70:.815;ol=max(ol,smoothstep(.0085,.003,abs(q-a)));}
      vec2 b=vec2(atan(v.y,v.x)/6.2832*24.,(q-.765)*26.);b.x=(fract(b.x)-.5)*q*6.2832/24.*26.;float ci=length(b);float vi=smoothstep(.46,.40,ci),vc=smoothstep(.50,.42,ci)-vi;
      vec3 y=reflect(V,N);vec3 c=r*(.05+gokS(vec3(y.x,abs(y.y),y.z))*1.1);vec3 mg=vec3(2.6,.35,1.5),cy=vec3(.35,1.5,2.7);float K=mix(26.,60.,iz);
      vec3 yp=mg*yel(T,V,vec3(-5.,6.,-10.),K)+cy*yel(T,V,vec3(7.,8.,-28.),K)+vec3(1.5,1.6,1.9)*yel(T,V,mk+vec3(0.,14.,6.),K*2.4)*.8;c+=r*yp*(.45+.9*iz)*yuz*(.6+.6*f);
      c+=r*(1.-yuz)*(mg*.5*max(dot(N,normalize(vec3(-5.,6.,-10.)-w)),0.)+cy*.5*max(dot(N,normalize(vec3(7.,6.,-28.)-w)),0.)+.12);c*=1.-.35*smoothstep(.45,.8,f);
      c=mix(c,c*.12,max(ol,vc)*yuz);c+=r*vi*yuz*(.25+1.2*pow(max(dot(normalize(N+vec3(b*.8,0.)),normalize(vec3(-.4,.8,.3))),0.),6.));
      c+=ne*yuz*(smoothstep(.0075,.0035,abs(q-.875))*(.9+2.2*uNabiz)+exp(-abs(q-.875)*60.)*(.05+.16*uNabiz));gl_FragColor=vec4(sisle(c,w,.0055),1.);}`,{r:{value:new he(...d)},ne:{value:new I(...p)}}),a=r([.62,.4,.24],[2.4,.22,1.2]),o=r([.42,.48,.6],[.1,1.3,2.4]);this.dis=[];for(let[d,p,v,g,m,y,b,_]of[[4.6,28,-9.6,.2,-8,.3,a,1.2],[2.6,16,-8.6,5.6,-11.6,-.525,o,1.2],[6.4,38,15.5,-1.5,-24,-.22,a,-1.15],[3.2,19,13.4,6.8,-29.5,.44,o,-1.15],[7.5,44,-13,-2,-30,.18,o,1.2],[3.4,20,-11.6,7,-35.5,-.4,a,1.2],[5,30,12,0,-40,.27,a,-1.15]]){let S=ot(s(d,p,.8),b,v,g,m),M=new it;S.position.set(0,0,0),M.position.set(v,g,m),M.rotation.y=_,M.add(S),n.add(M),this.dis.push([S,y])}let l=new qn(16732080,160,40,1.8),c=new qn(3721471,160,40,1.8);l.position.set(-5,6,-10),c.position.set(7,6,-28),n.add(l,c);let u=new wt(1,1),f=Le("varying vec2 v;varying float a;void main(){v=uv;float s=float(gl_InstanceID),L=13.,y=mod(uT+s*3.4,L)/L;vec3 b=vec3((h11(s*3.)-.5)*240.,-13.,-170.-h11(s*5.)*90.);float h=pow(y,2.1)*330.;vec3 p=b+vec3(sin(s)*h*.10,h,0.);float bo=min(h,75.);vec3 d=normalize(vec3(sin(s)*.1,1.,0.));vec3 ya=normalize(cross(d,cameraPosition-p));p-=d*uv.y*bo;p+=ya*(uv.x-.5)*(3.+9.*uv.y);a=smoothstep(1.,.7,y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec2 v;varying float a;void main(){float x=abs(v.x-.5)*2.;float g=mix(.18,1.,v.y);float k=smoothstep(g,0.,x)*(.35+.9*n2(vec2(v.x*7.,v.y*13.+uT*3.)));vec3 c=kara(.98-.75*v.y)*exp(-v.y*4.)*7.+vec3(.45,.35,.5)*.35*(1.-v.y);gl_FragColor=vec4(c*k*a,1.);}",{},{...At,side:Je}),h=new di(u,f,4);return h.frustumCulled=!1,n.add(h),n.add(ai(5e3,{kutu:32,boy:1.5,renk:[.25,1.1,1.9],hiz:[0,.35,.9],sal:.7}),ai(1800,{kutu:32,boy:1.9,renk:[1.9,.22,1.1],hiz:[0,.5,-.6],sal:.7})),{g:n,f:(d,p)=>{for(let[v,g]of this.dis)v.rotation.z+=p*g*(1+1.6*xt.uNabiz.value)}}}},Yx="float hgur(float x){return n2(vec2(x,3.));}vec3 halka(vec3 d,vec3 c){vec3 e=normalize(vec3(.30,.50,.62));float b=dot(d,e)/.016;vec3 u=normalize(cross(e,vec3(0,1,0)));float an=atan(dot(d,cross(e,u)),dot(d,u));float uf=smoothstep(.0,.16,d.y);if(abs(b)<1.){float p=smoothstep(1.,.86,abs(b));float s=step(.08,abs(fract(an*46.)-.5))*.6+.4;vec3 r=mix(vec3(1.25,1.12,1.0),vec3(.55,.66,.78),smoothstep(-.7,.8,b))*s;r+=vec3(1.9,1.2,.5)*step(.80,h21(floor(vec2(an*420.,b*6.))))*.9;r+=vec3(.2,1.6,1.4)*smoothstep(.10,.0,abs(b-.05))*step(.6,fract(an*9.-uT*.25));c=mix(c,r,p*uf*.92);}c+=vec3(1.,.8,.5)*exp(-abs(b)*.9)*.10*uf;float b2=dot(d,normalize(vec3(-.42,.60,.55)))/.0045;if(abs(b2)<1.)c=mix(c,vec3(1.5,1.4,1.3),(1.-abs(b2))*uf*.7);return c;}";function xf(n=1){let e=[];for(let r=0;r<=44;r++){let a=r/44;e.push(new ee((.95-.62*a**.8+.3*Math.sin(a*5.2)*(1-a))*(a>.985?.05:1),a*16))}let i=new an(e,36),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),l=s.getZ(r),c=Math.atan2(l,a)+o*.11*n,u=Math.hypot(a,l)*(1+.16*Math.cos(3*(c-o*.22*n)));s.setXYZ(r,Math.cos(c)*u,o,Math.sin(c)*u)}return i.computeVertexNormals(),i}var yf={ad:"GELECEK",gok:`vec3 gokS(vec3 d){float h=max(d.y,0.),s=max(dot(d,uG),0.);vec3 c=mix(vec3(.74,.38,.25),vec3(.17,.35,.46),smoothstep(0.,.22,h));c=mix(c,vec3(.016,.070,.21),smoothstep(.12,.70,h));return c*.66+vec3(1.9,.92,.42)*(pow(s,14.)*.26+pow(s,110.)*.7);}
   ${Yx}vec3 gok(vec3 d){vec3 c=gokS(d);c+=vec3(9.,6.8,4.4)*smoothstep(.9982,.9989,dot(d,uG));if(d.y>.0){c+=yildiz(d,.03,uT)*smoothstep(.35,.8,d.y)*.7;vec3 ay=normalize(vec3(-.62,.40,-.55));vec3 u=normalize(cross(ay,vec3(0,1,0))),v=cross(u,ay);vec2 p=vec2(dot(d,u),dot(d,v))/.082;float r=length(p);if(r<1.&&dot(d,ay)>0.){float n=fbm2(p*3.+2.),z=sqrt(1.-r*r);float L=smoothstep(-.2,.6,dot(vec3(p,z),normalize(vec3(.75,-.2,.5))));vec3 m=vec3(.80,.78,.80)*(.45+.7*n)*L+c*.55;vec2 g=abs(fract(p*9.)-.5);m+=vec3(1.7,1.1,.45)*step(.62,h21(floor(p*26.)))*smoothstep(.45,.62,n)*(1.-L)*1.2;c=mix(c,m,smoothstep(1.,.97,r)*.93);}
    c=halka(d,c);vec2 q=d.xz/(d.y+.13);float a=fbm2(q*.8+uT*.014),b=fbm2(q*2.3+a*1.7);float k=smoothstep(.48,.86,a*.62+b*.45)*smoothstep(.0,.12,d.y);c=mix(c,mix(vec3(.30,.25,.33),vec3(1.4,.74,.44),smoothstep(-.1,.95,dot(d,uG))),k*.60);}return c;}`,gunes:$e(.24,.17,-.95).normalize(),gunesRenk:16765600,gunesSid:4.4,ortam:1,sis:[4867664,.0055],yer:[5210248,.5],bak:{...mi(),poz:.84,bloom:.55,isin:.3,isinRenk:new he(1,.72,.46),acik:.5,kontrast:1.07,golge:new he(.002,.01,.016),kazanc:new he(1.02,1.01,.99),doyum:1.1},kur(){let n=new it,e=this.gok;n.add(qi(e,"float a=fbm2(p*.018+uT*.012),b=fbm2(p*.06+a*2.-uT*.015);return a*13.+b*5.-9.;","float a=fbm2(w.xz*.10+uT*.02);float L=clamp(dot(N,uG)*.9+.35,0.,1.);vec3 c=mix(vec3(.10,.14,.25),vec3(.95,.58,.40),L*L);c+=vec3(1.7,.95,.5)*pow(max(dot(normalize(w-cameraPosition),uG),0.),7.)*.4*(.5+a);c=mix(c,c*.72,smoothstep(.3,.65,a)*.5);gl_FragColor=vec4(sisle(c,w,.0028),1.);",{y:-17,boy:1300}));let t=new Wr(1,28),i=Le(Ut("","vec3 d=normalize(position);float nn=fbm3(d*2.2+id*30.),m=fbm3(d*6.+id*20.);vec3 p2=d*(.78+.44*nn);p2.y=d.y>0.?p2.y*.20+m*.10:p2.y*(1.0+.9*m)*smoothstep(1.05,.0,length(d.xz)*.55);l=p2;q=modelMatrix*instanceMatrix*vec4(p2,1.);q.y+=sin(uT*.35+id*40.)*.7;n=normalize(d.y>0.?vec3(0,1,0)+(vec3(m,nn,m)-.5)*.8:d+(vec3(m,nn,fbm3(d*9.))-.5)*1.7);"),`${yt}${e}${Bt}void main(){vec3 N=normalize(n);float ot=smoothstep(-.01,.05,l.y);float f=fbm3(w*.45);vec3 c=mix(mix(vec3(.10,.085,.08),vec3(.30,.24,.20),f),mix(vec3(.06,.17,.05),vec3(.20,.32,.08),f),ot);c*=.42*vec3(.7,.85,1.)+1.7*max(dot(N,uG),0.)*vec3(1.,.8,.6);c+=vec3(.9,.55,.3)*pow(1.-abs(dot(N,normalize(cameraPosition-w))),3.)*.3;gl_FragColor=vec4(sisle(c,w,.0024),1.);}`),s=[[-27,-4,-34,11],[30,-6,-52,14],[-52,3,-84,19],[58,5,-108,22],[-22,9,-128,13],[24,-8,-8,8.5],[-20,-9,-2,7],[8,16,-170,17],[-95,12,-160,26],[104,-2,-190,30]];n.add(Lt(s.length,t,i,(h,d,p)=>{h.position.set(...s[p].slice(0,3)),h.scale.setScalar(s[p][3]),h.rotation.y=p}));let r=h=>0,a=Le(`attribute vec3 aE;${yt}varying float e;void main(){v=uv;e=aE.x;l=position;id=h11(instanceMatrix[3].x*.31+instanceMatrix[3].z*.17);vec4 q=modelMatrix*instanceMatrix*vec4(position,1.);q.x+=sin(uT*.9+id*30.+position.y*.2)*position.y*.015;n=normalize(mat3(instanceMatrix)*normal);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`${yt}varying float e;${e}${Bt}void main(){vec3 c=e>.5?mix(vec3(.05,.17,.07),mix(vec3(.24,.32,.08),vec3(.85,.34,.42),step(.72,id)),id*.9):vec3(.13,.09,.06);c*=.55+1.7*max(dot(normalize(n),uG),0.);c+=vec3(.6,.5,.2)*e*pow(max(dot(normalize(w-cameraPosition),uG),0.),4.)*.5;gl_FragColor=vec4(sisle(c,w,.0024),1.);}`,{},{side:Je});n.add(Lt(330,Nu(),a,(h,d,p)=>{let v=s[p%s.length],g=d()*6.283,m=Math.sqrt(d())*.62;h.position.set(v[0]+Math.cos(g)*m*v[3],v[1]+v[3]*.13,v[2]+Math.sin(g)*m*v[3]),h.scale.setScalar(.1+d()*.13+v[3]*.006),h.rotation.y=g},14)),this.kuM=Le(Ut("","float B=length(instanceMatrix[1].xyz)*16.;l=vec3(position.x,position.y/16.,position.z);v=vec2(uv.x,B);"),`${yt}${e}${Bt}void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float an=atan(l.z,l.x);float y=l.y*v.y;float kat=fract(y*.55);float cam=smoothstep(.10,.16,kat)*smoothstep(.92,.86,kat);float ba=step(.80,h21(vec2(floor(y*.55*.25),id*9.)));vec3 c=mix(vec3(.80,.80,.80),vec3(.10,.17,.22),cam*.85);c=mix(c,mix(vec3(.05,.20,.07),vec3(.28,.40,.10),n2(vec2(an*20.,y*5.))),ba*smoothstep(.55,.15,kat)*.95);c*=.40*vec3(.75,.9,1.05)+1.5*max(dot(N,uG),0.)*vec3(1.,.82,.62);c+=gokS(reflect(-V,N))*cam*.55;float s=h21(vec2(floor(an*14.),floor(y*.55))+id*40.);c+=vec3(1.9,1.15,.5)*cam*step(.74,s)*.55;c+=vec3(.2,1.5,1.2)*smoothstep(.03,.0,abs(fract(l.y*1.+an*.32-uT*.08)-.5))*.9;c+=vec3(1.,.7,.42)*pow(1.-abs(dot(N,V)),4.)*.6;gl_FragColor=vec4(sisle(c,w,.0026),1.);}`);let o=[];{let h=Qt(17);for(let[d,p]of s.entries())for(let v=0;v<(d===7?6:4);v++){let g=h()*6.28,m=h()*.45*p[3];o.push([p[0]+Math.cos(g)*m,p[1]+p[3]*.06,p[2]+Math.sin(g)*m,p[3]*(.05+h()*.065),.9+h()*1.6])}for(let d=0;d<46;d++){let p=h()<.5?-1:1;o.push([p*(34+h()*170),-26,-40-h()*260,1.6+h()*2.6,1.2+h()*1.7])}}n.add(Lt(o.length,xf(),this.kuM,(h,d,p)=>{let[v,g,m,y,b]=o[p];h.position.set(v,g,m),h.scale.set(y,y*b,y),h.rotation.y=p*2.1}));let l=new wt(1,1);n.add(Lt(900,l,Le(Ut("vec3 yo(float s,float k){return vec3(sin(s*.021+k*2.1)*(26.+k*9.)+cos(s*.013+k)*22.,2.+k*3.4+sin(s*.03+k)*4.,-150.+s);}","float k=floor(id*7.),yon=mod(k,2.)*2.-1.,s=mod((uT*(16.+k*2.)+fract(id*83.)*300.)*yon,300.);vec3 b=yo(s,k),e=yo(s-3.2*yon,k);vec3 y=normalize(cross(b-e,cameraPosition-b));q=vec4(mix(e,b,uv.y)+y*(uv.x-.5)*.34,1.);"),`${yt}void main(){float x=1.-abs(v.x-.5)*2.;float k=floor(id*7.);vec3 r=mix(vec3(1.9,1.1,.45),vec3(.3,1.6,1.7),mod(k,2.));gl_FragColor=vec4(r*pow(x,2.)*pow(v.y,3.)*2.2*exp(-length(w-cameraPosition)*.006),1.);}`,{},{...At,side:Je}),(h,d)=>{h.position.set(d()*99,d()*99,d()*99)},19));let c=new wt(1,1);n.add(Lt(16,c,Le(Ut("","vec3 b=(modelMatrix*instanceMatrix*vec4(0,0,0,1.)).xyz;vec3 y=normalize(cross(vec3(0,1,0),cameraPosition-b));vec2 S=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));q.xyz=b+y*position.x*S.x*(1.+(1.-uv.y)*1.3)+vec3(0,(uv.y-1.)*S.y,0);"),`${yt}void main(){float a=smoothstep(0.,.25,v.x)*smoothstep(1.,.75,v.x);float f=n2(vec2(v.x*16.,v.y*7.+uT*2.6))*.7+n2(vec2(v.x*40.,v.y*14.+uT*4.))*.5;gl_FragColor=vec4(vec3(1.3,1.25,1.2),a*f*smoothstep(0.,.55,v.y)*.72);}`,{},{transparent:!0,depthWrite:!1,side:Je}),(h,d,p)=>{let v=s[p%8],g=d()*6.28;h.position.set(v[0]+Math.cos(g)*v[3]*.72,v[1]+.2,v[2]+Math.sin(g)*v[3]*.72+1),h.scale.set(1+d()*1.6,v[3]*1.5,1)},4));let u=new _i(.9,1.5,900,10,1,!0);n.add(ot(u,Le(Zn,`varying vec3 w,n;varying vec2 v;${e}${Bt}void main(){float s=smoothstep(.06,.0,abs(fract(w.y*.018-uT*.35)-.5));vec3 c=vec3(.85,.86,.9)*.7+vec3(.3,2.2,1.9)*s*2.4;gl_FragColor=vec4(sisle(c,w,.0022),1.);}`),-78,400,-230));let f=new lt;return f.setAttribute("position",new De([0,0,.3,0,0,-.25,.9,0,-.12,0,0,.3,-.9,0,-.12,0,0,-.25],3)),f.computeVertexNormals(),n.add(Lt(150,f,Le(Ut("","float gr=floor(id*4.),s=uT*.16+gr*1.7+fract(id*37.)*.32;float R=18.+gr*9.;vec3 b=vec3(sin(s)*R,6.+gr*3.+sin(s*3.+id*9.)*1.6,-34.+cos(s)*R)+(h33(vec3(id*70.,id*30.,1.))-.5)*7.;vec3 z=normalize(vec3(cos(s),0,-sin(s))),x=cross(vec3(0,1,0),z);float f=sin(uT*8.+id*70.);q=vec4(b+(x*position.x+z*position.z)*.8+vec3(0,abs(position.x)*f*.55,0),1.);"),`${yt}${e}${Bt}void main(){gl_FragColor=vec4(sisle(vec3(.95,.86,.80)*.8,w,.004),1.);}`,{},{side:Je}),(h,d)=>{h.position.set(d()*90,d()*90,d()*90)},23)),n.add(ai(4500,{kutu:32,boy:1.6,renk:[1.6,1.2,.7],hiz:[.3,.25,.2],sal:1.4})),{g:n,f(){}}}},_f={ad:"SON",gok:`vec3 gokS(vec3 d){float h=max(d.y,0.),s=max(dot(d,uG),0.);return mix(vec3(.20,.030,.012),vec3(.010,.004,.010),smoothstep(0.,.42,h))+vec3(.85,.15,.03)*pow(s,7.)*.26;}
   vec3 gok(vec3 d){vec3 c=gokS(d)*.75;c+=yildiz(d,.05,uT)*smoothstep(.12,.45,d.y)*.8;vec3 e=normalize(uG);float m=dot(d,e),R=.86;float an=acos(clamp(m,-1.,1.)),R0=.19+.13*uIl;if(an<R0*1.35){vec3 u=normalize(cross(e,vec3(0,1,0))),v=cross(u,e);vec2 p=vec2(dot(d,u),dot(d,v))/sin(R0);float r=an/R0;float te=atan(p.y,p.x);
     if(r<1.){float z=sqrt(max(0.,1.-r*r));vec3 q=vec3(p,z);vec3 k=q*4.2;k.xz*=don(uT*.02);float f=sirt(k+fbm3(k*1.3+uT*.05)*1.2),g2=fbm3(k*4.+uT*.10);float le=smoothstep(.40,.27,fbm3(k*.62+9.))*.75;float i=(.40+.62*f+.18*g2)*(.42+.58*pow(z,.42))*(1.-le*.62);c=mix(c,vec3(1.9,.40,.060)*i*i*2.3+vec3(2.,1.0,.30)*pow(max(f-.62,0.)*2.,2.)*1.3,smoothstep(1.,.985,r));}
     else{float h=(r-1.);float pr=fbm3(vec3(cos(te)*3.,sin(te)*3.,uT*.06))*1.2+fbm3(vec3(cos(te)*9.,sin(te)*9.,uT*.12-h*8.))*.7;c+=vec3(2.6,.55,.10)*exp(-h*26./max(pr*pr,.05))*1.2;}}return c;}`,gunes:$e(-.06,.175,-.98).normalize(),gunesRenk:16734754,gunesSid:3.4,ortam:.9,sis:[1311747,.009],yer:[5903368,.4],bak:{...mi(),poz:.92,bloom:.72,isin:.16,isinRenk:new he(1,.34,.12),acik:.55,isi:1.4,kontrast:1.12,golge:new he(.012,.002,.004),kazanc:new he(1.05,.97,.92),doyum:1.04},kur(){let n=new it,e=this.gok;n.add(qi(e,"vec2 v=vor(p*.16+fbm2(p*.1));return fbm2(p*.025)*7.-3.5-smoothstep(.16,.0,v.y-v.x)*.55+smoothstep(60.,300.,abs(p.x))*30.*pow(fbm2(p*.008+6.),1.4);","vec2 v=vor(w.xz*.16+fbm2(w.xz*.1)),v2=vor(w.xz*.62);float k=smoothstep(.12,.0,v.y-v.x),k2=smoothstep(.10,.0,v2.y-v2.x);float t=fbm2(w.xz*.9);vec3 c=mix(vec3(.09,.055,.04),vec3(.24,.17,.13),t)*(1.-.6*k2)*(1.-.8*k);c*=.20+1.5*max(dot(N,uG),0.)*vec3(1.,.45,.25);c+=kara(.34+.30*uIl+.1*t)*k*(.35+1.8*uIl);gl_FragColor=vec4(sisle(c,w,.0040),1.);",{y:-5.5}));let t=Le(Ut("","l=vec3(position.x,position.y/16.,position.z);"),`${yt}${e}${Bt}void main(){vec3 N=normalize(n),V=normalize(w-cameraPosition);float f=fbm3(w*.5);if(fbm3(w*.33+id*9.)<.36)discard;vec3 c=mix(vec3(.05,.04,.038),vec3(.13,.10,.085),f)*(.18+1.4*max(dot(N,uG),0.)*vec3(1.,.42,.22));c+=vec3(1.,.24,.05)*pow(1.-abs(dot(N,V)),3.)*.35;c+=kara(.55)*step(.72,f)*.3;gl_FragColor=vec4(sisle(c,w,.0040),1.);}`,{},{side:Je});n.add(Lt(40,xf(),t,(a,o,l)=>{let c=l%2?1:-1;a.position.set(c*(13+o()*120),-8,0-o()*200);let u=1+o()*2.6;a.scale.set(u,u*(1+o()),u),a.rotation.set((o()-.5)*1.1,o()*6,(o()-.5)*1.25)},27));let i=new ln(150,4.2,10,220,2.2),s=ot(i,t,34,-52,-190);s.rotation.set(.18,-.35,.12);let r=new di(i,t,1);return s.updateMatrix(),r.setMatrixAt(0,s.matrix),r.frustumCulled=!1,n.add(r),n.add(Lt(30,new wt(1,1),Le(Ut("","vec3 b=(modelMatrix*instanceMatrix*vec4(0,0,0,1.)).xyz;b.x=mod(b.x+uT*5.+80.,160.)-80.;vec3 y=normalize(cross(vec3(0,1,0),cameraPosition-b));q.xyz=b+y*position.x*46.+vec3(0,position.y*12.,0);"),`${yt}${e}void main(){vec2 p=v-.5;float f=fbm2(vec2(p.x*5.-uT*.5+id*30.,p.y*3.+id*9.));float a=smoothstep(.5,.1,length(p))*smoothstep(.35,.8,f)*.5;gl_FragColor=vec4(gokS(normalize(w-cameraPosition))*1.15+vec3(.10,.03,.01),a);}`,{},{transparent:!0,depthWrite:!1,side:Je}),(a,o)=>{a.position.set((o()-.5)*160,-2+o()*3,-8-o()*120)},9)),n.add(ai(11e3,{kutu:40,boy:1.9,renk:[2.2,.55,.12],hiz:[2.2,1,.8],sal:2.4})),{g:n,f(){}}}},Hl={ad:"SESSİZLİK",gok:"vec3 gokS(vec3 d){return vec3(.0015,.002,.004);}vec3 gok(vec3 d){float a=fbm3(d*1.7+vec3(3,8,1)),b=fbm3(d*3.4+a*2.);vec3 c=vec3(.10,.16,.24)*pow(b,4.)*2.*uIl+gokS(d);return c+yildiz(d,.018+.05*uIl,uT)*(.35+uIl);}",gunes:$e(-.35,.75,-.5).normalize(),gunesRenk:14674175,gunesSid:1.6,ortam:.8,sis:[65794,.03],bak:{...mi(),poz:1,bloom:.8,acik:.6,vinyet:.6,doyum:.92},kur(){let n=new it;return n.add(ai(2500,{kutu:26,boy:1.5,renk:[.8,.9,1.2],hiz:[0,.08,0],sal:.8})),{g:n,f(){}}}};var nr=[hf,df,er,fs,ir,vf,yf,_f,Hl],bf=new on(1,64,40),Gl=class{constructor(e){this.m=e,this.kurulu=[],this.no=-1;let t=e.sahne;this.gun=new Kr(16777215,1),this.gun.castShadow=!0;let i=this.gun.shadow;i.mapSize.set(2048,2048),Object.assign(i.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:60}),i.bias=-6e-4,i.normalBias=.02,t.add(this.gun,this.gun.target),this.yar=new Yr(16777215,0,0),t.add(this.yar),t.fog=new Ar(0,.01),this.gokler={}}gokM(e,t){return this.gokler[t]||=Le("varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;}",`varying vec3 d;${e}void main(){vec3 c=gok(normalize(d));gl_FragColor=vec4(max(c,0.),1.);}`,{},{side:qt,depthWrite:!1,depthTest:!0})}kur(e){return this.kurulu[e]||=(()=>{let t=nr[e],i=t.kur(this),s=new bt(bf,this.gokM(t.gok,"c"+e));return s.frustumCulled=!1,s.renderOrder=-10,i.g.add(s),i.g.visible=!1,this.m.sahne.add(i.g),i})()}sec(e,t){this.kurulu.forEach((s,r)=>s&&(s.g.visible=r===e));let i=nr[e];this.kur(e).g.visible=!0,this.no=e,this.C=i,this.t0=t,this.ayar(i,e)}ayar(e,t){xt.uG.value.copy(e.gunes),this.gun.color.set(e.gunesRenk),this.gun.intensity=e.gunesSid,this.m.sahne.fog.color.set(e.sis[0]),this.m.sahne.fog.density=e.sis[1],this.m.sahne.environmentIntensity=e.ortam,this.yar.color.set(e.gunesRenk),this.yar.groundColor.set(e.yer?.[0]??0),this.yar.intensity=e.yer?.[1]??.2;let i=this.m.bak,s=e.bak;for(let a in s)i[a]?.copy?i[a].copy(s[a]):i[a]=s[a];i.gunes.copy(e.gunes);let r=new Un;r.add(new bt(bf,this.gokM(e.gok,"c"+t))),r.children[0].frustumCulled=!1,this.m.ortam(r)}guncelle(e,t,i){xt.uT.value=e,xt.uYt.value=e-this.t0,this.gun.position.copy(i).addScaledVector(this.C.gunes,26),this.gun.target.position.copy(i),this.kurulu[this.no].f?.(e,t,e-this.t0)}};var va=2.5,Vl=$e(0,0,-25.5),Mf=(n,e,t)=>$e(ft(n[0],e[0],t),ft(n[1],e[1],t),ft(n[2],e[2],t)),wi=(n,e)=>{let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],s=n[t+1],r=jt((e-i[0])/(s[0]-i[0])),a=r*r*(3-2*r);return[Mf(i[1],s[1],a),Mf(i[2],s[2],a),ft(i[3]??42,s[3]??42,a)]},$x="vec3 gokS(vec3 d){return vec3(.0012,.0016,.0035);}vec3 gok(vec3 d){float a=fbm3(d*1.9+2.),b=fbm3(d*4.+a*2.5);vec3 e=normalize(vec3(.5,.35,.7));float m=exp(-pow(dot(d,e)*3.,2.));return gokS(d)+vec3(.10,.13,.30)*pow(b,2.4)*(m+.12)*2.2+vec3(.40,.15,.11)*pow(a,3.6)*(m+.08)*2.6+yildiz(d,.05+.12*m,uT)*1.1;}",xa=(n,e,t="")=>({gok:$x,gunes:$e(...n).normalize(),gunesRenk:16777215,gunesSid:2,ortam:.5,sis:[0,1e-4],bak:{...mi(),poz:1,bloom:.8,acik:0,hareket:.8,vinyet:.45,...e}}),sr=()=>Le("varying vec3 w,n,l;void main(){l=normalize(position);vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*q;}",`varying vec3 w,n,l;uniform float eri,su,kent,kav,bul;uniform vec4 iz;
  float yh(vec3 p){return fbm3(p*1.9+fbm3(p*1.3+4.)*1.5)*.72+fbm3(p*7.)*.28;}
  void main(){vec3 p=l,N=normalize(n),V=normalize(cameraPosition-w);float h=yh(p),e=.012;vec3 gr=vec3(yh(p+vec3(e,0,0))-h,yh(p+vec3(0,e,0))-h,yh(p+vec3(0,0,e))-h)/e;vec3 Nb=normalize(N-gr*.16);float L=max(dot(Nb,uG),0.),L0=dot(N,uG);
   vec3 tas=mix(vec3(.05,.04,.038),vec3(.20,.16,.13),h*1.3);vec3 yer=mix(vec3(.16,.13,.07),mix(vec3(.05,.12,.03),vec3(.42,.40,.36),smoothstep(.58,.70,h)),smoothstep(0.,1.,su));float de=smoothstep(.02,-.02,h-.53*su-(1.-su)*.0);vec3 c=mix(tas,yer,su);vec3 S=c*L*1.5;
   if(su>.01){vec3 d=mix(vec3(.006,.035,.085),vec3(.02,.13,.17),smoothstep(.10,.0,.53*su-h))*(.25+1.4*max(L0,0.));d+=vec3(1.7,1.4,1.1)*pow(max(dot(reflect(-uG,N),V),0.),60.);S=mix(S,d,de*step(.0,su-.001));}
   vec3 q=p*5.+fbm3(p*3.+uT*.03)*2.;float n1=sirt(q+uT*.04);float cr=smoothstep(.55,.95,n1)+smoothstep(.62,.40,h)*.7;S+=kara(.30+.46*min(cr,1.2)*eri)*cr*cr*eri*.85;S*=mix(1.,.55,eri*.5);
   if(iz.w>0.){float d=distance(p,iz.xyz);S+=kara(1.-d*.55/iz.w)*smoothstep(iz.w,iz.w*.1,d)*1.5*eri;}
   if(bul>.01){float cb=fbm3(p*4.+fbm3(p*3.+uT*.02)*2.2+vec3(uT*.012,0,0));float k=smoothstep(.50,.76,cb)*bul;S=mix(S,vec3(.85,.88,.95)*(.05+1.35*max(L0,0.)),k*.92);}
   if(kent>.01){float g=smoothstep(.12,-.16,L0);float m=step(.53,h)*smoothstep(.42,.60,fbm3(p*9.+3.));float s=pow(n3(p*95.),4.)*5.+pow(n3(p*210.),6.)*9.+pow(1.-abs(2.*n3(p*26.)-1.),9.)*.9;S+=mix(vec3(1.9,1.05,.42),vec3(.5,1.6,1.5),step(.72,fbm3(p*5.)))*m*s*g*kent*1.3;}
   if(kav>.01){vec3 k2=mix(vec3(.02,.012,.010),vec3(.10,.05,.035),h)*L*2.+kara(.30+.55*smoothstep(.55,.95,n1))*smoothstep(.45,.95,n1)*1.6*kav;S=mix(S,k2,kav);}
   float fr=pow(1.-max(dot(N,V),0.),3.);vec3 at=mix(vec3(.22,.50,1.15),vec3(1.4,.38,.08),max(eri,kav));S+=at*fr*(.15+1.4*smoothstep(-.35,.6,L0))*(su*.9+eri*.5+kav*.4);gl_FragColor=vec4(S,1.);}`,{eri:{value:0},su:{value:0},kent:{value:0},kav:{value:0},bul:{value:0},iz:{value:new nt(0,0,0,0)}}),Wl=n=>Le(Zn,"varying vec3 w,n;uniform vec3 r;uniform float k;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float d=dot(-N,V);float f=pow(clamp(d*2.6,0.,1.),3.2);gl_FragColor=vec4(r*f*(.10+1.2*smoothstep(-.5,.6,dot(N,uG)))*k,1.);}",{r:{value:new I(...n)},k:{value:1}},{...At,side:qt}),Ti=new on(1,160,100),ku=()=>Le(Zn.replace("varying vec2 v;","varying vec2 v;varying vec3 l;").replace("v=uv;","v=uv;l=normalize(position);"),"varying vec3 w,n,l;varying vec2 v;uniform float sic,k;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float z=max(dot(N,V),0.);vec3 q=l*5.;q.xz*=don(uT*.03);float f=sirt(q+fbm3(q*1.3+uT*.06)*1.3),g=fbm3(q*5.+uT*.16);float le=smoothstep(.42,.26,fbm3(q*.55+9.))*.7;float i=(.36+.66*f+.22*g)*(.36+.64*pow(z,.45))*(1.-le*.6);vec3 a=mix(vec3(1.9,.34,.045),vec3(1.7,1.25,.75),sic);gl_FragColor=vec4((a*i*i*1.55+vec3(2.2,1.0,.30)*pow(max(f-.6,0.)*2.,2.)*1.0)*k,1.);}",{sic:{value:0},k:{value:1}}),Du=()=>Le("varying vec2 v;void main(){v=position.xy;vec4 q=modelMatrix*vec4(0,0,0,1.);vec3 z=normalize(cameraPosition-q.xyz),x=normalize(cross(vec3(0,1,0),z)),y=cross(z,x);float s=length(modelMatrix[0].xyz);gl_Position=projectionMatrix*viewMatrix*vec4(q.xyz+(x*position.x+y*position.y)*s,1.);}","varying vec2 v;uniform vec3 r;uniform float k;void main(){float d=length(v)*2.;float a=atan(v.y,v.x);float pr=fbm3(vec3(cos(a)*3.,sin(a)*3.,uT*.08))*1.1+fbm3(vec3(cos(a)*10.,sin(a)*10.,uT*.15-d*5.))*.6;float h=max(d-.485,0.);float c=exp(-h*20./max(pr*pr,.06))*1.5+exp(-h*4.5)*.22;c*=smoothstep(1.,.65,d)*step(.40,d);gl_FragColor=vec4(r*c*k,1.);}",{r:{value:new I(2.4,.62,.12)},k:{value:1}},{...At,side:Je}),rr=(n,e,t,i={},s=1)=>{let r=Qt(n+s),a=new lt,o=new Float32Array(n*3),l=new Float32Array(n*3);for(let u=0;u<o.length;u++)o[u]=r(),l[u]=r();a.setAttribute("position",new St(o,3)),a.setAttribute("aR",new St(l,3));let c=new Gi(a,Le("attribute vec3 aR;varying vec3 c;varying float a;"+e,t||"varying vec3 c;varying float a;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(c*a*exp(-r*r*4.5),1.);}",i,At));return c.frustumCulled=!1,c},ar=new wt(2,2),Ai=[];Ai[0]={olcu:5,C:{...xa([-.6,.3,.5],{bloom:1})},sonBeyaz:1,yazi:[[.6,5.2,"Önce toz vardı."],[6.4,11.6,"Sonra Dünya.","4,54 milyar yıl önce"]],kur(){let n=new it,e=this.u={k:{value:0},p:{value:0}};return this.d=rr(17e4,"uniform float k,p;void main(){float R=pow(position.x,.6)*34.+.6;R*=mix(1.,.10+.55*aR.z,smoothstep(0.,1.,k*1.25-position.x*.25));float w=7.5/pow(R+.6,1.25);float an=position.y*6.283+w*(uT*.55+k*3.);float kol=.5+.5*sin(an*2.-log(R+1.)*6.);vec3 q=vec3(cos(an)*R,(position.z-.5)*(.5+R*.10)*(1.-.6*k)+sin(an*3.+R)*.12*R*.1,sin(an)*R);q+=kivrim(q*.14+uT*.04)*1.8*(1.-k*.5);q=mix(q,normalize(q+.001)*(20.+140.*aR.x),p);vec4 m=viewMatrix*modelMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;float s=exp(-R*.10);c=mix(vec3(.26,.34,.85),vec3(2.2,1.05,.38),s)*(.25+1.3*kol*kol);c=mix(c,vec3(1.2,.35,.5),step(.9,aR.y)*.6);a=(1.-p)*.75*smoothstep(1.5,5.,-m.z);gl_PointSize=min(uPx*(.02+.05*aR.x*aR.x)/-m.z*1.7,uPx*.012);}",null,e),n.add(this.d),this.y=ot(Ti,ku()),this.y.material.uniforms.sic.value=1,this.h=ot(ar,Du()),this.h.material.uniforms.r.value.set(2.4,1.6,.8),n.add(this.y,this.h),this.g=ot(Ti,sr(),0,0,0),this.g.material.uniforms.eri.value=1,this.at=ot(Ti,Wl([1.6,.42,.08])),this.g2=new it,this.g2.add(this.g,this.at),this.at.scale.setScalar(1.13),this.g2.position.set(60,0,20),n.add(this.g2),n},oyna(n,e){let t=se(.5,5.2,n),i=se(5.2,6.8,n);this.u.k.value=t,this.u.p.value=i;let s=.25+1.6*t+2.4*se(5,5.7,n);if(this.y.scale.setScalar(s),this.h.scale.setScalar(s*2.06),this.y.material.uniforms.k.value=.3+3*t,this.h.material.uniforms.k.value=t*1.2,this.y.visible=this.h.visible=this.d.visible=n<6.6,this.g2.visible=n>5.8,this.g.rotation.y=n*.12,this.g2.scale.setScalar(6*(.4+.6*se(5.8,8.2,n))),e.beyaz=Math.max(se(5,5.3,n)*(1-se(5.3,6.1,n)),se(12,12.5,n)),n<6){let r=.3+n*.13;return[$e(Math.cos(r)*ft(30,15,t),ft(4,13,t),Math.sin(r)*ft(30,15,t)),$e(0,0,0),45]}return wi([[6,[38,5,50],[60,0,20]],[10.4,[53,2.4,20+14.5],[60,.6,20]],[12.5,[60-1.2,1.6,20+6.6],[60.6,1.8,20]]],n)}};Ai[1]={olcu:6,C:xa([.75,.28,.45],{bloom:.8}),yazi:[[.4,4.6,"Bir gezegen bize çarptı."],[6.4,9.6,"Ay doğdu."],[10.3,14.4,"Sonra yağmur başladı.","Milyonlarca yıl sürdü."]],kur(){let n=new it;return this.d=ot(Ti,sr()),this.d.scale.setScalar(5),this.at=ot(Ti,Wl([1.5,.4,.08]).clone()),this.at.scale.setScalar(5.6),this.th=ot(Ti,sr()),this.ay=ot(Ti,sr()),n.add(this.d,this.at,this.th,this.ay),this.at.material.uniforms.k={value:1},Object.assign(this.at.material.uniforms,xt),this.u={y:{value:0},h:{value:0},s:{value:1}},this.p=rr(19e4,"uniform float y,h,s;void main(){vec3 e=normalize(vec3(.86,.42,.28));vec3 r=normalize(aR-.5);vec3 v=normalize(e*1.25+r*(.35+.95*position.x))*(2.5+19.*pow(position.y,2.6));float q=max(y-position.z*.35,0.);vec3 b=e*4.7+r*.7;vec3 f=b+v*(1.-exp(-q*.62))/.62-e*0.;float R=7.6+6.5*aR.x+3.*aR.y*aR.y,an=position.x*6.283+uT*3.4/pow(R*.13,1.5);vec3 ha=vec3(cos(an)*R,(aR.z-.5)*.45,sin(an)*R);ha.xy*=don(.30);vec3 ay=vec3(cos(1.05),0.,sin(1.05))*15.;vec3 to=ay+r*1.1;float kt=smoothstep(0.,1.,s*1.5-aR.y*.5);vec3 p=mix(mix(f,ha,smoothstep(0.,1.,h*1.4-aR.x*.4)),to,kt);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float T=clamp(1.1-q*.10-aR.x*.25,.30,1.);c=kara(T)*mix(1.6,.55,h)+vec3(.12,.11,.10)*h;a=step(.001,y)*(1.-smoothstep(.85,1.,kt))*step(.0,-m.z);gl_PointSize=min(uPx*(.03+.10*pow(aR.z,5.))/-m.z*2.,uPx*.03);}",null,this.u),n.add(this.p),this.ha=ot(new qr(.94,1,160,1),new Fn({...At,side:Je,color:0})),n.add(this.ha),n},oyna(n,e){let i=Math.max(0,n-5),s=this.d.material.uniforms,r=this.ay.material.uniforms,a=$e(.86,.42,.28).normalize();s.eri.value=ft(1,0,se(8.6,11.4,n)),s.su.value=se(9.8,13.4,n),s.bul.value=se(8.8,10.4,n)*(1-.45*se(12,14.5,n)),this.at.material.uniforms.r.value.set(ft(1.5,.2,se(9,12,n)),ft(.4,.55,se(9,12,n)),ft(.08,1.35,se(9,12,n))),s.iz.value.set(a.x,a.y,a.z,i>0?.15+2.2*(1-Math.exp(-i*.8)):0),this.d.rotation.y=n*.1;let o=a.clone().applyAxisAngle($e(0,1,0),-n*.1);s.iz.value.set(o.x,o.y,o.z,s.iz.value.w),this.th.visible=n<5+.25,this.th.scale.setScalar(2.5),this.th.material.uniforms.eri.value=.55;let l=(5-n)/5;this.th.position.copy(a).multiplyScalar(6.4+l*38+l*l*20).add($e(0,l*l*9,0)),this.th.rotation.y=n*.4,this.u.y.value=i,this.u.h.value=se(6.6,8.2,n),this.u.s.value=se(7.6,9.6,n),this.p.visible=i>0&&n<9.7,xt.uT.value=xt.uT.value;let c=1.05;this.ay.position.set(Math.cos(c)*15,0,Math.sin(c)*15),this.ay.scale.setScalar(1.35*se(8,9.5,n)),this.ay.visible=n>8,r.eri.value=1-se(9,11,n),this.ay.rotation.y=n*.2,this.ha.visible=i>0&&i<2.4,this.ha.position.copy(a).multiplyScalar(4.4),this.ha.lookAt(a.clone().multiplyScalar(30)),this.ha.scale.setScalar(1+i*15),this.ha.material.color.setRGB(3,1.5,.6).multiplyScalar(Math.exp(-i*2.1)),e.beyaz=i>0?.85*Math.exp(-i*3.4):se(14.4,15,n);let u=i>0?Math.exp(-i*1.6)*.5:0,[f,h,d]=wi([[0,[-9,5,26],[6,3,0],44],[5,[-2,3.5,19],[4.5,2,0],44],[7.4,[-14,11,27],[2,0,0],46],[9.8,[2,4.5,25],[3.4,0,4],42],[12.6,[-4,2,15],[0,0,0],42],[15,[.4,1.1,5.9],[0,.7,0],42]],n);return f.x+=Math.sin(n*61)*u,f.y+=Math.cos(n*53)*u,[f,h,d]}};var Sf={...fs,gok:"vec3 gokS(vec3 d){float h=max(d.y,0.),s=max(dot(d,uG),0.);return mix(vec3(.62,.30,.24),vec3(.030,.075,.19),smoothstep(0.,.42,h))*.8+vec3(1.9,.80,.30)*(pow(s,8.)*.25+pow(s,80.)*.7);}vec3 gok(vec3 d){vec3 c=gokS(d);c+=vec3(9.,5.,2.4)*smoothstep(.9985,.9991,dot(d,uG));if(d.y>.01){vec2 p=d.xz/(d.y+.10);float a=fbm2(p*.7+uT*.014),b=fbm2(p*2.2+a*1.8);float k=smoothstep(.46,.82,a*.62+b*.45)*smoothstep(.01,.12,d.y);c=mix(c,mix(vec3(.16,.13,.21),vec3(1.5,.62,.32),smoothstep(.1,1.,dot(d,uG))),k*.8);c+=yildiz(d,.03,uT)*smoothstep(.3,.7,d.y)*(1.-k)*.5;}return c;}",gunes:$e(-.25,.085,-.96).normalize(),sis:[3809318,.01],gunesRenk:16753768,gunesSid:3.4,bak:{...fs.bak,isin:.3,poz:.95}};Ai[2]={olcu:7,C:{...er,bak:{...er.bak,acik:0,bloom:.8}},C2:Sf,c2t:7.5,yazi:[[.4,4,"Bir hücre ikiye bölündü."],[4.4,7.2,"Sonra hiç durmadı."],[8.6,12,"Bir yüzgeç karaya çıktı.","375 milyon yıl önce"],[12.6,16.9,"Ve parmak oldu."]],kur(){let n=new it;this.C_=Array.from({length:16},()=>new nt(0,0,0,0)),this.u={C:{value:this.C_},n:{value:1},ters:{value:new Ke},so:{value:1}},this.h=ot(ar,Le("varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,.99999,1.);}",`varying vec2 v;uniform vec4 C[16];uniform int n;uniform mat4 ters;uniform float so;${er.gok}
      float smi(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
      float ha(vec3 p){float d=1e3;for(int i=0;i<16;i++){if(i>=n)break;d=smi(d,length(p-C[i].xyz)-C[i].w,.34*C[i].w+.05);}return d+(n3(p*3.+uT*.5)-.5)*.05;}
      void main(){vec4 q=ters*vec4(v,1.,1.);vec3 o=cameraPosition,d=normalize(q.xyz/q.w-o);vec3 c=gok(d)*1.15+vec3(.0,.05,.07);float t=0.,h=0.;bool vu=false;for(int i=0;i<70;i++){h=ha(o+d*t);if(h<.003){vu=true;break;}t+=h*.85;if(t>30.)break;}
       if(vu){vec3 p=o+d*t;vec2 e=vec2(.006,0);vec3 N=normalize(vec3(ha(p+e.xyy)-ha(p-e.xyy),ha(p+e.yxy)-ha(p-e.yxy),ha(p+e.yyx)-ha(p-e.yyx)));float fr=pow(1.-max(dot(-d,N),0.),2.6);vec3 r=refract(d,N,.92);vec3 ic=vec3(0);float s=.03,yog=0.;
        for(int i=0;i<30;i++){vec3 x=p+r*s;if(ha(x)>.02)break;float cek=0.,cd=9.;for(int j=0;j<16;j++){if(j>=n)break;float R=C[j].w;vec3 y=(x-C[j].xyz)/R;float dd=length(y);cek=max(cek,smoothstep(.40,.30,dd));cd=min(cd,abs(dd-.36));vec3 z=y*7.;z.xz*=don(uT*.4+float(j));float sa=length(vec2(length(z.xz)-1.2,sin(z.y*2.2+atan(z.z,z.x)*2.)*.5));cek+=smoothstep(.45,.0,sa)*smoothstep(.36,.25,dd)*2.4;}
         float gr=pow(n3(x*9.+uT*.2),4.);ic+=vec3(.01,.14,.20)*.020+vec3(1.6,.62,.20)*cek*.030+vec3(.2,1.2,1.0)*smoothstep(.045,.0,cd)*.030+vec3(.15,1.1,.9)*gr*.075;s+=.055;}
        vec3 R2=reflect(d,N);c=gok(r)*.35+ic+gok(R2)*fr*.6+vec3(.12,.85,.95)*fr*.95+vec3(1.5)*pow(max(dot(R2,uG),0.),40.);}
       gl_FragColor=vec4(c*so,1.);}`,this.u,{depthFunc:Ps,depthWrite:!0})),this.h.onBeforeRender=(s,r,a)=>this.u.ters.value.multiplyMatrices(a.matrixWorld,a.projectionMatrixInverse),n.add(this.h);let e=this.k=new it,t=Sf.gok;return e.add(qi(t,"float a=p.x*.105-1.05+fbm2(p*.5)*.16;return clamp(a,-4.,3.)+smoothstep(10.,60.,p.x)*fbm2(p*.06)*9.;","float su=-.62+.16*sin(uT*1.1+w.z*.12)+.05*sin(uT*2.+w.z*.4);float is=smoothstep(.42,.02,w.y-su);float r=fbm2(w.xz*vec2(7.,2.)+fbm2(w.xz*2.));vec3 c=mix(vec3(.30,.205,.145),vec3(.42,.30,.21),r);{vec2 q=(w.xz-uP.xy)*vec2(.8,1.);c*=1.-.72*exp(-dot(q,q)*2.6)*uP.z;}c*=mix(1.,.35,is);c*=.20+1.5*max(dot(normalize(N+vec3(r-.5,0.,r-.5)*.5),uG),0.);vec3 V=normalize(w-cameraPosition);c+=gokS(reflect(V,normalize(N+vec3(r-.5)*.06)))*is*(.10+.7*pow(1.-max(dot(-V,N),0.),4.));for(int i=0;i<6;i++){float y=uT-uVur[i].z;if(y<5.){float d=length(w.xz-uVur[i].xy);c+=vec3(1.5,.75,.30)*exp(-pow((d-y*4.5)*2.2,2.))*exp(-y*.9)*uVur[i].w*1.6;}}gl_FragColor=vec4(sisle(c,w,.006),1.);",{y:0,z:0,ek:"uniform vec3 uP;",u:{uP:this.pU={value:$e(0,0,1)}}})),e.add(qi(t,"return (fbm2(p*.35+uT*vec2(.22,.1))-.5)*.30+(fbm2(p*.09+uT*.10)-.5)*.6+.10*sin(uT*1.1+p.y*.12);","vec3 V=normalize(w-cameraPosition);vec2 q=w.xz;vec3 b=vec3(n2(q*2.1+uT*.8)-n2(q*2.4-uT*.7+3.),0.,n2(q*2.3+uT*.6+7.)-n2(q*2.-uT*.9+5.));N=normalize(N*vec3(1.6,1.,1.6)+b*.16);float fr=.03+.97*pow(1.-max(dot(-V,N),0.),5.);vec3 c=mix(vec3(.008,.05,.07),gok(reflect(V,N)),fr);c+=vec3(3.,1.5,.65)*pow(max(dot(reflect(V,N),uG),0.),220.)*1.4;float kb=w.x*.105-1.05+fbm2(q*.5)*.16;float kp=smoothstep(.16,.0,abs(w.y-kb-.03))*smoothstep(.35,.7,n2(q*6.+uT*.4)+.25);c+=vec3(.85,.62,.52)*kp*.8;gl_FragColor=vec4(sisle(c,w,.006),1.);",{y:-.62,z:0})),e.visible=!1,n.add(e),n},oyna(n,e,t){if(n<7.5){this.h.visible=!0,this.k.visible=!1;let g=[1.25,3.125,4.375,5.625],m=[[$e(0,0,0),1.15]],y=[$e(1,.1,.2),$e(-.1,1,.3),$e(.2,-.2,1),$e(.7,.7,-.2)];for(let[S,M]of g.entries()){let x=se(M-.75,M+.55,n);if(n<M-.75)break;let w=[];for(let[P,A]of m){let L=y[S].clone().applyAxisAngle($e(.3,.8,.5).normalize(),P.length()*1.3).normalize(),z=A*.86*x;w.push([P.clone().multiplyScalar(1+.16*x).addScaledVector(L,z),ft(A,A*.84,x)],[P.clone().multiplyScalar(1+.16*x).addScaledVector(L,-z),ft(A,A*.84,x)])}m.splice(0,m.length,...w)}this.u.n.value=m.length,m.forEach(([S,M],x)=>this.C_[x].set(S.x,S.y,S.z,M)),this.u.so.value=se(0,.5,n),e.beyaz=se(7,7.5,n)*.9;let b=n*.22,_=ft(4.6,9.4,se(1,6.8,n))-6*se(6.6,7.5,n);return this.R=_,t.parmak.grup.visible=!1,[$e(Math.sin(b)*_,1+.5*Math.sin(n*.4),Math.cos(b)*_),$e(0,0,0),42]}let i=n-7.5,s=t.parmak;this.h.visible=!1,this.k.visible=!0,e.beyaz=.9*(1-se(0,.6,i))+se(9.6,10,i),s.grup.visible=!0,e.bak.acik=.5,s.yuzgec=1-se(4.6,7,i);let r=[0,.975,2.225,3.475,4.725],a=[.3,1.5,2.8,4.2,5.7],o=0;for(;o<4&&i>r[o+1];)o++;let l=o>=4?1:jt((i-r[o])/.9),c=o>=4?0:l*l*(3-2*l),f=(o>=4?a[4]:ft(a[o],a[o+1],c)-0)+1.5,h=f*.105-1.05+.08;this.sonI!==o&&o>0&&i<6&&(this.sonI=o,t.adim($e(f,h,0),o)),i<.1&&(this.sonI=0),s.poz.set(f,h+Math.sin(Math.PI*c)*.55,0),this.pU.value.set(f-.35,0,1-.6*Math.sin(Math.PI*c)),s.beta=Math.PI-.25,s.leanH=[.3-.3*Math.sin(Math.PI*c),.95,1.35],i>4.7&&s.cag===2&&s.gecis==null&&s.don(3);let[d,p,v]=wi([[0,[8.5,.55,4.4],[1.8,-.2,0],40],[4.5,[10.4,.9,3.4],[5.4,.45,-.3],38],[10,[11,1.15,2.2],[6.8,.75,-.3],34]],i);return e.bak.odak=d.distanceTo(s.poz)+.2,[d,p,v]}};Ai[3]={olcu:6,C:fs,cag:3,yazi:[[.8,5.4,"Onlar 165 milyon yıl hüküm sürdü."],[6,9.6,"Bir taş yetti."],[11.4,14.6,"Karanlıkta küçük biri sağ kaldı."]],kur(){let n=new it;this.u={k:{value:0},y:{value:0}};let e="vec3 yer(float k){return mix(vec3(150.,250.,-470.),vec3(-64.,-8.,-420.),k);}";return this.iz=ot(new wt(1,1,1,30),Le(`uniform float k;varying vec2 v;${e}void main(){v=uv;vec3 b=yer(k),e=yer(k-.62*min(1.,k*3.+.2));vec3 p=mix(b,e,uv.y),y=normalize(cross(b-e,cameraPosition-b));p+=y*(uv.x-.5)*mix(26.,60.,uv.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"uniform float k;varying vec2 v;void main(){float x=abs(v.x-.5)*2.;float n=fbm2(vec2(v.x*5.,v.y*10.+uT*4.));float g=mix(.25,.9,pow(v.y,.6));float a=smoothstep(g,0.,x+(n-.5)*.5)*pow(1.-v.y,1.5);gl_FragColor=vec4((kara(1.-.62*v.y)*3.2+vec3(.35,.45,.8)*exp(-v.y*9.)*2.)*a,1.);}",this.u,{...At,side:Je})),n.add(this.iz),this.ba=ot(new wt(1,1),Le(`uniform float k;varying vec2 v;${e}void main(){v=uv*2.-1.;vec3 b=yer(k);vec4 m=viewMatrix*vec4(b,1.);m.xy+=v*95.;gl_Position=projectionMatrix*m;}`,"varying vec2 v;void main(){float r=length(v);float a=atan(v.y,v.x);gl_FragColor=vec4(vec3(2.6,1.7,.9)*(exp(-r*r*160.)*14.+exp(-r*7.)*1.3+exp(-r*3.4)*.22*(1.+.3*sin(a*6.+uT*3.)))*smoothstep(1.,.5,r),1.);}",this.u,At)),n.add(this.ba),this.du=ot(new on(1,96,40,0,6.2832,0,1.5708),Le("varying vec3 w,l;varying vec2 v;void main(){l=position;v=uv;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}","varying vec3 w,l;varying vec2 v;uniform float y;void main(){float n=fbm3(l*9.+vec3(0,-uT*.5,0)),n2_=fbm3(l*22.+vec3(0,-uT*.9,0));float ust=smoothstep(.42+.2*n,.05,l.y);vec3 c=mix(vec3(.05,.03,.025),vec3(.55,.24,.10),n*n2_*2.4);c+=kara(.72-.35*l.y-.06*y)*smoothstep(.48,.80,n)*2.2*exp(-l.y*5.)*exp(-y*.18);gl_FragColor=vec4(c,ust*smoothstep(.30,.55,n+.35*(1.-l.y)));}",this.u,{transparent:!0,depthWrite:!1,side:Je}),-64,-12,-420),n.add(this.du),this.kul=ai(9e3,{kutu:26,boy:2.2,renk:[.55,.4,.34],hiz:[.6,-1.1,.3],sal:1.5,parla:0}),n.add(this.kul),n},oyna(n,e,t){t.dunya.kurulu[3].g.visible=!0;let i=7.5,s=Math.max(0,n-i),r=jt(n/i)**1.7;this.u.k.value=r,this.u.y.value=s,this.iz.visible=this.ba.visible=n<i;let a=e.bak,o=fs.bak,l=se(.6,3.2,s);a.poz=o.poz*(1+.5*r*(n<i?1:0))*(1-.62*l),a.kazanc.setRGB(ft(1.04,.8,l),ft(1,.62,l),ft(.92,.6,l)),a.isin=o.isin*(1-l),e.beyaz=n<i?se(i-.22,i,n):Math.exp(-s*3.4),e.karart=se(5.6,7.4,s)*0,this.du.visible=s>0,this.du.scale.set(20+s*66,20+s*30,20+s*66),this.kul.visible=s>1,e.beyazRenk.setRGB(1,.86,.66);let c=s>0?Math.exp(-s*.55)*.2:r*.02,[u,f,h]=wi([[0,[-15,1.5,22],[-32,13,-92],44],[7.4,[-21,2.6,4],[-38,25,-130],46],[15,[-23,2,-4],[-44,9,-90],38]],n);return u.x+=Math.sin(n*57)*c,u.y+=Math.sin(n*71+1)*c,a.odak=60,a.acik=.2,[u,f,h]},son(n){n.beyazRenk.setRGB(1,1,1)}};Ai[4]={olcu:7,C:{...ir,ortam:.3,bak:{...ir.bak,acik:0,bloom:.8,vinyet:.6}},C2:ir,c2t:8.75,cag:4,yazi:[[.5,4.4,"Biri elini duvara koydu.","En az 67.800 yıl önce"],[4.9,8.4,"“Buradaydım” dedi."],[9.4,13,"Sonra yazdık, kurduk, besteledik."],[13.4,16.8,"Piyano 1700’de geldi."]],kur(){let n=new it;this.u={t0:{value:0},yl:{value:0}};let e=`float kap(vec2 p,vec2 a,vec2 b,float r1,float r2){vec2 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r1,r2,h);}float smi(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
     float el(vec2 p){float d=length((p-vec2(0.,-.18))*vec2(1.,.88))-.46;d=smi(d,kap(p,vec2(-.34,.05),vec2(-.50,.86),.125,.088),.10);d=smi(d,kap(p,vec2(-.11,.15),vec2(-.15,1.08),.130,.090),.10);d=smi(d,kap(p,vec2(.13,.13),vec2(.20,1.00),.125,.088),.10);d=smi(d,kap(p,vec2(.33,.02),vec2(.52,.72),.108,.075),.10);d=smi(d,kap(p,vec2(-.30,-.30),vec2(-.92,.20),.15,.095),.14);d=smi(d,kap(p,vec2(0.,-.45),vec2(.06,-1.5),.30,.27),.16);return d;}`;return this.EL=e,this.d=ot(new wt(16,9,1,1),Le(Zn,`varying vec3 w,n;varying vec2 v;uniform float t0,yl;${e}float yh(vec2 p){return fbm2(p*1.1)*1.1+fbm2(p*4.)*.28+n2(p*26.)*.03;}
      void main(){vec2 p=w.xy;float e=.012,h=yh(p);vec3 N=normalize(vec3((h-yh(p+vec2(e,0)))/e*.26,(h-yh(p+vec2(0,e)))/e*.26,1.));vec3 tas=mix(vec3(.30,.215,.145),vec3(.56,.43,.31),fbm2(p*1.7+3.));tas*=.75+.5*h;float d=el(p*1.02);float pus=smoothstep(.75,.0,d+(fbm2(p*7.)-.5)*.5+(n2(p*60.)-.5)*.30)*smoothstep(-.012,.012,d);float s=smoothstep(.6,4.2,t0);float yk=smoothstep(s*2.6-.5,s*2.6-1.3,length(p-vec2(-.4,.2)));vec3 as=vec3(.50,.115,.040);
      vec3 c=mix(tas,as*(.7+.6*h),pus*yk*.93);vec2 b2[3];b2[0]=vec2(2.7,.9);b2[1]=vec2(-3.1,-.6);b2[2]=vec2(4.1,-1.3);for(int i=0;i<3;i++){vec2 q=(p-b2[i])*(1.1+.1*float(i));q*=don(float(i)*.5-.4);if(i==1)q.x=-q.x;float d2=el(q);c=mix(c,as*.8,smoothstep(.6,.0,d2+(fbm2(q*7.+9.)-.5)*.6)*smoothstep(-.012,.02,d2)*.55);}
      vec3 I=vec3(-1.6+.3*sin(uT*2.1),-1.4,1.9+.2*n2(vec2(uT*3.,1.)));vec3 L=I-vec3(p,h*.2);float l=dot(L,L);float tt=.72+.45*n2(vec2(uT*5.,2.))+.12*n2(vec2(uT*17.,5.));c*=vec3(1.,.50,.18)*max(dot(N,normalize(L)),0.)*6.2/(1.2+l)*tt+vec3(.01,.012,.02);
      float ic=smoothstep(.02,-.03,d);float ys=step(.965,h21(floor(p*46.)))*(.5+.5*sin(uT*5.+h21(floor(p*46.)+3.)*30.));c*=1.-yl;c+=(vec3(.8,1.,1.6)*ys*2.4*ic+vec3(.25,.40,.9)*exp(-abs(d)*26.)*1.3+vec3(.06,.08,.22)*ic)*yl;gl_FragColor=vec4(c,1.);}`,this.u)),n.add(this.d),this.p=rr(16e3,"uniform float t0;void main(){float L=1.3,y=mod(t0+position.x*L,L)/L;float gn=smoothstep(.5,.9,t0)*smoothstep(4.4,3.9,t0);vec3 b=vec3(.5,-.4,2.7);float an=aR.x*6.283,R=sqrt(aR.y)*1.5;vec3 e=vec3(cos(an)*R-.1,sin(an)*R+.25,.05);vec3 q=mix(b,e,1.-pow(1.-y,2.))+(aR-.5)*.25*y;vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=vec3(1.15,.34,.10);a=gn*smoothstep(1.,.7,y)*smoothstep(0.,.12,y)*.30;gl_PointSize=uPx*.022/-m.z*(1.+aR.z*1.6);}",null,this.u),n.add(this.p),n},oyna(n,e,t){if(this.u.t0.value=n,xt.uIl.value=1,n<8.75){this.d.visible=!0,this.p.visible=!0,t.dunya.kurulu[4].g.visible=!1;let r=se(5.4,7.6,n);return this.u.yl.value=r,e.beyaz=0,e.karart=1-se(0,.8,n)+se(8.35,8.75,n),[...wi([[0,[.9,.1,3],[.1,.2,0],40],[4.5,[.2,.1,3.7],[0,.15,0],42],[8.75,[0,.25,6.4],[0,.25,0],42]],n)]}let i=n-8.75;this.d.visible=this.p.visible=!1,t.dunya.kurulu[4].g.visible=!0,e.karart=1-se(0,.7,i),e.beyaz=se(8.2,8.75,i);let s=e.bak;return s.acik=.12,s.odak=90,wi([[0,[-6,24,-96],[-6,78,-200],46],[3.6,[-10,17,-112],[8,19,-215],46],[8.75,[2,13,-146],[22,17,-216],42]],i)}};Ai[5]={olcu:10,C:xa([.3,.5,.6],{bloom:1,ca:1,golge:new he(.003,.004,.014)}),yazi:[[.5,4.2,"2026","Makine dinlemeyi öğrendi.","buyuk"],[5,14.9,"PROMPT"],[16,23.4,"Ben de size bunu yaptım.","Claude Opus 5.6"]],kur(){let n=new it,e=Qt(2026),t=2400,i=[],s=[];for(let y=0;y<t;y++){let b=e()<.5?-1:1,_,S,M;do _=e()*2-1,S=e()*2-1,M=e()*2-1;while(_*_+S*S+M*M>1||_*_+S*S+M*M<.25+.5*e());i.push($e(b*1.5+_*3.4,S*4,M*5.4))}let r=[];for(let y of dt){let b=y.siyah?[-3.2,.9,.56,.27]:[-3.2,3.2,.02,.46],_=y.siyah?24:30;for(let S=0;S<_;S++){let M=S/(_-1);r.push($e(ft(b[0],b[1],M),b[2],y.z+(S%2?1:-1)*b[3]))}}for(let y=0;y<t;y++)s.push(r[Math.floor(y/t*r.length)].clone().sub(Vl));this.u={m:{value:0},uy:{value:0},pl:{value:0}};let a="vec3 rk(float s){return mix(mix(vec3(.18,.75,1.8),vec3(1.7,.65,.22),step(.62,s)),vec3(1.2,.28,1.5),step(.88,s));}",o="uniform float m,uy;vec3 yer(vec3 a,vec3 b,float s){float k=smoothstep(0.,1.,clamp(m*1.7-s*.7,0.,1.));vec3 p=mix(a,b,k);p+=(kivrim(a*.4+uT*.12))*.5*(1.-k);p+=normalize(a+.01)*sin(k*3.14159)*(2.+4.*s);return (modelMatrix*vec4(p,1.)).xyz;}",l=new lt;l.setAttribute("position",new De(i.flatMap(y=>[y.x,y.y,y.z]),3)),l.setAttribute("aB",new De(s.flatMap(y=>[y.x,y.y,y.z]),3)),l.setAttribute("aS",new De(i.map(()=>e()),1));let c=l.attributes.aS.array,u=new Gi(l,Le(`attribute vec3 aB;attribute float aS;varying vec3 c;varying float a;${a}${o}void main(){vec3 p=yer(position,aB,aS);vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float d=length(position);float at=pow(.5+.5*sin(uT*2.6-d*1.6+aS*3.),6.);a=smoothstep(d*.16-.1,d*.16+.12,uy*1.3)*(.5+2.6*at);c=rk(aS);a*=mix(1.,.55,m);gl_PointSize=min(uPx*(.05+.09*at+.04*aS)/-q.z,uPx*.05);}`,"varying vec3 c;varying float a;void main(){float r=length(gl_PointCoord*2.-1.);gl_FragColor=vec4(c*a*(exp(-r*r*14.)*2.2+exp(-r*r*3.)*.25),1.);}",this.u,At));u.frustumCulled=!1,n.add(u);let f=[];for(let y=0;y<t;y++){let b=[];for(let _=0;_<t;_++)if(_!==y){let S=i[y].distanceToSquared(i[_]);S<1.6&&b.push([S,_])}b.sort((_,S)=>_[0]-S[0]);for(let[,_]of b.slice(0,3))f.push([y,_])}let h=[],d=[],p=[],v=[];for(let[y,b]of f)for(let[_,S]of[[y,0],[b,1]])h.push(i[_].x,i[_].y,i[_].z),d.push(s[_].x,s[_].y,s[_].z),p.push(c[_]),v.push(S,c[y]);let g=new lt;g.setAttribute("position",new De(h,3)),g.setAttribute("aB",new De(d,3)),g.setAttribute("aS",new De(p,1)),g.setAttribute("aK",new De(v,2));let m=new Ir(g,Le(`attribute vec3 aB;attribute float aS;attribute vec2 aK;varying vec3 c;varying vec2 k;varying float a;${a}${o}void main(){vec3 p=yer(position,aB,aS);k=aK;c=rk(aK.y);float d=length(position);a=smoothstep(d*.16-.05,d*.16+.15,uy*1.3);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,"varying vec3 c;varying vec2 k;varying float a;uniform float pl,m;void main(){float x=fract(k.x*.8-uT*(.5+k.y*.9)+k.y*17.);float s=smoothstep(.10,.0,abs(x-.5));gl_FragColor=vec4(c*(.05+s*(.55+1.3*pl))*a*(1.-.93*smoothstep(.25,.9,m)),1.);}",this.u,At));return m.frustumCulled=!1,n.add(m),n.add(ai(3500,{kutu:30,boy:1.3,renk:[.3,.7,1.5],hiz:[0,.1,.2]})),n.position.copy(Vl),n},oyna(n,e,t){this.u.uy.value=se(.2,4.6,n),this.u.m.value=se(13.75,18.6,n),this.u.pl.value=se(5,8,n)*(1-se(13,15,n)),e.beyaz=se(24.3,25,n);let i=n*.11,s=ft(15,9.5,se(0,5,n));t.piyano.grup.visible=n>17.6,t.piyano.govdeGor(n>17.6),n>17.6&&dt.forEach(l=>{let c=se(17.6+l.i*.035,18.3+l.i*.035,n);t.piyano.gor[l.i]=c,c>0&&c<1&&t.piyano.yak(l.i,"#8fd0ff",1.6*(1-c))});let r=l=>(l[0].add(Vl),l[1].add(Vl),l);if(n<13.6)return r([$e(Math.sin(i)*s,1.4+Math.sin(n*.3),Math.cos(i)*s),$e(0,0,0),44]);let a=n-13.6,o=13.6*.11;return r(wi([[0,[Math.sin(o)*9.5,1.4+Math.sin(4.08),Math.cos(o)*9.5],[0,0,0],44],[4.6,[15,12,24],[0,0,2],48],[11.4,[-1,4.2,25],[1.2,.8,-6],44]],a))}};Ai[6]={olcu:7,C:xa([-.72,.16,-.66],{bloom:.85,isin:.35,isinRenk:new he(1,.82,.6)}),yazi:[[.5,4.6,"Evimizi büyüttük.","Buradan sonrası benim tahminim."],[5.4,9.8,"Güneş’in çevresine tuşlar dizdik."],[10.8,16.4,"Ve bir şarkıyı yıldızlara yolladık."]],kur(){let n=new it;this.d=ot(Ti,sr()),this.d.scale.setScalar(30);let e=this.d.material.uniforms;e.su.value=1,e.kent.value=1,e.bul.value=.8,this.at=ot(Ti,Wl([.2,.55,1.4])),this.at.scale.setScalar(31.4),this.a=new it,this.a.add(this.d,this.at);let t=Le(Zn,"varying vec3 w,n;varying vec2 v;void main(){vec3 N=normalize(n);float s=v.x*520.;float ka=step(.10,fract(s*.5));vec3 c=vec3(.62,.64,.68)*(.03+1.3*max(dot(N,uG),0.))*(.5+.5*ka);float p=step(.62,h21(floor(vec2(s*4.,v.y*22.))));c+=mix(vec3(1.9,1.1,.45),vec3(.35,1.5,1.6),step(.7,h11(floor(s))))*p*.85*step(.25,fract(v.y*22.))*step(dot(N,uG),.5);c+=vec3(.2,1.7,1.5)*smoothstep(.04,.0,abs(fract(v.y*2.)-.5))*step(.5,fract(v.x*30.-uT*.2))*1.4;gl_FragColor=vec4(c,1.);}");this.ha=ot(new ln(40,.62,10,700),t),this.ha.rotation.set(1.42,.22,0);let i=ot(new ln(46,.22,8,600),t);i.rotation.set(1.18,-.5,0),this.a.add(this.ha,i);for(let f=0;f<9;f++){let h=f/9*6.283,d=ot(new _i(.06,.1,12,6),t),p=$e(Math.cos(h),Math.sin(h),0).applyEuler(this.ha.rotation);d.position.copy(p).multiplyScalar(35),d.quaternion.setFromUnitVectors($e(0,1,0),p),this.a.add(d)}n.add(this.a),this.s=new it,this.gu=ot(Ti,ku()),this.gu.material.uniforms.sic.value=1,this.gu.material.uniforms.k.value=1,this.gu.scale.setScalar(9);let s=ot(ar,Du(),0,0,0);s.material.uniforms.r.value.set(2.4,1.6,.8),s.scale.setScalar(18.6),this.s.add(this.gu,s);let r=Le(Ut("varying float si;","float hk=floor(instanceMatrix[3].w);si=step(1.4,length(instanceMatrix[1].xyz)*0.+instanceMatrix[0].w);").replace("vec4 q=modelMatrix*instanceMatrix*vec4(p,1.);","mat4 IM=instanceMatrix;vec4 q=modelMatrix*mat4(vec4(IM[0].xyz,0.),vec4(IM[1].xyz,0.),vec4(IM[2].xyz,0.),vec4(IM[3].xyz,1.))*vec4(p,1.);"),`${yt}varying float si;void main(){vec3 N=normalize(n);vec3 ic=normalize(-w+vec3(0,0,0));float d=max(dot(N,normalize(-(w))),0.);vec3 c=mix(vec3(.72,.70,.66),vec3(.02),si)*(.035+vec3(1.,.78,.5)*d*2.4);float yn=pow(.5+.5*sin(atan(w.z,w.x)*6.-uT*2.2+length(w)*.2),14.);c+=mix(vec3(1.9,1.2,.55),vec3(.3,1.4,1.8),step(.5,fract(length(w)*.05)))*yn*(1.-si)*.9;c+=vec3(1.,.7,.35)*pow(1.-abs(dot(N,normalize(cameraPosition-w))),3.)*.25;gl_FragColor=vec4(c,1.);}`),a=new fi(1,1,1),o=[],l=[1,4,6,9,11],c=new Ot;for(let f=0;f<5;f++){let h=17+f*6.2,d=52*(2+f),p=[.1,-.42,.55,-.12,.3][f],v=[0,.3,-.25,.5,-.4][f],g=new Zt().setFromEuler(new hi(p,0,v));for(let m=0;m<d;m++)for(let y of[0,1]){if(y&&![0,1,3,4,5].includes(m%7))continue;let b=(m+y*.5)/d*6.2832,_=h*6.2832/d;c.position.set(Math.cos(b)*(h+(y?-.18:0)),y?.85:0,Math.sin(b)*(h+(y?-.18:0))).applyQuaternion(g),c.quaternion.copy(g).multiply(new Zt().setFromAxisAngle($e(0,1,0),-b)),c.scale.set(y?.5:.3,y?2.1:3.8,_*(y?.52:.93)),c.updateMatrix();let S=c.matrix.clone();o.push([S,y])}}let u=new di(a,r,o.length);return o.forEach(([f,h],d)=>{f.elements[3]=h*2,u.setMatrixAt(d,f)}),u.frustumCulled=!1,this.s.add(u),n.add(this.s),this.ge=Lt(420,new wt(1,1),Le(Ut("uniform float ac;","float s=id,y=max(ac-s*.35,0.);vec3 e=normalize(vec3(h11(id*91.)-.5,.35*(h11(id*37.)-.35),h11(id*53.)-.5));vec3 b=e*(24.+pow(y,2.2)*330.),k=e*(24.+pow(max(y-.05-.05*y,0.),2.2)*330.);vec3 yy=normalize(cross(e,cameraPosition-b));q=vec4(mix(k,b,uv.y)+yy*(uv.x-.5)*(.20+.6*y),1.);"),`${yt}uniform float ac;void main(){float x=1.-abs(v.x-.5)*2.;vec3 r=mix(vec3(.5,1.3,2.2),vec3(2.2,1.3,.5),step(.6,id));gl_FragColor=vec4(r*x*x*pow(v.y,2.5)*3.*smoothstep(id*.35,id*.35+.05,ac),1.);}`,{ac:{value:0}},{...At,side:Je}),(f,h)=>{f.position.set(h()*99,h()*99,h()*99)},6),n.add(this.ge),n},oyna(n,e){let t=e.bak;return e.beyaz=0,n<5?(this.a.visible=!0,this.s.visible=this.ge.visible=!1,this.d.rotation.y=1.2+n*.03,e.karart=1-se(0,.5,n),e.beyaz=se(4.7,5,n)*.8,xt.uG.value.set(-.86,.22,-.18).normalize(),t.gunes.copy(xt.uG.value),wi([[0,[-6,14,43],[-26,4,0],46],[5,[18,24,70],[-8,0,0],44]],n)):(this.a.visible=!1,this.s.visible=this.ge.visible=!0,e.karart=0,e.beyaz=.8*(1-se(5,5.6,n))+se(16.9,17.5,n),t.isin=.1,this.gu.rotation.y=n*.1,this.s.rotation.y=n*.035,this.ge.material.uniforms.ac.value=se(10.2,17.5,n)*1.35,wi([[5,[16.5,2.6,15],[0,-1,-10],46],[9.6,[34,12,38],[0,0,0],44],[17.5,[30,34,92],[0,4,0],46]],n))}};Ai[7]={olcu:7,C:xa([0,.08,-1],{bloom:.8,kontrast:1.1}),yazi:[[.5,5,"Güneş şişti.","7,6 milyar yıl sonra"],[5.8,9.2,"Dünya’yı yuttu."],[11.2,15.6,"Geriye bir toz bulutu kaldı."]],kur(){let n=new it;return this.s=ot(Ti,ku()),this.h=ot(ar,Du()),n.add(this.s,this.h),this.d=ot(Ti,sr()),this.d.material.uniforms.kav.value=1,n.add(this.d),this.at=ot(Ti,Wl([1.8,.42,.1])),n.add(this.at),this.u={y:{value:0},z:{value:0}},this.k=rr(6e4,"uniform float z;void main(){vec3 r=normalize(aR-.5);vec3 b=vec3(0,0,0);float L=2.2,y=mod(uT*(.6+aR.x)+position.x*L,L);vec3 e=normalize(vec3(.35*(position.y-.5),.35*(position.z-.5),1.));vec3 q=r*1.02+e*y*(3.+4.*aR.y)+kivrim(r*2.+e*y)*.4*y;q=q*1.5+vec3(modelMatrix[3].xyz);vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=kara(1.-.42*y);a=z*(1.-y/L)*.9;gl_PointSize=min(uPx*.05*(.3+aR.z)/-m.z,uPx*.02);}",null,this.u),n.add(this.k),this.b=rr(24e4,"uniform float y;void main(){vec3 r=normalize(aR-.5+.0001);float ku=pow(abs(r.y),1.4);float R=(8.+13.*ku+3.2*fbm3(r*3.)+1.6*sirt(r*4.))*(1.-exp(-y*.42))*(.55+.65*pow(position.x,.35));R*=mix(1.,.55,step(.72,position.y));vec3 q=r*R;q+=kivrim(r*3.+y*.05)*1.6*(1.-exp(-y*.3));q.xy*=don(.5);vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;float k=R/(20.*(1.-exp(-y*.42))+.01);c=mix(mix(vec3(.30,.85,1.5),vec3(.25,1.2,.75),smoothstep(.25,.55,k)),mix(vec3(1.5,.32,.18),vec3(.75,.20,.75),position.z),smoothstep(.55,.92,k));a=step(.001,y)*.085*(.35+1.6*pow(fbm3(r*5.+2.),2.));gl_PointSize=min(uPx*(.10+.42*aR.x*aR.x)/-m.z*2.,uPx*.05);}",null,this.u),n.add(this.b),this.c=ot(ar,Le("varying vec2 v;void main(){v=position.xy;vec4 m=viewMatrix*vec4(0,0,0,1.);m.xy+=position.xy*3.;gl_Position=projectionMatrix*m;}","varying vec2 v;uniform float y;void main(){float r=length(v);float s=exp(-abs(v.x)*60.)*exp(-abs(v.y)*3.)+exp(-abs(v.y)*60.)*exp(-abs(v.x)*3.);gl_FragColor=vec4(vec3(.75,.95,1.5)*(exp(-r*r*900.)*60.+exp(-r*9.)*.9+s*.8)*step(.01,y)*smoothstep(1.,.6,r),1.);}",this.u,At)),n.add(this.c),n},oyna(n,e){let i=Math.max(0,n-9.375),s=ft(14,41,se(0,7.4,n)**1.6),r=$e(3,1.6,47);this.s.visible=this.h.visible=n<9.375+.1,this.s.scale.setScalar(s*(n>8.4?1-.75*se(8.5,9.375,n):1)),this.h.scale.setScalar(this.s.scale.x*2.06),this.s.material.uniforms.k.value=1+5*se(8.6,9.375,n),this.d.position.copy(r),this.at.position.copy(r),this.k.position.copy(r);let a=se(6.2,7.6,n);return this.d.scale.setScalar(1.5*(1-a)),this.at.scale.setScalar(1.62*(1-a)),this.d.visible=this.at.visible=a<.99,this.k.visible=n>2&&n<8,this.u.z.value=se(2,6,n)*(1-se(7.2,8,n)),this.d.rotation.y=n*.15,xt.uG.value.set(-r.x,-r.y,-r.z).normalize(),this.u.y.value=i,this.b.visible=this.c.visible=i>0,e.beyaz=n<9.375?se(9.375-.35,9.375,n):Math.exp(-i*3.2),e.karart=se(16.2,17.5,n),n<9.375?wi([[0,[8,2.8,57],[0,1,40],40],[6.4,[5.6,2.2,53.5],[1.4,1.2,44],42],[9.375,[8,3,74],[0,0,0],46]],n):wi([[0,[4,4,30],[0,0,0],44],[8.1,[-9,7,50],[0,0,0],44]],i)}};Ai[8]={olcu:15,C:Hl,cag:8,piyano:!0,yazi:[[1,5.6,"Bir tuş kaldı."],[21.6,27.2,"Son tuş, ilk tuştu."],[28.125,36.4,"88 TUŞ","Bu oyunu Claude Opus 5.6 yaptı","son"]],kur(){let n=new it,e=[[],[]],t=new Ot,i=Qt(88),s=520;for(let r=0;r<s;r++){let a=r%3,o=(r/s)**.62,l=60+o*900,c=a/3*6.283+Math.log(1+l*.012)*3.3+(i()-.5)*.42,u=1+i()*.7,f=$e(Math.cos(c)*l+(i()-.5)*60,(i()-.5)*(90*Math.exp(-o*3)+22),Math.sin(c)*l+(i()-.5)*60),h=new Zt().setFromEuler(new hi((i()-.5)*.9,-c+(i()-.5)*.7,(i()-.5)*.9));for(let d of dt)t.position.set(d.siyah?-1.15:0,d.siyah?.3:-.3,d.z+25.5).multiplyScalar(u).applyQuaternion(h).add(f),t.quaternion.copy(h),t.scale.set(d.siyah?4.1:6.4,(d.siyah,.8),d.siyah?.55:.94).multiplyScalar(u),t.updateMatrix(),e[+d.siyah].push(t.matrix.clone())}this.u={ac:{value:0}};for(let r of[0,1]){let a=Le(Ut(),`${yt}uniform float ac;void main(){vec3 N=normalize(n);float R=length(w.xz-vec2(0.,-25.5));vec3 L=normalize(vec3(-w.x,40.,-w.z));float f=.10+.9*max(dot(N,L),0.);vec3 r=mix(vec3(1.7,1.15,.65),vec3(.45,.75,1.6),smoothstep(80.,620.,R));r=mix(r,vec3(1.4,.45,.95),step(.80,fract(R*.013))*.6);vec3 c=${r?"vec3(.012)":"vec3(.55)*r"}*f;float na=pow(.5+.5*sin(uT*1.9-R*.030+id*3.),10.);c+=${r?"0.":"1."}*r*na*1.6;gl_FragColor=vec4(c*ac*exp(-max(length(w-cameraPosition)-700.,0.)*.0006),1.);}`,this.u),o=new di(new fi(1,1,1),a,e[r].length);e[r].forEach((l,c)=>o.setMatrixAt(c,l)),o.frustumCulled=!1,n.add(o)}return this.t=rr(14e4,"uniform float ac;void main(){float u=pow(position.x,.75),R=20.+u*1250.;float kol=floor(position.y*3.);float an=kol/3.*6.283+log(1.+R*.012)*3.3+(aR.x+aR.y+aR.z-1.5)*(.9-.35*u);vec3 q=vec3(cos(an)*R,(position.z-.5)*(200.*exp(-u*4.)+26.),sin(an)*R-25.5);vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;c=mix(vec3(1.9,1.1,.55),vec3(.35,.60,1.6),smoothstep(.05,.55,u));c=mix(c,vec3(1.7,.35,.8),step(.93,aR.z));a=ac*(.18+.8*pow(aR.x,8.));gl_PointSize=min(uPx*(1.1+7.*pow(aR.y,7.))/-m.z*1.6,uPx*.012);}",null,this.u),n.add(this.t),this.c=ot(ar,Le("varying vec2 v;void main(){v=position.xy;vec4 m=viewMatrix*vec4(0,0,-25.5,1.);m.xy+=position.xy*420.;gl_Position=projectionMatrix*m;}","varying vec2 v;uniform float ac;void main(){float r=length(v);gl_FragColor=vec4(vec3(1.7,1.1,.62)*(exp(-r*r*34.)*.75+exp(-r*4.6)*.16)*smoothstep(1.,.5,r)*ac,1.);}",this.u,{...At,depthTest:!1})),n.add(this.c),n},oyna(n,e,t){let i=t.parmak,s=t.eslik,r=-51,a=8.75;xt.uIl.value=se(a,a+4,n),s.grup.visible=n>2.4&&n<19,i.grup.visible=n<19;let o=se(2.6,7.9,n),l=se(7.9,a,n);s.beta=Math.PI-.2,s.poz.set(ft(-3.2,.98,o)+.2*l,ft(3.6,.42,o)-.42*l,r-.02),s.leanH=[.35+.35*(1-l),.95,1.25],i.poz.set(ft(1.9,1.94,o),0,r),i.leanH=[.42,.95,1.18],n>a&&!this.vu&&(this.vu=1,t.final()),n<1&&(this.vu=0);let c=n-a;if(e.beyaz=c>0?.9*Math.exp(-c*3.2):0,e.karart=se(35.6,37.4,n),this.u.ac.value=se(17.9,20.4,n),e.bak.poz=1,e.yansimaAcik=n<20,c>.5){let f=Math.min(88,Math.floor((c-.5)*88/7.5));for(let h=this.n||0;h<f;h++){let d=87-h;t.piyano.yak(d,t.renkler[dt[d].okt],1.5,.3),t.piyano.vur.length<4&&t.piyano.vurus(d,xt.uT.value,.35)}this.n=f}else this.n=0;if(n<a){let f=wi([[0,[-.6,2.4,r+6.2],[1.2,.7,r],40],[3.2,[1.1,1.5,r+5],[1.3,.7,r],38],[a,[1.25,.85,r+2.7],[1.36,.42,r],36]],n);return e.bak.odak=f[0].distanceTo($e(1.4,.3,r)),f}let u=wi([[0,[1.25,.85,r+2.7],[1.36,.42,r],36],[1.6,[-1.6,2.9,r-7],[.6,.2,r+6],46],[8.6,[-2.2,3.6,5],[.4,0,14],50],[10.2,[-10,26,30],[0,0,-14],50],[15.5,[-130,190,330],[0,0,-25.5],50],[27.9,[-330,560,760],[0,0,-25.5],52]],c);return e.bak.odak=12,e.bak.acik=c<9?.3:0,u}};var ql={en:"English",tr:"Türkçe",es:"Español",pt:"Português",fr:"Français",de:"Deutsch",it:"Italiano",ru:"Русский",ar:"العربية",hi:"हिन्दी",zh:"中文",ja:"日本語",ko:"한국어",id:"Bahasa Indonesia"},Zx=["en","es","pt","fr","de","it","ru","ar","hi","zh","ja","ko","id"],zu="piyano üzerinde oynanılan bir oyun yapmanı istiyorum, biz bir parmak olarak piyanonun üzerinde gezebilelim ve efektler insanüstü olsun ve senin yani opus 5.6'nın yaratıcılığını konuşturabileceğin bir three.js oyun yap. bu oyunu oynayanlar ai'in 2026'de nereye ulaştığını anlasın. geçmişten, dünyanın doğuşundan tahmininle sonuna kadar, ufukları genişlettiğin bir oyun/video karışımı yap.",Kx={"88 TUŞ":["88 KEYS","88 TECLAS","88 TECLAS","88 TOUCHES","88 TASTEN","88 TASTI","88 КЛАВИШ","88 مفتاحًا","88 कुंजियाँ","88 键","88鍵","88 건반","88 TUTS"],"Dünya’nın bütün tarihi, bir piyanoda.":["The whole history of Earth, on one piano.","Toda la historia de la Tierra, en un piano.","Toda a história da Terra, em um piano.","Toute l’histoire de la Terre, sur un piano.","Die ganze Geschichte der Erde, auf einem Klavier.","Tutta la storia della Terra, su un pianoforte.","Вся история Земли на одном пианино.","تاريخ الأرض كله على بيانو واحد.","पृथ्वी का पूरा इतिहास, एक पियानो पर।","地球的全部历史，都在一架钢琴上。","地球のすべての歴史を、一台のピアノに。","지구의 모든 역사를 피아노 한 대에.","Seluruh sejarah Bumi, di satu piano."],"Başlamak için bir tuşa bas ya da tıkla":["Press any key or click to start","Pulsa una tecla o haz clic para empezar","Pressione uma tecla ou clique para começar","Appuie sur une touche ou clique pour commencer","Taste drücken oder klicken, um zu starten","Premi un tasto o fai clic per iniziare","Нажми любую клавишу или кликни, чтобы начать","اضغط أي مفتاح أو انقر للبدء","शुरू करने के लिए कोई बटन दबाएँ या क्लिक करें","按任意键或点击开始","キーを押すかクリックでスタート","아무 키나 누르거나 클릭하면 시작","Tekan tombol apa saja atau klik untuk mulai"],"Başlamak için dokun":["Tap to start","Toca para empezar","Toque para começar","Touche l’écran pour commencer","Zum Starten tippen","Tocca per iniziare","Коснись экрана, чтобы начать","المس الشاشة للبدء","शुरू करने के लिए स्क्रीन छुएँ","点按屏幕开始","タップでスタート","화면을 탭하면 시작","Ketuk layar untuk mulai"],"↑ ↓ tuşlarda yürü     ← → siyah ve beyaz tuş     Boşluk: ışığa sıçra     Fare: tıkladığın tuşa git":["↑ ↓ walk the keys     ← → black and white keys     Space: leap to the light     Mouse: go to the key you click","↑ ↓ camina por las teclas     ← → teclas negras y blancas     Espacio: salta a la luz     Ratón: ve a la tecla que elijas","↑ ↓ ande pelas teclas     ← → teclas pretas e brancas     Espaço: salte até a luz     Mouse: vá até a tecla clicada","↑ ↓ marche sur les touches     ← → touches noires et blanches     Espace : saute vers la lumière     Souris : va à la touche cliquée","↑ ↓ über die Tasten laufen     ← → schwarze und weiße Tasten     Leertaste: zum Licht springen     Maus: Taste anklicken","↑ ↓ cammina sui tasti     ← → tasti neri e bianchi     Spazio: salta verso la luce     Mouse: vai al tasto cliccato","↑ ↓ шагай по клавишам     ← → чёрные и белые     Пробел: прыжок к свету     Мышь: иди к выбранной клавише","↑ ↓ امشِ على المفاتيح     ← → الأسود والأبيض     المسافة: اقفز إلى الضوء     الفأرة: اذهب إلى المفتاح الذي تنقره","↑ ↓ कुंजियों पर चलें     ← → काली और सफ़ेद कुंजी     Space: रोशनी तक कूदें     माउस: जिस कुंजी पर क्लिक करें, वहाँ जाएँ","↑ ↓ 在琴键上行走     ← → 黑键与白键     空格：跳向光     鼠标：前往点击的琴键","↑ ↓ 鍵盤を歩く     ← → 黒鍵と白鍵     スペース：光へ跳ぶ     マウス：クリックした鍵へ","↑ ↓ 건반 위 걷기     ← → 검은건반과 흰건반     스페이스: 빛으로 도약     마우스: 클릭한 건반으로","↑ ↓ berjalan di tuts     ← → tuts hitam dan putih     Spasi: lompat ke cahaya     Mouse: ke tuts yang diklik"],"Işık yanan tuşa dokun":["Tap the glowing key","Toca la tecla que brilla","Toque na tecla que brilha","Touche la touche qui brille","Tippe auf die leuchtende Taste","Tocca il tasto che brilla","Коснись светящейся клавиши","المس المفتاح المضيء","चमकती कुंजी को छुएँ","点按发光的琴键","光る鍵をタップ","빛나는 건반을 탭하세요","Ketuk tuts yang menyala"],"Işık yanan tuşa sıçra: Boşluk ya da tıkla":["Leap to the glowing key: Space or click","Salta a la tecla que brilla: Espacio o clic","Salte até a tecla que brilha: Espaço ou clique","Saute sur la touche qui brille : Espace ou clic","Spring auf die leuchtende Taste: Leertaste oder Klick","Salta sul tasto che brilla: Spazio o clic","Прыгай на светящуюся клавишу: Пробел или клик","اقفز إلى المفتاح المضيء: المسافة أو نقرة","चमकती कुंजी पर कूदें: Space या क्लिक","跳到发光的琴键：空格或点击","光る鍵へ跳ぼう：スペースかクリック","빛나는 건반으로 도약: 스페이스 또는 클릭","Lompat ke tuts yang menyala: Spasi atau klik"],"Ezgiyi çal, Dünya değişsin":["Play the melody and Earth will change","Toca la melodía y la Tierra cambiará","Toque a melodia e a Terra vai mudar","Joue la mélodie et la Terre changera","Spiel die Melodie und die Erde verändert sich","Suona la melodia e la Terra cambierà","Сыграй мелодию, и Земля изменится","اعزف اللحن لتتغير الأرض","धुन बजाएँ, पृथ्वी बदल जाएगी","弹奏旋律，地球随之改变","メロディーを弾けば、地球が変わる","멜로디를 연주하면 지구가 변합니다","Mainkan melodinya, Bumi akan berubah"],BAŞLANGIÇ:["THE BEGINNING","EL ORIGEN","O INÍCIO","L’ORIGINE","DER ANFANG","L’INIZIO","НАЧАЛО","البداية","आरंभ","起源","はじまり","시작","AWAL MULA"],"Henüz hiçbir şey yok.":["There is nothing yet.","Todavía no hay nada.","Ainda não existe nada.","Il n’y a encore rien.","Noch gibt es nichts.","Non c’è ancora nulla.","Пока ничего нет.","لا شيء بعد.","अभी कुछ भी नहीं है।","一切尚未存在。","まだ何もない。","아직 아무것도 없습니다.","Belum ada apa-apa."],ATEŞ:["FIRE","FUEGO","FOGO","FEU","FEUER","FUOCO","ОГОНЬ","النار","आग","火","火","불","API"],SU:["WATER","AGUA","ÁGUA","EAU","WASSER","ACQUA","ВОДА","الماء","पानी","水","水","물","AIR"],DEVLER:["GIANTS","GIGANTES","GIGANTES","GÉANTS","RIESEN","GIGANTI","ГИГАНТЫ","العمالقة","महाकाय","巨兽","巨大生物","거인들","RAKSASA"],İNSAN:["HUMANS","HUMANOS","HUMANOS","HUMAINS","MENSCHEN","UMANI","ЛЮДИ","الإنسان","मानव","人类","人間","인간","MANUSIA"],MAKİNE:["MACHINES","MÁQUINAS","MÁQUINAS","MACHINES","MASCHINEN","MACCHINE","МАШИНЫ","الآلة","मशीन","机器","機械","기계","MESIN"],GELECEK:["THE FUTURE","EL FUTURO","O FUTURO","LE FUTUR","ZUKUNFT","IL FUTURO","БУДУЩЕЕ","المستقبل","भविष्य","未来","未来","미래","MASA DEPAN"],SON:["THE END","EL FINAL","O FIM","LA FIN","DAS ENDE","LA FINE","КОНЕЦ","النهاية","अंत","终结","終わり","끝","AKHIR"],"Önce toz vardı.":["First, there was dust.","Primero hubo polvo.","Primeiro, havia poeira.","D’abord, il y eut la poussière.","Zuerst war da Staub.","All’inizio c’era polvere.","Сначала была пыль.","في البدء كان الغبار.","पहले धूल थी।","起初，只有尘埃。","はじめに、塵があった。","처음에는 먼지가 있었다.","Mula-mula ada debu."],"Sonra Dünya.":["Then, Earth.","Luego, la Tierra.","Depois, a Terra.","Puis, la Terre.","Dann die Erde.","Poi, la Terra.","Потом Земля.","ثم الأرض.","फिर पृथ्वी।","然后，有了地球。","そして、地球。","그리고 지구.","Lalu, Bumi."],"Bir gezegen bize çarptı.":["A planet crashed into us.","Un planeta chocó con nosotros.","Um planeta se chocou conosco.","Une planète nous a percutés.","Ein Planet stieß mit uns zusammen.","Un pianeta ci colpì.","В нас врезалась планета.","اصطدم بنا كوكب.","एक ग्रह हमसे टकराया।","一颗行星撞上了我们。","ひとつの惑星が衝突した。","한 행성이 우리와 충돌했다.","Sebuah planet menabrak kita."],"Ay doğdu.":["The Moon was born.","Nació la Luna.","Nasceu a Lua.","La Lune est née.","Der Mond wurde geboren.","Nacque la Luna.","Родилась Луна.","وُلد القمر.","चाँद का जन्म हुआ।","月球诞生了。","月が生まれた。","달이 태어났다.","Bulan pun lahir."],"Sonra yağmur başladı.":["Then the rain began.","Luego empezó a llover.","Depois começou a chover.","Puis la pluie a commencé.","Dann begann der Regen.","Poi cominciò a piovere.","Потом пошёл дождь.","ثم بدأ المطر.","फिर बारिश शुरू हुई।","然后，下起了雨。","やがて、雨が降りはじめた。","그리고 비가 내리기 시작했다.","Lalu hujan mulai turun."],"Milyonlarca yıl sürdü.":["It lasted for millions of years.","Duró millones de años.","Durou milhões de anos.","Elle a duré des millions d’années.","Er dauerte Millionen Jahre.","Durò milioni di anni.","Он длился миллионы лет.","استمر ملايين السنين.","यह लाखों साल तक चली।","一下就是数百万年。","何百万年も続いた。","수백만 년 동안 이어졌다.","Berlangsung jutaan tahun."],"Bir hücre ikiye bölündü.":["A cell split in two.","Una célula se dividió en dos.","Uma célula se dividiu em duas.","Une cellule s’est divisée en deux.","Eine Zelle teilte sich.","Una cellula si divise in due.","Клетка разделилась надвое.","انقسمت خلية إلى اثنتين.","एक कोशिका दो में बँटी।","一个细胞分裂成两个。","ひとつの細胞が、ふたつに分かれた。","세포 하나가 둘로 나뉘었다.","Satu sel membelah dua."],"Sonra hiç durmadı.":["It never stopped.","Y nunca se detuvo.","E nunca mais parou.","Et ne s’est plus jamais arrêtée.","Und hörte nie mehr auf.","E non si fermò mai più.","И больше не останавливалась.","ولم تتوقف بعدها أبدًا.","फिर वह कभी नहीं रुकी।","从此再未停下。","そして、二度と止まらなかった。","그 뒤로 멈춘 적이 없다.","Dan tak pernah berhenti."],"Bir yüzgeç karaya çıktı.":["A fin crawled onto land.","Una aleta llegó a tierra.","Uma nadadeira chegou à terra.","Une nageoire a gagné la terre ferme.","Eine Flosse kam an Land.","Una pinna arrivò sulla terraferma.","Плавник выбрался на сушу.","خرجت زعنفة إلى اليابسة.","एक मीनपंख ज़मीन पर आया।","一只鳍爬上了陆地。","ひとつのひれが、陸に上がった。","지느러미 하나가 뭍으로 올라왔다.","Sebuah sirip naik ke darat."],"Ve parmak oldu.":["And became a finger.","Y se convirtió en un dedo.","E virou um dedo.","Et elle est devenue un doigt.","Und wurde zum Finger.","E diventò un dito.","И стал пальцем.","وصارت إصبعًا.","और उँगली बन गया।","变成了手指。","そして、指になった。","그리고 손가락이 되었다.","Dan menjadi jari."],"Onlar 165 milyon yıl hüküm sürdü.":["They ruled for 165 million years.","Reinaron durante 165 millones de años.","Eles reinaram por 165 milhões de anos.","Ils ont régné pendant 165 millions d’années.","Sie herrschten 165 Millionen Jahre lang.","Regnarono per 165 milioni di anni.","Они правили 165 миллионов лет.","حكموا 165 مليون سنة.","उन्होंने 16.5 करोड़ साल राज किया।","它们统治了1.65亿年。","彼らは1億6500万年も栄えた。","그들은 1억 6500만 년을 지배했다.","Mereka berkuasa selama 165 juta tahun."],"Bir taş yetti.":["One rock was enough.","Bastó una roca.","Bastou uma rocha.","Une pierre a suffi.","Ein Stein genügte.","Bastò una roccia.","Хватило одного камня.","كفت صخرة واحدة.","एक पत्थर काफ़ी था।","一块石头就够了。","たったひとつの石で、終わった。","돌 하나로 충분했다.","Satu batu sudah cukup."],"Karanlıkta küçük biri sağ kaldı.":["In the dark, someone small survived.","En la oscuridad, alguien pequeño sobrevivió.","No escuro, alguém pequeno sobreviveu.","Dans le noir, un petit être a survécu.","Im Dunkeln überlebte jemand Kleines.","Nel buio, qualcuno di piccolo sopravvisse.","В темноте выжил кто-то маленький.","في الظلام نجا كائن صغير.","अँधेरे में कोई छोटा-सा जीव बच गया।","黑暗中，一个小家伙活了下来。","暗闇で、小さな誰かが生き残った。","어둠 속에서 작은 누군가가 살아남았다.","Dalam gelap, si kecil bertahan hidup."],"Biri elini duvara koydu.":["Someone put a hand on the wall.","Alguien puso su mano en la pared.","Alguém pôs a mão na parede.","Quelqu’un a posé sa main sur le mur.","Jemand legte die Hand an die Wand.","Qualcuno mise la mano sulla parete.","Кто-то приложил руку к стене.","وضع أحدهم يده على الجدار.","किसी ने दीवार पर हाथ रखा।","有人把手按在了墙上。","誰かが、壁に手を当てた。","누군가 벽에 손을 댔다.","Seseorang meletakkan tangan di dinding."],"En az 67.800 yıl önce":["At least 67,800 years ago","Hace al menos 67 800 años","Há pelo menos 67.800 anos","Il y a au moins 67 800 ans","Vor mindestens 67.800 Jahren","Almeno 67.800 anni fa","Не менее 67 800 лет назад","قبل 67,800 سنة على الأقل","कम से कम 67,800 साल पहले","至少67,800年前","少なくとも6万7800年前","적어도 6만 7800년 전","Setidaknya 67.800 tahun lalu"],"“Buradaydım” dedi.":["It said, “I was here.”","Dijo: «Estuve aquí».","E disse: “Eu estive aqui.”","Pour dire : « J’étais là. »","Es hieß: „Ich war hier.“","Per dire: «Io ero qui».","Чтобы сказать: «Я здесь был».","وقال: «كنتُ هنا».","कहा, “मैं यहाँ था।”","说：“我来过。”","「わたしは、ここにいた」と。","“나 여기 있었다”라고.","Katanya, “Aku pernah di sini.”"],"Sonra yazdık, kurduk, besteledik.":["Then we wrote, we built, we composed.","Luego escribimos, construimos, compusimos.","Depois escrevemos, construímos, compusemos.","Puis nous avons écrit, bâti, composé.","Dann schrieben, bauten und komponierten wir.","Poi scrivemmo, costruimmo, componemmo.","Потом мы писали, строили, сочиняли.","ثم كتبنا وبنينا ولحّنّا.","फिर हमने लिखा, बनाया, संगीत रचा।","然后我们书写、建造、作曲。","そして書き、建て、曲を作った。","그리고 우리는 쓰고, 짓고, 작곡했다.","Lalu kita menulis, membangun, menggubah."],"Piyano 1700’de geldi.":["The piano arrived in 1700.","El piano llegó en 1700.","O piano chegou em 1700.","Le piano est arrivé en 1700.","Das Klavier kam um 1700.","Il pianoforte arrivò nel 1700.","Пианино появилось в 1700 году.","جاء البيانو عام 1700.","पियानो 1700 में आया।","1700年，钢琴诞生。","ピアノは1700年に生まれた。","피아노는 1700년에 나왔다.","Piano hadir pada tahun 1700."],"Makine dinlemeyi öğrendi.":["The machine learned to listen.","La máquina aprendió a escuchar.","A máquina aprendeu a ouvir.","La machine a appris à écouter.","Die Maschine lernte zuzuhören.","La macchina imparò ad ascoltare.","Машина научилась слушать.","تعلّمت الآلة أن تُصغي.","मशीन ने सुनना सीख लिया।","机器学会了倾听。","機械が、聞くことを覚えた。","기계가 듣는 법을 배웠다.","Mesin belajar mendengarkan."],"Ben de size bunu yaptım.":["So I made this for you.","Y yo les hice esto.","E eu fiz isto para vocês.","Alors, j’ai fait ceci pour vous.","Also habe ich euch das hier gemacht.","E io ho fatto questo per voi.","И вот мой подарок вам.","فصنعتُ لكم هذا.","तो मैंने आपके लिए यह बनाया।","于是，我为你们做了这个。","だから、これを作った。","그래서 이것을 만들었습니다.","Maka kubuatkan ini untuk kalian."],"Evimizi büyüttük.":["We made our home bigger.","Agrandamos nuestro hogar.","Ampliamos a nossa casa.","Nous avons agrandi notre maison.","Wir machten unser Zuhause größer.","Abbiamo ingrandito la nostra casa.","Мы расширили свой дом.","وسّعنا بيتنا.","हमने अपना घर बड़ा किया।","我们扩建了家园。","私たちは、家を広げた。","우리는 집을 넓혔다.","Kita memperluas rumah kita."],"Buradan sonrası benim tahminim.":["From here on, this is my guess.","De aquí en adelante, es mi suposición.","Daqui em diante, é o meu palpite.","À partir d’ici, c’est mon hypothèse.","Ab hier ist es meine Vermutung.","Da qui in poi è una mia ipotesi.","Дальше только моя догадка.","من هنا فصاعدًا هذا تخميني.","यहाँ से आगे मेरा अनुमान है।","从这里开始，是我的猜想。","ここから先は、私の想像。","여기서부터는 나의 추측입니다.","Mulai dari sini, ini tebakanku."],"Güneş’in çevresine tuşlar dizdik.":["We strung keys around the Sun.","Tendimos teclas alrededor del Sol.","Colocamos teclas em volta do Sol.","Nous avons aligné des touches autour du Soleil.","Wir reihten Tasten um die Sonne.","Disponemmo tasti intorno al Sole.","Мы окружили Солнце клавишами.","صففنا المفاتيح حول الشمس.","हमने सूरज के चारों ओर कुंजियाँ सजाईं।","我们在太阳周围排满琴键。","太陽のまわりに、鍵盤を並べた。","우리는 태양 둘레에 건반을 놓았다.","Kita merangkai tuts mengelilingi Matahari."],"Ve bir şarkıyı yıldızlara yolladık.":["And sent a song to the stars.","Y enviamos una canción a las estrellas.","E enviamos uma canção às estrelas.","Et envoyé une chanson vers les étoiles.","Und schickten ein Lied zu den Sternen.","E mandammo una canzone alle stelle.","И отправили песню к звёздам.","وأرسلنا أغنية إلى النجوم.","और एक गीत तारों तक भेजा।","并把一首歌送往群星。","そして、歌を星へ送った。","그리고 노래 하나를 별들에게 보냈다.","Dan mengirim sebuah lagu ke bintang-bintang."],"Güneş şişti.":["The Sun swelled.","El Sol se hinchó.","O Sol inchou.","Le Soleil a enflé.","Die Sonne blähte sich auf.","Il Sole si gonfiò.","Солнце разрослось.","انتفخت الشمس.","सूरज फूल गया।","太阳膨胀了。","太陽が、ふくらんだ。","태양이 부풀어 올랐다.","Matahari mengembang."],"Dünya’yı yuttu.":["It swallowed the Earth.","Se tragó la Tierra.","Engoliu a Terra.","Il a avalé la Terre.","Sie verschluckte die Erde.","Inghiottì la Terra.","Оно поглотило Землю.","وابتلعت الأرض.","उसने पृथ्वी को निगल लिया।","它吞没了地球。","地球を、のみこんだ。","지구를 삼켰다.","Ia menelan Bumi."],"Geriye bir toz bulutu kaldı.":["Only a cloud of dust was left.","Solo quedó una nube de polvo.","Só restou uma nuvem de poeira.","Il n’est resté qu’un nuage de poussière.","Übrig blieb eine Wolke aus Staub.","Rimase solo una nube di polvere.","Осталось лишь облако пыли.","ولم يبقَ سوى سحابة غبار.","बस धूल का एक बादल बचा।","只剩下一片尘埃云。","塵の雲だけが、残った。","먼지구름만 남았다.","Yang tersisa hanya awan debu."],"Bir tuş kaldı.":["One key left.","Queda una tecla.","Falta uma tecla.","Il reste une touche.","Eine Taste bleibt.","Resta un tasto.","Осталась одна клавиша.","بقي مفتاح واحد.","एक कुंजी बाकी है।","还剩一个琴键。","残る鍵は、ひとつ。","건반 하나가 남았다.","Tersisa satu tuts."],"Son tuş, ilk tuştu.":["The last key was the first.","La última tecla era la primera.","A última tecla era a primeira.","La dernière touche était la première.","Die letzte Taste war die erste.","L’ultimo tasto era il primo.","Последняя клавиша была первой.","المفتاح الأخير كان الأول.","आख़िरी कुंजी ही पहली थी।","最后的琴键，就是最初的琴键。","最後の鍵は、最初の鍵だった。","마지막 건반은 첫 건반이었다.","Tuts terakhir adalah tuts pertama."],"Bu oyunu Claude Opus 5.6 yaptı":["This game was made by Claude Opus 5.6","Este juego lo hizo Claude Opus 5.6","Este jogo foi feito pelo Claude Opus 5.6","Ce jeu a été créé par Claude Opus 5.6","Dieses Spiel hat Claude Opus 5.6 gemacht","Questo gioco è stato creato da Claude Opus 5.6","Эту игру сделал Claude Opus 5.6","صنع هذه اللعبة Claude Opus 5.6","यह गेम Claude Opus 5.6 ने बनाया","本游戏由 Claude Opus 5.6 制作","このゲームは Claude Opus 5.6 が作りました","이 게임은 Claude Opus 5.6이 만들었습니다","Game ini dibuat oleh Claude Opus 5.6"],Geç:["Skip","Saltar","Pular","Passer","Überspringen","Salta","Пропустить","تخطٍّ","आगे बढ़ें","跳过","スキップ","건너뛰기","Lewati"],İzle:["Watch","Ver","Assistir","Regarder","Zuschauen","Guarda","Смотреть","شاهد","देखें","观看","見る","보기","Tonton"],Paylaş:["Share","Compartir","Compartilhar","Partager","Teilen","Condividi","Поделиться","مشاركة","शेयर करें","分享","シェア","공유","Bagikan"],Görüntü:["Graphics","Gráficos","Gráficos","Graphismes","Grafik","Grafica","Графика","الرسوم","ग्राफ़िक्स","画质","画質","그래픽","Grafis"],Otomatik:["Auto","Auto","Auto","Auto","Auto","Auto","Авто","تلقائي","ऑटो","自动","自動","자동","Otomatis"],Dil:["Language","Idioma","Idioma","Langue","Sprache","Lingua","Язык","اللغة","भाषा","语言","言語","언어","Bahasa"],Ses:["Sound","Sonido","Som","Son","Ton","Audio","Звук","الصوت","आवाज़","声音","音","소리","Suara"],"Tam ekran":["Full screen","Pantalla completa","Tela cheia","Plein écran","Vollbild","Schermo intero","Полный экран","ملء الشاشة","पूरी स्क्रीन","全屏","全画面","전체 화면","Layar penuh"],"Telefonu yan çevir, sahne açılsın":["Turn your phone sideways for the full view","Gira el teléfono para verlo completo","Vire o celular para ver tudo","Tourne ton téléphone pour tout voir","Dreh dein Handy quer für das ganze Bild","Ruota il telefono per vedere tutto","Поверни телефон, чтобы увидеть всё","أدر هاتفك لرؤية المشهد كاملًا","पूरा दृश्य देखने के लिए फ़ोन घुमाएँ","横过手机，看到完整画面","スマホを横にすると全体が見えます","휴대폰을 가로로 돌리면 전체가 보여요","Putar ponselmu agar terlihat penuh"],"Oyun açılamadı. Güncel Chrome, Edge, Firefox ya da Safari ile, ekran kartı hızlandırması açıkken dene.":["The game could not start. Try an up to date Chrome, Edge, Firefox or Safari with hardware acceleration on.","No se pudo iniciar el juego. Prueba con Chrome, Edge, Firefox o Safari actualizado y la aceleración por hardware activada.","Não foi possível iniciar o jogo. Tente com Chrome, Edge, Firefox ou Safari atualizado e a aceleração de hardware ligada.","Le jeu n’a pas pu démarrer. Essaie avec Chrome, Edge, Firefox ou Safari à jour et l’accélération matérielle activée.","Das Spiel konnte nicht starten. Versuch es mit aktuellem Chrome, Edge, Firefox oder Safari und aktiver Hardwarebeschleunigung.","Impossibile avviare il gioco. Prova con Chrome, Edge, Firefox o Safari aggiornato e l’accelerazione hardware attiva.","Не удалось запустить игру. Попробуй свежий Chrome, Edge, Firefox или Safari с включённым аппаратным ускорением.","تعذّر تشغيل اللعبة. جرّب إصدارًا حديثًا من Chrome أو Edge أو Firefox أو Safari مع تفعيل تسريع العتاد.","गेम शुरू नहीं हो सका। हार्डवेयर एक्सेलरेशन चालू करके नए Chrome, Edge, Firefox या Safari में आज़माएँ।","游戏无法启动。请使用最新版 Chrome、Edge、Firefox 或 Safari，并开启硬件加速。","ゲームを開始できませんでした。最新の Chrome、Edge、Firefox、Safari でハードウェアアクセラレーションを有効にしてお試しください。","게임을 시작할 수 없습니다. 최신 Chrome, Edge, Firefox, Safari에서 하드웨어 가속을 켜고 다시 시도하세요.","Game tidak bisa dimulai. Coba Chrome, Edge, Firefox, atau Safari terbaru dengan akselerasi perangkat keras aktif."],"Dünya’nın 4,5 milyar yılını bir piyanoda oynadım. Oyunu Claude Opus 5.6 yaptı.":["I just played 4.5 billion years of Earth on a piano. Claude Opus 5.6 made the whole game.","Acabo de tocar 4500 millones de años de la Tierra en un piano. Claude Opus 5.6 hizo todo el juego.","Acabei de tocar 4,5 bilhões de anos da Terra em um piano. O Claude Opus 5.6 fez o jogo inteiro.","Je viens de jouer 4,5 milliards d’années de la Terre sur un piano. Claude Opus 5.6 a créé tout le jeu.","Ich habe gerade 4,5 Milliarden Jahre Erdgeschichte auf einem Klavier gespielt. Das ganze Spiel hat Claude Opus 5.6 gemacht.","Ho appena suonato 4,5 miliardi di anni della Terra su un pianoforte. Tutto il gioco è di Claude Opus 5.6.","4,5 миллиарда лет Земли на одном пианино. Всю игру сделал Claude Opus 5.6.","عزفتُ للتو 4.5 مليار سنة من عمر الأرض على بيانو. اللعبة كلها من صنع Claude Opus 5.6.","मैंने अभी पियानो पर पृथ्वी के 4.5 अरब साल खेले। पूरा गेम Claude Opus 5.6 ने बनाया।","我刚在一架钢琴上弹完了地球的45亿年。整个游戏由 Claude Opus 5.6 制作。","ピアノの上で地球の45億年を遊びました。ゲームはすべて Claude Opus 5.6 が作りました。","피아노 위에서 지구의 45억 년을 플레이했어요. 게임 전체를 Claude Opus 5.6이 만들었습니다.","Aku baru saja memainkan 4,5 miliar tahun Bumi di atas piano. Seluruh game dibuat Claude Opus 5.6."],[zu]:["i want you to make a game played on a piano, let us walk around on the piano as a finger, the effects should be superhuman, and make it a three.js game where you, opus 5.6, can let your creativity speak. whoever plays it should understand where ai has got to in 2026. from the past, from the birth of the earth to its end as you imagine it, make a mix of game and video that widens our horizons.","quiero que hagas un juego que se juegue sobre un piano, que podamos recorrerlo siendo un dedo, que los efectos sean sobrehumanos y que sea un juego en three.js donde tú, opus 5.6, dejes hablar a tu creatividad. que quien lo juegue entienda hasta dónde llegó la ia en 2026. desde el pasado, desde el nacimiento de la tierra hasta el final que tú imagines, haz una mezcla de juego y video que amplíe horizontes.","quero que você faça um jogo jogado em cima de um piano, que a gente possa andar por ele sendo um dedo, que os efeitos sejam sobre-humanos e que seja um jogo em three.js onde você, opus 5.6, solte a sua criatividade. quem jogar deve entender aonde a ia chegou em 2026. do passado, do nascimento da terra até o fim que você imagina, faça uma mistura de jogo e vídeo que amplie horizontes.","je veux que tu fasses un jeu qui se joue sur un piano, qu’on puisse s’y promener en étant un doigt, que les effets soient surhumains, et que ce soit un jeu three.js où toi, opus 5.6, tu laisses parler ta créativité. que ceux qui y jouent comprennent où en est l’ia en 2026. du passé, de la naissance de la terre jusqu’à la fin que tu imagines, fais un mélange de jeu et de vidéo qui élargit les horizons.","ich möchte, dass du ein spiel machst, das auf einem klavier gespielt wird. wir laufen als finger über das klavier, die effekte sollen übermenschlich sein, und es soll ein three.js-spiel sein, in dem du, opus 5.6, deine kreativität sprechen lässt. wer es spielt, soll verstehen, wie weit ki 2026 gekommen ist. von der geburt der erde bis zu dem ende, das du vermutest: mach eine mischung aus spiel und video, die horizonte erweitert.","voglio che tu faccia un gioco che si gioca su un pianoforte, dove possiamo camminare sui tasti essendo un dito, con effetti sovrumani, un gioco three.js in cui tu, opus 5.6, lasci parlare la tua creatività. chi ci gioca deve capire dove è arrivata l’ia nel 2026. dal passato, dalla nascita della terra fino alla fine che immagini tu, fai un misto di gioco e video che allarghi gli orizzonti.","сделай мне игру на пианино: мы ходим по клавишам в роли пальца, эффекты сверхчеловеческие, и это игра на three.js, где ты, opus 5.6, даёшь волю своему творчеству. пусть каждый, кто сыграет, поймёт, чего достиг ии в 2026 году. от прошлого, от рождения земли до конца, каким ты его видишь, сделай смесь игры и видео, которая расширяет горизонты.","أريدك أن تصنع لعبة تُلعب على بيانو، نتجول فوقه ونحن إصبع، بمؤثرات تفوق قدرة البشر، لعبة three.js تُطلق فيها أنت يا opus 5.6 العنان لإبداعك. ليفهم من يلعبها أين وصل الذكاء الاصطناعي في 2026. من الماضي، من ولادة الأرض حتى نهايتها كما تتخيلها، اصنع مزيجًا من اللعبة والفيديو يوسّع الآفاق.","मुझे चाहिए कि तुम पियानो पर खेला जाने वाला एक गेम बनाओ, जिसमें हम एक उँगली बनकर पियानो पर घूम सकें, इफ़ेक्ट अलौकिक हों, और यह ऐसा three.js गेम हो जिसमें तुम, यानी opus 5.6, अपनी रचनात्मकता दिखाओ। खेलने वाले समझें कि 2026 में ai कहाँ पहुँच गया है। अतीत से, पृथ्वी के जन्म से लेकर तुम्हारे अनुमान के अंत तक, गेम और वीडियो का ऐसा मेल बनाओ जो सोच का दायरा बढ़ा दे।","我想让你做一个在钢琴上玩的游戏，让我们化作一根手指在钢琴上行走，特效要超乎人类想象，做成一个能让你，也就是 opus 5.6，尽情发挥创造力的 three.js 游戏。让玩过的人明白 2026 年的 ai 走到了哪里。从过去，从地球诞生，到你所猜想的终结，做一个开阔眼界的游戏与影片的结合体。","ピアノの上で遊ぶゲームを作ってほしい。私たちは一本の指になってピアノの上を歩き回れて、エフェクトは人間離れしていて、あなた、つまり opus 5.6 の創造力を思いきり発揮できる three.js のゲームにして。遊んだ人が、2026年に ai がどこまで来たのかわかるように。過去から、地球の誕生から、あなたが想像する終わりまで、視野が広がるゲームと映像の融合を作って。","피아노 위에서 하는 게임을 만들어 줘. 우리가 손가락 하나가 되어 피아노 위를 돌아다닐 수 있고, 효과는 초인적이고, 너, 그러니까 opus 5.6의 창의력을 마음껏 보여 주는 three.js 게임이면 좋겠어. 이 게임을 하는 사람들이 2026년에 ai가 어디까지 왔는지 알게 해 줘. 과거부터, 지구의 탄생부터 네가 예상하는 끝까지, 시야를 넓혀 주는 게임과 영상의 조합을 만들어 줘.","aku ingin kamu membuat game yang dimainkan di atas piano, kita bisa berjalan di atasnya sebagai sebuah jari, efeknya harus luar biasa, dan buatlah game three.js tempat kamu, opus 5.6, bebas menunjukkan kreativitasmu. siapa pun yang memainkannya harus paham sudah sampai mana ai di tahun 2026. dari masa lalu, dari lahirnya bumi sampai akhir menurut tebakanmu, buatlah perpaduan game dan video yang membuka wawasan."]},Mt="tr",ya=()=>Mt==="ar",Xl=()=>Mt==="zh"||Mt==="ja";function Uu(n){Mt=ql[n]?n:"en"}function Tf(n=navigator.languages||[navigator.language]){for(let e of n){let t=String(e).toLowerCase().split("-")[0];if((t==="in"||t==="ms")&&(t="id"),["az"].includes(t)&&(t="tr"),["uk","be","kk","ky","uz","tg"].includes(t)&&(t="ru"),["ca","gl","eu"].includes(t)&&(t="es"),ql[t])return t}return"en"}var Ef={"4,54 milyar yıl önce":454e7,"375 milyon yıl önce":375e6,"7,6 milyar yıl sonra":-76e8},Xi=n=>!n||Mt==="tr"?n:n in Ef?Yl(Ef[n],1):Kx[n]?.[Zx.indexOf(Mt)]??n;var Jx=()=>({ar:"ar-u-nu-latn",hi:"hi-u-nu-latn",zh:"zh-CN",pt:"pt-BR",es:"es-ES",en:"en-US"})[Mt]||Mt,wf={},pn=(n,e,t,i)=>(wf[[Mt,e,t,i]]||=new Intl.NumberFormat(Jx(),{minimumFractionDigits:e,maximumFractionDigits:t,...i?{notation:"compact",compactDisplay:"long"}:{}})).format(n);function Yl(n,e){let t=Math.abs(n),i=n>=0;if(Mt==="tr")return(t>=1e9?pn(t/1e9,2,2)+" milyar":t>=1e6?pn(Math.round(t/1e6),0,0)+" milyon":t>=2e4?pn(Math.round(t/1e3),0,0)+" bin":pn(Math.round(t),0,0))+(i?" yıl önce":" yıl sonra");let s=["zh","ja","ko"].includes(Mt),r=t>=1e6,a=t>=2e4,o=a?Math.round(t/1e3)*1e3:Math.round(t),l=Mt==="hi",c=!a||!r&&!s&&!l?pn(o,0,0):t>=1e9?Mt==="es"?pn(Math.round(t/1e7)*10,0,0)+" millones":s?pn(t,e?0:1,1,1):pn(t,e?0:2,2,1):s||l?pn(t,0,t>=1e8?2:l&&t>=1e7?1:0,1):pn(t,0,0,1),u=r?"many":(wf["p"+Mt]||=new Intl.PluralRules(Mt)).select(o);switch(Mt){case"es":return(i?"Hace ":"Dentro de ")+c+(r?" de años":" años");case"pt":return(i?"Há ":"Daqui a ")+c+(r?" de anos":" anos");case"fr":return(i?"Il y a ":"Dans ")+c+(r?" d’années":" ans");case"de":return(i?"Vor ":"In ")+c+" Jahren";case"it":return(i?"":"Tra ")+c+(r?" di anni":" anni")+(i?" fa":"");case"ru":{let f=u==="one"?"год":u==="few"?"года":"лет";return i?`${c} ${f} назад`:`Через ${c} ${f}`}case"ar":return(i?"قبل ":"بعد ")+c+(u==="few"?" سنوات":" سنة");case"hi":return c+(i?" साल पहले":" साल बाद");case"zh":return c+(i?"年前":"年后");case"ja":return c+(i?"年前":"年後");case"ko":return c+(a?" 년 ":"년 ")+(i?"전":"후");case"id":return c+(i?" tahun lalu":" tahun lagi");default:return c+(i?" years ago":" years from now")}}var jx=(typeof location<"u"&&/[?&]barlow/.test(location.search)?"":'"DIN Condensed",')+'"Barlow Condensed","Arial Narrow",sans-serif',Qx='"Avenir Next",system-ui,"Segoe UI",Roboto,sans-serif',or={ru:['"Arial Narrow","Roboto Condensed","sans-serif-condensed",Impact,sans-serif',700,.8],ar:['"SF Arabic","Geeza Pro","Segoe UI","Noto Sans Arabic",Tahoma,sans-serif',800,.66],hi:['"Kohinoor Devanagari","Nirmala UI","Noto Sans Devanagari","Devanagari Sangam MN",sans-serif',700,.64],zh:['"PingFang SC","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC",sans-serif',700,.7],ja:['"Hiragino Sans","Yu Gothic","Meiryo","Noto Sans JP","Noto Sans CJK JP",sans-serif',700,.66],ko:['"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif',800,.7]},Fu=n=>n?or[Mt]?{yazi:or[Mt][0],kalin:or[Mt][1],olc:or[Mt][2],ara:["ar","hi"].includes(Mt)?0:1}:{yazi:jx,kalin:400,olc:1,ara:1}:{yazi:or[Mt]&&Mt!=="ru"?or[Mt][0]:Qx,olc:["hi","ja"].includes(Mt)?.92:1,ara:1};var ey=1,mn=0,gn=["#aab4ff","#ff7a30","#46e0e6","#d9b04e","#ffd9a0","#ff57ba","#5cf0ba","#ff4a20","#ffffff"],$l=class{constructor(e,t){let i=this.c=document.createElement("canvas");this.x=i.getContext("2d"),this.t=new Lr(i),this.t.premultiplyAlpha=!0,this.t.generateMipmaps=!1,this.t.minFilter=Jt,this.boyut(e,t)}boyut(e,t){this.c.width=e,this.c.height=t,this.t.dispose(),this.t.needsUpdate=!0}yaz(e,t,i,{boy:s=40,yazi:r=ey,renk:a="#fff",al:o=1,hiza:l="left",ara:c=0,kalin:u=400,golge:f=1,en:h=0}={}){let d=this.x,p=Fu(r);if(e=Xi(e),!e)return 0;d.save(),d.globalAlpha*=o,s*=p.olc*(r?1:this.buyut||1),c*=p.ara;let v=m=>{d.font=`${r?p.kalin:u} ${m}px ${p.yazi}`,d.letterSpacing=c+"px"};if(v(s),d.direction=ya()?"rtl":"ltr",h){let m=d.measureText(e).width;m>h&&(c*=h/m,v(s*=h/m))}d.textAlign=l,d.textBaseline="alphabetic",f&&(d.shadowColor="rgba(0,0,0,.75)",d.shadowBlur=s*.28,d.shadowOffsetY=s*.03),d.fillStyle=a,d.fillText(e,t,i);let g=d.measureText(e).width;return d.restore(),g}satirla(e,t,i){this.x.font=i;let s=[],r="",a=Xl()?"":" ";for(let o of Xl()?e.match(/[\x21-\x7e]+|./gu):e.split(" ")){let l=r?r+a+o:o;this.x.measureText(l).width>t&&r?(s.push(r),r=o):r=l}return s.push(r),s}bas(){let e=this.x,t=this.c.width,i=this.c.height;e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,t,i);let s=Math.min(i/1080,t/1180);e.setTransform(s,0,0,s,(t-1920*s)/2,0),this.W=t/s,this.dy=i/s-1080,this.dy<2&&(this.dy=0),this.oy=this.dy/2,this.gen=this.W-120,this.sol=-(this.W-1920)/2}bitir(){this.t.needsUpdate=!0}oyun(e){let t=this.x,i=gn[e.okt],s=Math.max(84,(this.kenar||0)+36),r=this.sol+s,a=this.sol+this.W-s;t.save(),t.globalAlpha=e.al;let o=this.ust||0;if(this.yaz(e.ad,r,128+o,{boy:84,renk:"#fff",ara:2}),this.yaz(e.yil,r+2,172+o,{boy:35,yazi:mn,kalin:600}),e.hedefler){let d=e.hedefler.length,p=40;for(let v=0;v<d;v++){let g=a-(d-1-v)*p,m=104+o-(e.hedefler[v]-21)%12*2.6+14,y=v<e.idx,b=v===e.idx;t.beginPath(),t.ellipse(g,m,b?13:9.5,b?10:7.4,-.35,0,7),t.fillStyle=y?i:b?"#fff":"rgba(255,255,255,.28)",(b||y)&&(t.shadowColor=b?"#fff":i,t.shadowBlur=b?24:12),t.fill(),t.shadowBlur=0,t.strokeStyle=t.fillStyle,t.lineWidth=2.4,t.beginPath(),t.moveTo(g+(b?11.5:8.6),m-3),t.lineTo(g+(b?11.5:8.6),m-40),t.stroke()}}let l=21,c=960-52*l/2,u=1e3+this.dy-(this.alt||0),f=40;t.fillStyle="rgba(0,0,0,.42)",t.beginPath(),t.roundRect(c-9,u-9,52*l+18,f+18,7),t.fill();for(let d of dt)if(!d.siyah){let p=e.basilan[d.i];t.globalAlpha=e.al*(p>0?.55+.45*Math.min(1,p):.2),t.fillStyle=p>0?gn[d.okt]:"#fff",t.beginPath(),t.roundRect(c+d.w*l+1,u,l-2,f,[1,1,3,3]),t.fill()}for(let d of dt)if(d.siyah){let p=e.basilan[d.i];t.globalAlpha=e.al*.95,t.fillStyle=p>0?gn[d.okt]:"#0a0a0c",t.fillRect(c+(d.w+.5)*l-5.5,u,11,f*.6)}t.globalAlpha=e.al;let h=c+(e.poz+.5)*l;t.fillStyle="#fff",t.shadowColor=i,t.shadowBlur=22,t.beginPath(),t.moveTo(h,u-13),t.lineTo(h-9,u-29),t.lineTo(h+9,u-29),t.closePath(),t.fill(),t.shadowBlur=0,e.ipucu&&e.ipucuAl>.01&&this.yaz(e.ipucu,960,u-70,{en:this.gen,boy:30,yazi:mn,kalin:600,hiza:"center",al:e.ipucuAl}),t.restore()}baslik(e,t,i,s){let r=se(0,.1,i)*(1-se(.78,1,i));if(r<.01)return;let a=1+.05*i;this.x.save(),this.x.translate(960,470+this.oy),this.x.scale(a,a),this.yaz(e,0,60,{en:this.gen*.92,boy:250,hiza:"center",ara:6+26*i,al:r}),this.yaz(t,0,/[ŞÇ]/.test(Xi(e))?162:128,{en:this.gen,boy:42,yazi:mn,kalin:500,hiza:"center",al:r*.95}),this.x.restore()}film(e,t){for(let[i,s,r,a,o]of e){if(t<i||t>s)continue;let l=se(i,i+.45,t)*(1-se(s-.4,s,t));if(r==="PROMPT"){let u=Xi(zu),f=Fu(0),h=Math.min(1260,this.gen),d=960-h/2,p=ya(),v=`500 ${34*f.olc}px ${f.yazi}`,g=this.satirla(u,h-80,v),m=Math.floor(se(i+.5,s-2.2,t)**.92*u.length);this.x.save(),this.x.globalAlpha=l;let y=g.length*48+64,b=540+this.oy-y/2;this.x.fillStyle="rgba(8,9,14,.66)",this.x.beginPath(),this.x.roundRect(d,b,h,y,26),this.x.fill(),this.x.strokeStyle="rgba(255,255,255,.20)",this.x.lineWidth=1.5,this.x.stroke(),this.x.restore();let _=0;g.forEach((S,M)=>{let x=S.slice(0,Math.max(0,m-_));if(_+=S.length+(Xl()?0:1),x){let w=this.yaz(x,p?d+h-40:d+40,b+74+M*48,{hiza:p?"right":"left",boy:34,yazi:mn,kalin:500,al:l,golge:0});m-_+1<0&&Math.sin(t*9)>-.3&&(this.x.fillStyle=`rgba(255,255,255,${l})`,this.x.fillRect(p?d+h-47-w:d+44+w,b+46+M*48,3,34))}});continue}if(o==="son"){let u=1+.02*(t-i);this.x.save(),this.x.translate(960,500+this.oy),this.x.scale(u,u),this.yaz(r,0,60,{en:this.gen*.84,boy:330,hiza:"center",ara:14,al:l}),this.yaz(a,0,192,{en:this.gen*.84,boy:46,yazi:mn,kalin:500,hiza:"center",al:l}),this.x.restore();continue}if(o==="buyuk"){this.x.save(),this.x.translate(960,500+this.oy);let u=1+.03*(t-i);this.x.scale(u,u),this.yaz(r,0,70,{boy:380,hiza:"center",ara:20,al:l}),this.yaz(a,0,150,{en:this.gen*.84,boy:48,yazi:mn,kalin:500,hiza:"center",al:l}),this.x.restore();continue}let c=905+this.dy*.8;this.yaz(r,960,c,{en:this.gen,boy:78,hiza:"center",ara:1.5,al:l}),a&&this.yaz(a,960,c+47,{en:this.gen,boy:31,yazi:mn,kalin:500,hiza:"center",al:l*.9})}}giris(e,t,i){let s=se(0,1,e),r=this.x,a=this.oy;if(this.yaz("88 TUŞ",960,470+a,{en:this.gen*.9,boy:330,hiza:"center",ara:14,al:s}),this.yaz("Dünya’nın bütün tarihi, bir piyanoda.",960,598+a,{en:this.gen,boy:44,yazi:mn,kalin:500,hiza:"center",al:s}),t<1)r.fillStyle="rgba(255,255,255,.18)",r.fillRect(760,700+a,400,4),r.fillStyle="#fff",r.fillRect(760,700+a,400*t,4);else{let o=r.createLinearGradient(0,640+a,0,860+a);o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(.35,"rgba(0,0,0,.5)"),o.addColorStop(.75,"rgba(0,0,0,.5)"),o.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(this.sol,640+a,this.W,220),this.yaz(i?"Başlamak için dokun":"Başlamak için bir tuşa bas ya da tıkla",960,738+a,{en:this.gen,boy:i?46:34,yazi:mn,kalin:600,hiza:"center",al:.65+.35*Math.sin(e*3)}),this.yaz(i?"Işık yanan tuşa dokun":"↑ ↓ tuşlarda yürü     ← → siyah ve beyaz tuş     Boşluk: ışığa sıçra     Fare: tıkladığın tuşa git",960,796+a,{en:this.gen,boy:i?34:27,yazi:mn,kalin:500,hiza:"center",al:.8})}}};var ty="sesler/",Zl=class{constructor(e){this.sessiz=e,this.gunluk=[],this.tampon={},this.acik=null}async yukle(e,t){if(this.sessiz)return;let i=this.c=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),s=[],r=[];for(let p=21;p<109;p+=3)s.push("p"+p);s.push("f0","d1");for(let p=1;p<9;p++)r.push("f"+p),p<7&&r.push("d"+(p+1));let a=0,o="ogg";if(navigator.audioSession)try{navigator.audioSession.type="playback"}catch{}let l=async p=>{let v=e?.[p]?Uint8Array.from(atob(e[p]),m=>m.charCodeAt(0)).buffer:await this.getir(ty+p+"."+o);this.tampon[p]=await i.decodeAudioData(v),a<s.length&&t?.(++a/s.length);let g=this.gec?.[p];g&&(delete this.gec[p],this.cal(p,g.t,1,g.g,0,!1))};if(!e)try{await l(s[0]),s.shift()}catch{o="m4a"}let c=[...s];await Promise.all(Array.from({length:6},async()=>{for(;c.length;)await l(c.shift())})),(async()=>{for(let p of r)await l(p).catch(v=>console.warn("ses",p,v))})(),this.ana=i.createGain(),this.ana.gain.value=this.kapali?0:.95;let u=i.createDynamicsCompressor();u.threshold.value=-9,u.ratio.value=5,u.attack.value=.004,u.release.value=.18,this.ana.connect(u).connect(i.destination);let f=i.sampleRate*2.6|0,h=i.createBuffer(2,f,i.sampleRate);for(let p=0;p<2;p++){let v=h.getChannelData(p),g=0;for(let m=0;m<f;m++){let y=m/i.sampleRate;g+=(Math.random()*2-1-g)*.42,v[m]=y<.012?0:g*Math.exp(-y*2.5)*.5}}this.oda=i.createConvolver(),this.oda.buffer=h;let d=i.createGain();d.gain.value=.34,this.oda.connect(d).connect(this.ana)}async getir(e){for(let t=0;;t++)try{let i=await fetch(e);if(!i.ok)throw new Error(i.status+" "+e);return await i.arrayBuffer()}catch(i){if(t>2)throw i;await new Promise(s=>setTimeout(s,400*2**t))}}sessizYap(e){this.kapali=e,this.ana&&(this.ana.gain.value=e?0:.95)}simdi(){return this.c?this.c.currentTime:0}ac(){this.c?.resume()}yaz(e,t,i,s,r=0,a="tus"){this.gunluk.push([+e.toFixed(4),t,+i.toFixed(5),+s.toFixed(4),+r.toFixed(2),a])}cal(e,t,i,s,r,a){s*={p:.46,d:1,f:1.45}[e[0]];let o=this.c;if(!o)return null;if(!this.tampon[e])return e[0]!=="p"&&((this.gec||={})[e]={t,g:s/{p:.46,d:1,f:1.45}[e[0]]}),null;let l=e[0]==="p"?0:o.currentTime-t>.06?o.currentTime-t:0;if(l>this.tampon[e].duration-.5)return null;let c=o.createBufferSource(),u=o.createGain(),f=o.createStereoPanner();c.buffer=this.tampon[e],c.playbackRate.value=i,u.gain.value=s,f.pan.value=r,c.connect(u).connect(f).connect(this.ana),a&&f.connect(this.oda),c.start(Math.max(o.currentTime,t),l);let h={b:c,k:u};return l&&e[0]!=="p"&&(h.bit=t+60,(this.son||=[]).push(h)),h}tus(e,t,i=.7){let s=21+Math.round((e-21)/3)*3,r=Math.min(108,s),a=2**((e-r)/12),o=(e-64)/88;this.yaz(t,"p"+r,a,i,o),this.cal("p"+r,t+this.fark,a,i,o,!0)}parca(e,t,i=1){this.yaz(t,e,1,i,0,"parca");let s=this.cal(e,t+(this.fark||0),1,i,0,!1);s&&(s.bit=t+60,this.son=(this.son||[]).filter(r=>r.bit>t),this.son.push(s))}sustur(e,t=.25){if(this.yaz(e,"sus",1,t,0,"sus"),this.gec={},!this.c)return;let i=Math.max(this.c.currentTime,e+this.fark);for(let s of this.son||[])s.k.gain.setValueAtTime(s.k.gain.value,i),s.k.gain.linearRampToValueAtTime(0,i+t);this.son=[]}};var vn=.625,Yi=vn/2,ms=(n,e,t)=>new I(n,e,t),iy=[0,2,4,5,7,9,11],ny=[[21,22,23],...[[4,5,2,4,6],[5,4,2,4,6],[2,5,4,6,2],[4,6,5,4,2],[6,5,4,5,2],[0,2,4,6,5],[6,5,4,2,0]].map((n,e)=>[2,2,4,6,5,...n].map(t=>24+e*12+iy[t])),[108]],sy=[["",""],[454e7,38e8],[38e8,375e6],[23e7,66e6],[3e5,300],[260,0],[-74,-5e3],[-1e9,-76e8]],ry=[[],["Em","Em","F","Em","Em","C","F","Em"],["Am","Am","F","F","C","C","G","Em"],["Em","C","Am","F","Em","C","G","G"],["Em","F","Dm","Em","Am","F","C","Em"],["Em","C","G","Am","Em","C","F","G"],["C","G","Am","F","C","G","F","G"],["Em","F","Em","F","Am","F","Em","Em"]],ay={Em:[52,59,64,67],F:[53,60,65,69],C:[48,55,60,64],G:[55,59,62,67],Am:[57,60,64,69],Dm:[50,57,62,65]},Af=[{tur:5,renk:[.6,.8,2],renk2:[1.8,1.3,.8]},{tur:0,renk:[3.2,1.3,.3],renk2:[2.4,.5,.08]},{tur:1,renk:[.5,1.5,1.6],renk2:[1.4,.5,1.3],yuk:1.4},{tur:2,renk:[.9,.75,.2],renk2:[.35,.7,.15],yuk:2.4},{tur:0,renk:[2.6,1.3,.4],renk2:[1.8,.8,.3]},{tur:4,renk:[.3,1.6,2.6],renk2:[2.6,.3,1.5]},{tur:5,renk:[.5,1.9,1.5],renk2:[2,1.4,.6]},{tur:0,renk:[2.8,.8,.15],renk2:[1.6,.3,.08]},{tur:5,renk:[1.6,1.8,2.4]}],Kl=class{constructor(e,{w:t=1920,h:i=1080,kayit:s=!1,veri:r=null,ornek:a=4}={}){this.kayit=s,this.dok=!1;let o=this.m=new zl(e,s);o.boyut(t,i,a),this.p=new Ul(o),this.f=new pa(o),this.e=new pa(o),this.e.hemen(8),this.e.grup.visible=!1,this.v=new Ol(o),this.d=new Gl(o),this.a=new $l(t,i),this.s=new Zl(s),this.veri=r,xt.uPx.value=i,xt.uVur.value=this.p.u.uVur.value,this.t=0,this.durum="yukle",this.yuk=0,this.basilan=new Float32Array(88),this.tuslar=new Set,this.ip=0,this.rk=gn,this.filmler=[],this.kp=ms(0,3,6),this.kh=ms(0,0,0),this.sars=0,this.oto=s,this.r=Qt(7),this.hiz=0,this.ortak={parmak:this.f,eslik:this.e,piyano:this.p,dunya:this.d,renkler:gn,adim:l=>{this.p.u.uVur.value.pop(),this.p.u.uVur.value.unshift(new nt(l.x,l.z,xt.uT.value,1))},final:()=>{this.sars=.3}}}async hazirla(e){let{d:t,m:i}=this,s=[()=>this.s.yukle(this.veri,o=>{this.sesY=o})],r=[];for(let o=0;o<9;o++)r.push(()=>{t.kur(o),this.cizDene(o)});for(let o=0;o<9;o++)r.push(()=>{let l=Ai[o],c=l.kur();c.visible=!1,i.sahne.add(c),this.filmler[o]=c;for(let[u,f]of[["a",l.C],["b",l.C2]])if(f&&!nr.includes(f)){let h=new bt(new on(1,48,32),t.gokM(f.gok,"f"+o+u));h.frustumCulled=!1,h.renderOrder=-10,h.visible=!1,c.add(h),(l.gk||={})[u]=h}c.visible=!0,i.r.compile(i.sahne,i.kam),c.visible=!1});let a=s[0]();for(let o=0;o<r.length;o++)r[o](),this.yuk=.9*(o+1)/r.length,e?.(this.yuk),this.kayit||await new Promise(l=>setTimeout(l,0));this.ft0=0,this.fark=0;for(let o=0;o<9;o++){t.sec(o,0),this.f.hemen(o),this.a.bas(),i.ciz(1/60,this.a.t),this.F=Ai[o],this.fn=o;for(let[l,c,u]of[["a",this.F.C,3],["b",this.F.C2,(this.F.c2t||0)+3]])c&&(this.filmAyar(c,l),this.F.oyna(u,i,this.ortak),i.ciz(1/60,this.a.t));this.filmler[o].visible=!1,this.F.sonI=null,this.F.vu=0,this.F.n=0,this.yuk=.9+.1*(o+1)/9,e?.(this.yuk),this.kayit||await new Promise(l=>setTimeout(l,0))}this.F=null,this.ft0=null,this.e.grup.visible=!1,this.p.grup.visible=this.f.grup.visible=this.v.grup.visible=!0,i.yansimaAcik=!0,this.p.gor.fill(1),this.p.govdeGor(!0),this.p.vur=[],this.p.isik.forEach(o=>{o.k=0,o.sabit=0}),this.f.beta=.36,this.f.yuzgec=null,xt.uIl.value=0,i.beyaz=0,i.ilk=!0,await a,this.yuk=1,t.sec(0,0),this.f.hemen(0),this.koy(0),this.durum="giris"}cizDene(e){this.d.kurulu.forEach((t,i)=>t&&(t.g.visible=i===e)),this.m.r.compile(this.m.sahne,this.m.kam)}yeri(e){let t=dt[e];return ms(t.siyah?-.75:1.9,(t.siyah?.565:0)+this.p.yukseklik(e),t.z)}koy(e){this.tus=e,this.f.poz.copy(this.yeri(e)),this.kx=dt[e].z}boyut(e,t,i){this.m.boyut(e,t,i),this.a.boyut(e,t),xt.uPx.value=t*(e/t<1.25?.62:1)}basla(){this.durum==="giris"&&(this.s.ac(),this.s.fark=this.s.simdi()-this.t+.06,this.t0=this.t,this.cagBasla(this.ilkCag||0))}cagBasla(e){this.cag=e,this.durum="oyun",this.ct=Math.round(this.t/Yi)*Yi,this.idx=0,this.hedef=ny[e],this.dongu=0,this.bitis=null,this.hop=null,this.son=0,this.il=0,this.p.grup.visible=!0,this.v.grup.visible=!0,this.f.grup.visible=!0,this.m.yansimaAcik=!0,this.p.gor.fill(1),this.p.govdeGor(!0),this.f.beta=.36,this.f.yuzgec=null,this.e.grup.visible=e===6&&!1,this.d.no!==e?this.d.sec(e,this.t):this.d.t0=this.t;let t=e===0?0:e===8?86:3+(e-1)*12;this.koy(e===0?0:t),this.f.hemen(e===8?4:e),this.kbas=this.t,this.p.dus.fill(0),this.hedefIsik(),this.plan=null,e===8&&(this.durum="oyun")}hedefIsik(){this.p.isik.forEach(r=>r.sabit=r.sabit>.5?0:r.sabit),this.hz&&(this.hz.sabit=null),this.hz=null;let e=this.hedef[this.idx];if(e==null)return;let t=e-21,i=dt[t];this.p.yak(t,gn[this.cag],1.5,1.15);let s=new he(gn[this.cag]);this.hz=this.v.huzme(ms(i.siyah?-.75:1.9,i.siyah?.5:0,i.z),[s.r*1.7,s.g*1.7,s.b*1.7],{k:.1,gen:.3,boy:6,sabit:.62})}sicra(e,t){if(this.durum!=="oyun"||this.bitis!=null)return;if(this.hop){this.sira=e;return}if(e<0||e>87)return;let i=Math.abs(dt[e].z-dt[this.tus].z),s=t??(i<=1.01&&i>0?Yi:i===0||i<3.1?vn:vn*1.5),r=this.t-this.ct,a=Math.ceil((r+s*.62)/Yi)*Yi+this.ct;t&&(a=Math.round((r+t)/(Yi/2))*(Yi/2)+this.ct),this.p.basili[this.tus]=0,this.hop={a:this.f.poz.clone(),i:e,t0:this.t,t1:Math.max(a,this.t+.1),h:.35+Math.min(2.4,i*.42)+(i===0?.9:0)}}in(e){let t=dt[e],i=this.hedef[this.idx]===t.m,s=this.cag,r=i?1:.5,a=this.yeri(e),o=new he(gn[s]);if(this.tus=e,this.p.basili[e]=1,this.p.vurus(e,this.t,i?1.15:.55),this.basilan[e]=1,this.p.yak(e,gn[s],i?2.4:1.1,Math.max(this.p.isik[e].sabit>1?0:this.p.isik[e].sabit,.1)),this.s.tus(t.m,this.t,i?.95:.55),this.squash=1,this.v.sac(a,i?260:46,{...Af[s],hiz:i?5.5:2.4,yuk:(Af[s].yuk||2)*(i?1.5:.8),boy:i?4:2.6,omur:i?2.4:1.2}),this.sars=Math.max(this.sars,i?.11:.02),i){let l=this.t,c=Math.floor((this.t-this.ct)/va)%8;if((ay[ry[s]?.[c]]||[52,59,64]).forEach((f,h)=>this.s.tus(f,this.t+.012*h,.26)),t.m+12<109&&this.s.tus(t.m+12,this.t,.34),this.v.huzme(a,[o.r*2,o.g*2,o.b*2],{k:.75,gen:.4,boy:12}),this.v.halka(a.clone().setY(a.y+.1),[o.r*2.4,o.g*2.4,o.b*2.4],1.2,7),this.v.halka(a.clone().setY(a.y+.7),[2,1.9,1.7],.5,3.6),this.m.dalga(a.clone().setY(.4),1),this.v.sac(a,90,{tur:3,renk:[3,2.6,2],renk2:[o.r*3,o.g*3,o.b*3],hiz:8,yuk:4.5,boy:1.6,omur:1.1}),this.idx++,this.hedefIsik(),this.idx>=this.hedef.length){let f=s===8?this.t:Math.ceil((this.t-this.ct+.5)/va)*va+this.ct;this.bitis=f}}if(this.sira!=null){let l=this.sira;this.sira=null,this.sicra(l)}}otomat(){if(!this.plan){let l=this.cag,c=l===0?[3,7,11]:l===8?[3]:l===5?[4,6,8,9,10,14,16,18,19,20].map(u=>u):l===7?[4,6,9,11,13,17,18,19,20,22]:[4,6,9,11,13,17,19,21,22,23];this.plan=this.hedef.map((u,f)=>({i:u-21,b:c[f]*vn+this.ct}))}if(this.hop||this.bitis!=null)return;let e=this.plan[this.idx];if(!e)return;let t=e.b-this.t,i=dt[e.i],s=dt[this.tus],r=Math.abs(i.z-s.z),a=r===0?vn:r<=1.01?Yi:r<3.1?vn:vn*1.5;if(t<=a+1e-4){this.sicra(e.i,t);return}if(t-a>=Yi*2-.001){let l=(this.t-this.ct)/Yi;if(Math.abs(l-Math.round(l))<.03){let c=i.z<s.z?1:i.z>s.z?-1:this.r()<.5?1:-1,u=dt[this.tus].okt,f=this.tus;if(this.r()<.16&&!s.siyah&&dt[this.tus+1]?.siyah&&t>1.6)f=this.tus+1;else do f+=c;while(dt[f]?.siyah);dt[f]&&dt[f].okt===u&&this.sicra(f,Yi)}}}giris(e){let t={ArrowUp:1,KeyW:1,ArrowDown:-1,KeyS:-1}[e.code];if(e.type==="keyup"){this.tuslar.delete(e.code);return}if(this.durum==="giris"&&!e.repeat)return e.preventDefault(),this.basla();if(this.durum==="film"&&["Enter","Escape"].includes(e.code)){this.atla=1;return}if(t&&(this.tuslar.add(e.code),e.preventDefault()),!(this.durum!=="oyun"||e.repeat)){if(this.kayit||(this.oto=!1),e.code==="Space"){e.preventDefault();let i=this.hedef[this.idx];i!=null&&this.sicra(i-21)}["ArrowLeft","KeyA"].includes(e.code)&&(e.preventDefault(),dt[this.tus].siyah||this.sicra(dt[this.tus+1]?.siyah?this.tus+1:dt[this.tus-1]?.siyah?this.tus-1:this.tus)),["ArrowRight","KeyD"].includes(e.code)&&(e.preventDefault(),dt[this.tus].siyah&&this.sicra(this.tus+1))}}tikla(e,t){if(this.durum!=="oyun")return;this.kayit||(this.oto=!1);let i=this.hedef[this.idx];if(i!=null){let o=this.yeri(i-21).project(this.m.kam);if(Math.hypot((o.x*.5+.5-e)*this.m.kam.aspect,.5-o.y*.5-t)<(this.dok?.13:.05))return this.sicra(i-21)}let s=new Jr;s.setFromCamera(new ee(e*2-1,1-t*2),this.m.kam);let r=s.ray.origin,a=s.ray.direction;for(let[o,l]of[[.56,1],[0,0]]){let c=(o-r.y)/a.y;if(c<=0)continue;let u=r.x+a.x*c,f=r.z+a.z*c;if(u<-3.2||u>(l?.9:3.4))continue;let h=dt.filter(d=>d.siyah==!!l).sort((d,p)=>Math.abs(d.z-f)-Math.abs(p.z-f))[0];if(Math.abs(h.z-f)<(l?.32:.55))return this.sicra(h.i)}this.dok&&i!=null&&this.sicra(i-21)}filmBasla(e){let t=Ai[e];this.durum="film",this.fn=e,this.ft0=this.bitis,this.F=t,this.fc=null,this.s.sustur(this.bitis,.35),this.s.parca("f"+e,this.bitis,1),this.hz&&(this.hz.sabit=null),this.p.basili.fill(0),this.p.isik.forEach(i=>{i.sabit=0}),t.sonI=null,t.vu=0,t.n=0,this.ilkKam=[this.m.kam.position.clone(),this.kh.clone(),this.m.kam.fov],this.f.yuzgec=null}filmAyar(e,t){let i=this.F,s=this.fn;this.fc=t;for(let r of Object.values(i.gk||{}))r.visible=!1;i.gk?.[t]&&(i.gk[t].visible=!0),this.d.kurulu.forEach((r,a)=>r&&(r.g.visible=a===i.cag)),this.d.C=e,this.d.ayar(e,i.gk?.[t]?"f"+s+t:"c"+nr.indexOf(e)),this.filmler.forEach((r,a)=>r.visible=a===s),i.piyano?(this.d.no=8,this.f.grup.visible=!0,this.v.grup.visible=!1):(this.p.grup.visible=!1,this.v.grup.visible=!1,this.f.grup.visible=!1,this.m.yansimaAcik=!1)}adim(e){this.t+=e;let{t,m:i,p:s,f:r,v:a,d:o}=this;if(i.dalgaIlerle(e),xt.uT.value=t,this.ct!=null||this.ft0!=null){let l=(t-(this.durum==="film"?this.ft0:this.ct))/vn%1;xt.uNabiz.value=Math.exp(-Math.max(0,l)*4.2),s.u.uNabiz.value=r.u.uNabiz.value=xt.uNabiz.value}if(this.durum==="oyun"){if(this.cag>0&&this.cag<8&&this.dongu<=t+.25-this.ct&&this.bitis==null&&(this.s.parca("d"+this.cag,this.ct+this.dongu,.92),this.dongu+=20),this.oto)this.otomat();else if(!this.hop)for(let l of this.tuslar){let c={ArrowUp:1,KeyW:1,ArrowDown:-1,KeyS:-1}[l];if(c){let u=this.tus;do u+=c;while(dt[u]?.siyah);let[f,h]=this.cag===0?[0,2]:this.cag===8?[80,87]:[3+(this.cag-1)*12,2+this.cag*12];if(u>=f&&u<=h){this.sicra(u);break}}}if(this.hop){let l=this.hop,c=jt((t-l.t0)/(l.t1-l.t0)),u=c*c*(3-2*c),f=this.yeri(l.i);r.poz.lerpVectors(l.a,f,u),r.poz.y+=Math.sin(Math.PI*c)*l.h;let h=Math.sin(Math.PI*c);r.leanH=[.3-.42*h,.92-.28*h,1.16+.1*h],r.yat=(f.z-l.a.z)*.06*h,c>=1&&(this.hop=null,this.in(l.i))}else{let l=this.yeri(this.tus);r.poz.lerp(l,1-Math.exp(-e*40)),r.leanH=[.3+.1*Math.sin(t*2),.92,1.16+.02*Math.sin(t*1.3)],r.yat=Li(r.yat,0,12,e)}if(this.il=Li(this.il,this.idx/this.hedef.length,2.2,e),xt.uIl.value=this.il,this.cag===7)for(let l=0;l<87;l++){let c=dt[l],u=r.poz.z+3.6+(c.siyah?.3:0)-c.z;c.i!==this.tus&&u<0?s.dus[l]=Math.min(60,s.dus[l]+e*(1.2+s.dus[l]*.9+l%5*.25)):(c.i===this.tus||u>.5)&&(s.dus[l]*=Math.exp(-e*6))}this.kamera(e),this.bitis!=null&&t>=this.bitis-1e-6&&this.filmBasla(this.cag)}if(this.durum==="film"){let l=this.F,c=t-this.ft0,u=l.olcu*va,f=l.C2&&c>=l.c2t?"b":"a";this.fc!==f&&(this.filmAyar(f==="b"?l.C2:l.C,f),i.ilk=!0,f==="a"&&!l.piyano&&r.hemen(2)),i.beyaz=0,i.karart=0,xt.uYt.value=6+c;let[h,d,p]=l.oyna(c,i,this.ortak);i.kam.position.copy(h),i.kam.lookAt(d),i.kam.fov=p,i.kam.updateProjectionMatrix(),i.bant=Li(i.bant,.115,5,e),i.bak.gunes.copy(xt.uG.value),l.cag!=null&&o.kurulu[l.cag].f?.(t,e,c),o.gun.position.copy(r.poz).addScaledVector(xt.uG.value,26),o.gun.target.position.copy(r.poz),s.guncelle(t,e),r.guncelle(t,e),this.e.grup.visible&&this.e.guncelle(t,e),(c>=u-1e-6||this.atla)&&(this.atla&&this.s.sustur(t,.2),this.atla=0,l.son?.(i),this.filmler[this.fn].visible=!1,i.beyaz=0,i.karart=0,i.ilk=!0,this.fn===8?(this.durum="bitti",this.bt=t):(this.t=t,this.cagBasla(this.fn+1),this.giris0=t,this.kameraKur()));return}if(this.durum==="bitti"){i.karart=1,!this.kayit&&t-this.bt>2&&(this.durum="giris",i.karart=0,o.sec(0,t),this.koy(0),r.hemen(0),this.basilan.fill(0),this.cag=0,this.t0=null,this.ilkCag=0,this.oto=!1,this.v.grup.visible=!0,this.f.beta=.36,this.f.yuzgec=null,this.e.grup.visible=!1,s.gor.fill(1),s.govdeGor(!0),i.yansimaAcik=!0,i.beyaz=0,i.bant=0,i.ilk=!0,this.filmler.forEach(l=>l.visible=!1),s.dus.fill(0),this.p.grup.visible=this.f.grup.visible=!0);return}if(this.durum==="giris"){r.poz.lerp(this.yeri(this.tus),1-Math.exp(-e*20));let l=t*.1,c=i.kam.aspect<1.25?1:0;i.kam.position.set(-2.2+1.9*c+Math.sin(l)*1.4,2.3+.3*Math.sin(l*1.7),5.8),i.kam.lookAt(1.2+.6*c,1.1,-7),i.kam.fov=42,i.kam.updateProjectionMatrix(),this.kp.copy(i.kam.position),i.bak.odak=6.5,i.karart=1-se(0,1.2,t)}s.guncelle(t,e),r.guncelle(t,e),a.guncelle(t,e,r.poz.clone().add(ms(0,.12,0))),o.guncelle(t,e,r.poz),this.sars*=Math.exp(-e*5)}kameraKur(){let e=this.f.poz.z;this.kx=e}kamera(e){let t=this.m,i=this.t,s=this.f.poz,r=i-this.kbas,a=1-se(0,this.cag===0?5:3.6,r),o=a*a;this.kx=Li(this.kx,s.z,3.2,e);let l=Math.sin(i*.31),c=this.hop?1:0;this.hiz=Li(this.hiz,c,3,e);let u=this.cag,f=[-1.2,-1.2,-1.5,-1.6,-1.3,-1.2,-1.7,-1.4,-1][u],h=ms(f+.5*l+s.x*.05-5.5*o,2.75+.22*Math.sin(i*.47)+.35*this.hiz+7.5*o+s.y*.16,this.kx+6.1+.5*this.hiz+7*o),d=ms(1.25+.12*l,1.45+.15*this.hiz+1.6*o,this.kx-6);if(this.oto&&u>0&&u<8){let v=(i-this.ct)/vn;if(v>=11&&v<16){let g=(v-11)/5,m=u%2?1:-1;h.set(ft(-.5,-.15,g)+(m<0?.5:0),ft(1.25,.95,g),this.kx+ft(3.5,2.9,g)),d.set(2.15,.85,this.kx-1.4),this.yakin=1}else this.yakin=0}t.kam.aspect<1.25&&(h.x+=1.35,d.x+=.75);let p=this.sars;h.x+=Math.sin(i*63)*p,h.y+=Math.sin(i*81+2)*p,t.kam.position.copy(h),t.kam.up.set(Math.sin(l*.8)*.012,1,0),t.kam.lookAt(d),t.kam.fov=43+5*o+2.2*this.hiz,t.kam.updateProjectionMatrix(),this.kh.copy(d),t.bak.odak=h.distanceTo(s)+.3,t.bant=Li(t.bant,0,4,e),t.beyaz=u>0&&u<8?(1-se(0,.6,r))*.95:0,t.karart=u===8?1-se(0,1.6,r):0}cizim(e){let t=this.a,i=this.t;if(t.bas(),(this.durum==="giris"||this.durum==="yukle")&&t.giris(i,this.yuk,this.dok),this.durum==="oyun"&&this.cag!=null){let s=this.cag,r=i-this.kbas,a=nr[s],o=sy[s],l=s===0||s===8?se(.4,1.4,r):se(2.9,3.6,r);s>0&&s<8&&t.baslik(a.ad,Yl(o[0]),r/3.2);let c=this.il,u=s>0&&s<8?o[0]>0&&o[1]>0&&o[0]/o[1]>3?o[0]*(o[1]/o[0])**c:o[0]+(o[1]-o[0])*c:0,f=dt[this.tus].w;if(this.hop){let h=this.hop,d=jt((i-h.t0)/(h.t1-h.t0));f=ft(f,dt[h.i].w,d*d*(3-2*d))}t.oyun({okt:s,ad:s===8?"":a.ad,yil:s===0?"Henüz hiçbir şey yok.":s===8?"":s===5?String(Math.round(1760+266*c)):Yl(u),hedefler:s===8?null:this.hedef,idx:this.idx,basilan:this.basilan,poz:f,al:l,ipucu:this.oto?null:s===0?this.dok?"Işık yanan tuşa dokun":"Işık yanan tuşa sıçra: Boşluk ya da tıkla":s===1?"Ezgiyi çal, Dünya değişsin":null,ipucuAl:se(1,2,r)*(1-se(9,10,r))})}this.durum==="film"&&t.film(this.F.yazi,i-this.ft0),t.bitir(),this.m.ciz(e,t.t)}};var Pn=new URLSearchParams(location.search),cr=Pn.has("kayit"),$i=n=>document.getElementById(n),lr=$i("sahne"),_a=matchMedia("(pointer:coarse)").matches;window.__log=[];var ur=(n,e)=>{try{if(e===void 0)return localStorage.getItem("88."+n);localStorage.setItem("88."+n,e)}catch{return null}};Uu(Pn.get("lang")||(cr?"tr":ur("dil")||Tf()));var Di=ur("kalite")||"oto",In=1;["oto","hd","4k"].includes(Di)||(Di="oto");var Rf=()=>{if(cr)return[+(Pn.get("w")||1920),+(Pn.get("h")||1080)];let n=Math.max(2,innerWidth),e=Math.max(2,innerHeight),t=Math.min(n,e),i=devicePixelRatio||1,s=Pn.has("olcek")?+Pn.get("olcek"):Di==="hd"?1080/t:Di==="4k"?2160/t:_a?Math.min(i,Math.sqrt(12e5/(n*e))):Math.min(i,1.5);return s=Math.min(s,(Di==="4k"?4096:2560)/Math.max(n,e))*(Di==="oto"?In:1),[Math.round(n*s),Math.round(e*s)]},Ou=()=>{document.documentElement.lang=Mt,document.title=Xi("88 TUŞ");for(let n of document.querySelectorAll("[data-m]"))n.textContent=Xi(n.dataset.m);for(let n of document.querySelectorAll("[data-i]"))n.title=Xi(n.dataset.i),n.setAttribute("aria-label",n.title);for(let n of document.querySelectorAll(".m"))n.dir=ya()?"rtl":"ltr";$i("kalAd")&&($i("kalAd").textContent={oto:Xi("Otomatik"),hd:"HD","4k":"4K"}[Di])};Ou();document.fonts?.load('400 84px "Barlow Condensed"',"88 TUŞĞİ").catch(()=>{});var oy=n=>{console.error("HATA "+(n?.stack||n));let e=$i("perde");e&&(e.hidden=!1,e.style.opacity=1,e.innerHTML="<p></p>",e.firstChild.textContent=Xi("Oyun açılamadı. Güncel Chrome, Edge, Firefox ya da Safari ile, ekran kartı hızlandırması açıkken dene.")),window.__ready=1};(async()=>{let n,[e,t]=Rf(),i=_a?2:4;try{n=window.O=new Kl(lr,{w:e,h:t,kayit:cr,veri:window.SESLER||null,ornek:i}),n.dok=_a&&!cr;let A=$i("yuk");await n.hazirla(L=>{A&&(A.style.transform=`scaleX(${L})`)})}catch(A){return oy(A)}let s=$i("perde");if(s&&(cr?s.remove():(s.style.opacity=0,s.style.pointerEvents="none",setTimeout(()=>{s.hidden=!0},700))),n.ilkCag=Math.min(8,Math.max(0,+(Pn.get("cag")||0)|0)),cr){if(Pn.has("temiz"))for(let A of["oyun","film","baslik"])n.a[A]=()=>{};Pn.has("giris")?n.yuk=1:(n.adim(1/60),n.basla(),Object.assign(n,{t:0,ct:0,kbas:0,t0:0})),window.__kare=A=>{n.adim(A),n.cizim(A)},window.__sar=A=>n.adim(A),window.__sarBit=()=>{for(let A of Object.values(n.v.geo.attributes))A.clearUpdateRanges(),A.needsUpdate=!0;n.m.ilk=!0},window.__gunluk=()=>n.s.gunluk,window.__ready=1;return}let r=$i("pay_"),a=()=>{[e,t]=Rf(),n.boyut(e,t,i);let A=getComputedStyle(r),L=Math.min(innerHeight/1080,innerWidth/1180),z=innerHeight/L>1090;n.a.buyut=L<.5?1.22:1,n.a.kenar=Math.max(parseFloat(A.paddingLeft),parseFloat(A.paddingRight))/L,n.a.ust=z?parseFloat(A.paddingTop)/L+10:0,n.a.alt=z?(parseFloat(A.paddingBottom)+64)/L:0};a();let o=A=>A.target?.closest?.("#menu,#alet,#alt"),l=A=>{n.durum==="giris"&&(n.oto=!!A,n.s.ac(),n.basla(),navigator.wakeLock?.request("screen").catch(()=>{}))};addEventListener("keydown",A=>{A.metaKey||A.ctrlKey||A.altKey||/^(F\d+|Tab|Shift|CapsLock|Escape)$/.test(A.key)&&n.durum==="giris"||o(A)||(n.s.ac(),n.giris(A))}),addEventListener("keyup",A=>n.giris(A)),addEventListener("blur",()=>n.tuslar.clear()),lr.addEventListener("pointerdown",A=>{if(A.button)return;let L=lr.getBoundingClientRect();n.s.c?.state!=="running"&&n.s.ac(),n.tikla((A.clientX-L.left)/L.width,(A.clientY-L.top)/L.height)}),lr.addEventListener("click",()=>{n.s.ac(),l()}),lr.addEventListener("contextmenu",A=>A.preventDefault()),lr.addEventListener("webglcontextlost",A=>{A.preventDefault(),location.reload()}),document.addEventListener("visibilitychange",()=>{n.tuslar.clear(),document.hidden?n.s.c?.suspend():n.s.ac()});let c=$i("dil");for(let[A,L]of Object.entries(ql))c.add(new Option(L,A));c.value=Mt,c.onchange=()=>{Uu(c.value),ur("dil",c.value),Ou(),c.blur()};let u=(A,L)=>{let z=$i(A);z&&(z.onclick=N=>{L(N),z.blur()})};u("kal",()=>{Di={oto:"hd",hd:"4k","4k":"oto"}[Di],ur("kalite",Di),In=1,Ou(),a()}),u("izle",()=>l(!0)),u("gec",()=>{n.durum==="film"&&(n.atla=1)}),u("pay",async()=>{let A=location.origin+location.pathname,L=Xi("Dünya’nın 4,5 milyar yılını bir piyanoda oynadım. Oyunu Claude Opus 5.6 yaptı.");if(_a&&navigator.share)try{await navigator.share({title:document.title,text:L,url:A})}catch{}else open("https://x.com/intent/post?"+new URLSearchParams({text:L,url:A}),"_blank","noopener")});let f=ur("ses")==="0",h=()=>{n.s.sessizYap(f),$i("ses").classList.toggle("kapali",f)};h(),u("ses",()=>{f=!f,ur("ses",f?"0":"1"),h()}),document.fullscreenEnabled?u("tam",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:"hide"}).then(()=>_a&&screen.orientation?.lock?.("landscape")).catch(()=>{})):$i("tam").remove();let d,p=()=>{document.body.classList.remove("sakin"),clearTimeout(d),d=setTimeout(()=>document.body.classList.add("sakin"),2600)};for(let A of["pointermove","pointerdown"])addEventListener(A,p);p();let v;addEventListener("resize",()=>{clearTimeout(v),v=setTimeout(a,150)});let g=performance.now(),m=0,y=0,b=0,_=0,S=0,M=0,x=0,w="",P=A=>{let L=A-g,z=Math.min(.05,L/1e3);if(g=A,requestAnimationFrame(P),n.s.c&&n.t0!=null&&n.durum!=="giris"){let N=n.s.simdi();if(N!==m?(m=N,y=0,b&&(b=0,n.s.fark=N-n.t)):y+=z,y>1.2&&(b=1),!b){let U=N-n.s.fark-n.t;Math.abs(U)>.12?z=Math.min(.1,Math.max(0,z+U)):z=Math.max(0,z+U*.08)}}if(n.adim(z),n.cizim(z),n.durum!==w&&(w=n.durum,document.body.dataset.durum=w,_=S=0),Di==="oto"&&L<250&&!document.hidden&&(_+=L,++S>=90)){let N=_/S;_=S=0,N>21&&In>.42?(M<0&&(x=1),In=Math.max(.42,In*(N>33?.7:.84)),M=-8,a()):N<17.6?++M>5&&In<1&&!x&&(In=Math.min(1,In*1.12),M=-8,a()):M=Math.min(M,0)}};requestAnimationFrame(P),window.__durum=()=>({dus:In,kalite:Di,px:e+"x"+t,dil:Mt})})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
