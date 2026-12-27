'use strict';
/* Items, maps, creatures and rules for each cabinet */
const IT={
rod:['Fishing Rod','Dash reels in and stuns nearby enemies','Grab fuses from far away'],
bumper:['Pinball Bumper','Shots bounce off walls twice','Bounces the Bellhop off you once per night'],
balloon:['Party Balloon','Enemies burst into more shots','Pops far away when a chase starts, luring it off'],
battery:['Fat Battery','Two more hearts','Flashlight lasts much longer'],
glasses:['3D Glasses','One extra shot','See the Bellhop through walls'],
skates:['Roller Skates','Move 20% faster','Sprint faster, but louder'],
slippers:['Bunny Slippers','Dash recharges faster','Your steps are much quieter'],
popcorn:['Hot Popcorn','Shots explode','Luggage stops to snack instead of biting'],
magnet:['Fridge Magnet','Shots home in on enemies','An arrow points to the nearest fuse'],
disco:['Disco Ball','Two lights orbit you and hit enemies','You always glow a little'],
soda:['Shaken Soda','Shoot 30% faster','Sprint for much longer'],
candle:['Birthday Candle','Shots set enemies on fire','Survive one catch for free each night'],
wire:['Frayed Wire','Hits arc to other enemies','Your flash stuns for twice as long'],
tape:['Mixtape','Surge charges twice as fast','Plays noise in a far room now and then'],
cone:['Melting Sundae','Shots slow enemies','Your light slows the Bellhop even more'],
mirror:['Hand Mirror','Dash throws enemy shots back','Your light also shines behind you'],
clock:['Alarm Clock','Time slows after you get hurt','The Bellhop wakes up much later'],
dart:['Lucky Dart','Shots pierce, and some hit twice as hard','Flash uses less battery']};
const WEP={spark:{n:'Sparkler',d:'Fast, bright sparks.',dmg:3,rate:5.4,sp:215,life:.75,num:1,spr:.07,r:2,c:C.y},popper:{n:'Confetti Popper',d:'A wide blast up close.',dmg:2.5,rate:2.1,sp:230,life:.3,num:6,spr:.62,r:2,c:C.p},yoyo:{n:'Glow Yo-Yo',d:'Heavy, pierces and comes back.',dmg:6.5,rate:1.9,sp:200,life:.42,num:1,spr:0,r:4,c:C.r,ret:1,pierce:9},zapper:{n:'Bug Zapper',d:'Short range lightning that jumps.',dmg:3.4,rate:4,num:1,zap:1,c:C.c}};
let run=null,ST={},W=null,P=null,FXP=[],TX=[],tm=0,stopT=0;
function stats(){const h=i=>run&&run.items.includes(i)?1:0;ST={h,hp:5+(S.own.heart1?1:0)+(S.own.heart2?1:0)+h('battery')*2,move:82*(h('skates')?1.2:1),dcd:.95*(h('slippers')?.62:1),rate:h('soda')?1.3:1,num:h('glasses'),bounce:h('bumper')*2,pierce:h('dart'),crit:h('dart')*.2};}
function newRun(){run={items:[],hp:5,wep:'spark',cel:0,hot:0,coins:2,pw:{cel:1,hot:1,shop:0,snack:0},shop:[],snack:0,lost:0};if(!S.own.power)run.pw={cel:1,hot:1,shop:0,snack:0};else run.pw.shop=1;stats();run.hp=ST.hp;if(S.own.pack)give(rollItem(),1);restock();S.cnt.nights++}
function rollItem(not=[]){const p=Object.keys(IT).filter(i=>!run.items.includes(i)&&!not.includes(i));return p.length?pick(p):null}
function restock(){run.shop=[];for(let i=0;i<3;i++){const q=rollItem(run.shop);if(q)run.shop.push(q)}run.snack=2}
function give(i,quiet){if(!i)return;const o=ST.hp;run.items.push(i);S.found[i]=1;stats();if(ST.hp>o)run.hp+=ST.hp-o;if(!quiet){sfx('item');note(IT[i][0],W&&W.kind==='hotel'?IT[i][2]:IT[i][1],'i_'+i)}}

/* ---- grid ---- */
const ix=(i,j)=>j*W.w+i,tg=(i,j)=>i<0||j<0||i>=W.w||j>=W.h?1:W.g[ix(i,j)];
const tAt=(x,y)=>tg(F(x/16),F(y/16)),solid=v=>v>0;
function blk(x,y,r){for(let j=F((y-r)/16);j<=F((y+r)/16);j++)for(let i=F((x-r)/16);i<=F((x+r)/16);i++)if(solid(tg(i,j)))return true;return false}
function mvE(e,dx,dy){const r=e.r*.8;let h=0;if(e.fly){const X=e.x+dx,Y=e.y+dy;if(X>24&&X<W.w*16-24)e.x=X;else h|=1;if(Y>32&&Y<W.h*16-24)e.y=Y;else h|=2;return h}
 if(blk(e.x,e.y,r)){let b=null,bd=1e9;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=F(e.x/16)+i,c=F(e.y/16)+j;if(!solid(tg(a,c))){const d=hyp(a*16+8-e.x,c*16+8-e.y);if(d<bd){bd=d;b=[a*16+8,c*16+8]}}}if(b){e.x+=(b[0]-e.x)*.25;e.y+=(b[1]-e.y)*.25}return 0}
 const n=Math.max(1,Math.ceil(hyp(dx,dy)/5));for(let k=0;k<n;k++){if(!blk(e.x+dx/n,e.y,r))e.x+=dx/n;else h|=1;if(!blk(e.x,e.y+dy/n,r))e.y+=dy/n;else h|=2}return h}
function los(a,b,st=9){const d=dist(a,b),n=Math.ceil(d/st);for(let i=1;i<n;i++){const v=tAt(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n);if(v&&v!==2)return false}return true}
function field(x,y,max=999){const f=new Int16Array(W.w*W.h).fill(9999),a=F(x/16),b=F(y/16);if(a<0||b<0||a>=W.w||b>=W.h)return f;const q=[ix(a,b)];f[q[0]]=0;for(let n=0;n<q.length;n++){const i=q[n],c=i%W.w,r=(i-c)/W.w;if(f[i]>=max)continue;for(const[m,o]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=ix(c+m,r+o);if(!solid(tg(c+m,r+o))&&f[k]===9999){f[k]=f[i]+1;q.push(k)}}}return f}
function follow(e,f,v,dt){const c=F(e.x/16),r=F(e.y/16);let b=f[ix(c,r)],t=null;for(const[m,o]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){if(solid(tg(c+m,r+o))||(m&&o&&(solid(tg(c+m,r))||solid(tg(c,r+o)))))continue;const k=f[ix(c+m,r+o)];if(k<b){b=k;t=[(c+m)*16+8,(r+o)*16+8]}}if(!t)return true;const a=Math.atan2(t[1]-e.y,t[0]-e.x);e.fx=Math.cos(a);e.fy=Math.sin(a);mvE(e,e.fx*v*dt,e.fy*v*dt);return false}
const free=(i,j)=>!solid(tg(i,j));
function occUp(){occ.fill(0);for(let j=0;j<W.h&&j<64;j++)for(let i=0;i<W.w&&i<64;i++){const v=W.g[ix(i,j)];if(v===1||v===4)occ[j*64+i]=255}occDirty=true}
function mkW(kind,w,h,th){W={kind,w,h,th,g:new Uint8Array(w*h).fill(1),ov:new Uint8Array(w*h),props:[],foes:[],shots:[],zones:[],drops:[],rooms:[],fires:{},el:{},t:0,amb:[.3,.25,.4]};FXP=[];TX=[];FX.waves=[];FX.glitch=0;FX.surge=0;FX.wave=[0,0,0];FX.noise=0;return W}
const carve=(x,y,w,h,v=0)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>0&&j>1&&i<W.w-1&&j<W.h-1)W.g[ix(i,j)]=v};
function prop(k,i,j,o={}){const p={k,x:i*16+8,y:j*16+8,i,j,t:R(9),...o};if(p.sol){p.cells=p.cells||[[i,j]];for(const[a,b]of p.cells)W.g[ix(a,b)]=2}W.props.push(p);return p}
function rmP(p){p.gone=1;if(p.cells)for(const[a,b]of p.cells)W.g[ix(a,b)]=0;W.props=W.props.filter(q=>q!==p)}
const repaint=()=>{W.cv=paintMap(W);W.cx=W.cv.getContext('2d');occUp()};
const stamp=(x,y,w,h,c)=>{if(W.cx&&!solid(tAt(x,y)===2?0:tAt(x,y)))rc(W.cx,x,y,w,h,c)};

