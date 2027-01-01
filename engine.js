'use strict';
/* Lights Out Arcade: engine (screen, shader, font, input, sound, save) */
var MP=null;
const $=i=>document.getElementById(i),R=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,hyp=Math.hypot,F=Math.floor,lerp=(a,b,t)=>a+(b-a)*t;
const ang=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x),dist=(a,b)=>hyp(a.x-b.x,a.y-b.y),adiff=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
const shuffle=a=>{for(let i=a.length;i-->1;){const j=RI(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const C={k:'#1a1020',w:'#fff4dc',m:'#5fe0b4',M:'#2f9f86',r:'#ff5a48',R:'#b32f3e',o:'#ff9a3c',y:'#ffd24a',Y:'#c98a2a',b:'#5aa0ff',B:'#3450a8',p:'#ff7fb0',P:'#b0457f',u:'#9a6bff',U:'#56389c',g:'#8ee04a',G:'#3f8a3c',s:'#c3b8c8',S:'#7b6d86',n:'#a8683f',N:'#6a3d2e',c:'#6fe9ff',d:'#3a2a44',D:'#241630',x:'#0b0610',W:'#ffffff'};
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
const rgbC={};const RGB=c=>rgbC[c]||(rgbC[c]=hex(c));

/* ---- screen ---- */
const cv=$('c');let VW=400,VH=190,PX=2,DPR=1,INS={l:0,r:0,t:0,b:0},portrait=false;
/* SOFT: keep every drawing surface in normal memory. Phones differ in which way is faster, so the first launch times both and remembers the winner */
let SOFT=1;const mk0=(w,h,s)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d',{willReadFrequently:!!s});return c},mk=(w,h)=>mk0(w,h,SOFT);
function pickSurface(){const o=document.createElement('canvas');o.width=o.height=4;const q=o.getContext('webgl');if(!q)return 1;const W0=507,H0=234,t=q.createTexture(),f=q.createFramebuffer(),px=new Uint8Array(4);q.bindTexture(q.TEXTURE_2D,t);q.texImage2D(q.TEXTURE_2D,0,q.RGBA,W0,H0,0,q.RGBA,q.UNSIGNED_BYTE,null);q.bindFramebuffer(q.FRAMEBUFFER,f);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,t,0);q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 const sets=[0,1].map(s=>({c:mk0(W0,H0,s),i:mk0(40,40,s)})),run=(s,n)=>{const{c,i}=sets[s],x=c.getContext('2d');i.getContext('2d').fillRect(4,4,20,20);const a=performance.now();for(let k=0;k<n;k++){x.clearRect(0,0,W0,H0);for(let j=0;j<400;j++){x.fillStyle=j&1?'#5fe0b4':'#3a2a44';x.fillRect(j*7%W0,j*13%H0,1+j%9,1+j%3)}for(let j=0;j<70;j++)x.drawImage(i,j*31%W0,j*17%H0);q.texSubImage2D(q.TEXTURE_2D,0,0,0,q.RGBA,q.UNSIGNED_BYTE,c);q.readPixels(0,0,1,1,q.RGBA,q.UNSIGNED_BYTE,px)}return performance.now()-a};
 run(0,3);run(1,3);let a=1e9,b=1e9;for(let k=0;k<3;k++){a=Math.min(a,run(0,8));b=Math.min(b,run(1,8))}const l=q.getExtension('WEBGL_lose_context');if(l)l.loseContext();return a<b*.8?0:1}
try{const q=localStorage.getItem('lights-out-surface');if(q!==null)SOFT=+q;else{SOFT=pickSurface();localStorage.setItem('lights-out-surface',SOFT)}}catch(e){SOFT=1}
/* K: how many screen pixels one world unit takes. Sharp = 1.25, Classic = 1. KW: the same for the scene on screen now (the road draws at full detail by itself) */
let K=1.25;try{if(localStorage.getItem('lights-out-classic')==='1')K=1}catch(e){}
let KW=K,UVW=400,UVH=190,INW=0;const rnd=v=>Math.floor(v+.5001),CP2=CanvasRenderingContext2D.prototype,fr=(x,a,b,w,h)=>CP2.fillRect.call(x,a,b,w,h),di=(x,...a)=>CP2.drawImage.apply(x,a),trR=(x,a,b)=>CP2.translate.call(x,a,b);
/* a drawing surface that takes world units and snaps to real pixels; x.ks is its scale */
function patch(x,ks){x.ks=ks;x.imageSmoothingEnabled=false;x.fillRect=function(a,b,w,h){const k=this.ks;if(k===1)return fr(this,a,b,w,h);const p=rnd(a*k),q=rnd(b*k);fr(this,p,q,Math.max(1,rnd((a+w)*k)-p),Math.max(1,rnd((b+h)*k)-q))};x.clearRect=function(a,b,w,h){const k=this.ks;CP2.clearRect.call(this,Math.floor(a*k),Math.floor(b*k),Math.ceil(w*k)+1,Math.ceil(h*k)+1)};x.translate=function(a,b){const k=this.ks;trR(this,Math.trunc(a*k+Math.sign(a)*.5),Math.trunc(b*k+Math.sign(b)*.5))};x.rect=function(a,b,w,h){const k=this.ks;CP2.rect.call(this,a*k,b*k,w*k,h*k)};
 x.drawImage=function(i,...a){const k=this.ks;if(k===1)return di(this,i,...a);if(a.length===2)return di(this,i,rnd(a[0]*k),rnd(a[1]*k),i.K?i.width:rnd(i.width*k),i.K?i.height:rnd(i.height*k));if(a.length===4)return di(this,i,rnd(a[0]*k),rnd(a[1]*k),rnd(a[2]*k),rnd(a[3]*k));di(this,i,a[0],a[1],a[2],a[3],rnd(a[4]*k),rnd(a[5]*k),rnd(a[6]*k),rnd(a[7]*k))};return x}
const mkK=(w,h,o)=>{const c=mk(Math.ceil(w*K),Math.ceil(h*K));c.K=K;patch(c.getContext('2d',o),K);return c};
/* run drawing code around a point, in world units, on any surface */
function at(x,X,Y,fn,e){const s=[x,e].filter((q,i)=>q&&(i===0||q!==x)),o=s.map(q=>q.ks||1);s.forEach((q,i)=>{q.save();trR(q,rnd(X*o[i]),rnd(Y*o[i]));q.ks=K});try{fn()}finally{s.forEach((q,i)=>{q.restore();q.ks=o[i]})}}
/* while f runs, VW and VH are the visible world, not the interface */
function inW(f){if(INW)return f();INW=1;VW=UVW/KW;VH=UVH/KW;try{return f()}finally{INW=0;VW=UVW;VH=UVH}}
const SCN=mk(4,4),EMI=mk(4,4),HUD=mk(4,4);let g=SCN.getContext('2d'),e2=EMI.getContext('2d'),u=HUD.getContext('2d');
function resize(){DPR=Math.min(3,window.devicePixelRatio||1);const dw=innerWidth*DPR,dh=innerHeight*DPR;portrait=innerHeight>innerWidth*1.02;
 PX=Math.max(1,Math.round(Math.max(1,Math.min(Math.round(Math.min(dw,dh)/190),Math.floor(Math.max(dw,dh)/330)))/K));VW=Math.min(660,Math.ceil(dw/PX));VH=Math.ceil(dh/PX);UVW=VW;UVH=VH;for(const c of[cv,SCN,EMI,HUD]){c.width=VW;c.height=VH}
 cv.style.width=VW*PX/DPR+'px';cv.style.height=VH*PX/DPR+'px';for(const c of[g,e2,u])patch(c,c===u?1:KW);
 const s=getComputedStyle($('safe')),q=v=>Math.ceil((parseFloat(v)||0)*DPR/PX);INS={l:q(s.paddingLeft),r:q(s.paddingRight),t:q(s.paddingTop),b:q(s.paddingBottom)};if(window.onSize)onSize()}

/* ---- shader ---- */
let gl=null,pr=null,uni={},tex=[];const ML=16;
const FX={amb:[.3,.25,.4],glitch:0,surge:0,gray0:0,gray1:0,wave:[0,0,0],flash:0,flashC:[1,.95,.85],vig:.5,trans:0,tint:[1,1,1],waves:[],noise:0};
let LT=[],QL=0;
function light(x,y,r,i,col,sh=1,dx=0,dy=0,cs=-1){x-=cam.x;y-=cam.y;if(x<-r||y<-r||x>VW+r||y>VH+r||i<=0)return;LT.push([x*KW,y*KW,r*KW,i,RGB(col),sh,dx,dy,cs])}
const cam={x:0,y:0,sh:0};
function initGL(){try{gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:false})}catch(e){}
 if(!gl)return;const S=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 pr=gl.createProgram();gl.attachShader(pr,S(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
 gl.attachShader(pr,S(gl.FRAGMENT_SHADER,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D S,E,H,O;uniform vec2 V,K;uniform vec4 L[${ML}],Q[${ML}],D[${ML}],W[4];uniform vec3 A,P,Tn,FC;uniform vec2 Gy;uniform float ts,gt,tm,su,fl,vg,tr,ns,bq;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float by(vec2 p){vec2 a=mod(p,2.),b=mod(floor(p*.5),2.);return (mod(a.x*2.+a.y*3.,4.)*4.+mod(b.x*2.+b.y*3.,4.))/16.;}
void main(){vec2 p=vec2(floor(gl_FragCoord.x),V.y-1.-floor(gl_FragCoord.y)),q=p;
 if(tr>0.){vec2 c=V*.5,d=q-c;float a=tr*tr*5.*(1.-min(1.,length(d)/(V.x*.6)));float s=sin(a),o=cos(a);q=c+mat2(o,s,-s,o)*d*(1.+tr*1.5);float b=1.+floor(tr*tr*18.);q=floor(q/b)*b+floor(b*.5);}
 for(int i=0;i<4;i++){vec2 d=q-W[i].xy;float l=length(d);float k=1.-abs(l-W[i].z)/12.;if(k>0.&&W[i].w>0.)q-=normalize(d+.01)*k*W[i].w;}
 if(gt>0.){float r=floor(p.y/(3.+floor(h(vec2(floor(tm*7.),2.))*9.)));float z=h(vec2(r,floor(tm*14.)));if(z>1.-gt*.6)q.x+=(h(vec2(r,floor(tm*14.)+9.))-.5)*50.*gt;}
 q=floor(q);vec2 uv=(q+.5)/V;vec3 s=texture2D(S,uv).rgb;if(gt>.03){float o=floor(1.+gt*4.)/V.x;s.r=texture2D(S,uv+vec2(o,0.)).r;s.b=texture2D(S,uv-vec2(o,0.)).b;}
 vec3 li=A;vec2 w=q+K,tt=floor(w/ts);
 for(int i=0;i<${ML};i++){vec4 l=L[i];if(l.w<=0.)break;vec2 d=q-l.xy;float n=length(d);if(n>=l.z)continue;float a=1.-n/l.z;a=a*a*(1.6-.6*a)*l.w;
  vec4 c=D[i];if(c.z>-1.){float k=dot(d/max(n,.01),c.xy);a*=smoothstep(c.z,c.z+.1,k)+step(n,12.)*.4;}if(a<.01)continue;
  if(Q[i].a>.5){float o=0.;for(int j=1;j<13;j++){vec2 m=l.xy+K+d*(float(j)/13.);vec2 t=floor(m/ts);if(t!=tt&&texture2D(O,(t+.5)/64.).r>.5){o=1.;break;}}if(o>.5)continue;}
  li+=Q[i].rgb*a;}
 float mx=max(li.r,max(li.g,li.b));float qz=floor(mx*7.+by(p)*.8)/7.;li*=min(1.3,qz+.03)/max(mx,.001);
 vec3 col=s*li;
 float dw=length(floor((w-P.xy)/8.)*8.)+h(floor(w/8.))*14.;float gr=(dw<P.z?Gy.y:Gy.x)*(1.-smoothstep(.45,1.05,mx)*.85);float lm=dot(col,vec3(.3,.55,.15));col=mix(col,vec3(lm)*vec3(.72,.7,.95),gr);if(P.z>0.&&dw>P.z-9.&&dw<P.z&&P.z<1100.)col+=vec3(.55,.42,.15);
 vec4 em=texture2D(E,uv);vec3 bl=vec3(0.);if(bq>0.){bl+=texture2D(E,uv+vec2(3.,0.)/V).rgb;bl+=texture2D(E,uv+vec2(2.,2.)/V).rgb;bl+=texture2D(E,uv+vec2(0.,2.)/V).rgb;bl+=texture2D(E,uv+vec2(-2.,2.)/V).rgb;bl+=texture2D(E,uv+vec2(-2.,0.)/V).rgb;bl+=texture2D(E,uv+vec2(-2.,-2.)/V).rgb;bl+=texture2D(E,uv+vec2(0.,-2.)/V).rgb;bl+=texture2D(E,uv+vec2(2.,-2.)/V).rgb;vec3 b2=vec3(0.);b2+=texture2D(E,uv+vec2(5.,0.)/V).rgb;b2+=texture2D(E,uv+vec2(4.,4.)/V).rgb;b2+=texture2D(E,uv+vec2(0.,5.)/V).rgb;b2+=texture2D(E,uv+vec2(-4.,4.)/V).rgb;b2+=texture2D(E,uv+vec2(-5.,0.)/V).rgb;b2+=texture2D(E,uv+vec2(-4.,-4.)/V).rgb;b2+=texture2D(E,uv+vec2(0.,-5.)/V).rgb;b2+=texture2D(E,uv+vec2(4.,-4.)/V).rgb;bl+=b2*.6;}
 col=col*(1.-em.a)+em.rgb+bl*.075;
 col*=Tn;if(su>0.){vec3 z=col.brg;z=mix(z,vec3(1.)-z*.9,.12);col=mix(col,z*1.15,su);}
 if(ns>0.)col+=(h(p+floor(tm*20.)*7.)-.5)*ns;
 vec2 vv=(p/V-.5);col*=1.-vg*dot(vv,vv)*1.7;col=mix(col,FC,fl);
 if(tr>0.){float b=8.;if(h(floor(p/b)+3.)<tr*1.7-.5)col=vec3(.03,.015,.05);}
 vec4 hd=texture2D(H,(p+.5)/V);col=col*(1.-hd.a)+hd.rgb;gl_FragColor=vec4(col,1.);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 for(const n of['S','E','H','O','V','K','L','Q','D','W','A','P','Tn','FC','Gy','ts','gt','tm','su','fl','vg','tr','ns','bq'])uni[n]=gl.getUniformLocation(pr,n)||gl.getUniformLocation(pr,n+'[0]');
 tex=[0,1,2,3].map(i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t});
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);['S','E','H','O'].forEach((n,i)=>gl.uniform1i(uni[n],i));occDirty=true}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null});cv.addEventListener('webglcontextrestored',()=>initGL());
let occDirty=true,occ=new Uint8Array(4096);
const fL=new Float32Array(ML*4),fQ=new Float32Array(ML*4),fD=new Float32Array(ML*4),fW=new Float32Array(16);
const SRF=[SCN,EMI,HUD];
function present(t){if(!gl)return;const kx=rnd(cam.x*KW),ky=rnd(cam.y*KW);gl.viewport(0,0,VW,VH);
 const fit=tex.w===VW&&tex.h===VH;for(let i=0;i<3;i++){gl.activeTexture(gl.TEXTURE0+i);if(fit)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,SRF[i]);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,SRF[i])}tex.w=VW;tex.h=VH;
 if(occDirty){occDirty=false;gl.activeTexture(gl.TEXTURE3);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,64,64,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,occ)}
 const mxl=[ML,9,5][QL];if(LT.length>mxl){const c=[VW/2,VH/2];LT.sort((a,b)=>(b[3]*b[2]-hyp(b[0]-c[0],b[1]-c[1])*.5)-(a[3]*a[2]-hyp(a[0]-c[0],a[1]-c[1])*.5));LT.length=mxl}
 fL.fill(0);LT.forEach((l,i)=>{fL.set([l[0],l[1],l[2],l[3]],i*4);fQ.set(l[4],i*4);fQ[i*4+3]=QL>1?0:l[5];fD.set([l[6],l[7],l[8],0],i*4)});fW.fill(0);FX.waves.slice(-4).forEach((w,i)=>fW.set([w.x*KW-kx,w.y*KW-ky,w.r*KW,w.s*(1-w.t/w.d)],i*4));
 const U=uni,rf=S.set.calm;gl.uniform2f(U.V,VW,VH);gl.uniform2f(U.K,kx,ky);gl.uniform4fv(U.L,fL);gl.uniform4fv(U.Q,fQ);gl.uniform4fv(U.D,fD);gl.uniform4fv(U.W,fW);gl.uniform3fv(U.A,FX.amb);gl.uniform3f(U.P,FX.wave[0]*KW,FX.wave[1]*KW,FX.wave[2]*(FX.wave[2]<800?KW:1.4));gl.uniform1f(U.ts,16*KW);gl.uniform3fv(U.Tn,FX.tint);gl.uniform3fv(U.FC,FX.flashC);gl.uniform2f(U.Gy,FX.gray0,FX.gray1);
 gl.uniform1f(U.gt,rf?Math.min(.12,FX.glitch):Math.min(1,FX.glitch));gl.uniform1f(U.tm,t%600);gl.uniform1f(U.su,rf?FX.surge*.35:FX.surge);gl.uniform1f(U.fl,clamp(rf?FX.flash*.15:FX.flash*.7,0,1));gl.uniform1f(U.vg,FX.vig);gl.uniform1f(U.tr,FX.trans);gl.uniform1f(U.ns,FX.noise);gl.uniform1f(U.bq,QL>1?0:1);gl.drawArrays(gl.TRIANGLES,0,3);LT=[]}

