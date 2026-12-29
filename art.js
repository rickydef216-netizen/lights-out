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
/* bake: smooth the drawing up to the real resolution, then light it like a solid shape */
function s2x(q,w,h){const o=new Array(w*h*4),A=(i,j)=>i<0||j<0||i>=w||j>=h?'.':q[j*w+i];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const p=A(i,j),a=A(i,j-1),b=A(i+1,j),c=A(i-1,j),d=A(i,j+1),k=j*2*w*2+i*2;o[k]=c===a&&c!==d&&a!==b?a:p;o[k+1]=a===b&&a!==c&&b!==d?b:p;o[k+w*2]=d===c&&d!==b&&c!==a?c:p;o[k+w*2+1]=b===d&&b!==a&&d!==c?d:p}return o}
const NOL='kwxW';
function bake(src,o={}){const mir=src[0]==='|';let r=(mir?src.slice(1):src).split('/');const W=Math.max(...r.map(a=>a.length));r=r.map(a=>{a=a.padEnd(W,'.');return mir?a+[...a].reverse().join(''):a});const w0=r[0].length,h0=r.length;const L=s2x(s2x([...r.join('')],w0,h0),w0*2,h0*2),w=Math.round(w0*K),h=Math.round(h0*K),lab=(i,j)=>i<0||j<0||i>=w||j>=h?'.':L[Math.min(h0*4-1,F((j+.5)*h0*4/h))*w0*4+Math.min(w0*4-1,F((i+.5)*w0*4/w))],R1=o.flat?2.5:Math.min(6,Math.min(w,h)*.42);
 const H=(i,j)=>{if(lab(i,j)==='.')return -1;let m=R1;const n=Math.ceil(R1);for(let b=-n;b<=n;b++)for(let a=-n;a<=n;a++){const d=hyp(a,b);if(d<m&&lab(i+a,j+b)==='.')m=d}const q=1-m/R1;return Math.sqrt(Math.max(0,1-q*q))};
 return shape(w,h,H,'#888888',{no:o.no,k:o.flat?.55:1,p:(i,j)=>{const q=lab(i,j);return(o.map&&o.map[q])||C[q]||C.w},c:(i,j,q)=>{const n=lab(i,j);if(n==='k'||n==='x')return C[n];if(n==='w'||n==='W')return q<1?'#b8a8b0':q<2?'#e4d6cc':C.w;return 0}})}