/* ---- effects ---- */
function bit(x,y,z,c,v=60,o={}){if(FXP.length>520)return;const a=o.a!==undefined?o.a+R(-.5,.5):R(TAU),s=R(.25,1)*v;FXP.push({x,y,z,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.7,vz:R(30,110)*(o.up||1),c,l:o.l||R(1,2),m:o.l||2,e:o.e,s:o.s||1,k:o.k,st:o.st})}
const spk=(x,y,c,n,v=90,o={})=>{for(let i=0;i<n;i++)bit(x,y,4,c,v,{l:R(.2,.5),e:1,up:.5,...o})};
const smoke=(x,y,n=1,c='#8a7a94')=>{for(let i=0;i<n;i++)if(FXP.length<520)FXP.push({x:x+R(-4,4),y:y+R(-3,3),z:4,vx:R(-8,8),vy:R(-6,6),vz:0,c,l:R(.5,1.1),m:1.1,k:'s',r:R(2,4)})};
const shock=(x,y,s=9,d=.5)=>FX.waves.push({x,y,r:4,s,t:0,d});
const shake=v=>{if(S.set.shake)cam.sh=Math.max(cam.sh,v)};
const pcache={};function pixels(k){if(pcache[k])return pcache[k];const i=IMG[k],d=i.getContext('2d').getImageData(0,0,i.width,i.height).data,o=[];for(let y=0;y<i.height;y+=1)for(let x=0;x<i.width;x+=1){const q=(y*i.width+x)*4;if(d[q+3]>200)o.push([x-i.width/2,i.height-y,`rgb(${d[q]},${d[q+1]},${d[q+2]})`])}return pcache[k]=o}
function shatter(k,x,y,a,v=70,sc=1){const p=pixels(k),st=Math.max(1,Math.ceil(p.length/90));for(let i=RI(0,st-1);i<p.length;i+=st)if(FXP.length<560)FXP.push({x:x+p[i][0]*sc,y,z:p[i][1]*sc,vx:p[i][0]*R(2,6)+(a!==undefined?Math.cos(a)*v*R(.3,1.2):0),vy:R(-25,25)+(a!==undefined?Math.sin(a)*v*R(.3,1):0),vz:R(20,120),c:p[i][2],l:R(1.4,2.6),m:2,s:st>2?2:1,st:1})}
const say=(x,y,s,c=C.w,z=1)=>{if(TX.length<30)TX.push({x,y,s,c,l:.8,z})};
function boom(x,y,r,d,o={}){sfx('boom');shake(r>30?5:2.5);shock(x,y,r/4,.4);FX.flash=Math.max(FX.flash,r>30?.25:.06);spk(x,y,C.o,F(r/2),r*3.5);spk(x,y,C.y,F(r/4),r*2.5);smoke(x,y,F(r/7));FXP.push({x,y,z:0,vx:0,vy:0,vz:0,c:C.y,l:.16,m:.16,k:'b',r});for(let i=0;i<r;i++){const a=R(TAU),q=R(r*.7);stamp(x+Math.cos(a)*q,y+Math.sin(a)*q*.8,2,1,'rgba(10,4,12,.45)')}
 for(const e of[...W.foes])if(hyp(e.x-x,e.y-y)<r+e.r)hurt(e,d,Math.atan2(e.y-y,e.x-x));for(const p of[...W.props])if(p.hp&&hyp(p.x-x,p.y-y)<r+8)hitP(p,9);if(o.foe&&hyp(P.x-x,P.y-y)<r+3)ouch();
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const a=F(x/16)+i,b=F(y/16)+j;if(hyp(a*16+8-x,b*16+8-y)<r){if(tg(a,b)===4)openSec(a,b);if(W.ov[ix(a,b)]===2)burn(a,b)}}}
function burn(i,j){const k=ix(i,j);if(W.fires[k]||solid(tg(i,j)))return;W.fires[k]={i,j,t:W.ov[k]===2?R(3,4.5):2.2,s:.18,oil:W.ov[k]===2};if(W.ov[k]===2)W.ov[k]=0}
function electrify(x,y){const s=ix(F(x/16),F(y/16));if(W.ov[s]!==1||W.el[s]>.6)return;const q=[s],n=new Set(q);for(const k of q){W.el[k]=1.3;for(const o of[1,-1,W.w,-W.w])if(W.ov[k+o]===1&&!n.has(k+o)&&n.size<60){n.add(k+o);q.push(k+o)}}sfx('zap')}
function openSec(i,j){W.g[ix(i,j)]=0;sfx('crash');for(let q=0;q<26;q++)bit(i*16+8,j*16+8,R(12),pick([TH[W.th].face[0],TH[W.th].face[1],C.k]),70,{st:1});for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(tg(i+a,j+b)===4)openSec(i+a,j+b);repaint();note('Secret found','Something was hidden here',null)}

/* ---- fighting ---- */
const dmgMul=()=>(P.surge>0?1.4:1);
function shot(x,y,a,o={}){const w=WEP[run.wep];if(W.shots.length>260)return;W.shots.push({x,y,a,vx:Math.cos(a)*(w.sp||200),vy:Math.sin(a)*(w.sp||200),r:w.r||2,dmg:w.dmg*dmgMul(),l:w.life||.7,c:w.c,b:ST.bounce,p:(w.pierce||0)+ST.pierce,hit:[],ret:w.ret,t:0,...o})}
function foeShot(x,y,a,v=75,o={}){if(W.shots.length<260)W.shots.push({foe:1,x,y,a,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:3,l:5,c:C.r,t:0,...o})}
const fan=(x,y,n,v,a0=0,o)=>{for(let i=0;i<n;i++)foeShot(x,y,a0+i*TAU/n,v,o)};
function arc(a,b,c=C.c){FXP.push({k:'z',x:a.x,y:a.y-6,x2:b.x,y2:b.y-6,z:0,vx:0,vy:0,vz:0,c,l:.12,m:.12})}
function chain(e,n,d){let c=e,dn=[e];for(let i=0;i<n;i++){let b=null,bd=62;for(const f of W.foes)if(!dn.includes(f)&&!f.sleep){const q=dist(c,f);if(q<bd){bd=q;b=f}}if(!b)break;arc(c,b);dn.push(b);c=b;hurt(b,d,undefined,1)}if(dn.length>1)sfx('zap')}
function fire(){const w=WEP[run.wep],n=w.num+ST.num,gx=P.x+Math.cos(P.aim)*7,gy=P.y-5+Math.sin(P.aim)*7;P.kick=.08;
 if(w.zap){let t=null,bd=74;for(const e of W.foes){const d=dist(e,P)-e.r;if(d<bd&&Math.abs(adiff(P.aim,ang(P,e)))<.75&&!e.und&&los(P,e)){bd=d;t=e}}for(const p of W.props)if(p.hp&&dist(p,P)<40&&Math.abs(adiff(P.aim,ang(P,p)))<.6)hitP(p,1);electrify(P.x+Math.cos(P.aim)*20,P.y+Math.sin(P.aim)*20);sfx('zap');if(t){arc({x:gx,y:gy+6},t);hurt(t,w.dmg*dmgMul(),P.aim);onHit(t,w.dmg);chain(t,1+n,w.dmg*.7)}else{const q={x:gx+Math.cos(P.aim+R(-.3,.3))*40,y:gy+6+Math.sin(P.aim+R(-.3,.3))*40};arc({x:gx,y:gy+6},q)}return}
 for(let i=0;i<n;i++)shot(gx,gy,P.aim+(n>1?(i-(n-1)/2)*(w.spr>.3?w.spr/(n-1)*1.6:.14):R(-w.spr,w.spr)),w.spr>.3?{l:w.life*R(.75,1.15),c:pick([C.p,C.y,C.m,C.c])}:{});sfx(w.spr>.3?'pop':'shoot');if(w.spr>.3){P.vx-=Math.cos(P.aim)*70;P.vy-=Math.sin(P.aim)*70;shake(1.5)}spk(gx,gy,w.c,2,60,{a:P.aim})}
function onHit(e,d){if(ST.h('candle'))e.burn=2.4;if(ST.h('cone'))e.slow=1.5;if(ST.h('wire')&&!e.wz){e.wz=1;chain(e,2,d*.5);e.wz=0}}
function hurt(e,d,a,quiet){if(e.dead||e.born>0||e.inv)return;if(e.sleep){e.sleep=0;if(e.k==='mimic')e.sq=.3}if(ST.crit&&!quiet&&Math.random()<ST.crit){d*=2;say(e.x,e.y-e.r*2,'x2',C.y)}e.hp-=d;e.fl=.07;e.hurtT=.12;if(!quiet)sfx('hit');if(a!==undefined&&!e.boss){const k=e.heavy?.8:2.6;mvE(e,Math.cos(a)*k,Math.sin(a)*k)}if(e.hp<=0)kill(e,a)}
function kill(e,a){e.dead=1;W.foes=W.foes.filter(f=>f!==e);S.cnt.kills++;P.sur=Math.min(100,P.sur+(e.boss?0:EN[e.k].c*5)*(ST.h('tape')?2:1));sfx('kill');shake(e.boss?9:2);stopT=Math.max(stopT,e.boss?.4:.03);
 if(e.boss){bossDead(e);return}shatter(e.dk?dark(e.k==='mimic'?'crate':e.k):e.k==='mimic'?'crate':e.k,e.x,e.y+4,a);spk(e.x,e.y-4,e.dk?C.u:C.w,6);FXP.push({x:e.x,y:e.y-5,z:0,vx:0,vy:0,vz:0,c:C.w,l:.1,m:.1,k:'b',r:e.r*1.4});
 if(ST.h('balloon')&&!e.kid)for(let i=0;i<5;i++)shot(e.x,e.y-4,R(TAU),{l:.3,dmg:2*dmgMul(),b:0,c:C.p,ret:0,r:2});
 const m=W.dark?2:1;if(Math.random()<.4)for(let i=0;i<m;i++)drop('tix',e.x,e.y);if(Math.random()<.055)drop('heart',e.x,e.y);if(e.k==='mimic'){for(let i=0;i<4*m;i++)drop('tix',e.x,e.y)}}
function drop(k,x,y,o={}){W.drops.push({k,x,y,z:4,vx:R(-45,45),vy:R(-35,35),vz:R(50,100),t:0,...o})}
function hitP(p,d){p.hp-=d;p.fl=.08;if(p.hp>0)return;rmP(p);if(p.k==='crate'){sfx('crash');shatter('crate',p.x,p.y+7);if(Math.random()<.4)drop('tix',p.x,p.y);if(Math.random()<.05)drop('heart',p.x,p.y)}else if(p.k==='barrel'){shatter('barrel',p.x,p.y+7);setTimeout(()=>{if(W&&W.props&&P)boom(p.x,p.y,34,16,{foe:1})},70);for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(!solid(tg(p.i+a,p.j+b)))burn(p.i+a,p.j+b)}}
function ouch(n=1){if(P.inv>0||P.dash>0||P.dead||GM!=='play'||P.god)return;P.inv=1.25;run.hp-=n;P.sq=.4;sfx('hurt');shake(6);stopT=.09;FX.flash=.35;FX.flashC=RGB(C.r);FX.glitch=Math.max(FX.glitch,.5);spk(P.x,P.y-6,C.r,14,110);shock(P.x,P.y,7);if(ST.h('clock')&&W.kind!=='hotel')P.slowT=2.2;if(run.hp<=0)fallen()}
function dashGo(){if(P.dcd>0||P.dash>0)return;const m=mv();P.da=m.m>.15?Math.atan2(m.y,m.x):Math.atan2(P.ly,P.lx||.01);P.dash=.16;P.dcd=ST.dcd;P.inv=Math.max(P.inv,.22);sfx('dash');P.sq=-.3;for(let i=0;i<6;i++)smoke(P.x,P.y+3,1,'#b7a8c0');
 if(ST.h('rod')){let n=0;for(const e of W.foes)if(!e.boss&&!e.sleep&&dist(e,P)<80&&n++<6){arc(P,e,C.w);const a=ang(e,P),d=Math.max(0,dist(e,P)-22);mvE(e,Math.cos(a)*d*.8,Math.sin(a)*d*.8);e.stun=1.1}}}