/* ---- pixel font (5x7 columns) ---- */
const FD='0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43 007F414141 0204081020 004141417F 0402010204 4040404040 0003070800 2054547840 7F28444438 3844444428 384444287F 3854545418 00087E0902 18A4A49C78 7F08040478 00447D4000 2040403D00 7F10284400 00417F4000 7C04780478 7C08040478 3844444438 FC18242418 18242418FC 7C08040408 4854545424 04043F4424 3C4040207C 1C2040201C 3C4030403C 4428102844 4C9090907C 4464544C44'.split(' ');
const GW=[],GX=[];FD.forEach((s,i)=>{const c=[0,1,2,3,4].map(k=>parseInt(s.substr(k*2,2),16));let a=c.findIndex(v=>v),b=4;while(b>0&&!c[b])b--;if(a<0){a=0;b=2}GX[i]=c.slice(a,b+1);GW[i]=b-a+1});
const atl={};function atlas(col){if(atl[col])return atl[col];const c=mk(FD.length*6,8),x=c.getContext('2d');x.fillStyle=col;GX.forEach((cs,i)=>cs.forEach((v,k)=>{for(let b=0;b<8;b++)if(v>>b&1)x.fillRect(i*6+k,b,1,1)}));return atl[col]=c}
const tw=(s,z=1)=>{let w=0;for(const c of String(s))w+=(GW[c.charCodeAt(0)-32]||3)+1;return(w-1)*z};
/* things drawn the same way again and again (buttons, words, rings) are kept as small pictures: one draw in place of dozens */
const KEEP=new Map;let SEEN=new Map;function keep(k,w,h,fn){const e=KEEP.get(k);if(e)return e;const n=(SEEN.get(k)||0)+1;if(n<5){if(SEEN.size>600)SEEN=new Map;SEEN.set(k,n);return null}SEEN.delete(k);if(KEEP.size>500)KEEP.clear();const c=mk(w,h),x=c.getContext('2d');x.ks=1;KEEPING=1;try{fn(x)}finally{KEEPING=0}KEEP.set(k,c);return c}let KEEPING=0;
function T(x,s,X,Y,col=C.w,al=0,z=1,sh=C.k){s=String(s);const kk=x.ks||1;X=Math.round(X*kk-(al===1?tw(s,z)/2:al===2?tw(s,z):0));Y=Math.round(Y*kk);if(!KEEPING&&s.length>1){const c=keep('T'+z+col+sh+s,(tw(s,1)+3)*z,9*z,q=>T(q,s,0,0,col,0,z,sh));if(c){di(x,c,X,Y);return}}const put=(c,ox,oy)=>{const a=atlas(c);let q=X+ox;for(const h of s){const i=h.charCodeAt(0)-32;if(i>=0&&i<FD.length){di(x,a,i*6,0,GW[i],8,q,Y+oy,GW[i]*z,8*z);q+=(GW[i]+1)*z}}};if(sh){put(sh,z,z);put(sh,0,z);}put(col,0,0)}
const wrapC={};function wrap(s,w){const k=s+w;if(wrapC[k])return wrapC[k];const o=[];let l='';for(const a of s.split(' ')){const t=l?l+' '+a:a;if(tw(t)>w&&l){o.push(l);l=a}else l=t}o.push(l);return wrapC[k]=o}

