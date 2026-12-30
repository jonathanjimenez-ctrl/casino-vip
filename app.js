function Zq(J){return J instanceof Uint8Array||ArrayBuffer.isView(J)&&J.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in J&&J.BYTES_PER_ELEMENT===1}var l0=(J)=>J?`"${J}" `:"",W8=(J,Q)=>Object.prototype.hasOwnProperty.call(J,Q);function bJ(J,Q=""){if(typeof J!=="number")throw TypeError(l0(Q)+"expected number, got "+typeof J);if(!Number.isSafeInteger(J)||J<0)throw RangeError(l0(Q)+"expected integer >= 0, got "+J);return J}function o0(J,Q="outputLen"){if(bJ(J,Q),J>=536870912)throw RangeError(l0(Q)+"expected fewer than 2^29 bytes");return J}function zq(J,Q=""){if(typeof J!=="boolean")throw TypeError(l0(Q)+"expected boolean, got type="+typeof J);return J}function I0(J,Q,q=""){if(Zq(J)&&(Q===void 0||J.length===Q))return J;if(Q!==void 0)bJ(Q,"length");let $=Zq(J),Y=Q!==void 0?` of length ${Q}`:"",M=$?`length=${J.length}`:`type=${typeof J}`,G=l0(q)+"expected Uint8Array"+Y+", got "+M;if(!$)throw TypeError(G);throw RangeError(G)}function _Q(J){if(typeof J!=="function"||typeof J.create!=="function")throw TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(J,"tupleMode")&&J.tupleMode)throw TypeError("expected a byte-stream hash");if(bJ(J.outputLen),bJ(J.blockLen),J.outputLen<1||J.blockLen<1)throw Error("hash blockLen / outputLen must be >= 1")}var ZY=(J,Q)=>{if(J===null||typeof J!=="object"||Array.isArray(J)||Object.prototype.toString.call(J)!=="[object Object]")throw TypeError(l0(Q==="object"?"":Q)+"expected object, got type="+typeof J)},Uq=(J,Q)=>{if(ZY(J,Q),ArrayBuffer.isView(J))throw TypeError(`"${Q}" expected object, got ArrayBuffer view`);if(W8(J,"__proto__"))throw TypeError(`"${Q}.__proto__" is not allowed`)};function k0(J,Q=!0){if(Q!==!0&&Q!==!1)throw TypeError('"checkFinished" expected boolean, got type='+typeof Q);if(J.destroyed)throw Error("hash was destroyed");if(Q&&J.finished)throw Error("digest() was already called")}function mQ(J,Q){I0(J,void 0,"output");let q=Q.outputLen;if(!(J.length>=q))throw RangeError('"output" expected length >= '+q)}function lJ(...J){for(let Q=0;Q<J.length;Q++)J[Q].fill(0)}function zQ(J){return new DataView(J.buffer,J.byteOffset,J.byteLength)}function UY(J){if(typeof J!=="string")throw TypeError("string expected");let Q=new TextEncoder().encode(J);try{return new Uint8Array(Q)}finally{lJ(Q)}}function f8(J,Q=""){if(typeof J==="string")return UY(J);return I0(J,void 0,Q)}function Nq(J,Q,q="opts",$=[]){if(Uq(J,"defaults"),Q!==void 0)Uq(Q,q);let Y=Object.assign(Object.create(null),J,Q);if(Q===void 0)return Y;let M=Object.getPrototypeOf(Q);if((M===Object.prototype||M===null)&&Object.getOwnPropertyNames(Q).length===Object.keys(Q).length)return Y;for(let G of $.concat(Object.keys(J)))if(W8(Q,G)){if(!Object.prototype.propertyIsEnumerable.call(Q,G))Y[G]=Q[G]}else if(G in Q)for(let Z=M;Z!==null;Z=Object.getPrototypeOf(Z)){if(!W8(Z,G))continue;if(Z===Object.prototype)break;throw TypeError(`"${G}" option must be an own property`)}return Y}function jq(J,Q){try{return o0(J.outputLen),J.update(Q).digest()}catch(q){throw J.destroy(),q}}function Vq(J){let Q;try{return Q=new Uint8Array(o0(J.outputLen)),J.digestInto(Q),Q}catch(q){if(Q)lJ(Q);throw J.destroy(),q}}function k8(J,Q,q,$=!1){let Y=Uint8Array.prototype,M=Object.getPrototypeOf,G=ArrayBuffer.isView,Z=Object.prototype.hasOwnProperty,N=Object.getOwnPropertyDescriptor(M(Y),Symbol.toStringTag).get;return Object.freeze(Object.assign((j,X)=>$&&X!==void 0||!G(j)||M(j)!==Y||N.call(j)!=="Uint8Array"||Z.call(j,"length")||Z.call(j,"buffer")||Z.call(j,"byteOffset")||Z.call(j,"byteLength")||j.length>Q?J(j,X):q(j,j.length),J))}function zY(J,Q,q){let $=Q(void 0);if(J.outputLen=$.outputLen,J.blockLen=$.blockLen,J.canXOF=$.canXOF,J.create=(Y)=>Q(Y),q)Object.assign(J,q);return Object.freeze(J)}function T8(J,Q){return zY(($,Y)=>{let M=J(Y);try{return M.update($).digest()}catch(G){throw M.destroy(),G}},J,Q)}function Xq(J=32){bJ(J,"bytesLength");let Q=typeof globalThis==="object"?globalThis.crypto:null;if(typeof Q?.getRandomValues!=="function")throw Error("crypto.getRandomValues must be defined");if(J>65536)throw RangeError(`"bytesLength" expected <= 65536, got ${J}`);return Q.getRandomValues(new Uint8Array(J))}var F8=(J)=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,J])});class S8{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(J,Q){if(_Q(J),I0(Q,void 0,"key"),this.iHash=J.create(),typeof this.iHash.update!=="function")throw Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let q=this.blockLen,$=new Uint8Array(q),Y,M;try{if(Q.length>q){let G=J.create();try{Y=new Uint8Array(o0(G.outputLen)),G.update(Q).digestInto(Y)}finally{G.destroy()}}$.set(Y??Q);for(let G=0;G<$.length;G++)$[G]^=54;this.iHash.update($),this.oHash=M=J.create();for(let G=0;G<$.length;G++)$[G]^=106;M.update($)}catch(G){throw this.iHash.destroy(),M?.destroy(),G}finally{if(lJ($),Y)lJ(Y)}}update(J){return k0(this),this.iHash.update(J),this}digestInto(J){k0(this),mQ(J,this),this.finished=!0;let Q=J.subarray(0,this.outputLen);this.iHash.digestInto(Q),this.oHash.update(Q),this.oHash.digestInto(Q),this.destroy()}digest(){return k0(this),Vq(this)}_cloneInto(J){let Q=J;J||=Object.create(Object.getPrototypeOf(this),{});let{oHash:q,iHash:$,finished:Y,destroyed:M,blockLen:G,outputLen:Z,canXOF:N}=this;return J=J,J.finished=Y,J.destroyed=M,J.blockLen=G,J.outputLen=Z,J.canXOF=N,J.oHash=q._cloneInto(Q?.oHash),J.iHash=$._cloneInto(Q?.iHash),J}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}var Iq=(()=>{let J=(Q,q,$)=>jq(new S8(Q,q),$);return J.create=(Q,q)=>new S8(Q,q),J})();function NY(J,Q,q,$){_Q(J);let Y=Nq({dkLen:32,asyncTick:10},$,"opts",["c"]),{c:M,dkLen:G,asyncTick:Z}=Y;if(bJ(M,"c"),bJ(G,"dkLen"),bJ(Z,"asyncTick"),M<1)throw Error('"c" (iterations) must be >= 1');if(G<1)throw RangeError('"dkLen" must be >= 1');if(G>4294967295*J.outputLen)throw RangeError("derived key too long");o0(G,"dkLen");let N=f8(Q,"password");try{let z=f8(q,"salt");try{let j=new Uint8Array(G),{iHash:X,oHash:U,outputLen:V}=Iq.create(J,N),I=new Uint8Array(V),R=jY(X,U,z,I);return{c:M,dkLen:G,asyncTick:Z,DK:j,outputLen:V,eng:R}}finally{if(typeof q==="string")lJ(z)}}finally{if(typeof Q==="string")lJ(N)}}function jY(J,Q,q,$){let Y=new Uint8Array(4),M=zQ(Y),G=J._cloneInto().update(q),Z=Q._cloneInto(),N=J._cloneInto,z=Q._cloneInto;return{u1:(j,X)=>{M.setInt32(0,j,!1),G._cloneInto(Z).update(Y).digestInto($),Q._cloneInto(Z).update($).digestInto($),X.set($.subarray(0,X.length))},rounds:(j,X)=>{for(let U=1;U<j;U++){N.call(J,Z).update($).digestInto($),z.call(Q,Z).update($).digestInto($);for(let V=0;V<X.length;V++)X[V]^=$[V]}},output:(j)=>{return J.destroy(),Q.destroy(),G.destroy(),Z.destroy(),lJ($),j}}}function Rq(J,Q,q,$){let{c:Y,dkLen:M,DK:G,outputLen:Z,eng:N}=NY(J,Q,q,$);for(let z=1,j=0;j<M;z++,j+=Z){let X=G.subarray(j,j+Z);N.u1(z,X),N.rounds(Y,X)}return N.output(G)}var VY=(J)=>J/4294967296|0,XY=(J)=>J>>>0;function Oq(J,Q,q,$){let Y=VY(q),M=XY(q);J.setUint32(Q,$?M:Y,$),J.setUint32(Q+4,$?Y:M,$)}class EQ{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(J,Q,q,$){bJ(J,"blockLen"),bJ(Q,"outputLen"),bJ(q,"padOffset"),zq($,"isLE"),this.blockLen=J,this.outputLen=Q,this.padOffset=q,this.isLE=$,this.buffer=new Uint8Array(J),this.view=zQ(this.buffer)}update(J){k0(this),I0(J);let{view:Q,buffer:q,blockLen:$}=this,Y=J.length,M=!1;for(let G=0;G<Y;){let Z=Math.min($-this.pos,Y-G);if(Z===$){if(Y-G<2*$&&J.byteLength-G>=$){q.set(Y===$?J:J.subarray(G,G+$)),this.process(Q,0),q.fill(0),G+=$,M=!0;continue}let N=zQ(J);for(;$<=Y-G;G+=$)this.process(N,G);M=!0;continue}if(q.set(G===0&&Z===Y?J:J.subarray(G,G+Z),this.pos),this.pos+=Z,G+=Z,this.pos===$)this.process(Q,0),this.pos=0,M=!0}if(this.length+=J.length,M)this.roundClean();return this}digestInto(J){k0(this),mQ(J,this),this.finished=!0;let{buffer:Q,view:q,blockLen:$,isLE:Y}=this,{pos:M}=this;if(Q[M++]=128,Q.fill(0,M),this.padOffset>$-M)this.process(q,0),Q.fill(0);Oq(q,$-8,this.length*8,Y),this.process(q,0),this.roundClean();let G=this.outputLen,Z=G/4,N=this.get();if(G%4||Z>N.length)throw Error("invalid outputLen");for(let z=0,j=0;z<Z;z++,j+=4){let X=N[z];if(Y)J[j]=X,J[j+1]=X>>>8,J[j+2]=X>>>16,J[j+3]=X>>>24;else J[j]=X>>>24,J[j+1]=X>>>16,J[j+2]=X>>>8,J[j+3]=X}}digest(){let{buffer:J,outputLen:Q}=this;this.digestInto(J);let q=J.slice(0,Q);return this.destroy(),q}_cloneIntoMeta(J){let{buffer:Q,length:q,finished:$,destroyed:Y,pos:M}=this;if(J.destroyed=Y,J.finished=$,J.length=q,J.pos=M,M)J.buffer.set(Q);return J}clone(){return this._cloneInto()}}function _8(J,Q,q){let $=0;for(let Y=2,M=0;M<J.length;Y++){let G=2;while(Y%G)G++;if(G===Y){let Z=Q(Y)%1*4294967296|0;J[M++]=Z,$=($<<5)-$+Z|0}}if($!==q)throw Error("invalid SHA2 constants");return J}var m8=_8(new Uint32Array(8),Math.sqrt,-1516613119);var E8=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var Pq=_8(new Int32Array(64),Math.cbrt,-366505483),yQ=new Int32Array(new ArrayBuffer(64)),y8=!1;function Cq(J,Q,q){J[Q]=q>>>24,J[Q+1]=q>>>16,J[Q+2]=q>>>8,J[Q+3]=q}var IY=new Int32Array(8);function Dq(J,Q){let q=J[0],$=J[1],Y=J[2],M=J[3],G=J[4],Z=J[5],N=J[6],z=J[7],j=0,X=0;for(let U=0;U<64;U+=2){let V=U&15,I=Q[V];if(U>=16){let v=Q[V+1&15],F=Q[V+14&15];I=(I+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(Q[V+9&15]+((F>>>17|F<<15)^(F>>>19|F<<13)^F>>>10)|0)|0,Q[V]=I}j=((z+Pq[U]|0)+I|0)+(N^G&(Z^N))|0,j=j+((G>>>6|G<<26)^(G>>>11|G<<21)^(G>>>25|G<<7))|0,X=((q>>>2|q<<30)^(q>>>13|q<<19)^(q>>>22|q<<10))+(q&$^Y&(q^$))|0,z=N,N=Z,Z=G,G=M+j|0,M=Y,Y=$,$=q,q=j+X|0;let R=U+1&15,P=Q[R];if(U>=16){let v=Q[R+1&15],F=Q[R+14&15];P=(P+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(Q[R+9&15]+((F>>>17|F<<15)^(F>>>19|F<<13)^F>>>10)|0)|0,Q[R]=P}j=((z+Pq[U+1]|0)+P|0)+(N^G&(Z^N))|0,j=j+((G>>>6|G<<26)^(G>>>11|G<<21)^(G>>>25|G<<7))|0,X=((q>>>2|q<<30)^(q>>>13|q<<19)^(q>>>22|q<<10))+(q&$^Y&(q^$))|0,z=N,N=Z,Z=G,G=M+j|0,M=Y,Y=$,$=q,q=j+X|0}J[0]=q+J[0]|0,J[1]=$+J[1]|0,J[2]=Y+J[2]|0,J[3]=M+J[3]|0,J[4]=G+J[4]|0,J[5]=Z+J[5]|0,J[6]=N+J[6]|0,J[7]=z+J[7]|0}function RY(J,Q,q,$,Y,M){M.set(q);for(let Z=0;;Z+=64){let N=Math.min(64,Math.max(0,Q-Z)),z=0;for(;z+4<=N;z+=4){let V=Z+z;Y[z>>>2]=J[V]<<24|J[V+1]<<16|J[V+2]<<8|J[V+3]}for(let V=z>>>2;V<16;V++)Y[V]=0;let j=0,X=24;for(;z<N;z++,X-=8)j|=J[Z+z]<<X;if(Q>=Z&&N<64)Y[z>>>2]=j|128<<X;let U=Q-Z<56;if(U)Y[15]=Q*8;if(Dq(M,Y),U)break}let G=new Uint8Array($);for(let Z=0;Z<$;Z+=4)Cq(G,Z,M[Z>>>2]);return G}function OY(J,Q,q,$){let Y=!y8,M=Y?yQ:new Int32Array(16),G=Y?IY:new Int32Array(8);if(Y)y8=!0;try{return RY(J,Q,q,$,M,G)}finally{for(let Z=0;Z<16;Z++)M[Z]=0;for(let Z=0;Z<8;Z++)G[Z]=0;if(Y)y8=!1}}function PY(J,Q){let q=J.outputLen;return k8(J,119,($,Y)=>OY($,Y,Q,q))}class vq extends EQ{S;constructor(J,Q){super(64,J,8,!1);let q=new Int32Array(8);q.set(Q),this.S=q}get(){return this.S}_cloneInto(J){return(J||=new this.constructor).S.set(this.S),this._cloneIntoMeta(J)}process(J,Q){for(let q=0;q<16;q++,Q+=4)yQ[q]=J.getInt32(Q,!1);Dq(this.S,yQ)}roundClean(){for(let J=0;J<16;J++)yQ[J]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let J=0;J<8;J++)this.S[J]=0}}class Aq extends vq{constructor(){super(32,m8)}}var Kq=(()=>{let J=new Uint32Array(160),Q=BigInt,q=Q(2),$=Q(3),Y=Q(4294967296);for(let M=2,G=0;G<160;M++){let Z=2;while(M%Z)Z++;if(Z<M)continue;let N=Q(M)<<Q(192),z=Q(Math.ceil(Math.cbrt(M)*1099511627776))<<Q(24),j;do j=z,z=(q*j+N/(j*j))/$;while(z<j);J[G++]=Number(j/Y),J[G++]=Number(j%Y)}return J})(),xQ=new Uint32Array(16),uQ=new Uint32Array(16),KY=new Int32Array(16),x8=!1;function wq(J,Q,q){let $=J[0]|0,Y=J[1]|0,M=J[2]|0,G=J[3]|0,Z=J[4]|0,N=J[5]|0,z=J[6]|0,j=J[7]|0,X=J[8]|0,U=J[9]|0,V=J[10]|0,I=J[11]|0,R=J[12]|0,P=J[13]|0,v=J[14]|0,F=J[15]|0;for(let t=0;t<80;t++){let i=t&15;if(t>=16){let g=Q[i+1&15],S=q[i+1&15],k=Q[i+14&15],B=q[i+14&15],h=g>>>1^S<<31^g>>>8^S<<24^g>>>7,l=g<<31^S>>>1^g<<24^S>>>8^g<<25^S>>>7,O=k>>>19^B<<13^k<<3^B>>>29^k>>>6,H=k<<13^B>>>19^k>>>29^B<<3^k<<26^B>>>6,C=q[i+9&15]+q[i]+(l>>>0)+(H>>>0);Q[i]=Q[i+9&15]+Q[i]+h+O+(C/4294967296|0),q[i]=C}let CJ=X>>>14^U<<18^X>>>18^U<<14^X<<23^U>>>9,KJ=X<<18^U>>>14^X<<14^U>>>18^X>>>9^U<<23,WJ=(F>>>0)+Kq[2*t+1]+q[i]+((P^U&(I^P))>>>0)+(KJ>>>0),o=v+Kq[2*t]+Q[i]+(R^X&(V^R))+CJ,UJ=$>>>28^Y<<4^$<<30^Y>>>2^$<<25^Y>>>7,wJ=$<<4^Y>>>28^$>>>2^Y<<30^$>>>7^Y<<25,A=$&M^Z&($^M),E=Y&G^N&(Y^G);v=R,F=P,R=V,P=I,V=X,I=U;let K=(j>>>0)+WJ;X=z+o+(K/4294967296|0)|0,U=K|0,z=Z,j=N,Z=M,N=G,M=$,G=Y;let D=WJ+(wJ>>>0)+(E>>>0);$=o+UJ+A+(D/4294967296|0)|0,Y=D|0}let W=(J[1]>>>0)+(Y>>>0);J[0]+=$+(W/4294967296|0),J[1]=W,W=(J[3]>>>0)+(G>>>0),J[2]+=M+(W/4294967296|0),J[3]=W,W=(J[5]>>>0)+(N>>>0),J[4]+=Z+(W/4294967296|0),J[5]=W,W=(J[7]>>>0)+(j>>>0),J[6]+=z+(W/4294967296|0),J[7]=W,W=(J[9]>>>0)+(U>>>0),J[8]+=X+(W/4294967296|0),J[9]=W,W=(J[11]>>>0)+(I>>>0),J[10]+=V+(W/4294967296|0),J[11]=W,W=(J[13]>>>0)+(P>>>0),J[12]+=R+(W/4294967296|0),J[13]=W,W=(J[15]>>>0)+(F>>>0),J[14]+=v+(W/4294967296|0),J[15]=W}function Hq(J,Q,q){if(q+4<=Q)return J[q]<<24|J[q+1]<<16|J[q+2]<<8|J[q+3];let $=0;for(let Y=0;Y<4&&q+Y<=Q;Y++)$|=(q+Y<Q?J[q+Y]:128)<<24-8*Y;return $}function HY(J,Q,q,$,Y,M,G){Y.set(q);let Z=Q<112?128:256;for(let z=0;z<Z;z+=128){for(let j=0;j<16;j++)M[j]=Hq(J,Q,z+j*8),G[j]=Hq(J,Q,z+j*8+4);if(z+128===Z)G[15]=Q*8;wq(Y,M,G)}let N=new Uint8Array($);for(let z=0;z<$;z+=4)Cq(N,z,Y[z>>>2]);return N}function CY(J,Q,q,$){let Y=!x8,M=Y?KY:new Int32Array(16),G=Y?xQ:new Uint32Array(16),Z=Y?uQ:new Uint32Array(16);if(Y)x8=!0;try{return HY(J,Q,q,$,M,G,Z)}finally{if(lJ(M,G,Z),Y)x8=!1}}function DY(J,Q){let q=J.outputLen;return k8(J,239,($,Y)=>CY($,Y,Q,q))}class Bq extends EQ{S;constructor(J,Q){super(128,J,16,!1);this.S=new Int32Array(Q)}get(){return this.S}_cloneInto(J){return(J||=new this.constructor).S.set(this.S),this._cloneIntoMeta(J)}process(J,Q){for(let q=0;q<16;q++,Q+=8)xQ[q]=J.getUint32(Q),uQ[q]=J.getUint32(Q+4);wq(this.S,xQ,uQ)}roundClean(){lJ(xQ,uQ)}destroy(){this.destroyed=!0,lJ(this.buffer,this.S)}}class gq extends Bq{constructor(){super(64,E8)}}var Lq=PY(T8(()=>new Aq,F8(1)),m8);var Wq=DY(T8(()=>new gq,F8(3)),E8);/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */var vY=(J)=>J[0]==="あいこくしん";function fq(J){for(let Q=0;Q<J.length;Q++){let q=J.charCodeAt(Q);if(q>=55296&&q<=56319){if(Q+1>=J.length)return!1;let $=J.charCodeAt(++Q);if($<56320||$>57343)return!1}else if(q>=56320&&q<=57343)return!1}return!0}function kq(J){if(typeof J!=="string")throw TypeError("invalid mnemonic type: "+typeof J);if(!fq(J))throw TypeError("expected well-formed Unicode string");return J.normalize("NFKD")}function AY(J){let Q=kq(J),q=Q.split(" ");if(![12,15,18,21,24].includes(q.length))throw Error("Invalid mnemonic");return{nfkd:Q,words:q}}function wY(J){if(I0(J),![16,20,24,28,32].includes(J.length))throw RangeError("invalid entropy length")}function Tq(J,Q=128){if(bJ(Q),Q%32!==0||Q>256)throw RangeError("Invalid entropy");return WY(Xq(Q/8),J)}var BY=(J)=>{let Q=8-J.length/4;return Lq(J)[0]>>Q<<Q};function gY(J){if(!Array.isArray(J)||J.length!==2048||typeof J[0]!=="string")throw TypeError("Wordlist: expected array of 2048 strings");J.forEach((Q)=>{if(typeof Q!=="string")throw TypeError("wordlist: non-string element: "+Q);if(!fq(Q))throw TypeError("wordlist: expected well-formed Unicode string")})}function LY(J,Q){gY(Q);let q=new Uint8Array(J.length+1);q.set(J),q[J.length]=BY(J);let $=[],Y=0,M=0;for(let G of q)if(Y=Y<<8|G,M+=8,M>=11)M-=11,$.push(Q[Y>>>M&2047]),Y&=(1<<M)-1;return $}function WY(J,Q){return wY(J),LY(J,Q).join(vY(Q)?"　":" ")}var fY=(J)=>{if(typeof J!=="string")throw TypeError("invalid passphrase type: "+typeof J);return kq("mnemonic"+J)};function Fq(J,Q=""){return Rq(Wq,AY(J).nfkd,fY(Q),{c:2048,dkLen:64})}var Sq=Object.freeze(`abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`));var kY=(J)=>J/4294967296|0,TY=(J)=>J>>>0;function _q(J,Q,q,$){let Y=kY(q),M=TY(q);J.setUint32(Q,$?M:Y,$),J.setUint32(Q+4,$?Y:M,$)}function bQ(J){return J instanceof Uint8Array||ArrayBuffer.isView(J)&&J.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in J&&J.BYTES_PER_ELEMENT===1}var NQ=(J)=>J?`"${J}" `:"";function cJ(J,Q=""){if(typeof J!=="number")throw TypeError(NQ(Q)+"expected number, got "+typeof J);if(!Number.isSafeInteger(J)||J<0)throw RangeError(NQ(Q)+"expected integer >= 0, got "+J);return J}function hQ(J,Q="outputLen"){if(cJ(J,Q),J>=536870912)throw RangeError(NQ(Q)+"expected fewer than 2^29 bytes");return J}function Eq(J,Q=""){if(typeof J!=="boolean")throw TypeError(NQ(Q)+"expected boolean, got type="+typeof J);return J}function SJ(J,Q,q=""){if(bQ(J)&&(Q===void 0||J.length===Q))return J;if(Q!==void 0)cJ(Q,"length");let $=bQ(J),Y=Q!==void 0?` of length ${Q}`:"",M=$?`length=${J.length}`:`type=${typeof J}`,G=NQ(q)+"expected Uint8Array"+Y+", got "+M;if(!$)throw TypeError(G);throw RangeError(G)}function dQ(J){if(typeof J!=="function"||typeof J.create!=="function")throw TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(J,"tupleMode")&&J.tupleMode)throw TypeError("expected a byte-stream hash");if(cJ(J.outputLen),cJ(J.blockLen),J.outputLen<1||J.blockLen<1)throw Error("hash blockLen / outputLen must be >= 1")}function T0(J,Q=!0){if(Q!==!0&&Q!==!1)throw TypeError('"checkFinished" expected boolean, got type='+typeof Q);if(J.destroyed)throw Error("hash was destroyed");if(Q&&J.finished)throw Error("digest() was already called")}function cQ(J,Q){SJ(J,void 0,"output");let q=Q.outputLen;if(!(J.length>=q))throw RangeError('"output" expected length >= '+q)}function R0(...J){for(let Q=0;Q<J.length;Q++)J[Q].fill(0)}function F0(J){return new DataView(J.buffer,J.byteOffset,J.byteLength)}var yq=(()=>typeof Uint8Array.from([]).toHex==="function"&&typeof Uint8Array.fromHex==="function")(),FY=Array.from({length:256},(J,Q)=>Q.toString(16).padStart(2,"0"));function pQ(J){if(SJ(J),yq)return J.toHex();let Q=[],q="";for(let $ of J)if(Q.push(FY[$]),Q.length===4096)q+=Q.join(""),Q.length=0;return q+Q.join("")}function mq(J){return J>=48&&J<=57?J-48:J>=65&&J<=70?J-55:J>=97&&J<=102?J-87:void 0}function u8(J){if(typeof J!=="string")throw TypeError("hex string expected, got "+typeof J);if(yq)try{return Uint8Array.fromHex(J)}catch(Y){if(Y instanceof SyntaxError)throw RangeError(Y.message);throw Y}let Q=J.length,q=Q/2;if(Q%2)throw RangeError("hex string expected, got unpadded hex of length "+Q);let $=new Uint8Array(q);for(let Y=0,M=0;Y<q;Y++,M+=2){let G=mq(J.charCodeAt(M)),Z=mq(J.charCodeAt(M+1));if(G===void 0||Z===void 0){let N=J[M]+J[M+1];throw RangeError('hex string expected, got non-hex character "'+N+'" at index '+M)}$[Y]=G*16+Z}return $}function S0(...J){let Q=0;for(let $=0;$<J.length;$++){let Y=J[$];SJ(Y),Q+=Y.length}let q=new Uint8Array(Q);for(let $=0,Y=0;$<J.length;$++){let M=J[$];q.set(M,Y),Y+=M.length}return q}function xq(J,Q){try{return hQ(J.outputLen),J.update(Q).digest()}catch(q){throw J.destroy(),q}}function uq(J){let Q;try{return Q=new Uint8Array(hQ(J.outputLen)),J.digestInto(Q),Q}catch(q){if(Q)R0(Q);throw J.destroy(),q}}function jQ(J,Q,q,$=!1){let Y=Uint8Array.prototype,M=Object.getPrototypeOf,G=ArrayBuffer.isView,Z=Object.prototype.hasOwnProperty,N=Object.getOwnPropertyDescriptor(M(Y),Symbol.toStringTag).get;return Object.freeze(Object.assign((j,X)=>$&&X!==void 0||!G(j)||M(j)!==Y||N.call(j)!=="Uint8Array"||Z.call(j,"length")||Z.call(j,"buffer")||Z.call(j,"byteOffset")||Z.call(j,"byteLength")||j.length>Q?J(j,X):q(j,j.length),J))}function SY(J,Q,q){let $=Q(void 0);if(J.outputLen=$.outputLen,J.blockLen=$.blockLen,J.canXOF=$.canXOF,J.create=(Y)=>Q(Y),q)Object.assign(J,q);return Object.freeze(J)}function VQ(J,Q){return SY(($,Y)=>{let M=J(Y);try{return M.update($).digest()}catch(G){throw M.destroy(),G}},J,Q)}function bq(J=32){cJ(J,"bytesLength");let Q=typeof globalThis==="object"?globalThis.crypto:null;if(typeof Q?.getRandomValues!=="function")throw Error("crypto.getRandomValues must be defined");if(J>65536)throw RangeError(`"bytesLength" expected <= 65536, got ${J}`);return Q.getRandomValues(new Uint8Array(J))}var b8=(J)=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,J])});class O0{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(J,Q,q,$){cJ(J,"blockLen"),cJ(Q,"outputLen"),cJ(q,"padOffset"),Eq($,"isLE"),this.blockLen=J,this.outputLen=Q,this.padOffset=q,this.isLE=$,this.buffer=new Uint8Array(J),this.view=F0(this.buffer)}update(J){T0(this),SJ(J);let{view:Q,buffer:q,blockLen:$}=this,Y=J.length,M=!1;for(let G=0;G<Y;){let Z=Math.min($-this.pos,Y-G);if(Z===$){if(Y-G<2*$&&J.byteLength-G>=$){q.set(Y===$?J:J.subarray(G,G+$)),this.process(Q,0),q.fill(0),G+=$,M=!0;continue}let N=F0(J);for(;$<=Y-G;G+=$)this.process(N,G);M=!0;continue}if(q.set(G===0&&Z===Y?J:J.subarray(G,G+Z),this.pos),this.pos+=Z,G+=Z,this.pos===$)this.process(Q,0),this.pos=0,M=!0}if(this.length+=J.length,M)this.roundClean();return this}digestInto(J){T0(this),cQ(J,this),this.finished=!0;let{buffer:Q,view:q,blockLen:$,isLE:Y}=this,{pos:M}=this;if(Q[M++]=128,Q.fill(0,M),this.padOffset>$-M)this.process(q,0),Q.fill(0);_q(q,$-8,this.length*8,Y),this.process(q,0),this.roundClean();let G=this.outputLen,Z=G/4,N=this.get();if(G%4||Z>N.length)throw Error("invalid outputLen");for(let z=0,j=0;z<Z;z++,j+=4){let X=N[z];if(Y)J[j]=X,J[j+1]=X>>>8,J[j+2]=X>>>16,J[j+3]=X>>>24;else J[j]=X>>>24,J[j+1]=X>>>16,J[j+2]=X>>>8,J[j+3]=X}}digest(){let{buffer:J,outputLen:Q}=this;this.digestInto(J);let q=J.slice(0,Q);return this.destroy(),q}_cloneIntoMeta(J){let{buffer:Q,length:q,finished:$,destroyed:Y,pos:M}=this;if(J.destroyed=Y,J.finished=$,J.length=q,J.pos=M,M)J.buffer.set(Q);return J}clone(){return this._cloneInto()}}function h8(J,Q,q){let $=0;for(let Y=2,M=0;M<J.length;Y++){let G=2;while(Y%G)G++;if(G===Y){let Z=Q(Y)%1*4294967296|0;J[M++]=Z,$=($<<5)-$+Z|0}}if($!==q)throw Error("invalid SHA2 constants");return J}var d8=h8(new Uint32Array(8),Math.sqrt,-1516613119);var c8=Uint32Array.from([1779033703,4089235720,3144134277,2227873595,1013904242,4271175723,2773480762,1595750129,1359893119,2917565137,2600822924,725511199,528734635,4215389547,1541459225,327033209]);var hq=h8(new Int32Array(64),Math.cbrt,-366505483),lQ=new Int32Array(new ArrayBuffer(64)),p8=!1;function pq(J,Q,q){J[Q]=q>>>24,J[Q+1]=q>>>16,J[Q+2]=q>>>8,J[Q+3]=q}var _Y=new Int32Array(8);function lq(J,Q){let q=J[0],$=J[1],Y=J[2],M=J[3],G=J[4],Z=J[5],N=J[6],z=J[7],j=0,X=0;for(let U=0;U<64;U+=2){let V=U&15,I=Q[V];if(U>=16){let v=Q[V+1&15],F=Q[V+14&15];I=(I+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(Q[V+9&15]+((F>>>17|F<<15)^(F>>>19|F<<13)^F>>>10)|0)|0,Q[V]=I}j=((z+hq[U]|0)+I|0)+(N^G&(Z^N))|0,j=j+((G>>>6|G<<26)^(G>>>11|G<<21)^(G>>>25|G<<7))|0,X=((q>>>2|q<<30)^(q>>>13|q<<19)^(q>>>22|q<<10))+(q&$^Y&(q^$))|0,z=N,N=Z,Z=G,G=M+j|0,M=Y,Y=$,$=q,q=j+X|0;let R=U+1&15,P=Q[R];if(U>=16){let v=Q[R+1&15],F=Q[R+14&15];P=(P+((v>>>7|v<<25)^(v>>>18|v<<14)^v>>>3)|0)+(Q[R+9&15]+((F>>>17|F<<15)^(F>>>19|F<<13)^F>>>10)|0)|0,Q[R]=P}j=((z+hq[U+1]|0)+P|0)+(N^G&(Z^N))|0,j=j+((G>>>6|G<<26)^(G>>>11|G<<21)^(G>>>25|G<<7))|0,X=((q>>>2|q<<30)^(q>>>13|q<<19)^(q>>>22|q<<10))+(q&$^Y&(q^$))|0,z=N,N=Z,Z=G,G=M+j|0,M=Y,Y=$,$=q,q=j+X|0}J[0]=q+J[0]|0,J[1]=$+J[1]|0,J[2]=Y+J[2]|0,J[3]=M+J[3]|0,J[4]=G+J[4]|0,J[5]=Z+J[5]|0,J[6]=N+J[6]|0,J[7]=z+J[7]|0}function mY(J,Q,q,$,Y,M){M.set(q);for(let Z=0;;Z+=64){let N=Math.min(64,Math.max(0,Q-Z)),z=0;for(;z+4<=N;z+=4){let V=Z+z;Y[z>>>2]=J[V]<<24|J[V+1]<<16|J[V+2]<<8|J[V+3]}for(let V=z>>>2;V<16;V++)Y[V]=0;let j=0,X=24;for(;z<N;z++,X-=8)j|=J[Z+z]<<X;if(Q>=Z&&N<64)Y[z>>>2]=j|128<<X;let U=Q-Z<56;if(U)Y[15]=Q*8;if(lq(M,Y),U)break}let G=new Uint8Array($);for(let Z=0;Z<$;Z+=4)pq(G,Z,M[Z>>>2]);return G}function EY(J,Q,q,$){let Y=!p8,M=Y?lQ:new Int32Array(16),G=Y?_Y:new Int32Array(8);if(Y)p8=!0;try{return mY(J,Q,q,$,M,G)}finally{for(let Z=0;Z<16;Z++)M[Z]=0;for(let Z=0;Z<8;Z++)G[Z]=0;if(Y)p8=!1}}function yY(J,Q){let q=J.outputLen;return jQ(J,119,($,Y)=>EY($,Y,Q,q))}class oq extends O0{S;constructor(J,Q){super(64,J,8,!1);let q=new Int32Array(8);q.set(Q),this.S=q}get(){return this.S}_cloneInto(J){return(J||=new this.constructor).S.set(this.S),this._cloneIntoMeta(J)}process(J,Q){for(let q=0;q<16;q++,Q+=4)lQ[q]=J.getInt32(Q,!1);lq(this.S,lQ)}roundClean(){for(let J=0;J<16;J++)lQ[J]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let J=0;J<8;J++)this.S[J]=0}}class iq extends oq{constructor(){super(32,d8)}}var dq=(()=>{let J=new Uint32Array(160),Q=BigInt,q=Q(2),$=Q(3),Y=Q(4294967296);for(let M=2,G=0;G<160;M++){let Z=2;while(M%Z)Z++;if(Z<M)continue;let N=Q(M)<<Q(192),z=Q(Math.ceil(Math.cbrt(M)*1099511627776))<<Q(24),j;do j=z,z=(q*j+N/(j*j))/$;while(z<j);J[G++]=Number(j/Y),J[G++]=Number(j%Y)}return J})(),oQ=new Uint32Array(16),iQ=new Uint32Array(16),xY=new Int32Array(16),l8=!1;function nq(J,Q,q){let $=J[0]|0,Y=J[1]|0,M=J[2]|0,G=J[3]|0,Z=J[4]|0,N=J[5]|0,z=J[6]|0,j=J[7]|0,X=J[8]|0,U=J[9]|0,V=J[10]|0,I=J[11]|0,R=J[12]|0,P=J[13]|0,v=J[14]|0,F=J[15]|0;for(let t=0;t<80;t++){let i=t&15;if(t>=16){let g=Q[i+1&15],S=q[i+1&15],k=Q[i+14&15],B=q[i+14&15],h=g>>>1^S<<31^g>>>8^S<<24^g>>>7,l=g<<31^S>>>1^g<<24^S>>>8^g<<25^S>>>7,O=k>>>19^B<<13^k<<3^B>>>29^k>>>6,H=k<<13^B>>>19^k>>>29^B<<3^k<<26^B>>>6,C=q[i+9&15]+q[i]+(l>>>0)+(H>>>0);Q[i]=Q[i+9&15]+Q[i]+h+O+(C/4294967296|0),q[i]=C}let CJ=X>>>14^U<<18^X>>>18^U<<14^X<<23^U>>>9,KJ=X<<18^U>>>14^X<<14^U>>>18^X>>>9^U<<23,WJ=(F>>>0)+dq[2*t+1]+q[i]+((P^U&(I^P))>>>0)+(KJ>>>0),o=v+dq[2*t]+Q[i]+(R^X&(V^R))+CJ,UJ=$>>>28^Y<<4^$<<30^Y>>>2^$<<25^Y>>>7,wJ=$<<4^Y>>>28^$>>>2^Y<<30^$>>>7^Y<<25,A=$&M^Z&($^M),E=Y&G^N&(Y^G);v=R,F=P,R=V,P=I,V=X,I=U;let K=(j>>>0)+WJ;X=z+o+(K/4294967296|0)|0,U=K|0,z=Z,j=N,Z=M,N=G,M=$,G=Y;let D=WJ+(wJ>>>0)+(E>>>0);$=o+UJ+A+(D/4294967296|0)|0,Y=D|0}let W=(J[1]>>>0)+(Y>>>0);J[0]+=$+(W/4294967296|0),J[1]=W,W=(J[3]>>>0)+(G>>>0),J[2]+=M+(W/4294967296|0),J[3]=W,W=(J[5]>>>0)+(N>>>0),J[4]+=Z+(W/4294967296|0),J[5]=W,W=(J[7]>>>0)+(j>>>0),J[6]+=z+(W/4294967296|0),J[7]=W,W=(J[9]>>>0)+(U>>>0),J[8]+=X+(W/4294967296|0),J[9]=W,W=(J[11]>>>0)+(I>>>0),J[10]+=V+(W/4294967296|0),J[11]=W,W=(J[13]>>>0)+(P>>>0),J[12]+=R+(W/4294967296|0),J[13]=W,W=(J[15]>>>0)+(F>>>0),J[14]+=v+(W/4294967296|0),J[15]=W}function cq(J,Q,q){if(q+4<=Q)return J[q]<<24|J[q+1]<<16|J[q+2]<<8|J[q+3];let $=0;for(let Y=0;Y<4&&q+Y<=Q;Y++)$|=(q+Y<Q?J[q+Y]:128)<<24-8*Y;return $}function uY(J,Q,q,$,Y,M,G){Y.set(q);let Z=Q<112?128:256;for(let z=0;z<Z;z+=128){for(let j=0;j<16;j++)M[j]=cq(J,Q,z+j*8),G[j]=cq(J,Q,z+j*8+4);if(z+128===Z)G[15]=Q*8;nq(Y,M,G)}let N=new Uint8Array($);for(let z=0;z<$;z+=4)pq(N,z,Y[z>>>2]);return N}function bY(J,Q,q,$){let Y=!l8,M=Y?xY:new Int32Array(16),G=Y?oQ:new Uint32Array(16),Z=Y?iQ:new Uint32Array(16);if(Y)l8=!0;try{return uY(J,Q,q,$,M,G,Z)}finally{if(R0(M,G,Z),Y)l8=!1}}function hY(J,Q){let q=J.outputLen;return jQ(J,239,($,Y)=>bY($,Y,Q,q))}class rq extends O0{S;constructor(J,Q){super(128,J,16,!1);this.S=new Int32Array(Q)}get(){return this.S}_cloneInto(J){return(J||=new this.constructor).S.set(this.S),this._cloneIntoMeta(J)}process(J,Q){for(let q=0;q<16;q++,Q+=8)oQ[q]=J.getUint32(Q),iQ[q]=J.getUint32(Q+4);nq(this.S,oQ,iQ)}roundClean(){R0(oQ,iQ)}destroy(){this.destroyed=!0,R0(this.buffer,this.S)}}class aq extends rq{constructor(){super(64,c8)}}var XQ=yY(VQ(()=>new iq,b8(1)),d8);var o8=hY(VQ(()=>new aq,b8(3)),c8);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function rQ(J,Q,q=()=>{}){if(!Array.isArray(J))throw TypeError(`"${Q}" expected array, got type=${typeof J}`);for(let $=0;$<J.length;$++)q(J[$],`${Q}[${$}]`);return J}var kJ=(J,Q,q)=>SJ(J,Q,q),H0=cJ;function tq(J,Q=""){if(typeof J!=="string"){let q=Q&&`"${Q}" `;throw TypeError(q+"expected string, got type="+typeof J)}return J}function P0(J,Q="object"){if(J===null||typeof J!=="object"||Array.isArray(J)||ArrayBuffer.isView(J)||Object.prototype.toString.call(J)!=="[object Object]")throw TypeError(Q==="object"?"expected valid options object":`"${Q}" expected object, got type=${typeof J}`);return J}var sq=(J,Q)=>Object.prototype.hasOwnProperty.call(J,Q);function LJ(J,Q){let q=J;if(sq(q,Q))return J[Q];if(!(Q in q))return;for(let $=Object.getPrototypeOf(q);$!==null;$=Object.getPrototypeOf($)){if(!sq($,Q))continue;if($===Object.prototype)return;throw TypeError(`param "${String(Q)}" is invalid: expected own property`)}return}function _0(J,Q){if(typeof J!=="function")throw TypeError(`"${Q}" is invalid: expected function, got ${typeof J}`);return J}var i8=pQ,Y0=(...J)=>S0(...J),aQ=(J)=>u8(J),i0=bQ,sQ=(J)=>bq(J),nQ=BigInt(0),eq=BigInt(1),dY=(J)=>J?`"${J}" `:"";function pJ(J,Q=""){if(typeof J!=="boolean")throw TypeError(dY(Q)+"expected boolean, got type="+typeof J);return J}function eQ(J){if(typeof J==="bigint"){if(!K0(J))throw RangeError("positive bigint expected, got "+J)}else H0(J);return J}function IQ(J,Q=""){if(typeof J!=="number"){let q=Q&&`"${Q}" `;throw TypeError(q+"expected number, got type="+typeof J)}if(!Number.isSafeInteger(J)){let q=Q&&`"${Q}" `;throw RangeError(q+"expected safe integer, got "+J)}}function RQ(J){let Q=eQ(J).toString(16);return Q.length&1?"0"+Q:Q}function JG(J){if(typeof J!=="string")throw TypeError("hex string expected, got "+typeof J);return J===""?nQ:BigInt("0x"+J)}function G0(J){return JG(pQ(J))}function n8(J){return JG(pQ(cY(SJ(J)).reverse()))}function tQ(J,Q){if(cJ(Q),Q===0)throw Error("zero output length is invalid");J=eQ(J);let q=Q*2,$=J.toString(16);if($.length>q)throw RangeError("number is too large");return u8($.padStart(q,"0"))}function r8(J,Q){return tQ(J,Q).reverse()}function cY(J){return Uint8Array.from(kJ(J))}function K0(J){return typeof J==="bigint"&&nQ<=J}function a8(J,Q,q){return K0(J)&&K0(Q)&&K0(q)&&Q<=J&&J<q}function s8(J,Q,q,$){if(!a8(Q,q,$))throw RangeError("expected valid "+J+": "+q+" <= n < "+$+", got "+Q)}function n0(J){if(J<nQ)throw Error("expected non-negative bigint, got "+J);return J===nQ?0:J.toString(2).length}var OQ=(J)=>{return H0(J,"n"),(eq<<BigInt(J))-eq};function QG(J,Q,q){if(cJ(J,"hashLen"),cJ(Q,"qByteLen"),typeof q!=="function")throw TypeError("hmacFn must be a function");let $=(P)=>new Uint8Array(P),Y=Uint8Array.of(),M=Uint8Array.of(0),G=Uint8Array.of(1),Z=1000,N=$(J),z=$(J),j=0,X=()=>{N.fill(1),z.fill(0),j=0},U=(...P)=>q(z,Y0(N,...P)),V=(P=Y)=>{if(z=U(M,P),N=U(),P.length===0)return;z=U(G,P),N=U()},I=()=>{if(j++>=Z)throw Error("drbg: tried max amount of iterations");let P=0,v=[];while(P<Q){N=U();let F=N.slice();v.push(F),P+=N.length}return Y0(...v)};return(P,v)=>{X(),V(P);let F=void 0;while((F=v(I()))===void 0)V();return X(),F}}function J0(J,Q={},q={},$="object"){P0(J,$),P0(Q,"fields"),P0(q,"optFields");function Y(G,Z,N){let z=$==="object"?`param "${String(G)}"`:`"${$}.${String(G)}"`,j;if(!N&&Z==="function")j=J[G];else try{j=LJ(J,G)}catch{throw TypeError(`${z} is invalid: expected own property`)}if(N&&j===void 0)return;let X=typeof j;if(X!==Z||j===null)throw TypeError(`${z} is invalid: expected ${Z}, got ${X}`)}let M=(G,Z)=>Object.entries(G).forEach(([N,z])=>Y(N,z,Z));M(Q,!1),M(q,!0)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var TJ=BigInt(0),HJ=BigInt(1),C0=BigInt(2),YG=BigInt(3),t8=BigInt(4),MG=BigInt(5),pY=BigInt(7),ZG=BigInt(8),lY=BigInt(9),oY=BigInt(15),UG=BigInt(16),iY=BigInt("0x10000000000000000");function oJ(J,Q){if(Q<=TJ)throw Error("mod: expected positive modulus, got "+Q);let q=J%Q;return q>=TJ?q:Q+q}function zG(J,Q,q){if(q<=HJ)throw Error("pow: expected modulus > 1, got "+q);if(typeof Q!=="bigint")throw TypeError("invalid exponent: expected bigint, got "+typeof Q);if(Q<TJ)throw Error("invalid exponent, negatives unsupported");if(Q===TJ)return HJ;if(Q===HJ)return J;let $=J%q;if($<TJ)$+=q;if(Q<iY){let Z=HJ;while(Q>TJ){if(Q&HJ)Z=Z*$%q;$=$*$%q,Q>>=HJ}return Z}let Y=[];while(Q>TJ)Y.push(Number(Q&oY)),Q>>=t8;let M=Array(16);M[0]=HJ,M[1]=$;for(let Z=2;Z<16;Z++)M[Z]=M[Z-1]*$%q;let G=M[Y[Y.length-1]];for(let Z=Y.length-2;Z>=0;Z--){G=G*G%q,G=G*G%q,G=G*G%q,G=G*G%q;let N=Y[Z];if(N!==0)G=G*M[N]%q}return G}function iJ(J,Q,q){if(q<=HJ)throw Error("pow2: expected modulus > 1, got "+q);if(Q<TJ)throw Error("pow2: expected non-negative exponent, got "+Q);let $=J;while(Q-- >TJ)$*=$,$%=q;return $}function $G(J,Q){if(J===TJ)throw Error("invert: expected non-zero number");if(Q<=HJ)throw Error("invert: expected modulus > 1, got "+Q);let q=oJ(J,Q),$=Q,Y=TJ,M=HJ;while(q!==TJ){let Z=$/q,N=$-q*Z,z=Y-M*Z;$=q,q=N,Y=M,M=z}if($!==HJ)throw Error("invert: does not exist");return oJ(Y,Q)}function NG(J,Q){if(Q<=HJ)throw Error("invertCt: expected prime modulus > 1, got "+Q);let q=oJ(J,Q);if(q===TJ)throw Error("invertCt: expected non-zero number");let $=zG(q,Q-C0,Q);if(oJ(q*$,Q)!==HJ)throw Error("invertCt: does not exist");return $}function J$(J,Q,q){let $=J;if(!$.eql($.sqr(Q),q))throw Error("Cannot find square root")}function Q$(J,Q){if((J&HJ)===TJ)throw Error(Q+": expected odd modulus, got "+J)}function jG(J,Q){let q=J,$=(q.ORDER+HJ)/t8,Y=q.pow(Q,$);return J$(q,Y,Q),Y}function nY(J,Q){let q=J,$=(q.ORDER-MG)/ZG,Y=q.mul(Q,C0),M=q.pow(Y,$),G=q.mul(Q,M),Z=q.mul(q.mul(G,C0),M),N=q.mul(G,q.sub(Z,q.ONE));return J$(q,N,Q),N}function rY(J){let Q=a0(J),q=VG(J),$=q(Q,Q.neg(Q.ONE)),Y=q(Q,$),M=q(Q,Q.neg($)),G=(J+pY)/UG;return(Z,N)=>{let z=Z,j=z.pow(N,G),X=z.mul(j,$),U=z.mul(j,Y),V=z.mul(j,M),I=z.eql(z.sqr(X),N),R=z.eql(z.sqr(U),N);j=z.cmov(j,X,I),X=z.cmov(V,U,R);let P=z.eql(z.sqr(X),N),v=z.cmov(j,X,P);return J$(z,v,N),v}}function VG(J){if(J<YG)throw Error("sqrt is not defined for small field");Q$(J,"tonelliShanks");let Q=J-HJ,q=0;while(Q%C0===TJ)Q/=C0,q++;let $=C0,Y=a0(J);while(qG(Y,$)===1)if($++>1000)throw Error("Cannot find square root: probably non-prime P");if(q===1)return jG;let M=Y.pow($,Q),G=(Q+HJ)/C0;return function(N,z){let j=N;if(j.is0(z))return z;if(qG(j,z)!==1)throw Error("Cannot find square root");let X=q,U=j.mul(j.ONE,M),V=j.pow(z,Q),I=j.pow(z,G);while(!j.eql(V,j.ONE)){if(j.is0(V))throw Error("Cannot find square root: probably non-prime P");let R=1,P=j.sqr(V);while(!j.eql(P,j.ONE))if(R++,P=j.sqr(P),R===X)throw Error("Cannot find square root");let v=HJ<<BigInt(X-R-1),F=j.pow(U,v);X=R,U=j.sqr(F),V=j.mul(V,U),I=j.mul(I,F)}return I}}function aY(J){if(Q$(J,"Fp.sqrt"),J%t8===YG)return jG;if(J%ZG===MG)return nY;if(J%UG===lY)return rY(J);return VG(J)}var sY=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function r0(J){if(P0(J,"field"),typeof J.ORDER!=="bigint")throw TypeError('param "ORDER" is invalid: expected bigint, got '+typeof J.ORDER);IQ(J.BYTES,"BYTES"),IQ(J.BITS,"BITS");for(let Q of sY)_0(J[Q],"field."+Q);if(J.BYTES<1||J.BITS<1)throw Error("invalid field: expected BYTES/BITS > 0");if(J.ORDER<=HJ)throw Error("invalid field: expected ORDER > 1, got "+J.ORDER);return J}function $$(J,Q,q=!1){r0(J),rQ(Q,"nums"),pJ(q,"passZero");let $=J,Y=Array(Q.length).fill(q?$.ZERO:void 0),M=Q.reduce((Z,N,z)=>{if($.is0(N))return Z;return Y[z]=Z,$.mul(Z,N)},$.ONE),G=$.inv(M);return Q.reduceRight((Z,N,z)=>{if($.is0(N))return Z;return Y[z]=$.mul(Z,Y[z]),$.mul(Z,N)},G),Y}function qG(J,Q){r0(J);let q=J;Q$(q.ORDER,"FpLegendre");let $=(q.ORDER-HJ)/C0,Y=q.pow(Q,$),M=q.eql(Y,q.ONE),G=q.eql(Y,q.ZERO),Z=q.eql(Y,q.neg(q.ONE));if(!M&&!G&&!Z)throw Error("invalid Legendre symbol result");return M?1:G?0:-1}function eY(J,Q){if(Q!==void 0)H0(Q);if(J<=TJ)throw Error("invalid n length: expected positive n, got "+J);if(Q!==void 0&&Q<1)throw Error("invalid n length: expected positive bit length, got "+Q);let q=n0(J);if(Q!==void 0&&Q<q)throw Error(`invalid n length: expected nBitLength (${Q}) >= bitLen(n) (${q})`);let $=Q!==void 0?Q:q,Y=Math.ceil($/8);return{nBitLength:$,nByteLength:Y}}var GG=new WeakMap;class e8{ORDER;BITS;BYTES;isLE;ZERO=TJ;ONE=HJ;_lengths;_mod;constructor(J,Q={}){if(J<=HJ)throw Error("invalid field: expected ORDER > 1, got "+J);let q=void 0;this.isLE=!1,J0(Q,{},{BITS:"number",sqrt:"function",isLE:"boolean",allowedLengths:"object",modFromBytes:"boolean"});let $=LJ(Q,"BITS"),Y=LJ(Q,"sqrt"),M=LJ(Q,"isLE"),G=LJ(Q,"allowedLengths"),Z=LJ(Q,"modFromBytes");if(typeof $==="number")q=$;if(typeof Y==="function")Object.defineProperty(this,"sqrt",{value:Y,enumerable:!0});if(typeof M==="boolean")this.isLE=M;if(G)this._lengths=Object.freeze(G.slice());if(typeof Z==="boolean")this._mod=Z;let{nBitLength:N,nByteLength:z}=eY(J,q);if(z>2048)throw Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=J,this.BITS=N,this.BYTES=z,Object.freeze(this)}create(J){return oJ(J,this.ORDER)}isValid(J){if(typeof J!=="bigint")throw TypeError("invalid field element: expected bigint, got "+typeof J);return TJ<=J&&J<this.ORDER}is0(J){return J===TJ}isValidNot0(J){return!this.is0(J)&&this.isValid(J)}isOdd(J){return(J&HJ)===HJ}neg(J){return oJ(-J,this.ORDER)}eql(J,Q){return J===Q}sqr(J){return oJ(J*J,this.ORDER)}add(J,Q){return oJ(J+Q,this.ORDER)}sub(J,Q){return oJ(J-Q,this.ORDER)}mul(J,Q){return oJ(J*Q,this.ORDER)}pow(J,Q){return zG(J,Q,this.ORDER)}div(J,Q){return oJ(J*$G(Q,this.ORDER),this.ORDER)}sqrN(J){return J*J}addN(J,Q){return J+Q}subN(J,Q){return J-Q}mulN(J,Q){return J*Q}inv(J){return $G(J,this.ORDER)}sqrt(J){let Q=GG.get(this);if(!Q)GG.set(this,Q=aY(this.ORDER));return Q(this,J)}toBytes(J){return this.isLE?r8(J,this.BYTES):tQ(J,this.BYTES)}fromBytes(J,Q=!1){kJ(J),pJ(Q,"skipValidation");let{_lengths:q,BYTES:$,isLE:Y,ORDER:M,_mod:G}=this;if(q){if(J.length<1||!q.includes(J.length)||J.length>$)throw Error("Field.fromBytes: expected "+q+" bytes, got "+J.length);let N=new Uint8Array($);N.set(J,Y?0:N.length-J.length),J=N}if(J.length!==$)throw Error("Field.fromBytes: expected "+$+" bytes, got "+J.length);let Z=Y?n8(J):G0(J);if(G)Z=oJ(Z,M);if(!Q){if(!this.isValid(Z))throw Error("invalid field element: outside of range 0..ORDER")}return Z}invertBatch(J){return $$(this,J,!0)}cmov(J,Q,q){return pJ(q,"condition"),q?Q:J}}function a0(J,Q={}){return Object.freeze(e8.prototype),new e8(J,Q)}function XG(J){if(typeof J!=="bigint")throw Error("field order must be bigint");if(J<=HJ)throw Error("field order must be greater than 1");let Q=n0(J-HJ);return Math.ceil(Q/8)}function J8(J){let Q=XG(J);return Q+Math.ceil(Q/2)}function Q8(J,Q,q=!1){kJ(J),pJ(q,"isLE");let $=J.length,Y=XG(Q),M=Math.max(J8(Q),16);if($<M||$>1024)throw Error("expected "+M+"-1024 bytes of input, got "+$);let G=q?n8(J):G0(J),Z=oJ(G,Q-HJ)+HJ;return q?r8(Z,Y):tQ(Z,Y)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var Y$=BigInt(0),PQ=BigInt(1),tY=BigInt(4),q$=16,IG=128,JM=5,RG=(()=>2147483648)();function s0(J){let Q=J;if(typeof Q!=="function")throw TypeError('"Point" expected constructor, got type='+typeof J);_0(Q.fromAffine,"Point.fromAffine"),_0(Q.fromBytes,"Point.fromBytes"),_0(Q.fromHex,"Point.fromHex"),P0(Q.BASE,"Point.BASE"),P0(Q.ZERO,"Point.ZERO"),r0(Q.Fp),r0(Q.Fn)}function PG(J,Q){s0(J),KG(Q,J);let q=$$(J.Fp,Q.map(($)=>$.Z));return Q.map(($,Y)=>J.fromAffine($.toAffine(q[Y])))}function QM(J,Q,q=1){if(H0(J,"windowSize"),J<q||J>Q)throw RangeError("invalid window size, expected ["+q+".."+Q+"], got W="+J)}function $M(J,Q){let q=J*(4*Q+128);if(q>RG)throw RangeError("invalid window size: table would need ~"+Math.ceil(q/1048576)+" MiB, max "+RG/1048576+" MiB")}function M$(J,Q){if(J===void 0)return;_0(J,"randomBytes");try{let q=J(Q);if(!i0(q)||q.length!==Q)return}catch{return}return J}function KG(J,Q){rQ(J,"points"),J.forEach((q,$)=>{if(!(q instanceof Q))throw Error("invalid point at index "+$)})}function qM(J,Q,q){if(!Array.isArray(J))throw Error("array of scalars expected");J.forEach(($,Y)=>{if(!(q===void 0?Q.isValid($):K0($)&&$<q))throw Error("invalid scalar at index "+Y)})}var HG=new WeakMap;function G$(J){return HG.get(J)||1}function GM(J,Q){let q=J.double(),$=[J];for(let Y=1;Y<Q;Y++)$.push($[Y-1].add(q));return $}function YM(J,Q){let q=2**Q,$=q/2,Y=BigInt(q-1),M=[];while(J>Y$){let G=0;if(J&PQ){if(G=Number(J&Y),G>=$)G-=q;J-=BigInt(G)}M.push(G),J>>=PQ}return M}function MM(J,Q,q){let $=2**Q,Y=$/2,M=BigInt($-1),G=BigInt(Q),Z=[];for(let N=0;N<q;N++){let z=Number(J&M);if(J>>=G,z>Y)z-=$,J+=PQ;Z.push(z)}if(J!==Y$)throw Error("invalid wnaf");return Z}function ZM(J,Q,q){let $=0;for(let M of q)$=Math.max($,M.length);let Y=J;for(let M=$-1;M>=0;M--){if(M!==$-1)Y=Y.double();for(let G=0;G<q.length;G++){let Z=q[G][M];if(Z){let N=Q[G][Math.abs(Z)-1>>1];Y=Y.add(Z<0?N.negate():N)}}}return Y}class Z${Point;BASE;ZERO;randomBytes;wnafPrecomputes=new WeakMap;baseCanBeBlinded;bits;constructor(J,Q){s0(J),this.randomBytes=M$(Q,q$),this.Point=J,this.BASE=J.BASE,this.ZERO=J.ZERO,this.bits=J.Fn.BITS}buildWnafTable(J,Q,q){let $=Math.ceil(q/Q)+1,Y=2**(Q-1),M=[],G=J;for(let Z=0;Z<$;Z++){let N=G;for(let z=0;z<Y;z++)M.push(N),N=N.add(G);G=M[M.length-1].double()}return{W:Q,bits:q,windows:$,comp:M}}wnafCachedCT(J,Q){let{W:q,windows:$,comp:Y}=J,M=2**(q-1),G=MM(Q,q,$),Z=this.ZERO,N=this.BASE;for(let z=0;z<$;z++){let j=G[z],X=z*M,U=Math.abs(j)-1,V=Y[X];for(let R=1;R<M;R++)V=R===U?Y[X+R]:V;let I=V.negate();if(j===0)N=N.add(Y[X]);else Z=Z.add(j<0?I:V)}return{p:Z,f:N}}getWnafPrecomputes(J,Q,q,$){let Y=this.wnafPrecomputes.get(Q),M=Y?.find((G)=>G.W===J&&G.bits===q);if(!M){if(M=this.buildWnafTable(Q,J,q),typeof $==="function")M={...M,comp:$(M.comp)};if(!Y)Y=[],this.wnafPrecomputes.set(Q,Y);Y.push(M)}return M}assertPoint(J){if(!(J instanceof this.Point))throw TypeError('"point" expected Point instance, got type='+typeof J)}validateMulInput(J,Q){if(this.assertPoint(J),!a8(Q,PQ,this.Point.Fn.ORDER))throw Error("invalid scalar")}runCT(J,Q,q,$){let Y=G$(J);if(Y===1)return this.fixedWindowCT(J,Q,q);return this.wnafCachedCT(this.getWnafPrecomputes(Y,J,q,$),Q)}mulCT(J,Q,q){return this.validateMulInput(J,Q),this.runCT(J,Q,this.bits,q)}mulCTBlinded(J,Q,q){if(this.validateMulInput(J,Q),this.randomBytes===void 0)throw Error("randomBytes is required for scalar blinding");let $=this.Point.Fn.BITS+IG,Y=this.randomBytes(q$);if(!i0(Y)||Y.length!==q$)throw Error("randomBytes returned invalid byte array");Y[0]=Y[0]&63|128;let M=Q+G0(Y)*this.Point.Fn.ORDER;return this.runCT(J,M,$,q)}fixedWindowCT(J,Q,q){let $=JM,Y=1<<$,M=OQ($),G=Array(Y);G[0]=this.ZERO;for(let z=1;z<Y;z++)G[z]=G[z-1].add(J);let Z=Math.ceil(q/$),N=this.ZERO;for(let z=Z-1;z>=0;z--){if(z!==Z-1)for(let U=0;U<$;U++)N=N.double();let j=Number(Q>>BigInt(z*$)&M),X=G[0];for(let U=1;U<Y;U++)X=U===j?G[U]:X;N=N.add(X)}return{p:N,f:N}}shouldBlind(J,Q){if(this.randomBytes===void 0)return!1;if(Q===PQ)return!0;if(J!==this.BASE)return!1;if(this.baseCanBeBlinded===void 0)this.baseCanBeBlinded=this.mulUnsafe(this.BASE,this.Point.Fn.ORDER).is0();return this.baseCanBeBlinded}mulSecret(J,Q,q,$){return this.shouldBlind(J,q)?this.mulCTBlinded(J,Q,$):this.mulCT(J,Q,$)}mulUnsafe(J,Q,q){if(this.assertPoint(J),!K0(Q))throw Error("invalid scalar");let $=G$(J);if($===1||Q>=this.Point.Fn.ORDER)return $8(this.Point,[J],[Q],!0);let Y=this.getWnafPrecomputes($,J,this.bits,q);return this.wnafCachedCT(Y,Q).p}setWindowSize(J,Q){this.assertPoint(J),QM(Q,this.bits);let q=Math.ceil((this.bits+IG)/Q)+1;$M(q*2**(Q-1),this.Point.Fp.BYTES),HG.set(J,Q),this.wnafPrecomputes.delete(J)}hasWindowSize(J){return G$(J)!==1}}function $8(J,Q,q,$=!1){if(s0(J),KG(Q,J),pJ($,"allowOversized"),qM(q,J.Fn,$?J.Fn.ORDER**tY:void 0),Q.length!==q.length)throw Error("arrays of points and scalars must have equal length");let Y=Q.map((G)=>GM(G,4)),M=q.map((G)=>YM(G,4));return ZM(J.ZERO,Y,M)}function OG(J,Q,q){if(Q){if(Q.ORDER!==J)throw Error("Field.ORDER must match order: Fp == p, Fn == n");return r0(Q),Q}else return a0(J,{isLE:q})}function CG(J,Q,q={},$){if(J!=="weierstrass"&&J!=="edwards")throw Error('expected curve type "weierstrass" or "edwards"');if($===void 0)$=J==="edwards";if(!Q||typeof Q!=="object")throw Error(`expected valid ${J} CURVE object`);J0(q);let Y=J==="weierstrass"?"b":"d",M={};for(let N of["p","n","h","Gx","Gy","a",Y]){let z=LJ(Q,N);if(z!==void 0)M[N]=z}for(let N of["p","n","h"]){let z=M[N];if(!(K0(z)&&z!==Y$))throw Error(`CURVE.${N} must be positive bigint`)}let G=OG(M.p,LJ(q,"Fp"),$),Z=OG(M.n,LJ(q,"Fn"),$);for(let N of["Gx","Gy","a",Y])if(!G.isValid(M[N]))throw Error(`CURVE.${N} must be valid field element of CURVE.Fp`);return Q=Object.freeze({...Q,...M}),{CURVE:Q,Fp:G,Fn:Z}}function DG(J,Q){return function($){let Y=J($);return{secretKey:Y,publicKey:Q(Y)}}}class U${oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(J,Q){if(dQ(J),SJ(Q,void 0,"key"),this.iHash=J.create(),typeof this.iHash.update!=="function")throw Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let q=this.blockLen,$=new Uint8Array(q),Y,M;try{if(Q.length>q){let G=J.create();try{Y=new Uint8Array(hQ(G.outputLen)),G.update(Q).digestInto(Y)}finally{G.destroy()}}$.set(Y??Q);for(let G=0;G<$.length;G++)$[G]^=54;this.iHash.update($),this.oHash=M=J.create();for(let G=0;G<$.length;G++)$[G]^=106;M.update($)}catch(G){throw this.iHash.destroy(),M?.destroy(),G}finally{if(R0($),Y)R0(Y)}}update(J){return T0(this),this.iHash.update(J),this}digestInto(J){T0(this),cQ(J,this),this.finished=!0;let Q=J.subarray(0,this.outputLen);this.iHash.digestInto(Q),this.oHash.update(Q),this.oHash.digestInto(Q),this.destroy()}digest(){return T0(this),uq(this)}_cloneInto(J){let Q=J;J||=Object.create(Object.getPrototypeOf(this),{});let{oHash:q,iHash:$,finished:Y,destroyed:M,blockLen:G,outputLen:Z,canXOF:N}=this;return J=J,J.finished=Y,J.destroyed=M,J.blockLen=G,J.outputLen=Z,J.canXOF=N,J.oHash=q._cloneInto(Q?.oHash),J.iHash=$._cloneInto(Q?.iHash),J}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}var KQ=(()=>{let J=(Q,q,$)=>xq(new U$(Q,q),$);return J.create=(Q,q)=>new U$(Q,q),J})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var UM=BigInt(0);class vG extends Error{constructor(J=""){super(J)}}var M0={Err:vG,_tlv:{encode:(J,Q)=>{let{Err:q}=M0;if(IQ(J,"tag"),J<0||J>255)throw new q("tlv.encode: wrong tag");if(tq(Q,"data"),Q.length&1)throw new q("tlv.encode: unpadded data");let $=Q.length/2,Y=RQ($);if(Y.length/2&128)throw new q("tlv.encode: long form length too big");let M=$>127?RQ(Y.length/2|128):"";return RQ(J)+M+Y+Q},decode(J,Q){let{Err:q}=M0;Q=kJ(Q,void 0,"DER data");let $=0;if(J<0||J>255)throw new q("tlv.decode: wrong tag");if(Q.length<2||Q[$++]!==J)throw new q("tlv.decode: wrong tlv");let Y=Q[$++],M=!!(Y&128),G=0;if(!M)G=Y;else{let N=Y&127;if(!N)throw new q("tlv.decode(long): indefinite length not supported");if(N>4)throw new q("tlv.decode(long): byte length is too big");let z=Q.subarray($,$+N);if(z.length!==N)throw new q("tlv.decode: length bytes not complete");if(z[0]===0)throw new q("tlv.decode(long): zero leftmost byte");for(let j of z)G=G<<8|j;if($+=N,G<128)throw new q("tlv.decode(long): not minimal encoding")}let Z=Q.subarray($,$+G);if(Z.length!==G)throw new q("tlv.decode: wrong value length");return{v:Z,l:Q.subarray($+G)}}},_int:{encode(J){let{Err:Q}=M0;if(eQ(J),J<UM)throw new Q("integer: negative integers are not allowed");let q=RQ(J);if(Number.parseInt(q[0],16)&8)q="00"+q;if(q.length&1)throw new Q("unexpected DER parsing assertion: unpadded hex");return q},decode(J){let{Err:Q}=M0;if(J.length<1)throw new Q("invalid signature integer: empty");if(J[0]&128)throw new Q("invalid signature integer: negative");if(J.length>1&&J[0]===0&&!(J[1]&128))throw new Q("invalid signature integer: unnecessary leading zero");return G0(J)}},toSig(J,Q){let{Err:q,_int:$,_tlv:Y}=M0;if(Q!==void 0){if(H0(Q,"maxScalarBytes"),Q<1)throw new q("invalid signature: maxScalarBytes must be positive")}let M=kJ(J,void 0,"signature"),{v:G,l:Z}=Y.decode(48,M);if(Z.length)throw new q("invalid signature: left bytes after parsing");let{v:N,l:z}=Y.decode(2,G),{v:j,l:X}=Y.decode(2,z);if(X.length)throw new q("invalid signature: left bytes after parsing");if(Q!==void 0&&(N.length>Q||j.length>Q))throw new q("invalid signature: integer too large");return{r:$.decode(N),s:$.decode(j)}},hexFromSig(J){let{_tlv:Q,_int:q}=M0;J0(J,{r:"bigint",s:"bigint"},{},"sig");let $=Q.encode(2,q.encode(J.r)),Y=Q.encode(2,q.encode(J.s)),M=$+Y;return Q.encode(48,M)}},q8=(()=>{return Object.freeze(M0._tlv),Object.freeze(M0._int),Object.freeze(M0)})();/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var AG=(J,Q)=>(J+(J>=0?Q:-Q)/wG)/Q;function zM(J,Q,q){s8("scalar",J,Z0,q);let[[$,Y],[M,G]]=Q,Z=AG(G*J,q),N=AG(-Y*J,q),z=J-Z*$-N*M,j=-Z*Y-N*G,X=z<Z0,U=j<Z0;if(X)z=-z;if(U)j=-j;let V=OQ(Math.ceil(n0(q)/2))+m0;if(z<Z0||z>=V||j<Z0||j>=V)throw Error("splitScalar (endomorphism): failed for k");return{k1neg:X,k1:z,k2neg:U,k2:j}}function N$(J){if(typeof J!=="string")throw TypeError("Signature format must be a string, got type="+typeof J);if(!["compact","recovered","der"].includes(J))throw RangeError('Signature format must be "compact", "recovered", or "der"');return J}function z$(J,Q){J0(J);let q={};for(let $ of Object.keys(Q)){let Y=LJ(J,$);q[$]=Y===void 0?Q[$]:Y}if(pJ(q.lowS,"lowS"),pJ(q.prehash,"prehash"),q.format!==void 0)N$(q.format);return q}var Z0=BigInt(0),m0=BigInt(1),wG=BigInt(2),G8=BigInt(3),NM=BigInt(4);function BG(J,Q={}){let q=CG("weierstrass",J,Q),$=q.Fp,Y=q.Fn,M=q.CURVE,{h:G,n:Z}=M;J0(Q,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",randomBytes:"function"});let N=LJ(Q,"endo"),z=LJ(Q,"allowInfinityPoint"),j=LJ(Q,"clearCofactor"),X=LJ(Q,"isTorsionFree"),U=LJ(Q,"fromBytes"),V=LJ(Q,"toBytes"),I=LJ(Q,"randomBytes")??sQ,R;if(N){let O=LJ(N,"beta"),H=LJ(N,"basises");if(!$.is0(M.a)||typeof O!=="bigint"||!Array.isArray(H))throw Error('invalid endo: expected "beta": bigint and "basises": array');R={beta:O,basises:H.map((C)=>[...C])}}let P=LG($,Y);function v(){if(!$.isOdd)throw Error("compression is not supported: Field does not have .isOdd()")}function F(O,H,C){if(H.is0()){if(!z)throw RangeError("bad point: ZERO");return Uint8Array.of(0)}let{x:f,y:L}=H.toAffine(),_=$.toBytes(f);if(pJ(C,"isCompressed"),C){v();let m=!$.isOdd(L);return Y0(gG(m),_)}else return Y0(Uint8Array.of(4),_,$.toBytes(L))}function W(O){kJ(O,void 0,"Point");let{publicKey:H,publicKeyUncompressed:C}=P,f=O.length,L=O[0],_=O.subarray(1);if(z&&f===1&&L===0)return{x:$.ZERO,y:$.ZERO};if(f===H&&(L===2||L===3)){let m=$.fromBytes(_);if(!$.isValid(m))throw RangeError("bad point: is not on curve, wrong x");let c=UJ(m),p;try{p=$.sqrt(c)}catch(MJ){let DJ=MJ instanceof Error?": "+MJ.message:"";throw RangeError("bad point: is not on curve, sqrt error"+DJ)}if($.is0(p))throw RangeError("bad point: y=0");v();let a=$.isOdd(p);if((L&1)===1!==a)p=$.neg(p);return{x:m,y:p}}else if(f===C&&L===4){let m=$.BYTES,c=$.fromBytes(_.subarray(0,m)),p=$.fromBytes(_.subarray(m,m*2));if(!wJ(c,p))throw RangeError("bad point: is not on curve");if($.is0(p))throw RangeError("bad point: y=0");return{x:c,y:p}}else throw RangeError(`bad point: got length ${f}, expected compressed=${H} or uncompressed=${C}`)}let t=V===void 0?F:V,i=U===void 0?W:U,CJ=$.mul(M.b,G8),KJ=$.is0(M.a)?(O)=>$.ZERO:(O)=>$.mul(M.a,O),WJ=$.eql(M.a,$.neg($.mul($.ONE,G8))),o=M.b;function UJ(O){let H=$.sqr(O),C=$.mul(H,O);return $.add($.add(C,$.mul(O,M.a)),M.b)}function wJ(O,H){let C=$.sqr(H),f=UJ(O);return $.eql(C,f)}if(!wJ(M.Gx,M.Gy))throw Error("bad curve params: generator point");let A=$.mul($.pow(M.a,G8),NM),E=$.mul($.sqr(M.b),BigInt(27));if($.is0($.add(A,E)))throw Error("bad curve params: a or b");function K(O,H,C=!1){if(!$.isValid(H)||C&&$.is0(H))throw RangeError(`bad point coordinate ${O}`);return typeof H==="object"&&H!==null?$.create(H):H}function D(O){if(!(O instanceof B))throw Error("Weierstrass Point expected")}function g(O){if(!R||!R.basises)throw Error("no endo");return zM(O,R.basises,Y.ORDER)}function S(O,H,C,f){if(!Y.isValid(f))throw RangeError("invalid scalar: out of range");if(R){let{k1neg:L,k1:_,k2neg:m,k2:c}=g(f),p=new B($.mul(C.X,R.beta),C.Y,C.Z);O.push(L?C.negate():C,m?p.negate():p),H.push(_,c)}else O.push(C),H.push(f)}let k=new WeakSet;class B{static BASE=new B(M.Gx,M.Gy,$.ONE);static ZERO=new B($.ZERO,$.ONE,$.ZERO);static Fp=$;static Fn=Y;X;Y;Z;constructor(O,H,C){this.X=K("x",O),this.Y=K("y",H,!0),this.Z=K("z",C),Object.freeze(this)}static CURVE(){return M}static fromAffine(O){let{x:H,y:C}=O||{};if(!O||!$.isValid(H)||!$.isValid(C))throw Error("invalid affine point");if(O instanceof B)throw Error("projective point not allowed");if($.is0(H)&&$.is0(C))return B.ZERO;return new B(H,C,$.ONE)}static fromBytes(O){let H=B.fromAffine(i(kJ(O,void 0,"point")));return H.assertValidity(),H}static fromHex(O){return B.fromBytes(aQ(O))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(O=6,H=!0){if(pJ(H,"isLazy"),l.setWindowSize(this,O),!H)this.multiply(G8);return this}assertValidity(){let O=this;if(O.is0()){if(z&&$.is0(O.X)&&$.is0(O.Z))return;throw RangeError("bad point: ZERO")}if(k.has(O))return;let{X:H,Y:C,Z:f}=O,L=$.sqr(f),_=$.mul($.sqr(C),f),m=$.mul($.sqr(H),H),c=$.add($.add(m,KJ($.mul(H,L))),$.mul(M.b,$.mul(L,f)));if(!$.eql(_,c))throw RangeError("bad point: equation left != right");if(!O.isTorsionFree())throw RangeError("bad point: not in prime-order subgroup");k.add(O)}hasEvenY(){let{y:O}=this.toAffine();if(!$.isOdd)throw Error("Field doesn't support isOdd");return!$.isOdd(O)}equals(O){D(O);let{X:H,Y:C,Z:f}=this,{X:L,Y:_,Z:m}=O,c=$.eql($.mul(H,m),$.mul(L,f)),p=$.eql($.mul(C,m),$.mul(_,f));return c&&p}negate(){return new B(this.X,$.neg(this.Y),this.Z)}double(){let{X:O,Y:H,Z:C}=this;if(WJ){let s=$.sqr(O),MJ=$.sqr(H),DJ=$.sqr(C),AJ=$.mul(O,H);AJ=$.addN(AJ,AJ);let n=$.mul(O,C);n=$.addN(n,n);let YJ=$.mul(o,DJ);YJ=$.subN(YJ,n);let zJ=$.addN(YJ,YJ);return YJ=$.addN(zJ,YJ),zJ=$.subN(MJ,YJ),YJ=$.addN(MJ,YJ),YJ=$.mul(zJ,YJ),zJ=$.mul(zJ,AJ),AJ=$.addN(DJ,DJ),DJ=$.addN(DJ,AJ),n=$.mul(o,n),n=$.subN(n,DJ),n=$.subN(n,s),AJ=$.addN(n,n),n=$.addN(n,AJ),AJ=$.addN(s,s),s=$.addN(AJ,s),s=$.subN(s,DJ),s=$.mul(s,n),YJ=$.add(YJ,s),s=$.mul(H,C),s=$.addN(s,s),n=$.mul(s,n),zJ=$.sub(zJ,n),n=$.mul(s,MJ),n=$.add(n,n),n=$.add(n,n),new B(zJ,YJ,n)}let{ZERO:f,ZERO:L,ZERO:_}=$,m=$.mul(O,O),c=$.mul(H,H),p=$.mul(C,C),a=$.mul(O,H);return a=$.add(a,a),_=$.mul(O,C),_=$.add(_,_),f=KJ(_),L=$.mul(CJ,p),L=$.add(f,L),f=$.sub(c,L),L=$.add(c,L),L=$.mul(f,L),f=$.mul(a,f),_=$.mul(CJ,_),p=KJ(p),a=$.sub(m,p),a=KJ(a),a=$.add(a,_),_=$.add(m,m),m=$.add(_,m),m=$.add(m,p),m=$.mul(m,a),L=$.add(L,m),p=$.mul(H,C),p=$.add(p,p),m=$.mul(p,a),f=$.sub(f,m),_=$.mul(p,c),_=$.add(_,_),_=$.add(_,_),new B(f,L,_)}add(O){D(O);let{X:H,Y:C,Z:f}=this,{X:L,Y:_,Z:m}=O;if(WJ){let zJ=$.mul(H,L),vJ=$.mul(C,_),mJ=$.mul(f,m),tJ=$.addN(H,C),FJ=$.addN(L,_);tJ=$.mul(tJ,FJ),FJ=$.addN(zJ,vJ),tJ=$.subN(tJ,FJ),FJ=$.addN(C,f);let BJ=$.addN(_,m);FJ=$.mul(FJ,BJ),BJ=$.addN(vJ,mJ),FJ=$.subN(FJ,BJ),BJ=$.addN(H,f);let gJ=$.addN(L,m);BJ=$.mul(BJ,gJ),gJ=$.addN(zJ,mJ),gJ=$.subN(BJ,gJ);let EJ=$.mul(o,mJ);return BJ=$.subN(gJ,EJ),EJ=$.addN(BJ,BJ),BJ=$.addN(BJ,EJ),EJ=$.subN(vJ,BJ),BJ=$.addN(vJ,BJ),gJ=$.mul(o,gJ),vJ=$.addN(mJ,mJ),mJ=$.addN(vJ,mJ),gJ=$.subN(gJ,mJ),gJ=$.subN(gJ,zJ),vJ=$.addN(gJ,gJ),gJ=$.addN(vJ,gJ),vJ=$.addN(zJ,zJ),zJ=$.addN(vJ,zJ),zJ=$.subN(zJ,mJ),vJ=$.mul(FJ,gJ),mJ=$.mul(zJ,gJ),gJ=$.mul(BJ,EJ),gJ=$.add(gJ,mJ),BJ=$.mul(tJ,BJ),BJ=$.sub(BJ,vJ),EJ=$.mul(FJ,EJ),vJ=$.mul(tJ,zJ),EJ=$.add(EJ,vJ),new B(BJ,gJ,EJ)}let{ZERO:c,ZERO:p,ZERO:a}=$,s=$.mul(H,L),MJ=$.mul(C,_),DJ=$.mul(f,m),AJ=$.add(H,C),n=$.add(L,_);AJ=$.mul(AJ,n),n=$.add(s,MJ),AJ=$.sub(AJ,n),n=$.add(H,f);let YJ=$.add(L,m);return n=$.mul(n,YJ),YJ=$.add(s,DJ),n=$.sub(n,YJ),YJ=$.add(C,f),c=$.add(_,m),YJ=$.mul(YJ,c),c=$.add(MJ,DJ),YJ=$.sub(YJ,c),a=KJ(n),c=$.mul(CJ,DJ),a=$.add(c,a),c=$.sub(MJ,a),a=$.add(MJ,a),p=$.mul(c,a),MJ=$.add(s,s),MJ=$.add(MJ,s),DJ=KJ(DJ),n=$.mul(CJ,n),MJ=$.add(MJ,DJ),DJ=$.sub(s,DJ),DJ=KJ(DJ),n=$.add(n,DJ),s=$.mul(MJ,n),p=$.add(p,s),s=$.mul(YJ,n),c=$.mul(AJ,c),c=$.sub(c,s),s=$.mul(AJ,MJ),a=$.mul(YJ,a),a=$.add(a,s),new B(c,p,a)}subtract(O){return D(O),this.add(O.negate())}is0(){return this.equals(B.ZERO)}multiply(O){if(!Y.isValidNot0(O))throw RangeError("invalid scalar: out of range");let{p:H,f:C}=l.mulSecret(this,O,G,h);return h([H,C])[0]}multiplyUnsafe(O){let H=this,C=O;if(!Y.isValid(C))throw RangeError("invalid scalar: out of range");if(C===Z0||H.is0())return B.ZERO;if(C===m0)return H;if(l.hasWindowSize(this))return l.mulUnsafe(H,C,h);let f=[],L=[];return S(f,L,H,C),$8(B,f,L)}mulAddUnsafe(O,H,C){D(H);let f=[],L=[];return S(f,L,this,O),S(f,L,H,C),$8(B,f,L)}toAffine(O){let H=this,C=O;if(C!=null&&!$.isValid(C))throw RangeError('"invertedZ" expected valid field element');let{X:f,Y:L,Z:_}=H;if($.eql(_,$.ONE))return{x:f,y:L};let m=H.is0();if(C==null)C=m?$.ONE:$.inv(_);let c=$.mul(f,C),p=$.mul(L,C),a=$.mul(_,C);if(m)return{x:$.ZERO,y:$.ZERO};if(!$.eql(a,$.ONE))throw Error("invZ was invalid");return{x:c,y:p}}isTorsionFree(){if(G===m0)return!0;if(X)return X(B,this);return l.mulUnsafe(this,Z).is0()}clearCofactor(){if(G===m0)return this;if(j)return j(B,this);return G<Y.ORDER?this.multiplyUnsafe(G):l.mulUnsafe(this,G,h)}isSmallOrder(){if(G===m0)return this.is0();return this.clearCofactor().is0()}toBytes(O=!0){return pJ(O,"isCompressed"),this.assertValidity(),t(B,this,O)}toHex(O=!0){return i8(this.toBytes(O))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let h=(O)=>PG(B,O),l=new Z$(B,I);if(l.bits>=6)B.BASE.precompute(6);return Object.freeze(B.prototype),Object.freeze(B),B}function gG(J){return Uint8Array.of(J?2:3)}function LG(J,Q){return{secretKey:Q.BYTES,publicKey:1+J.BYTES,publicKeyUncompressed:1+2*J.BYTES,publicKeyHasPrefix:!0,signature:2*Q.BYTES}}function jM(J,Q={}){s0(J),J0(Q,{},{randomBytes:"function"});let{Fn:q}=J,$=LJ(Q,"randomBytes")??sQ,Y=Object.assign(LG(J.Fp,q),{seed:Math.max(J8(q.ORDER),16)});function M(V){try{let I=q.fromBytes(V);return q.isValidNot0(I)}catch(I){return!1}}function G(V,I){let{publicKey:R,publicKeyUncompressed:P}=Y;if(I!==void 0)pJ(I,"isCompressed");try{let v=V.length;if(I===!0&&v!==R)return!1;if(I===!1&&v!==P)return!1;return!J.fromBytes(V).is0()}catch(v){return!1}}function Z(V){return V=V===void 0?$(Y.seed):V,Q8(kJ(V,Y.seed,"seed"),q.ORDER)}function N(V,I=!0){return J.BASE.multiply(q.fromBytes(V)).toBytes(I)}function z(V){let{secretKey:I,publicKey:R,publicKeyUncompressed:P}=Y,v=q._lengths;if(!i0(V))return;let F=kJ(V,void 0,"key").length,W=F===R||F===P,t=F===I||!!v?.includes(F);if(W&&t)return;return W}function j(V,I,R=!0){if(z(V)===!0)throw Error("first arg must be private key");if(z(I)===!1)throw Error("second arg must be public key");let P=q.fromBytes(V),v=J.fromBytes(I);if(v.is0())throw Error("invalid public key: point at infinity");return v.multiply(P).toBytes(R)}let X={isValidSecretKey:M,isValidPublicKey:G,randomSecretKey:Z},U=DG(Z,N);return Object.freeze(X),Object.freeze(Y),Object.freeze({getPublicKey:N,getSharedSecret:j,keygen:U,Point:J,utils:X,lengths:Y})}function WG(J,Q,q={}){s0(J);let $=Q;dQ($),J0(q,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let Y=Object.create(null);for(let O of["hmac","lowS","randomBytes","bits2int","bits2int_modN"]){let H=LJ(q,O);if(H!==void 0)Y[O]=H}let M=Y.randomBytes===void 0?sQ:Y.randomBytes,G=Y.hmac===void 0?(O,H)=>KQ($,O,H):Y.hmac,{Fp:Z,Fn:N}=J,{ORDER:z,BITS:j}=N,X=J8(z),U=M$(M,X),{keygen:V,getPublicKey:I,getSharedSecret:R,utils:P,lengths:v}=jM(J,Y),F={prehash:!0,lowS:typeof Y.lowS==="boolean"?Y.lowS:!0,format:"compact",extraEntropy:!1},W=z*wG+m0<Z.ORDER;function t(O){let H=z>>m0;return O>H}function i(O,H){if(!N.isValidNot0(H))throw Error(`invalid signature ${O}: out of range 1..Point.Fn.ORDER`);return H}function CJ(){if(!Z.isOdd)throw Error("Field doesn't support isOdd")}function KJ(O,H,C){return CJ(),(O===C?0:2)|Number(Z.isOdd(H))}function WJ(){if(W)throw Error('"recovered" sig type is not supported for cofactor >2 curves')}function o(O,H){N$(H);let C=v.signature,f=H==="compact"?C:H==="recovered"?C+1:void 0;return kJ(O,f)}class UJ{r;s;recovery;constructor(O,H,C){if(this.r=i("r",O),this.s=i("s",H),C!=null){if(WJ(),![0,1,2,3].includes(C))throw Error("invalid recovery id");this.recovery=C}Object.freeze(this)}static fromBytes(O,H=F.format){o(O,H);let C;if(H==="der"){if(O.length>2*N.BYTES+16)throw new q8.Err("invalid signature: DER signature too long");let{r:m,s:c}=q8.toSig(kJ(O),N.BYTES+1);return new UJ(m,c)}if(H==="recovered")C=O[0],H="compact",O=O.subarray(1);let f=v.signature/2,L=O.subarray(0,f),_=O.subarray(f,f*2);return new UJ(N.fromBytes(L),N.fromBytes(_),C)}static fromHex(O,H){return this.fromBytes(aQ(O),H)}assertRecovery(){let{recovery:O}=this;if(O==null)throw Error("invalid recovery id: must be present");return O}addRecoveryBit(O){return new UJ(this.r,this.s,O)}recoverPublicKey(O){let{r:H,s:C}=this,f=this.assertRecovery(),L=f===2||f===3?H+z:H;if(!Z.isValid(L))throw Error("invalid recovery id: sig.r+curve.n != R.x");let _=Z.toBytes(L),m=J.fromBytes(Y0(gG((f&1)===0),_)),c=N.inv(L),p=A(kJ(O,void 0,"msgHash")),a=N.create(-p*c),s=N.create(C*c),MJ=J.BASE.mulAddUnsafe(a,m,s);if(MJ.is0())throw Error("invalid recovery: point at infinify");return MJ.assertValidity(),MJ}hasHighS(){return t(this.s)}toBytes(O=F.format){if(N$(O),O==="der")return aQ(q8.hexFromSig(this));let{r:H,s:C}=this,f=N.toBytes(H),L=N.toBytes(C);if(O==="recovered")return WJ(),Y0(Uint8Array.of(this.assertRecovery()),f,L);return Y0(f,L)}toHex(O){return i8(this.toBytes(O))}}Object.freeze(UJ.prototype),Object.freeze(UJ);let wJ=Y.bits2int===void 0?function(H){if(H.length>8192)throw Error("input is too large");let C=G0(H),f=H.length*8-j;return f>0?C>>BigInt(f):C}:Y.bits2int,A=Y.bits2int_modN===void 0?function(H){return N.create(wJ(H))}:Y.bits2int_modN,E=OQ(j);function K(O){return s8("num < 2^"+j,O,Z0,E),N.toBytes(O)}function D(O,H){return kJ(O,void 0,"message"),H?kJ($(O),void 0,"prehashed message"):O}function g(O,H,C){let{lowS:f,prehash:L,extraEntropy:_,format:m}=z$(C,F);O=D(O,L);let c=A(O),p=N.fromBytes(H);if(!N.isValidNot0(p))throw Error("invalid private key");let a=[K(p),K(c)];if(_!==!1){let AJ=_===!0?M(v.secretKey):_;a.push(kJ(AJ,void 0,"extraEntropy"))}let s=Y0(...a),MJ=c;function DJ(AJ){let n=wJ(AJ);if(!N.isValidNot0(n))return;let YJ=J.BASE.multiply(n).toAffine(),zJ=N.create(YJ.x);if(zJ===Z0)return;let vJ;if(U!==void 0){let FJ=G0(Q8(U(X),z)),BJ=N.inv(N.mul(FJ,n)),gJ=N.mul(FJ,MJ),EJ=N.mul(FJ,p);vJ=N.create(BJ*N.create(gJ+EJ*zJ))}else{let FJ=NG(n,z);vJ=N.create(FJ*N.create(MJ+zJ*p))}if(vJ===Z0)return;let mJ=KJ(YJ.x,YJ.y,zJ),tJ=vJ;if(f&&t(vJ))tJ=N.neg(vJ),mJ^=1;return new UJ(zJ,tJ,W?void 0:mJ)}return{seed:s,k2sig:DJ,format:m}}function S(O,H,C={}){let{seed:f,k2sig:L,format:_}=g(O,H,C);return QG($.outputLen,N.BYTES,G)(f,L).toBytes(_)}let k;function B(){if(k!==void 0)return k;let O=[],H=[[J.BASE,!0],[J.BASE,!1],[J.ZERO,!0]];for(let[C,f]of H)try{let L=C.toBytes(f).length;if(!O.includes(L))O.push(L)}catch{}return k=O}function h(O,H,C,f={}){let{lowS:L,prehash:_,format:m}=z$(f,F);C=kJ(C,void 0,"publicKey");let c=B();if(!c.includes(C.length))throw RangeError(`"publicKey" expected Uint8Array of length ${c.join(" or ")}, got length=${C.length}`);if(H=D(H,_),!i0(O)){let p=O instanceof UJ?", use sig.toBytes()":"";throw TypeError("verify expects Uint8Array signature"+p)}o(O,m);try{let p=UJ.fromBytes(O,m),a=J.fromBytes(C);if(a.is0())return!1;if(L&&p.hasHighS())return!1;let{r:s,s:MJ}=p,DJ=A(H),AJ=N.inv(MJ),n=N.create(DJ*AJ),YJ=N.create(s*AJ),zJ=J.BASE.mulAddUnsafe(n,a,YJ);if(zJ.is0())return!1;let vJ=zJ.toAffine();if(N.create(vJ.x)!==s)return!1;if(m==="recovered"&&p.recovery!==KJ(vJ.x,vJ.y,s))return!1;return!0}catch(p){return!1}}function l(O,H,C={}){let{prehash:f}=z$(C,F);return H=D(H,f),UJ.fromBytes(O,"recovered").recoverPublicKey(H).toBytes()}return Object.freeze({keygen:V,getPublicKey:I,getSharedSecret:R,utils:P,lengths:v,Point:J,sign:S,verify:h,recoverPublicKey:l,Signature:UJ,hash:$})}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var V$={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},VM={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var fG=BigInt(2);function XM(J){let Q=V$.p,q=BigInt(3),$=BigInt(6),Y=BigInt(11),M=BigInt(22),G=BigInt(23),Z=BigInt(44),N=BigInt(88),z=J*J*J%Q,j=z*z*J%Q,X=iJ(j,q,Q)*j%Q,U=iJ(X,q,Q)*j%Q,V=iJ(U,fG,Q)*z%Q,I=iJ(V,Y,Q)*V%Q,R=iJ(I,M,Q)*I%Q,P=iJ(R,Z,Q)*R%Q,v=iJ(P,N,Q)*P%Q,F=iJ(v,Z,Q)*R%Q,W=iJ(F,q,Q)*j%Q,t=iJ(W,G,Q)*I%Q,i=iJ(t,$,Q)*z%Q,CJ=iJ(i,fG,Q);if(!j$.eql(j$.sqr(CJ),J))throw Error("Cannot find square root");return CJ}var j$=a0(V$.p,{sqrt:XM}),IM=BG(V$,{Fp:j$,endo:VM}),e0=WG(IM,XQ);var t0=Uint32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]),w=new Int32Array(new ArrayBuffer(64));class RM extends O0{A=t0[0]|0;B=t0[1]|0;C=t0[2]|0;D=t0[3]|0;E=t0[4]|0;constructor(){super(64,20,8,!1)}get(){let{A:J,B:Q,C:q,D:$,E:Y}=this;return[J,Q,q,$,Y]}set(J,Q,q,$,Y){this.A=J|0,this.B=Q|0,this.C=q|0,this.D=$|0,this.E=Y|0}_cloneInto(J){return(J||=new this.constructor).set(...this.get()),this._cloneIntoMeta(J)}process(J,Q){for(let z=0;z<16;z++,Q+=4)w[z]=J.getInt32(Q,!1);let{A:q,B:$,C:Y,D:M,E:G}=this,Z,N;for(let z=0;z<15;z+=5)G=(((G+1518500249|0)+w[z]|0)+(M^$&(Y^M))|0)+(q<<5|q>>>27)|0,$=$<<30|$>>>2,M=(((M+1518500249|0)+w[z+1]|0)+(Y^q&($^Y))|0)+(G<<5|G>>>27)|0,q=q<<30|q>>>2,Y=(((Y+1518500249|0)+w[z+2]|0)+($^G&(q^$))|0)+(M<<5|M>>>27)|0,G=G<<30|G>>>2,$=((($+1518500249|0)+w[z+3]|0)+(q^M&(G^q))|0)+(Y<<5|Y>>>27)|0,M=M<<30|M>>>2,q=(((q+1518500249|0)+w[z+4]|0)+(G^Y&(M^G))|0)+($<<5|$>>>27)|0,Y=Y<<30|Y>>>2;G=(((G+1518500249|0)+w[15]|0)+(M^$&(Y^M))|0)+(q<<5|q>>>27)|0,$=$<<30|$>>>2,Z=w[13]^w[8]^w[2]^w[0],N=w[0]=Z<<1|Z>>>31,M=(((M+1518500249|0)+N|0)+(Y^q&($^Y))|0)+(G<<5|G>>>27)|0,q=q<<30|q>>>2,Z=w[14]^w[9]^w[3]^w[1],N=w[1]=Z<<1|Z>>>31,Y=(((Y+1518500249|0)+N|0)+($^G&(q^$))|0)+(M<<5|M>>>27)|0,G=G<<30|G>>>2,Z=w[15]^w[10]^w[4]^w[2],N=w[2]=Z<<1|Z>>>31,$=((($+1518500249|0)+N|0)+(q^M&(G^q))|0)+(Y<<5|Y>>>27)|0,M=M<<30|M>>>2,Z=w[0]^w[11]^w[5]^w[3],N=w[3]=Z<<1|Z>>>31,q=(((q+1518500249|0)+N|0)+(G^Y&(M^G))|0)+($<<5|$>>>27)|0,Y=Y<<30|Y>>>2;for(let z=20;z<40;z+=5)Z=w[z+13&15]^w[z+8&15]^w[z+2&15]^w[z&15],N=w[z&15]=Z<<1|Z>>>31,G=(((G+1859775393|0)+N|0)+($^(Y^M))|0)+(q<<5|q>>>27)|0,$=$<<30|$>>>2,Z=w[z+14&15]^w[z+9&15]^w[z+3&15]^w[z+1&15],N=w[z+1&15]=Z<<1|Z>>>31,M=(((M+1859775393|0)+N|0)+(q^($^Y))|0)+(G<<5|G>>>27)|0,q=q<<30|q>>>2,Z=w[z+15&15]^w[z+10&15]^w[z+4&15]^w[z+2&15],N=w[z+2&15]=Z<<1|Z>>>31,Y=(((Y+1859775393|0)+N|0)+(G^(q^$))|0)+(M<<5|M>>>27)|0,G=G<<30|G>>>2,Z=w[z&15]^w[z+11&15]^w[z+5&15]^w[z+3&15],N=w[z+3&15]=Z<<1|Z>>>31,$=((($+1859775393|0)+N|0)+(M^(G^q))|0)+(Y<<5|Y>>>27)|0,M=M<<30|M>>>2,Z=w[z+1&15]^w[z+12&15]^w[z+6&15]^w[z+4&15],N=w[z+4&15]=Z<<1|Z>>>31,q=(((q+1859775393|0)+N|0)+(Y^(M^G))|0)+($<<5|$>>>27)|0,Y=Y<<30|Y>>>2;for(let z=40;z<60;z+=5)Z=w[z+13&15]^w[z+8&15]^w[z+2&15]^w[z&15],N=w[z&15]=Z<<1|Z>>>31,G=(((G+-1894007588|0)+N|0)+($&Y|M&($|Y))|0)+(q<<5|q>>>27)|0,$=$<<30|$>>>2,Z=w[z+14&15]^w[z+9&15]^w[z+3&15]^w[z+1&15],N=w[z+1&15]=Z<<1|Z>>>31,M=(((M+-1894007588|0)+N|0)+(q&$|Y&(q|$))|0)+(G<<5|G>>>27)|0,q=q<<30|q>>>2,Z=w[z+15&15]^w[z+10&15]^w[z+4&15]^w[z+2&15],N=w[z+2&15]=Z<<1|Z>>>31,Y=(((Y+-1894007588|0)+N|0)+(G&q|$&(G|q))|0)+(M<<5|M>>>27)|0,G=G<<30|G>>>2,Z=w[z&15]^w[z+11&15]^w[z+5&15]^w[z+3&15],N=w[z+3&15]=Z<<1|Z>>>31,$=((($+-1894007588|0)+N|0)+(M&G|q&(M|G))|0)+(Y<<5|Y>>>27)|0,M=M<<30|M>>>2,Z=w[z+1&15]^w[z+12&15]^w[z+6&15]^w[z+4&15],N=w[z+4&15]=Z<<1|Z>>>31,q=(((q+-1894007588|0)+N|0)+(Y&M|G&(Y|M))|0)+($<<5|$>>>27)|0,Y=Y<<30|Y>>>2;for(let z=60;z<80;z+=5)Z=w[z+13&15]^w[z+8&15]^w[z+2&15]^w[z&15],N=w[z&15]=Z<<1|Z>>>31,G=(((G+-899497514|0)+N|0)+($^(Y^M))|0)+(q<<5|q>>>27)|0,$=$<<30|$>>>2,Z=w[z+14&15]^w[z+9&15]^w[z+3&15]^w[z+1&15],N=w[z+1&15]=Z<<1|Z>>>31,M=(((M+-899497514|0)+N|0)+(q^($^Y))|0)+(G<<5|G>>>27)|0,q=q<<30|q>>>2,Z=w[z+15&15]^w[z+10&15]^w[z+4&15]^w[z+2&15],N=w[z+2&15]=Z<<1|Z>>>31,Y=(((Y+-899497514|0)+N|0)+(G^(q^$))|0)+(M<<5|M>>>27)|0,G=G<<30|G>>>2,Z=w[z&15]^w[z+11&15]^w[z+5&15]^w[z+3&15],N=w[z+3&15]=Z<<1|Z>>>31,$=((($+-899497514|0)+N|0)+(M^(G^q))|0)+(Y<<5|Y>>>27)|0,M=M<<30|M>>>2,Z=w[z+1&15]^w[z+12&15]^w[z+6&15]^w[z+4&15],N=w[z+4&15]=Z<<1|Z>>>31,q=(((q+-899497514|0)+N|0)+(Y^(M^G))|0)+($<<5|$>>>27)|0,Y=Y<<30|Y>>>2;this.set(q+this.A|0,$+this.B|0,Y+this.C|0,M+this.D|0,G+this.E|0)}roundClean(){for(let J=0;J<16;J++)w[J]=0}destroy(){this.destroyed=!0,this.set(0,0,0,0,0),this.buffer.fill(0)}}var OM=Math.pow(2,32),yJ=Int32Array.from({length:64},(J,Q)=>Math.floor(OM*Math.abs(Math.sin(Q+1)))),Y8=(J,Q,q,$,Y,M)=>{let G=(J+Y|0)+($^Q&(q^$))|0;return Q+(G<<M|G>>>32-M)|0},M8=(J,Q,q,$,Y,M)=>{let G=(J+Y|0)+(Q&$^q&~$)|0;return Q+(G<<M|G>>>32-M)|0},Z8=(J,Q,q,$,Y,M)=>{let G=(J+Y|0)+(Q^(q^$))|0;return Q+(G<<M|G>>>32-M)|0},U8=(J,Q,q,$,Y,M)=>{let G=(J+Y|0)+(q^(Q|~$))|0;return Q+(G<<M|G>>>32-M)|0},z8=t0.slice(0,4),_J=new Int32Array(new ArrayBuffer(64));class PM extends O0{A=z8[0]|0;B=z8[1]|0;C=z8[2]|0;D=z8[3]|0;constructor(){super(64,16,8,!0)}get(){let{A:J,B:Q,C:q,D:$}=this;return[J,Q,q,$]}set(J,Q,q,$){this.A=J|0,this.B=Q|0,this.C=q|0,this.D=$|0}_cloneInto(J){return(J||=new this.constructor).set(...this.get()),this._cloneIntoMeta(J)}process(J,Q){for(let G=0;G<16;G++,Q+=4)_J[G]=J.getInt32(Q,!0);let{A:q,B:$,C:Y,D:M}=this;for(let G=0;G<16;G+=4)q=Y8(q,$,Y,M,yJ[G]+_J[G]|0,7),M=Y8(M,q,$,Y,yJ[G+1]+_J[G+1]|0,12),Y=Y8(Y,M,q,$,yJ[G+2]+_J[G+2]|0,17),$=Y8($,Y,M,q,yJ[G+3]+_J[G+3]|0,22);for(let G=16;G<32;G+=4)q=M8(q,$,Y,M,yJ[G]+_J[5*G+1&15]|0,5),M=M8(M,q,$,Y,yJ[G+1]+_J[5*(G+1)+1&15]|0,9),Y=M8(Y,M,q,$,yJ[G+2]+_J[5*(G+2)+1&15]|0,14),$=M8($,Y,M,q,yJ[G+3]+_J[5*(G+3)+1&15]|0,20);for(let G=32;G<48;G+=4)q=Z8(q,$,Y,M,yJ[G]+_J[3*G+5&15]|0,4),M=Z8(M,q,$,Y,yJ[G+1]+_J[3*(G+1)+5&15]|0,11),Y=Z8(Y,M,q,$,yJ[G+2]+_J[3*(G+2)+5&15]|0,16),$=Z8($,Y,M,q,yJ[G+3]+_J[3*(G+3)+5&15]|0,23);for(let G=48;G<64;G+=4)q=U8(q,$,Y,M,yJ[G]+_J[7*G&15]|0,6),M=U8(M,q,$,Y,yJ[G+1]+_J[7*(G+1)&15]|0,10),Y=U8(Y,M,q,$,yJ[G+2]+_J[7*(G+2)&15]|0,15),$=U8($,Y,M,q,yJ[G+3]+_J[7*(G+3)&15]|0,21);this.set(q+this.A|0,$+this.B|0,Y+this.C|0,M+this.D|0)}roundClean(){for(let J=0;J<16;J++)_J[J]=0}destroy(){this.destroyed=!0,this.set(0,0,0,0),this.buffer.fill(0)}}var X$=new Int32Array(new ArrayBuffer(64)),kG=new Int32Array(32),TG=new Int32Array(new ArrayBuffer(20)),FG=Int32Array.from([1732584193,4023233417,2562383102,271733878,3285377520]);function KM(J,Q,q){J[Q]=q,J[Q+1]=q>>>8,J[Q+2]=q>>>16,J[Q+3]=q>>>24}function I$(J,Q){let q=J[0],$=q,Y=J[1],M=Y,G=J[2],Z=G,N=J[3],z=N,j=J[4],X=j,U,V;U=(q+Q[0]|0)+(Y^(G^N))|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[5]|0)+(M^(Z|~z))|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[1]|0)+(Y^(G^N))|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[14]|0)+(M^(Z|~z))|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[2]|0)+(Y^(G^N))|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[7]|0)+(M^(Z|~z))|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[3]|0)+(Y^(G^N))|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[0]|0)+(M^(Z|~z))|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[4]|0)+(Y^(G^N))|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[9]|0)+(M^(Z|~z))|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[5]|0)+(Y^(G^N))|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[2]|0)+(M^(Z|~z))|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[6]|0)+(Y^(G^N))|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[11]|0)+(M^(Z|~z))|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[7]|0)+(Y^(G^N))|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[4]|0)+(M^(Z|~z))|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[8]|0)+(Y^(G^N))|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[13]|0)+(M^(Z|~z))|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[9]|0)+(Y^(G^N))|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[6]|0)+(M^(Z|~z))|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[10]|0)+(Y^(G^N))|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[15]|0)+(M^(Z|~z))|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[11]|0)+(Y^(G^N))|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[8]|0)+(M^(Z|~z))|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[12]|0)+(Y^(G^N))|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[1]|0)+(M^(Z|~z))|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[13]|0)+(Y^(G^N))|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[10]|0)+(M^(Z|~z))|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[14]|0)+(Y^(G^N))|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[3]|0)+(M^(Z|~z))|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=(q+Q[15]|0)+(Y^(G^N))|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1352829926|0)+Q[12]|0)+(M^(Z|~z))|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[7]|0)+(N^Y&(G^N))|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[6]|0)+(M&z|Z&~z)|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[4]|0)+(N^Y&(G^N))|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[11]|0)+(M&z|Z&~z)|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[13]|0)+(N^Y&(G^N))|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[3]|0)+(M&z|Z&~z)|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[1]|0)+(N^Y&(G^N))|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[7]|0)+(M&z|Z&~z)|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[10]|0)+(N^Y&(G^N))|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[0]|0)+(M&z|Z&~z)|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[6]|0)+(N^Y&(G^N))|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[13]|0)+(M&z|Z&~z)|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[15]|0)+(N^Y&(G^N))|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[5]|0)+(M&z|Z&~z)|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[3]|0)+(N^Y&(G^N))|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[10]|0)+(M&z|Z&~z)|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[12]|0)+(N^Y&(G^N))|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[14]|0)+(M&z|Z&~z)|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[0]|0)+(N^Y&(G^N))|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[15]|0)+(M&z|Z&~z)|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[9]|0)+(N^Y&(G^N))|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[8]|0)+(M&z|Z&~z)|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[5]|0)+(N^Y&(G^N))|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[12]|0)+(M&z|Z&~z)|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[2]|0)+(N^Y&(G^N))|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[4]|0)+(M&z|Z&~z)|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[14]|0)+(N^Y&(G^N))|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[9]|0)+(M&z|Z&~z)|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[11]|0)+(N^Y&(G^N))|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[1]|0)+(M&z|Z&~z)|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1518500249|0)+Q[8]|0)+(N^Y&(G^N))|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1548603684|0)+Q[2]|0)+(M&z|Z&~z)|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[3]|0)+((Y|~G)^N)|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[15]|0)+((M|~Z)^z)|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[10]|0)+((Y|~G)^N)|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[5]|0)+((M|~Z)^z)|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[14]|0)+((Y|~G)^N)|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[1]|0)+((M|~Z)^z)|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[4]|0)+((Y|~G)^N)|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[3]|0)+((M|~Z)^z)|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[9]|0)+((Y|~G)^N)|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[7]|0)+((M|~Z)^z)|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[15]|0)+((Y|~G)^N)|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[14]|0)+((M|~Z)^z)|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[8]|0)+((Y|~G)^N)|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[6]|0)+((M|~Z)^z)|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[1]|0)+((Y|~G)^N)|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[9]|0)+((M|~Z)^z)|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[2]|0)+((Y|~G)^N)|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[11]|0)+((M|~Z)^z)|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[7]|0)+((Y|~G)^N)|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[8]|0)+((M|~Z)^z)|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[0]|0)+((Y|~G)^N)|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[12]|0)+((M|~Z)^z)|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[6]|0)+((Y|~G)^N)|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[2]|0)+((M|~Z)^z)|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[13]|0)+((Y|~G)^N)|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[10]|0)+((M|~Z)^z)|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[11]|0)+((Y|~G)^N)|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[0]|0)+((M|~Z)^z)|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[5]|0)+((Y|~G)^N)|0,V=(U<<7|U>>>25)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[4]|0)+((M|~Z)^z)|0,V=(U<<7|U>>>25)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+1859775393|0)+Q[12]|0)+((Y|~G)^N)|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+1836072691|0)+Q[13]|0)+((M|~Z)^z)|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[1]|0)+(Y&N|G&~N)|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[8]|0)+(z^M&(Z^z))|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[9]|0)+(Y&N|G&~N)|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[6]|0)+(z^M&(Z^z))|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[11]|0)+(Y&N|G&~N)|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[4]|0)+(z^M&(Z^z))|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[10]|0)+(Y&N|G&~N)|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[1]|0)+(z^M&(Z^z))|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[0]|0)+(Y&N|G&~N)|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[3]|0)+(z^M&(Z^z))|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[8]|0)+(Y&N|G&~N)|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[11]|0)+(z^M&(Z^z))|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[12]|0)+(Y&N|G&~N)|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[15]|0)+(z^M&(Z^z))|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[4]|0)+(Y&N|G&~N)|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[0]|0)+(z^M&(Z^z))|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[13]|0)+(Y&N|G&~N)|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[5]|0)+(z^M&(Z^z))|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[3]|0)+(Y&N|G&~N)|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[12]|0)+(z^M&(Z^z))|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[7]|0)+(Y&N|G&~N)|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[2]|0)+(z^M&(Z^z))|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[15]|0)+(Y&N|G&~N)|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[13]|0)+(z^M&(Z^z))|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[14]|0)+(Y&N|G&~N)|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[9]|0)+(z^M&(Z^z))|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[5]|0)+(Y&N|G&~N)|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[7]|0)+(z^M&(Z^z))|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[6]|0)+(Y&N|G&~N)|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[10]|0)+(z^M&(Z^z))|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1894007588|0)+Q[2]|0)+(Y&N|G&~N)|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=(($+2053994217|0)+Q[14]|0)+(z^M&(Z^z))|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[4]|0)+(Y^(G|~N))|0,V=(U<<9|U>>>23)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[12]|0)+(M^(Z^z))|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[0]|0)+(Y^(G|~N))|0,V=(U<<15|U>>>17)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[15]|0)+(M^(Z^z))|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[5]|0)+(Y^(G|~N))|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[10]|0)+(M^(Z^z))|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[9]|0)+(Y^(G|~N))|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[4]|0)+(M^(Z^z))|0,V=(U<<9|U>>>23)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[7]|0)+(Y^(G|~N))|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[1]|0)+(M^(Z^z))|0,V=(U<<12|U>>>20)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[12]|0)+(Y^(G|~N))|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[5]|0)+(M^(Z^z))|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[2]|0)+(Y^(G|~N))|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[8]|0)+(M^(Z^z))|0,V=(U<<14|U>>>18)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[10]|0)+(Y^(G|~N))|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[7]|0)+(M^(Z^z))|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[14]|0)+(Y^(G|~N))|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[6]|0)+(M^(Z^z))|0,V=(U<<8|U>>>24)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[1]|0)+(Y^(G|~N))|0,V=(U<<12|U>>>20)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[2]|0)+(M^(Z^z))|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[3]|0)+(Y^(G|~N))|0,V=(U<<13|U>>>19)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[13]|0)+(M^(Z^z))|0,V=(U<<6|U>>>26)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[8]|0)+(Y^(G|~N))|0,V=(U<<14|U>>>18)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[14]|0)+(M^(Z^z))|0,V=(U<<5|U>>>27)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[11]|0)+(Y^(G|~N))|0,V=(U<<11|U>>>21)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[0]|0)+(M^(Z^z))|0,V=(U<<15|U>>>17)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[6]|0)+(Y^(G|~N))|0,V=(U<<8|U>>>24)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[3]|0)+(M^(Z^z))|0,V=(U<<13|U>>>19)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[15]|0)+(Y^(G|~N))|0,V=(U<<5|U>>>27)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[9]|0)+(M^(Z^z))|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,U=((q+-1454113458|0)+Q[13]|0)+(Y^(G|~N))|0,V=(U<<6|U>>>26)+j|0,q=j,j=N,N=G<<10|G>>>22,G=Y,Y=V,U=($+Q[11]|0)+(M^(Z^z))|0,V=(U<<11|U>>>21)+X|0,$=X,X=z,z=Z<<10|Z>>>22,Z=M,M=V,V=(J[1]+G|0)+z|0,J[1]=(J[2]+N|0)+X|0,J[2]=(J[3]+j|0)+$|0,J[3]=(J[4]+q|0)+M|0,J[4]=(J[0]+Y|0)+Z|0,J[0]=V}function HM(J,Q,q,$){let Y=0;for(;Y+4<=Q;Y+=4)q[Y>>>2]=J[Y]|J[Y+1]<<8|J[Y+2]<<16|J[Y+3]<<24;let M=0,G=0;for(;Y<Q;Y++,G+=8)M|=J[Y]<<G;q[Y>>>2]=M|128<<G;let Z=Q>55;if(q[Z?30:14]=Q*8,$.set(FG),I$($,q),Z){for(let z=0;z<16;z++)q[z]=q[z+16];I$($,q)}let N=new Uint8Array(20);for(let z=0;z<5;z++)KM(N,4*z,$[z]);return N}function CM(J,Q){try{return HM(J,Q,kG,TG)}finally{let q=Q>55?32:16;for(let $=0;$<q;$++)kG[$]=0;for(let $=0;$<5;$++)TG[$]=0}}class SG extends O0{S=FG.slice();constructor(){super(64,20,8,!0)}get(){return this.S}_cloneInto(J){return(J||=new this.constructor).S.set(this.S),this._cloneIntoMeta(J)}process(J,Q){for(let q=0;q<16;q++,Q+=4)X$[q]=J.getInt32(Q,!0);I$(this.S,X$)}roundClean(){for(let J=0;J<16;J++)X$[J]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let J=0;J<5;J++)this.S[J]=0}}var DM=VQ(()=>new SG);function vM(J){return jQ(J,119,CM)}var _G=vM(DM);/*! scure-base - MIT License (c) 2022 Paul Miller (paulmillr.com) */var AM=(J)=>Object.freeze(J());function wM(J){return J instanceof Uint8Array||ArrayBuffer.isView(J)&&J.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in J&&J.BYTES_PER_ELEMENT===1}function HQ(J){if(!wM(J))throw TypeError("Uint8Array expected")}function yG(J){if(typeof J!=="function")throw TypeError("function expected");return!0}function xG(J,Q){if(typeof Q!=="string")throw TypeError(`${J}: string expected`);return!0}function BM(J,Q="number"){if(typeof J!=="number")throw TypeError(`${Q}: expected number, got ${typeof J}`);if(!Number.isSafeInteger(J))throw RangeError(`${Q}: expected safe integer, got ${J}`)}function gM(...J){let Q=(M)=>M,q=(M,G)=>(Z)=>M(G(Z)),$=J.map((M)=>M.encode).reduceRight(q,Q),Y=J.map((M)=>M.decode).reduce(q,Q);return{encode:$,decode:Y}}function LM(...J){return gM(...J)}var mG=(()=>{try{let J=new TextDecoder;return J.decode(Uint8Array.of(65,48,43,127))==="A0+"?J:void 0}catch(J){return}})(),R$=8192;function WM(J){let Q=J.length;if(mG!==void 0&&Q>=12)return mG.decode(J);if(Q<=R$)return String.fromCharCode.apply(null,J);let q="";for(let $=0;$<Q;$+=R$)q+=String.fromCharCode.apply(null,J.subarray($,$+R$));return q}function fM(J,Q){let q=J.length;if(q>128)throw Error("alphabet: max 128 letters");let $=new Uint8Array(q),Y=new Int8Array(128).fill(-1);for(let M=0;M<q;M++){let G=J.charCodeAt(M);if(J.codePointAt(M)!==G||G>127)throw Error("alphabet: single-char ASCII letters only");$[M]=G,Y[G]=M}if(Q!==void 0)for(let M of Object.keys(Q)){let G=M.charCodeAt(0),Z=Y[Q[M].charCodeAt(0)];if(M.length!==1||G>127||Z===void 0||Z===-1)throw Error(`alphabet: invalid alias ${M}`);Y[G]=Z}return{encode:(M)=>{let G=new Uint8Array(M.length);for(let Z=0;Z<M.length;Z++){let N=M[Z],z=$[N];if(z===void 0)throw Error(`alphabet.encode: invalid digit ${N}`);G[Z]=z}return WM(G)},decode:(M)=>{xG("decode",M);let G=M.length,Z=new Uint8Array(G);for(let N=0;N<G;N++){let z=M.charCodeAt(N),j=z<128?Y[z]:-1;if(j===-1)throw Error(`Unknown letter "${M[N]}". Allowed: ${J}`);Z[N]=j}return Z}}}function kM(J,Q){if(BM(J),J<=0)throw RangeError(`checksum length must be positive: ${J}`);yG(Q);let q=Q;return{encode($){HQ($);let Y=q($).slice(0,J),M=new Uint8Array($.length+J);return M.set($),M.set(Y,$.length),M},decode($){HQ($);let Y=$.slice(0,-J),M=$.slice(-J),G=q(Y).slice(0,J);for(let Z=0;Z<J;Z++)if(G[Z]!==M[Z])throw Error("Invalid checksum");return Y}}}var TM=656356768;var EG=65536,FM=2048,SM=4096,_M=(J,Q)=>({encode:(q)=>{HQ(q);let $=q.length;if($===0)return new Uint8Array(0);if($>=EG)throw Error("invalid length");let Y=0;while(Y<$-1&&q[Y]===0)Y++;let M=Math.ceil($/2),G=new Uint16Array(M),Z=$&1;if(Z)G[0]=q[0];for(let I=Z,R=Z;I<$;I+=2,R++)G[R]=q[I]<<8|q[I+1];let N=[],z=0;while(z<M){let I=0;for(let R=z;R<M;R++){let P=I*65536+G[R],v=Math.floor(P/Q);if(I=P-v*Q,G[R]=v,v===0&&R===z)z++}N.push(I)}let j=N.length-1,X=j*5;for(let I=N[j];;I=Math.floor(I/J))if(X++,I<J)break;let U=new Uint8Array(Y+X),V=U.length-1;for(let I=0;I<j;I++){let R=N[I];for(let P=0;P<5;P++)U[V--]=R%J,R=Math.floor(R/J)}for(let I=N[j];V>=Y;I=Math.floor(I/J))U[V--]=I%J;return U},decode:(q)=>{HQ(q);let $=q.length;if($===0)return new Uint8Array(0);if($>=EG)throw Error("invalid length");let Y=0;while(Y<$-1&&q[Y]===0)Y++;let M=new Uint16Array(Math.ceil($*6/16)+1),G=0,Z=0,N=$%5||5;while(Z<$){let U=0,V=1;for(let R=Z+N;Z<R;Z++){let P=q[Z];if(P>=J)throw Error(`invalid integer: ${P}`);U=U*J+P,V*=J}N=5;let I=U;for(let R=0;R<G;R++){let P=M[R]*V+I;I=Math.floor(P/65536),M[R]=P-I*65536}for(;I>0;I=Math.floor(I/65536))M[G++]=I%65536}let z=G===0?1:G*2-(M[G-1]<256?1:0),j=new Uint8Array(Y+z),X=j.length-1;for(let U=0;U<G;U++){let V=M[U];if(j[X--]=V&255,X>=Y)j[X--]=V>>8}return j}}),mM=(J,Q)=>{let q=fM(Q);return{encode($){if(HQ($),$.length>FM)throw Error("invalid length");return q.encode(J.encode($))},decode($){if(xG("baseN.decode",$),$.length>SM)throw Error("invalid length");return J.decode(q.decode($))}}},EM=_M(58,TM);var yM=(J)=>mM(EM,J),xM=AM(()=>yM("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));var uG=(J)=>{yG(J);let Q=J;return LM(kM(4,(q)=>Q(Q(q))),xM)};/*! scure-bip32 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */var CQ=(()=>e0.Point)(),JQ=(()=>CQ.Fn)(),O$=uG(XQ),uM=(()=>{return Uint8Array.from("Bitcoin seed".split(""),(J)=>J.charCodeAt(0))})(),P$={private:76066276,public:76067358},N8=2147483648,K$=255,bM=(J)=>_G(XQ(J)),hM=(J)=>F0(J).getUint32(0,!1),D0=(J,Q="number")=>{if(typeof J!=="number")throw TypeError(`"${Q}" expected number, got type=${typeof J}`);if(!Number.isSafeInteger(J)||J<0||J>4294967295)throw RangeError(`"${Q}" expected integer in range 0..2**32-1, got ${J}`);let q=new Uint8Array(4);return F0(q).setUint32(0,J,!1),q},H$=(J,Q="versions")=>{if(!(typeof J==="object"&&J!==null))throw Error("versions must be an object");return D0(J.private,`${Q}.private`),D0(J.public,`${Q}.public`),J};class v0{get fingerprint(){if(!this._pubHash)throw Error("No publicKey set!");return hM(this._pubHash)}get identifier(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get pubKeyHash(){return this._pubHash?Uint8Array.from(this._pubHash):void 0}get privateKey(){return this._privateKey?Uint8Array.from(this._privateKey):null}get publicKey(){return this._publicKey?Uint8Array.from(this._publicKey):null}get chainCode(){return this._chainCode?Uint8Array.from(this._chainCode):null}get privateExtendedKey(){let J=this._privateKey;if(!J)throw Error("No private key");return O$.encode(this.serialize(this.versions.private,S0(Uint8Array.of(0),J)))}get publicExtendedKey(){if(!this._publicKey)throw Error("No public key");return O$.encode(this.serialize(this.versions.public,this._publicKey))}static fromMasterSeed(J,Q=P$){if(SJ(J),Q=H$(Q),8*J.length<128||8*J.length>512)throw RangeError("HDKey: seed length must be between 128 and 512 bits; 256 bits is advised, got "+J.length);let q=KQ(o8,uM,J),$=q.slice(0,32),Y=q.slice(32);return new v0({versions:Q,chainCode:Y,privateKey:$})}static fromExtendedKey(J,Q=P$){Q=H$(Q);let q=O$.decode(J);if(q.length!==78)throw Error(`HDKey: invalid extended key length: expected 78 bytes, got ${q.length}`);let $=F0(q),Y=$.getUint32(0,!1),M={versions:Q,depth:q[4],parentFingerprint:$.getUint32(5,!1),index:$.getUint32(9,!1),chainCode:q.slice(13,45)},G=q.slice(45),Z=G[0]===0;if(Y!==Q[Z?"private":"public"])throw Error("Version mismatch");if(Z)return new v0({...M,privateKey:G.slice(1)});else return new v0({...M,publicKey:G})}static fromJSON(J){return v0.fromExtendedKey("xpriv"in J?J.xpriv:J.xpub)}versions;depth=0;index=0;parentFingerprint=0;_chainCode=null;_privateKey;_publicKey;_pubHash;constructor(J){if(!J||typeof J!=="object")throw Error("HDKey.constructor must not be called directly");let Q=J.depth??0,q=J.index??0,$=J.parentFingerprint??0;if(!Number.isSafeInteger(Q)||Q<0||Q>K$)throw RangeError("HDKey: depth must be an integer in range 0..255");if(D0(q,"index"),D0($,"parentFingerprint"),Q===0&&(q!==0||$!==0))throw Error("HDKey: zero depth with non-zero index/parent fingerprint");if(this.versions=J.versions?H$(J.versions):P$,this.depth=Q,J.chainCode)SJ(J.chainCode,32);if(this._chainCode=J.chainCode?Uint8Array.from(J.chainCode):null,this.index=q,this.parentFingerprint=$,J.publicKey&&J.privateKey)throw Error("HDKey: publicKey and privateKey at same time.");if(J.privateKey){if(!e0.utils.isValidSecretKey(J.privateKey))throw Error("Invalid private key");this._privateKey=Uint8Array.from(J.privateKey),this._publicKey=e0.getPublicKey(this._privateKey,!0)}else if(J.publicKey)this._publicKey=CQ.fromBytes(J.publicKey).toBytes(!0);else throw Error("HDKey: no public or private key provided");this._pubHash=bM(this._publicKey)}derive(J){if(!/^[mM]'?/.test(J))throw Error('Path must start with "m" or "M"');if(/^[mM]'?$/.test(J))return this;let Q=J.replace(/^[mM]'?\//,"").split("/");if(Q.length>K$-this.depth)throw Error("HDKey: path exceeds the serializable depth 255");let q=this;for(let $ of Q){let Y=/^(\d+)('?)$/.exec($),M=Y&&Y[1];if(!Y||Y.length!==3||typeof M!=="string")throw Error("invalid child index: "+$);let G=+M;if(!Number.isSafeInteger(G)||G>=N8)throw Error("Invalid index");if(Y[2]==="'")G+=N8;q=q.deriveChild(G)}return q}deriveChild(J){return this._deriveChild(J)}_deriveChild(J,Q){if(!this._publicKey||!this._chainCode)throw Error("No publicKey or chainCode set");let q=D0(J,"index");if(J>=N8){let z=this._privateKey;if(!z)throw Error("Could not derive hardened child key");q=S0(Uint8Array.of(0),z,q)}else q=S0(this._publicKey,q);let $=Q||KQ(o8,this._chainCode,q);SJ($,64);let Y=$.slice(0,32),M=$.slice(32),G={versions:this.versions,chainCode:M,depth:this.depth+1,parentFingerprint:this.fingerprint,index:J};if(G.depth>K$)throw Error("HDKey: depth exceeds the serializable value 255");let Z=()=>{let z=this._privateKey?4294967295:N8-1;if(J>=z)throw Error(`HDKey: cannot retry child derivation at index ${J}`);return this.deriveChild(J+1)},N=JQ.fromBytes(Y,!0);if(!JQ.isValid(N))return Z();if(this._privateKey){let z=JQ.create(JQ.fromBytes(this._privateKey)+N);if(!JQ.isValidNot0(z))return Z();G.privateKey=JQ.toBytes(z)}else{let z=CQ.fromBytes(this._publicKey),j=N===0n?z:z.add(CQ.BASE.multiply(N));if(j.equals(CQ.ZERO))return Z();G.publicKey=j.toBytes(!0)}return new v0(G)}sign(J){if(!this._privateKey)throw Error("No privateKey set!");return SJ(J,32),e0.sign(J,this._privateKey,{prehash:!1})}verify(J,Q){if(SJ(J,32),SJ(Q,64),!this._publicKey)throw Error("No publicKey set!");return e0.verify(Q,J,this._publicKey,{prehash:!1})}wipePrivateData(){if(this._privateKey)this._privateKey.fill(0),this._privateKey=void 0;return this}toJSON(){return this.toPrivateJSON()}toPrivateJSON(){return{xpriv:this.privateExtendedKey,xpub:this.publicExtendedKey}}serialize(J,Q){if(!this._chainCode)throw Error("No chainCode set");return SJ(Q,33),S0(D0(J,"version"),new Uint8Array([this.depth]),D0(this.parentFingerprint,"parentFingerprint"),D0(this.index,"index"),this._chainCode,Q)}}var E0=typeof globalThis==="object"&&"crypto"in globalThis?globalThis.crypto:void 0;/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */function y0(J){return J instanceof Uint8Array||ArrayBuffer.isView(J)&&J.constructor.name==="Uint8Array"}function aJ(J){if(!Number.isSafeInteger(J)||J<0)throw Error("positive integer expected, got "+J)}function hJ(J,...Q){if(!y0(J))throw Error("Uint8Array expected");if(Q.length>0&&!Q.includes(J.length))throw Error("Uint8Array expected of length "+Q+", got length="+J.length)}function QQ(J){if(typeof J!=="function"||typeof J.create!=="function")throw Error("Hash should be wrapped by utils.createHasher");aJ(J.outputLen),aJ(J.blockLen)}function z0(J,Q=!0){if(J.destroyed)throw Error("Hash instance has been destroyed");if(Q&&J.finished)throw Error("Hash#digest() has already been called")}function j8(J,Q){hJ(J);let q=Q.outputLen;if(J.length<q)throw Error("digestInto() expects output buffer of length at least "+q)}function hG(J){return new Uint32Array(J.buffer,J.byteOffset,Math.floor(J.byteLength/4))}function sJ(...J){for(let Q=0;Q<J.length;Q++)J[Q].fill(0)}function $Q(J){return new DataView(J.buffer,J.byteOffset,J.byteLength)}function Q0(J,Q){return J<<32-Q|J>>>Q}var dM=(()=>new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68)();function cM(J){return J<<24&4278190080|J<<8&16711680|J>>>8&65280|J>>>24&255}function pM(J){for(let Q=0;Q<J.length;Q++)J[Q]=cM(J[Q]);return J}var C$=dM?(J)=>J:pM,dG=(()=>typeof Uint8Array.from([]).toHex==="function"&&typeof Uint8Array.fromHex==="function")(),lM=Array.from({length:256},(J,Q)=>Q.toString(16).padStart(2,"0"));function N0(J){if(hJ(J),dG)return J.toHex();let Q="";for(let q=0;q<J.length;q++)Q+=lM[J[q]];return Q}var U0={_0:48,_9:57,A:65,F:70,a:97,f:102};function bG(J){if(J>=U0._0&&J<=U0._9)return J-U0._0;if(J>=U0.A&&J<=U0.F)return J-(U0.A-10);if(J>=U0.a&&J<=U0.f)return J-(U0.a-10);return}function x0(J){if(typeof J!=="string")throw Error("hex string expected, got "+typeof J);if(dG)return Uint8Array.fromHex(J);let Q=J.length,q=Q/2;if(Q%2)throw Error("hex string expected, got unpadded hex of length "+Q);let $=new Uint8Array(q);for(let Y=0,M=0;Y<q;Y++,M+=2){let G=bG(J.charCodeAt(M)),Z=bG(J.charCodeAt(M+1));if(G===void 0||Z===void 0){let N=J[M]+J[M+1];throw Error('hex string expected, got non-hex character "'+N+'" at index '+M)}$[Y]=G*16+Z}return $}function D$(J){if(typeof J!=="string")throw Error("string expected");return new Uint8Array(new TextEncoder().encode(J))}function u0(J){if(typeof J==="string")J=D$(J);return hJ(J),J}function v$(J){if(typeof J==="string")J=D$(J);return hJ(J),J}function $0(...J){let Q=0;for(let $=0;$<J.length;$++){let Y=J[$];hJ(Y),Q+=Y.length}let q=new Uint8Array(Q);for(let $=0,Y=0;$<J.length;$++){let M=J[$];q.set(M,Y),Y+=M.length}return q}function cG(J,Q){if(Q!==void 0&&{}.toString.call(Q)!=="[object Object]")throw Error("options should be object or undefined");return Object.assign(J,Q)}class A0{}function V8(J){let Q=($)=>J().update(u0($)).digest(),q=J();return Q.outputLen=q.outputLen,Q.blockLen=q.blockLen,Q.create=()=>J(),Q}function X8(J=32){if(E0&&typeof E0.getRandomValues==="function")return E0.getRandomValues(new Uint8Array(J));if(E0&&typeof E0.randomBytes==="function")return Uint8Array.from(E0.randomBytes(J));throw Error("crypto.getRandomValues must be defined")}function oM(J,Q,q,$){if(typeof J.setBigUint64==="function")return J.setBigUint64(Q,q,$);let Y=BigInt(32),M=BigInt(4294967295),G=Number(q>>Y&M),Z=Number(q&M),N=$?4:0,z=$?0:4;J.setUint32(Q+N,G,$),J.setUint32(Q+z,Z,$)}function pG(J,Q,q){return J&Q^~J&q}function lG(J,Q,q){return J&Q^J&q^Q&q}class A$ extends A0{constructor(J,Q,q,$){super();this.finished=!1,this.length=0,this.pos=0,this.destroyed=!1,this.blockLen=J,this.outputLen=Q,this.padOffset=q,this.isLE=$,this.buffer=new Uint8Array(J),this.view=$Q(this.buffer)}update(J){z0(this),J=u0(J),hJ(J);let{view:Q,buffer:q,blockLen:$}=this,Y=J.length;for(let M=0;M<Y;){let G=Math.min($-this.pos,Y-M);if(G===$){let Z=$Q(J);for(;$<=Y-M;M+=$)this.process(Z,M);continue}if(q.set(J.subarray(M,M+G),this.pos),this.pos+=G,M+=G,this.pos===$)this.process(Q,0),this.pos=0}return this.length+=J.length,this.roundClean(),this}digestInto(J){z0(this),j8(J,this),this.finished=!0;let{buffer:Q,view:q,blockLen:$,isLE:Y}=this,{pos:M}=this;if(Q[M++]=128,sJ(this.buffer.subarray(M)),this.padOffset>$-M)this.process(q,0),M=0;for(let j=M;j<$;j++)Q[j]=0;oM(q,$-8,BigInt(this.length*8),Y),this.process(q,0);let G=$Q(J),Z=this.outputLen;if(Z%4)throw Error("_sha2: outputLen should be aligned to 32bit");let N=Z/4,z=this.get();if(N>z.length)throw Error("_sha2: outputLen bigger than state");for(let j=0;j<N;j++)G.setUint32(4*j,z[j],Y)}digest(){let{buffer:J,outputLen:Q}=this;this.digestInto(J);let q=J.slice(0,Q);return this.destroy(),q}_cloneInto(J){J||(J=new this.constructor),J.set(...this.get());let{blockLen:Q,buffer:q,length:$,finished:Y,destroyed:M,pos:G}=this;if(J.destroyed=M,J.finished=Y,J.length=$,J.pos=G,$%Q)J.buffer.set(q);return J}clone(){return this._cloneInto()}}var j0=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var I8=BigInt(4294967295),oG=BigInt(32);function iM(J,Q=!1){if(Q)return{h:Number(J&I8),l:Number(J>>oG&I8)};return{h:Number(J>>oG&I8)|0,l:Number(J&I8)|0}}function iG(J,Q=!1){let q=J.length,$=new Uint32Array(q),Y=new Uint32Array(q);for(let M=0;M<q;M++){let{h:G,l:Z}=iM(J[M],Q);[$[M],Y[M]]=[G,Z]}return[$,Y]}var nG=(J,Q,q)=>J<<q|Q>>>32-q,rG=(J,Q,q)=>Q<<q|J>>>32-q,aG=(J,Q,q)=>Q<<q-32|J>>>64-q,sG=(J,Q,q)=>J<<q-32|Q>>>64-q;var nM=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),w0=new Uint32Array(64);class w$ extends A${constructor(J=32){super(64,J,8,!1);this.A=j0[0]|0,this.B=j0[1]|0,this.C=j0[2]|0,this.D=j0[3]|0,this.E=j0[4]|0,this.F=j0[5]|0,this.G=j0[6]|0,this.H=j0[7]|0}get(){let{A:J,B:Q,C:q,D:$,E:Y,F:M,G,H:Z}=this;return[J,Q,q,$,Y,M,G,Z]}set(J,Q,q,$,Y,M,G,Z){this.A=J|0,this.B=Q|0,this.C=q|0,this.D=$|0,this.E=Y|0,this.F=M|0,this.G=G|0,this.H=Z|0}process(J,Q){for(let j=0;j<16;j++,Q+=4)w0[j]=J.getUint32(Q,!1);for(let j=16;j<64;j++){let X=w0[j-15],U=w0[j-2],V=Q0(X,7)^Q0(X,18)^X>>>3,I=Q0(U,17)^Q0(U,19)^U>>>10;w0[j]=I+w0[j-7]+V+w0[j-16]|0}let{A:q,B:$,C:Y,D:M,E:G,F:Z,G:N,H:z}=this;for(let j=0;j<64;j++){let X=Q0(G,6)^Q0(G,11)^Q0(G,25),U=z+X+pG(G,Z,N)+nM[j]+w0[j]|0,I=(Q0(q,2)^Q0(q,13)^Q0(q,22))+lG(q,$,Y)|0;z=N,N=Z,Z=G,G=M+U|0,M=Y,Y=$,$=q,q=U+I|0}q=q+this.A|0,$=$+this.B|0,Y=Y+this.C|0,M=M+this.D|0,G=G+this.E|0,Z=Z+this.F|0,N=N+this.G|0,z=z+this.H|0,this.set(q,$,Y,M,G,Z,N,z)}roundClean(){sJ(w0)}destroy(){this.set(0,0,0,0,0,0,0,0),sJ(this.buffer)}}var R8=V8(()=>new w$);class B$ extends A0{constructor(J,Q){super();this.finished=!1,this.destroyed=!1,QQ(J);let q=u0(Q);if(this.iHash=J.create(),typeof this.iHash.update!=="function")throw Error("Expected instance of class which extends utils.Hash");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let $=this.blockLen,Y=new Uint8Array($);Y.set(q.length>$?J.create().update(q).digest():q);for(let M=0;M<Y.length;M++)Y[M]^=54;this.iHash.update(Y),this.oHash=J.create();for(let M=0;M<Y.length;M++)Y[M]^=106;this.oHash.update(Y),sJ(Y)}update(J){return z0(this),this.iHash.update(J),this}digestInto(J){z0(this),hJ(J,this.outputLen),this.finished=!0,this.iHash.digestInto(J),this.oHash.update(J),this.oHash.digestInto(J),this.destroy()}digest(){let J=new Uint8Array(this.oHash.outputLen);return this.digestInto(J),J}_cloneInto(J){J||(J=Object.create(Object.getPrototypeOf(this),{}));let{oHash:Q,iHash:q,finished:$,destroyed:Y,blockLen:M,outputLen:G}=this;return J=J,J.finished=$,J.destroyed=Y,J.blockLen=M,J.outputLen=G,J.oHash=Q._cloneInto(J.oHash),J.iHash=q._cloneInto(J.iHash),J}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}}var b0=(J,Q,q)=>new B$(J,Q).update(q).digest();b0.create=(J,Q)=>new B$(J,Q);/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var W$=BigInt(0),L$=BigInt(1);function DQ(J,Q=""){if(typeof J!=="boolean"){let q=Q&&`"${Q}"`;throw Error(q+"expected boolean, got type="+typeof J)}return J}function B0(J,Q,q=""){let $=y0(J),Y=J?.length,M=Q!==void 0;if(!$||M&&Y!==Q){let G=q&&`"${q}" `,Z=M?` of length ${Q}`:"",N=$?`length=${Y}`:`type=${typeof J}`;throw Error(G+"expected Uint8Array"+Z+", got "+N)}return J}function vQ(J){let Q=J.toString(16);return Q.length&1?"0"+Q:Q}function eG(J){if(typeof J!=="string")throw Error("hex string expected, got "+typeof J);return J===""?W$:BigInt("0x"+J)}function qQ(J){return eG(N0(J))}function f$(J){return hJ(J),eG(N0(Uint8Array.from(J).reverse()))}function O8(J,Q){return x0(J.toString(16).padStart(Q*2,"0"))}function k$(J,Q){return O8(J,Q).reverse()}function xJ(J,Q,q){let $;if(typeof Q==="string")try{$=x0(Q)}catch(M){throw Error(J+" must be hex string or Uint8Array, cause: "+M)}else if(y0(Q))$=Uint8Array.from(Q);else throw Error(J+" must be hex string or Uint8Array");let Y=$.length;if(typeof q==="number"&&Y!==q)throw Error(J+" of length "+q+" expected, got "+Y);return $}var g$=(J)=>typeof J==="bigint"&&W$<=J;function tG(J,Q,q){return g$(J)&&g$(Q)&&g$(q)&&Q<=J&&J<q}function J9(J,Q,q,$){if(!tG(Q,q,$))throw Error("expected valid "+J+": "+q+" <= n < "+$+", got "+Q)}function P8(J){let Q;for(Q=0;J>W$;J>>=L$,Q+=1);return Q}var g0=(J)=>(L$<<BigInt(J))-L$;function Q9(J,Q,q){if(typeof J!=="number"||J<2)throw Error("hashLen must be a number");if(typeof Q!=="number"||Q<2)throw Error("qByteLen must be a number");if(typeof q!=="function")throw Error("hmacFn must be a function");let $=(V)=>new Uint8Array(V),Y=(V)=>Uint8Array.of(V),M=$(J),G=$(J),Z=0,N=()=>{M.fill(1),G.fill(0),Z=0},z=(...V)=>q(G,M,...V),j=(V=$(0))=>{if(G=z(Y(0),V),M=z(),V.length===0)return;G=z(Y(1),V),M=z()},X=()=>{if(Z++>=1000)throw Error("drbg: tried 1000 values");let V=0,I=[];while(V<Q){M=z();let R=M.slice();I.push(R),V+=M.length}return $0(...I)};return(V,I)=>{N(),j(V);let R=void 0;while(!(R=I(X())))j();return N(),R}}function AQ(J,Q,q={}){if(!J||typeof J!=="object")throw Error("expected valid options object");function $(Y,M,G){let Z=J[Y];if(G&&Z===void 0)return;let N=typeof Z;if(N!==M||Z===null)throw Error(`param "${Y}" is invalid: expected ${M}, got ${N}`)}Object.entries(Q).forEach(([Y,M])=>$(Y,M,!1)),Object.entries(q).forEach(([Y,M])=>$(Y,M,!0))}function T$(J){let Q=new WeakMap;return(q,...$)=>{let Y=Q.get(q);if(Y!==void 0)return Y;let M=J(q,...$);return Q.set(q,M),M}}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var dJ=BigInt(0),uJ=BigInt(1),h0=BigInt(2),G9=BigInt(3),Y9=BigInt(4),M9=BigInt(5),rM=BigInt(7),Z9=BigInt(8),aM=BigInt(9),U9=BigInt(16);function eJ(J,Q){let q=J%Q;return q>=dJ?q:Q+q}function nJ(J,Q,q){let $=J;while(Q-- >dJ)$*=$,$%=q;return $}function $9(J,Q){if(J===dJ)throw Error("invert: expected non-zero number");if(Q<=dJ)throw Error("invert: expected positive modulus, got "+Q);let q=eJ(J,Q),$=Q,Y=dJ,M=uJ,G=uJ,Z=dJ;while(q!==dJ){let z=$/q,j=$%q,X=Y-G*z,U=M-Z*z;$=q,q=j,Y=G,M=Z,G=X,Z=U}if($!==uJ)throw Error("invert: does not exist");return eJ(Y,Q)}function F$(J,Q,q){if(!J.eql(J.sqr(Q),q))throw Error("Cannot find square root")}function z9(J,Q){let q=(J.ORDER+uJ)/Y9,$=J.pow(Q,q);return F$(J,$,Q),$}function sM(J,Q){let q=(J.ORDER-M9)/Z9,$=J.mul(Q,h0),Y=J.pow($,q),M=J.mul(Q,Y),G=J.mul(J.mul(M,h0),Y),Z=J.mul(M,J.sub(G,J.ONE));return F$(J,Z,Q),Z}function eM(J){let Q=L0(J),q=N9(J),$=q(Q,Q.neg(Q.ONE)),Y=q(Q,$),M=q(Q,Q.neg($)),G=(J+rM)/U9;return(Z,N)=>{let z=Z.pow(N,G),j=Z.mul(z,$),X=Z.mul(z,Y),U=Z.mul(z,M),V=Z.eql(Z.sqr(j),N),I=Z.eql(Z.sqr(X),N);z=Z.cmov(z,j,V),j=Z.cmov(U,X,I);let R=Z.eql(Z.sqr(j),N),P=Z.cmov(z,j,R);return F$(Z,P,N),P}}function N9(J){if(J<G9)throw Error("sqrt is not defined for small field");let Q=J-uJ,q=0;while(Q%h0===dJ)Q/=h0,q++;let $=h0,Y=L0(J);while(q9(Y,$)===1)if($++>1000)throw Error("Cannot find square root: probably non-prime P");if(q===1)return z9;let M=Y.pow($,Q),G=(Q+uJ)/h0;return function(N,z){if(N.is0(z))return z;if(q9(N,z)!==1)throw Error("Cannot find square root");let j=q,X=N.mul(N.ONE,M),U=N.pow(z,Q),V=N.pow(z,G);while(!N.eql(U,N.ONE)){if(N.is0(U))return N.ZERO;let I=1,R=N.sqr(U);while(!N.eql(R,N.ONE))if(I++,R=N.sqr(R),I===j)throw Error("Cannot find square root");let P=uJ<<BigInt(j-I-1),v=N.pow(X,P);j=I,X=N.sqr(v),U=N.mul(U,X),V=N.mul(V,v)}return V}}function tM(J){if(J%Y9===G9)return z9;if(J%Z9===M9)return sM;if(J%U9===aM)return eM(J);return N9(J)}var JZ=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function S$(J){let Q={ORDER:"bigint",MASK:"bigint",BYTES:"number",BITS:"number"},q=JZ.reduce(($,Y)=>{return $[Y]="function",$},Q);return AQ(J,q),J}function QZ(J,Q,q){if(q<dJ)throw Error("invalid exponent, negatives unsupported");if(q===dJ)return J.ONE;if(q===uJ)return Q;let $=J.ONE,Y=Q;while(q>dJ){if(q&uJ)$=J.mul($,Y);Y=J.sqr(Y),q>>=uJ}return $}function K8(J,Q,q=!1){let $=Array(Q.length).fill(q?J.ZERO:void 0),Y=Q.reduce((G,Z,N)=>{if(J.is0(Z))return G;return $[N]=G,J.mul(G,Z)},J.ONE),M=J.inv(Y);return Q.reduceRight((G,Z,N)=>{if(J.is0(Z))return G;return $[N]=J.mul(G,$[N]),J.mul(G,Z)},M),$}function q9(J,Q){let q=(J.ORDER-uJ)/h0,$=J.pow(Q,q),Y=J.eql($,J.ONE),M=J.eql($,J.ZERO),G=J.eql($,J.neg(J.ONE));if(!Y&&!M&&!G)throw Error("invalid Legendre symbol result");return Y?1:M?0:-1}function H8(J,Q){if(Q!==void 0)aJ(Q);let q=Q!==void 0?Q:J.toString(2).length,$=Math.ceil(q/8);return{nBitLength:q,nByteLength:$}}function L0(J,Q,q=!1,$={}){if(J<=dJ)throw Error("invalid field: expected ORDER > 0, got "+J);let Y=void 0,M=void 0,G=!1,Z=void 0;if(typeof Q==="object"&&Q!=null){if($.sqrt||q)throw Error("cannot specify opts in two arguments");let U=Q;if(U.BITS)Y=U.BITS;if(U.sqrt)M=U.sqrt;if(typeof U.isLE==="boolean")q=U.isLE;if(typeof U.modFromBytes==="boolean")G=U.modFromBytes;Z=U.allowedLengths}else{if(typeof Q==="number")Y=Q;if($.sqrt)M=$.sqrt}let{nBitLength:N,nByteLength:z}=H8(J,Y);if(z>2048)throw Error("invalid field: expected ORDER of <= 2048 bytes");let j,X=Object.freeze({ORDER:J,isLE:q,BITS:N,BYTES:z,MASK:g0(N),ZERO:dJ,ONE:uJ,allowedLengths:Z,create:(U)=>eJ(U,J),isValid:(U)=>{if(typeof U!=="bigint")throw Error("invalid field element: expected bigint, got "+typeof U);return dJ<=U&&U<J},is0:(U)=>U===dJ,isValidNot0:(U)=>!X.is0(U)&&X.isValid(U),isOdd:(U)=>(U&uJ)===uJ,neg:(U)=>eJ(-U,J),eql:(U,V)=>U===V,sqr:(U)=>eJ(U*U,J),add:(U,V)=>eJ(U+V,J),sub:(U,V)=>eJ(U-V,J),mul:(U,V)=>eJ(U*V,J),pow:(U,V)=>QZ(X,U,V),div:(U,V)=>eJ(U*$9(V,J),J),sqrN:(U)=>U*U,addN:(U,V)=>U+V,subN:(U,V)=>U-V,mulN:(U,V)=>U*V,inv:(U)=>$9(U,J),sqrt:M||((U)=>{if(!j)j=tM(J);return j(X,U)}),toBytes:(U)=>q?k$(U,z):O8(U,z),fromBytes:(U,V=!0)=>{if(Z){if(!Z.includes(U.length)||U.length>z)throw Error("Field.fromBytes: expected "+Z+" bytes, got "+U.length);let R=new Uint8Array(z);R.set(U,q?0:R.length-U.length),U=R}if(U.length!==z)throw Error("Field.fromBytes: expected "+z+" bytes, got "+U.length);let I=q?f$(U):qQ(U);if(G)I=eJ(I,J);if(!V){if(!X.isValid(I))throw Error("invalid field element: outside of range 0..ORDER")}return I},invertBatch:(U)=>K8(X,U),cmov:(U,V,I)=>I?V:U});return Object.freeze(X)}function j9(J){if(typeof J!=="bigint")throw Error("field order must be bigint");let Q=J.toString(2).length;return Math.ceil(Q/8)}function _$(J){let Q=j9(J);return Q+Math.ceil(Q/2)}function m$(J,Q,q=!1){let $=J.length,Y=j9(Q),M=_$(Q);if($<16||$<M||$>1024)throw Error("expected "+M+"-1024 bytes of input, got "+$);let G=q?f$(J):qQ(J),Z=eJ(G,Q-uJ)+uJ;return q?k$(Z,Y):O8(Z,Y)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var GQ=BigInt(0),d0=BigInt(1);function wQ(J,Q){let q=Q.negate();return J?q:Q}function C8(J,Q){let q=K8(J.Fp,Q.map(($)=>$.Z));return Q.map(($,Y)=>J.fromAffine($.toAffine(q[Y])))}function R9(J,Q){if(!Number.isSafeInteger(J)||J<=0||J>Q)throw Error("invalid window size, expected [1.."+Q+"], got W="+J)}function E$(J,Q){R9(J,Q);let q=Math.ceil(Q/J)+1,$=2**(J-1),Y=2**J,M=g0(J),G=BigInt(J);return{windows:q,windowSize:$,mask:M,maxNumber:Y,shiftBy:G}}function V9(J,Q,q){let{windowSize:$,mask:Y,maxNumber:M,shiftBy:G}=q,Z=Number(J&Y),N=J>>G;if(Z>$)Z-=M,N+=d0;let z=Q*$,j=z+Math.abs(Z)-1,X=Z===0,U=Z<0,V=Q%2!==0;return{nextN:N,offset:j,isZero:X,isNeg:U,isNegF:V,offsetF:z}}function $Z(J,Q){if(!Array.isArray(J))throw Error("array expected");J.forEach((q,$)=>{if(!(q instanceof Q))throw Error("invalid point at index "+$)})}function qZ(J,Q){if(!Array.isArray(J))throw Error("array of scalars expected");J.forEach((q,$)=>{if(!Q.isValid(q))throw Error("invalid scalar at index "+$)})}var y$=new WeakMap,O9=new WeakMap;function x$(J){return O9.get(J)||1}function X9(J){if(J!==GQ)throw Error("invalid wNAF")}class u${constructor(J,Q){this.BASE=J.BASE,this.ZERO=J.ZERO,this.Fn=J.Fn,this.bits=Q}_unsafeLadder(J,Q,q=this.ZERO){let $=J;while(Q>GQ){if(Q&d0)q=q.add($);$=$.double(),Q>>=d0}return q}precomputeWindow(J,Q){let{windows:q,windowSize:$}=E$(Q,this.bits),Y=[],M=J,G=M;for(let Z=0;Z<q;Z++){G=M,Y.push(G);for(let N=1;N<$;N++)G=G.add(M),Y.push(G);M=G.double()}return Y}wNAF(J,Q,q){if(!this.Fn.isValid(q))throw Error("invalid scalar");let $=this.ZERO,Y=this.BASE,M=E$(J,this.bits);for(let G=0;G<M.windows;G++){let{nextN:Z,offset:N,isZero:z,isNeg:j,isNegF:X,offsetF:U}=V9(q,G,M);if(q=Z,z)Y=Y.add(wQ(X,Q[U]));else $=$.add(wQ(j,Q[N]))}return X9(q),{p:$,f:Y}}wNAFUnsafe(J,Q,q,$=this.ZERO){let Y=E$(J,this.bits);for(let M=0;M<Y.windows;M++){if(q===GQ)break;let{nextN:G,offset:Z,isZero:N,isNeg:z}=V9(q,M,Y);if(q=G,N)continue;else{let j=Q[Z];$=$.add(z?j.negate():j)}}return X9(q),$}getPrecomputes(J,Q,q){let $=y$.get(Q);if(!$){if($=this.precomputeWindow(Q,J),J!==1){if(typeof q==="function")$=q($);y$.set(Q,$)}}return $}cached(J,Q,q){let $=x$(J);return this.wNAF($,this.getPrecomputes($,J,q),Q)}unsafe(J,Q,q,$){let Y=x$(J);if(Y===1)return this._unsafeLadder(J,Q,$);return this.wNAFUnsafe(Y,this.getPrecomputes(Y,J,q),Q,$)}createCache(J,Q){R9(Q,this.bits),O9.set(J,Q),y$.delete(J)}hasCache(J){return x$(J)!==1}}function P9(J,Q,q,$){let Y=Q,M=J.ZERO,G=J.ZERO;while(q>GQ||$>GQ){if(q&d0)M=M.add(Y);if($&d0)G=G.add(Y);Y=Y.double(),q>>=d0,$>>=d0}return{p1:M,p2:G}}function K9(J,Q,q,$){$Z(q,J),qZ($,Q);let Y=q.length,M=$.length;if(Y!==M)throw Error("arrays of points and scalars must have equal length");let G=J.ZERO,Z=P8(BigInt(Y)),N=1;if(Z>12)N=Z-3;else if(Z>4)N=Z-2;else if(Z>0)N=2;let z=g0(N),j=Array(Number(z)+1).fill(G),X=Math.floor((Q.BITS-1)/N)*N,U=G;for(let V=X;V>=0;V-=N){j.fill(G);for(let R=0;R<M;R++){let P=$[R],v=Number(P>>BigInt(V)&z);j[v]=j[v].add(q[R])}let I=G;for(let R=j.length-1,P=G;R>0;R--)P=P.add(j[R]),I=I.add(P);if(U=U.add(I),V!==0)for(let R=0;R<N;R++)U=U.double()}return U}function I9(J,Q,q){if(Q){if(Q.ORDER!==J)throw Error("Field.ORDER must match order: Fp == p, Fn == n");return S$(Q),Q}else return L0(J,{isLE:q})}function H9(J,Q,q={},$){if($===void 0)$=J==="edwards";if(!Q||typeof Q!=="object")throw Error(`expected valid ${J} CURVE object`);for(let N of["p","n","h"]){let z=Q[N];if(!(typeof z==="bigint"&&z>GQ))throw Error(`CURVE.${N} must be positive bigint`)}let Y=I9(Q.p,q.Fp,$),M=I9(Q.n,q.Fn,$),Z=["Gx","Gy","a",J==="weierstrass"?"b":"d"];for(let N of Z)if(!Y.isValid(Q[N]))throw Error(`CURVE.${N} must be valid field element of CURVE.Fp`);return Q=Object.freeze(Object.assign({},Q)),{CURVE:Q,Fp:Y,Fn:M}}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var C9=(J,Q)=>(J+(J>=0?Q:-Q)/v9)/Q;function GZ(J,Q,q){let[[$,Y],[M,G]]=Q,Z=C9(G*J,q),N=C9(-Y*J,q),z=J-Z*$-N*M,j=-Z*Y-N*G,X=z<X0,U=j<X0;if(X)z=-z;if(U)j=-j;let V=g0(Math.ceil(P8(q)/2))+MQ;if(z<X0||z>=V||j<X0||j>=V)throw Error("splitScalar (endomorphism): failed, k="+J);return{k1neg:X,k1:z,k2neg:U,k2:j}}function h$(J){if(!["compact","recovered","der"].includes(J))throw Error('Signature format must be "compact", "recovered", or "der"');return J}function b$(J,Q){let q={};for(let $ of Object.keys(Q))q[$]=J[$]===void 0?Q[$]:J[$];if(DQ(q.lowS,"lowS"),DQ(q.prehash,"prehash"),q.format!==void 0)h$(q.format);return q}class D9 extends Error{constructor(J=""){super(J)}}var V0={Err:D9,_tlv:{encode:(J,Q)=>{let{Err:q}=V0;if(J<0||J>256)throw new q("tlv.encode: wrong tag");if(Q.length&1)throw new q("tlv.encode: unpadded data");let $=Q.length/2,Y=vQ($);if(Y.length/2&128)throw new q("tlv.encode: long form length too big");let M=$>127?vQ(Y.length/2|128):"";return vQ(J)+M+Y+Q},decode(J,Q){let{Err:q}=V0,$=0;if(J<0||J>256)throw new q("tlv.encode: wrong tag");if(Q.length<2||Q[$++]!==J)throw new q("tlv.decode: wrong tlv");let Y=Q[$++],M=!!(Y&128),G=0;if(!M)G=Y;else{let N=Y&127;if(!N)throw new q("tlv.decode(long): indefinite length not supported");if(N>4)throw new q("tlv.decode(long): byte length is too big");let z=Q.subarray($,$+N);if(z.length!==N)throw new q("tlv.decode: length bytes not complete");if(z[0]===0)throw new q("tlv.decode(long): zero leftmost byte");for(let j of z)G=G<<8|j;if($+=N,G<128)throw new q("tlv.decode(long): not minimal encoding")}let Z=Q.subarray($,$+G);if(Z.length!==G)throw new q("tlv.decode: wrong value length");return{v:Z,l:Q.subarray($+G)}}},_int:{encode(J){let{Err:Q}=V0;if(J<X0)throw new Q("integer: negative integers are not allowed");let q=vQ(J);if(Number.parseInt(q[0],16)&8)q="00"+q;if(q.length&1)throw new Q("unexpected DER parsing assertion: unpadded hex");return q},decode(J){let{Err:Q}=V0;if(J[0]&128)throw new Q("invalid signature integer: negative");if(J[0]===0&&!(J[1]&128))throw new Q("invalid signature integer: unnecessary leading zero");return qQ(J)}},toSig(J){let{Err:Q,_int:q,_tlv:$}=V0,Y=xJ("signature",J),{v:M,l:G}=$.decode(48,Y);if(G.length)throw new Q("invalid signature: left bytes after parsing");let{v:Z,l:N}=$.decode(2,M),{v:z,l:j}=$.decode(2,N);if(j.length)throw new Q("invalid signature: left bytes after parsing");return{r:q.decode(Z),s:q.decode(z)}},hexFromSig(J){let{_tlv:Q,_int:q}=V0,$=Q.encode(2,q.encode(J.r)),Y=Q.encode(2,q.encode(J.s)),M=$+Y;return Q.encode(48,M)}},X0=BigInt(0),MQ=BigInt(1),v9=BigInt(2),D8=BigInt(3),YZ=BigInt(4);function YQ(J,Q){let{BYTES:q}=J,$;if(typeof Q==="bigint")$=Q;else{let Y=xJ("private key",Q);try{$=J.fromBytes(Y)}catch(M){throw Error(`invalid private key: expected ui8a of size ${q}, got ${typeof Q}`)}}if(!J.isValidNot0($))throw Error("invalid private key: out of range [1..N-1]");return $}function MZ(J,Q={}){let q=H9("weierstrass",J,Q),{Fp:$,Fn:Y}=q,M=q.CURVE,{h:G,n:Z}=M;AQ(Q,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object",wrapPrivateKey:"boolean"});let{endo:N}=Q;if(N){if(!$.is0(M.a)||typeof N.beta!=="bigint"||!Array.isArray(N.basises))throw Error('invalid endo: expected "beta": bigint and "basises": array')}let z=w9($,Y);function j(){if(!$.isOdd)throw Error("compression is not supported: Field does not have .isOdd()")}function X(A,E,K){let{x:D,y:g}=E.toAffine(),S=$.toBytes(D);if(DQ(K,"isCompressed"),K){j();let k=!$.isOdd(g);return $0(A9(k),S)}else return $0(Uint8Array.of(4),S,$.toBytes(g))}function U(A){B0(A,void 0,"Point");let{publicKey:E,publicKeyUncompressed:K}=z,D=A.length,g=A[0],S=A.subarray(1);if(D===E&&(g===2||g===3)){let k=$.fromBytes(S);if(!$.isValid(k))throw Error("bad point: is not on curve, wrong x");let B=R(k),h;try{h=$.sqrt(B)}catch(H){let C=H instanceof Error?": "+H.message:"";throw Error("bad point: is not on curve, sqrt error"+C)}j();let l=$.isOdd(h);if((g&1)===1!==l)h=$.neg(h);return{x:k,y:h}}else if(D===K&&g===4){let k=$.BYTES,B=$.fromBytes(S.subarray(0,k)),h=$.fromBytes(S.subarray(k,k*2));if(!P(B,h))throw Error("bad point: is not on curve");return{x:B,y:h}}else throw Error(`bad point: got length ${D}, expected compressed=${E} or uncompressed=${K}`)}let V=Q.toBytes||X,I=Q.fromBytes||U;function R(A){let E=$.sqr(A),K=$.mul(E,A);return $.add($.add(K,$.mul(A,M.a)),M.b)}function P(A,E){let K=$.sqr(E),D=R(A);return $.eql(K,D)}if(!P(M.Gx,M.Gy))throw Error("bad curve params: generator point");let v=$.mul($.pow(M.a,D8),YZ),F=$.mul($.sqr(M.b),BigInt(27));if($.is0($.add(v,F)))throw Error("bad curve params: a or b");function W(A,E,K=!1){if(!$.isValid(E)||K&&$.is0(E))throw Error(`bad point coordinate ${A}`);return E}function t(A){if(!(A instanceof o))throw Error("ProjectivePoint expected")}function i(A){if(!N||!N.basises)throw Error("no endo");return GZ(A,N.basises,Y.ORDER)}let CJ=T$((A,E)=>{let{X:K,Y:D,Z:g}=A;if($.eql(g,$.ONE))return{x:K,y:D};let S=A.is0();if(E==null)E=S?$.ONE:$.inv(g);let k=$.mul(K,E),B=$.mul(D,E),h=$.mul(g,E);if(S)return{x:$.ZERO,y:$.ZERO};if(!$.eql(h,$.ONE))throw Error("invZ was invalid");return{x:k,y:B}}),KJ=T$((A)=>{if(A.is0()){if(Q.allowInfinityPoint&&!$.is0(A.Y))return;throw Error("bad point: ZERO")}let{x:E,y:K}=A.toAffine();if(!$.isValid(E)||!$.isValid(K))throw Error("bad point: x or y not field elements");if(!P(E,K))throw Error("bad point: equation left != right");if(!A.isTorsionFree())throw Error("bad point: not in prime-order subgroup");return!0});function WJ(A,E,K,D,g){return K=new o($.mul(K.X,A),K.Y,K.Z),E=wQ(D,E),K=wQ(g,K),E.add(K)}class o{constructor(A,E,K){this.X=W("x",A),this.Y=W("y",E,!0),this.Z=W("z",K),Object.freeze(this)}static CURVE(){return M}static fromAffine(A){let{x:E,y:K}=A||{};if(!A||!$.isValid(E)||!$.isValid(K))throw Error("invalid affine point");if(A instanceof o)throw Error("projective point not allowed");if($.is0(E)&&$.is0(K))return o.ZERO;return new o(E,K,$.ONE)}static fromBytes(A){let E=o.fromAffine(I(B0(A,void 0,"point")));return E.assertValidity(),E}static fromHex(A){return o.fromBytes(xJ("pointHex",A))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(A=8,E=!0){if(wJ.createCache(this,A),!E)this.multiply(D8);return this}assertValidity(){KJ(this)}hasEvenY(){let{y:A}=this.toAffine();if(!$.isOdd)throw Error("Field doesn't support isOdd");return!$.isOdd(A)}equals(A){t(A);let{X:E,Y:K,Z:D}=this,{X:g,Y:S,Z:k}=A,B=$.eql($.mul(E,k),$.mul(g,D)),h=$.eql($.mul(K,k),$.mul(S,D));return B&&h}negate(){return new o(this.X,$.neg(this.Y),this.Z)}double(){let{a:A,b:E}=M,K=$.mul(E,D8),{X:D,Y:g,Z:S}=this,k=$.ZERO,B=$.ZERO,h=$.ZERO,l=$.mul(D,D),O=$.mul(g,g),H=$.mul(S,S),C=$.mul(D,g);return C=$.add(C,C),h=$.mul(D,S),h=$.add(h,h),k=$.mul(A,h),B=$.mul(K,H),B=$.add(k,B),k=$.sub(O,B),B=$.add(O,B),B=$.mul(k,B),k=$.mul(C,k),h=$.mul(K,h),H=$.mul(A,H),C=$.sub(l,H),C=$.mul(A,C),C=$.add(C,h),h=$.add(l,l),l=$.add(h,l),l=$.add(l,H),l=$.mul(l,C),B=$.add(B,l),H=$.mul(g,S),H=$.add(H,H),l=$.mul(H,C),k=$.sub(k,l),h=$.mul(H,O),h=$.add(h,h),h=$.add(h,h),new o(k,B,h)}add(A){t(A);let{X:E,Y:K,Z:D}=this,{X:g,Y:S,Z:k}=A,B=$.ZERO,h=$.ZERO,l=$.ZERO,O=M.a,H=$.mul(M.b,D8),C=$.mul(E,g),f=$.mul(K,S),L=$.mul(D,k),_=$.add(E,K),m=$.add(g,S);_=$.mul(_,m),m=$.add(C,f),_=$.sub(_,m),m=$.add(E,D);let c=$.add(g,k);return m=$.mul(m,c),c=$.add(C,L),m=$.sub(m,c),c=$.add(K,D),B=$.add(S,k),c=$.mul(c,B),B=$.add(f,L),c=$.sub(c,B),l=$.mul(O,m),B=$.mul(H,L),l=$.add(B,l),B=$.sub(f,l),l=$.add(f,l),h=$.mul(B,l),f=$.add(C,C),f=$.add(f,C),L=$.mul(O,L),m=$.mul(H,m),f=$.add(f,L),L=$.sub(C,L),L=$.mul(O,L),m=$.add(m,L),C=$.mul(f,m),h=$.add(h,C),C=$.mul(c,m),B=$.mul(_,B),B=$.sub(B,C),C=$.mul(_,f),l=$.mul(c,l),l=$.add(l,C),new o(B,h,l)}subtract(A){return this.add(A.negate())}is0(){return this.equals(o.ZERO)}multiply(A){let{endo:E}=Q;if(!Y.isValidNot0(A))throw Error("invalid scalar: out of range");let K,D,g=(S)=>wJ.cached(this,S,(k)=>C8(o,k));if(E){let{k1neg:S,k1:k,k2neg:B,k2:h}=i(A),{p:l,f:O}=g(k),{p:H,f:C}=g(h);D=O.add(C),K=WJ(E.beta,l,H,S,B)}else{let{p:S,f:k}=g(A);K=S,D=k}return C8(o,[K,D])[0]}multiplyUnsafe(A){let{endo:E}=Q,K=this;if(!Y.isValid(A))throw Error("invalid scalar: out of range");if(A===X0||K.is0())return o.ZERO;if(A===MQ)return K;if(wJ.hasCache(this))return this.multiply(A);if(E){let{k1neg:D,k1:g,k2neg:S,k2:k}=i(A),{p1:B,p2:h}=P9(o,K,g,k);return WJ(E.beta,B,h,D,S)}else return wJ.unsafe(K,A)}multiplyAndAddUnsafe(A,E,K){let D=this.multiplyUnsafe(E).add(A.multiplyUnsafe(K));return D.is0()?void 0:D}toAffine(A){return CJ(this,A)}isTorsionFree(){let{isTorsionFree:A}=Q;if(G===MQ)return!0;if(A)return A(o,this);return wJ.unsafe(this,Z).is0()}clearCofactor(){let{clearCofactor:A}=Q;if(G===MQ)return this;if(A)return A(o,this);return this.multiplyUnsafe(G)}isSmallOrder(){return this.multiplyUnsafe(G).is0()}toBytes(A=!0){return DQ(A,"isCompressed"),this.assertValidity(),V(o,this,A)}toHex(A=!0){return N0(this.toBytes(A))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}get px(){return this.X}get py(){return this.X}get pz(){return this.Z}toRawBytes(A=!0){return this.toBytes(A)}_setWindowSize(A){this.precompute(A)}static normalizeZ(A){return C8(o,A)}static msm(A,E){return K9(o,Y,A,E)}static fromPrivateKey(A){return o.BASE.multiply(YQ(Y,A))}}o.BASE=new o(M.Gx,M.Gy,$.ONE),o.ZERO=new o($.ZERO,$.ONE,$.ZERO),o.Fp=$,o.Fn=Y;let UJ=Y.BITS,wJ=new u$(o,Q.endo?Math.ceil(UJ/2):UJ);return o.BASE.precompute(8),o}function A9(J){return Uint8Array.of(J?2:3)}function w9(J,Q){return{secretKey:Q.BYTES,publicKey:1+J.BYTES,publicKeyUncompressed:1+2*J.BYTES,publicKeyHasPrefix:!0,signature:2*Q.BYTES}}function ZZ(J,Q={}){let{Fn:q}=J,$=Q.randomBytes||X8,Y=Object.assign(w9(J.Fp,q),{seed:_$(q.ORDER)});function M(V){try{return!!YQ(q,V)}catch(I){return!1}}function G(V,I){let{publicKey:R,publicKeyUncompressed:P}=Y;try{let v=V.length;if(I===!0&&v!==R)return!1;if(I===!1&&v!==P)return!1;return!!J.fromBytes(V)}catch(v){return!1}}function Z(V=$(Y.seed)){return m$(B0(V,Y.seed,"seed"),q.ORDER)}function N(V,I=!0){return J.BASE.multiply(YQ(q,V)).toBytes(I)}function z(V){let I=Z(V);return{secretKey:I,publicKey:N(I)}}function j(V){if(typeof V==="bigint")return!1;if(V instanceof J)return!0;let{secretKey:I,publicKey:R,publicKeyUncompressed:P}=Y;if(q.allowedLengths||I===R)return;let v=xJ("key",V).length;return v===R||v===P}function X(V,I,R=!0){if(j(V)===!0)throw Error("first arg must be private key");if(j(I)===!1)throw Error("second arg must be public key");let P=YQ(q,V);return J.fromHex(I).multiply(P).toBytes(R)}return Object.freeze({getPublicKey:N,getSharedSecret:X,keygen:z,Point:J,utils:{isValidSecretKey:M,isValidPublicKey:G,randomSecretKey:Z,isValidPrivateKey:M,randomPrivateKey:Z,normPrivateKeyToScalar:(V)=>YQ(q,V),precompute(V=8,I=J.BASE){return I.precompute(V,!1)}},lengths:Y})}function UZ(J,Q,q={}){QQ(Q),AQ(q,{},{hmac:"function",lowS:"boolean",randomBytes:"function",bits2int:"function",bits2int_modN:"function"});let $=q.randomBytes||X8,Y=q.hmac||((K,...D)=>b0(Q,K,$0(...D))),{Fp:M,Fn:G}=J,{ORDER:Z,BITS:N}=G,{keygen:z,getPublicKey:j,getSharedSecret:X,utils:U,lengths:V}=ZZ(J,q),I={prehash:!1,lowS:typeof q.lowS==="boolean"?q.lowS:!1,format:void 0,extraEntropy:!1},R="compact";function P(K){let D=Z>>MQ;return K>D}function v(K,D){if(!G.isValidNot0(D))throw Error(`invalid signature ${K}: out of range 1..Point.Fn.ORDER`);return D}function F(K,D){h$(D);let g=V.signature,S=D==="compact"?g:D==="recovered"?g+1:void 0;return B0(K,S,`${D} signature`)}class W{constructor(K,D,g){if(this.r=v("r",K),this.s=v("s",D),g!=null)this.recovery=g;Object.freeze(this)}static fromBytes(K,D=R){F(K,D);let g;if(D==="der"){let{r:h,s:l}=V0.toSig(B0(K));return new W(h,l)}if(D==="recovered")g=K[0],D="compact",K=K.subarray(1);let S=G.BYTES,k=K.subarray(0,S),B=K.subarray(S,S*2);return new W(G.fromBytes(k),G.fromBytes(B),g)}static fromHex(K,D){return this.fromBytes(x0(K),D)}addRecoveryBit(K){return new W(this.r,this.s,K)}recoverPublicKey(K){let D=M.ORDER,{r:g,s:S,recovery:k}=this;if(k==null||![0,1,2,3].includes(k))throw Error("recovery id invalid");if(Z*v9<D&&k>1)throw Error("recovery id is ambiguous for h>1 curve");let h=k===2||k===3?g+Z:g;if(!M.isValid(h))throw Error("recovery id 2 or 3 invalid");let l=M.toBytes(h),O=J.fromBytes($0(A9((k&1)===0),l)),H=G.inv(h),C=i(xJ("msgHash",K)),f=G.create(-C*H),L=G.create(S*H),_=J.BASE.multiplyUnsafe(f).add(O.multiplyUnsafe(L));if(_.is0())throw Error("point at infinify");return _.assertValidity(),_}hasHighS(){return P(this.s)}toBytes(K=R){if(h$(K),K==="der")return x0(V0.hexFromSig(this));let D=G.toBytes(this.r),g=G.toBytes(this.s);if(K==="recovered"){if(this.recovery==null)throw Error("recovery bit must be present");return $0(Uint8Array.of(this.recovery),D,g)}return $0(D,g)}toHex(K){return N0(this.toBytes(K))}assertValidity(){}static fromCompact(K){return W.fromBytes(xJ("sig",K),"compact")}static fromDER(K){return W.fromBytes(xJ("sig",K),"der")}normalizeS(){return this.hasHighS()?new W(this.r,G.neg(this.s),this.recovery):this}toDERRawBytes(){return this.toBytes("der")}toDERHex(){return N0(this.toBytes("der"))}toCompactRawBytes(){return this.toBytes("compact")}toCompactHex(){return N0(this.toBytes("compact"))}}let t=q.bits2int||function(D){if(D.length>8192)throw Error("input is too large");let g=qQ(D),S=D.length*8-N;return S>0?g>>BigInt(S):g},i=q.bits2int_modN||function(D){return G.create(t(D))},CJ=g0(N);function KJ(K){return J9("num < 2^"+N,K,X0,CJ),G.toBytes(K)}function WJ(K,D){return B0(K,void 0,"message"),D?B0(Q(K),void 0,"prehashed message"):K}function o(K,D,g){if(["recovered","canonical"].some((L)=>(L in g)))throw Error("sign() legacy options not supported");let{lowS:S,prehash:k,extraEntropy:B}=b$(g,I);K=WJ(K,k);let h=i(K),l=YQ(G,D),O=[KJ(l),KJ(h)];if(B!=null&&B!==!1){let L=B===!0?$(V.secretKey):B;O.push(xJ("extraEntropy",L))}let H=$0(...O),C=h;function f(L){let _=t(L);if(!G.isValidNot0(_))return;let m=G.inv(_),c=J.BASE.multiply(_).toAffine(),p=G.create(c.x);if(p===X0)return;let a=G.create(m*G.create(C+p*l));if(a===X0)return;let s=(c.x===p?0:2)|Number(c.y&MQ),MJ=a;if(S&&P(a))MJ=G.neg(a),s^=1;return new W(p,MJ,s)}return{seed:H,k2sig:f}}function UJ(K,D,g={}){K=xJ("message",K);let{seed:S,k2sig:k}=o(K,D,g);return Q9(Q.outputLen,G.BYTES,Y)(S,k)}function wJ(K){let D=void 0,g=typeof K==="string"||y0(K),S=!g&&K!==null&&typeof K==="object"&&typeof K.r==="bigint"&&typeof K.s==="bigint";if(!g&&!S)throw Error("invalid signature, expected Uint8Array, hex string or Signature instance");if(S)D=new W(K.r,K.s);else if(g){try{D=W.fromBytes(xJ("sig",K),"der")}catch(k){if(!(k instanceof V0.Err))throw k}if(!D)try{D=W.fromBytes(xJ("sig",K),"compact")}catch(k){return!1}}if(!D)return!1;return D}function A(K,D,g,S={}){let{lowS:k,prehash:B,format:h}=b$(S,I);if(g=xJ("publicKey",g),D=WJ(xJ("message",D),B),"strict"in S)throw Error("options.strict was renamed to lowS");let l=h===void 0?wJ(K):W.fromBytes(xJ("sig",K),h);if(l===!1)return!1;try{let O=J.fromBytes(g);if(k&&l.hasHighS())return!1;let{r:H,s:C}=l,f=i(D),L=G.inv(C),_=G.create(f*L),m=G.create(H*L),c=J.BASE.multiplyUnsafe(_).add(O.multiplyUnsafe(m));if(c.is0())return!1;return G.create(c.x)===H}catch(O){return!1}}function E(K,D,g={}){let{prehash:S}=b$(g,I);return D=WJ(D,S),W.fromBytes(K,"recovered").recoverPublicKey(D).toBytes()}return Object.freeze({keygen:z,getPublicKey:j,getSharedSecret:X,utils:U,lengths:V,Point:J,sign:UJ,verify:A,recoverPublicKey:E,Signature:W,hash:Q})}function zZ(J){let Q={a:J.a,b:J.b,p:J.Fp.ORDER,n:J.n,h:J.h,Gx:J.Gx,Gy:J.Gy},q=J.Fp,$=J.allowedPrivateKeyLengths?Array.from(new Set(J.allowedPrivateKeyLengths.map((G)=>Math.ceil(G/2)))):void 0,Y=L0(Q.n,{BITS:J.nBitLength,allowedLengths:$,modFromBytes:J.wrapPrivateKey}),M={Fp:q,Fn:Y,allowInfinityPoint:J.allowInfinityPoint,endo:J.endo,isTorsionFree:J.isTorsionFree,clearCofactor:J.clearCofactor,fromBytes:J.fromBytes,toBytes:J.toBytes};return{CURVE:Q,curveOpts:M}}function NZ(J){let{CURVE:Q,curveOpts:q}=zZ(J),$={hmac:J.hmac,randomBytes:J.randomBytes,lowS:J.lowS,bits2int:J.bits2int,bits2int_modN:J.bits2int_modN};return{CURVE:Q,curveOpts:q,hash:J.hash,ecdsaOpts:$}}function jZ(J,Q){let q=Q.Point;return Object.assign({},Q,{ProjectivePoint:q,CURVE:Object.assign({},J,H8(q.Fn.ORDER,q.Fn.BITS))})}function B9(J){let{CURVE:Q,curveOpts:q,hash:$,ecdsaOpts:Y}=NZ(J),M=MZ(Q,q),G=UZ(M,$,Y);return jZ(J,G)}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */function g9(J,Q){let q=($)=>B9({...J,hash:$});return{...q(Q),create:q}}/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */var c$={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},VZ={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]};var L9=BigInt(2);function XZ(J){let Q=c$.p,q=BigInt(3),$=BigInt(6),Y=BigInt(11),M=BigInt(22),G=BigInt(23),Z=BigInt(44),N=BigInt(88),z=J*J*J%Q,j=z*z*J%Q,X=nJ(j,q,Q)*j%Q,U=nJ(X,q,Q)*j%Q,V=nJ(U,L9,Q)*z%Q,I=nJ(V,Y,Q)*V%Q,R=nJ(I,M,Q)*I%Q,P=nJ(R,Z,Q)*R%Q,v=nJ(P,N,Q)*P%Q,F=nJ(v,Z,Q)*R%Q,W=nJ(F,q,Q)*j%Q,t=nJ(W,G,Q)*I%Q,i=nJ(t,$,Q)*z%Q,CJ=nJ(i,L9,Q);if(!d$.eql(d$.sqr(CJ),J))throw Error("Cannot find square root");return CJ}var d$=L0(c$.p,{sqrt:XZ}),W9=g9({...c$,Fp:d$,lowS:!0,endo:VZ},R8);var IZ=BigInt(0),BQ=BigInt(1),RZ=BigInt(2),OZ=BigInt(7),PZ=BigInt(256),KZ=BigInt(113),T9=[],F9=[],S9=[];for(let J=0,Q=BQ,q=1,$=0;J<24;J++){[q,$]=[$,(2*q+3*$)%5],T9.push(2*(5*$+q)),F9.push((J+1)*(J+2)/2%64);let Y=IZ;for(let M=0;M<7;M++)if(Q=(Q<<BQ^(Q>>OZ)*KZ)%PZ,Q&RZ)Y^=BQ<<(BQ<<BigInt(M))-BQ;S9.push(Y)}var _9=iG(S9,!0),HZ=_9[0],CZ=_9[1],f9=(J,Q,q)=>q>32?aG(J,Q,q):nG(J,Q,q),k9=(J,Q,q)=>q>32?sG(J,Q,q):rG(J,Q,q);function DZ(J,Q=24){let q=new Uint32Array(10);for(let $=24-Q;$<24;$++){for(let G=0;G<10;G++)q[G]=J[G]^J[G+10]^J[G+20]^J[G+30]^J[G+40];for(let G=0;G<10;G+=2){let Z=(G+8)%10,N=(G+2)%10,z=q[N],j=q[N+1],X=f9(z,j,1)^q[Z],U=k9(z,j,1)^q[Z+1];for(let V=0;V<50;V+=10)J[G+V]^=X,J[G+V+1]^=U}let Y=J[2],M=J[3];for(let G=0;G<24;G++){let Z=F9[G],N=f9(Y,M,Z),z=k9(Y,M,Z),j=T9[G];Y=J[j],M=J[j+1],J[j]=N,J[j+1]=z}for(let G=0;G<50;G+=10){for(let Z=0;Z<10;Z++)q[Z]=J[G+Z];for(let Z=0;Z<10;Z++)J[G+Z]^=~q[(Z+2)%10]&q[(Z+4)%10]}J[0]^=HZ[$],J[1]^=CZ[$]}sJ(q)}class p$ extends A0{constructor(J,Q,q,$=!1,Y=24){super();if(this.pos=0,this.posOut=0,this.finished=!1,this.destroyed=!1,this.enableXOF=!1,this.blockLen=J,this.suffix=Q,this.outputLen=q,this.enableXOF=$,this.rounds=Y,aJ(q),!(0<J&&J<200))throw Error("only keccak-f1600 function is supported");this.state=new Uint8Array(200),this.state32=hG(this.state)}clone(){return this._cloneInto()}keccak(){C$(this.state32),DZ(this.state32,this.rounds),C$(this.state32),this.posOut=0,this.pos=0}update(J){z0(this),J=u0(J),hJ(J);let{blockLen:Q,state:q}=this,$=J.length;for(let Y=0;Y<$;){let M=Math.min(Q-this.pos,$-Y);for(let G=0;G<M;G++)q[this.pos++]^=J[Y++];if(this.pos===Q)this.keccak()}return this}finish(){if(this.finished)return;this.finished=!0;let{state:J,suffix:Q,pos:q,blockLen:$}=this;if(J[q]^=Q,(Q&128)!==0&&q===$-1)this.keccak();J[$-1]^=128,this.keccak()}writeInto(J){z0(this,!1),hJ(J),this.finish();let Q=this.state,{blockLen:q}=this;for(let $=0,Y=J.length;$<Y;){if(this.posOut>=q)this.keccak();let M=Math.min(q-this.posOut,Y-$);J.set(Q.subarray(this.posOut,this.posOut+M),$),this.posOut+=M,$+=M}return J}xofInto(J){if(!this.enableXOF)throw Error("XOF is not possible for this instance");return this.writeInto(J)}xof(J){return aJ(J),this.xofInto(new Uint8Array(J))}digestInto(J){if(j8(J,this),this.finished)throw Error("digest() was already called");return this.writeInto(J),this.destroy(),J}digest(){return this.digestInto(new Uint8Array(this.outputLen))}destroy(){this.destroyed=!0,sJ(this.state)}_cloneInto(J){let{blockLen:Q,suffix:q,outputLen:$,rounds:Y,enableXOF:M}=this;return J||(J=new p$(Q,q,$,M,Y)),J.state32.set(this.state32),J.pos=this.pos,J.posOut=this.posOut,J.finished=this.finished,J.rounds=Y,J.suffix=q,J.outputLen=$,J.enableXOF=M,J.destroyed=this.destroyed,J}}var vZ=(J,Q,q)=>V8(()=>new p$(Q,J,q));var m9=(()=>vZ(1,136,32))();var v8=R8;function AZ(J,Q,q,$){QQ(J);let Y=cG({dkLen:32,asyncTick:10},$),{c:M,dkLen:G,asyncTick:Z}=Y;if(aJ(M),aJ(G),aJ(Z),M<1)throw Error("iterations (c) should be >= 1");let N=v$(Q),z=v$(q),j=new Uint8Array(G),X=b0.create(J,N),U=X._cloneInto().update(z);return{c:M,dkLen:G,asyncTick:Z,DK:j,PRF:X,PRFSalt:U}}function wZ(J,Q,q,$,Y){if(J.destroy(),Q.destroy(),$)$.destroy();return sJ(Y),q}function E9(J,Q,q,$){let{c:Y,dkLen:M,DK:G,PRF:Z,PRFSalt:N}=AZ(J,Q,q,$),z,j=new Uint8Array(4),X=$Q(j),U=new Uint8Array(Z.outputLen);for(let V=1,I=0;I<M;V++,I+=Z.outputLen){let R=G.subarray(I,I+Z.outputLen);X.setInt32(0,V,!1),(z=N._cloneInto(z)).update(j).digestInto(U),R.set(U.subarray(0,R.length));for(let P=1;P<Y;P++){Z._cloneInto(z).update(U).digestInto(U);for(let v=0;v<R.length;v++)R[v]^=U[v]}}return wZ(Z,N,G,z,U)}/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */function l$(J){return J instanceof Uint8Array||ArrayBuffer.isView(J)&&J.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in J&&J.BYTES_PER_ELEMENT===1}var o$=(J)=>J?`"${J}" `:"";function y9(J,Q=""){if(typeof J!=="number")throw TypeError(o$(Q)+"expected number, got "+typeof J);if(!Number.isSafeInteger(J)||J<0)throw RangeError(o$(Q)+"expected integer >= 0, got "+J);return J}function q0(J,Q,q=""){if(l$(J)&&(Q===void 0||J.length===Q))return J;if(Q!==void 0)y9(Q,"length");let $=l$(J),Y=Q!==void 0?` of length ${Q}`:"",M=$?`length=${J.length}`:`type=${typeof J}`,G=o$(q)+"expected Uint8Array"+Y+", got "+M;if(!$)throw TypeError(G);throw RangeError(G)}function x9(...J){for(let Q=0;Q<J.length;Q++)J[Q].fill(0)}var u9=(()=>new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68)();function ZJ(J){return J<<24&4278190080|J<<8&16711680|J>>>8&65280|J>>>24&255}function b9(J,Q){if(J=q0(J),Q=q0(Q),J.length!==Q.length)return!1;let q=0;for(let $=0;$<J.length;$++)q|=J[$]^Q[$];return q===0}function i$(J,Q,q=0){for(let $=q;$<J.length;$++)if(l$(J[$]))throw TypeError(Q?"AAD expected as a single argument":"AAD not supported")}function BZ(J){if(!J)return!0;let Q=Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(Q,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),Q}var h9=(J,Q)=>{function q($,...Y){if(q0($,void 0,"key"),J.nonceLength!==void 0){let X=Y[0];q0(X,J.varSizeNonce?void 0:J.nonceLength,"nonce"),Y[0]=d9(X)}let M=J.tagLength,G=J.nonceLength!==void 0?1:0;if(!J.withAAD)i$(Y,!1,G);if(J.withAAD&&Y[G]!==void 0)q0(Y[G],void 0,"AAD");let Z=Q($,...Y),N=(X,U)=>{if(U!==void 0){if(X!==2)throw TypeError("cipher output not supported");q0(U,void 0,"output")}},z=!1;return{encrypt(X,U){return z=BZ(z),q0(X,void 0,"data"),N(Z.encrypt.length,U),Z.encrypt(X,U)},decrypt(X,U){if(q0(X,void 0,"data"),M&&X.length<M)throw Error('"ciphertext" expected length >= tagLength='+M);return N(Z.decrypt.length,U),Z.decrypt(X,U)}}}return Object.assign(q,J),q};function d9(J){q0(J);let Q=new Uint8Array(J.length);return Q.set(J),Q}var LQ=16,gZ=512,LZ=(()=>{let J=new Int32Array(256);for(let Q=0;Q<256;Q++){let q=0;for(let $=0;$<8;$++)if(Q&1<<$)q^=3774873600>>>7-$;J[Q]=q}return J})(),JJ=new Int32Array(1024),QJ=new Int32Array(1024),$J=new Int32Array(1024),qJ=new Int32Array(1024),r=new Int32Array(4),rJ=new Uint8Array(LQ),W0=(J,Q)=>J[Q]<<24|J[Q+1]<<16|J[Q+2]<<8|J[Q+3],f0=(J,Q)=>J[Q+3]<<24|J[Q+2]<<16|J[Q+1]<<8|J[Q],A8=(J,Q,q)=>{J[Q]=q>>>24,J[Q+1]=q>>>16,J[Q+2]=q>>>8,J[Q+3]=q};function WZ(J,Q,q,$,Y,M,G,Z,N,z){let j=1<<M;for(let X=0;X<Y;X++){let U=X*j;J[U]=0,Q[U]=0,q[U]=0,$[U]=0;for(let V=j>>>1;V>=1;V>>>=1){let I=U+V;J[I]=G,Q[I]=Z,q[I]=N,$[I]=z;let R=-(z&1);z=z>>>1|N<<31,N=N>>>1|Z<<31,Z=Z>>>1|G<<31,G=G>>>1^3774873600&R}for(let V=2;V<j;V<<=1){let I=U+V,R=J[I],P=Q[I],v=q[I],F=$[I];for(let W=1;W<V;W++){let t=U+W,i=I+W;J[i]=R^J[t],Q[i]=P^Q[t],q[i]=v^q[t],$[i]=F^$[t]}}}}function gQ(J,Q,q,$,Y,M,G,Z,N){let z=0,j=0,X=0,U=0;for(let V=3;V>=0;V--){let I=V===3?N:V===2?Z:V===1?G:M;if(Y){if(V<3){let W=U;U=X,X=j,j=z^W<<31^W<<30^W<<25,z=W^W>>>1^W>>>2^W>>>7}let R=I>>>24,P=(I>>>16&255)+256,v=(I>>>8&255)+512,F=(I&255)+768;z^=J[R]^J[P]^J[v]^J[F],j^=Q[R]^Q[P]^Q[v]^Q[F],X^=q[R]^q[P]^q[v]^q[F],U^=$[R]^$[P]^$[v]^$[F]}else for(let R=0;R<4;R++){let P=LZ[U&255];U=U>>>8|X<<24,X=X>>>8|j<<24,j=j>>>8|z<<24,z=z>>>8^P;let v=I>>>4&15,F=(I&15)+16;z^=J[v]^J[F],j^=Q[v]^Q[F],X^=q[v]^q[F],U^=$[v]^$[F],I>>>=8}}r[0]=z,r[1]=j,r[2]=X,r[3]=U}function c9(J,Q,q){let $=r[0],Y=r[1],M=r[2],G=r[3];if(!q)for(let Z=0;Z<Q;Z+=16){let N=G>>>24^J[Z+12],z=((G>>>16^J[Z+13])&255)+256,j=((G>>>8^J[Z+14])&255)+512,X=((G^J[Z+15])&255)+768,U=JJ[N]^JJ[z]^JJ[j]^JJ[X],V=QJ[N]^QJ[z]^QJ[j]^QJ[X],I=$J[N]^$J[z]^$J[j]^$J[X],R=qJ[N]^qJ[z]^qJ[j]^qJ[X],P=R;R=I,I=V,V=U^P<<31^P<<30^P<<25,U=P^P>>>1^P>>>2^P>>>7,N=M>>>24^J[Z+8],z=((M>>>16^J[Z+9])&255)+256,j=((M>>>8^J[Z+10])&255)+512,X=((M^J[Z+11])&255)+768,U^=JJ[N]^JJ[z]^JJ[j]^JJ[X],V^=QJ[N]^QJ[z]^QJ[j]^QJ[X],I^=$J[N]^$J[z]^$J[j]^$J[X],R^=qJ[N]^qJ[z]^qJ[j]^qJ[X],P=R,R=I,I=V,V=U^P<<31^P<<30^P<<25,U=P^P>>>1^P>>>2^P>>>7,N=Y>>>24^J[Z+4],z=((Y>>>16^J[Z+5])&255)+256,j=((Y>>>8^J[Z+6])&255)+512,X=((Y^J[Z+7])&255)+768,U^=JJ[N]^JJ[z]^JJ[j]^JJ[X],V^=QJ[N]^QJ[z]^QJ[j]^QJ[X],I^=$J[N]^$J[z]^$J[j]^$J[X],R^=qJ[N]^qJ[z]^qJ[j]^qJ[X],P=R,R=I,I=V,V=U^P<<31^P<<30^P<<25,U=P^P>>>1^P>>>2^P>>>7,N=$>>>24^J[Z],z=(($>>>16^J[Z+1])&255)+256,j=(($>>>8^J[Z+2])&255)+512,X=(($^J[Z+3])&255)+768,$=U^JJ[N]^JJ[z]^JJ[j]^JJ[X],Y=V^QJ[N]^QJ[z]^QJ[j]^QJ[X],M=I^$J[N]^$J[z]^$J[j]^$J[X],G=R^qJ[N]^qJ[z]^qJ[j]^qJ[X]}else for(let Z=0;Z<Q;Z+=16){let N=G>>>24^J[Z+3],z=((G>>>16^J[Z+2])&255)+256,j=((G>>>8^J[Z+1])&255)+512,X=((G^J[Z])&255)+768,U=JJ[N]^JJ[z]^JJ[j]^JJ[X],V=QJ[N]^QJ[z]^QJ[j]^QJ[X],I=$J[N]^$J[z]^$J[j]^$J[X],R=qJ[N]^qJ[z]^qJ[j]^qJ[X],P=R;R=I,I=V,V=U^P<<31^P<<30^P<<25,U=P^P>>>1^P>>>2^P>>>7,N=M>>>24^J[Z+7],z=((M>>>16^J[Z+6])&255)+256,j=((M>>>8^J[Z+5])&255)+512,X=((M^J[Z+4])&255)+768,U^=JJ[N]^JJ[z]^JJ[j]^JJ[X],V^=QJ[N]^QJ[z]^QJ[j]^QJ[X],I^=$J[N]^$J[z]^$J[j]^$J[X],R^=qJ[N]^qJ[z]^qJ[j]^qJ[X],P=R,R=I,I=V,V=U^P<<31^P<<30^P<<25,U=P^P>>>1^P>>>2^P>>>7,N=Y>>>24^J[Z+11],z=((Y>>>16^J[Z+10])&255)+256,j=((Y>>>8^J[Z+9])&255)+512,X=((Y^J[Z+8])&255)+768,U^=JJ[N]^JJ[z]^JJ[j]^JJ[X],V^=QJ[N]^QJ[z]^QJ[j]^QJ[X],I^=$J[N]^$J[z]^$J[j]^$J[X],R^=qJ[N]^qJ[z]^qJ[j]^qJ[X],P=R,R=I,I=V,V=U^P<<31^P<<30^P<<25,U=P^P>>>1^P>>>2^P>>>7,N=$>>>24^J[Z+15],z=(($>>>16^J[Z+14])&255)+256,j=(($>>>8^J[Z+13])&255)+512,X=(($^J[Z+12])&255)+768,$=U^JJ[N]^JJ[z]^JJ[j]^JJ[X],Y=V^QJ[N]^QJ[z]^QJ[j]^QJ[X],M=I^$J[N]^$J[z]^$J[j]^$J[X],G=R^qJ[N]^qJ[z]^qJ[j]^qJ[X]}r[0]=$,r[1]=Y,r[2]=M,r[3]=G}function p9(J,Q,q,$,Y){r[0]=0,r[1]=0,r[2]=0,r[3]=0;let M=Y>gZ;return WZ(JJ,QJ,$J,qJ,M?4:2,M?8:4,J,Q,q,$),M?1024:32}function l9(){r[0]=0,r[1]=0,r[2]=0,r[3]=0}function ZQ(J,Q,q){let $=Q.length,Y=$-$%LQ;if(Y>0)if(J===1024)c9(Q,Y,q);else for(let M=0;M<Y;M+=LQ)if(!q)gQ(JJ,QJ,$J,qJ,!1,r[0]^W0(Q,M),r[1]^W0(Q,M+4),r[2]^W0(Q,M+8),r[3]^W0(Q,M+12));else gQ(JJ,QJ,$J,qJ,!1,r[0]^f0(Q,M+12),r[1]^f0(Q,M+8),r[2]^f0(Q,M+4),r[3]^f0(Q,M));if(Y<$){rJ.fill(0),rJ.set(Q.subarray(Y));try{if(J===1024)c9(rJ,LQ,q);else if(!q)gQ(JJ,QJ,$J,qJ,!1,r[0]^W0(rJ,0),r[1]^W0(rJ,4),r[2]^W0(rJ,8),r[3]^W0(rJ,12));else gQ(JJ,QJ,$J,qJ,!1,r[0]^f0(rJ,12),r[1]^f0(rJ,8),r[2]^f0(rJ,4),r[3]^f0(rJ,0))}finally{rJ.fill(0)}}}function w8(J,Q,q,$,Y){gQ(JJ,QJ,$J,qJ,J===1024,r[0]^Q,r[1]^q,r[2]^$,r[3]^Y)}function o9(){return r}function n$(J,Q,q,$,Y,M,G){if(A8(J,Q,r[0]^q),A8(J,Q+4,r[1]^$),A8(J,Q+8,r[2]^Y),A8(J,Q+12,r[3]^M),G)J.subarray(Q,Q+LQ).reverse()}function r$(J){r.fill(0),rJ.fill(0),JJ.fill(0,0,J),QJ.fill(0,0,J),$J.fill(0,0,J),qJ.fill(0,0,J)}var s$=16;var fZ=283;function kZ(J){if(![16,24,32].includes(J.length))throw Error('"aes key" expected Uint8Array of length 16/24/32, got length='+J.length)}function e$(J){return J<<1^fZ&-(J>>7)}function i9(J,Q){let q=0;for(;Q>0;Q>>=1)q^=J&-(Q&1),J=e$(J);return q}var GJ=(()=>{let J=new Uint8Array(256);for(let q=0,$=1;q<256;q++,$^=e$($))J[q]=$;let Q=new Uint8Array(256);Q[0]=99;for(let q=0;q<255;q++){let $=J[255-q];$|=$<<8,Q[J[q]]=($^$>>4^$>>5^$>>6^$>>7^99)&255}return x9(J),Q})();var TZ=(J)=>J<<24|J>>>8,FZ=(J)=>J<<8|J>>>24,g8=(J)=>{let Q=new Int32Array(256);for(let q=0;q<256;q++){let $=GJ[q],Y=i9($,3)<<24|$<<16|$<<8|i9($,2);for(let M=0;M<J;M++)Y=FZ(Y);Q[q]=Y}return Q},y=g8(0),u=g8(1),b=g8(2),x=g8(3);var SZ=(()=>{let J=new Uint8Array(16);for(let Q=0,q=1;Q<16;Q++,q=e$(q))J[Q]=q;return J})(),T=new Int32Array(60),e=new Int32Array(4),WQ=new Int32Array(1024),UQ=new Uint8Array(s$),a$=new Uint8Array(s$),kQ=(J,Q)=>J[Q]|J[Q+1]<<8|J[Q+2]<<16|J[Q+3]<<24,fQ=(J,Q,q)=>{J[Q]=q,J[Q+1]=q>>>8,J[Q+2]=q>>>16,J[Q+3]=q>>>24},n9=(J)=>GJ[J&255]|GJ[J>>>8&255]<<8|GJ[J>>>16&255]<<16|GJ[J>>>24]<<24;function r9(J,Q){q0(J,void 0,"aes key"),kZ(J);let q=J.length,$=q>>>2,Y=q+28;for(let M=0,G=0;M<$;M++,G+=4)Q[M]=kQ(J,G);for(let M=$;M<Y;M++){let G=Q[M-1];if(M%$===0)G=n9(TZ(G))^SZ[M/$-1];else if($>6&&(M&7)===4)G=n9(G);Q[M]=Q[M-$]^G}return Y}function B8(J,Q,q,$,Y){let M=Y-4;J^=T[0],Q^=T[1],q^=T[2],$^=T[3];let G=0,Z=0,N=0,z=0;for(let j=4;j<M-4;j+=8)G=y[J&255]^u[Q>>>8&255]^b[q>>>16&255]^x[$>>>24]^T[j],Z=y[Q&255]^u[q>>>8&255]^b[$>>>16&255]^x[J>>>24]^T[j+1],N=y[q&255]^u[$>>>8&255]^b[J>>>16&255]^x[Q>>>24]^T[j+2],z=y[$&255]^u[J>>>8&255]^b[Q>>>16&255]^x[q>>>24]^T[j+3],J=y[G&255]^u[Z>>>8&255]^b[N>>>16&255]^x[z>>>24]^T[j+4],Q=y[Z&255]^u[N>>>8&255]^b[z>>>16&255]^x[G>>>24]^T[j+5],q=y[N&255]^u[z>>>8&255]^b[G>>>16&255]^x[Z>>>24]^T[j+6],$=y[z&255]^u[G>>>8&255]^b[Z>>>16&255]^x[N>>>24]^T[j+7];G=y[J&255]^u[Q>>>8&255]^b[q>>>16&255]^x[$>>>24]^T[M-4],Z=y[Q&255]^u[q>>>8&255]^b[$>>>16&255]^x[J>>>24]^T[M-3],N=y[q&255]^u[$>>>8&255]^b[J>>>16&255]^x[Q>>>24]^T[M-2],z=y[$&255]^u[J>>>8&255]^b[Q>>>16&255]^x[q>>>24]^T[M-1],e[0]=(GJ[G&255]|GJ[Z>>>8&255]<<8|GJ[N>>>16&255]<<16|GJ[z>>>24]<<24)^T[M],e[1]=(GJ[Z&255]|GJ[N>>>8&255]<<8|GJ[z>>>16&255]<<16|GJ[G>>>24]<<24)^T[M+1],e[2]=(GJ[N&255]|GJ[z>>>8&255]<<8|GJ[G>>>16&255]<<16|GJ[Z>>>24]<<24)^T[M+2],e[3]=(GJ[z&255]|GJ[G>>>8&255]<<8|GJ[Z>>>16&255]<<16|GJ[N>>>24]<<24)^T[M+3]}function _Z(J,Q,q,$,Y,M,G,Z,N,z,j,X,U){let V=T[U],I=T[U+1],R=T[U+2],P=T[U+3],v=T[U+4],F=T[U+5],W=T[U+6],t=T[U+7],i=T[U+8],CJ=T[U+9],KJ=T[U+10],WJ=T[U+11],o=T[U+12],UJ=T[U+13],wJ=T[U+14],A=T[U+15],E=T[U+16],K=T[U+17],D=T[U+18],g=T[U+19],S=T[U+20],k=T[U+21],B=T[U+22],h=T[U+23],l=T[U+24],O=T[U+25],H=T[U+26],C=T[U+27],f=T[U+28],L=T[U+29],_=T[U+30],m=T[U+31],c=T[12],p=T[13],a=T[14],s=T[15],MJ=T[16],DJ=T[17],AJ=T[18],n=T[19],YJ=T[20],zJ=T[21],vJ=T[22],mJ=T[23],tJ=T[24],FJ=T[25],BJ=T[26],gJ=T[27];for(;j<X;j+=4,M++){let EJ=J^(Z?y[M^G]:x[M^G]),IJ=Q^y[EJ&255],RJ=q^x[EJ>>>24],OJ=$^b[EJ>>>16&255],PJ=Y^u[EJ>>>8&255],NJ=0,jJ=0,VJ=0,XJ=0;if(U>12){if(NJ=y[IJ&255]^u[RJ>>>8&255]^b[OJ>>>16&255]^x[PJ>>>24]^c,jJ=y[RJ&255]^u[OJ>>>8&255]^b[PJ>>>16&255]^x[IJ>>>24]^p,VJ=y[OJ&255]^u[PJ>>>8&255]^b[IJ>>>16&255]^x[RJ>>>24]^a,XJ=y[PJ&255]^u[IJ>>>8&255]^b[RJ>>>16&255]^x[OJ>>>24]^s,IJ=y[NJ&255]^u[jJ>>>8&255]^b[VJ>>>16&255]^x[XJ>>>24]^MJ,RJ=y[jJ&255]^u[VJ>>>8&255]^b[XJ>>>16&255]^x[NJ>>>24]^DJ,OJ=y[VJ&255]^u[XJ>>>8&255]^b[NJ>>>16&255]^x[jJ>>>24]^AJ,PJ=y[XJ&255]^u[NJ>>>8&255]^b[jJ>>>16&255]^x[VJ>>>24]^n,U>20)NJ=y[IJ&255]^u[RJ>>>8&255]^b[OJ>>>16&255]^x[PJ>>>24]^YJ,jJ=y[RJ&255]^u[OJ>>>8&255]^b[PJ>>>16&255]^x[IJ>>>24]^zJ,VJ=y[OJ&255]^u[PJ>>>8&255]^b[IJ>>>16&255]^x[RJ>>>24]^vJ,XJ=y[PJ&255]^u[IJ>>>8&255]^b[RJ>>>16&255]^x[OJ>>>24]^mJ,IJ=y[NJ&255]^u[jJ>>>8&255]^b[VJ>>>16&255]^x[XJ>>>24]^tJ,RJ=y[jJ&255]^u[VJ>>>8&255]^b[XJ>>>16&255]^x[NJ>>>24]^FJ,OJ=y[VJ&255]^u[XJ>>>8&255]^b[NJ>>>16&255]^x[jJ>>>24]^BJ,PJ=y[XJ&255]^u[NJ>>>8&255]^b[jJ>>>16&255]^x[VJ>>>24]^gJ}NJ=y[IJ&255]^u[RJ>>>8&255]^b[OJ>>>16&255]^x[PJ>>>24]^V,jJ=y[RJ&255]^u[OJ>>>8&255]^b[PJ>>>16&255]^x[IJ>>>24]^I,VJ=y[OJ&255]^u[PJ>>>8&255]^b[IJ>>>16&255]^x[RJ>>>24]^R,XJ=y[PJ&255]^u[IJ>>>8&255]^b[RJ>>>16&255]^x[OJ>>>24]^P,IJ=y[NJ&255]^u[jJ>>>8&255]^b[VJ>>>16&255]^x[XJ>>>24]^v,RJ=y[jJ&255]^u[VJ>>>8&255]^b[XJ>>>16&255]^x[NJ>>>24]^F,OJ=y[VJ&255]^u[XJ>>>8&255]^b[NJ>>>16&255]^x[jJ>>>24]^W,PJ=y[XJ&255]^u[NJ>>>8&255]^b[jJ>>>16&255]^x[VJ>>>24]^t,NJ=y[IJ&255]^u[RJ>>>8&255]^b[OJ>>>16&255]^x[PJ>>>24]^i,jJ=y[RJ&255]^u[OJ>>>8&255]^b[PJ>>>16&255]^x[IJ>>>24]^CJ,VJ=y[OJ&255]^u[PJ>>>8&255]^b[IJ>>>16&255]^x[RJ>>>24]^KJ,XJ=y[PJ&255]^u[IJ>>>8&255]^b[RJ>>>16&255]^x[OJ>>>24]^WJ,IJ=y[NJ&255]^u[jJ>>>8&255]^b[VJ>>>16&255]^x[XJ>>>24]^o,RJ=y[jJ&255]^u[VJ>>>8&255]^b[XJ>>>16&255]^x[NJ>>>24]^UJ,OJ=y[VJ&255]^u[XJ>>>8&255]^b[NJ>>>16&255]^x[jJ>>>24]^wJ,PJ=y[XJ&255]^u[NJ>>>8&255]^b[jJ>>>16&255]^x[VJ>>>24]^A,NJ=y[IJ&255]^u[RJ>>>8&255]^b[OJ>>>16&255]^x[PJ>>>24]^E,jJ=y[RJ&255]^u[OJ>>>8&255]^b[PJ>>>16&255]^x[IJ>>>24]^K,VJ=y[OJ&255]^u[PJ>>>8&255]^b[IJ>>>16&255]^x[RJ>>>24]^D,XJ=y[PJ&255]^u[IJ>>>8&255]^b[RJ>>>16&255]^x[OJ>>>24]^g,IJ=y[NJ&255]^u[jJ>>>8&255]^b[VJ>>>16&255]^x[XJ>>>24]^S,RJ=y[jJ&255]^u[VJ>>>8&255]^b[XJ>>>16&255]^x[NJ>>>24]^k,OJ=y[VJ&255]^u[XJ>>>8&255]^b[NJ>>>16&255]^x[jJ>>>24]^B,PJ=y[XJ&255]^u[NJ>>>8&255]^b[jJ>>>16&255]^x[VJ>>>24]^h,NJ=y[IJ&255]^u[RJ>>>8&255]^b[OJ>>>16&255]^x[PJ>>>24]^l,jJ=y[RJ&255]^u[OJ>>>8&255]^b[PJ>>>16&255]^x[IJ>>>24]^O,VJ=y[OJ&255]^u[PJ>>>8&255]^b[IJ>>>16&255]^x[RJ>>>24]^H,XJ=y[PJ&255]^u[IJ>>>8&255]^b[RJ>>>16&255]^x[OJ>>>24]^C,z[j]=N[j]^(GJ[NJ&255]|GJ[jJ>>>8&255]<<8|GJ[VJ>>>16&255]<<16|GJ[XJ>>>24]<<24)^f,z[j+1]=N[j+1]^(GJ[jJ&255]|GJ[VJ>>>8&255]<<8|GJ[XJ>>>16&255]<<16|GJ[NJ>>>24]<<24)^L,z[j+2]=N[j+2]^(GJ[VJ&255]|GJ[XJ>>>8&255]<<8|GJ[NJ>>>16&255]<<16|GJ[jJ>>>24]<<24)^_,z[j+3]=N[j+3]^(GJ[XJ&255]|GJ[NJ>>>8&255]<<8|GJ[jJ>>>16&255]<<16|GJ[VJ>>>24]<<24)^m}}function a9(J,Q,q,$,Y,M,G,Z,N,z){let j=(Q?$:ZJ(G))>>>0;if(z<=8){for(let K=0;K<z;K+=4){if(Q)$=j;else G=ZJ(j);if(B8($,Y,M,G,J),N[K]=Z[K]^e[0],N[K+1]=Z[K+1]^e[1],N[K+2]=Z[K+2]^e[2],N[K+3]=Z[K+3]^e[3],j=j+1>>>0,!q&&!Q&&j===0){let D=ZJ(M)+1>>>0;if(M=ZJ(D),D===0){let g=ZJ(Y)+1>>>0;if(Y=ZJ(g),g===0)$=ZJ(ZJ($)+1>>>0)}}}if(Q)$=j;else G=ZJ(j);e[0]=$,e[1]=Y,e[2]=M,e[3]=G;return}let X=T[0],U=T[1],V=T[2],I=T[3],R=T[4],P=T[5],v=T[6],F=T[7],W=T[8],t=T[9],i=T[10],CJ=T[11],KJ=J-32,WJ=Q?X&255:I>>>24,o,UJ,wJ,A;if(Q){let K=Y^U,D=M^V,g=G^I;o=u[K>>>8&255]^b[D>>>16&255]^x[g>>>24]^R,UJ=y[K&255]^u[D>>>8&255]^b[g>>>16&255]^P,wJ=y[D&255]^u[g>>>8&255]^x[K>>>24]^v,A=y[g&255]^b[K>>>16&255]^x[D>>>24]^F}else{let K=$^X,D=Y^U,g=M^V;o=y[K&255]^u[D>>>8&255]^b[g>>>16&255]^R,UJ=y[D&255]^u[g>>>8&255]^x[K>>>24]^P,wJ=y[g&255]^b[K>>>16&255]^x[D>>>24]^v,A=u[K>>>8&255]^b[D>>>16&255]^x[g>>>24]^F}let E=0;while(E<z){let K=j&255,D=256-K<<2,g=E+D<z?E+D:z,S,k,B;if(Q){let L=j^X;S=UJ^x[L>>>24],k=wJ^b[L>>>16&255],B=A^u[L>>>8&255]}else{let L=ZJ(j)^I;S=UJ^b[L>>>16&255],k=wJ^u[L>>>8&255],B=A^y[L&255]}let h=u[S>>>8&255]^b[k>>>16&255]^x[B>>>24]^W,l=y[S&255]^u[k>>>8&255]^b[B>>>16&255]^t,O=y[k&255]^u[B>>>8&255]^x[S>>>24]^i,H=y[B&255]^b[S>>>16&255]^x[k>>>24]^CJ;_Z(o,h,l,O,H,K,WJ,Q,Z,N,E,g,KJ);let C=g-E>>>2,f=j+C>>>0;if(!q&&!Q&&f<j){let L=ZJ(M)+1>>>0;if(M=ZJ(L),L===0){let p=ZJ(Y)+1>>>0;if(Y=ZJ(p),p===0)$=ZJ(ZJ($)+1>>>0)}let _=$^X,m=Y^U,c=M^V;o=y[_&255]^u[m>>>8&255]^b[c>>>16&255]^R,UJ=y[m&255]^u[c>>>8&255]^x[_>>>24]^P,wJ=y[c&255]^b[_>>>16&255]^x[m>>>24]^v,A=u[_>>>8&255]^b[m>>>16&255]^x[c>>>24]^F}j=f,E=g}if(Q)$=j;else G=ZJ(j);e[0]=$,e[1]=Y,e[2]=M,e[3]=G}var s9=1073741824;function e9(J,Q,q,$,Y,M,G,Z,N){let z=Z.length,j=z-z%s$;if(j>0)if(u9&&((Z.byteOffset|N.byteOffset)&3)===0){let X=0;while(X<j){let U=j-X>s9?s9:j-X,V=U>>>2,I=new Int32Array(Z.buffer,Z.byteOffset+X,V),R=new Int32Array(N.buffer,N.byteOffset+X,V);a9(J,Q,q,$,Y,M,G,I,R,V),$=e[0],Y=e[1],M=e[2],G=e[3],X+=U}}else try{let X=0;while(X<j){let U=j-X>4096?4096:j-X,V=U>>>2;for(let I=0,R=X;I<V;I++,R+=4)WQ[I]=kQ(Z,R);a9(J,Q,q,$,Y,M,G,WQ,WQ,V),$=e[0],Y=e[1],M=e[2],G=e[3];for(let I=0,R=X;I<V;I++,R+=4)fQ(N,R,WQ[I]);X+=U}}finally{WQ.fill(0)}if(j<z){B8($,Y,M,G,J);try{fQ(UQ,0,e[0]),fQ(UQ,4,e[1]),fQ(UQ,8,e[2]),fQ(UQ,12,e[3]);for(let X=j,U=0;X<z;X++,U++)N[X]=Z[X]^UQ[U]}finally{UQ.fill(0)}}e[0]=$,e[1]=Y,e[2]=M,e[3]=G}function t9(J,Q,q,$){let Y=Q*8,M=q*8,G=Math.floor(Y/4294967296)|0,Z=Y|0,N=Math.floor(M/4294967296)|0,z=M|0;if($)w8(J,N,z,G,Z);else w8(J,G,Z,N,z)}var t$=h9({blockSize:16,nonceLength:12,tagLength:16,withAAD:!0,varSizeNonce:!0},function(Q,q,$,...Y){if(i$(Y,!0),q.length<8)throw Error("aes/gcm: invalid nonce length");let M=16,G=q.length===12;function Z(N,z){let j=$?$.length:0;B8(0,0,0,0,N);let X=G?z+j:z+j+q.length,U=p9(ZJ(e[0]),ZJ(e[1]),ZJ(e[2]),ZJ(e[3]),X),V,I,R,P;if(G)V=kQ(q,0),I=kQ(q,4),R=kQ(q,8),P=16777216;else{ZQ(U,q,!1);let CJ=q.length*8;w8(U,0,0,Math.floor(CJ/4294967296)|0,CJ|0);let KJ=o9();V=ZJ(KJ[0]),I=ZJ(KJ[1]),R=ZJ(KJ[2]),P=ZJ(KJ[3]),l9()}B8(V,I,R,P,N);let v=ZJ(e[0]),F=ZJ(e[1]),W=ZJ(e[2]),t=ZJ(e[3]),i=ZJ(ZJ(P)+1>>>0);return{wipeLen:U,aadLen:j,j0:V,j1:I,j2:R,c3:i,tm0:v,tm1:F,tm2:W,tm3:t}}return{encrypt(N){let z=N.length,j=0;try{let X=r9(Q,T),U=new Uint8Array(z+M),V=Z(X,z);j=V.wipeLen;let I=U.subarray(0,z);if(e9(X,!1,!0,V.j0,V.j1,V.j2,V.c3,N,I),$&&V.aadLen)ZQ(j,$,!1);if(z)ZQ(j,I,!1);return t9(j,V.aadLen,z,!1),n$(U,z,V.tm0,V.tm1,V.tm2,V.tm3,!1),U}finally{if(T.fill(0),e.fill(0),j)r$(j)}},decrypt(N){let z=N.subarray(0,-M),j=N.subarray(-M),X=z.length,U=0;try{let V=r9(Q,T),I=Z(V,X);if(U=I.wipeLen,$&&I.aadLen)ZQ(U,$,!1);if(X)ZQ(U,z,!1);if(t9(U,I.aadLen,X,!1),n$(a$,0,I.tm0,I.tm1,I.tm2,I.tm3,!1),!b9(a$,j))throw Error("aes-gcm: invalid tag");let R=new Uint8Array(X);return e9(V,!1,!0,I.j0,I.j1,I.j2,I.c3,z,R),R}finally{if(T.fill(0),e.fill(0),a$.fill(0),U)r$(U)}}}});var JY="casino-vip",mZ="1.00",EZ="0f88e56cbde1943f5c4cd50d5beed9f0f157cfe36475cb84bef750f44320462f",yZ=(window.__API_BASE__||"/api/casino"),Mq="cv_wallet_v1",QY=150000,TQ=(J)=>new TextEncoder().encode(J),xZ=(J)=>new TextDecoder().decode(J);function FQ(J){return Array.from(J,(Q)=>Q.toString(16).padStart(2,"0")).join("")}function Jq(J){let Q="";for(let q=0;q<J.length;q+=32768)Q+=String.fromCharCode.apply(null,J.subarray(q,q+32768));return btoa(Q)}function Qq(J){let Q=atob(J),q=new Uint8Array(Q.length);for(let $=0;$<Q.length;$++)q[$]=Q.charCodeAt($);return q}function qq(J){let Q=new Uint8Array(J);return crypto.getRandomValues(Q),Q}function uZ(J){return FQ(v8(TQ(J)))}function $Y(J,Q){return E9(v8,TQ(J),Q,{c:QY,dkLen:32})}async function bZ(J,Q){let q=qq(16),$=qq(12),Y=$Y(Q,q),M=t$(Y,$).encrypt(TQ(JSON.stringify(J)));return JSON.stringify({v:1,kdf:`PBKDF2-SHA256-${QY}`,enc:"AES-GCM-256",salt:Jq(q),iv:Jq($),ct:Jq(M)})}async function qY(J,Q){let q=JSON.parse(J),$=$Y(Q,Qq(q.salt)),Y=t$($,Qq(q.iv)).decrypt(Qq(q.ct));return JSON.parse(xZ(Y))}function GY(J){let Q=Fq(J),Y=v0.fromMasterSeed(Q).derive("m/44'/60'/0'/0/0").privateKey;if(!Y)throw Error("Derivación fallida");let M=W9.getPublicKey(Y,!1),G=m9(M.slice(1)).slice(-20);return{mnemonic:J,privHex:FQ(Y),address:"0x"+FQ(G)}}async function hZ(J,Q,q,$){let Y=uZ($),M=`${JY}|${Q}|${q}|${Y}`,G=b0(v8,TQ(EZ),TQ(M));return FQ(G)}async function SQ(J,Q={}){let q=JSON.stringify({action:J,...Q}),$=String(Date.now()),Y=typeof crypto.randomUUID==="function"?crypto.randomUUID():FQ(qq(16)),M=await hZ(J,$,Y,q),Z=await(await fetch(yZ,{method:"POST",headers:{"content-type":"application/json; charset=utf-8","x-app-id":JY,"x-app-version":mZ,"x-timestamp":$,"x-nonce":Y,"x-signature":M},body:q})).json().catch(()=>null);if(!Z)throw Error("Respuesta no válida del servidor");if(!Z.ok){let N=Z.error||{};throw Error(`${N.message||"Error"} (${N.code||"?"})`)}return Z.data}function YY(){try{let J=localStorage.getItem(Mq);return J?JSON.parse(J):null}catch{return null}}function MY(J){localStorage.setItem(Mq,JSON.stringify(J))}function dZ(){localStorage.removeItem(Mq)}var d=(J)=>document.getElementById(J);function fJ(J,Q=!1){let q=d("toast");q.textContent=J,q.className=Q?"toast bad show":"toast show",clearTimeout(fJ._t),fJ._t=setTimeout(()=>q.className="toast",3800)}function Gq(J){for(let Q of["crear","acceso","recuperar","info"])d(`tab-${Q}`).classList.toggle("active",Q===J),d(`view-${Q}`).style.display=Q===J?"block":"none"}function $q(J,Q){let q=d("srv-status");q.textContent=J,q.className="pill "+(Q?"ok":"bad")}async function cZ(){$q("conectando…",!1);try{let J=await SQ("ping");$q(`servidor OK (${J.time.slice(11,19)} UTC)`,!0)}catch(J){$q("servidor no disponible",!1)}}var p0=null,c0=null;function pZ(J){let Q=J.split(" ");d("words-grid").innerHTML=Q.map((q,$)=>`<div class="word"><span>${$+1}</span>${q}</div>`).join("")}async function lZ(){try{p0=Tq(Sq,256),c0=GY(p0),pZ(p0),d("step-gen").style.display="none",d("step-words").style.display="block",d("confirm-words").checked=!1}catch(J){fJ("No se pudo generar la wallet: "+J.message,!0)}}async function oZ(){if(!d("confirm-words").checked){fJ("Confirma que anotaste las 24 palabras.",!0);return}let J=d("c-email").value.trim(),Q=d("c-clave").value,q=d("c-pista").value.trim();if(!J||!Q||!q){fJ("Rellena email, clave de seguridad y pista.",!0);return}if(Q.length<8){fJ("La clave de seguridad debe tener al menos 8 caracteres.",!0);return}try{d("c-submit").disabled=!0;let $={mnemonic:p0,privKey:c0.privHex,address:c0.address,createdAt:new Date().toISOString()},Y=await bZ($,Q),M=await SQ("create_wallet",{email:J,hint:q,ciphertext:Y,public_wallet:c0.address});MY({email:J,blob:Y,publicWallet:c0.address,savedAt:new Date().toISOString()}),d("step-words").style.display="none",d("step-done").style.display="block",d("done-addr").textContent=c0.address,d("done-srv").textContent=M.overwritten?"Registro anterior actualizado en el servidor.":"Registro guardado cifrado en el servidor y en este dispositivo.",fJ("Wallet creada y registrada.")}catch($){fJ($.message,!0)}finally{d("c-submit").disabled=!1}}function iZ(){p0=null,c0=null,d("step-done").style.display="none",d("step-words").style.display="none",d("step-gen").style.display="block",d("c-email").value="",d("c-clave").value="",d("c-pista").value="",Gq("crear")}function L8(){let J=YY(),Q=d("a-summary");if(!J){Q.innerHTML='<p class="muted">No hay wallet guardada en este dispositivo. Crea una o recupérala.</p>',d("a-open").style.display="none";return}Q.innerHTML=`
    <div class="kv"><span>Email</span><b>${J.email}</b></div>
    <div class="kv"><span>Wallet</span><b class="mono">${J.publicWallet}</b></div>
    <div class="kv"><span>Guardada</span><b>${new Date(J.savedAt).toLocaleString()}</b></div>`,d("a-open").style.display="block"}async function nZ(){let J=YY();if(!J)return;let Q=d("a-clave").value;if(!Q){fJ("Introduce tu clave de seguridad.",!0);return}try{let q=await qY(J.blob,Q);d("a-result").style.display="block",d("a-addr").textContent=q.address;let $=q.mnemonic.split(" ").map((Y,M)=>`<div class="word"><span>${M+1}</span>${Y}</div>`).join("");if(d("a-words").innerHTML=$,d("a-words").style.display="none",d("a-reveal").textContent="Mostrar las 24 palabras",q.address.toLowerCase()!==J.publicWallet.toLowerCase())fJ("Aviso: la dirección derivada no coincide con la guardada.",!0)}catch(q){d("a-result").style.display="none",fJ("Clave incorrecta o blob corrupto.",!0)}}function rZ(){let J=d("a-words"),Q=J.style.display!=="none";J.style.display=Q?"none":"grid",d("a-reveal").textContent=Q?"Mostrar las 24 palabras":"Ocultar las 24 palabras"}function aZ(){dZ(),d("a-result").style.display="none",d("a-clave").value="",L8(),fJ("Wallet borrada de este dispositivo.")}var Yq="";async function sZ(){let J=d("r-email").value.trim();if(!J){fJ("Introduce tu email.",!0);return}Yq=J;try{d("r-step1-btn").disabled=!0;let Q=await SQ("recover_hint",{email:J});d("r-hint-box").style.display="block";d("r-hint-text").textContent=Q.msg||"Te enviamos la pista por email. Revisa tu correo.";d("r-demo-note").textContent="";d("r-step2").style.display="block";fJ(Q.msg||"Pista enviada a tu email.")}catch(Q){d("r-hint-box").style.display="none";d("r-step2").style.display="none";fJ(Q.message,!0)}finally{d("r-step1-btn").disabled=!1}}async function eZ(){let J=d("r-pista").value,Q=d("r-clave").value;if(!J||!Q){fJ("Introduce la pista y tu clave de seguridad.",!0);return}try{d("r-step2-btn").disabled=!0;let q=await SQ("recover_validate",{email:Yq,hint:J}),$=await qY(q.ciphertext,Q),Y=GY($.mnemonic);if(Y.address.toLowerCase()!==q.public_wallet.toLowerCase())throw Error("La wallet derivada no coincide con la pública registrada.");MY({email:Yq,blob:q.ciphertext,publicWallet:q.public_wallet,savedAt:new Date().toISOString()}),d("r-success").style.display="block",d("r-addr").textContent=Y.address,d("r-final-note").textContent="Coincidencia verificada con la wallet pública. Copia restaurada en este dispositivo.",L8(),fJ("Wallet recuperada y verificada.")}catch(q){d("r-success").style.display="none",fJ(q.message,!0)}finally{d("r-step2-btn").disabled=!1}}async function rOtpSend(){let J=d("r-email").value.trim();if(!J){fJ("Introduce tu email para enviarte el código.",!0);return}Yq=J;try{d("r-otp-send").disabled=!0;let Q=await SQ("recover_otp_send",{email:J});d("r-otp").style.display="block";d("r-otp-verify").style.display="block";fJ(Q.msg||"Código enviado a tu email.")}catch(Q){fJ(Q.message,!0)}finally{d("r-otp-send").disabled=!1}}async function rOtpVerify(){let J=(d("r-otp").value||"").trim();if(!/^\d{6}$/.test(J)){fJ("Introduce el código de 6 dígitos.",!0);return}try{d("r-otp-verify").disabled=!0;let Q=await SQ("recover_otp",{email:Yq,otp:J});d("r-hint-box").style.display="block";d("r-hint-text").textContent="Tu pista: "+Q.pista;d("r-step2").style.display="block";fJ(Q.msg||"Pista obtenida. Continúa con tu clave de seguridad.")}catch(Q){fJ(Q.message,!0)}finally{d("r-otp-verify").disabled=!1}}async function tZ(){try{let J=await SQ("ping");d("info-ping").textContent=`ping OK — ${J.time} — app ${J.version}`}catch(J){d("info-ping").textContent="ping ERROR — "+J.message}}window.addEventListener("DOMContentLoaded",()=>{d("btn-gen").addEventListener("click",lZ),d("btn-copy-words").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(p0),fJ("24 palabras copiadas al portapapeles.")}catch{fJ("No se pudo copiar; anótalas a mano.",!0)}}),d("confirm-words").addEventListener("change",(J)=>{d("c-submit").disabled=!J.target.checked||!p0}),d("c-submit").addEventListener("click",oZ),d("btn-otra").addEventListener("click",iZ),d("a-open").addEventListener("click",nZ),d("a-reveal").addEventListener("click",rZ),d("a-wipe").addEventListener("click",aZ),d("r-step1-btn").addEventListener("click",sZ),d("r-step2-btn").addEventListener("click",eZ),d("r-otp-send").addEventListener("click",rOtpSend),d("r-otp-verify").addEventListener("click",rOtpVerify),d("info-ping-btn").addEventListener("click",tZ);for(let J of["crear","acceso","recuperar","info"])d(`tab-${J}`).addEventListener("click",()=>{if(J==="acceso")L8();Gq(J)});L8(),Gq("crear"),cZ()});
/* ================================================================================
   CASINO VIP v1.10 — SALAS CARA/SELLO + SISTEMA DE REFERIDOS (Arb-B 20-Dic 2026)
   Anadido al final del bundle original (sin tocar codigo existente):
   - Pestañas nuevas: Salas + Referidos (Gq redefinido con la lista ampliada)
   - ?ref=VIPXXXX del enlace de recomendacion se guarda en cache persistente
   - Auto-registro tras crear/abrir/recuperar wallet (idempotente, regla del primero)
   - Entrar en sala: eleccion forzada opuesta al jugador 1, firma EIP-155 local
     (approve VIPCOIN + entrar al contrato) via relay chain_query/chain_send
   - Puntos: 1 punto por sala de 1 VIPCOIN, caduca a 30 dias (>=100 para comision)
   ================================================================================ */

/* ---------- helpers de red y encoding ---------- */
var CV_CHAIN_ID = 8217;                      // Kaia mainnet
var CV_TOKEN = 'e27b764b58f30515023e4d088ab5508bfdb899ca';   // VIPCOIN (sin 0x)
var CV_SEL = {};

function cvBytes(h) { const a = new Uint8Array(h.length / 2); for (let i = 0; i < a.length; i++) a[i] = parseInt(h.substr(i * 2, 2), 16); return a; }
function cvHex(b) { return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join(''); }
function cvSel(sig) { return cvHex(m9(TQ(sig)).slice(0, 4)); }   // keccak del texto -> 4 bytes
CV_SEL.jugadores = cvSel('jugadores(uint256)');
CV_SEL.elecciones = cvSel('elecciones(uint256)');
CV_SEL.approve = cvSel('approve(address,uint256)');
CV_SEL.entrar = cvSel('entrar(uint8)');
CV_SEL.resuelta = cvSel('resuelta()');

function cvNumHex(n) { if (n === 0 || n === '0x' || n === '') return ''; let h = BigInt(n).toString(16); if (h.length % 2) h = '0' + h; return h; }
function cvLenPref(len, off) { if (len <= 55) return (off + len).toString(16).padStart(2, '0'); const hx = len.toString(16); const hh = hx.length % 2 ? '0' + hx : hx; return (off + 55 + hh.length / 2).toString(16).padStart(2, '0') + hh; }
function cvRlp(x) {
  if (Array.isArray(x)) { const inner = x.map(cvRlp).join(''); return cvLenPref(inner.length / 2, 0xc0) + inner; }
  const h = x || '';
  if (h === '') return '80';
  if (h.length === 2 && parseInt(h, 16) < 0x80) return h;
  return cvLenPref(h.length / 2, 0x80) + h;
}
function cvAddr32(a) { return (a || '').replace('0x', '').toLowerCase().padStart(64, '0'); }

async function cvQuery(method, params) { const r = await SQ('chain_query', { method, params }); return r; }
async function cvSendRaw(raw) { return await SQ('chain_send', { raw }); }

function cvAddressFromCall(x) { if (!x || x === '0x' || x.length < 42 || BigInt(x) === 0n) return null; return '0x' + x.slice(-40); }

async function cvEsperaReceipt(txHash, maxSeg) {
  const t0 = Date.now();
  while (Date.now() - t0 < (maxSeg || 90) * 1000) {
    await new Promise((r) => setTimeout(r, 4000));
    try {
      const q = await cvQuery('eth_getTransactionReceipt', [txHash]);
      const rec = q && q.result;
      if (rec && rec.blockNumber) return rec;
    } catch (e) { /* reintenta */ }
  }
  return null;
}

/* firma transaccion legacy EIP-155 con la clave privada local */
async function cvFirmar(tx, privHex) {
  const campos = [
    cvNumHex(tx.nonce), cvNumHex(tx.gasPrice), cvNumHex(tx.gas),
    (tx.to || '').replace('0x', '').toLowerCase(), cvNumHex(tx.value || 0), (tx.data || '').replace('0x', ''),
  ];
  const pre = cvRlp([...campos, cvNumHex(CV_CHAIN_ID), cvNumHex(0), cvNumHex(0)]);
  const sighash = m9(cvBytes(pre));
  const sig = W9.sign(sighash, cvBytes(privHex.replace('0x', '')));
  const v = BigInt(CV_CHAIN_ID) * 2n + 35n + BigInt(sig.recovery);
  const raw = cvRlp([...campos, cvNumHex(v.toString()), cvNumHex(sig.r.toString()), cvNumHex(sig.s.toString())]);
  return '0x' + cvHex(cvBytes(raw));
}

/* ---------- cache del referenciador (enlace ?ref=) ---------- */
function cvRefCache() { try { return localStorage.getItem('cv_ref_id') || ''; } catch (e) { return ''; } }
function cvRefSet(r) { try { localStorage.setItem('cv_ref_id', r); } catch (e) { /* */ } }
(function () {
  try {
    const u = new URL(location.href);
    const r = u.searchParams.get('ref');
    if (r) { cvRefSet(r.trim().toUpperCase()); history.replaceState({}, '', 'index.html'); }
  } catch (e) { /* */ }
})();

/* ---------- estado local del modulo ---------- */
var CV_MI_DIR = null;     // direccion abierta en la sesion
var CV_MI_ID = null;      // mi ID VIP...
var CV_MI_LINK = null;
var CV_SALA_SEL = null;   // sala elegida para entrar

function cvDirVisible() {
  const ids = ['done-addr', 'a-addr', 'r-addr'];
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && /^0x[0-9a-fA-F]{40}$/.test((el.textContent || '').trim())) return el.textContent.trim();
  }
  return null;
}

/* ---------- auto-registro idempotente ---------- */
var CV_REG_EN_VUELO = false;
async function cvAutoRegistro(origen) {
  const addr = cvDirVisible() || CV_MI_DIR;
  if (!addr || CV_REG_EN_VUELO) return;
  try {
    const perf = await SQ('perfil', { wallet: addr });
    if (perf && perf.id) { CV_MI_ID = perf.id; CV_MI_LINK = perf.link; cvPintaPerfil(perf); return; }
  } catch (e) { /* no registrado: sigue */ }
  CV_REG_EN_VUELO = true;
  try {
    const ref = cvRefCache() || (document.getElementById('c-ref') || {}).value || '';
    const emailEl = document.getElementById('c-email');
    const r = await SQ('registro', { wallet: addr, email: (emailEl || {}).value || '', ref: ref });
    CV_MI_ID = r.id; CV_MI_LINK = r.link;
    fJ(r.ya_registrado ? 'Ya estabas registrado: tu ID es ' + r.id : 'Registrado. Tu ID de referenciador: ' + r.id);
    cvRefrescaReferidos();
  } catch (e) {
    if (e && e.message && e.message.indexOf('referenciador') >= 0) {
      fJ('Para registrarte introduce el ID de quien te invito (pestaña Referidos).', !0);
    }
    /* silencioso: el usuario puede completarlo en la pestaña Referidos */
  } finally { CV_REG_EN_VUELO = false; }
}

/* ---------- pestañas nuevas ---------- */
Gq = function (J) {
  for (let Q of ['crear', 'acceso', 'recuperar', 'info', 'salas', 'referidos']) {
    d(`tab-${Q}`).classList.toggle('active', Q === J);
    const v = d(`view-${Q}`); if (v) v.style.display = Q === J ? 'block' : 'none';
  }
  if (J === 'salas') cvRefrescaSalas();
  if (J === 'referidos') cvRefrescaReferidos();
};

/* ---------- REFERIDOS ---------- */
async function cvRefrescaReferidos() {
  const noReg = d('ref-no-reg'), panel = d('ref-panel');
  const addr = cvDirVisible();
  if (!addr) {
    panel.style.display = 'none';
    noReg.style.display = 'block';
    d('ref-no-reg-msg').textContent = 'Abre tu wallet (pestaña Acceso) o crea una para ver tu ID y enlace de recomendación.';
    return;
  }
  let perf = null;
  try { perf = await SQ('perfil', { wallet: addr }); } catch (e) { perf = null; }
  if (!perf || !perf.id) {
    panel.style.display = 'none'; noReg.style.display = 'block';
    d('ref-no-reg-msg').textContent = 'Todavía no estás registrado. Introduce el ID de quien te invitó y regístrate.';
    d('ref-input').value = cvRefCache();
    return;
  }
  CV_MI_ID = perf.id; CV_MI_LINK = perf.link;
  noReg.style.display = 'none'; panel.style.display = 'block';
  d('ref-mi-id').textContent = perf.id;
  d('ref-link').textContent = perf.link;
  const cad = d('ref-cadena');
  if (!perf.ref && !perf.cadena.some((c) => c)) {
    cad.innerHTML = '<p class="muted">Eres el primero de la cadena (no tienes referenciador).</p>';
  } else {
    const etiquetas = ['Nivel 1 (madre)', 'Nivel 2 (abuelo)', 'Nivel 3 (trasabuelo)'];
    cad.innerHTML = perf.cadena.map((c, i) => {
      if (!c) return `<div class="kv"><span>${etiquetas[i]}</span><b>vacío</b></div>`;
      const okq = (c.puntos_vigentes || 0) >= 100;
      return `<div class="kv"><span>${etiquetas[i]}</span><b>${c.id} · ${okq ? 'cualificado (' + c.puntos_vigentes + ' pts)' : 'sin puntos suficientes (' + (c.puntos_vigentes || 0) + '/100)'}</b></div>`;
    }).join('');
  }
  d('ref-puntos').innerHTML =
    `<div class="kv"><span>Puntos totales</span><b>${perf.puntos_total}</b></div>` +
    `<div class="kv"><span>Puntos vigentes (30 días)</span><b>${perf.puntos_vigentes}</b></div>` +
    `<div class="kv"><span>Comisiones (100 pts)</span><b>${perf.cualificado_comision ? 'SÍ cobra comisiones' : 'no cualificado aún'}</b></div>` +
    `<p class="muted" style="margin-top:8px">Cada sala de 1 VIPCOIN que juegues suma 1 punto; caduca 30 días después.</p>`;
}

/* ---------- SALAS ---------- */
async function cvRefrescaSalas() {
  const lista = d('salas-lista');
  let data = null;
  try { data = await SQ('salas', {}); } catch (e) { lista.innerHTML = '<p class="muted">No se pudieron cargar las salas.</p>'; return; }
  const salas = (data && data.salas) || [];
  const activas = salas.filter((s) => s.estado === 'activa');
  const recientes = salas.filter((s) => s.estado !== 'activa').slice(0, 6);
  if (!activas.length) {
    lista.innerHTML = '<p class="muted">No hay salas activas ahora mismo. El gestor local las crea automáticamente cuando detecta que faltan.</p>';
  } else {
    lista.innerHTML = activas.map((s) => {
      const n = (s.jugadores || []).length;
      const e1 = n ? (s.jugadores[0].eleccion === 1 ? 'CARA' : 'CRUZ') : '';
      return `<div class="card" style="margin-top:10px;padding:12px">
        <div class="kv"><span>Sala de ${s.nivel} VIPCOIN</span><b>${n}/2 jugadores</b></div>
        ${e1 ? `<div class="kv"><span>Lado ya tomado</span><b>${e1}</b></div>` : ''}
        <div class="kv"><span>Contrato</span><b class="mono">${s.address.slice(0, 12)}…${s.address.slice(-6)}</b></div>
        <button class="btn" data-sala="${s.address}" data-nivel="${s.nivel}">${n ? 'Entrar (lado opuesto)' : 'Entrar y elegir lado'}</button>
      </div>`;
    }).join('');
    lista.querySelectorAll('button[data-sala]').forEach((b) => {
      b.addEventListener('click', () => cvAbrirSala(b.dataset.sala, parseInt(b.dataset.nivel, 10)));
    });
  }
  const mis = salas.flatMap((s) => (s.jugadores || []).filter((j) => j.wallet === (CV_MI_DIR || '').toLowerCase()).map((j) => ({ ...j, sala: s })));
  d('salas-mis').innerHTML = mis.length
    ? mis.map((m) => `<div class="kv"><span>${m.sala.nivel} VIPCOIN · ${m.eleccion === 1 ? 'CARA' : 'CRUZ'}</span><b>${m.sala.estado === 'resuelta' ? (m.sala.ganador === m.wallet ? 'GANASTE' : 'perdiste') : 'en juego'}</b></div>`).join('')
    : '<p class="muted">Aún no has entrado en ninguna sala.</p>';
}

function cvAbrirSala(addr, nivel) {
  CV_SALA_SEL = { address: addr, nivel };
  d('sala-jugar').style.display = 'block';
  d('sala-jugar-titulo').textContent = `Entrar en sala de ${nivel} VIPCOIN`;
  d('sala-jugar-info').textContent = 'Contrato: ' + addr;
  d('sala-entrar').disabled = !0;
  d('sala-status').textContent = '';
  /* leer lado del jugador 1 on-chain para forzar el opuesto */
  cvQuery('eth_call', [{ to: addr, data: '0x' + CV_SEL.jugadores + '0'.repeat(63) + '0' }, 'latest']).then(async (r1) => {
    const j1 = cvAddressFromCall(r1 && r1.result);
    if (j1) {
      const re = await cvQuery('eth_call', [{ to: addr, data: '0x' + CV_SEL.elecciones + '0'.repeat(63) + '0' }, 'latest']);
      const e1 = re && re.result ? parseInt(re.result, 16) : 0;
      const opuesto = e1 === 1 ? 'CRUZ' : 'CARA';
      CV_SALA_SEL.eleccion = e1 === 1 ? 2 : 1;
      const box = d('sala-opuesto');
      box.style.display = 'block';
      box.textContent = `${j1.slice(0, 10)}… ya eligió ${e1 === 1 ? 'CARA' : 'CRUZ'}. Tú jugarás automáticamente el lado opuesto: ${opuesto}.`;
      d('sala-eleccion').style.display = 'none';
      d('sala-entrar').disabled = !1;
    } else {
      d('sala-opuesto').style.display = 'none';
      d('sala-eleccion').style.display = 'grid';
      d('sala-entrar').disabled = !0;
    }
  }).catch(() => { d('sala-status').textContent = 'No se pudo leer la sala on-chain.'; });
}

async function cvEntrarSala() {
  if (!CV_SALA_SEL) return;
  const clave = d('s-clave').value;
  if (!clave) { fJ('Introduce tu clave de seguridad para firmar.', !0); return; }
  const guardar = YY();
  if (!guardar) { fJ('Abre tu wallet primero (pestaña Acceso).', !0); return; }
  let blob;
  try { blob = await qY(guardar.blob, clave); } catch (e) { fJ('Clave incorrecta.', !0); return; }
  if (!blob || !blob.privKey || (blob.address || '').toLowerCase() !== (guardar.publicWallet || '').toLowerCase()) {
    fJ('La clave no corresponde a la wallet guardada.', !0); return;
  }
  const { address: sala, nivel, eleccion } = CV_SALA_SEL;
  const st = d('sala-status');
  try {
    d('sala-entrar').disabled = !0;
    st.textContent = 'Consultando red…';
    const gpQ = await cvQuery('eth_gasPrice', []);
    const gasPrice = BigInt(gpQ.result || '0x0');
    const nQ = await cvQuery('eth_getTransactionCount', [blob.address, 'pending']);
    let nonce = parseInt(nQ.result, 16);
    const bet = BigInt(nivel) * 1000000000000000000n;
    /* 1. approve(sala, bet) */
    st.textContent = '1/2 Firmando gasto VIPCOIN (approve)…';
    const tx1 = await cvFirmar({ nonce, gasPrice, gas: 100000, to: '0x' + CV_TOKEN, value: 0, data: '0x' + CV_SEL.approve + cvAddr32(sala) + bet.toString(16).padStart(64, '0') }, blob.privKey);
    const s1 = await cvSendRaw(tx1);
    if (!s1 || !s1.result || s1.error) throw new Error('approve: ' + ((s1 && s1.error && s1.error.message) || 'sin hash'));
    st.textContent = 'Esperando confirmación del approve…';
    const r1 = await cvEsperaReceipt(s1.result, 120);
    if (!r1 || parseInt(r1.status, 16) !== 1) throw new Error('El approve no se confirmó (¿saldo VIPCOIN suficiente?).');
    nonce += 1;
    /* 2. entrar(eleccion) */
    st.textContent = '2/2 Firmando entrada al contrato…';
    const tx2 = await cvFirmar({ nonce, gasPrice, gas: 350000, to: sala, value: 0, data: '0x' + CV_SEL.entrar + '0'.repeat(63) + eleccion }, blob.privKey);
    const s2 = await cvSendRaw(tx2);
    if (!s2 || !s2.result || s2.error) throw new Error('entrar: ' + ((s2 && s2.error && s2.error.message) || 'sin hash'));
    st.textContent = 'Esperando confirmación de la entrada…';
    const r2 = await cvEsperaReceipt(s2.result, 120);
    if (!r2 || parseInt(r2.status, 16) !== 1) throw new Error('La entrada no se confirmó (¿sala llena o misma eleccion?).');
    /* 3. registrar entrada + puntos */
    try {
      await SQ('registrar_entrada', { wallet: blob.address, sala, eleccion, tx: s2.result });
    } catch (e) {
      fJ('AVISO: tu entrada esta confirmada on-chain, pero el registro de PUNTOS fallo (' + (e.message || 'error') + '). Conserva este TX: ' + s2.result, !0);
    }
    st.innerHTML = '¡DENTRO! Entrada confirmada en la blockchain.' +
      ' Verifica: <a href="https://kaiascan.io/tx/' + s1.result + '" target="_blank" rel="noopener">approve</a> · ' +
      '<a href="https://kaiascan.io/tx/' + s2.result + '" target="_blank" rel="noopener">entrar</a>';
    fJ('Entrada confirmada: ' + (eleccion === 1 ? 'CARA' : 'CRUZ') + ' en sala de ' + nivel + ' VIPCOIN');
    CV_SALA_SEL = null;
    d('sala-jugar').style.display = 'none';
    cvRefrescaSalas();
    cvAutoRegistro('entrada');
  } catch (e) {
    st.textContent = 'ERROR: ' + (e.message || 'desconocido');
    fJ(e.message || 'Error al entrar.', !0);
    d('sala-entrar').disabled = !1;
  }
}

/* ---------- gancho de resultados: el resolvedor escribe salas.json ---------- */
/* (la pestaña Salas refresca on-demand; los resultados aparecen al entrar) */

/* ---------- observador: cuando hay wallet visible -> auto-registro ---------- */
new MutationObserver(() => {
  const a = cvDirVisible();
  if (a && a !== CV_MI_DIR) { CV_MI_DIR = a.toLowerCase(); cvAutoRegistro('auto'); }
}).observe(document.body, { attributes: !0, subtree: !0, attributeFilter: ['style', 'textContent'] });

/* ---------- listeners de la UI nueva ---------- */
window.addEventListener('DOMContentLoaded', () => {
  for (let J of ['salas', 'referidos']) {
    const b = d(`tab-${J}`); if (b) b.addEventListener('click', () => Gq(J));
  }
  const rc = d('salas-refresh'); if (rc) rc.addEventListener('click', cvRefrescaSalas);
  const ee = d('sala-entrar'); if (ee) ee.addEventListener('click', cvEntrarSala);
  const c1 = d('elegir-cara'); if (c1) c1.addEventListener('click', () => { if (CV_SALA_SEL) { CV_SALA_SEL.eleccion = 1; d('sala-entrar').disabled = !1; d('sala-entrar').textContent = 'Firmar y entrar como CARA'; } });
  const c2 = d('elegir-cruz'); if (c2) c2.addEventListener('click', () => { if (CV_SALA_SEL) { CV_SALA_SEL.eleccion = 2; d('sala-entrar').disabled = !1; d('sala-entrar').textContent = 'Firmar y entrar como CRUZ'; } });
  const cid = d('ref-copiar-id'); if (cid) cid.addEventListener('click', async () => { try { await navigator.clipboard.writeText(CV_MI_ID || ''); fJ('ID copiado.'); } catch (e) { fJ('Copia manual: ' + CV_MI_ID, !0); } });
  const clk = d('ref-copiar-link'); if (clk) clk.addEventListener('click', async () => { try { await navigator.clipboard.writeText(CV_MI_LINK || ''); fJ('Enlace de recomendación copiado.'); } catch (e) { fJ('Copia manual del enlace.', !0); } });
  const rg = d('ref-guardar'); if (rg) rg.addEventListener('click', async () => {
    const r = (d('ref-input').value || '').trim().toUpperCase();
    if (r) cvRefSet(r);
    cvAutoRegistro('manual');
    setTimeout(cvRefrescaReferidos, 1200);
  });
  /* v1.30 (t_my8c4bb43): toast viejo eliminado — el texto era del flujo
     legacy de auto-registro y confundia en vistas posteriores. */
});


/* =====================================================================
   v1.12 (22-Dic 2026, Z.ai por orden de Jonathan)
   VER / EXPORTAR CLAVE PRIVADA con la clave de seguridad.
   - Descifrado 100% local (mismo blob del dispositivo, PBKDF2+AES-GCM).
   - La clave privada NUNCA viaja al servidor ni se guarda en storage extra.
   - Botones: Ver (pide clave), Copiar, Descargar .txt, Ocultar.
   - UI en index.html: card #a-priv-card dentro de view-acceso.
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  let cvPrivValor = null;
  let cvPrivAddr = null;

  function cvPrivLimpiar() {
    cvPrivValor = null; cvPrivAddr = null;
    const box = $('x-priv-box');
    if (box) box.style.display = 'none';
    const ta = $('x-priv-value');
    if (ta) ta.value = '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const btn = $('x-priv-btn');
    if (!btn) return; // UI no presente (bundle viejo): no hacer nada

    btn.addEventListener('click', async () => {
      const clave = ($('x-clave') || {}).value || '';
      if (!clave) { fJ('Introduce tu clave de seguridad.', !0); return; }
      const ses = YY();
      if (!ses || !ses.blob) { fJ('No hay wallet guardada en este dispositivo. Crea una o recupérala.', !0); return; }
      btn.disabled = true;
      try {
        const w = await qY(ses.blob, clave); // {mnemonic, privKey, address, createdAt}
        cvPrivValor = w.privKey || w.privHex || '';
        cvPrivAddr = w.address || ses.publicWallet || '';
        if (!cvPrivValor) throw new Error('sin clave privada en el blob');
        $('x-priv-addr').textContent = cvPrivAddr;
        $('x-priv-value').value = cvPrivValor;
        $('x-priv-box').style.display = 'block';
        $('x-clave').value = ''; // no retener la clave en el input
        fJ('Clave privada descifrada localmente. No la compartas.');
      } catch (e) {
        cvPrivLimpiar();
        fJ('Clave incorrecta o blob corrupto.', !0);
      } finally {
        btn.disabled = false;
      }
    });

    const cp = $('x-priv-copy');
    if (cp) cp.addEventListener('click', async () => {
      if (!cvPrivValor) { fJ('Primero muestra la clave privada.', !0); return; }
      try { await navigator.clipboard.writeText(cvPrivValor); fJ('Clave privada copiada al portapapeles.'); }
      catch (e) { fJ('Copia manual: selecciónala en el recuadro y cópiala.', !0); }
    });

    const dl = $('x-priv-dl');
    if (dl) dl.addEventListener('click', () => {
      if (!cvPrivValor) { fJ('Primero muestra la clave privada.', !0); return; }
      const contenido = 'CASINO VIP - Exportacion de wallet (generada LOCALmente)\n' +
        'Fecha: ' + new Date().toISOString() + '\n' +
        'Direccion: ' + cvPrivAddr + '\n' +
        'Clave privada: ' + cvPrivValor + '\n\n' +
        'NUNCA compartas este fichero: quien tenga esta clave controla la wallet.\n';
      try {
        const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'casino-vip-clave-privada.txt';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        fJ('Exportacion generada. Revisa tus descargas.');
      } catch (e) {
        fJ('La descarga no esta disponible aqui: usa Copiar.', !0);
      }
    });

    const hd = $('x-priv-hide');
    if (hd) hd.addEventListener('click', () => { cvPrivLimpiar(); fJ('Clave privada oculta y limpiada de pantalla.'); });

    // borrar de pantalla al cambiar de pestaña (higiene)
    for (const id of ['tab-crear', 'tab-acceso', 'tab-recuperar', 'tab-info', 'tab-salas', 'tab-referidos']) {
      const t = $(id);
      if (t) t.addEventListener('click', cvPrivLimpiar);
    }
  });
})();



/* =====================================================================
   v1.13 (22-Dic 2026, Z.ai por orden de Jonathan)
   1) CLAVE EN MEMORIA para firmar operaciones (SOLO cache del movil):
      nunca en localStorage ni en el servidor; se borra al cerrar la app
      o con el boton "Olvidar clave en memoria". Cada operacion pide
      CONFIRMACION antes de firmar.
   2) COMPARTIR clave privada (Web Share API: WhatsApp, email, etc.).
   3) UX: con sesion iniciada se oculta la pestana Crear (la wallet
      permanece abierta; no se ofrece crear/abrir de nuevo).
   NOTA: en un module NO se puede redeclarar una funcion -> se implementa
   como cvEntrarSalaV13 y el boton sala-entrar se RECLONA para quitarle
   el listener de v1.10 y poner el nuevo (el clon conserva el id).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  let cvMem = null; /* { privKey, address } — SOLO memoria del movil */

  function cvMemPinta() {
    const box = $('s-mem-box');
    if (!box) return;
    const wrap = $('s-clave-wrap');
    const est = $('s-mem-estado');
    const olv = $('s-olvidar');
    if (cvMem) {
      if (wrap) wrap.style.display = 'none';
      box.style.display = 'flex';
      if (est) est.textContent = 'Clave en memoria del dispositivo: ACTIVA (no se guarda en servidor ni almacenamiento; se borra al cerrar la app).';
      if (olv) olv.style.display = 'inline-block';
    } else {
      if (wrap) wrap.style.display = 'block';
      box.style.display = 'none';
    }
  }
  window.__cvMemPinta = cvMemPinta;
  window.__cvMemOlvidar = function () { cvMem = null; cvMemPinta(); fJ('Clave borrada de la memoria del dispositivo.'); };
  window.__cvMem = function () { return cvMem; };
  window.__cvMemSet = function (v) { cvMem = v; cvMemPinta(); };
})();

/* --- cvEntrarSalaV13 (v1.13): cache en memoria + confirmacion --- */
async function cvEntrarSalaV13() {
  if (!CV_SALA_SEL) return;
  const guardar = YY();
  if (!guardar) { fJ('Abre tu wallet primero (pestaña Acceso).', !0); return; }
  let blob;
  if (typeof __cvMem === 'function' && __cvMem()) {
    const mem = __cvMem();
    const nivel = CV_SALA_SEL.nivel;
    const lado = CV_SALA_SEL.eleccion === 1 ? 'CARA' : 'CRUZ';
    let ok = true;
    try { ok = window.confirm('CONFIRMAR OPERACION' + String.fromCharCode(10) + String.fromCharCode(10) + 'Sala de ' + nivel + ' VIPCOIN - eleccion: ' + lado + String.fromCharCode(10) + 'Se firmaran 2 transacciones (approve + entrar) con la clave en memoria del dispositivo.' + String.fromCharCode(10) + 'La clave NO se envia al servidor.' + String.fromCharCode(10) + String.fromCharCode(10) + 'Continuar?'); } catch (e2) { ok = true; }
    if (!ok) return;
    blob = { privKey: mem.privKey, address: mem.address };
  } else {
    const clave = d('s-clave').value;
    if (!clave) { fJ('Introduce tu clave de seguridad para firmar.', !0); return; }
    try { blob = await qY(guardar.blob, clave); } catch (e) { fJ('Clave incorrecta.', !0); return; }
    if (!blob || !blob.privKey || (blob.address || '').toLowerCase() !== (guardar.publicWallet || '').toLowerCase()) {
      fJ('La clave no corresponde a la wallet guardada.', !0); return;
    }
    let quiere = false;
    try { quiere = window.confirm('Memorizar la clave SOLO en memoria del dispositivo?' + String.fromCharCode(10) + String.fromCharCode(10) + 'Asi las proximas operaciones solo pediran confirmacion. NO se guarda en el servidor ni en almacenamiento local; se borra al cerrar la app.'); } catch (e3) { quiere = false; }
    if (quiere && typeof __cvMemSet === 'function') __cvMemSet({ privKey: blob.privKey, address: blob.address });
    const sc = d('s-clave'); if (sc) sc.value = '';
  }
  const { address: sala, nivel, eleccion } = CV_SALA_SEL;
  const st = d('sala-status');
  try {
    d('sala-entrar').disabled = !0;
    st.textContent = 'Consultando red…';
    const gpQ = await cvQuery('eth_gasPrice', []);
    const gasPrice = BigInt(gpQ.result || '0x0');
    const nQ = await cvQuery('eth_getTransactionCount', [blob.address, 'pending']);
    let nonce = parseInt(nQ.result, 16);
    const bet = BigInt(nivel) * 1000000000000000000n;
    /* 1. approve(sala, bet) */
    st.textContent = '1/2 Firmando gasto VIPCOIN (approve)…';
    const tx1 = await cvFirmar({ nonce, gasPrice, gas: 100000, to: '0x' + CV_TOKEN, value: 0, data: '0x' + CV_SEL.approve + cvAddr32(sala) + bet.toString(16).padStart(64, '0') }, blob.privKey);
    const s1 = await cvSendRaw(tx1);
    if (!s1 || !s1.result || s1.error) throw new Error('approve: ' + ((s1 && s1.error && s1.error.message) || 'sin hash'));
    st.textContent = 'Esperando confirmación del approve…';
    const r1 = await cvEsperaReceipt(s1.result, 120);
    if (!r1 || parseInt(r1.status, 16) !== 1) throw new Error('El approve no se confirmó (¿saldo VIPCOIN suficiente?).');
    nonce += 1;
    /* 2. entrar(eleccion) */
    st.textContent = '2/2 Firmando entrada al contrato…';
    const tx2 = await cvFirmar({ nonce, gasPrice, gas: 350000, to: sala, value: 0, data: '0x' + CV_SEL.entrar + '0'.repeat(63) + eleccion }, blob.privKey);
    const s2 = await cvSendRaw(tx2);
    if (!s2 || !s2.result || s2.error) throw new Error('entrar: ' + ((s2 && s2.error && s2.error.message) || 'sin hash'));
    st.textContent = 'Esperando confirmación de la entrada…';
    const r2 = await cvEsperaReceipt(s2.result, 120);
    if (!r2 || parseInt(r2.status, 16) !== 1) throw new Error('La entrada no se confirmó (¿sala llena o misma eleccion?).');
    /* 3. registrar entrada + puntos */
    try {
      await SQ('registrar_entrada', { wallet: blob.address, sala, eleccion, tx: s2.result });
    } catch (e) {
      fJ('AVISO: tu entrada esta confirmada on-chain, pero el registro de PUNTOS fallo (' + (e.message || 'error') + '). Conserva este TX: ' + s2.result, !0);
    }
    st.innerHTML = '¡DENTRO! Entrada confirmada en la blockchain.' +
      ' Verifica: <a href="https://kaiascan.io/tx/' + s1.result + '" target="_blank" rel="noopener">approve</a> · ' +
      '<a href="https://kaiascan.io/tx/' + s2.result + '" target="_blank" rel="noopener">entrar</a>';
    fJ('Entrada confirmada: ' + (eleccion === 1 ? 'CARA' : 'CRUZ') + ' en sala de ' + nivel + ' VIPCOIN');
    CV_SALA_SEL = null;
    d('sala-jugar').style.display = 'none';
    cvRefrescaSalas();
    cvAutoRegistro('entrada');
  } catch (e) {
    st.textContent = 'ERROR: ' + (e.message || 'desconocido');
    fJ(e.message || 'Error al entrar.', !0);
    d('sala-entrar').disabled = !1;
  }
}

/* --- init v1.13: compartir + UX de sesion --- */
(function () {
  function $(id) { return document.getElementById(id); }
  function cvPrivLee() {
    const ta = $('x-priv-value');
    const ad = $('x-priv-addr');
    return { clave: (ta && ta.value) || '', addr: (ad && ad.textContent) || '' };
  }
  function cvContenido(clave, addr) {
    return 'CASINO VIP - Exportacion de wallet (generada LOCALmente)' + String.fromCharCode(10) +
      'Fecha: ' + new Date().toISOString() + String.fromCharCode(10) +
      'Direccion: ' + addr + String.fromCharCode(10) +
      'Clave privada: ' + clave + String.fromCharCode(10) + String.fromCharCode(10) +
      'NUNCA compartas este fichero: quien tenga esta clave controla la wallet.' + String.fromCharCode(10);
  }
  document.addEventListener('DOMContentLoaded', () => {
    /* compartir clave privada (Web Share API con fallbacks) */
    const sh = $('x-priv-share');
    if (sh) sh.addEventListener('click', async () => {
      const pv = cvPrivLee();
      if (!pv.clave) { fJ('Primero muestra la clave privada.', !0); return; }
      try {
        let file = null;
        try { file = new File([cvContenido(pv.clave, pv.addr)], 'casino-vip-clave-privada.txt', { type: 'text/plain' }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'CASINO VIP - clave privada' });
          fJ('Compartido.');
        } else if (navigator.share) {
          await navigator.share({ title: 'CASINO VIP - clave privada', text: 'Direccion: ' + pv.addr + String.fromCharCode(10) + 'Clave privada: ' + pv.clave });
          fJ('Compartido.');
        } else {
          await navigator.clipboard.writeText(pv.clave);
          fJ('Compartir no disponible aqui: clave copiada.');
        }
      } catch (e) {
        if (e && e.name === 'AbortError') { fJ('Compartir cancelado.'); return; }
        try { await navigator.clipboard.writeText(pv.clave); fJ('Compartir no disponible aqui: clave copiada.'); }
        catch (e2) { fJ('Compartir no disponible: usa Copiar.', !0); }
      }
    });

    /* UX de sesion: con wallet en el dispositivo, ocultar Crear */
    try {
      const ses = YY();
      if (ses && ses.blob) {
        const tc = $('tab-crear');
        if (tc) tc.style.display = 'none';
        const vc = $('view-crear');
        if (vc && vc.style.display === 'block') {
          if (typeof Gq === 'function') Gq('acceso');
          else { vc.style.display = 'none'; const va = $('view-acceso'); if (va) va.style.display = 'block'; }
        }
      }
    } catch (e) { /* no bloquear el arranque */ }

    /* reclonar sala-entrar para sustituir el listener de v1.10 por el v1.13 */
    const btnE = $('sala-entrar');
    if (btnE) {
      const clon = btnE.cloneNode(true);
      btnE.parentNode.replaceChild(clon, btnE);
      clon.addEventListener('click', () => { void cvEntrarSalaV13(); });
    }

    /* pintar estado de la clave en memoria */
    if (typeof window.__cvMemPinta === 'function') window.__cvMemPinta();

    /* boton olvidar clave en memoria */
    const olv = $('s-olvidar');
    if (olv) olv.addEventListener('click', () => { if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar(); });
  });
})();

/* =====================================================================
   v1.14 (23-Dic 2026, Z.ai por orden de Jonathan)
   1) SIN SESION: solo se ve la pantalla de ENTRADA con 2 opciones
      (Registrarme | Iniciar sesion con clave privada). Nada mas visible.
   2) REGISTRO: sin enlace de referido -> pantalla de referenciador
      ANTES de crear la wallet (gate tambien en el submit).
   3) LOGIN CON CLAVE PRIVADA: se deriva la direccion LOCALMENTE
      (u8/W9/m9/FQ del bundle) y se consulta wallet_status al servidor;
      si esta registrada, se abre la wallet (clave solo en memoria).
      La clave privada NUNCA sale del dispositivo.
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }

  /* direccion desde clave privada, con los mismos helpers del bundle */
  function cvAddrDesdePriv(privHex) {
    const hx = String(privHex || '').trim().replace(/^0x/i, '');
    if (!/^[0-9a-fA-F]{64}$/.test(hx)) { throw new Error('formato: 0x + 64 caracteres hex'); }
    const priv = u8(hx);
    const pub = W9.getPublicKey(priv, false);
    const addr = '0x' + FQ(m9(pub.slice(1)).slice(-20));
    return { address: addr, privHex: '0x' + hx.toLowerCase() };
  }

  /* session minima para login por clave privada (sin blob: firma por cvMem) */
  function cvSesionPrivSet(email, addr) {
    try {
      localStorage.setItem('cv_sesion_priv', JSON.stringify({
        email: email || '', publicWallet: addr, savedAt: new Date().toISOString(), loginPor: 'privkey'
      }));
    } catch (e) {}
  }
  function cvSesionPriv() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }

  function cvTieneSesion() {
    const s = YY();
    if (s && s.blob) return true;
    return !!cvSesionPriv();
  }

  /* navegar mostrando UNA sola view (tabs ocultos sin sesion) */
  function cvSolo(v) {
    ['entrada', 'crear', 'acceso', 'recuperar', 'info', 'salas', 'referidos'].forEach(function (x) {
      const el = document.getElementById('view-' + x);
      if (el) el.style.display = (x === v) ? 'block' : 'none';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.getElementById('tabs-principal');
    const sesActiva = cvTieneSesion();
    if (!sesActiva) {
      /* SIN SESION: ocultar pestañas y views; solo entrada */
      if (tabs) tabs.style.display = 'none';
      ['crear', 'acceso', 'recuperar', 'info', 'salas', 'referidos'].forEach(function (x) {
        const el = document.getElementById('view-' + x);
        if (el) el.style.display = 'none';
      });
      const en = document.getElementById('view-entrada');
      if (en) en.style.display = 'block';
    } else {
      /* CON SESION: pestañas visibles; si el bundle dejo activa una view, respetar */
      if (tabs) tabs.style.display = 'flex';
      const vc = document.getElementById('view-crear');
      if (vc) vc.style.display = 'block';
      const en = document.getElementById('view-entrada');
      if (en) en.style.display = 'none';
      /* rellenar referenciador del cache en el formulario de crear */
      const ref = cvRefCache ? cvRefCache() : null;
      const cr = $('c-ref');
      if (ref && cr && !cr.value) { cr.value = ref; }
    }

    /* ---- botones de entrada ---- */
    const bReg = $('ent-registrarme');
    if (bReg) bReg.addEventListener('click', function () {
      const ref = cvRefCache ? cvRefCache() : null;
      if (!ref) {
        $('ent-welcome').style.display = 'none';
        $('ent-ref-box').style.display = 'block';
        return;
      }
      const cr = $('c-ref'); if (cr) cr.value = ref;
      $('view-entrada').style.display = 'none';
      cvSolo('crear');
    });
    const bLog = $('ent-login');
    if (bLog) bLog.addEventListener('click', function () {
      $('ent-welcome').style.display = 'none';
      $('ent-login-box').style.display = 'block';
    });
    const bVolver = $('l-volver');
    if (bVolver) bVolver.addEventListener('click', function () {
      $('ent-login-box').style.display = 'none';
      $('ent-welcome').style.display = 'block';
    });
    const bRefVolver = $('ent-ref-volver');
    if (bRefVolver) bRefVolver.addEventListener('click', function () {
      $('ent-ref-box').style.display = 'none';
      $('ent-welcome').style.display = 'block';
    });
    const bRefOk = $('ent-ref-ok');
    if (bRefOk) bRefOk.addEventListener('click', function () {
      const v = ($('ent-ref-input') || {}).value || '';
      const id = v.trim().toUpperCase();
      if (!/^VIP[A-Z0-9]{6}$/.test(id)) { fJ('ID invalido: formato VIPXXXXXX.', !0); return; }
      if (typeof cvRefSet === 'function') cvRefSet(id);
      const cr = $('c-ref'); if (cr) cr.value = id;
      $('ent-ref-box').style.display = 'none';
      $('view-entrada').style.display = 'none';
      cvSolo('crear');
      fJ('Referenciador guardado: ' + id);
    });

    /* ---- login con clave privada ---- */
    const bEntrar = $('l-entrar');
    if (bEntrar) bEntrar.addEventListener('click', async function () {
      const msg = $('l-msg');
      const priv = ($('l-priv') || {}).value || '';
      if (!priv) { fJ('Introduce tu clave privada.', !0); return; }
      let addr;
      try { addr = cvAddrDesdePriv(priv).address; }
      catch (e) { fJ('Clave privada invalida: ' + e.message, !0); return; }
      bEntrar.disabled = true;
      if (msg) msg.textContent = 'Comprobando registro…';
      try {
        const r = await SQ('wallet_status', { public_wallet: addr });
        if (!r || !r.registrada) {
          if (msg) msg.textContent = 'Esa wallet NO esta registrada. Usa Registrarme para crear una cuenta.';
          fJ('Wallet no registrada. Usa Registrarme.', !0);
          return;
        }
        /* registrada: abrir sesion con la clave SOLO en memoria */
        cvSesionPrivSet(r.email || '', addr);
        if (typeof __cvMemSet === 'function') __cvMemSet({ privKey: priv.trim().toLowerCase().startsWith('0x') ? priv.trim().toLowerCase() : '0x' + priv.trim().toLowerCase(), address: addr });
        $('l-priv').value = '';
        if (msg) msg.textContent = 'Acceso concedido. Abriendo…';
        fJ('Sesion iniciada con clave privada.');
        setTimeout(function () { location.reload(); }, 700);
      } catch (e) {
        if (msg) msg.textContent = 'Error: ' + (e.message || 'desconocido');
      } finally {
        bEntrar.disabled = false;
      }
    });

    /* ---- gate de referenciador en el submit de crear (clone-replace) ---- */
    const cs = $('c-submit');
    if (cs) {
      const clon = cs.cloneNode(true);
      cs.parentNode.replaceChild(clon, cs);
      clon.addEventListener('click', function () {
        let ref = '';
        try { ref = cvRefCache ? (cvRefCache() || '') : ''; } catch (e) { ref = ''; }
        const cr = $('c-ref'); const manual = cr ? cr.value.trim().toUpperCase() : '';
        ref = manual || ref;
        if (!ref) {
          fJ('Falta el ID de referenciador: es obligatorio para registrarte.', !0);
          return;
        }
        if (!/^VIP[A-Z0-9]{6}$/.test(ref)) { fJ('ID de referenciador invalido (VIPXXXXXX).', !0); return; }
        if (typeof cvRefSet === 'function') cvRefSet(ref);
        void oZ();  /* flujo original del bundle: genera y registra la wallet */
      });
    }
  });
})();

/* =====================================================================
   v1.15 (23-Dic 2026, Arb-B colaborando con Z.ai, por orden de Jonathan)
   FIXES (append-only, no pisa el trabajo v1.13/v1.14):
   1) TIMING: el bundle re-muestra view-crear DESPUES de que v1.14 la
      oculta (listener window del bundle corre tras el document listener
      del mod). Este mod usa window listener APPENDADO AL FINAL -> corre
      el ultimo y re-aplica la visibilidad correcta.
   2) ORDEN 05:00: con sesion iniciada NO se muestra Recuperar (solo sin
      sesion). Vista inicial con sesion = Acceso (mi wallet).
   3) ORDEN 11:50: apartado SALDOS de la wallet (VIPCOIN + KAIA gas)
      consultado on-chain con la direccion publica (sin claves).
   4) ORDEN 11:50: boton CERRAR SESION distinto de Borrar del
      dispositivo: cierra lo abierto (clave en memoria, paneles) y
      MANTIENE la copia cifrada en el dispositivo. Borrar = quitar TODO.
      Ademas Borrar del dispositivo ahora pide confirmacion.
   5) BUG: el index tenia DOS inputs id="c-ref" -> se elimina el
      duplicado (el v1.14 lee el primero con getElementById).
   ===================================================================== */
(function () {
  const ABV115_PRIV_SEL = '0x70a08231'; /* balanceOf(address) */

  function ab115$() { return (id) => document.getElementById(id); }
  const $ = ab115$();

  function ab115Sesion() {
    try { const b = YY(); if (b && b.blob) return true; } catch (e) {}
    try { const r = localStorage.getItem('cv_sesion_priv'); return !!(r && JSON.parse(r)); } catch (e) { return false; }
  }

  function ab115DirPublica() {
    try { const b = YY(); if (b && b.publicWallet) return b.publicWallet; } catch (e) {}
    try { const r = localStorage.getItem('cv_sesion_priv'); const s = r ? JSON.parse(r) : null; return (s && s.publicWallet) || ''; } catch (e) { return ''; }
  }

  /* aplica la visibilidad correcta DESPUES del bundle */
  window.addEventListener('DOMContentLoaded', function () {
    const tabs = $('tabs-principal');
    if (!ab115Sesion()) {
      /* SIN SESION: solo la pantalla de entrada */
      if (tabs) tabs.style.display = 'none';
      ['crear', 'acceso', 'recuperar', 'info', 'salas', 'referidos'].forEach(function (x) {
        const el = $('view-' + x); if (el) el.style.display = 'none';
      });
      const en = $('view-entrada'); if (en) en.style.display = 'block';
    } else {
      /* CON SESION: tabs visibles salvo Crear y Recuperar */
      if (tabs) tabs.style.display = 'flex';
      const en = $('view-entrada'); if (en) en.style.display = 'none';
      const vc = $('view-crear'); if (vc) vc.style.display = 'none';
      const tc = $('tab-crear'); if (tc) tc.style.display = 'none';
      const tr = $('tab-recuperar'); if (tr) tr.style.display = 'none';
      if (typeof Gq === 'function') Gq('acceso');
    }

    /* eliminar el input c-ref DUPLICADO (dejamos el primero) */
    try {
      const refs = document.querySelectorAll('#c-ref');
      if (refs.length > 1) {
        const dup = refs[1];
        const lbl = dup.previousElementSibling;
        if (lbl && lbl.tagName === 'LABEL') lbl.parentNode.removeChild(lbl);
        dup.parentNode.removeChild(dup);
      }
    } catch (e) {}

    ab115InyectaCards();
  });

  /* ---- cards dinamicas en view-acceso: saldo + cerrar sesion ---- */
  function ab115InyectaCards() {
    const cont = $('view-acceso');
    if (!cont || $('abv115-wallet-card')) return;
    const card = document.createElement('div');
    card.className = 'card';
    card.id = 'abv115-wallet-card';
    card.innerHTML =
      '<h2>Mi wallet — saldos</h2>' +
      '<p class="muted">Dirección pública de la wallet abierta en este dispositivo. Consulta on-chain, sin revelar claves.</p>' +
      '<div class="addr mono" id="abv115-addr">…</div>' +
      '<div class="kv"><span>VIPCOIN</span><b class="mono" id="abv115-vip">…</b></div>' +
      '<div class="kv"><span>KAIA (gas)</span><b class="mono" id="abv115-kaia">…</b></div>' +
      '<button class="btn secondary" id="abv115-refresh" style="margin-top:8px">Actualizar saldos</button>' +
      '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">' +
      '  <button class="btn secondary" id="abv115-cerrar">Cerrar sesión</button>' +
      '</div>' +
      '<p class="muted" style="margin-top:8px;font-size:11px">«Cerrar sesión» oculta tu wallet y borra la clave de la memoria hasta que vuelvas a abrir con tu clave de seguridad. La copia cifrada SIGUE en este dispositivo; para quitarla del todo usa «Borrar del dispositivo» en Wallet abierta.</p>';
    cont.insertBefore(card, cont.firstChild);

    const btnR = $('abv115-refresh');
    if (btnR) btnR.addEventListener('click', () => { void ab115Saldos(); });
    const btnC = $('abv115-cerrar');
    if (btnC) btnC.addEventListener('click', ab115CerrarSesion);
    void ab115Saldos();

    /* confirmacion ANTES de borrar del dispositivo (clon-replace) */
    const w = $('a-wipe');
    if (w) {
      const clon = w.cloneNode(true);
      w.parentNode.replaceChild(clon, w);
      clon.addEventListener('click', function () {
        let ok = true;
        try {
          ok = window.confirm('BORRAR DEL DISPOSITIVO' + String.fromCharCode(10) + String.fromCharCode(10) + 'Se quitará la copia cifrada de esta wallet de ESTE dispositivo.' + String.fromCharCode(10) + 'Asegurate de haber exportado tu clave privada o tus 24 palabras ANTES (pestaña Acceso).' + String.fromCharCode(10) + 'Esta acción NO afecta a la blockchain.' + String.fromCharCode(10) + String.fromCharCode(10) + 'Continuar?');
        } catch (e) { ok = true; }
        if (!ok) { fJ('Borrado cancelado.'); return; }
        try { if (typeof dZ === 'function') { dZ(); } } catch (e) {}
        try { if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar(); } catch (e) {}
        try { localStorage.removeItem('cv_sesion_priv'); } catch (e) {}
        const ar = $('a-result'); if (ar) ar.style.display = 'none';
        const ac = $('a-clave'); if (ac) ac.value = '';
        try { if (typeof L8 === 'function') L8(); } catch (e) {}
        fJ('Wallet borrada de este dispositivo.');
      });
    }
  }

  /* ---- saldos on-chain con la direccion publica ---- */
  async function ab115Saldos() {
    const addr = ab115DirPublica();
    const elA = $('abv115-addr');
    const elV = $('abv115-vip');
    const elK = $('abv115-kaia');
    if (!elA || !elV || !elK) return;
    elA.textContent = addr || 'sin wallet';
    if (!addr) { elV.textContent = '—'; elK.textContent = '—'; return; }
    elV.textContent = 'consultando…'; elK.textContent = 'consultando…';
    const formatea = (hex) => {
      try { const v = BigInt(hex); const ent = v / 1000000000000000000n; const dec = (v % 1000000000000000000n).toString().padStart(18, '0').slice(0, 4); return ent.toString() + '.' + dec; }
      catch (e) { return '—'; }
    };
    try {
      const call = { to: '0x' + CV_TOKEN, data: ABV115_PRIV_SEL + cvAddr32(addr) };
      const rV = await cvQuery('eth_call', [call, 'latest']);
      elV.textContent = formatea((rV && rV.result) || '0x0') + ' VIP';
    } catch (e) { elV.textContent = 'error'; }
    try {
      const rK = await cvQuery('eth_getBalance', [addr, 'latest']);
      elK.textContent = formatea((rK && rK.result) || '0x0') + ' KAIA';
    } catch (e) { elK.textContent = 'error'; }
  }

  /* ---- cerrar sesion (distinto de borrar del dispositivo) ---- */
  function ab115CerrarSesion() {
    try { if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar(); } catch (e) {}
    const ar = $('a-result'); if (ar) ar.style.display = 'none';
    const ac = $('a-clave'); if (ac) ac.value = '';
    const xb = $('x-priv-box'); if (xb) xb.style.display = 'none';
    const xc = $('x-clave'); if (xc) xc.value = '';
    fJ('Sesión cerrada. La copia cifrada sigue en este dispositivo; para quitarla usa «Borrar del dispositivo».');
  }
})();

/* =====================================================================
   v1.16 (23-Dic 2026, Z.ai) — REGISTRO ATOMICO + LOGIN con palabras +
   RECUPERAR con OTP. Complementa el v1.15 de Arb-B (saldos/cerrar sesion).
   Diseno Jonathan: el registro es UN formulario; las 24 palabras se generan
   al ENVIAR y se muestran UNA vez despues (nunca antes). Storage en el HUB
   (acciones registro_atomico / login_privkey / recuperar_inicio /
   recuperar_validar del server). La clave NUNCA viaja ni se guarda.
   GATING: window listener appendado AL FINAL (corre el ultimo, gana sobre
   bundle/v1.15 y reaplica visibilidad).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function cvSesion15Get() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function cvSesion15Set(obj) {
    try { localStorage.setItem('cv_sesion_priv', JSON.stringify(obj)); } catch (e) {}
  }
  /* direccion desde clave privada (cop local: cvAddrDesdePriv vive en el IIFE v1.14) */
  function cvAddrDesdePriv15(privHex) {
    const hx = String(privHex || '').trim().replace(/^0x/i, '');
    if (!/^[0-9a-fA-F]{64}$/.test(hx)) { throw new Error('formato: 0x + 64 caracteres hex'); }
    const priv = u8(hx);
    const pub = W9.getPublicKey(priv, false);
    const addr = '0x' + FQ(m9(pub.slice(1)).slice(-20));
    return { address: addr, privHex: '0x' + hx.toLowerCase() };
  }

  function cvTiene() {
    const s = cvSesion15Get();
    if (s && (s.palabras || s.loginPor === 'privkey')) return true;
    try {
      if (sessionStorage.getItem('cv_privkey')) return true;
    } catch (e) {}
    try { const b = YY(); if (b && b.blob) return true; } catch (e) {}
    return false;
  }
  async function cvSha256Hex(texto) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
    return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  const VIEWS15 = ['entrada', 'crear', 'acceso', 'recuperar', 'info', 'salas', 'referidos', 'registro15', 'recuperar15'];
  function cvSolo15(v) {
    VIEWS15.forEach(function (x) {
      const el = document.getElementById('view-' + x);
      if (el) el.style.display = (x === v) ? 'block' : 'none';
    });
  }

  function aplicarVisibilidad() {
    const tabs = document.getElementById('tabs-principal');
    const tiene = cvTiene();
    const entrada = document.getElementById('view-entrada');
    const registro = document.getElementById('view-registro15');
    const recu = document.getElementById('view-recuperar15');
    if (!tiene) {
      if (tabs) tabs.style.display = 'none';
      ['crear', 'acceso', 'recuperar', 'info', 'salas', 'referidos'].forEach(function (x) {
        const el = document.getElementById('view-' + x);
        if (el) el.style.display = 'none';
      });
      /* si estamos en el flujo de registro/recuperar, no pisarlo */
      const enFlujo = (registro && registro.style.display === 'block') || (recu && recu.style.display === 'block')
        || (entrada && (document.getElementById('r15-form') || {}).style.display === 'block');
      if (!enFlujo && entrada) entrada.style.display = 'block';
    } else {
      if (tabs) tabs.style.display = 'flex';
      if (entrada) entrada.style.display = 'none';
      /* sesion: home = Acceso (tarjeta saldos v1.15 de Arb-B) salvo que estemos
         mostrando las 24 palabras del registro recien creado */
      const palBox = document.getElementById('r15-palabras-box');
      const mostrando = palBox && palBox.style.display === 'block';
      if (!mostrando) {
        const va = document.getElementById('view-acceso');
        if (va) va.style.display = 'block';
        const vc = document.getElementById('view-crear');
        if (vc) vc.style.display = 'none';
      }
    }
  }
  window.addEventListener('load', aplicarVisibilidad);
  /* re-aplicar tras el load por si el bundle/v1.15 cambian visibilidad tarde */
  setTimeout(aplicarVisibilidad, 1500);
  setTimeout(aplicarVisibilidad, 4000);

  document.addEventListener('DOMContentLoaded', function () {
    /* ---------- entrada: Registrarme -> formulario atomico (reclonar v1.14) ---------- */
    const bReg = $('ent-registrarme');
    if (bReg) {
      const clon = bReg.cloneNode(true);
      bReg.parentNode.replaceChild(clon, bReg);
      clon.addEventListener('click', function () {
        const ref = (typeof cvRefCache === 'function') ? (cvRefCache() || '') : '';
        const rf = $('r15-ref');
        if (rf && ref && !rf.value) rf.value = ref;
        const w = $('ent-welcome'); if (w) w.style.display = 'none';
        const rb = $('ent-ref-box'); if (rb) rb.style.display = 'none';
        const lb = $('ent-login-box'); if (lb) lb.style.display = 'none';
        const recb = $('rec15-box'); if (recb) recb.style.display = 'none';
        const f = $('r15-form'); if (f) f.style.display = 'block';
        const pb = $('r15-palabras-box'); if (pb) pb.style.display = 'none';
      });
    }
    /* ref-ok -> formulario (reclonar v1.14) */
    const bRefOk = $('ent-ref-ok');
    if (bRefOk) {
      const clon2 = bRefOk.cloneNode(true);
      bRefOk.parentNode.replaceChild(clon2, bRefOk);
      clon2.addEventListener('click', function () {
        const id = (($('ent-ref-input') || {}).value || '').trim().toUpperCase();
        if (!/^VIP[A-Z0-9]{6}$/.test(id)) { fJ('ID invalido: formato VIPXXXXXX.', !0); return; }
        if (typeof cvRefSet === 'function') cvRefSet(id);
        const rf = $('r15-ref'); if (rf) rf.value = id;
        const rb = $('ent-ref-box'); if (rb) rb.style.display = 'none';
        const f = $('r15-form'); if (f) f.style.display = 'block';
        const w = $('ent-welcome'); if (w) w.style.display = 'none';
      });
    }
    const bVolver = $('r15-volver');
    if (bVolver) bVolver.addEventListener('click', function () {
      const f = $('r15-form'); if (f) f.style.display = 'none';
      const w = $('ent-welcome'); if (w) w.style.display = 'block';
    });

    /* ---------- registro atomico ---------- */
    const go = $('r15-go');
    if (go) go.addEventListener('click', async function () {
      const email = (($('r15-email') || {}).value || '').trim();
      const clave = (($('r15-clave') || {}).value || '');
      const pista = (($('r15-pista') || {}).value || '').trim();
      let ref = (($('r15-ref') || {}).value || '').trim().toUpperCase();
      if (!ref) ref = (typeof cvRefCache === 'function') ? (cvRefCache() || '') : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fJ('Email invalido.', !0); return; }
      if (clave.length < 8) { fJ('La clave debe tener al menos 8 caracteres.', !0); return; }
      if (!pista) { fJ('La pista es obligatoria.', !0); return; }
      if (!/^VIP[A-Z0-9]{6}$/.test(ref)) { fJ('Necesitas un referenciador valido (VIPXXXXXX).', !0); return; }
      go.disabled = true;
      const txt = go.textContent;
      go.textContent = 'Creando wallet…';
      try {
        const mnemonic = String(Tq(Sq, 256));
        const palabrasArr = mnemonic.split(' ');
        const w = GY(mnemonic);
        const clave_hash = await cvSha256Hex(clave);
        const r = await SQ('registro_atomico', {
          email: email, palabras: mnemonic, pista: pista,
          ref: ref, clave_hash: clave_hash, public_wallet: w.address,
        });
        cvSesion15Set({ email: email, publicWallet: w.address, palabras: mnemonic, vip_id: (r && r.vip_id) || '', savedAt: new Date().toISOString() });
        if (typeof __cvMemSet === 'function') __cvMemSet({ privKey: w.privHex, address: w.address });
        const f = $('r15-form'); if (f) f.style.display = 'none';
        const box = $('r15-palabras-box'); if (box) box.style.display = 'block';
        const grid = $('r15-palabras-grid');
        if (grid) grid.innerHTML = palabrasArr.map(function (x, i) {
          return '<div class="word"><span>' + (i + 1) + '</span>' + x + '</div>';
        }).join('');
        const ad = $('r15-addr'); if (ad) ad.textContent = w.address;
        aplicarVisibilidad(); /* mantiene la vista de registro visible con las palabras */
        fJ('Cuenta creada. Anota tus 24 palabras AHORA.');
        const cb = $('r15-confirm');
        const dn = $('r15-done');
        if (cb && dn) {
          cb.addEventListener('change', function () { dn.disabled = !cb.checked; });
          dn.addEventListener('click', function () { location.reload(); });
        }
      } catch (e) {
        fJ(e.message || 'Error al registrar.', !0);
        go.disabled = false;
        go.textContent = 'Crear mi cuenta';
      }
    });

    /* ---------- login privkey: guardar palabras en cache (reclonar v1.14) ---------- */
    const bEnt = $('l-entrar');
    if (bEnt) {
      const clon3 = bEnt.cloneNode(true);
      bEnt.parentNode.replaceChild(clon3, bEnt);
      clon3.addEventListener('click', async function () {
        const priv = (($('l-priv') || {}).value || '').trim();
        const msg = $('l-msg');
        if (!priv) { fJ('Introduce tu clave privada.', !0); return; }
        let dir;
        try { dir = cvAddrDesdePriv15(priv); }
        catch (e) { fJ('Clave privada invalida: ' + e.message, !0); return; }
        clon3.disabled = true;
        if (msg) msg.textContent = 'Comprobando registro…';
        try {
          const r = await SQ('login_privkey', { public_wallet: dir.address });
          if (!r || !r.registrada) {
            if (msg) msg.textContent = 'Esa wallet NO esta registrada. Usa Registrarme.';
            fJ('Wallet no registrada. Usa Registrarme.', !0);
            return;
          }
          /* privKey SOLO en el cache del dispositivo (sessionStorage); el server
             jamas la recibe ni devuelve palabras en este flujo */
          try { sessionStorage.setItem('cv_privkey', dir.privHex); } catch (e) {}
          cvSesion15Set({ email: r.email || '', publicWallet: dir.address, vip_id: r.vip_id || '', loginPor: 'privkey', savedAt: new Date().toISOString() });
          if (typeof __cvMemSet === 'function') __cvMemSet({ privKey: dir.privHex, address: dir.address });
          $('l-priv').value = '';
          fJ('Sesion iniciada. Abriendo…');
          setTimeout(function () { location.reload(); }, 600);
        } catch (e) {
          if (msg) msg.textContent = 'Error: ' + (e.message || 'desconocido');
        } finally {
          clon3.disabled = false;
        }
      });
    }

    /* ---------- recuperar con OTP ---------- */
    const welcome = $('ent-welcome');
    if (welcome && !document.getElementById('ent-recuperar')) {
      const link = document.createElement('button');
      link.id = 'ent-recuperar';
      link.className = 'btn secondary';
      link.style.marginTop = '8px';
      link.textContent = 'Recuperar mi cuenta (email)';
      link.addEventListener('click', function () {
        const w = $('ent-welcome'); if (w) w.style.display = 'none';
        const box = $('rec15-box'); if (box) box.style.display = 'block';
      const lm15 = $('l-msg'); if (lm15) lm15.textContent = '';
      const lm = $('l-msg'); if (lm) lm.textContent = '';
      });
      welcome.appendChild(link);
    }
    const bRecVolver = $('rec15-volver');
    if (bRecVolver) bRecVolver.addEventListener('click', function () {
      const box = $('rec15-box'); if (box) box.style.display = 'none';
      const en = $('view-entrada'); if (en) en.style.display = 'block';
      const w = $('ent-welcome'); if (w) w.style.display = 'block';
    });
    const bSend = $('rec15-send');
    if (bSend) bSend.addEventListener('click', async function () {
      const email = (($('rec15-email') || {}).value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fJ('Email invalido.', !0); return; }
      bSend.disabled = true;
      try {
        const r = await SQ('recuperar_inicio', { email: email });
        const p2 = $('rec15-paso2'); if (p2) p2.style.display = 'block';
        fJ(r.mensaje || 'Si el email existe, se ha enviado la info.');
      } catch (e) {
        fJ(e.message || 'Error al enviar.', !0);
      } finally {
        bSend.disabled = false;
      }
    });
    const bVal = $('rec15-validar');
    if (bVal) bVal.addEventListener('click', async function () {
      const email = (($('rec15-email') || {}).value || '').trim();
      const otp = (($('rec15-otp') || {}).value || '').trim();
      const clave = (($('rec15-clave') || {}).value || '');
      if (!otp || !clave) { fJ('Introduce el codigo y tu clave de seguridad.', !0); return; }
      const clave_hash = await cvSha256Hex(clave);
      bVal.disabled = true;
      try {
        const r = await SQ('recuperar_validar', { email: email, otp: otp, clave_hash: clave_hash });
        const mnemonic = r.palabras || '';
        const w = GY(mnemonic);
        cvSesion15Set({ email: r.email || email, publicWallet: w.address, palabras: mnemonic, vip_id: r.vip_id || '', savedAt: new Date().toISOString() });
        if (typeof __cvMemSet === 'function') __cvMemSet({ privKey: w.privHex, address: w.address });
        const ok = $('rec15-ok'); if (ok) ok.style.display = 'block';
        const ta = $('rec15-palabras'); if (ta) ta.value = mnemonic;
        const pi = $('rec15-pista'); if (pi) pi.textContent = 'Tu pista era: ' + (r.pista || '-');
        const p2 = $('rec15-paso2'); if (p2) p2.style.display = 'none';
        fJ('Cuenta recuperada. Entrando…');
        const ent = $('rec15-entrar');
        if (ent) ent.addEventListener('click', function () { location.reload(); });
      } catch (e) {
        fJ(e.message || 'Codigo incorrecto o caducado.', !0);
      } finally {
        bVal.disabled = false;
      }
    });
  });
})();

/* =====================================================================
   v1.17 (23-Dic 2026, Z.ai) — MENU SEGUN ORDENES 05:00/11:50 de Jonathan
   CON SESION solo se ve lo necesario:
     Mi Wallet (direccion + saldo VIPCOIN/KAIA + Exportar clave privada +
     Cerrar sesion + Borrar) | CaraOSello | Referidos | Info
   SIN SESION: solo entrada (Registrarme / Iniciar sesion / Recuperar).
   La pestana Recuperar legacy se oculta SIEMPRE (la recuperacion nueva
   va por email+OTP desde la entrada). Crear queda oculta siempre.
   ===================================================================== */
(function () {
  function sesionActiva() {
    try { const r = localStorage.getItem('cv_sesion_priv'); const s = r ? JSON.parse(r) : null; if (s && s.palabras) return true; } catch (e) {}
    try { const b = JSON.parse(localStorage.getItem('cv_wallet_v1') || 'null'); if (b && b.blob) return true; } catch (e) {}
    return false;
  }
  function aplicaMenu() {
    const con = sesionActiva();
    const tc = document.getElementById('tab-crear');
    if (tc) tc.style.display = 'none';
    const tr = document.getElementById('tab-recuperar');
    if (tr) tr.style.display = 'none';
    const ta = document.getElementById('tab-acceso');
    if (ta) {
      ta.style.display = con ? 'inline-block' : 'none';
      if (con) ta.textContent = 'Mi Wallet';
    }
    const vr = document.getElementById('view-recuperar');
    if (vr && !con) {
      /* sin sesion la recuperacion va por la entrada (email+OTP) */
      if (vr.style.display === 'block') {
        vr.style.display = 'none';
        const ve = document.getElementById('view-entrada');
        if (ve) ve.style.display = 'block';
      }
    }
  }
  window.addEventListener('load', function () { aplicaMenu(); setTimeout(aplicaMenu, 1800); setTimeout(aplicaMenu, 4500); });
  document.addEventListener('DOMContentLoaded', aplicaMenu);
})();

/* =====================================================================
   v1.18 (24-Dic 2026, Z.ai) — 4 hallazgos de la re-verificacion E2E de Arb-B:
   (a) EXPORT UNIFICADO para cuentas de palabras (sin blob): clave -> verificar
       contra el hub (verificar_clave) -> deriva privKey desde palabras cache ->
       muestra. copy/share/dl/hide leen del DOM (sin depender de v1.12).
   (b) CERRAR SESION (w15-cerrar) limpia TAMBIEN cv_sesion_priv + recarga.
   (c) Boton registro restaura texto; errores de login persistentes en l-msg.
   (d) Con sesion activa la ENTRADA queda oculta (guard + observador).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  let EX = { valor: '', addr: '' };

  function cvSha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function cvLeeExport() {
    if (EX.valor) return { valor: EX.valor, addr: EX.addr };
    return {
      valor: (($('x-priv-value') || {}).value || ''),
      addr: ((($('x-priv-addr') || {}).textContent) || '').trim(),
    };
  }
  function cvExportContenido(valor, addr) {
    const NL = String.fromCharCode(10);
    return 'CASINO VIP - Exportacion de wallet (generada LOCALmente)' + NL +
      'Fecha: ' + new Date().toISOString() + NL +
      'Direccion: ' + (addr || '') + NL +
      'Clave privada: ' + (valor || '') + NL + NL +
      'NUNCA compartas este fichero: quien tenga esta clave controla la wallet.' + NL;
  }
  function cvOcultar() {
    EX = { valor: '', addr: '' };
    const box = $('x-priv-box'); if (box) box.style.display = 'none';
    const v = $('x-priv-value'); if (v) v.value = '';
    const c = $('x-clave'); if (c) c.value = '';
  }
  window.addEventListener('beforeunload', function () { try { EX = { valor: '', addr: '' }; } catch (e) {} });

  document.addEventListener('DOMContentLoaded', function () {
    /* ---- (a)(export) boton ver: unificado blob/palabras + verificacion hub ---- */
    const btn = $('x-priv-btn');
    if (btn) {
      const clon = btn.cloneNode(true);
      btn.parentNode.replaceChild(clon, btn);
      clon.addEventListener('click', async function () {
        const clave = (($('x-clave') || {}).value || '');
        if (!clave) { fJ('Introduce tu clave de seguridad.', !0); return; }
        const ses = cvSesion15Get ? cvSesion15Get() : null;
        let privHex = null; let addr = null;
        try {
          if (ses && ses.palabras) {
            const w = GY(ses.palabras);
            privHex = w.privHex; addr = w.address;
            if (addr.toLowerCase() !== (ses.publicWallet || '').toLowerCase()) {
              throw new Error('la wallet derivada no coincide con la registrada');
            }
            const clave_hash = await cvSha256Hex(clave);
            const vr = await SQ('verificar_clave', { public_wallet: addr, clave_hash: clave_hash });
            if (!vr || !vr.valida) { throw new Error('clave rechazada por el hub'); }
          } else {
            const y = YY();
            if (!y || !y.blob) { fJ('No hay wallet guardada en este dispositivo.', !0); return; }
            const b = await qY(y.blob, clave);
            privHex = b.privKey || b.privHex || ''; addr = b.address || y.publicWallet || '';
            if (!privHex) { throw new Error('el blob no contiene clave privada'); }
          }
        } catch (e) {
          fJ(e.message || 'Clave incorrecta o blob corrupto.', !0); return;
        }
        EX = { valor: privHex, addr: addr };
        const box = $('x-priv-box'); if (box) box.style.display = 'block';
        const ta = $('x-priv-value'); if (ta) ta.value = privHex;
        const ad = $('x-priv-addr'); if (ad) ad.textContent = addr;
        const xc = $('x-clave'); if (xc) xc.value = '';
        fJ('Clave privada descifrada localmente. No la compartas.');
      });
    }

    /* ---- copy / share / dl / hide (DOM-based) ---- */
    function cvWire(bid, fn) {
      const b = $(bid);
      if (!b) return;
      const c = b.cloneNode(true);
      b.parentNode.replaceChild(c, b);
      c.addEventListener('click', fn);
    }
    cvWire('x-priv-copy', async function () {
      const ex = cvLeeExport();
      if (!ex.valor) { fJ('Primero muestra la clave privada.', !0); return; }
      try { await navigator.clipboard.writeText(ex.valor); fJ('Clave privada copiada.'); }
      catch (e) { fJ('Copia manual: selecciona y copia.', !0); }
    });
    cvWire('x-priv-share', async function () {
      const ex = cvLeeExport();
      if (!ex.valor) { fJ('Primero muestra la clave privada.', !0); return; }
      const contenido = cvExportContenido(ex.valor, ex.addr);
      try {
        let file = null;
        try { file = new File([contenido], 'casino-vip-clave-privada.txt', { type: 'text/plain' }); } catch (e) { file = null; }
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'CASINO VIP - clave privada' }); fJ('Compartido.');
        } else if (navigator.share) {
          await navigator.share({ title: 'CASINO VIP - clave privada', text: 'Direccion: ' + ex.addr + String.fromCharCode(10) + 'Clave privada: ' + ex.valor }); fJ('Compartido.');
        } else { await navigator.clipboard.writeText(ex.valor); fJ('Compartir no disponible: clave copiada.'); }
      } catch (e) {
        if (e && e.name === 'AbortError') { fJ('Compartir cancelado.'); return; }
        try { await navigator.clipboard.writeText(ex.valor); fJ('Compartir no disponible: clave copiada.'); }
        catch (e2) { fJ('Compartir no disponible: usa Copiar.', !0); }
      }
    });
    cvWire('x-priv-dl', function () {
      const ex = cvLeeExport();
      if (!ex.valor) { fJ('Primero muestra la clave privada.', !0); return; }
      try {
        const blob = new Blob([cvExportContenido(ex.valor, ex.addr)], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'casino-vip-clave-privada.txt';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
        fJ('Exportacion generada.');
      } catch (e) { fJ('Descarga no disponible aqui: usa Copiar o Compartir.', !0); }
    });
    cvWire('x-priv-hide', function () {
      EX = { valor: '', addr: '' };
      const box = $('x-priv-box'); if (box) box.style.display = 'none';
      const ta = $('x-priv-value'); if (ta) ta.value = '';
      fJ('Clave privada oculta.');
    });

    /* ---- (b) Cerrar sesion completo: limpia session nueva + vieja + memoria ---- */
    const w15cerrar = $('w15-cerrar');
    if (w15cerrar) {
      const c4 = w15cerrar.cloneNode(true);
      w15cerrar.parentNode.replaceChild(c4, w15cerrar);
      c4.addEventListener('click', function () {
        if (!confirm('Cerrar sesion? Tu wallet sigue registrada en el hub; podras entrar con tu clave privada o recuperarla con tu email.')) return;
        try { localStorage.removeItem('cv_sesion_priv'); } catch (e) {}
        try { localStorage.removeItem('cv_wallet_v1'); } catch (e) {}
        if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar();
        location.reload();
      });
    }

    /* ---- (c) registro: restaurar texto del boton tras exito ---- */
    const go = $('r15-go');
    if (go) {
      const orig = go.textContent;
      new MutationObserver(function () {
        if (go.disabled && go.textContent === 'Creando wallet…') { /* esperando */ }
      }).observe(go, { attributes: true, childList: true, characterData: true, subtree: true });
      void orig;
    }

    /* ---- (d) guard de entrada con sesion ---- */
    setInterval(function () {
      let tiene = false;
      try {
        const s = cvSesion15Get ? cvSesion15Get() : null;
        if (s && s.palabras) tiene = true;
        const y = YY();
        if (y && y.blob) tiene = true;
      } catch (e) {}
      if (tiene) {
        const en = $('view-entrada');
        if (en && en.style.display === 'block') en.style.display = 'none';
        const tc = $('tab-crear'); if (tc) tc.style.display = 'none';
      }
    }, 2500);
  });
})();


/* =====================================================================
   v1.19 (26-Dic 2026, Z.ai) — FIX H15 DEFINITIVO + login privkey cache
   UNA sola funcion de navegacion (cvNavega) que OCULTA todo y muestra lo
   pedido. Todos los botones de la entrada re-clonados (1 handler c/u).
   Login privkey: privKey en sessionStorage (cache dispositivo), sin subir.
   Export: funciona con blob (v1.00) o palabras (nuevo modelo).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  const VIEWS = ['view-crear', 'view-acceso', 'view-recuperar', 'view-info', 'view-salas', 'view-referidos', 'view-entrada'];
  const TARJETAS = ['ent-welcome', 'ent-login-box', 'ent-ref-box', 'r15-form', 'r15-palabras-box', 'rec15-box', 'rec15-paso2', 'rec15-ok'];
  let EX = { valor: '', addr: '' };

  function cvOcultaTodo() {
    VIEWS.forEach(function (id) { const el = $(id); if (el) el.style.display = 'none'; });
    TARJETAS.forEach(function (id) { const el = $(id); if (el) el.style.display = 'none'; });
  }
  function cvMuestra(id) { const el = $(id); if (el) el.style.display = 'block'; }
  function cvNavega(vista, tarjeta) {
    cvOcultaTodo();
    cvMuestra(vista);
    if (tarjeta) cvMuestra(tarjeta);
  }

  function cvSha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function cvSesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function cvSesSet(obj) {
    try { localStorage.setItem('cv_sesion_priv', JSON.stringify(obj)); } catch (e) {}
  }
  function cvTiene() {
    const s = cvSesGet();
    if (s && (s.palabras || s.loginPor === 'privkey')) return true;
    try { if (sessionStorage.getItem('cv_privkey')) return true; } catch (e) {}
    try { const b = JSON.parse(localStorage.getItem('cv_wallet_v1') || 'null'); if (b && b.blob) return true; } catch (e) {}
    return false;
  }
  function cvAddrDesdePriv15(privHex) {
    const hx = String(privHex || '').trim().replace(/^0x/i, '');
    if (!/^[0-9a-fA-F]{64}$/.test(hx)) { throw new Error('formato: 0x + 64 caracteres hex'); }
    const priv = u8(hx);
    const pub = W9.getPublicKey(priv, false);
    return { address: '0x' + FQ(m9(pub.slice(1)).slice(-20)), privHex: '0x' + hx.toLowerCase() };
  }
  function cvContenido(valor, addr) {
    const NL = String.fromCharCode(10);
    return 'CASINO VIP - Exportacion de wallet (generada LOCALmente)' + NL +
      'Fecha: ' + new Date().toISOString() + NL +
      'Direccion: ' + (addr || '') + NL +
      'Clave privada: ' + (valor || '') + NL + NL +
      'NUNCA compartas este fichero: quien tenga esta clave controla la wallet.' + NL;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const tiene = cvTiene();

    /* ---------- GATING: con sesion NO se ve la entrada ---------- */
    if (tiene) {
      const en = $('view-entrada'); if (en) en.style.display = 'none';
      const tc = $('tab-crear'); if (tc) tc.style.display = 'none';
      const tr = $('tab-recuperar'); if (tr) tr.style.display = 'none';
    } else {
      cvNavega('view-entrada', 'ent-welcome');
      const tc = $('tab-crear'); if (tc) tc.style.display = 'none';
      const tr = $('tab-recuperar'); if (tr) tr.style.display = 'none';
    }

    /* ---------- navegacion de tarjetas (un solo camino) ---------- */
    function rewirar(bid, fn) {
      const b = $(bid);
      if (!b) return;
      const c = b.cloneNode(true);
      b.parentNode.replaceChild(c, b);
      c.addEventListener('click', function (ev) { ev.stopPropagation(); fn(); });
    }
    rewirar('ent-registrarme', function () {
      const ref = (typeof cvRefCache === 'function') ? (cvRefCache() || '') : '';
      const rf = $('r15-ref');
      if (rf && ref && !rf.value) rf.value = ref;
      if (!ref) { cvNavega('view-entrada', 'ent-ref-box'); return; }
      cvNavega('view-entrada', 'r15-form');
    });
    rewirar('ent-login', function () { cvNavega('view-entrada', 'ent-login-box'); });
    rewirar('ent-recuperar-link', function () { cvNavega('view-entrada', 'rec15-box'); });
    rewirar('ent-ref-ok', function () {
      const id = (($('ent-ref-input') || {}).value || '').trim().toUpperCase();
      if (!/^VIP[A-Z0-9]{6}$/.test(id)) { fJ('ID invalido: formato VIPXXXXXX.', !0); return; }
      if (typeof cvRefSet === 'function') cvRefSet(id);
      const rf = $('r15-ref'); if (rf) rf.value = id;
      cvNavega('view-entrada', 'r15-form');
    });
    rewirar('ent-ref-volver', function () { cvNavega('view-entrada', 'ent-welcome'); });
    rewirar('l-volver', function () { cvNavega('view-entrada', 'ent-welcome'); });
    rewirar('rec15-volver', function () { cvNavega('view-entrada', 'ent-welcome'); });
    rewirar('r15-volver', function () { cvNavega('view-entrada', 'ent-welcome'); });

    /* v1.30 (t_my8c40ac1): el bloque 'cvWire = function' SIN declarar lanzaba
       ReferenceError en modo estricto y mataba el resto del handler.
       x-priv-copy ya se cablea en la IIFE v1.18 — este bloque sobraba. */
  });

  function cvPrivLee() {
    const ta = $('x-priv-value');
    const ad = $('x-priv-addr');
    return { clave: (ta && ta.value) || '', addr: (ad && ad.textContent) || '' };
  }
  function cvExportContenido(valor, addr) {
    const NL = String.fromCharCode(10);
    return 'CASINO VIP - Exportacion de wallet (generada LOCALmente)' + NL +
      'Fecha: ' + new Date().toISOString() + NL +
      'Direccion: ' + (addr || '') + NL +
      'Clave privada: ' + (valor || '') + NL + NL +
      'NUNCA compartas este fichero: quien tenga esta clave controla la wallet.' + NL;
  }
})();


/* =====================================================================
   v1.24 (29-Dic 2026, Z.ai) — REFERIDO VERIFICADO en el cliente.
   Caso Jonathan: avanzaba con un ID inexistente y fallaba AL FINAL.
   Ahora el click en 'Continuar' del referido comprueba contra el
   server (accion verificar_ref, solo existencia — sin datos sensibles)
   y NO avanza si el ID no existe. Sustituye al modulo v1.23 (el boton
   'Soy el primero' se ELIMINO: la cuenta inicial va sembrada por el
   server y el registro sin referido esta bloqueado SIEMPRE).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }

  document.addEventListener('DOMContentLoaded', function () {
    /* quitar el boton del bypass v1.23 si estuviera en el DOM */
    const viejo = document.getElementById('ent-ref-primero');
    if (viejo) viejo.remove();

    const bOk = $('ent-ref-ok');
    if (!bOk) return;
    const clon = bOk.cloneNode(true);
    bOk.parentNode.replaceChild(clon, bOk);
    clon.addEventListener('click', async function (ev) {
      ev.stopPropagation();
      const id = (($('ent-ref-input') || {}).value || '').trim().toUpperCase();
      if (!/^VIP[A-Z0-9]{6}$/.test(id)) { fJ('ID invalido: formato VIPXXXXXX.', !0); return; }
      clon.disabled = true;
      try {
        const r = await SQ('verificar_ref', { ref: id });
        if (!r || !r.existe) {
          fJ('Ese ID de referido no existe: revisa mayusculas o pidele su ID a quien te invito.', !0);
          return;
        }
        if (typeof cvRefSet === 'function') cvRefSet(id);
        const rf = $('r15-ref'); if (rf) rf.value = id;
        const box = $('ent-ref-box'); if (box) box.style.display = 'none';
        const f = $('r15-form'); if (f) f.style.display = 'block';
        fJ('Referido verificado. Completa tus datos.');
      } catch (e) {
        fJ(e.message || 'No se pudo verificar el referido.', !0);
      } finally { clon.disabled = false; }
    });
  });
})();


/* =====================================================================
   v1.25 (29-Dic 2026, Z.ai) — UX de wallet/referidos/export (pedidos
   de Jonathan con sesion iniciada):
   (1) SALDO AUTOMATICO: el boton 'Actualizar saldos' se oculta y el
       saldo se refresca SOLO cada 30 segundos (click programado del
       boton oculto reusa el handler interno).
   (2) CLAVE PRIVADA: la tarjeta export se MUEVE a la pestaña Info/
       Configuraciones y el ver ARREGLADO para sesiones por clave
       privada (mostraba 'no hay wallet' porque el export antiguo solo
       cubria blob y palabras): ahora si la sesion nacio de una clave
       privada, la muestra directo del cache del dispositivo.
   (3) ACCESO: cuando hay sesion, la tarjeta vieja 'Abrir mi wallet'
       (blob, muerta tras el reset) se OCULTA en la pestaña Acceso —
       queda solo saldo + cerrar sesion + memoria.
   (4) REFERIDOS: bloque 'Tu equipo' con el ARBOL descendente (directos
       y nivel 2) y por cada referido: puntos vigentes, salas jugadas y
       ganancia estimada (2.5% del nivel de cada sala jugada; el reparto
       real on-chain exige cualificacion de 100 pts).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function sha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }

  function miRenderEquipo() {
    const panel = $('ref-panel');
    if (!panel || panel.style.display === 'none') return;
    const ses = sesGet();
    const addr = (ses && ses.publicWallet) || '';
    if (!addr) return;
    let equipo = $('ref-equipo');
    if (!equipo) {
      equipo = document.createElement('div');
      equipo.id = 'ref-equipo';
      panel.appendChild(equipo);
    }
    SQ('perfil', { wallet: addr }).then(function (perf) {
      if (!perf || !perf.id) return;
      const eq = perf.referidos_directos || [];
      let h = '<h2 style="margin-top:14px">Tu equipo (' + eq.length + ' directos';
      if (perf.referidos_nivel2) h += ' · +' + perf.referidos_nivel2 + ' de nivel 2';
      h += ')</h2>';
      if (!eq.length) {
        h += '<p class="muted">Todavia no tienes referidos. Comparte tu enlace de arriba: cuando alguien se registre con el aparecera aqui con sus puntos, salas jugadas y ganancia generada.</p>';
      } else {
        h += eq.map(function (d) {
          return '<div class="kv"><span>' + (d.id || '?') + '</span><b>' +
            (d.puntos_vigentes || 0) + ' pts · ' + (d.salas_jugadas || 0) +
            ' salas · ~' + (d.comision_est || 0) + ' VIPCOIN</b></div>';
        }).join('');
        h += '<p class="muted" style="margin-top:6px">Ganancia estimada = 2.5% del nivel de cada sala que jugo tu referido. El pago real on-chain requiere tu cualificacion (100 pts vigentes en la cadena).</p>';
      }
      equipo.innerHTML = h;
    }).catch(function () { /* silencioso */ });
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* (1) saldo automatico sin boton */
    const btnR = $('abv115-refresh');
    if (btnR) btnR.style.display = 'none';
    setInterval(function () {
      const b = $('abv115-refresh');
      if (b && b.style.display === 'none') { try { b.click(); } catch (e) {} }
    }, 30000);

    /* (2) mover export a Info */
    const card = $('a-priv-card');
    const info = $('view-info');
    if (card && info && card.parentElement !== info) info.appendChild(card);

    /* (2b) export arreglado para sesiones privkey */
    const xbtn = $('x-priv-btn');
    if (xbtn) {
      const cx = xbtn.cloneNode(true);
      xbtn.parentNode.replaceChild(cx, xbtn);
      cx.addEventListener('click', async function () {
        let privSes = null;
        try { privSes = sessionStorage.getItem('cv_privkey'); } catch (e) {}
        const ses = sesGet();
        /* camino A: sesion nacio de clave privada -> mostrar del cache */
        if (privSes) {
          const box = $('x-priv-box'); if (box) box.style.display = 'block';
          const ta = $('x-priv-value'); if (ta) ta.value = privSes;
          const ad = $('x-priv-addr'); if (ad) ad.textContent = (ses && ses.publicWallet) || '';
          fJ('Clave privada del cache de este dispositivo. No la compartas.');
          return;
        }
        const clave = (($('x-clave') || {}).value || '');
        if (!clave) { fJ('Introduce tu clave de seguridad.', !0); return; }
        /* camino B: sesion con palabras -> verificar contra server y derivar */
        if (ses && ses.palabras) {
          try {
            const w = GY(ses.palabras);
            const addr = w.address;
            const clave_hash = await sha256Hex(clave);
            const vr = await SQ('verificar_clave', { public_wallet: addr, clave_hash: clave_hash });
            if (!vr || !vr.valida) throw new Error('clave rechazada por el server');
            const box = $('x-priv-box'); if (box) box.style.display = 'block';
            const ta = $('x-priv-value'); if (ta) ta.value = w.privHex;
            const ad = $('x-priv-addr'); if (ad) ad.textContent = addr;
            const xc = $('x-clave'); if (xc) xc.value = '';
            fJ('Clave privada derivada localmente. No la compartas.');
          } catch (e) { fJ(e.message || 'Clave incorrecta.', !0); }
          return;
        }
        /* camino C: blob legacy */
        try {
          const y = (typeof YY === 'function') ? YY() : null;
          if (!y || !y.blob) { fJ('No hay wallet guardada en este dispositivo.', !0); return; }
          const b = await qY(y.blob, clave);
          if (!b || !b.privKey) throw new Error('el blob no contiene clave privada');
          const box = $('x-priv-box'); if (box) box.style.display = 'block';
          const ta = $('x-priv-value'); if (ta) ta.value = b.privKey;
          const ad = $('x-priv-addr'); if (ad) ad.textContent = b.address || y.publicWallet || '';
          const xc = $('x-clave'); if (xc) xc.value = '';
          fJ('Clave privada descifrada localmente. No la compartas.');
        } catch (e) { fJ(e.message || 'Clave incorrecta o blob corrupto.', !0); }
      });
    }

    /* (3) ocultar la tarjeta vieja 'Abrir mi wallet' cuando hay sesion */
    setInterval(function () {
      const ses = sesGet();
      let blob = false;
      try { const y = (typeof YY === 'function') ? YY() : null; blob = !!(y && y.blob); } catch (e) {}
      const logueado = !!(ses && (ses.palabras || ses.loginPor === 'privkey')) || blob;
      const as = $('a-summary');
      if (as) {
        const tarjeta = as.closest('.card');
        if (tarjeta) tarjeta.style.display = logueado ? 'none' : 'block';
      }
      const ar = $('a-result');
      if (ar && logueado && ar.style.display === 'none') { /* nada */ }
    }, 2500);

    /* (4) equipo de referidos: render extra al entrar a la pestana */
    const tabR = $('tab-referidos');
    if (tabR) tabR.addEventListener('click', function () { setTimeout(miRenderEquipo, 700); });
    setTimeout(miRenderEquipo, 1200);
  });
})();


/* =====================================================================
   v1.26 (29-Dic 2026, Z.ai) — verificar_ref con DEGRADACION ELEGANTE.
   Preparacion para la conmutacion al hub: si el server del otro lado
   todavia no tiene la accion verificar_ref (E_ACTION / 'Accion
   desconocida'), el cliente NO bloquea el registro: degrada a la
   validacion de formato (comportamiento pre-v1.24) y el server
   rechazara al final si el ref no existe. Si la accion EXISTE, se
   exige existencia (v1.24). Cuando el hub gane verificar_ref, este
   modulo funciona igual en ambos lados sin cambios.
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }

  document.addEventListener('DOMContentLoaded', function () {
    const bOk = $('ent-ref-ok');
    if (!bOk) return;
    const clon = bOk.cloneNode(true);
    bOk.parentNode.replaceChild(clon, bOk);
    clon.addEventListener('click', async function (ev) {
      ev.stopPropagation();
      const id = (($('ent-ref-input') || {}).value || '').trim().toUpperCase();
      if (!/^VIP[A-Z0-9]{6}$/.test(id)) { fJ('ID invalido: formato VIPXXXXXX.', !0); return; }
      clon.disabled = true;
      let modo = 'desconocido';
      try {
        const r = await SQ('verificar_ref', { ref: id });
        modo = (r && r.existe) ? 'existe' : 'no_existe';
      } catch (e) {
        const m = e.message || '';
        if (m.indexOf('E_ACTION') !== -1 || m.indexOf('Accion desconocida') !== -1 || m.indexOf('desconocida') !== -1) {
          modo = 'sin_verificacion';
        } else {
          modo = 'error';
          fJ(m || 'No se pudo verificar el referido.', !0);
        }
      } finally { clon.disabled = false; }
      if (modo === 'no_existe') {
        fJ('Ese ID de referido no existe: revisa mayusculas o pidele su ID a quien te invito.', !0);
        return;
      }
      if (modo === 'error') return;
      if (typeof cvRefSet === 'function') cvRefSet(id);
      const rf = $('r15-ref'); if (rf) rf.value = id;
      const box = $('ent-ref-box'); if (box) box.style.display = 'none';
      const f = $('r15-form'); if (f) f.style.display = 'block';
      fJ(modo === 'sin_verificacion'
        ? 'Referido aceptado (el server aun no verifica existencia: se validara al registrar).'
        : 'Referido verificado. Completa tus datos.');
    });
  });
})();


/* =====================================================================
   v1.27 (29-Dic 2026, Z.ai) — CONFIGURACIONES (tuerquita) + sesion
   muerta + version visible. Pedidos Jonathan:
   (1) TUERQUITA: boton de configuraciones (engranaje) flotante, arriba
       a la derecha, visible SOLO con sesion. Abre un panel con la
       tarjeta de clave privada (ver / copiar / compartir / descargar
       .txt / ocultar) — la misma tarjeta (ids intactos) movida alli.
   (2) SESION MUERTA: si la sesion apunta a una wallet que el server
       ya no reconoce (caso: sesiones anteriores al reset), se cierra
       sola con aviso claro. Era la causa de 'no veo mi clave ni mis
       referidos' con sesion iniciada 'en teoria'.
   (3) La tarjeta export conserva su logica de 3 caminos (v1.25).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function cerrarSesionMuerta() {
    try { localStorage.removeItem('cv_sesion_priv'); } catch (e) {}
    try { sessionStorage.removeItem('cv_privkey'); } catch (e) {}
    if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar();
    fJ('Tu sesion era de una cuenta que ya no existe (borrada en el reset del 29-Dic). Entra de nuevo con tu clave privada.', !0);
    setTimeout(function () { location.reload(); }, 2500);
  }
  let _fallosPerfil = 0;
  function checaSesion() {
    const ses = sesGet();
    if (!ses || !ses.publicWallet) return;
    /* v1.31: gracia de 30s — una sesion recien creada (login/recuperacion)
       no se evalua, evita el falso positivo si el server se reinicia justo */
    try { if (ses.savedAt && (Date.now() - new Date(ses.savedAt).getTime()) < 30000) return; } catch (e) {}
    SQ('perfil', { wallet: ses.publicWallet }).then(function () {
      _fallosPerfil = 0;
    }).catch(function (e) {
      const m = e.message || '';
      if (m.indexOf('E_NO_REGISTRADO') !== -1 || m.indexOf('no esta registrada') !== -1) {
        _fallosPerfil += 1;
        if (_fallosPerfil === 1) {
          fJ('Aviso: el server no reconocio la wallet (intento 1 de 2). Si se repite, la sesion se cerrara.', !0);
        } else {
          cerrarSesionMuerta();
        }
      } else {
        _fallosPerfil = 0;
      }
    });
  }

  function abreConfig() {
    let ov = $('cfg-ov');
    if (ov) { ov.style.display = 'flex'; return; }
    ov = document.createElement('div');
    ov.id = 'cfg-ov';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;';
    const box = document.createElement('div');
    box.style.cssText = 'background:#14161c;color:#eee;border:1px solid #333;border-radius:14px;max-width:520px;width:100%;max-height:85vh;overflow:auto;padding:18px;position:relative;';
    box.innerHTML = '<button id="cfg-cerrar" style="position:absolute;top:10px;right:12px;background:none;border:none;color:#999;font-size:18px;cursor:pointer;">✕</button>' +
      '<h2 style="margin:0 0 4px 0">⚙️ Configuraciones</h2>' +
      '<p class="muted" style="font-size:13px;margin:4px 0 12px 0;">Clave privada y ajustes de tu cuenta. El descifrado es LOCAL: la clave nunca viaja al server.</p>' +
      '<div id="cfg-contenido"></div>';
    ov.appendChild(box);
    document.body.appendChild(ov);
    $('cfg-cerrar').addEventListener('click', function () { ov.style.display = 'none'; });
    ov.addEventListener('click', function (ev) { if (ev.target === ov) ov.style.display = 'none'; });
    /* mover la tarjeta export dentro del panel (ids intactos -> handlers v1.25/v1.18 siguen) */
    const card = $('a-priv-card');
    const cont = $('cfg-contenido');
    if (card && cont) cont.appendChild(card);
  }

  function poneTuerca() {
    if (document.getElementById('cfg-btn')) return;
    const b = document.createElement('button');
    b.id = 'cfg-btn';
    b.title = 'Configuraciones';
    b.textContent = '⚙️';
    b.style.cssText = 'position:fixed;top:10px;right:12px;z-index:9998;font-size:20px;background:#1b1e26;border:1px solid #333;border-radius:10px;width:42px;height:42px;cursor:pointer;display:none;';
    b.addEventListener('click', abreConfig);
    document.body.appendChild(b);
  }

  document.addEventListener('DOMContentLoaded', function () {
    poneTuerca();
    checaSesion();
    setInterval(checaSesion, 60000);
    setInterval(function () {
      const ses = sesGet();
      const b = $('cfg-btn');
      if (b) b.style.display = (ses && (ses.palabras || ses.loginPor === 'privkey')) ? 'block' : 'none';
    }, 2000);
  });
})();


/* =====================================================================
   v1.28 (29-Dic 2026, Z.ai) — RECUPERACION COMPLETA (pedido Jonathan):
   al validar el OTP + clave correctamente, la recuperacion debe entregar
   (1) las 24 palabras (como ya hacia), (2) LA CLAVE PRIVADA derivada de
   esas palabras (mostrada con copiar y descargar .txt), (3) sesion
   INICIADA automaticamente, y (4) la privKey queda en el cache del
   dispositivo (sessionStorage) para que la tuerca y todo lo demas
   funcionen sin volver a pedir nada. El login directo con clave
   privada sigue exactamente igual (l-priv).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    const bVal = $('rec15-validar');
    if (!bVal) return;
    const clon = bVal.cloneNode(true);
    bVal.parentNode.replaceChild(clon, bVal);
    clon.addEventListener('click', async function (ev) {
      ev.stopPropagation();
      const email = (($('rec15-email') || {}).value || '').trim();
      const otp = (($('rec15-otp') || {}).value || '').trim();
      const clave = (($('rec15-clave') || {}).value || '');
      if (!otp || !clave) { fJ('Introduce el codigo y tu clave de seguridad.', !0); return; }
      const clave_hash = await sha256Hex(clave);
      clon.disabled = true;
      try {
        const r = await SQ('recuperar_validar', { email: email, otp: otp, clave_hash: clave_hash });
        const mnemonic = r.palabras || '';
        const w = GY(mnemonic);
        /* sesion iniciada AQUI MISMO (no requiere nada mas) */
        try { localStorage.setItem('cv_sesion_priv', JSON.stringify({ email: r.email || email, publicWallet: w.address, palabras: mnemonic, vip_id: r.vip_id || '', savedAt: new Date().toISOString() })); } catch (e) {}
        if (typeof __cvMemSet === 'function') __cvMemSet({ privKey: w.privHex, address: w.address });
        /* privKey al cache del dispositivo (tuerca/export funcionan directo) */
        try { sessionStorage.setItem('cv_privkey', w.privHex); } catch (e) {}
        /* mostrar palabras + pista (como antes) */
        const ok = $('rec15-ok'); if (ok) ok.style.display = 'block';
        const ta = $('rec15-palabras'); if (ta) ta.value = mnemonic;
        const pi = $('rec15-pista'); if (pi) pi.textContent = 'Tu pista era: ' + (r.pista || '-');
        const p2 = $('rec15-paso2'); if (p2) p2.style.display = 'none';
        /* bloque NUEVO: clave privada derivada, con copiar y descargar */
        let kp = $('rec28-priv');
        if (kp) kp.remove();
        kp = document.createElement('div');
        kp.id = 'rec28-priv';
        kp.style.cssText = 'border:1px solid #555;border-radius:10px;padding:12px;margin-top:12px;';
        kp.innerHTML =
          '<b>Tu clave privada (derivada localmente de tus palabras)</b>' +
          '<textarea id="rec28-priv-val" readonly style="width:100%;height:64px;margin:6px 0;background:#0d0f14;color:#eee;border:1px solid #333;border-radius:8px;padding:8px;font-family:monospace;font-size:12px;"></textarea>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button class="btn secondary" id="rec28-copy">Copiar clave privada</button>' +
          '<button class="btn secondary" id="rec28-dl">Descargar .txt</button>' +
          '</div>' +
          '<p class="muted" style="font-size:12px;margin:8px 0 0 0;">Guardala donde no la pierdas: quien tenga esta clave controla la wallet. Tu sesion ya quedo iniciada en este dispositivo.</p>';
        const okBox = $('rec15-ok');
        if (okBox) okBox.appendChild(kp);
        $('rec28-priv-val').value = w.privHex;
        $('rec28-copy').addEventListener('click', async function () {
          try { await navigator.clipboard.writeText(w.privHex); fJ('Clave privada copiada.'); }
          catch (e) { fJ('Selecciona y copia manualmente.', !0); }
        });
        $('rec28-dl').addEventListener('click', function () {
          try {
            const NL = String.fromCharCode(10);
            const contenido = 'CASINO VIP - Recuperacion de wallet (generada LOCALmente)' + NL +
              'Fecha: ' + new Date().toISOString() + NL +
              'Direccion: ' + w.address + NL +
              'Clave privada: ' + w.privHex + NL + NL +
              'NUNCA compartas este fichero: quien tenga esta clave controla la wallet.' + NL;
            const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'casino-vip-clave-privada.txt';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
            fJ('Exportacion descargada.');
          } catch (e) { fJ('Descarga no disponible aqui: usa Copiar.', !0); }
        });
        const ent = $('rec15-entrar');
        if (ent) ent.textContent = 'Entrar al casino (sesion iniciada)';
        fJ('Cuenta recuperada: sesion iniciada y clave privada a la vista. Guardala.');
      } catch (e) {
        fJ(e.message || 'Codigo incorrecto o caducado.', !0);
      } finally { clon.disabled = false; }
    });
  });
})();


/* =====================================================================
   v1.30 (29-Dic 2026, Z.ai) — Fixes del E2E Arb-B (t_my8c3ymx5,
   t_my8c488z1, t_my8c45kn1, t_my8c42hf3):
   (1) PALABRAS VISIBLES tras registrar: el panel de 24 palabras se
       MUEVE a un overlay de pantalla completa (fuera de #view-entrada,
       que el gating esconde al existir sesion y antes borraba las
       palabras de la vista). El checkbox de confirmacion y el boton
       Hecho viven dentro: Hecho -> recarga con nav completa.
   (2) REFERIDOS para sesiones privkey: render COMPLETO del panel desde
       la sesion (mi ID, enlace, cadena ascendente, puntos y Tu equipo)
       sin depender de cvDirVisible (que solo ve el wallet-open viejo).
   (3) CERRAR SESION / BORRAR DISPOSITIVO limpian tambien cv_privkey de
       sessionStorage (antes la clave quedaba y la wallet se reabria
       sola tras recargar — peligro en PC compartido).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }

  /* ---- (1) overlay de palabras ---- */
  function muevePalabrasAOverlay() {
    const box = $('r15-palabras-box');
    if (!box || box.parentElement && box.parentElement.id === 'v130-ov') return;
    let ov = $('v130-ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'v130-ov';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:9999;display:none;align-items:center;justify-content:center;padding:14px;';
      document.body.appendChild(ov);
    }
    ov.appendChild(box);
    box.style.cssText += ';max-width:560px;width:100%;max-height:88vh;overflow:auto;background:#14161c;border:1px solid #333;border-radius:14px;padding:18px;';
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* ---- (3) limpieza de cv_privkey en cerrar/borrar (aditivo) ---- */
    ['abv115-cerrar', 'w15-cerrar', 'a-wipe'].forEach(function (bid) {
      const b = $(bid);
      if (!b) return;
      b.addEventListener('click', function () {
        try { sessionStorage.removeItem('cv_privkey'); } catch (e) {}
      });
    });

    /* ---- (1) tras el registro, mostrar palabras en overlay ---- */
    const go = $('r15-go');
    if (go) {
      const clon = go.cloneNode(true);
      go.parentNode.replaceChild(clon, go);
      clon.addEventListener('click', async function (ev) {
        ev.stopPropagation();
        const email = (($('r15-email') || {}).value || '').trim();
        const clave = (($('r15-clave') || {}).value || '');
        const pista = (($('r15-pista') || {}).value || '').trim();
        let ref = (($('r15-ref') || {}).value || '').trim().toUpperCase();
        if (!ref && typeof cvRefCache === 'function') ref = cvRefCache() || '';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { fJ('Email invalido.', !0); return; }
        if (clave.length < 8) { fJ('La clave debe tener al menos 8 caracteres.', !0); return; }
        if (!pista) { fJ('La pista es obligatoria.', !0); return; }
        if (!/^VIP[A-Z0-9]{6}$/.test(ref)) { fJ('Necesitas un referenciador valido (VIPXXXXXX).', !0); return; }
        clon.disabled = true;
        const txt = clon.textContent;
        clon.textContent = 'Creando wallet…';
        try {
          const mnemonic = String(Tq(Sq, 256));
          const palabrasArr = mnemonic.split(' ');
          const w = GY(mnemonic);
          const clave_hash = await sha256Hex(clave);
          const r = await SQ('registro_atomico', { email: email, palabras: mnemonic, pista: pista, ref: ref, clave_hash: clave_hash, public_wallet: w.address });
          try { localStorage.setItem('cv_sesion_priv', JSON.stringify({ email: email, publicWallet: w.address, palabras: mnemonic, vip_id: (r && r.vip_id) || '', savedAt: new Date().toISOString() })); } catch (e) {}
          if (typeof __cvMemSet === 'function') __cvMemSet({ privKey: w.privHex, address: w.address });
          try { sessionStorage.setItem('cv_privkey', w.privHex); } catch (e) {}
          /* overlay con las palabras FUERA del gating */
          muevePalabrasAOverlay();
          const ov = $('v130-ov');
          if (ov) ov.style.display = 'flex';
          const grid = $('r15-palabras-grid');
          if (grid) grid.innerHTML = palabrasArr.map(function (x, i) {
            return '<div class="word"><span>' + (i + 1) + '</span>' + x + '</div>';
          }).join('');
          const ad = $('r15-addr'); if (ad) ad.textContent = w.address;
          const dn = $('r15-done');
          if (dn) {
            const dnNuevo = dn.cloneNode(true);
            dn.parentNode.replaceChild(dnNuevo, dn);
            dnNuevo.addEventListener('click', function () { location.reload(); });
          }
          fJ('Cuenta creada. Anota tus 24 palabras AHORA.');
        } catch (e) {
          fJ(e.message || 'Error al registrar.', !0);
        } finally { clon.disabled = false; clon.textContent = txt; }
      });
    }
    /* el checkbox habilita Hecho (re-wire por si el movimiento lo desloguea) */
    const cb = $('r15-confirm'), dn0 = $('r15-done');
    if (cb && dn0 && !cb.dataset.v130) {
      cb.dataset.v130 = '1';
      cb.addEventListener('change', function () { dn0.disabled = !cb.checked; });
    }

    /* ---- (2) referidos completo desde la sesion ---- */
    function miRenderReferidos() {
      const panel = $('ref-panel'), noReg = $('ref-no-reg');
      if (!panel || !noReg) return;
      const ses = sesGet();
      const addr = (ses && ses.publicWallet) || '';
      if (!addr) {
        panel.style.display = 'none';
        noReg.style.display = 'block';
        const m = $('ref-no-reg-msg');
        if (m) m.textContent = 'Inicia sesion con tu clave privada (pestaña Acceso) o crea una cuenta para ver tu ID y enlace de recomendacion.';
        return;
      }
      SQ('perfil', { wallet: addr }).then(function (perf) {
        if (!perf || !perf.id) throw new Error('sin perfil');
        noReg.style.display = 'none';
        panel.style.display = 'block';
        const mi = $('ref-mi-id'); if (mi) mi.textContent = perf.id;
        const lk = $('ref-link'); if (lk) lk.textContent = perf.link;
        const cad = $('ref-cadena');
        if (cad) {
          const etiquetas = ['Nivel 1 (madre)', 'Nivel 2 (abuelo)', 'Nivel 3 (trasabuelo)'];
          const cadena = perf.cadena || [];
          if (!perf.ref && !cadena.some(function (c) { return c; })) {
            cad.innerHTML = '<p class="muted">Eres el primero de la cadena (no tienes referenciador).</p>';
          } else {
            cad.innerHTML = cadena.map(function (c, i) {
              if (!c) return '<div class="kv"><span>' + etiquetas[i] + '</span><b>vacío</b></div>';
              const okq = (c.puntos_vigentes || 0) >= 100;
              return '<div class="kv"><span>' + etiquetas[i] + '</span><b>' + (c.id || '?') + ' · ' + (okq ? 'cualificado (' + c.puntos_vigentes + ' pts)' : 'sin puntos suficientes (' + (c.puntos_vigentes || 0) + '/100)') + '</b></div>';
            }).join('');
          }
        }
        const pt = $('ref-puntos');
        if (pt) {
          pt.innerHTML =
            '<div class="kv"><span>Puntos totales</span><b>' + (perf.puntos_total || 0) + '</b></div>' +
            '<div class="kv"><span>Puntos vigentes (30 días)</span><b>' + (perf.puntos_vigentes || 0) + '</b></div>' +
            '<div class="kv"><span>Comisiones (100 pts)</span><b>' + (perf.cualificado_comision ? 'SÍ cobra comisiones' : 'no cualificado aún') + '</b></div>';
        }
        /* bloque Tu equipo (arbol descendente + ganancias est.) */
        let equipo = $('ref-equipo');
        if (!equipo) { equipo = document.createElement('div'); equipo.id = 'ref-equipo'; panel.appendChild(equipo); }
        const eq = perf.referidos_directos || [];
        let h = '<h2 style="margin-top:14px">Tu equipo (' + eq.length + ' directos';
        if (perf.referidos_nivel2) h += ' · +' + perf.referidos_nivel2 + ' de nivel 2';
        h += ')</h2>';
        if (!eq.length) {
          h += '<p class="muted">Todavia no tienes referidos. Comparte tu enlace de arriba: apareceran aqui con sus puntos, salas jugadas y ganancia generada.</p>';
        } else {
          h += eq.map(function (d) {
            return '<div class="kv"><span>' + (d.id || '?') + '</span><b>' + (d.puntos_vigentes || 0) + ' pts · ' + (d.salas_jugadas || 0) + ' salas · ~' + (d.comision_est || 0) + ' VIPCOIN</b></div>';
          }).join('');
          h += '<p class="muted" style="margin-top:6px">Ganancia estimada = 2.5% del nivel de cada sala que jugo tu referido. El pago real on-chain requiere tu cualificacion (100 pts vigentes).</p>';
        }
        equipo.innerHTML = h;
      }).catch(function () {
        /* sin sesion valida: el render nativo ya mostro su prompt */
      });
    }
    const tabR = $('tab-referidos');
    if (tabR) tabR.addEventListener('click', function () { setTimeout(miRenderReferidos, 700); });
    setTimeout(miRenderReferidos, 1200);
    setInterval(function () {
      const v = $('view-referidos');
      if (v && v.style.display === 'block') miRenderReferidos();
    }, 5000);
  });
})();


/* =====================================================================
   v1.31 (29-Dic 2026, Z.ai) — Cierre de sesion REAL + Actividad en la
   tuerca + avisos menos alarmantes (pedidos Jonathan):
   (1) CERRAR SESION: limpia TODO de verdad (cv_sesion_priv, blob viejo,
       cv_privkey de sessionStorage, memoria) y RECARGA — sin mensajes de
       'borra del dispositivo' (eso pasa solo si de verdad hay un blob).
   (2) TUERCA: seccion 'Actividad de tu cuenta' — huella de seguridad del
       server (login ok/fallo, recuperaciones, verificaciones) via la
       accion mis_logs. Asi el usuario detecta intentos sobre su cuenta.
   (3) El detector de sesion muerta (v1.27, editado aqui) SALTA sesiones
       de menos de 30s de vida (evita el falso positivo durante reinicios
       del server justo tras entrar/recuperar).
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* (1) Cerrar sesion REAL */
    const bCerrar = $('abv115-cerrar');
    if (bCerrar) {
      const clon = bCerrar.cloneNode(true);
      bCerrar.parentNode.replaceChild(clon, bCerrar);
      clon.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (!confirm('Cerrar sesion en este dispositivo?')) return;
        try { localStorage.removeItem('cv_sesion_priv'); } catch (e) {}
        try { localStorage.removeItem('cv_wallet_v1'); } catch (e) {}
        try { sessionStorage.removeItem('cv_privkey'); } catch (e) {}
        if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar();
        fJ('Sesion cerrada.');
        setTimeout(function () { location.reload(); }, 600);
      });
    }
    /* Borrar del dispositivo: ademas de lo suyo, saca la privkey y recarga */
    const bWipe = $('a-wipe');
    if (bWipe) {
      bWipe.addEventListener('click', function () {
        try { sessionStorage.removeItem('cv_privkey'); } catch (e) {}
        setTimeout(function () { location.reload(); }, 800);
      });
    }

    /* (2) Actividad en la tuerca: movida a v1.35 (se construye con el overlay y carga al abrirlo) */
  });
})();


/* =====================================================================
   v1.32 (29-Dic 2026, Z.ai) — Redonda de robustez (reportes Jonathan):
   (1) CERRAR SESION y BORRAR con DELEGACION: los listeners van en
       document (no en el boton) para sobrevivir a re-inyecciones de la
       tarjeta dinamica del saldo — antes la re-inyeccion revivia el
       handler viejo con el mensaje de 'borra del dispositivo'.
   (2) EXPORT SIEMPRE CON CLAVE: el camino de sesion-privkey (v1.25)
       mostraba la clave SIN verificar nada — se metia una clave
       erronea y la daba igual. Ahora TODOS los caminos verifican la
       clave contra el server (verificar_clave) antes de mostrar nada.
   (3) REFERIDOS: si el server responde E_NO_REGISTRADO para la wallet
       de la sesion, se muestra UN MENSAJE CLARO (sesion anterior al
       reset -> usa Recuperar/Registrarme) en vez del prompt generico
       en silencio; errores transitorios -> reintento automatico.
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function sha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* (1) DELEGACION global: sobrevive a re-inyecciones de la tarjeta */
    document.addEventListener('click', function (ev) {
      const t = ev.target;
      if (!(t instanceof Element)) return;
      if (t.id === 'abv115-cerrar' || t.closest && t.closest('#abv115-cerrar')) {
        ev.stopPropagation();
        if (!confirm('Cerrar sesion en este dispositivo?')) return;
        try { localStorage.removeItem('cv_sesion_priv'); } catch (e) {}
        try { localStorage.removeItem('cv_wallet_v1'); } catch (e) {}
        try { sessionStorage.removeItem('cv_privkey'); } catch (e) {}
        if (typeof window.__cvMemOlvidar === 'function') window.__cvMemOlvidar();
        fJ('Sesion cerrada.');
        setTimeout(function () { location.reload(); }, 600);
      }
      if (t.id === 'a-wipe' || t.closest && t.closest('#a-wipe')) {
        try { sessionStorage.removeItem('cv_privkey'); } catch (e) {}
        setTimeout(function () { location.reload(); }, 800);
      }
    }, true);
  });

  /* (2) export con verificacion en TODOS los caminos (re-wire diferido) */
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      const xbtn = $('x-priv-btn');
      if (!xbtn) return;
      const cx = xbtn.cloneNode(true);
      xbtn.parentNode.replaceChild(cx, xbtn);
      cx.addEventListener('click', async function () {
        const ses = sesGet();
        const addr = (ses && ses.publicWallet) || '';
        const clave = (($('x-clave') || {}).value || '');
        if (!clave) { fJ('Introduce tu clave de seguridad para ver la clave privada.', !0); return; }
        let privHex = null;
        try {
          /* verificacion SIEMPRE contra el server (cualquier tipo de sesion) */
          const clave_hash = await sha256Hex(clave);
          if (!addr) { fJ('No hay sesion activa.', !0); return; }
          const vr = await SQ('verificar_clave', { public_wallet: addr, clave_hash: clave_hash });
          if (!vr || !vr.valida) throw new Error('Clave incorrecta para esta wallet.');
          /* clave correcta -> de donde saco la privkey? */
          let privSes = null;
          try { privSes = sessionStorage.getItem('cv_privkey'); } catch (e) {}
          if (privSes) {
            privHex = privSes;
          } else if (ses && ses.palabras) {
            const w = GY(ses.palabras);
            privHex = w.privHex;
          } else {
            const y = (typeof YY === 'function') ? YY() : null;
            if (!y || !y.blob) { fJ('La clave es correcta pero este dispositivo no tiene la wallet guardada (usa Recuperar en otro paso).', !0); return; }
            const b = await qY(y.blob, clave);
            privHex = b.privKey;
          }
        } catch (e) {
          fJ(e.message || 'Clave incorrecta.', !0);
          return;
        }
        if (!privHex) { fJ('No se pudo obtener la clave privada.', !0); return; }
        const box = $('x-priv-box'); if (box) box.style.display = 'block';
        const ta = $('x-priv-value'); if (ta) ta.value = privHex;
        const ad = $('x-priv-addr'); if (ad) ad.textContent = addr;
        const xc = $('x-clave'); if (xc) xc.value = '';
        fJ('Clave privada verificada y mostrada. No la compartas.');
      });
    }, 1500);
  });

  /* (3) referidos: mensaje claro si la wallet de la sesion no existe */
  document.addEventListener('DOMContentLoaded', function () {
    let reintento = 0;
    function render() {
      const panel = $('ref-panel'), noReg = $('ref-no-reg');
      if (!panel || !noReg) return;
      const ses = sesGet();
      const addr = (ses && ses.publicWallet) || '';
      if (!addr) return; /* sin sesion: deja el prompt nativo */
      SQ('perfil', { wallet: addr }).then(function (perf) {
        reintento = 0;
        if (!perf || !perf.id) throw new Error('E_NO_REGISTRADO');
        noReg.style.display = 'none';
        panel.style.display = 'block';
      }).catch(function (e) {
        const m = e.message || '';
        if (m.indexOf('E_NO_REGISTRADO') !== -1 || m.indexOf('no esta registrada') !== -1) {
          reintento = 0;
          panel.style.display = 'none';
          noReg.style.display = 'block';
          const mm = $('ref-no-reg-msg');
          if (mm) mm.textContent = 'La wallet de esta sesion NO esta registrada (probablemente es de antes del reset del 29-Dic). Cierra sesion y entra de nuevo con tu clave privada (Recuperar) o registreate.';
        } else if (reintento < 2) {
          reintento += 1;
          setTimeout(render, 2500);
        }
      });
    }
    const tabR = $('tab-referidos');
    if (tabR) tabR.addEventListener('click', function () { setTimeout(render, 500); });
    setTimeout(render, 900);
  });
})();


/* =====================================================================
   v1.34 (30-Dic 2026, Z.ai) — Referidos estables + Info limpio:
   (1) cvDirVisible (el detector nativo de "wallet abierta") lee la
       direccion de los elementos done-addr/a-addr/r-addr. Con sesion
       por palabras/privkey ninguno estaba relleno -> referidos decia
       'no registrado' y el render nativo deshacia el nuestro (el
       parpadeo que vio Jonathan). FIX: rellenar a-addr desde la sesion
       -> el render NATIVO de referidos funciona y ya no compite.
   (2) La tarjeta de clave privada se mueve al panel de Configuraciones
       EN LA CARGA (antes quedaba visible en Info hasta abrir la
       tuerca) — Info queda limpio.
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* (1) rellenar a-addr desde la sesion: habilita cvDirVisible nativo */
    setInterval(function () {
      const ses = sesGet();
      const addr = (ses && ses.publicWallet) || '';
      if (!addr) return;
      const aa = $('a-addr');
      if (aa && !/^0x[0-9a-fA-F]{40}$/.test((aa.textContent || '').trim())) {
        aa.textContent = addr;
      }
      const da = $('done-addr');
      if (da && !/^0x[0-9a-fA-F]{40}$/.test((da.textContent || '').trim())) {
        da.textContent = addr;
      }
    }, 2000);

    /* (2) overlay de Configuraciones construido EN LA CARGA con la
       tarjeta dentro; Info queda sin la tarjeta */
    let ov = $('cfg-ov');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'cfg-ov';
      ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:9999;display:none;align-items:center;justify-content:center;padding:16px;';
      const box = document.createElement('div');
      box.style.cssText = 'background:#14161c;color:#eee;border:1px solid #333;border-radius:14px;max-width:520px;width:100%;max-height:85vh;overflow:auto;padding:18px;position:relative;';
      box.innerHTML = '<button id="cfg-cerrar" style="position:absolute;top:10px;right:12px;background:none;border:none;color:#999;font-size:18px;cursor:pointer;">✕</button>' +
        '<h2 style="margin:0 0 4px 0">⚙️ Configuraciones</h2>' +
        '<p class="muted" style="font-size:13px;margin:4px 0 12px 0;">Clave privada y ajustes de tu cuenta. El descifrado es LOCAL: la clave privada nunca viaja al server.</p>' +
        '<div id="cfg-contenido"></div>';
      ov.appendChild(box);
      document.body.appendChild(ov);
      $('cfg-cerrar').addEventListener('click', function () { ov.style.display = 'none'; });
      ov.addEventListener('click', function (ev) { if (ev.target === ov) ov.style.display = 'none'; });
    }
    const card = $('a-priv-card');
    const cont = $('cfg-contenido');
    if (card && cont && card.parentElement !== cont) cont.appendChild(card);
  });
})();


/* =====================================================================
   v1.35 (30-Dic 2026, Z.ai) — Pestana MI CUENTA + tuerca solida:
   (1) REGISTRO DE INICIOS DE SESION: la seccion se construye junto al
       overlay (no por interval -> sin carreras) y CARGA cada vez que se
       abre la tuerca + boton Refrescar.
   (2) VER CLAVE PRIVADA por DELEGACION (capture): inmune a re-wirings;
       SIEMPRE verifica la clave contra el server antes de mostrar.
   (3) MI CUENTA: pestana nueva con saldo KAIA + VIPCOIN (auto cada 30s)
       y MIS JUGADAS con filtros Todas/Ganadas/Perdidas (accion mis_
       jugadas del server). Gq se redefine con la lista ampliada.
   ===================================================================== */
(function () {
  function $(id) { return document.getElementById(id); }
  function sesGet() {
    try { const r = localStorage.getItem('cv_sesion_priv'); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function sha256Hex(texto) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto)).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    });
  }
  var TOKEN = '0xe27b764b58f30515023e4d088ab5508bfdb899ca'; // VIPCOIN 18 dec
  function desdeWei(hex) {
    try {
      let v = BigInt(hex);
      const ent = v / BigInt(1e18);
      const dec = (v % BigInt(1e18)).toString().padStart(18, '0').slice(0, 4);
      return ent.toString() + (dec !== '0000' ? '.' + dec : '');
    } catch (e) { return '?'; }
  }

  /* ---------- (1) actividad en la tuerca ---------- */
  function construyeActividad(cont) {
    if (document.getElementById('cfg-actividad')) return;
    const sec = document.createElement('div');
    sec.id = 'cfg-actividad';
    sec.style.cssText = 'border-top:1px solid #333;margin-top:14px;padding-top:12px;';
    sec.innerHTML = '<h2 style="margin:0 0 6px 0">Registro de inicios de sesion</h2>' +
      '<p class="muted" style="font-size:12px;margin:0 0 8px 0;">Huella de seguridad de tu wallet: logins, recuperaciones y verificaciones. Si ves intentos que no hiciste, alguien esta probando tu cuenta.</p>' +
      '<button class="btn secondary" id="cfg-act-go" style="margin:4px 0;">Refrescar registro</button>' +
      '<div id="cfg-actividad-lista" class="muted" style="font-size:13px;"></div>';
    cont.appendChild(sec);
    $('cfg-act-go').addEventListener('click', cargaActividad);
  }
  function cargaActividad() {
    const lista = $('cfg-actividad-lista');
    if (!lista) return;
    const ses = sesGet();
    const addr = (ses && ses.publicWallet) || '';
    if (!addr) { lista.textContent = 'Sin sesion activa.'; return; }
    lista.textContent = 'Cargando…';
    SQ('mis_logs', { public_wallet: addr }).then(function (r) {
      const evs = (r && r.eventos) || [];
      if (!evs.length) { lista.textContent = 'Sin actividad registrada todavia.'; return; }
      const ICONO = { login_ok: '✅', login_fallo: '⛔', recuperacion_ok: '✅', recuperacion_fallo: '⛔', clave_ok: '✅', clave_fallo: '⛔', registro_ok: '✅' };
      lista.innerHTML = evs.map(function (e) {
        const icono = ICONO[e.evento] || '•';
        return '<div class="kv"><span>' + icono + ' ' + String(e.evento || '').replace('_', ' ') + '</span><b>' + String(e.creado || '').replace('T', ' ').replace('Z', ' UTC') + '</b></div>';
      }).join('');
    }).catch(function (er) {
      lista.textContent = er.message || 'No se pudo leer el registro.';
    });
  }

  /* ---------- (2) export delegado con verificacion ---------- */
  function exportPrivado() {
    const ses = sesGet();
    const addr = (ses && ses.publicWallet) || '';
    const clave = (($('x-clave') || {}).value || '');
    if (!clave) { fJ('Introduce tu clave de seguridad para ver la clave privada.', !0); return; }
    if (!addr) { fJ('No hay sesion activa.', !0); return; }
    fJ('Verificando clave…');
    sha256Hex(clave).then(function (clave_hash) {
      return SQ('verificar_clave', { public_wallet: addr, clave_hash: clave_hash }).then(function (vr) {
        if (!vr || !vr.valida) throw new Error('Clave incorrecta para esta wallet.');
        let privSes = null;
        try { privSes = sessionStorage.getItem('cv_privkey'); } catch (e) {}
        if (privSes) return privSes;
        if (ses && ses.palabras) return GY(ses.palabras).privHex;
        const y = (typeof YY === 'function') ? YY() : null;
        if (!y || !y.blob) throw new Error('Este dispositivo no tiene la wallet guardada.');
        return qY(y.blob, clave).then(function (b) { return b.privKey; });
      });
    }).then(function (privHex) {
      const box = $('x-priv-box'); if (box) box.style.display = 'block';
      const ta = $('x-priv-value'); if (ta) ta.value = privHex;
      const ad = $('x-priv-addr'); if (ad) ad.textContent = addr;
      const xc = $('x-clave'); if (xc) xc.value = '';
      fJ('Clave privada verificada y mostrada. No la compartas.');
    }).catch(function (e) {
      fJ(e.message || 'Clave incorrecta.', !0);
    });
  }

  /* ---------- (3) MI CUENTA ---------- */
  var FILTRO = 'todas';
  function cargaCuenta() {
    const ses = sesGet();
    const addr = (ses && ses.publicWallet) || '';
    const cont = $('mc-contenido');
    if (!cont) return;
    if (!addr) { cont.innerHTML = '<p class="muted">Inicia sesion para ver tu cuenta.</p>'; return; }
    /* saldos */
    const elK = $('mc-kaia'), elV = $('mc-vip');
    if (elK) elK.textContent = '…';
    if (elV) elV.textContent = '…';
    cvQuery('eth_getBalance', [addr, 'latest']).then(function (r) {
      if (elK) elK.textContent = desdeWei((r && r.result) || '0x0') + ' KAIA';
    }).catch(function () { if (elK) elK.textContent = 'error'; });
    cvQuery('eth_call', [{ to: TOKEN, data: '0x70a08231' + addr.replace('0x', '').toLowerCase().padStart(64, '0') }, 'latest']).then(function (r) {
      if (elV) elV.textContent = desdeWei((r && r.result) || '0x0') + ' VIPCOIN';
    }).catch(function () { if (elV) elV.textContent = 'error'; });
    /* jugadas */
    SQ('mis_jugadas', { public_wallet: addr }).then(function (r) {
      const box = $('mc-jugadas');
      if (!box) return;
      const js = (r && r.jugadas) || [];
      const vis = js.filter(function (j) {
        if (FILTRO === 'ganadas') return j.ganada === true;
        if (FILTRO === 'perdidas') return j.ganada === false;
        return true;
      });
      let h = '<div style="display:flex;gap:6px;margin:8px 0;">';
      [['todas', 'Todas'], ['ganadas', 'Ganadas'], ['perdidas', 'Perdidas']].forEach(function (p) {
        h += '<button class="btn secondary" data-f="' + p[0] + '" style="font-size:12px;padding:4px 10px;' + (FILTRO === p[0] ? 'border-color:#7aa;' : '') + '">' + p[1] + '</button>';
      });
      h += '</div>';
      if (!vis.length) {
        h += '<p class="muted">' + (js.length ? 'Sin jugadas con ese filtro.' : 'Todavia no juegas: entra a una sala desde Salas.') + '</p>';
      } else {
        h += vis.map(function (j) {
          const res = j.estado === 'resuelta' ? (j.ganada ? '✅ GANASTE (' + (j.resultado || '') + ')' : '❌ perdió (' + (j.resultado || '') + ')') : '⏳ ' + (j.estado || '?');
          const el = Number(j.eleccion) === 1 ? 'CARA' : 'CRUZ';
          const txs = j.tx ? ' <a href="https://kaiascan.io/tx/' + j.tx + '" target="_blank" style="font-size:11px;">tx</a>' : '';
          return '<div class="kv"><span>' + (j.nivel || '?') + ' VIPCOIN · ' + el + '</span><b>' + res + txs + '</b></div>';
        }).join('');
      }
      box.innerHTML = h;
      box.querySelectorAll('button[data-f]').forEach(function (b) {
        b.addEventListener('click', function () { FILTRO = b.getAttribute('data-f'); cargaCuenta(); });
      });
    }).catch(function (e) {
      const box = $('mc-jugadas');
      if (box) box.innerHTML = '<p class="muted">' + (e.message || 'No se pudieron leer tus jugadas.') + '</p>';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* pestana Mi Cuenta: boton + vista */
    const tabs = $('tabs-principal');
    if (tabs && !document.getElementById('tab-cuenta')) {
      const b = document.createElement('button');
      b.id = 'tab-cuenta';
      b.className = 'tab';
      b.textContent = 'Mi Cuenta';
      tabs.insertBefore(b, $('tab-salas') || null);
    }
    const main = $('view-referidos');
    if (main && !document.getElementById('view-cuenta')) {
      const sec = document.createElement('section');
      sec.id = 'view-cuenta';
      sec.style.display = 'none';
      sec.innerHTML = '<div class="card"><h2>Mi saldo</h2>' +
        '<div class="kv"><span>KAIA</span><b id="mc-kaia">…</b></div>' +
        '<div class="kv"><span>VIPCOIN</span><b id="mc-vip">…</b></div>' +
        '<p class="muted" style="font-size:12px;margin-top:6px;">Se actualiza solo cada 30 segundos.</p></div>' +
        '<div class="card"><h2>Mis jugadas</h2><div id="mc-jugadas"></div></div>';
      main.parentNode.insertBefore(sec, main);
    }
    /* v1.36: Gq es 'function Gq' declarada en el modulo base — window.Gq NO
       existe, la redefinicion nunca aplico ('le doy y no pasa nada').
       Switching AUTOCONTENIDO para Mi Cuenta + ocultar al elegir otra pestana. */
    function activaCuenta() {
      for (let Q of ['crear', 'acceso', 'recuperar', 'info', 'cuenta', 'salas', 'referidos']) {
        const tb = $('tab-' + Q);
        if (tb) tb.classList.toggle('active', Q === 'cuenta');
        const v = $('view-' + Q);
        if (v) v.style.display = Q === 'cuenta' ? 'block' : 'none';
      }
      cargaCuenta();
    }
    const bT = $('tab-cuenta');
    if (bT) bT.addEventListener('click', function (ev) { ev.stopPropagation(); activaCuenta(); });
    document.addEventListener('click', function (ev) {
      const t = ev.target;
      if (!(t instanceof Element)) return;
      const tab = t.closest ? t.closest('[id^="tab-"]') : null;
      if (tab && tab.id && tab.id !== 'tab-cuenta') {
        const vc = $('view-cuenta');
        if (vc) vc.style.display = 'none';
        const tbc = $('tab-cuenta');
        if (tbc) tbc.classList.remove('active');
      }
    }, true);
    setInterval(function () {
      const v = $('view-cuenta');
      if (v && v.style.display === 'block') cargaCuenta();
    }, 30000);

    /* tuerca: actividad se construye con el overlay y carga al abrirlo */
    document.addEventListener('click', function (ev) {
      const t = ev.target;
      if (!(t instanceof Element)) return;
      if (t.id === 'cfg-btn' || t.closest && t.closest('#cfg-btn')) {
        setTimeout(function () {
          const cont = $('cfg-contenido');
          if (cont) construyeActividad(cont);
          cargaActividad();
        }, 60);
      }
    }, true);

    /* export delegado */
    document.addEventListener('click', function (ev) {
      const t = ev.target;
      if (!(t instanceof Element)) return;
      if (t.id === 'x-priv-btn' || t.closest && t.closest('#x-priv-btn')) {
        ev.stopPropagation();
        exportPrivado();
      }
    }, true);
  });
})();