function surgeGo(){if(P.sur<100||P.surge>0)return;P.sur=0;P.surge=5;sfx('surge');shake(7);shock(P.x,P.y,16,.8);FX.flash=.5;FX.flashC=RGB(C.y);W.shots=W.shots.filter(s=>{if(s.foe)spk(s.x,s.y,C.y,1);return!s.foe});boom(P.x,P.y,48,14)}
function zone(z){W.zones.push({t:.7,dur:.12,w:7,len:420,va:0,...z,m:z.t||.7})}

/* ---- cellar creatures ---- */
const near=(e,v,dt)=>{if(los(e,P)){const a=ang(e,P);e.fx=Math.cos(a);e.fy=Math.sin(a);mvE(e,e.fx*v*dt,e.fy*v*dt)}else if(W.pf)follow(e,W.pf,v,dt)};
const EN={
nut:{c:.5,hp:5,r:4,u(e,d){near(e,56+Math.sin(e.t*7)*20,d)}},
soot:{c:1,hp:12,r:6,u(e,d){e.h=(e.h||0)-d;if(e.h<=0){e.h=.75;e.z=.01;e.vz=62;e.sq=-.2}if(e.z>0){near(e,74,d);e.z+=e.vz*d;e.vz-=210*d;if(e.z<=0){e.z=0;e.sq=.35;smoke(e.x,e.y+3,1,'#4a3a50')}}}},
snail:{c:1.6,hp:17,r:7,u(e,d){const q=dist(e,P);if(q>105||!los(e,P))near(e,26,d);e.fx=P.x-e.x;e.cd=(e.cd??1.2)-d;if(e.cd<.35)e.sq=.12;if(e.cd<=0){e.cd=1.9;const a=ang(e,P);for(const o of W.st>1?[-.22,0,.22]:[0])foeShot(e.x,e.y-6,a+o,88,{c:C.y});e.sq=-.3}}},
bat:{c:1.2,hp:9,r:5,fly:1,u(e,d){e.z=9+Math.sin(e.t*6)*2;const a=ang(e,P)+Math.sin(e.t*2.2)*1.15;e.fx=Math.cos(a);mvE(e,Math.cos(a)*62*d,Math.sin(a)*62*d)}},
toast:{c:2.6,hp:38,r:9,heavy:1,u(e,d){e.cd=(e.cd??1)-d;if(e.s===1){e.sq=Math.sin(e.t*50)*.12;if(e.cd<=0){e.s=2;e.cd=.75;sfx('dash')}}else if(e.s===2){const h=mvE(e,Math.cos(e.ca)*205*d,Math.sin(e.ca)*205*d);if(Math.random()<.5)smoke(e.x,e.y+4);if(h||e.cd<=0){if(h){shake(4);sfx('crash');shock(e.x,e.y,6);if(W.st>1)fan(e.x,e.y-4,6,70,R(TAU),{c:C.o})}e.s=0;e.cd=R(1,1.6);e.stun=.5}}else{near(e,30,d);if(e.cd<=0&&dist(e,P)<130&&los(e,P)){e.s=1;e.cd=.5;e.ca=ang(e,P)}}}},
spool:{c:1.7,hp:16,r:7,u(e,d){if(e.vx===undefined){const a=R(TAU);e.vx=Math.cos(a);e.vy=Math.sin(a)}const v=88+W.st*8,h=mvE(e,e.vx*v*d,e.vy*v*d);if(h&1)e.vx*=-1;if(h&2)e.vy*=-1;if(h){e.sq=.2;const a=Math.atan2(e.vy,e.vx),t=ang(e,P);const n=a+clamp(adiff(a,t),-.6,.6);if(Math.random()<.5){e.vx=Math.cos(n);e.vy=Math.sin(n)}}e.sp=(e.sp||0)-d;if(e.sp<0){e.sp=.12;bit(e.x,e.y,1,C.c,20,{l:.3,e:1});electrify(e.x,e.y)}}},
monk:{c:2.4,hp:22,r:7,u(e,d){e.cd=(e.cd??1.4)-d;e.fx=P.x-e.x;if(e.cd<.5&&e.cd+d>=.5)sfx('no');if(e.cd<=0){e.cd=2.7;const a=R(TAU);for(let i=0;i<3;i++)zone({k:'c',x:P.x+Math.cos(a+i*2.1)*26*(i?1:0),y:P.y+Math.sin(a+i*2.1)*22*(i?1:0),r:15,t:.85,fire:1});for(let q=0;q<20;q++){const x=e.x+R(-90,90),y=e.y+R(-70,70);if(!blk(x,y,7)&&hyp(x-P.x,y-P.y)>50&&los({x,y},P)){spk(e.x,e.y-8,C.u,10);e.x=x;e.y=y;spk(x,y-8,C.u,10);break}}}}},
mimic:{c:2.5,hp:30,r:8,u(e,d){e.h=(e.h||0)-d;if(e.h<=0){e.h=.6;e.z=.01;e.vz=75}if(e.z>0){near(e,100,d);e.z+=e.vz*d;e.vz-=240*d;if(e.z<=0){e.z=0;e.sq=.3;shake(1)}}}}};
const POOL=[['nut','soot','snail','bat'],['soot','snail','bat','toast','spool'],['snail','bat','toast','spool','monk','nut']];
function spawn(k,x,y,o={}){const d=EN[k],s=[1,1.45,2][W.st-1]||2.2,e={k,x,y,r:d.r,hp:d.hp*s*(W.dark?1.35:1),t:R(9),s:0,fx:1,fy:0,z:0,fl:0,sq:0,slow:0,burn:0,stun:0,born:.55,fly:d.fly,heavy:d.heavy,dk:W.dark,...o};W.foes.push(e);return e}
function pack(rm,b,o={}){const ks=shuffle([...POOL[W.st-1]]).slice(0,3);let n=0;while(b>.4&&n++<16){const k=pick(ks);for(let g=0;g<40;g++){const i=RI(rm.x,rm.x+rm.w-1),j=RI(rm.y,rm.y+rm.h-1);if(!free(i,j)||hyp(i*16-P.x,j*16-P.y)<60)continue;if(k==='nut'){for(let q=0;q<3;q++)spawn('nut',i*16+8+R(-5,5),j*16+8+R(-5,5),o);b-=1.5}else{spawn(k,i*16+8,j*16+8,o);b-=EN[k].c}break}}}