/* ---- pixel shapes ---- */
let SHD=0;
const RMP={};
/* five tones for one color: shadows lean violet, lights lean warm */
function ramp(c){if(Array.isArray(c))return c;if(RMP[c])return RMP[c];const q=c.length===7?RGB(c):[1,1,1],m=(t,k)=>'#'+q.map((v,i)=>clamp(Math.round((v+(t[i]-v)*k)*255),0,255).toString(16).padStart(2,'0')).join('');return RMP[c]=[m([.07,.03,.14],.66),m([.12,.05,.2],.36),c.length===7?c:'#ffffff',m([1,.95,.78],.3),m([1,.98,.88],.62)]}
const BY=(i,j)=>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(j&3)*4+(i&3)]/16,OL='#0a0610';
/* shape(w,h, height 0..1 or <0 outside, palette): lights a form by its slope, dithers it and outlines it */
function shape(w,h,f,pal,o={}){pal=ramp(pal);const c=mk(w+2,h+2),x=c.getContext('2d');c.K=K;const v=new Float32Array((w+4)*(h+4)).fill(-1),V=(i,j)=>v[(j+2)*(w+4)+i+2];for(let j=0;j<h;j++)for(let i=0;i<w;i++)v[(j+2)*(w+4)+i+2]=f(i,j);
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const a=V(i,j);if(a<0){if(!o.no&&(V(i-1,j)>=0||V(i+1,j)>=0||V(i,j-1)>=0||V(i,j+1)>=0)){x.fillStyle=OL;x.fillRect(i+1,j+1,1,1)}continue}
  const n=k=>k<0?-.25:k,dx=n(V(i+1,j))-n(V(i-1,j)),dy=n(V(i,j+1))-n(V(i,j-1));let l=.52+(dx*.55+dy*.95)*(o.k||1.5)+(a-.5)*(o.d||.12)+(o.b||0);if(V(i,j+1)<0||V(i+1,j)<0&&i>w*.55)l-=.2;if(V(i,j-1)<0)l+=.22;l=clamp(l,0,.999)*4;let q=F(l);if(l-q>.35+BY(i,j)*.5)q++;q=clamp(q,0,4);const p=o.p?ramp(o.p(i,j)):pal;x.fillStyle=(o.c&&o.c(i,j,q))||p[q];x.fillRect(i+1,j+1,1,1)}return c}
