'use strict';
/* Pixel art, all drawn for this game. Rows with '|' first are mirrored halves. */
const SPR={
tik:'|....mmmm/..mmmmmm/.mmMMMMM/.mMmmmmm/mmMmmmmm/mMmmmmmm/mMmmmmmm/mMmmmmmm/mmMmmmmm/.mMmmmmm/.mmMMMMM/..mmmmmm/....mmmm',
soot:'|..d...dd/..dd.ddd/.ddddddd/dddddddd/.ddddddd/dddddddd/dddddddd/.ddddddd/dddddddd/.dd.dddd',
snail:'.....yyyyy....../....yYYYYYy...../...yYyyyyyYy..../...yYywwyyYy..g./...yYywwyyYy.gg./...yYyyyyyYy.gg./....yYYYYYy.ggg./..ggyyyyygggggg./.ggggggggggggggg/gggggggggggggggg/.GGGGGGGGGGGGGG.',
bat:'|...yy/.rrrr/.rrrr/.rrrr/.kkkk/.kkkk/.kkkk/.kkkk/..kkk',
toast:'|...nn..n/..nnnn.n/..nnnn.n/.sssssss/sssssSSS/ssssssss/ssssssss/ssssssss/ssssssss/sSssssss/sSSSSSSS/.SSSSSSS/..kk....',
monk:'|.......o/......oy/......yw/......ww/.....www/....UUUU/...UUUUU/..UUUxxx/..UUxxxx/..UUxxxx/..UUUxxx/.UUUUUUU/.UUUuUUU/UUUuuUUU/UUUuUUUU/U.UUU.UU',
nut:'|..ss/.sss/ssSk/ssSk/.sss/s.ss',
crate:'|NNNNNNNN/NnnnnnnN/NnNNNNNN/NnNnnnnn/NnNnnnnn/NnNNnnnn/NnNnNnnn/NnNnnNnn/NnNnnnNn/NnNnnnnN/NnNNNNNN/NnnnnnnN/NNNNNNNN/DDDDDDDD',
barrel:'|...RRRRR/..Rrrrrr/..RRRRRR/.Rrrrrrr/.Rrrryyy/.Rrryykk/.Rrryykk/.Rrrryyy/.Rrrrrrr/..RRRRRR/..Rrrrrr/...RRRRR',
gen:'|...SSSSS/..SsssSS/..SsyyyS/.SSsyyys/.SssssSs/SSsSSSSS/SssSkkkk/SssSkkkk/SssSkkkk/SssSSSSS/Ssssssss/SSSSSSSS/.SSSSSSS/.kk..kkk',
lift:'|SSSSSSSSSS/SyyyyyyyyS/SSSSSSSSSS/SssssssssS/SssssssssS/SsSSSSSSsS/SsSssssSsS/SsSssssSsS/SsSssssSsS/SsSssssSsS/SsSSSSSSsS/SssssssssS/SssssssssS/SssssssssS/SssssssssS/SsSSSSSSsS/SsSssssSsS/SsSssssSsS/SsSSSSSSsS/SssssssssS/SSSSSSSSSS',
ward:'|NNNNNNNN/NnnnnnnN/NNNNNNNN/NnnnnnnN/NnNNNNnN/NnNnnNnN/NnNnnNnN/NnNnnNnN/NnNnnNnN/NnNNNNnN/NnnnnnnN/Nnnnnnny/Nnnnnnny/NnNNNNnN/NnNnnNnN/NnNnnNnN/NnNnnNnN/NnNNNNnN/NnnnnnnN/NNNNNNNN/N......N',
bed:'|NNNNNNNN/NnnnnnnN/Nwwwwwww/Nwwwwwww/Nwwwwwww/NRRRRRRR/Nrrrrrrr/Nrrrrrrr/Nrrrrrrr/Nrrrrrrr/NrrrrrrR/Nrrrrrrr/Nrrrrrrr/NRRRRRRR/NNNNNNNN/N.......',
table:'|...nnnnn/.nnnnnnn/nnnnnnnn/nNNNNNNN/.NNNNNNN/......NN/......NN/.....NNN',
plant:'|..g...gg/.ggg.ggg/..Gggggg/.gGGgggg/gggGGggg/..gGGGgG/...gGGGG/....nnnn/...nnnnn/....NNNN/....NNNN',
fuse:'|yyyy/yyyy/wwww/wccc/wccc/wccc/wwww/yyyy/yyyy',
batt:'|..ss/gggg/gggw/gggw/gwww/gggw/gggw/GGGG',
case:'|...nnnnn/...n..../NNNNNNNN/Nnnnnnnn/NnYnnnnn/NnYnnnnn/NnYnnnnn/NnYnnnnn/NnYnnnnn/Nnnnnnnn/NNNNNNNN',
tix:'oooooooo/oyyYYyyo/.yyYYyy./oyyYYyyo/oooooooo',
heart:'|.rr./rrrr/rrrr/rrrr/.rrr/..rr/...r',
marble:'|..cc/.cbb/cbbw/cbuu/cbbu/.cbb/..cc',
moss:'|...N..../....N.../.....sss/...sssss/..sswwss/..swwwws/..swwwws/..sswwss/.ssssssS/ssSsssss/sssSssss/.sssssss/..sSSsss/...ssss.',
coil:'|...SSSSS/..Ssssss/..Swwwww/..Swwwww/..Ssssss/...SSSSS/....ssss/...S..../....ssss/...S..../..oooooo/..ooooyy/..oooooo/..kk..kk',
pim:'|...pppp/..pppppp/.ppppppp/.ppppppp/.ppppppp/.ppppppp/.ppwwwww/.ppppppp/.wwwwwww/.ppppppp/..pppppp/...ppppp',
bunny:'|.s../.ss./ssss/ssss/ssss/.sss',
spool:'|..nnnn/.nnoooo/nnooooo/nnoYYoo/nooYwww/nooYwww/nnoYYoo/nnooooo/.nnoooo/..nnnn',
bolt:'|.ss./ssss/.ss./.SS./.ss./.SS.',
lumi:'|..yy/.yyy/.yyy/..yy'};
const ICO={
rod:'......nn/.....nw./....n.w./...n..w./..n...w./.n....r./N....rr./.....r..',bumper:'..rrrr../.ryyyyr./ryywwyyr/rywwwwyr/rywwwwyr/ryywwyyr/.ryyyyr./..rrrr..',balloon:'..pppp../.pwpppp./.pppppp./.pppppp./..pppp../...pp.../...w..../....w...',battery:'..ssss../.gggggg./.gg..gg./.g.ww.g./.gwwwwg./.gg..gg./.gggggg./.GGGGGG.',glasses:'......../......../wwwwwwww/wrrwwccw/wrrwwccw/wwww.www/......../........',skates:'wwwn..../wwwn..../wwwwn.../wwwwwwn./rrrrrrrr/.y..y.y./........',slippers:'.p.p..../.p.p..../.pppppp./ppkppppp/pppppppp/.wwwwww./........',popcorn:'.w.ww.w./wwyywwww/.wwwyww./.rwrwrw./.rwrwrw./.rwrwrw./..wrwr../..wrwr..',magnet:'ss....ss/rr....rr/rr....rr/rr....rr/rrr..rrr/.rrrrrr./..rrrr..',disco:'...ss.../..bcbc../.bwcbcb./.cbcwcb./.bcbcbc./.cwcbcb./..bcbc..',soda:'..ssss../.rrrrrr./.rrwwrr./.rwwrrr./.rrwwrr./.rrrwwr./.rrrrrr./..ssss..',candle:'....o.../...oy.../...oo.../...ww.../...pw.../...wp.../...pw.../.YYYYYY.',wire:'.....yy./....yy../...yy.../..yyyyy./....yy../...yy.../..yy..../..y.....',tape:'......../dddddddd/dwwwwwwd/dwkwwkwd/dwwwwwwd/dooooood/ddkddkdd/........',cone:'..pppp../.pppwpp./.pppppp./.YYYYYY./..oYoY../..YoYo../...YY.../...oo...',mirror:'..yyyy../.yccwcy./.ycwccy./.ywcccy./..yyyy../...yy.../...yy.../...yy...',clock:'rr....rr/r.yyyy.r/.ywwkwy./.ywwkwy./.ywwkky./.ywwwwy./..yyyy../..y..y..',dart:'......rr/.....rrr/....srr./...s..../..s...../.s....../s......./........',
spark:'...y..../.y.w.y../..www.../ywwwwwy./..www.../.y.w.y../...y..../...n....',popper:'.p.c.y../..y.p.c./.c.r.r../..rrrr../..ryyr../...rr.../...rr.../...nn...',yoyo:'...w..../...w..../..rrrr../.rrwwrr./.rwwwwr./.rrwwrr./..rrrr../........',soap:'...ww.../..wccw../..wccw../...ww.../.bbbbb../.bbbbbbb/..bb..../..bb....',bass:'....s.../...s..../dddddddd/duudduud/dupddpud/duudduud/dddddddd/........',
zapper:'.cc..cc./.c.cc.c./.cc..cc./.c.cc.c./.cccccc./...nn.../...nn.../...nn...'};
const shade=(h,k)=>{const c=RGB(h);return'#'+c.map(v=>clamp(Math.round((k>0?v+(1-v)*k:v*(1+k))*255),0,255).toString(16).padStart(2,'0')).join('')};
function bake(src,o={}){const mir=src[0]==='|';let r=(mir?src.slice(1):src).split('/');const W=Math.max(...r.map(a=>a.length));r=r.map(a=>{a=a.padEnd(W,'.');return mir?a+[...a].reverse().join(''):a});const w=r[0].length,h=r.length,c=mk(w+2,h+2),x=c.getContext('2d'),at=(i,j)=>(r[j]||'')[i]||'.';
 for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const q=at(i,j);if(q==='.'){if(o.no)continue;if(at(i-1,j)!=='.'||at(i+1,j)!=='.'||at(i,j-1)!=='.'||at(i,j+1)!=='.'){x.fillStyle=C.x;x.fillRect(i+1,j+1,1,1)}continue}
  let col=(o.map&&o.map[q])||C[q];if(!o.flat){if(at(i,j-1)==='.')col=shade(col,.22);else if(at(i,j+1)==='.'||(at(i+1,j)==='.'&&i>w/2))col=shade(col,-.28)}x.fillStyle=col;x.fillRect(i+1,j+1,1,1)}
 return c}