/* ---- cellar level ---- */
function link(a,b){const x1=F(a.x+a.w/2),y1=F(a.y+a.h/2),x2=F(b.x+b.w/2),y2=F(b.y+b.h/2);if(Math.random()<.5){carve(Math.min(x1,x2),y1,Math.abs(x1-x2)+2,2);carve(x2,Math.min(y1,y2),2,Math.abs(y1-y2)+2)}else{carve(x1,Math.min(y1,y2),2,Math.abs(y1-y2)+2);carve(Math.min(x1,x2),y2,Math.abs(x1-x2)+2,2)}}
function mkP(x,y){P={x,y,r:5,vx:0,vy:0,lx:1,ly:0,aim:0,walk:0,inv:.6,dash:0,dcd:0,cd:0,sur:P&&P.sur||0,surge:0,sq:0,t:0,bat:1,stam:1,hide:null,bump:ST.h('bumper'),cand:ST.h('candle'),au:0,trail:[]};cam.x=x-VW/2;cam.y=y-VH/2;stats()}
function genCellar(stage,dk){for(let tr=0;tr<60;tr++){mkW('cellar',60,44,['cellar','cellar2','cellar3'][stage-1]);W.st=stage;W.dark=dk;const rs=W.rooms;for(let q=0;q<400&&rs.length<9;q++){const w=RI(10,14),h=RI(7,10),x=RI(3,W.w-w-3),y=RI(4,W.h-h-3);if(rs.every(r=>x>r.x+r.w+2||x+w+2<r.x||y>r.y+r.h+3||y+h+3<r.y))rs.push({x,y,w,h})}if(rs.length<8)continue;
 for(const r of rs)carve(r.x,r.y,r.w,r.h);const inn=[rs[0]],out=rs.slice(1),dc=(a,b)=>hyp(a.x+a.w/2-b.x-b.w/2,a.y+a.h/2-b.y-b.h/2);while(out.length){let b=null;for(const a of inn)for(const c of out){const d=dc(a,c);if(!b||d<b.d)b={d,a,c}}link(b.a,b.c);inn.push(b.c);out.splice(out.indexOf(b.c),1)}for(let q=0;q<2;q++){const a=pick(rs),b=rs.filter(r=>r!==a).sort((x,y)=>dc(a,x)-dc(a,y))[1];link(a,b)}
 const st=rs[0];mkP((st.x+st.w/2)*16,(st.y+st.h/2)*16);const f=field(P.x,P.y),fd=r=>f[ix(F(r.x+r.w/2),F(r.y+r.h/2))];if(rs.some(r=>fd(r)>900))continue;const ord=rs.slice(1).sort((a,b)=>fd(b)-fd(a));st.k='start';ord[0].k='lift';const rest=shuffle(ord.slice(1));rest.forEach((r,i)=>r.k=i<3?'gen':i===3?'loot':'den');break}
 for(const r of W.rooms){const cx=F(r.x+r.w/2),cy=F(r.y+r.h/2);r.cx=cx;r.cy=cy;const wl=[];for(let i=r.x+1;i<r.x+r.w-1;i++)if(tg(i,r.y-1)===1)wl.push(i);shuffle(wl).slice(0,2).forEach(i=>prop('torch',i,r.y-1,{lit:r.k==='start'||Math.random()<.4}));
  if(r.k==='gen')prop('gen',cx,cy,{sol:1,rm:r,use:genUse,lab:'Crank'});if(r.k==='lift')prop('lift',cx,r.y,{sol:1,cells:[[cx,r.y]],use:liftUse,lab:'Lift'});
  if(r.k==='loot'){const a=rollItem(),b=rollItem([a]),g=dk?0:1;prop('ped',cx-2,cy,{sol:1,item:a,grp:g,use:pedUse,lab:'Take'});if(b)prop('ped',cx+2,cy,{sol:1,item:b,grp:g,use:pedUse,lab:'Take'});prop('ped',cx,cy+2,{sol:1,wep:pick(Object.keys(WEP).filter(k=>k!==run.wep)),use:pedUse,lab:'Swap'})}
  if(r.k!=='start')for(let q=0;q<RI(4,8);q++){const i=RI(r.x+1,r.x+r.w-2),j=RI(r.y+1,r.y+r.h-2);let c=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(tg(i+a,j+b))c++;if(c||hyp(i-cx,j-cy)<2.5)continue;const z=Math.random();if(z<.22)prop('barrel',i,j,{sol:1,hp:4});else if(z<.3&&r.k!=='loot')spawn('mimic',i*16+8,j*16+8,{sleep:1,born:0});else prop('crate',i,j,{sol:1,hp:5})}
  if(Math.random()<.6){const v=Math.random()<.55?1:2;let i=RI(r.x+1,r.x+r.w-2),j=RI(r.y+1,r.y+r.h-2);for(let q=0;q<RI(8,18);q++){if(!tg(i,j)||tg(i,j)===2)W.ov[ix(i,j)]=v;i=clamp(i+RI(-1,1),r.x,r.x+r.w-1);j=clamp(j+RI(-1,1),r.y,r.y+r.h-1)}}
  if(r.k==='den'||r.k==='loot')pack(r,3+stage*1.6+(dk?1.5:0),{sleep:1,born:0});if(r.k==='lift')pack(r,3+stage,{sleep:1,born:0})}
 for(const p of shuffle([...W.rooms])){let ok=0;for(let q=0;q<20&&!ok;q++){const j=RI(p.y+2,p.y+p.h-4),s=Math.random()<.5?-1:1,x=s<0?p.x-1:p.x+p.w;let cl=1;for(let b=-1;b<=3;b++)for(let a=0;a<5;a++)if(tg(x+s*a,j+b)!==1)cl=0;if(!cl||x+s*4<2||x+s*4>W.w-3)continue;carve(Math.min(x+s,x+s*3),j,3,2);W.g[ix(x,j)]=4;W.g[ix(x,j+1)]=4;ok=1;const X=(x+s*2)*16+8,Y=j*16+14;if(S.cnt.marbles<3)drop('marble',X,Y,{vx:0,vy:0});for(let c=0;c<7;c++)drop('tix',X,Y,{vx:R(-9,9),vy:R(-9,9)})}if(ok)break}
 W.need=3;W.done=0;W.amb=dk?[.17,.11,.27]:[.5,.42,.56];FX.gray0=FX.gray1=.7;repaint();setSong('cellar')}
function genUse(p){if(p.on||W.arena)return;W.arena={p,wave:W.st>1||W.dark?3:2,b:[]};const r=p.rm;for(let i=r.x-1;i<=r.x+r.w;i++)for(let j=r.y-1;j<=r.y+r.h;j++)if((i<r.x||j<r.y||i>=r.x+r.w||j>=r.y+r.h)&&!tg(i,j)){W.g[ix(i,j)]=3;W.arena.b.push([i,j])}W.foes=W.foes.filter(e=>{const i=e.x/16,j=e.y/16;return!(i>=r.x&&j>=r.y&&i<r.x+r.w&&j<r.y+r.h&&e.sleep&&e.k!=='mimic')});sfx('boss');shake(5);note('Hold on','Keep the generator safe while it starts',null);nextWave()}
function nextWave(){const a=W.arena;a.wave--;a.n=0;pack(a.p.rm,3.2+W.st*1.7+(W.dark?1.5:0),{ar:1})}
function arenaTick(){const a=W.arena;if(!a||W.foes.some(e=>e.ar))return;if(a.wave>0){nextWave();return}for(const[i,j]of a.b)W.g[ix(i,j)]=0;W.arena=null;W.done++;S.cnt.gens++;const p=a.p;p.on=1;p.lab='';p.use=null;for(const t of W.props)if(t.k==='torch'&&t.i>=p.rm.x&&t.i<p.rm.x+p.rm.w&&Math.abs(t.j-p.rm.y)<2)t.lit=1;powerWave(p.x,p.y,.75*(1-W.done/W.need));W.amb=W.amb.map(v=>v+.09);W.shots=W.shots.filter(s=>!s.foe);for(let i=0;i<4;i++)drop('tix',p.x,p.y+12);if(Math.random()<.65)drop('heart',p.x,p.y+12);note(W.done>=W.need?'All power on':'Generator '+W.done+' of '+W.need,W.done>=W.need?'The lift is working. Find it.':'The colors are coming back',null)}
function powerWave(x,y,to){FX.wave=[x,y,2];FX.gray1=to;sfx('power');shock(x,y,14,.9);shake(4);FX.flash=.35;FX.flashC=RGB(C.y);spk(x,y-8,C.y,30,140)}
function liftUse(p){if(W.done<W.need){sfx('no');say(P.x,P.y-20,W.kind==='hotel'?'Needs '+(W.need-W.done)+' more fuses':'Needs '+(W.need-W.done)+' more generators',C.y);return}if(W.kind==='hotel')stageDone('hot');else trans(()=>genBoss(W.st-1,W.dark))}
function pedUse(p){if(p.item){give(p.item);if(p.grp)for(const q of W.props)if(q.k==='ped'&&q.grp&&q!==p)q.item=null;p.item=null;p.use=null}else if(p.wep){const o=run.wep;run.wep=p.wep;p.wep=o;sfx('item');note(WEP[run.wep].n,WEP[run.wep].d,'i_'+run.wep)}spk(p.x,p.y-10,C.y,14);if(!p.wep&&!p.item)p.use=null}

/* ---- hotel ---- */
function genHotel(stage,dk){mkW('hotel',56,39,['hotel','hotel2','hotel3'][stage-1]);W.st=stage;W.dark=dk;const R4=[];for(let c=0;c<=4;c++)carve(2+c*13,3,2,35);for(let r=0;r<=3;r++)carve(2,3+r*11,54,2);
 for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=5+c*13,y=7+r*11,rm={x,y,w:9,h:6,c,r,cx:x+4,cy:y+3};carve(x,y,9,6);const d=RI(1,6);carve(x+d,y+6,2,1);if(Math.random()<.6)carve(x+RI(1,6),y-2,2,2);if(Math.random()<.4){const s=Math.random()<.5;carve(s?x-1:x+9,y+RI(2,3),1,2)}R4.push(rm)}
 W.rooms=R4;const wallI=(rm,k,o)=>{for(let q=0;q<30;q++){const top=Math.random()<.7,i=RI(rm.x,rm.x+8),j=top?rm.y:rm.y+RI(1,4),ed=top||i===rm.x||i===rm.x+8;if(!ed||tg(i,j)||(top&&tg(i,j-1)!==1))continue;let c=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(tg(i+a,j+b)===0&&(i+a<rm.x||i+a>rm.x+8||j+b<rm.y||j+b>rm.y+5))c=1;if(c)continue;W.g[ix(i,j)]=2;const f=field((rm.cx)*16+8,(rm.cy)*16+8),bad=[[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>f[ix(i+a,j+b)]>900);if(bad){W.g[ix(i,j)]=0;continue}return prop(k,i,j,{sol:1,...o})}};
 for(const rm of R4){if(Math.random()<.85)wallI(rm,'ward',{use:hideUse,lab:'Hide',hide:1});if(Math.random()<.7)wallI(rm,'bed');if(Math.random()<.6)wallI(rm,'table');if(Math.random()<.5)wallI(rm,'plant');if(Math.random()<.65)prop('lamp',rm.x+RI(1,7),rm.y-1,{fk:Math.random()<.5})}
 for(let q=0;q<5;q++){const i=2+RI(0,4)*13;prop('lamp',i+RI(4,9),RI(0,3)*11+2,{fk:Math.random()<.5})}W.props=W.props.filter(p=>p.k!=='lamp'||tg(p.i,p.j)===1);
 mkP(3*16,4*16+4);prop('lift',2,3,{sol:1,use:liftUse,lab:'Lift'});W.need=2+stage;W.done=0;const f=field(P.x,P.y),rr=shuffle(R4.filter(r=>r.c+r.r>0)).sort((a,b)=>(b.c+b.r*1.2>2?1:0)-(a.c+a.r*1.2>2?1:0));
 const spot=rm=>{for(let q=0;q<80;q++){const i=RI(rm.x,rm.x+8),j=RI(rm.y,rm.y+5);if(!tg(i,j)&&f[ix(i,j)]<900&&!W.drops.some(d=>F(d.x/16)===i&&F(d.y/16)===j))return[i*16+8,j*16+8]}return[rm.cx*16+8,rm.cy*16+8]};
 rr.slice(0,W.need).forEach(r=>{const[a,b]=spot(r);drop('fuse',a,b,{vx:0,vy:0,vz:0,z:0})});rr.slice(W.need,W.need+(dk?3:4)).forEach(r=>{const[a,b]=spot(r);drop('batt',a,b,{vx:0,vy:0,vz:0,z:0})});for(let q=0;q<(dk?26:15);q++){const[a,b]=spot(pick(R4));drop('tix',a,b,{vx:0,vy:0,vz:0,z:0})}
 if(S.cnt.marbles<3){const[a,b]=spot(rr[rr.length-1]);drop('marble',a,b,{vx:0,vy:0,vz:0,z:0})}{const r=pick(rr.slice(2)),[a,b]=spot(r);const p=prop('ped',F(a/16),F(b/16),{item:rollItem(),use:pedUse,lab:'Take'});if(dk){const[c,d]=spot(pick(rr));prop('ped',F(c/16),F(d/16),{item:rollItem([p.item]),use:pedUse,lab:'Take'})}}
 const far=R4[R4.length-1],bh=(x,y,w)=>W.foes.push({k:'bell',bell:1,x,y,r:6,s:'sleep',w,t:0,fx:1,fy:0,sus:0,rg:0,z:0,fl:0,sq:0,stun:0});bh(far.cx*16+8,far.cy*16+8,(ST.h('clock')?32:10)-(stage*2));if(dk||stage===3){const o=R4[3];bh(o.cx*16+8,o.cy*16+8,ST.h('clock')?45:24)}
 for(let q=0;q<[0,3,5][stage-1]+(dk?2:0);q++){const[a,b]=spot(pick(rr));W.foes.push({k:'case',lug:1,x:a,y:b,r:5,s:0,t:R(9),z:0,fl:0,sq:0,stun:0,fx:1})}
 W.amb=dk?[.035,.03,.07]:[.07,.06,.12];FX.gray0=FX.gray1=.25;FX.noise=.05;P.bat=1;repaint();setSong('hotel')}