const bright=c=>{const q=RGB(c);return q[0]*.3+q[1]*.55+q[2]*.15};
const rc=(x,X,Y,w,h,c)=>{x.fillStyle=c;const k=x.ks||1;if(k===1){fr(x,Math.round(X),Math.round(Y),Math.round(w),Math.round(h));return}const a=rnd(X*k),b=rnd(Y*k),w2=Math.max(w>0?1:0,rnd((X+w)*k)-a),h2=Math.max(h>0?1:0,rnd((Y+h)*k)-b);fr(x,a,b,w2,h2);
 if(SHD&&x===g&&w2>9&&h2>6&&c.length===7&&bright(c)>.13){const p=ramp(c);x.fillStyle=p[3];fr(x,a,b,w2,1);x.fillStyle=p[1];fr(x,a,b+h2-2,w2,2);fr(x,a+w2-2,b,2,h2);for(let i=0;i<w2-2;i+=2){fr(x,a+i+1,b+h2-3,1,1);x.fillStyle=p[3];fr(x,a+i,b+1,1,1);x.fillStyle=p[1]}for(let j=0;j<h2-2;j+=2)fr(x,a+w2-3,b+j,1,1);x.fillStyle=p[4];fr(x,a+1,b,Math.min(6,w2>>2),1)}};