const IMG={},WHT={};
for(const k in SPR)IMG[k]=bake(SPR[k]);for(const k in ICO)IMG['i_'+k]=bake(ICO[k],{flat:1});
function white(k){if(WHT[k])return WHT[k];const s=IMG[k],c=mk(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);return WHT[k]=c}
function dark(k){const n='D_'+k;if(IMG[n])return n;const s=IMG[k],c=mk(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(130,60,255,.55)';x.fillRect(0,0,c.width,c.height);IMG[n]=c;return n}
/* draw sprite with feet at x,y */
function spr(x,k,X,Y,sx=1,sy=1,wh=0){const i=wh?white(k):IMG[k],w=Math.round(i.width*Math.abs(sx)),h=Math.round(i.height*sy);X=Math.round(X);Y=Math.round(Y);if(sx<0){x.save();x.translate(X,0);x.scale(-1,1);x.drawImage(i,-(w>>1),Y-h+1,w,h);x.restore()}else x.drawImage(i,X-(w>>1),Y-h+1,w,h)}
const OUT={none:{n:'Plain Tik',m:C.m,M:C.M},hot:{n:'Hot Sauce',m:'#ff7a4a',M:'#b8362f',hat:'flame'},royal:{n:'Tiny King',m:'#b58cff',M:'#6a43b8',hat:'crown'},bee:{n:'Bee Tik',m:'#ffd24a',M:'#5a3a2a',hat:'bee'},night:{n:'Night Guard',m:'#6f8cd8',M:'#33427e',hat:'cap'},gold:{n:'Gold Tik',m:'#ffe07a',M:'#d99a2b',hat:'star'}};
for(const k in OUT)IMG['tik_'+k]=bake(SPR.tik,{map:OUT[k]});
function hatD(x,h,X,Y){if(h==='crown'){rc(x,X-5,Y-1,10,3,C.y);for(const q of[-5,-1,3])rc(x,X+q,Y-4,2,3,C.y);rc(x,X-1,Y,2,1,C.r)}else if(h==='cap'){rc(x,X-7,Y,14,3,C.B);rc(x,X-5,Y-3,10,3,C.b);rc(x,X-1,Y-2,2,2,C.y)}else if(h==='bee'){for(const q of[-4,3]){rc(x,X+q,Y-3,1,4,C.k);rc(x,X+q-1,Y-5,3,2,C.y)}}else if(h==='flame'){rc(x,X-2,Y-2,5,3,C.o);rc(x,X-1,Y-5,3,3,C.y)}else if(h==='star'){rc(x,X,Y-6,1,7,C.w);rc(x,X-3,Y-3,7,1,C.w);rc(x,X-1,Y-4,3,3,C.y)}}
/* hero: o={walk,look x,y,sq,scared,blink,fit,flash,gun} */
function hero(x,X,Y,o={}){const f=OUT[o.fit]?o.fit:'none',sq=o.sq||0,sx=1+sq,sy=1-sq,bob=o.walk?Math.abs(Math.sin(o.walk))*2:Math.sin((o.t||0)*3)>.3?1:0,st=Math.sin(o.walk||0)*2.5;X=Math.round(X);Y=Math.round(Y);
 for(const s of[-1,1]){const l=o.walk?s*st:0;rc(x,X+s*4-3+(o.lx>0?1:0),Y-3-Math.max(0,l),6,4,C.x);rc(x,X+s*4-2+(o.lx>0?1:0),Y-3-Math.max(0,l),4,3,o.flash?'#fff':C.r)}
 const by=Y-3-bob;spr(x,'tik_'+f,X,by,sx,sy,o.flash);const top=by-Math.round(15*sy);
 if(!o.flash){const ex=Math.round((o.lx||0)*2),ey=Math.round((o.ly||0)*1.5),cy=by-Math.round(8*sy),b=o.blink,sc=o.scared?1:0;for(const s of[-4,1]){rc(x,X+s+ex-sc,cy-2+ey-sc,3+sc*2,b?1:5+sc*2,C.w);if(!b)rc(x,X+s+ex+1+Math.round((o.lx||0)*.8),cy+ey+Math.round((o.ly||0)*.9)-(sc?0:1),sc?1:2,sc?2:3,C.k)}if(sc)rc(x,X-1+ex,cy+5+ey,3,2,C.k);else rc(x,X-1+ex,cy+4+ey,2,1,C.k)}
 if(OUT[f].hat)hatD(x,OUT[f].hat,X,top+1)}
/* tiles */
const TH={
hub:{f:['#3b2450','#432a5a'],a:['#ff7a5c','#5fe0b4','#ffd24a'],cap:'#1c1028',face:['#5a2f5c','#4a264d'],trim:'#ff9a3c'},
cellar:{f:['#4d3340','#573a46'],a:['#6a4650','#3f2a38'],cap:'#1d1220',face:['#8a4f45','#6e3d3c'],trim:'#d9803f'},
cellar2:{f:['#2b4450','#314d58'],a:['#3c5c66','#233943'],cap:'#101c26',face:['#3f7f80','#2f6268'],trim:'#5fe0b4'},
cellar3:{f:['#4a3c2a','#544531'],a:['#665538','#3a2f22'],cap:'#1c160f',face:['#8f7a3c','#6e5c30'],trim:'#ffd24a'},
hotel:{f:['#5c2436','#662a3c'],a:['#8a3f3f','#c98a2a'],cap:'#140d18',face:['#3f5a4a','#354d40'],trim:'#c98a2a'},
hotel2:{f:['#2c3a5a','#324264'],a:['#4a5a86','#c98a2a'],cap:'#0e101c',face:['#5a4a6a','#4c3e5a'],trim:'#c3b8c8'},
hotel3:{f:['#34302e','#3b3734'],a:['#4a4440','#7a2f2f'],cap:'#0c0a0c',face:['#5e2a2a','#4d2222'],trim:'#b32f3e'},
base:{f:['#22283a','#282f44'],a:['#364060','#1b2030'],cap:'#0a0c14',face:['#39466a','#2d3856'],trim:'#ffd24a'}};
function paintMap(w){const t=TH[w.th],c=mk(w.w*16,w.h*16),x=c.getContext('2d'),at=(i,j)=>i<0||j<0||i>=w.w||j>=w.h?1:w.g[j*w.w+i]===1||w.g[j*w.w+i]===4?1:0;const ht=w.kind==='hotel',hb=w.kind==='hub';
 for(let j=0;j<w.h;j++)for(let i=0;i<w.w;i++){const X=i*16,Y=j*16;if(!at(i,j)){rc(x,X,Y,16,16,t.f[(i+j)&1]);
   if(ht){for(let q=0;q<16;q+=4)rc(x,X+q,Y+((q/4+i+j)%2?2:10),2,2,t.a[0]);rc(x,X+7,Y+7,2,2,t.a[1]);rc(x,X+6,Y+3,4,1,t.a[0]);rc(x,X+6,Y+12,4,1,t.a[0])}
   else if(hb){if(Math.random()<.3){const a=pick(t.a),k=RI(0,2),sx=X+RI(1,8),sy=Y+RI(1,8);x.globalAlpha=.6;if(k===0){for(let q=0;q<6;q++)rc(x,sx+q,sy+[0,1,2,2,1,0][q],1,2,a)}else if(k===1){rc(x,sx,sy,5,1,a);rc(x,sx,sy,1,5,a);rc(x,sx+4,sy,1,5,a);rc(x,sx,sy+4,5,1,a)}else{for(let q=0;q<5;q++)rc(x,sx+q,sy+q,2,1,a)}x.globalAlpha=1}for(let q=0;q<3;q++)rc(x,X+RI(0,15),Y+RI(0,15),1,1,shade(t.f[0],.25))}
   else if(w.th==='woods'){rc(x,X,Y,16,16,t.f[0]);for(let q=0;q<9;q++)rc(x,X+RI(0,15),Y+RI(0,15),RI(1,3),1,pick([t.f[1],t.a[0],t.a[1]]))}
   else{x.fillStyle=t.a[1];x.fillRect(X,Y+15,16,1);x.fillRect(X+(j%2?7:15),Y,1,16);for(let q=0;q<4;q++)rc(x,X+RI(0,15),Y+RI(0,14),RI(1,3),1,t.a[RI(0,1)]);if(Math.random()<.12){let a=X+RI(3,12),b=Y;for(let q=0;q<9;q++){rc(x,a,b,1,2,t.a[1]);a+=RI(-1,1);b+=1}}}
   if(at(i,j-1)){x.fillStyle='rgba(8,3,14,.5)';x.fillRect(X,Y,16,3);x.fillStyle='rgba(8,3,14,.25)';x.fillRect(X,Y+3,16,3)}if(at(i-1,j)){x.fillStyle='rgba(8,3,14,.3)';x.fillRect(X,Y,2,16)}}
  else{rc(x,X,Y,16,16,t.cap);if(Math.random()<.2)rc(x,X+RI(2,12),Y+RI(2,12),2,1,shade(t.cap,.12));
   if(!at(i,j+1)){rc(x,X,Y+2,16,14,t.face[0]);if(ht){for(let q=1;q<16;q+=4)rc(x,X+q,Y+3,2,9,t.face[1]);rc(x,X,Y+11,16,5,shade(C.N,-.2));rc(x,X,Y+11,16,1,t.trim);rc(x,X,Y+15,16,1,C.x)}
     else if(hb){rc(x,X,Y+2,16,2,t.trim);rc(x,X,Y+4,16,1,C.x);for(let q=0;q<16;q+=8)rc(x,X+q,Y+5,1,11,t.face[1]);rc(x,X,Y+13,16,3,t.face[1])}
     else{for(let r=0;r<3;r++)for(let q=-1;q<2;q++){const bx=X+q*10+(r%2?5:0)+(i%2)*3,a=Math.max(X,bx),b=Math.min(X+16,bx+9);if(b>a)rc(x,a,Y+3+r*4+r%2,b-a,3,pick([t.face[0],t.face[1],shade(t.face[0],.1)]))}rc(x,X,Y+2,16,1,t.trim)}}
   x.fillStyle=t.trim;if(!at(i,j-1)){rc(x,X,Y,16,1,shade(t.trim,-.45))}if(!at(i-1,j))rc(x,X,Y,1,16,shade(t.trim,-.55));if(!at(i+1,j))rc(x,X+15,Y,1,16,shade(t.trim,-.55));
   if(w.g[j*w.w+i]===4){for(let q=0;q<9;q++)rc(x,X+4+[0,1,2,3,3,4,5,5,6][q],Y+3+q,2,1,C.x);rc(x,X+9,Y+5,4,1,C.x)}}}
 return c}
/* arcade cabinet 26x38, feet at X,Y */
function cabinet(x,e,X,Y,col,on,t,o={}){X=Math.round(X)-13;Y=Math.round(Y)-37;const d=shade(col,-.45);rc(x,X-1,Y+1,28,37,C.x);rc(x,X,Y+2,26,34,d);rc(x,X+2,Y+2,22,34,col);rc(x,X+1,Y,24,8,C.x);const E=on?e:x;rc(E,X+2,Y+1,22,6,on?shade(col,.35):C.d);for(let q=0;q<4;q++)rc(E,X+5+q*4,Y+3,2+(q%2),2,on?C.k:C.D);
 rc(x,X+3,Y+9,20,15,C.x);rc(on||o.dark?e:x,X+4,Y+10,18,13,on?'#241a3c':o.dark?'#1c0830':'#120a18');if(o.scr&&(on||o.dark))o.scr(e,X+4,Y+10,t,on);if(on){e.fillStyle='rgba(255,255,255,.07)';for(let q=0;q<13;q+=2)e.fillRect(X+4,Y+10+q,18,1)}
 rc(x,X,Y+24,26,5,shade(col,.15));rc(x,X,Y+28,26,1,C.x);rc(x,X+5,Y+22,1,4,C.s);rc(x,X+4,Y+21,3,2,C.r);rc(x,X+14,Y+25,2,2,C.y);rc(x,X+18,Y+25,2,2,C.m);rc(x,X+9,Y+31,8,4,C.x);rc(x,X+11,Y+32,1,2,C.o);rc(x,X+14,Y+32,1,2,C.o)}