const IMG={},WHT={};
for(const k in SPR)IMG[k]=bake(SPR[k]);for(const k in ICO)IMG['i_'+k]=bake(ICO[k],{flat:1});
function white(k){if(WHT[k])return WHT[k];const s=IMG[k],c=mk(s.width,s.height),x=c.getContext('2d');c.K=K;x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);return WHT[k]=c}
function dark(k){const n='D_'+k;if(IMG[n])return n;const s=IMG[k],c=mk(s.width,s.height),x=c.getContext('2d');c.K=K;x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(130,60,255,.55)';x.fillRect(0,0,c.width,c.height);IMG[n]=c;return n}
/* draw sprite with feet at x,y */
function spr(x,k,X,Y,sx=1,sy=1,wh=0){const i=wh?white(k):IMG[k],q=x.ks||1,w=Math.round(i.width*Math.abs(sx)),h=Math.round(i.height*sy);X=rnd(X*q);Y=rnd(Y*q);if(sx<0){x.save();trR(x,X,0);x.scale(-1,1);di(x,i,-(w>>1),Y-h+1,w,h);x.restore()}else di(x,i,X-(w>>1),Y-h+1,w,h)}
const OUT={none:{n:'Plain Tik',m:C.m,M:C.M},hot:{n:'Hot Sauce',m:'#ff7a4a',M:'#b8362f',hat:'flame'},royal:{n:'Tiny King',m:'#b58cff',M:'#6a43b8',hat:'crown'},bee:{n:'Bee Tik',m:'#ffd24a',M:'#5a3a2a',hat:'bee'},night:{n:'Night Guard',m:'#6f8cd8',M:'#33427e',hat:'cap'},gold:{n:'Gold Tik',m:'#ffe07a',M:'#d99a2b',hat:'star'}};
function hatD(x,h,X,Y){if(h==='crown'){rc(x,X-5,Y-1,10,3,C.y);for(const q of[-5,-1,3])rc(x,X+q,Y-4,2,3,C.y);rc(x,X-1,Y,2,1,C.r)}else if(h==='cap'){rc(x,X-7,Y,14,3,C.B);rc(x,X-5,Y-3,10,3,C.b);rc(x,X-1,Y-2,2,2,C.y)}else if(h==='bee'){for(const q of[-4,3]){rc(x,X+q,Y-3,1,4,C.k);rc(x,X+q-1,Y-5,3,2,C.y)}}else if(h==='flame'){rc(x,X-2,Y-2,5,3,C.o);rc(x,X-1,Y-5,3,3,C.y)}else if(h==='star'){rc(x,X,Y-6,1,7,C.w);rc(x,X-3,Y-3,7,1,C.w);rc(x,X-1,Y-4,3,3,C.y)}}
/* ---- the new characters: drawn in a 24-pixel grid, shaded by form ---- */
const LK=K/1.5,lr=v=>Math.max(1,Math.round(v*LK)),P4={mint:['#0f4a4c','#1d7a72','#35b592','#6beab8','#c4ffe4'],red:['#6a1530','#a82a3c','#e8483f','#ff7d5e','#ffc0a0'],coal:['#120e22','#211c38','#352f52','#504a72','#7d78a0'],brass:['#4a2618','#8a4a1e','#cf8a2c','#ffc94f','#fff0ae'],steel:['#2a2438','#4c4662','#7d7a98','#b3b4cc','#eef2ff'],slime:['#1c4028','#2f6b34','#55a03c','#93d852','#dcff9a'],wood:['#331a1c','#5c3026','#8c5230','#bd7c42','#e6b36c'],toast:['#5a2c14','#94501e','#cf8636','#f0bb62','#ffe5a6'],viol:['#14082a','#2c1450','#4a2a80','#7a4ac0','#c09aff']};
/* L-prefixed helpers take 24-grid units around the point set by at() */
const Lr=(x,X,Y,w,h,c)=>{x.fillStyle=c;fr(x,rnd(X*LK),rnd(Y*LK),lr(w),lr(h))},Lp=(x,X,Y,r,c,ry=r)=>{const k=x.ks;x.ks=1;pc(x,X*LK,Y*LK,r*LK,c,ry*LK);x.ks=k},Ll=(x,a,b,c,d,q,n=1)=>{const k=x.ks;x.ks=1;ln(x,a*LK,b*LK,c*LK,d*LK,q,n>1?lr(n):1);x.ks=k};
function lform(w0,h0,f0,pal,o={}){const w=lr(w0),h=lr(h0),mx=i=>(i+.5)*w0/w-.5,my=j=>(j+.5)*h0/h-.5;return shape(w,h,(i,j)=>f0(mx(i),my(j)),pal,{...o,c:o.c&&((i,j,q)=>o.c(Math.round(mx(i)),Math.round(my(j)),q))})}
const ell=(cx,cy,rx,ry,p=2)=>(i,j)=>{const a=Math.abs((i+.5-cx)/rx),b=Math.abs((j+.5-cy)/ry),d=Math.pow(a,p)+Math.pow(b,p);return d>1?-1:Math.sqrt(1-d)},octa=(cx,cy,r,ry)=>(i,j)=>{const a=Math.abs(i+.5-cx)/r,b=Math.abs(j+.5-cy)/ry,d=Math.max(a,b,(a+b)*.735);return d>1?-1:Math.min(1,(1-d)*3.2)};
const whC=new Map,wht=c=>{let w=whC.get(c);if(!w){w=mk(c.width,c.height);const x=w.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,w.width,w.height);whC.set(c,w)}return w};
const lput=(x,c,X,Y,sx=1,sy=1,fl,wh)=>{if(wh)c=wht(c);const w=Math.round(c.width*sx),h=Math.round(c.height*sy);X=Math.round(X*LK-w/2);Y=Math.round(Y*LK-h);if(fl){x.save();trR(x,X+w,Y);x.scale(-1,1);di(x,c,0,0,w,h);x.restore()}else di(x,c,X,Y,w,h)};
const A={};
/* per outfit: body, face plate, hands */
const TKP={none:P4.mint,hot:['#5a1420','#a02c26','#f0643c','#ff9a5c','#ffdca0'],royal:['#2c1658','#5a34a0','#9468e0','#bf9aff','#f0e0ff'],bee:['#5a3010','#a8691a','#f0b52c','#ffdc5c','#fff6c0'],night:['#141c44','#2a3a7c','#4c68b8','#86a4ec','#dce8ff'],gold:['#6a3c10','#b87c1c','#f2c02c','#ffe26a','#fffbd8']};
function tkSet(f){if(A['b_'+f])return;const p=TKP[f]||TKP.none,bee=(i,j,q)=>f==='bee'&&(j>=14&&j<=17)?['#1c1016','#2c1a1e','#3c2628','#523634','#6a4a40'][q]:0;A['b_'+f]=lform(24,21,octa(12,10.5,12,10.5),p,{k:1,c:bee});A['f_'+f]=lform(17,14,octa(8.5,7,8.5,7),[shade(p[0],-.15),shade(p[1],-.12),shade(p[2],-.2),shade(p[2],.02),p[3]],{no:1,k:.55,b:-.06});A['h_'+f]=lform(6,6,ell(3,3,3,3),p,{})}
A.shoe=lform(9,6,(i,j)=>j>4.2?(i>=-.5&&i<9&&j<6?.5:-1):ell(4.6,4.6,4.6,4.8)(i,j),P4.red,{c:(i,j)=>j>=5?'#fff0dc':0});
A.soot=[0,1,2].map(n=>lform(24,20,(i,j)=>{const a=Math.atan2(j-11,i-12),r=1+Math.sin(a*9+n*2.1)*.07+Math.sin(a*5-n*1.7)*.06;return ell(12,11,11*r,9.2*r)(i,j)},P4.coal,{k:1.1}));A.sootd=[0,1,2].map(n=>lform(24,20,(i,j)=>{const a=Math.atan2(j-11,i-12),r=1+Math.sin(a*9+n*2.1)*.07+Math.sin(a*5-n*1.7)*.06;return ell(12,11,11*r,9.2*r)(i,j)},P4.viol,{k:1.1}));
A.shell=lform(21,20,ell(10.5,10,10.5,10),P4.brass,{k:1});A.shelld=lform(21,20,ell(10.5,10,10.5,10),P4.viol,{k:1});A.glass=lform(13,13,ell(6.5,6.5,6.5,6.5),['#ff9a3c','#ffc04a','#ffe07a','#fff2b8','#ffffff'],{no:1,k:.5,b:.1});
A.slug=lform(30,9,(i,j)=>{const t=i/30,h=2+7*Math.min(1,Math.min(t*3.2,(1-t)*7));return j>=9-h&&j<9&&i>=0&&i<30?Math.min(1,(j-(9-h)+.5)/h*1.4):-1},P4.slime,{k:.8});
{const t=(i,j)=>{const a=Math.min(i,27-i),b=Math.min(j,19-j);if(a<-.4||b<-.4||a+b<4&&j<10||a+b<2)return -1;return Math.min(1,Math.min(a,b)/5+.2)};A.toast=lform(28,20,t,P4.steel,{k:.9});A.toastd=lform(28,20,t,P4.viol,{k:.9})}
A.slice=lform(9,11,(i,j)=>j<4?ell(4.5,4,4.5,4)(i,j):(i>=-.4&&i<8.6&&j<10.6?Math.min(1,Math.min(i,8-i)/3+.3):-1),P4.toast,{k:.8});
const crateF=P=>lform(24,24,(i,j)=>{const a=Math.min(i,23-i,j,23-j);return a<-.5?-1:.5},P,{c:(i,j)=>{const e=Math.min(i,23-i,j,17-j);if(j>17)return j===18?OL:P[i%8===7?0:1];if(e<3)return P[e<=0?4:e===1?3:2];if(e===3)return P[0];const d=Math.abs((i-3)-(j-3)*1.45);if(d<2)return P[d<1?3:2];return P[(j%5===0)?0:1+(((i*7+j*3)%11)===0?1:0)]}});
IMG.crate=crateF(P4.wood);
IMG.barrel=lform(20,25,(i,j)=>{const w=9.2+Math.sin(j/25*Math.PI)*.8,a=Math.abs(i+.5-10)/w;return a>1||j<-.5||j>24.5?-1:Math.sqrt(1-a*a)},P4.red,{k:1,c:(i,j,q)=>[4,5,18,19].includes(j)?P4.steel[q]:Math.abs(i+.5-10)+Math.abs(j-12)*1.05<5?(Math.abs(i+.5-10)<1&&(j>8&&j<13||j===14)?OL:P4.brass[Math.max(2,q)]):0});
/* Tik. o={walk,lx,ly,sq,scared,blink,fit,flash,t,hands:[aim,reach]} feet at x,y */
function hero(x,X,Y,o={}){const f=OUT[o.fit]?o.fit:'none';tkSet(f);at(x,X,Y,()=>{const t=o.t||0,w=o.walk?1:0,ph=(o.walk||0),wh=o.flash,sq0=clamp(o.sq||0,-.35,.45),D=(o.lx||0)<-.12?-1:1,lx=o.lx||0,ly=o.ly||0,bob=w?Math.abs(Math.cos(ph))*2.4:Math.sin(t*2.4)>.2?1:0,lean=w?D*1.5:0,sq=sq0+(w?Math.cos(ph*2)*.035:Math.sin(t*2.4)*.016);
 const foot=s=>{const p=ph+(s>0?0:Math.PI),fx=w?Math.sin(p)*4.8*D:0,fy=w?Math.max(0,Math.cos(p))*4:0;lput(x,A.shoe,s*(w?4.4:5)+fx+D,2-fy,1,1,D<0,wh)};
 const hand=s=>{if(o.gun!==undefined&&s===D){lput(x,A['h_'+f],Math.cos(o.gun)*13+lean,-6+Math.sin(o.gun)*8-bob*.4,1,1,0,wh);return}const p=ph+(s>0?Math.PI:0),hx=w?Math.sin(p)*3*D:0,hy=o.scared?9:w?Math.abs(Math.cos(p))*2:Math.sin(t*2.4+s);lput(x,A['h_'+f],s*12+hx+lean,-6-hy-bob,1,1,0,wh)};
 hand(-D);foot(-D);foot(D);const b0=-3-bob;lput(x,A['b_'+f],lean,b0,1+sq,1-sq,0,wh);
 if(!wh){const cy=b0-11.5*(1-sq);if(f!=='bee')lput(x,A['f_'+f],lean+lx*1.4,cy+8);else 0;Lr(x,lean-9,b0-20*(1-sq),4,1,'#ffffff');
  const sc=o.scared?1:0,ex=Math.round((lean+lx*2.6)*LK),ey=Math.round((cy-5+ly*1.8)*LK),ew=Math.max(3,Math.round(4.8*LK)),eh=Math.max(5,Math.round(8.4*LK))+sc;
  for(const q of[0,1]){const px=ex+(q?1:-1-ew);if(o.blink){fr2(x,px,ey+F(eh/2),ew,1,OL);continue}fr2(x,px-1,ey,ew+2,eh,OL);fr2(x,px,ey-1,ew,eh+2,OL);fr2(x,px,ey,ew,eh,'#fff6e2');fr2(x,px,ey,ew,1,'#d9c9c4');const pw=sc?1:2,kx=clamp(px+Math.round((ew-pw)/2+lx*(ew-pw)/2),px,px+ew-pw),ky=clamp(ey+Math.round((eh-4)/2+ly*2),ey,ey+eh-4);fr2(x,kx,ky,pw,sc?3:4,'#22152c');if(!sc)fr2(x,kx,ky,1,1,'#ffffff')}
  const my=ey+eh+2;if(sc||o.mouth==='o'){fr2(x,ex-2,my,4,3,OL);fr2(x,ex-1,my+1,2,1,'#c23a4a')}else{fr2(x,ex-2,my+1,4,1,OL);fr2(x,ex+(D>0?2:-3),my,1,1,OL)}}
 if(o.cls===1&&!wh){Lr(x,lean-11,b0-17,22,3,OL);Lr(x,lean-11,b0-16.4,22,2,'#e8483f');Lr(x,lean-D*12-1,b0-15,3,5,'#e8483f')}if(o.cls===2&&!wh){Lr(x,lean-11,b0-19,22,2,'#3a2430');for(const q of[-5,5]){Lp(x,lean+q,b0-18,4,OL);Lp(x,lean+q,b0-18,3,'#6fe9ff');Lr(x,lean+q-2,b0-20,2,1,'#ffffff')}}
 hand(D);if(OUT[f].hat)hatD(x,OUT[f].hat,lean/1.5,(b0-20*(1-sq))/1.5)})}