const BALL={};
function pc(x,X,Y,r,c,ry=r){const k=x.ks||1;X=rnd(X*k);Y=rnd(Y*k);r*=k;ry*=k;
 if(SHD&&x===g&&r>5&&ry>3&&c.length===7&&bright(c)>.13){r=Math.round(r);ry=Math.round(ry);const id=c+r+'_'+ry;const b=BALL[id]||(BALL[id]=shape(r*2,ry*2,(i,j)=>{const a=(i+.5-r)/r,b=(j+.5-ry)/ry,d=a*a+b*b;return d>1?-1:Math.sqrt(1-d)},c,{no:1,k:1.2}));di(x,b,X-r-1,Y-ry-1);return}
 const n=Math.ceil(ry);if(!KEEPING&&r>2&&n>2){const m=Math.ceil(r)+1,q=keep('O'+c+r+'_'+ry,m*2,n*2,q=>pc(q,m,n,r,c,ry));if(q){di(x,q,X-m,Y-n);return}}
 x.fillStyle=c;let y0=0,w0=0;for(let j=-n;j<=n;j++){const v=(j+.5)/ry,w=j<n&&Math.abs(v)<=1?Math.round(Math.sqrt(1-v*v)*r):0;if(w!==w0){if(w0>0)fr(x,X-w0,Y+y0,w0*2,j-y0);y0=j;w0=w}}}