function hideUse(p){if(P.hide){P.hide=null;P.x=p.ox;P.y=p.oy;sfx('door');return}const pu=W.foes.find(e=>e.bell&&e.s==='chase'&&dist(e,P)<46&&los(e,P));p.ox=P.x;p.oy=P.y;P.hide=p;P.x=p.x;P.y=p.y+4;P.vx=P.vy=0;sfx('door');p.sq=.3;if(pu)pu.saw=p}
function noise(x,y,r){for(const e of W.foes)if(e.bell&&e.s!=='sleep'&&e.s!=='stun'){const d=hyp(e.x-x,e.y-y);if(d<r&&e.s!=='chase'){e.tx=x;e.ty=y;e.f=null;if(e.s!=='hunt'){e.s='hunt';e.lk=2.2;sfx('bell',.7);e.ring=.6}}}}
function flashGo(){if(P.hide||P.fcd>0)return;const c=ST.h('dart')?.14:.24;if(P.bat<c){sfx('no');say(P.x,P.y-20,'Battery too low',C.y);return}P.bat-=c;P.fcd=.6;P.fls=.25;sfx('flash');FX.flash=.45;FX.flashC=[1,1,.95];shock(P.x+Math.cos(P.aim)*20,P.y+Math.sin(P.aim)*20,8,.4);for(const e of W.foes){if(dist(e,P)<115&&Math.abs(adiff(P.aim,ang(P,e)))<.75&&los(P,e)&&e.s!=='sleep'){e.stun=(e.lug?4:2.6)*(ST.h('wire')?2:1);if(e.bell){e.s='stun';sfx('bell',.8)}}}}
function lit(e){return!P.hide&&P.bat>0&&dist(e,P)<112&&Math.abs(adiff(P.aim,ang(P,e)))<.52&&los(P,e)}
function caught(e){if(P.inv>0||P.dead)return;if(P.bump){P.bump=0;shock(P.x,P.y,14);sfx('surge');note('Bumper used','Boing!','i_bumper');P.inv=1.5;away(e);return}if(P.cand){P.cand=0;note('Candle used','You got away with it','i_candle');P.inv=1.5;away(e);return}
 P.hide=null;scare={t:1.05};sfx('scare');P.inv=0;const n=2;away(e);ouch(n);P.inv=3}
function away(e){let b=null,bd=0;for(const r of W.rooms){const d=hyp(r.cx*16-P.x,r.cy*16-P.y);if(d>bd){bd=d;b=r}}e.x=b.cx*16+8;e.y=b.cy*16+8;mvE(e,0,0);e.s='patrol';e.f=null;e.wt=2}
let scare=null;
function bellU(e,d){const st=W.st,dk=W.dark,pd=dist(e,P);e.t+=d;e.rg-=d;e.ring=Math.max(0,(e.ring||0)-d);const vq=clamp(1-pd/300,0,1);
 if(e.s==='sleep'){e.w-=d;if(e.w<=0){e.s='patrol';sfx('bell',1);e.ring=1;note('Ding...','The Bellhop is awake. It can hear you run.',null)}return}
 if(e.s==='stun'){e.stun-=d;e.sq=Math.sin(e.t*30)*.05;if(e.stun<=0){e.s='hunt';e.tx=P.x;e.ty=P.y;e.f=null;e.lk=2}return}
 const L=lit(e),sl=L?(ST.h('cone')?.3:.62):1,see=!P.hide&&pd<(dk?92:74)&&los(e,P)&&(pd<26||P.loud>.3||P.bat>0&&pd<52||e.s==='chase');
 if(see){if(e.s!=='chase'){sfx('bell',1);sfx('boss');e.ring=1;FX.glitch=.35;shake(3);if(ST.h('balloon')&&!W.pop){W.pop=1;const r=W.rooms.reduce((a,b)=>hyp(b.cx*16-P.x,b.cy*16-P.y)>hyp(a.cx*16-P.x,a.cy*16-P.y)?b:a);e.lure=1.6;e.lx=r.cx*16;e.ly=r.cy*16;note('Pop!','The balloon went off across the hotel','i_balloon')}}e.s='chase';e.lost=1.6;e.tx=P.x;e.ty=P.y}
 if(e.lure>0){e.lure-=d;if(e.lure<=0){e.s='hunt';e.tx=e.lx;e.ty=e.ly;e.f=null;e.lk=3;P.inv=Math.max(P.inv,1)}}
 if(e.s==='chase'){e.fT=(e.fT||0)-d;if(e.fT<=0){e.fT=.18;e.f=field(e.tx,e.ty)}const v=(64+st*5+(dk?6:0))*sl;if(pd<40&&los(e,P)&&!P.hide){const a=ang(e,P);e.fx=Math.cos(a);e.fy=Math.sin(a);mvE(e,e.fx*v*d,e.fy*v*d)}else follow(e,e.f,v,d);if(!see){e.lost-=d;if(e.saw&&P.hide===e.saw){if(pd<24){e.saw=null;caught(e);return}}else if(e.lost<=0){e.s='hunt';e.f=null;e.lk=2.5}}if(e.rg<=0){e.rg=.55;sfx('bell',.25+vq*.6);e.ring=.5}}
 else if(e.s==='hunt'){if(!e.f)e.f=field(e.tx,e.ty);if(follow(e,e.f,(46+st*4)*sl,d)){e.lk-=d;e.fx=Math.cos(e.t*3);e.fy=Math.sin(e.t*3);if(e.lk<=0){e.s='patrol';e.f=null}}if(e.rg<=0){e.rg=1.1;sfx('bell',vq*.6);e.ring=.4}}
 else{e.wt=(e.wt||0)-d;if(e.wt<=0){if(!e.f){const rs=[...W.rooms].sort((a,b)=>hyp(a.cx*16-P.x,a.cy*16-P.y)-hyp(b.cx*16-P.x,b.cy*16-P.y));const r=Math.random()<.55?rs[RI(0,4)]:pick(rs);e.f=field(r.cx*16+8,r.cy*16+8)}if(follow(e,e.f,(32+st*3)*sl,d)){e.f=null;e.wt=R(.8,2)}}if(e.rg<=0){e.rg=2.4;sfx('bell',vq*.45);e.ring=.4}}
 if(pd<11&&!P.hide&&e.s!=='stun'&&!e.lure)caught(e)}
function lugU(e,d){e.t+=d;e.fl-=d;if(e.stun>0){e.stun-=d;return}const pd=dist(e,P);if(P.hide||pd>105){e.on=0;return}if(lit(e)){e.on=0;return}if(!los(e,P)&&!e.on)return;e.on=1;const a=ang(e,P);e.fx=Math.cos(a);e.h=(e.h||0)-d;if(e.h<=0){e.h=.32;e.z=.01;e.vz=45;sfx('step',.8)}if(e.z>0){e.z+=e.vz*d;e.vz-=260*d;if(e.z<=0)e.z=0;mvE(e,e.fx*(62+W.st*6)*d,Math.sin(a)*(62+W.st*6)*d)}if(pd<12){if(ST.h('popcorn')){e.stun=6;say(e.x,e.y-14,'munch munch',C.y);return}sfx('crash');noise(P.x,P.y,190);ouch(1);e.stun=5}}