const fr2=(x,a,b,w,h,c)=>{x.fillStyle=c;fr(x,a,b,w,h)};
/* still pictures of Tik for menus, pieces and the car */
const stil=(w,h,fn)=>{const c=mkK(w,h);fn(c.getContext('2d'));return c};
for(const k in OUT){IMG['tik_'+k]=stil(20,20,x=>hero(x,10,18,{fit:k,lx:.35}));IMG['tb_'+k]=(tkSet(k),A['b_'+k])}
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
/* ---- the ground, painted pixel by pixel; the same tile always comes out the same ---- */
const h2=(a,b,s=0)=>{let h=Math.imul(a+s*131+7,374761393)^Math.imul(b+s*57+3,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const cI={};const c32=c=>cI[c]||(cI[c]=(()=>{const q=RGB(c);return(255<<24|Math.round(q[2]*255)<<16|Math.round(q[1]*255)<<8|Math.round(q[0]*255))>>>0})());
const FLR={hub:'arc',hotel:'car',hotel2:'car',hotel3:'car',hotel4:'car',hotel5:'car',street:'asp',woods:'grs',pier:'plk',mall:'til',plant:'met',base:'met'},WAL={hub:'neo',hotel:'pap',hotel2:'pap',hotel3:'pap',hotel4:'pap',hotel5:'pap',woods:'rok',pier:'wod',base:'pan',plant:'pan',mall:'pan'};
const WRP={};
function thr(id){if(WRP[id])return WRP[id];const t=TH[id],lum=c=>bright(c),d=[t.a[1],t.a[0]].sort((a,b)=>lum(a)-lum(b));const r={};
 r.s=[shade(d[0],-.42),shade(d[0],-.05),t.f[0],shade(t.f[1],.09),shade(d[1],.12)];r.g=[shade(t.f[0],-.45),shade(t.f[0],-.22),t.f[0],shade(t.f[0],.1),shade(t.f[0],.24)];
 r.w=[shade(t.face[1],-.6),shade(t.face[1],-.12),t.face[0],shade(t.face[0],.2),shade(t.face[0],.42)];r.tr=ramp(t.trim);r.cap=t.cap;r.cl=shade(t.cap,.1);r.a=t.a;r.rf=[0,1,2,3,4].map(i=>shade(t.face[0],[-.82,-.68,-.55,-.42,-.28][i]));for(const k of['s','g','w','tr','rf'])r[k]=r[k].map(c32);r.wd=ramp(P4.wood).map(c32);r.cap=c32(t.cap);r.cl=c32(shade(t.cap,.13));r.ed=c32(shade(t.trim,-.62));r.ed2=c32(shade(t.trim,-.3));r.ol=c32(OL);r.ac=t.a.map(c32);return WRP[id]=r}
function paintMap(w,area){const S1=16*K,t=TH[w.th],R1=thr(w.th),fk=FLR[w.th]||'slb',wk=WAL[w.th]||'brk',[i0,j0,i1,j1]=area||[0,0,w.w-1,w.h-1],roof=['street','mall','plant'].includes(w.th),BW=(i1-i0+1)*S1,BH=(j1-j0+1)*S1,im=new ImageData(BW,BH),B=new Uint32Array(im.data.buffer),wl=(i,j)=>i<0||j<0||i>=w.w||j>=w.h?1:w.g[j*w.w+i]===1||w.g[j*w.w+i]===4?1:0;
 const px=(x,y,c)=>{x-=i0*S1;y-=j0*S1;if(x>=0&&y>=0&&x<BW&&y<BH)B[y*BW+x]=c},dk=(x,y,m)=>{x-=i0*S1;y-=j0*S1;if(x<0||y<0||x>=BW||y>=BH)return;const k=y*BW+x,c=B[k];B[k]=(255<<24|((c>>>16&255)*m)<<16|((c>>>8&255)*m)<<8|((c&255)*m))>>>0};
 const tone=(p,q,x,y)=>{const f=F(q);return p[clamp(f+(q-f>BY(x,y)?1:0),0,4)]};
 /* which slab a tile belongs to: 2 by 2 blocks broken up in a few ways */
 const slab=(i,j)=>{const a=i>>1,b=j>>1,q=h2(a,b,1),I=i&1,J=j&1;if(q<.12)return[a*2,b*2,2,2];if(q<.42)return[a*2,j,2,1];if(q<.58)return[i,b*2,1,2];if(q<.72)return J?[a*2,j,2,1]:[i,j,1,1];return[i,j,1,1]};
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const X=i*S1,Y=j*S1,hh=h2(i,j,2);
  if(!wl(i,j)){
   const sl=fk==='slb'?slab(i,j):fk==='met'?[i-(i&1),j-(j&1),2,2]:0,tn=sl?h2(sl[0],sl[1],4):0;
   for(let b=0;b<S1;b++)for(let a=0;a<S1;a++){const x=X+a,y=Y+b,n=h2(x,y,9);let c;
    if(fk==='slb'){const p=x-sl[0]*S1,q=y-sl[1]*S1,W2=sl[2]*S1,H2=sl[3]*S1,e=Math.min(p,q,W2-1-p,H2-1-q);let v=1.65+tn*.4+Math.sin(x*.11+y*.07)*.2+(n-.5)*.34;if(e===0||(Math.min(p,W2-1-p)<2&&Math.min(q,H2-1-q)<2))v=.2;else if(q===1||p===1)v+=.65;else if(q===H2-2||p===W2-2)v-=.7;c=tone(R1.s,v,x,y)}
    else if(fk==='met'){const p=x-sl[0]*S1,q=y-sl[1]*S1,W2=2*S1,e=Math.min(p,q,W2-1-p,W2-1-q);let v=1.9+tn*.25+(q/W2-.5)*-.4+(n>.985?-.8:0);if(e===0)v=0;else if(e===1)v=p<q||q<4?2.9:1.1;else{const m=Math.min(p,W2-1-p),z=Math.min(q,W2-1-q);if(m>=4&&m<6&&z>=4&&z<6)v=m===4&&z===4?4:.4;else if(tn<.4&&(p+q)%8<1&&(p-q+400)%16<8&&e>7)v+=.8}c=tone(R1.s,v,x,y)}
    else if(fk==='car'){const u1=(x%(S1*2))/(S1*2)-.5,v1=(y%(S1*2))/(S1*2)-.5,d=Math.abs(u1)+Math.abs(v1);let v=1.75+Math.sin(x*.9)*Math.sin(y*.9)*.3+(n-.5)*.5;if(Math.abs(d-.42)<.035)v+=1.1;c=tone(R1.g,v,x,y);if(d<.075)c=R1.ac[1];else if(d<.13)c=R1.g[0];else if(Math.abs(d-.24)<.03&&(Math.abs(u1)<.05||Math.abs(v1)<.05))c=R1.ac[0]}
    else if(fk==='arc'){let v=1.8+(n-.5)*.7;c=tone(R1.g,v,x,y);if(n>.992)c=R1.ac[(x+y)%3]}
    else if(fk==='asp'){let v=1.9+(n-.5)*1.1+Math.sin(x*.05+Math.sin(y*.06)*2)*.25;c=tone(R1.s,v,x,y)}
    else if(fk==='grs'){let v=1.8+(n-.5)*.9+Math.sin(x*.09+Math.sin(y*.11)*1.8)*.55;c=tone(R1.s,v,x,y)}
    else if(fk==='plk'){const r=F(y/(S1/3)),q=y-Math.ceil(r*S1/3),jn=(x+F(h2(r,0,5)*60))%(S1*2.2|0);let v=1.8+h2(r,F((x+F(h2(r,0,5)*60))/(S1*2.2|0)),6)*.7+Math.sin(x*.16+r*2)*.22+(n-.5)*.4;if(q<=0||jn===0)v=.1;else if(q===1)v+=.7;else if(jn===3&&q===3)v=.3;c=tone(R1.s,v,x,y)}
    else{const e=Math.min(a,b,S1-1-a,S1-1-b);let v=((i+j)&1?1.75:2.25)+(a+b<10?.6:0)+(n-.5)*.15;if(e===0)v=.7;else if(a+b>6&&a+b<9&&e>1)v+=.9;c=tone(R1.s,v,x,y)}
    px(x,y,c)}
   if(fk==='slb'){if(hh<.2){let a=X+4+F(h2(i,j,6)*(S1-8)),b=Y+2;const n=6+F(h2(i,j,7)*9);for(let q=0;q<n&&b<Y+S1-1&&a>X+1&&a<X+S1-2;q++){px(a,b,R1.s[0]);px(a+1,b,R1.s[3]);const z=h2(a,b,8);a+=z<.33?-1:z<.66?0:1;b+=z<.5?1:2}}for(let q=0;q<4;q++){const a=X+3+F(h2(i,j,10+q)*(S1-7)),b=Y+3+F(h2(i,j,20+q)*(S1-7));if(q<3){const c=R1.s[q%2?0:3];px(a,b,c);px(a+1,b,c)}else if(hh>.8){for(const[m,n]of[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[1,2]])px(a+m,b+n,R1.s[n===0?3:n===1&&m<2?2:0]);px(a,b,R1.s[4])}}}
   else if(fk==='arc'&&hh<.42){const c=R1.ac[F(h2(i,j,3)*3)],k=F(h2(i,j,4)*5),a=X+3+F(h2(i,j,5)*5),b=Y+3+F(h2(i,j,6)*5);if(k===0)for(let q=0;q<11;q++){const z=Math.round(Math.sin(q*.9)*2)+3;px(a+q,b+z,c);px(a+q,b+z+1,c)}else if(k===1)for(let q=0;q<9;q++)for(const[m,n]of[[q,0],[q,8],[0,q],[8,q]])px(a+m,b+n,c);else if(k===2)for(let q=0;q<9;q++){px(a+q,b+q,c);px(a+q+1,b+q,c)}else if(k===3)for(let q=0;q<24;q++)px(a+4+Math.round(Math.cos(q/3.82)*4),b+4+Math.round(Math.sin(q/3.82)*4),c);else for(let q=0;q<9;q++)for(let m=0;m<=F(q/2);m++){if(m===F(q/2)||q===8){px(a+4-m,b+q,c);px(a+4+m,b+q,c)}}}
   /* contact shadows, carpet border, dirt in the corners */
   const N=wl(i,j-1),E=wl(i+1,j),W1=wl(i-1,j),S2=wl(i,j+1);if(fk==='car'){for(let q=0;q<S1;q++){if(W1)px(X+4,Y+q,R1.ac[1]);if(E)px(X+S1-5,Y+q,R1.ac[1]);if(N)px(X+q,Y+8,R1.ac[1]);if(S2)px(X+q,Y+S1-5,R1.ac[1])}}
   if(N)for(let b=0;b<10;b++)for(let a=0;a<S1;a++)dk(X+a,Y+b,.42+b*.058);if(W1)for(let a=0;a<5;a++)for(let b=0;b<S1;b++)dk(X+a,Y+b,.62+a*.08);if(E)for(let a=0;a<3;a++)for(let b=0;b<S1;b++)dk(X+S1-1-a,Y+b,.75+a*.08);
  }else{
   const f1=!wl(i,j+1),f2=!f1&&!wl(i,j+2),top=wl(i,j-1);let face=0;if(f1||f2){face=1;const tall=f2||top&&1,H2=S1*2;for(let b=0;b<S1;b++)for(let a=0;a<S1;a++){const x=X+a,y=Y+b,yy=f1?b+S1:b,n=h2(x,y,9),cy=yy-(f1&&!top?S1:0);let c;
     if(cy===0)c=R1.ol;else if(cy<=2)c=R1.tr[cy===1?3:2];else if(cy===3)c=R1.tr[0];else if(cy===4)c=R1.w[0];
     else if(wk==='pap'){const wd=yy>=H2-13;if(wd){const p=yy-(H2-13);let v=1.6+Math.sin(x*.3)*.2;if(p===0)v=4;else if(p===1)v=2;else if(p===12)v=0;else if(x%12===0)v=.3;else if(x%12===1)v=2.8;else if(p===3||p===9)v=p===3?.6:2.7;c=tone(R1.wd,v,x,y)}else{let v=1.75+(F(x/5)%2?.35:0)+(n-.5)*.35-(yy<12?.35:0);const u1=x%10-5,v1=(yy+(F(x/10)%2?6:0))%12-6;if(Math.abs(u1)+Math.abs(v1)<3)v+=.9;c=tone(R1.w,v,x,y)}}
     else if(wk==='neo'){let v=1.6+(n-.5)*.25-(yy>H2-8?.7:0);const p=x%(S1*2);if(p===0)v=.1;else if(p===1)v=2.9;if(yy===H2-10)c=R1.ac[(F(i/4))%3];else if(yy===H2-9)c=R1.ol;else c=tone(R1.w,v,x,y)}
     else if(wk==='pan'){const p=x%(S1*1.5|0),q=yy%(S1);let v=1.9+(n-.5)*.2-(yy/H2)*.4;if(p===0||q===H2%S1&&yy>6)v=.2;else if(p===1||q===1)v=2.9;else if((p===4||p===(S1*1.5|0)-4)&&(q===4||q===S1-4))v=4;c=tone(R1.w,v,x,y)}
     else if(wk==='wod'){const p=x%7;let v=1.8+h2(F(x/7),0,3)*.6+Math.sin(yy*.3+F(x/7))*.2+(n-.5)*.4;if(p===0)v=.1;else if(p===1)v+=.6;c=tone(R1.w,v,x,y)}
     else if(wk==='rok'){let v=1.8+Math.sin(x*.21+Math.sin(yy*.33)*1.4)*.8+Math.cos(yy*.4+x*.07)*.6+(n-.5)*.7-(yy/H2)*.6;if(yy<9+Math.sin(x*.7)*2.5)c=[c32('#2c5a34'),c32('#3f7a40'),c32('#5a9a4c')][F(n*2.99)];else c=tone(R1.w,v,x,y)}
     else{const r=F((yy-5)/7),q=(yy-5)%7,bx=x+(r%2?8:0),p=bx%16,id=h2(F(bx/16),r+j*3-(f1?3:0),4);let v=1.4+id*.75-r*.08+(n-.5)*.36;if(q===6||p===15)v=.05;else if(q===0)v+=1;else if(p===0)v+=.4;else if(q===5)v-=.5;if(id>.93&&q!==6&&p!==15)v-=.7;c=tone(R1.w,v,x,y)}
     if(f1&&b>=S1-2)c=R1.ol;px(x,y,c)}}
   else for(let b=0;b<S1;b++)for(let a=0;a<S1;a++){const n=h2(F((X+a)/2),F((Y+b)/2),3);if(roof){const x=X+a,y=Y+b,r=F(y/6),q=y%6,p=(x+(r%2?5:0))%10;let v=1.7+h2(F((x+(r%2?5:0))/10),r,5)*.7;if(q===5)v=.3;else if(q===0)v+=.7;if(p===0)v-=.9;px(x,y,tone(R1.rf,v,x,y))}else px(X+a,Y+b,n>.985?R1.cl:R1.cap)}
   const eg=(a,b,c)=>px(X+a,Y+b,c);for(let q=0;q<S1;q++){if(!face||1){if(!wl(i-1,j)){eg(0,q,R1.ed);eg(1,q,R1.ed2);eg(2,q,R1.ed)}if(!wl(i+1,j)){eg(S1-1,q,R1.ed);eg(S1-2,q,R1.ed2);eg(S1-3,q,R1.ed)}}if(!wl(i,j-1)&&!f1){eg(q,0,R1.ed);eg(q,1,R1.ed2);eg(q,2,R1.ed)}}
   if(w.g[j*w.w+i]===4){let a=X+F(S1*.3),b=Y+3;for(let q=0;q<S1-4;q++){for(let m=0;m<2;m++)px(a+m,b+q,R1.ol);px(a+2,b+q,R1.w[4]);const z=h2(i,q,12);a+=z<.4?1:z<.6?-1:0;if(q===5)for(let m=0;m<6;m++)px(a+m,b+q-(m>>1),R1.ol)}}}}
 let c=area&&w.cv;if(!c){c=mk(w.w*S1,w.h*S1);c.K=K;patch(c.getContext('2d'),K)}c.getContext('2d').putImageData(im,i0*S1,j0*S1);return c}
/* arcade cabinet 26x38, feet at X,Y */
function cabinet(x,e,X,Y,col,on,t,o={}){X=Math.round(X)-13;Y=Math.round(Y)-37;const d=shade(col,-.45);rc(x,X-1,Y+1,28,37,C.x);rc(x,X,Y+2,26,34,d);rc(x,X+2,Y+2,22,34,col);rc(x,X+1,Y,24,8,C.x);const E=on?e:x;rc(E,X+2,Y+1,22,6,on?shade(col,.35):C.d);for(let q=0;q<4;q++)rc(E,X+5+q*4,Y+3,2+(q%2),2,on?C.k:C.D);
 rc(x,X+3,Y+9,20,15,C.x);rc(on||o.dark?e:x,X+4,Y+10,18,13,on?'#241a3c':o.dark?'#1c0830':'#120a18');if(o.scr&&(on||o.dark))o.scr(e,X+4,Y+10,t,on);if(on){e.fillStyle='rgba(255,255,255,.07)';for(let q=0;q<13;q+=2)e.fillRect(X+4,Y+10+q,18,1)}
 rc(x,X,Y+24,26,5,shade(col,.15));rc(x,X,Y+28,26,1,C.x);rc(x,X+5,Y+22,1,4,C.s);rc(x,X+4,Y+21,3,2,C.r);rc(x,X+14,Y+25,2,2,C.y);rc(x,X+18,Y+25,2,2,C.m);rc(x,X+9,Y+31,8,4,C.x);rc(x,X+11,Y+32,1,2,C.o);rc(x,X+14,Y+32,1,2,C.o)}