/* joins single pixels that touch in a row or column into one bar */
let bx=0,by=0,bw=0,bh=0;function dot(x,a,b,n){if(bw){if(b===by&&bh===n&&a>=bx-n&&a<=bx+bw){const e=Math.max(bx+bw,a+n);bx=Math.min(bx,a);bw=e-bx;return}if(a===bx&&bw===n&&b>=by-n&&b<=by+bh){const e=Math.max(by+bh,b+n);by=Math.min(by,b);bh=e-by;return}fr(x,bx,by,bw,bh)}bx=a;by=b;bw=bh=n}
const dotEnd=x=>{if(bw)fr(x,bx,by,bw,bh);bw=0};
function ring(x,X,Y,r,c,n=1){const q=x.ks||1;X*=q;Y*=q;r*=q;if(!(r>0))return;
 if(!KEEPING&&r>2){const a=Math.floor(X),b=Math.floor(Y),u=X-a,v=Y-b,m=Math.ceil(r)+2,k=keep('R'+c+r+'_'+n+'_'+u.toFixed(3)+'_'+v.toFixed(3),m*2+n,m*2+n,k=>ring(k,m+u,m+v,r,c,n));if(k){di(x,k,a-m,b-m);return}}
 x.fillStyle=c;const k=Math.max(8,Math.ceil(r*6));for(let i=0;i<k;i++){const a=i/k*TAU;dot(x,Math.round(X+Math.cos(a)*r-.5),Math.round(Y+Math.sin(a)*r-.5),n)}dotEnd(x)}
function ln(x,a,b,c2,d,c,n=1){const q=x.ks||1;if(q!==1){a*=q;b*=q;c2*=q;d*=q;if(n>1)n=rnd(n*q)}x.fillStyle=c;const k=Math.max(1,Math.ceil(Math.max(Math.abs(c2-a),Math.abs(d-b))));for(let i=0;i<=k;i++)dot(x,rnd(a+(c2-a)*i/k-(n>>1)),rnd(b+(d-b)*i/k-(n>>1)),n);dotEnd(x)}
function box(x,X,Y,w,h,f=C.D,b=C.U){rc(x,X+1,Y,w-2,h,C.x);rc(x,X,Y+1,w,h-2,C.x);rc(x,X+1,Y+1,w-2,h-2,b);rc(x,X+2,Y+2,w-4,h-4,f)}

/* ---- save ---- */
const KEY='lights-out-arcade-2';
const fresh=()=>({v:2,tix:0,own:{},outfit:'none',pet:'none',found:{},q:{moss:0,coil:0,pim:0},syn:{},tro:{},heat:0,er:null,old:0,time:0,lost:null,moss:[],lvl:'',x:{pl:{},car:{},mb:{},tp:{},tn:{},ch:{},tq:{},tit:{},wf:{spark:1},rec:{},mis:{},ev:{},tw:{},jb:{},up:{},ex:{},co:{}},cnt:{gens:0,dark:0,marbles:0,nights:0,kills:0,stages:0,wrecks:0,near:0,jumps:0,combo:0,road:0,quiet:0},ends:{},met:{},set:{music:1,sfx:1,shake:1,calm:0,auto:0,swap:0,size:1},btn:{},run:null});
let S=fresh();
function clean(o){const f=fresh();if(!o||typeof o!=='object')return f;const n=v=>Number.isFinite(+v)?Math.max(0,F(+v)):0,m=(a,b)=>{for(const k in b||{})if(/^[\w-]{1,20}$/.test(k))a[k]=typeof b[k]==='string'?b[k].slice(0,20):n(b[k])};
 f.tix=n(o.tix);f.time=n(o.time);f.old=o.old?1:0;f.lvl=typeof o.lvl==='string'&&/^[a-z0-9]{0,700}$/i.test(o.lvl)?o.lvl:'';{const l=o.lost;if(l&&typeof l.m==='string'&&typeof l.d==='string')f.lost={i:typeof l.i==='string'?l.i.slice(0,12):'',v:clamp(n(l.v),1,5),t:n(l.t),m:l.m.slice(0,6),s:n(l.s),d:l.d.slice(0,8),x:n(l.x),y:n(l.y)};f.moss=(Array.isArray(o.moss)?o.moss:[]).filter(q=>Array.isArray(q)&&typeof q[0]==='string').map(q=>[q[0].slice(0,12),clamp(n(q[1]),1,5)]).slice(0,30)}for(const k in f.x)m(f.x[k],(o.x||{})[k]);{const e=o.er;if(e&&Array.isArray(e.items)){f.er={items:e.items.filter(i=>typeof i==='string').slice(0,40),hp:Math.max(1,n(e.hp)),wep:String(e.wep||'spark').slice(0,12),fl:Math.max(1,n(e.fl)),pk:{},cu:{}};m(f.er.pk,e.pk);m(f.er.cu,e.cu)}}f.heat=clamp(n(o.heat),0,5);for(const k of['own','found','ends','met','syn','tro'])m(f[k],o[k]);for(const k of['q','cnt','set'])for(const j in f[k])if((o[k]||{})[j]!==undefined)f[k][j]=n(o[k][j]);f.set.size=clamp(f.set.size,0,2);
 f.outfit=String(o.outfit||'none').slice(0,12);f.pet=String(o.pet||'none').slice(0,12);for(const k of['dash','surge','use']){const b=(o.btn||{})[k];if(Array.isArray(b)&&b.length===2&&b.every(Number.isFinite))f.btn[k]=[b[0],b[1]]}
 const r=o.run;if(r&&Array.isArray(r.items)){f.run={items:r.items.filter(i=>typeof i==='string').slice(0,40),hp:Math.max(1,n(r.hp)),wep:String(r.wep||'spark').slice(0,12),cel:Math.min(5,n(r.cel)),hot:Math.min(5,n(r.hot)),road:Math.min(5,n(r.road)),lv:{},heat:clamp(n(r.heat),0,5),wl:Math.min(5,n(r.wl)),coins:Math.min(3,n(r.coins)),pw:{},shop:(Array.isArray(r.shop)?r.shop:[]).filter(i=>typeof i==='string').slice(0,4),snack:n(r.snack),lost:n(r.lost)};m(f.run.lv,r.lv);for(const k of['cel','hot','road','shop','snack'])f.run.pw[k]=(r.pw||{})[k]?1:0}
 return f}