/* ---- bosses ---- */
const BD=[{n:'Old Boiler',d:'Never been switched off. Never been thanked.',hp:430,r:19,c:C.o},{n:'The Coil Queen',d:'Ninety meters of bad temper',hp:640,r:10,c:C.m},{n:'Grindle',d:'It fixes things. Into smaller things.',hp:950,r:16,c:C.y},{n:'The Breaker',d:'The one who turned the lights off',hp:1500,r:24,c:C.u}];
function genBoss(i,dk){mkW('boss',28,18,i===3?'base':['cellar','cellar2','cellar3'][i]);W.st=i===3?3:i+1;W.dark=dk;carve(2,3,24,13);const s=P&&P.sur;mkP(14*16,14*16);P.sur=s||0;for(const x of[5,10,17,22])prop('torch',x,2,{lit:1});if(i<3)for(const[a,b]of[[5,6],[22,6],[5,12],[22,12]])prop(i===0?'barrel':'crate',a,b,{sol:1,hp:i===0?4:6});if(i===1)for(let q=0;q<4;q++){let a=RI(4,23),b=RI(5,14);for(let z=0;z<12;z++){W.ov[ix(a,b)]=1;a=clamp(a+RI(-1,1),3,24);b=clamp(b+RI(-1,1),4,14)}}
 const b=BD[i],e={k:'boss',boss:1,bi:i,x:14*16,y:6*16,r:b.r,hp:b.hp*(dk?1.3:1),t:0,s:0,p:-1,pt:.3,n:0,ev:0,z:0,fl:0,sq:0,slow:0,burn:0,stun:0,born:1.8,fx:0,fy:1,vx:1,vy:.6,fly:1};e.max=e.hp;if(i===1){e.tr=[];for(let q=0;q<90;q++)e.tr.push([e.x,e.y])}if(i===3)e.hd=[{x:e.x-60,y:e.y+20,s:0},{x:e.x+60,y:e.y+20,s:0}];W.foes=[e];W.boss=e;W.amb=dk?[.36,.27,.48]:[.58,.5,.62];FX.gray0=FX.gray1=0;repaint();setSong('boss');note(b.n,b.d,null,3);sfx('boss')}
const PH=e=>e.hp<e.max*.36?2:e.hp<e.max*.7?1:0;
function ev(e,s,d){e.ev+=d;if(e.ev>=s){e.ev-=s;return 1}}
function nx(e,l){let p;do p=RI(0,l.length-1);while(l.length>1&&p===e.p);e.p=p;e.pt=l[p];e.n=0;e.ev=0}
const adds=(k,n)=>{for(let i=0;i<n&&W.foes.length<7;i++)spawn(k,R(60,W.w*16-60),R(70,W.h*16-60))};
const BU=[
(e,d,ph)=>{if(e.pt<=0)nx(e,[2.8,2.4,2.6,2]);if(e.p===0){const a=ang(e,P);mvE(e,Math.cos(a)*(24+ph*8)*d,Math.sin(a)*(24+ph*8)*d);if(ev(e,.62-ph*.1,d)){e.sq=.15;for(let i=0;i<1+ph;i++)zone({k:'c',x:P.x+R(-24,24)*(i?2:1),y:P.y+R(-20,20)*(i?2:1),r:14,t:.9,fire:1,lob:[e.x,e.y-24]})}}
 else if(e.p===1){if(ev(e,.55-ph*.07,d)){e.sq=-.2;e.n++;fan(e.x,e.y-8,8+ph*2,72,e.n*.25,{c:C.o})}}
 else if(e.p===2){if(!e.n){e.n=1;e.ca=ang(e,P);e.jt=0}e.jt+=d;const j=e.jt%1.25;if(j<.45){e.sq=.2;e.ca=ang(e,P)}else if(j<.95){e.z=Math.sin((j-.45)/.5*Math.PI)*34;mvE(e,Math.cos(e.ca)*125*d,Math.sin(e.ca)*125*d);e.ld=1}else{e.z=0;if(e.ld){e.ld=0;e.sq=.35;shake(7);shock(e.x,e.y,14);sfx('boom');fan(e.x,e.y,10+ph*2,80,R(TAU),{c:C.o});for(let q=0;q<2;q++){const i=F(e.x/16)+RI(-3,3),k=F(e.y/16)+RI(-2,2);if(!tg(i,k)){W.ov[ix(i,k)]=2;if(!tg(i+1,k))W.ov[ix(i+1,k)]=2}}}}}
 else if(!e.n){e.n=1;adds('soot',2+ph)}if(e.p!==2)e.z*=.9;if(Math.random()<.2)smoke(e.x+8,e.y-34,1,'#5a4a5a')},
(e,d,ph)=>{if(e.pt<=0)nx(e,[4,2.6,2.4]);const v=(e.p===2?150:86)+ph*16;let a=Math.atan2(e.vy,e.vx),t=e.p===1?Math.atan2(9*16-e.y,14*16-e.x)+1.2:ang(e,P)+Math.sin(e.t*2.6)*.8;a+=clamp(adiff(a,t),-d*(e.p===2?1.1:2.5),d*(e.p===2?1.1:2.5));e.vx=Math.cos(a);e.vy=Math.sin(a);const h=mvE(e,e.vx*v*d,e.vy*v*d);if(h&1)e.vx*=-1;if(h&2)e.vy*=-1;e.tr.unshift([e.x,e.y]);e.tr.length=90;electrify(e.x,e.y);
 if(e.p===1&&ev(e,.17-ph*.02,d)){e.n++;const s=e.tr[(e.n*9)%81];foeShot(s[0],s[1]-3,e.n*.7,68,{c:C.m})}if(e.p===0&&ev(e,1-ph*.15,d)){const q=ang(e,P);for(const o of[-.25,0,.25])foeShot(e.x,e.y-4,q+o,92,{c:C.m})}if(e.p===2&&!e.n){e.n=1;sfx('dash');if(ph)adds('spool',1)}},
(e,d,ph)=>{if(e.pt<=0)nx(e,[3,2.8,2.8]);e.sw=(e.sw||0)+d*(2.2+ph*.5);const rad=26+Math.sin(e.t*1.6)*(12+ph*5)+ph*4;e.saws=[0,1,2].slice(0,2+(ph>0)).map(i=>({x:e.x+Math.cos(e.sw+i*TAU/(2+(ph>0)))*rad,y:e.y+Math.sin(e.sw+i*TAU/(2+(ph>0)))*rad*.85}));for(const s of e.saws){if(hyp(s.x-P.x,s.y-P.y)<11)ouch();if(Math.random()<.2)spk(s.x,s.y,C.y,1,50)}
 if(e.p===0){const v=165+ph*25;if(!e.n){e.n=1;const a=ang(e,P);e.vx=Math.cos(a);e.vy=Math.sin(a);e.w8=.5}if(e.w8>0){e.w8-=d;e.sq=Math.sin(e.t*50)*.1}else{const h=mvE(e,e.vx*v*d,e.vy*v*d);if(h){shake(4);sfx('crash');shock(e.x,e.y,8);fan(e.x,e.y,5+ph,70,R(TAU),{c:C.s});const a=ang(e,P);e.vx=Math.cos(a);e.vy=Math.sin(a);e.w8=.3-ph*.07}}}
 else if(e.p===1){const a=ang(e,P);mvE(e,Math.cos(a)*30*d,Math.sin(a)*30*d);if(ev(e,.34-ph*.05,d))zone({k:'c',x:clamp(P.x+R(-45,45),40,W.w*16-40),y:clamp(P.y+R(-40,40),56,W.h*16-36),r:15,t:.8,screw:1})}
 else{if(ev(e,.1,d)){e.n++;foeShot(e.x,e.y-6,e.n*.43,82,{c:C.y});if(ph)foeShot(e.x,e.y-6,e.n*.43+Math.PI,82,{c:C.y})}}},
(e,d,ph)=>{const hs=e.hd;if(ph!==e.ph){const f=e.ph;e.ph=ph;if(f!==undefined&&ph>0){e.inv=1;e.p=9;W.shots=[];W.zones=[];FX.glitch=1;shake(10);sfx('surge');note('Lights out','Grab 3 fuses in the dark to break the shield',null,3);W.amb=[.03,.02,.07];W.need3=3;for(const p of W.props)if(p.k==='torch')p.lit=0;const c=shuffle([[4,5],[23,5],[4,14],[23,14],[14,14]]);for(let i=0;i<3;i++)drop('fuse',c[i][0]*16+8,c[i][1]*16+8,{vx:0,vy:0,vz:0,z:0})}}
 e.x+=(14*16+Math.sin(e.t*.7)*40-e.x)*d;e.y+=(6.5*16+Math.sin(e.t*1.1)*8-e.y)*d;
 hs.forEach((h,i)=>{h.t=(h.t||0)+d;const sd=i?1:-1;if(h.s===0){const hx=e.x+sd*(52+Math.sin(e.t*2+i)*6),hy=e.y+22+Math.sin(e.t*3+i*2)*6;h.x+=(hx-h.x)*d*4;h.y+=(hy-h.y)*d*4;h.z=6;if(h.t>(2.5-ph*.4)*(e.inv?.6:1)+i*.7){h.s=1;h.t=0}}else if(h.s===1){h.z=30;h.x+=(P.x-h.x)*d*5;h.y+=(P.y-h.y)*d*5;if(h.t>.75){h.s=2;h.t=0}}else if(h.s===2){if(h.t>.22){h.z=Math.max(0,h.z-420*d);if(!h.z&&!h.hit){h.hit=1;shake(6);shock(h.x,h.y,11);sfx('boom');if(hyp(h.x-P.x,h.y-P.y)<18)ouch();if(!e.inv)fan(h.x,h.y,7+ph,70,R(TAU),{c:C.u})}}if(h.t>.9){h.s=0;h.t=0;h.hit=0}}});
 if(e.inv)return;if(e.down>0){e.down-=d;e.sq=Math.sin(e.t*20)*.05;return}if(e.pt<=0)nx(e,[2.8,3,2.6,2.4]);
 if(e.p===0){if(ev(e,.62-ph*.08,d)){e.n++;fan(e.x,e.y,11+ph*2,74,e.n*.3,{c:C.p})}}else if(e.p===1){if(!e.n){e.n=1;const a=ang(e,P)+.7,c=3;for(let i=0;i<c;i++)zone({k:'b',x:e.x,y:e.y,a:a+i*TAU/c,t:.9,dur:1.9,va:.5+ph*.1,own:e})}}else if(e.p===2){if(ev(e,.11,d)){e.n++;foeShot(e.x,e.y,Math.PI/2+Math.sin(e.n*.32)*1.3,92,{c:C.c})}}else if(!e.n){e.n=1;adds(pick(['bat','spool','monk']),2+ph)}}];