let SLOT=1;const sk=n=>KEY+'-s'+n,rd=n=>{try{const t=localStorage.getItem(sk(n));return t?clean(JSON.parse(t)):null}catch(e){return null}};
try{SLOT=clamp(+localStorage.getItem(KEY+'-cur')||1,1,3);if(!localStorage.getItem(sk(1))&&localStorage.getItem(KEY)){const o=JSON.parse(localStorage.getItem(KEY));o.old=1;localStorage.setItem(sk(1),JSON.stringify(o));SLOT=1}S=rd(SLOT)||fresh()}catch(e){}
const save=()=>{if(window.syncC)syncC();if(!S.run&&!S.old)return;try{localStorage.setItem(sk(SLOT),JSON.stringify(S));localStorage.setItem(KEY+'-cur',SLOT)}catch(e){}};

/* ---- input ---- */
const UI=K===1?1:1.2;
const keys={},ptr={},hot=[];let editing=null;
const vx=e=>e.clientX*DPR/PX,vy=e=>e.clientY*DPR/PX;
const side=s=>S.set.swap?(s==='L'?'R':'L'):s;
function stick(s){const p=Object.values(ptr).find(q=>q.s===s);if(!p)return{x:0,y:0,m:0};const x=p.x-p.ox,y=p.y-p.oy,d=hyp(x,y),r=Math.round(21*UI);if(d<3)return{x:0,y:0,m:0};const m=Math.min(1,d/r);return{x:x/d*m,y:y/d*m,m}}
function mv(){const s=stick('L');let x=s.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),y=s.y+(keys.KeyS?1:0)-(keys.KeyW?1:0);const d=hyp(x,y);if(d>1){x/=d;y/=d}if(keys.ShiftLeft){x*=.5;y*=.5}return{x,y,m:Math.min(1,d)}}
function am(){const s=stick('R');const x=s.x+(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),y=s.y+(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);return{x,y,m:hyp(x,y)}}
function clearIn(){for(const k in ptr)delete ptr[k];for(const k in keys)delete keys[k]}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();const x=vx(e),y=vy(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}
 for(let i=hot.length;i-->0;){const h=hot[i];if(x>=h.x&&y>=h.y&&x<h.x+h.w&&y<h.y+h.h){ptr[e.pointerId]={s:'H',h:h.id,x,y,ox:x,oy:y};if(h.now){h.fn(x,y)}return}}
 if(window.onTap&&onTap(x,y)){ptr[e.pointerId]={s:'X',x,y,ox:x,oy:y};return}
 let s=side(x<VW/2?'L':'R');if(Object.values(ptr).some(p=>p.s===s))s='X';ptr[e.pointerId]={s,x,y,ox:x,oy:y,t:performance.now()}});
cv.addEventListener('pointermove',e=>{const p=ptr[e.pointerId];if(!p)return;p.x=vx(e);p.y=vy(e);const d=hyp(p.x-p.ox,p.y-p.oy);if(d>5)p.mv=1;if(d>28&&(p.s==='L'||p.s==='R')){const k=(d-28)/d;p.ox+=(p.x-p.ox)*k;p.oy+=(p.y-p.oy)*k}if(window.onDrag)onDrag(p)});
const pup=e=>{const p=ptr[e.pointerId];if(!p)return;delete ptr[e.pointerId];if(p.s==='H'&&!p.scr&&e.type==='pointerup'){const h=hot.find(h=>h.id===p.h);if(h&&!h.now&&p.x>=h.x&&p.y>=h.y&&p.x<h.x+h.w&&p.y<h.y+h.h){sfx('ui');h.fn()}}};
cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',pup);
for(const t of['touchstart','touchmove'])cv.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());addEventListener('contextmenu',e=>{if(e.target===cv)e.preventDefault()});
addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA')return;audio();if(!e.repeat&&window.onKey)onKey(e.code);keys[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault()});addEventListener('keyup',e=>delete keys[e.code]);addEventListener('blur',clearIn);