function bossDead(e){shatter('gen',e.x,e.y,undefined,80,2.4);shatter('barrel',e.x,e.y,undefined,80,2.4);for(let i=0;i<6;i++)setTimeout(()=>{if(W&&W.boss===e){shock(e.x+R(-20,20),e.y+R(-20,10),12);spk(e.x+R(-20,20),e.y-R(20),pick([C.y,C.o,C.w]),18,150);sfx('boom');shake(6)}},i*130);for(const f of[...W.foes]){f.hp=0;f.born=0;f.sleep=0;kill(f)}W.shots=[];W.zones=[];W.fires={};FX.glitch=1;P.surge=0;for(let i=0;i<(W.dark?26:14);i++)drop('tix',e.x+R(-20,20),e.y+R(-10,20));drop('heart',e.x,e.y);drop('heart',e.x,e.y);W.won=2.6;W.amb=[.55,.48,.55]}

/* ---- main world update ---- */
function upd(dt){tm+=dt;W.t+=dt;if(P.dead)return;P.t+=dt;const slow=P.surge>0?.5:P.slowT>0?.5:1,ed=dt*slow,H=W.kind==='hotel',hubb=W.kind==='hub';
 for(const k of['inv','dcd','cd','dash','surge','slowT','fcd','fls','kick'])P[k]=Math.max(0,(P[k]||0)-dt);P.sq*=1-dt*9;FX.surge+=((P.surge>0?1:0)-FX.surge)*dt*8;
 const m=mv(),a=am();
 // move
 if(P.hide){P.loud=0;P.bat=P.bat}else if(P.dash>0){mvE(P,Math.cos(P.da)*300*dt,Math.sin(P.da)*300*dt);P.trail.push([P.x,P.y,.22]);for(let q=0;q<3;q++){const i=F((P.x+Math.cos(P.da)*9)/16),j=F((P.y+Math.sin(P.da)*9)/16);if(tg(i,j)===4)openSec(i,j)}for(const p of[...W.props])if(p.k==='crate'&&dist(p,P)<15)hitP(p,9);if(ST.h('mirror'))for(const s of W.shots)if(s.foe&&dist(s,P)<20){s.foe=0;s.vx*=-2.2;s.vy*=-2.2;s.dmg=6;s.l=.8;s.hit=[];s.b=0;s.p=0;s.c=C.w}}
 else{let v=hubb?88:ST.move*(P.surge>0?1.15:1);if(H){const sp=m.m>.72&&P.stam>0&&!P.tired;v=sp?88*(ST.h('skates')?1.25:1):46;if(m.m>.72&&sp)P.stam=Math.max(0,P.stam-dt/(ST.h('soda')?6:3.2));else P.stam=Math.min(1,P.stam+dt/(m.m>.1?5:3));if(P.stam<=0)P.tired=1;if(P.stam>.35)P.tired=0;P.loud=sp?(ST.h('skates')?1.3:1)*(ST.h('slippers')?.5:1):m.m>.1?.12:0;P.nt=(P.nt||0)-dt;if(sp&&P.nt<=0){P.nt=.3;sfx('step');const r=125*P.loud;noise(P.x,P.y,r);FXP.push({k:'n',x:P.x,y:P.y+3,z:0,vx:0,vy:0,vz:0,c:C.w,l:.35,m:.35,r:r*.3})}}
  const q=m.m>.05?1/m.m:0;P.vx+=(m.x*q*v*Math.min(1,m.m*1.6)-P.vx)*Math.min(1,dt*14);P.vy+=(m.y*q*v*Math.min(1,m.m*1.6)-P.vy)*Math.min(1,dt*14);if(m.m<.05){P.vx*=1-dt*8;P.vy*=1-dt*8}mvE(P,P.vx*dt,P.vy*dt);if(m.m>.08){P.walk+=dt*v*.16;const s=F(P.walk/Math.PI);if(s!==P.ws){P.ws=s;if(!H)smoke(P.x,P.y+3,1,'rgba(180,165,190,.5)')}}else P.walk=0}
 for(const t of P.trail)t[2]-=dt;P.trail=P.trail.filter(t=>t[2]>0);
 // aim
 let sh=0;if(a.m>.25){P.aim=Math.atan2(a.y,a.x);sh=1;if(!H&&!hubb){let b=null,bd=.17;for(const e of W.foes)if(!e.sleep&&dist(e,P)<170){const q=Math.abs(adiff(P.aim,ang(P,e)));if(q<bd){bd=q;b=e}}if(b)P.aim+=adiff(P.aim,ang(P,b))*.6}}
 else if(S.set.auto&&!H&&!hubb){let b=null,bd=150;for(const e of W.foes)if(!e.sleep&&!e.inv&&e.born<=0){const d=dist(e,P)+(los(P,e)?0:200);if(d<bd){bd=d;b=e}}if(b){P.aim=ang(P,b);sh=1}else if(m.m>.1)P.aim=Math.atan2(m.y,m.x)}else if(m.m>.1){P.aim+=adiff(P.aim,Math.atan2(m.y,m.x))*Math.min(1,dt*9)}
 P.lx+=(Math.cos(P.aim)-P.lx)*dt*12;P.ly+=(Math.sin(P.aim)-P.ly)*dt*12;
 if(sh&&!H&&!hubb&&P.cd<=0&&P.dash<=0){P.cd=1/(WEP[run.wep].rate*ST.rate*(P.surge>0?1.6:1));fire()}
 if((W.pft=(W.pft||0)-dt)<=0&&!hubb&&!H){W.pft=.25;W.pf=field(P.x,P.y,26)}
 // flashlight
 if(H&&!P.hide){P.bat=Math.max(0,P.bat-dt/(ST.h('battery')?150:80));if(ST.h('tape')&&(P.tp=(P.tp??14)-dt)<=0){P.tp=20;const r=pick(W.rooms);noise(r.cx*16,r.cy*16,9999)}}
 // floor effects
 const pk=ix(F(P.x/16),F((P.y+2)/16));if(W.fires[pk]&&P.dash<=0)ouch();
 for(const k in W.el){W.el[k]-=dt;if(W.el[k]<=0)delete W.el[k]}
 for(const k in W.fires){const f=W.fires[k];f.t-=ed;f.s-=ed;if(f.s<=0&&f.oil){f.s=9;for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])if(W.ov[ix(f.i+x,f.j+y)]===2)burn(f.i+x,f.j+y)}if(Math.random()<.25)FXP.push({x:f.i*16+R(2,14),y:f.j*16+R(4,15),z:R(4),vx:0,vy:0,vz:28,c:pick([C.o,C.y,C.r]),l:R(.2,.5),m:.5,k:'f',e:1});if(f.t<=0){delete W.fires[k];for(let q=0;q<14;q++)stamp(f.i*16+R(16),f.j*16+R(16),2,1,'rgba(8,3,10,.5)')}}
 // orbit
 if(ST.h('disco')&&!H&&!hubb)for(let i=0;i<2;i++){const o=orb(i);for(const e of W.foes)if(dist(o,e)<e.r+5&&!(e.om>tm)&&!e.sleep){e.om=tm+.3;hurt(e,4,P.t);spk(o.x,o.y,C.p,4)}for(const s of W.shots)if(s.foe&&dist(s,o)<7){s.l=0;spk(s.x,s.y,C.p,3)}}
 // creatures
 for(const e of[...W.foes]){if(e.dead)continue;if(e.bell){bellU(e,dt);continue}if(e.lug){lugU(e,dt);continue}if(e.born>0){e.born-=dt;continue}
  if(e.sleep){if((dist(e,P)<(e.k==='mimic'?26:125)&&los(e,P))){if(e.k==='mimic'){e.sq=.3;sfx('no')}e.sleep=0;if(e.k!=='mimic')for(const f of W.foes)if(f.sleep&&f.k!=='mimic'&&dist(e,f)<90)f.sleep=0}continue}
  const d=ed*(e.slow>0?(e.boss?.8:.5):1);e.t+=d;e.fl-=dt;e.hurtT-=dt;e.slow-=dt;e.sq*=1-dt*7;if(e.burn>0){e.burn-=dt;if((e.bt=(e.bt||0)-dt)<=0){e.bt=.35;bit(e.x,e.y,8,C.o,30,{l:.4,e:1});hurt(e,1.4,undefined,1);if(e.dead)continue}}
  const kk=ix(F(e.x/16),F(e.y/16));if(!e.fly&&(W.el[kk]||W.fires[kk])&&!(e.ft>tm)){e.ft=tm+.3;hurt(e,3,undefined,1);if(W.el[kk])e.stun=.25;if(e.dead)continue}
  if(e.stun>0&&!e.boss){e.stun-=dt;continue}
  if(e.boss){e.pt-=d;BU[e.bi](e,d,PH(e));if(e.bi===1)for(let q=10;q<88;q+=9)if(hyp(e.tr[q][0]-P.x,e.tr[q][1]-P.y)<10)ouch()}else{EN[e.k].u(e,d);if(!e.fly)for(const o of W.foes)if(o!==e&&!o.boss&&!o.sleep){const q=dist(e,o),w=(e.r+o.r)*.8;if(q<w&&q>.1)mvE(e,(e.x-o.x)/q*24*dt,(e.y-o.y)/q*24*dt)}}
  if(!e.dead&&e.z<11&&dist(e,P)<e.r*.8+P.r*.6)ouch();if(GM!=='play')return}
 // shots
 for(const s of W.shots){const d=s.foe?ed:dt;s.l-=d;s.t+=d;if(s.foe){s.x+=s.vx*d;s.y+=s.vy*d;const v=tAt(s.x,s.y+5);if(v){s.l=0;spk(s.x,s.y,s.c,2,40)}else if(hyp(s.x-P.x,s.y+4-P.y)<s.r+P.r*.75&&P.dash<=0&&!P.hide){if(P.inv<=0)s.l=0;ouch();if(GM!=='play')return}continue}
  if(ST.h('magnet')&&!s.back){let b=null,bd=65;for(const e of W.foes)if(!e.sleep&&!e.inv&&!s.hit.includes(e)){const q=dist(e,s);if(q<bd){bd=q;b=e}}if(b){const v=hyp(s.vx,s.vy),w=Math.atan2(s.vy,s.vx),n=w+clamp(adiff(w,Math.atan2(b.y-5-s.y,b.x-s.x)),-dt*7,dt*7);s.vx=Math.cos(n)*v;s.vy=Math.sin(n)*v}}
  if(s.ret&&!s.back&&s.l<.05){s.back=1;s.l=2;s.hit=[]}if(s.back){const q=Math.atan2(P.y-5-s.y,P.x-s.x);s.vx=Math.cos(q)*230;s.vy=Math.sin(q)*230;if(hyp(P.x-s.x,P.y-5-s.y)<8){s.l=0;continue}}
  const x=s.x+s.vx*dt,y=s.y+s.vy*dt,v=tAt(x,y+5);if(v===4){openSec(F(x/16),F((y+5)/16));s.l=0;continue}if(v===2){const p=W.props.find(p=>p.cells&&p.cells.some(c=>c[0]===F(x/16)&&c[1]===F((y+5)/16)));if(p&&p.hp){hitP(p,s.dmg);if(!s.ret){s.l=0;spk(x,y,s.c,3,50);if(ST.h('popcorn'))boom(x,y,14,s.dmg*.5);continue}}}
  if(v&&v!==2&&!s.back){if(s.b>0){s.b--;s.hit=[];s.l+=.12;if(tAt(x,s.y+5))s.vx*=-1;else s.vy*=-1;spk(s.x,s.y,s.c,2,40)}else{if(s.ret){s.back=1;s.l=2;s.hit=[]}else{s.l=0;spk(s.x,s.y,s.c,4,60);if(ST.h('popcorn'))boom(s.x,s.y,14,s.dmg*.5)}continue}}else if(v===2&&!s.back&&!s.ret&&!W.props.some(p=>p.hp&&p.i===F(x/16)&&p.j===F((y+5)/16))){s.l=0;spk(s.x,s.y,s.c,3,50);continue}
  s.x=x;s.y=y;if(run.wep==='spark'||s.ret)if(Math.random()<.35)FXP.push({x:s.x,y:s.y+4,z:4,vx:0,vy:0,vz:0,c:s.c,l:.18,m:.18,e:1,k:'f',s:1});if(ST.h('wire'))electrify(s.x,s.y+4);if(ST.h('candle')&&W.ov[ix(F(s.x/16),F((s.y+4)/16))]===2)burn(F(s.x/16),F((s.y+4)/16));
  for(const e of W.foes){if(e.born>0||s.hit.includes(e))continue;let hh=hyp(e.x-s.x,e.y-e.z-e.r*.6-s.y)<e.r+s.r+1?1:0;if(!hh&&e.bi===1&&e.tr)for(let q=8;q<88;q+=9)if(hyp(e.tr[q][0]-s.x,e.tr[q][1]-4-s.y)<9){hh=.45;break}if(!hh||e.sleep&&e.k==='mimic'&&0)continue;s.hit.push(e);if(e.inv){s.l=0;spk(s.x,s.y,C.c,4);sfx('no');break}hurt(e,s.dmg*hh,Math.atan2(s.vy,s.vx));spk(s.x,s.y,s.c,4,70);if(!e.dead)onHit(e,s.dmg);if(ST.h('popcorn')&&!s.pp){boom(s.x,s.y,14,s.dmg*.5);s.pp=s.p<1}if(s.p-->0||s.back)continue;s.l=0;if(s.ret){s.back=1;s.l=2;s.hit=[]}break}}
 W.shots=W.shots.filter(s=>s.l>0);
 for(const z of W.zones){if(z.own){if(z.own.dead||z.own.inv){z.dur=-1;z.t=0;continue}z.x=z.own.x;z.y=z.own.y}if(z.t>0){z.t-=ed;if(z.t<=0&&z.k==='c'){z.dur=-1;if(hyp(P.x-z.x,P.y-z.y)<z.r+2)ouch();sfx('crash');shake(1.5);spk(z.x,z.y,z.screw?C.s:C.o,8,80);if(z.fire)burn(F(z.x/16),F(z.y/16))}else if(z.t<=0)sfx('zap')}else{z.dur-=ed;z.a+=z.va*ed;const dx=P.x-z.x,dy=P.y-4-z.y,l=dx*Math.cos(z.a)+dy*Math.sin(z.a),q=Math.abs(dy*Math.cos(z.a)-dx*Math.sin(z.a));if(z.k==='b'&&l>0&&l<z.len&&q<z.w*.5+3)ouch()}if(GM!=='play')return}W.zones=W.zones.filter(z=>z.t>0||z.dur>0);
 // drops
 for(const p of W.drops){p.t+=dt;if(p.z>0||p.vz>0){p.z+=p.vz*dt;p.vz-=260*dt;if(p.z<=0){p.z=0;p.vz=Math.abs(p.vz)>30?-p.vz*.4:0}}p.x+=blk(p.x+p.vx*dt,p.y,2)?0:p.vx*dt;p.y+=blk(p.x,p.y+p.vy*dt,2)?0:p.vy*dt;p.vx*=1-dt*4;p.vy*=1-dt*4;if(P.hide||p.t<.3)continue;const d=dist(p,P),rg=p.k==='fuse'&&ST.h('rod')?72:p.k==='tix'?34:20,ok=p.k!=='heart'||run.hp<ST.hp;if(d<rg&&ok&&los(p,P)){const q=ang(p,P);p.vx+=(Math.cos(q)*170-p.vx)*dt*9;p.vy+=(Math.sin(q)*170-p.vy)*dt*9;if(rg>70)arc(P,p,C.w)}
  if(d<9&&ok){p.got=1;spk(p.x,p.y-3,C.y,6,50);if(p.k==='tix'){S.tix++;sfx('tix');W.gt=(W.gt||0)+1}else if(p.k==='heart'){run.hp=Math.min(ST.hp,run.hp+1);sfx('heal')}else if(p.k==='batt'){P.bat=Math.min(1,P.bat+.45);sfx('heal');note('Battery','Flashlight charged up',null,1.2)}else if(p.k==='marble'){S.cnt.marbles++;sfx('item');note('Lost marble','Somebody in the arcade misses this','marble')}else if(p.k==='fuse'){sfx('item');shock(p.x,p.y,9);if(W.need3){W.need3--;note(W.need3?W.need3+' more':'Shield down','',null,1.2);if(!W.need3){const e=W.boss;e.inv=0;e.down=4.5;W.amb=[.58,.5,.62];for(const q of W.props)if(q.k==='torch')q.lit=1;powerWave(P.x,P.y,0);FX.gray0=.7}}else{W.done++;note(W.done>=W.need?'That is all of them':'Fuse '+W.done+' of '+W.need,W.done>=W.need?'Get back to the lift!':'Keep quiet and keep looking',null,2);noise(p.x,p.y,120);if(W.done>=W.need){powerWave(P.x,P.y,0);for(const e of W.foes)if(e.bell&&e.s!=='sleep'){e.s='hunt';e.tx=P.x;e.ty=P.y;e.f=null;e.lk=3}W.amb=W.amb.map(v=>v+.07)}}}}}
 W.drops=W.drops.filter(p=>!p.got);
 if(W.kind==='cellar')arenaTick();if(W.won>0&&(W.won-=dt)<=0){if(W.boss.bi===3)finale();else stageDone('cel')}
 // nearest thing to use
 W.near=null;if(P.hide)W.near=P.hide;else{let bd=25;for(const p of W.props)if(p.use&&(p.k!=='ped'||p.item||p.wep)){const d=hyp(p.x-P.x,(p.y+(p.uy||0))-P.y);if(d<bd){bd=d;W.near=p}}}
 if(H){let q=999;for(const e of W.foes)if(e.bell&&e.s!=='sleep')q=Math.min(q,dist(e,P));const v=clamp(1-q/170,0,1);W.fear=v;FX.noise=.04+v*.1;if(v>.15&&(P.bt=(P.bt||0)-dt)<=0){P.bt=1.05-v*.6;sfx('beat',v)}}}
const orb=i=>({x:P.x+Math.cos(P.t*3.4+i*Math.PI)*22,y:P.y-2+Math.sin(P.t*3.4+i*Math.PI)*18});
function updFx(dt){for(const p of FXP){p.l-=dt;if(p.k==='b'||p.k==='z'||p.k==='n')continue;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='s'){p.z+=11*dt;p.vx*=1-dt;continue}p.z+=p.vz*dt;if(p.k==='f')continue;p.vz-=300*dt;if(p.z<=0){p.z=0;if(p.vz<-25){p.vz*=-.42;p.vx*=.6;p.vy*=.6}else{p.vz=0;p.vx*=1-dt*9;p.vy*=1-dt*9;if(p.st&&p.l<1){if(!solid(tAt(p.x,p.y)))stamp(p.x,p.y,p.s,p.s,p.c);p.l=0}}}if(tAt(p.x,p.y)===1){p.vx*=-.5;p.vy*=-.5;p.x+=p.vx*dt*2;p.y+=p.vy*dt*2}}FXP=FXP.filter(p=>p.l>0);
 for(const t of TX){t.l-=dt;t.y-=dt*16}TX=TX.filter(t=>t.l>0);for(const w of FX.waves){w.t+=dt;w.r+=dt*230}FX.waves=FX.waves.filter(w=>w.t<w.d);FX.flash=Math.max(0,FX.flash-dt*2.2);FX.glitch=Math.max(FX.glitch-dt*1.6,GL0);cam.sh=Math.max(0,cam.sh-dt*18);if(FX.wave[2]>0){FX.wave[2]+=dt*250;if(FX.wave[2]>880){FX.gray0=FX.gray1;FX.wave=[0,0,0]}}}
let GL0=0;