/* ---- sound ---- */
let AC=null,mg,sg,nz,mstep=0,mt=0,song='title',mel=[];
function audio(){if(AC){if(AC.state!=='running')AC.resume().catch(()=>{});return}try{AC=new(window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();sg=AC.createGain();const c=AC.createDynamicsCompressor();mg.connect(c);sg.connect(c);c.connect(AC.destination);nz=AC.createBuffer(1,AC.sampleRate*.6,AC.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;vol();AC.resume();mt=AC.currentTime+.1}catch(e){AC=null}}
const vol=()=>{if(AC){mg.gain.value=S.set.music?.26:0;sg.gain.value=S.set.sfx?.45:0}};
function tone(f,f2,d,ty,v,dl=0,out){if(!AC)return;const t=AC.currentTime+dl,o=AC.createOscillator(),a=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2!==f)o.frequency.exponentialRampToValueAtTime(Math.max(18,f2),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a);a.connect(out||sg);o.start(t);o.stop(t+d+.02)}
function hiss(d,v,fr,dl=0,out){if(!AC)return;const t=AC.currentTime+dl,s=AC.createBufferSource(),a=AC.createGain(),f=AC.createBiquadFilter();s.buffer=nz;f.type='bandpass';f.frequency.value=fr;f.Q.value=.8;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(a);a.connect(out||sg);s.start(t,0,Math.min(.58,d+.02))}
const SF={ui:v=>tone(660,880,.05,'square',.08),shoot:v=>tone(R(700,820),260,.06,'square',.07),pop:v=>{hiss(.12,.3,1200);tone(500,120,.1,'square',.1)},zap:v=>{tone(1800,300,.09,'sawtooth',.1);hiss(.06,.15,5000)},hit:v=>tone(R(230,300),120,.05,'square',.12),kill:v=>{hiss(.2,.35,800);tone(420,60,.18,'square',.12)},hurt:v=>{tone(240,50,.35,'sawtooth',.35);hiss(.25,.4,350)},dash:v=>hiss(.18,.35,2400),boom:v=>{hiss(.5,.7,180);tone(110,26,.45,'sine',.7)},tix:v=>{tone(1050,1050,.04,'square',.07);tone(1570,1570,.07,'square',.06,.05)},heal:v=>[523,784].forEach((f,i)=>tone(f,f,.14,'triangle',.25,i*.08)),item:v=>[523,659,784,1046,1318].forEach((f,i)=>tone(f,f,.18,'square',.1,i*.07)),power:v=>{tone(60,480,.7,'sawtooth',.18);[440,554,659,880].forEach((f,i)=>tone(f,f,.6,'square',.06,.4+i*.05))},surge:v=>{tone(100,1600,.6,'sawtooth',.2);hiss(.6,.4,1500)},boss:v=>{tone(66,40,1.3,'sawtooth',.4);tone(99,58,1.3,'square',.14)},bell:v=>{tone(1244,1240,1.1,'triangle',.4*v);tone(2489,2480,.7,'sine',.2*v);tone(3110,3100,.3,'sine',.1*v)},step:v=>hiss(.04,.12*v,500),door:v=>{tone(90,60,.25,'square',.15);hiss(.2,.2,300)},scare:v=>{tone(1400,180,.7,'sawtooth',.4);tone(1480,150,.7,'square',.25);hiss(.55,.6,1500)},beat:v=>{tone(62,38,.13,'sine',.8*v);tone(56,34,.13,'sine',.6*v,.17)},no:v=>tone(150,110,.15,'square',.14),flash:v=>{hiss(.3,.5,4000);tone(2000,3200,.2,'sine',.15)},whirl:v=>{tone(120,1200,.8,'square',.1);tone(180,1800,.8,'sawtooth',.08)},talk:v=>tone(R(300,480),R(300,480),.035,'square',.06),crash:v=>{hiss(.25,.45,1000);tone(180,60,.12,'square',.12)}};
const lastS={};function sfx(n,v=1){if(!AC||!S.set.sfx||v<.02)return;const t=AC.currentTime;if(t-(lastS[n]||-1)<.04)return;lastS[n]=t;SF[n](v)}
const SONG={title:{b:92,r:45,s:[0,3,5,7,10,12,15],l:.6},hub:{b:100,r:43,s:[0,2,4,7,9,12,14],l:.8},cellar:{b:126,r:40,s:[0,3,5,6,7,10,12],l:1},boss:{b:148,r:38,s:[0,1,3,7,8,12,13],l:1.2},hotel:{b:54,r:33,s:[0,1,6,7,11,13,18],l:0},road:{b:138,r:41,s:[0,3,5,7,10,12,17],l:1.1},none:null};
function setSong(n){if(song===n)return;song=n;mstep=0;mel=Array.from({length:32},(_,i)=>i%2&&Math.random()<.6?-1:RI(0,6))}mel=Array.from({length:32},(_,i)=>i%2?-1:RI(0,6));
setInterval(()=>{if(!AC||AC.state!=='running'||!S.set.music||!SONG[song])return;const q=SONG[song],N=AC.currentTime;if(mt<N-.3)mt=N+.05;while(mt<N+.25){const s=mstep%32,d=mt-N,m=n=>440*Math.pow(2,(n-69)/12),rt=q.r+[0,0,-4,-2][F(mstep/32)%4];
 if(song==='hotel'){if(s%16===0)tone(m(rt),m(rt)*.99,3.4,'triangle',.5,d,mg);if(mel[s]>=0&&s%6===0)tone(m(rt+36+q.s[mel[s]]),m(rt+36+q.s[mel[s]])*.98,1.4,'sine',.1,d,mg);if(s===20)hiss(.5,.05,900,d,mg)}
 else{if(s%(q.l>=1?4:8)===0)tone(130,40,.14,'sine',.75*q.l,d,mg);if(s%8===4)hiss(.1,.32*q.l,1700,d,mg);if(s%2===0)hiss(.03,.1,7500,d,mg);if([0,3,6,8,11,14].includes(s%16))tone(m(rt),m(rt),.15,'square',.11,d,mg);if(mel[s]>=0)tone(m(rt+24+q.s[mel[s]]),m(rt+24+q.s[mel[s]]),.13,'square',.07,d,mg);if(s%4===2)tone(m(rt+12+q.s[(s/4|0)%4*2%7]),m(rt+12+q.s[(s/4|0)%4*2%7]),.09,'triangle',.14,d,mg)}
 mt+=60/q.b/4;mstep++}},90);
