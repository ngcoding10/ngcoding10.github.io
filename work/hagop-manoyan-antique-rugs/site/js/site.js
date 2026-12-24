window.HOURS = [null,[["9:30","17:00"]],[["9:30","17:00"]],[["9:30","17:00"]],[["9:30","17:00"]],[["9:30","17:00"]],null];
(function () {
  // Open now, in New York time
  var H = window.HOURS, D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function clock(t) { var p = t.split(':'), h = +p[0], m = p[1]; if (h % 24 === 0 && m === '00') return 'midnight'; return ((h + 11) % 12 + 1) + (m === '00' ? '' : ':' + m) + (h % 24 >= 12 ? ' PM' : ' AM'); }
  function mins(t) { var p = t.split(':'); return p[0] * 60 + +p[1]; }
  function paint() {
    var ny = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    var d = ny.getDay(), now = ny.getHours() * 60 + ny.getMinutes();
    document.querySelectorAll('.hours tr[data-days]').forEach(function (r) { r.classList.toggle('today', r.dataset.days.indexOf(d) > -1); });
    if (!H) return;
    var t = H[d] || [], y = H[(d + 6) % 7] || [], state = 'closed', text = '', i, x;
    for (i = 0; i < y.length; i++) if (mins(y[i][1]) > 1440 && now < mins(y[i][1]) - 1440) { state = 'open'; text = 'Open now, until ' + clock(y[i][1]); }
    for (i = 0; i < t.length && !text; i++) { x = t[i]; if (now >= mins(x[0]) && now < mins(x[1])) { state = 'open'; text = 'Open now, until ' + clock(x[1]); } else if (now < mins(x[0])) text = 'Closed now, opens ' + (i ? 'again' : 'today') + ' at ' + clock(x[0]); }
    for (i = 1; i < 8 && !text; i++) { var n = H[(d + i) % 7]; if (n) text = 'Closed now, opens ' + (i === 1 ? 'tomorrow' : D[(d + i) % 7]) + ' at ' + clock(n[0][0]); }
    document.querySelectorAll('[data-open-status]').forEach(function (e) { e.setAttribute('data-open-status', state); var o = e.querySelector('[data-open-text]'); if (o) o.textContent = text; });
  }
  paint(); setInterval(paint, 60000);

  document.querySelectorAll('[data-range]').forEach(function (r) { var o = r.parentNode.querySelector('output'); r.addEventListener('input', function () { o.textContent = r.value; }); });

  // Request forms: write the customer's email or text for them
  document.querySelectorAll('form.rq').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = []; Array.prototype.forEach.call(f.elements, function (x) { if (x.name && x.value) lines.push(x.name + ': ' + x.value); });
      var body = encodeURIComponent(lines.join('\n'));
      location.href = f.dataset.sms ? 'sms:' + f.dataset.sms + '?&body=' + body : 'mailto:' + f.dataset.mail + '?subject=' + encodeURIComponent(f.dataset.subject) + '&body=' + body;
    });
  });
})();

var UDK=(function(){
var PAL=[[158,48,36],[38,53,82],[226,208,174],[208,149,54],[70,106,86],[44,28,26],[200,112,104],[104,146,166],[96,42,66]];// madder indigo ivory gold green black rose sky aubergine
function R(a,b){var t=Math.imul(a*73856093^b*19349663,1274126177);t^=t>>>15;t=Math.imul(t,2246822519);t^=t>>>13;return(t>>>0)/4294967296}
function N1(v){var i=Math.floor(v),f=v-i;f=f*f*(3-2*f);return R(i,7)*(1-f)+R(i+1,7)*f}
function N2(x,y){var i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j;f=f*f*(3-2*f);g=g*g*(3-2*g);return(R(i,j)*(1-f)+R(i+1,j)*f)*(1-g)+(R(i,j+1)*(1-f)+R(i+1,j+1)*f)*g}
var A=Math.abs,X=Math.max,M=Math.min;
function md(a,n){return((a%n)+n)%n}
// eight-armed flower, stars, little fillers
function flower(x,y,c1,c2){var a=A(x),b=A(y),m=X(a,b),n=M(a,b);if(m<=1&&a+b<2)return 3;if(m<=1)return 5;if(n<=1&&m<=5&&!(m===5&&n===1))return m===2?2:c1;if(A(a-b)<=1&&m<=5&&a+b<=9)return a+b===9?5:c2;if(n<=2&&m===6&&n>0)return -1;return -1}
function star(x,y,c){var a=A(x),b=A(y);if(a+b<=1)return 5;return(X(a,b)<=2&&a+b<=3)||(M(a,b)===0&&X(a,b)<=4)||(a===b&&a<=3)?c:-1}
function goblet(x,y){var a=A(x);if(y>=-5&&y<=-1)return a<=(-y+1)*.8+.4?(a>=(-y+1)*.8-.8?5:(y===-3?3:4)):-1;if(y>=0&&y<=2)return a===0?5:-1;if(y>=3&&y<=4)return a<=y?(y===4?5:0):-1;return -1}
function bird(x,y){var s=['..K....','.KK....','..KKKK.','..KKKKK','...K.K.','...K.K.'];var r=s[y+3];return r&&r[x+3]==='K'}
function goat(x,y){var s=['K.......','.KK.....','..K....K','..KKKKKK','..KKKKK.','..K...K.','..K...K.'];var r=s[y+3];return r&&r[x+4]==='K'}
function hook(u,v,on,off){var p=md(u,8);// running latch hooks along an edge, u along, v out
if(v===0)return on;if(v===1)return p<3?on:off;if(v===2)return p===1||p===2?on:off;if(v===3)return p>=1&&p<=5?on:off;if(v===4)return p===5||p===1?on:off;return off}
function border(x,y,w,h){var ex=w-A(x),ey=h-A(y),e=M(ex,ey),side=ex<ey,t=side?y:x,c;
if(e<2)return R(x,y>>2)>.5?5:8;
if(e<9){var q=md(t+(t<0?0:0),10),z=e-2,k=A(q-5);c=z<2?k>1&&!(z===1&&k===2):z<4?k>2:z<5?k>3:k>4;return c?0:1}
if(e===9||e===26)return 5;if(e===10||e===25)return 3;
if(e<25){var v=e-18,cx=w-18,cy=h-18,dx=A(x)-cx,dy=A(y)-cy;if(A(dx)<=7&&A(dy)<=7){c=flower(dx,dy,1,0);return c<0?2:c}
if(side){u=md(y,22);c=flower(u-11,v,R(Math.floor(y/22),3)>.5?1:4,0);if(c>=0)return c;var u2=md(y+11,22)-11;c=goblet(u2,x<0?v:v)}else{u=md(x+11,22)-11;c=flower(u,v,R(Math.floor((x+11)/22),5)>.5?1:4,0);if(c>=0)return c;u=md(x,22)-11;c=goblet(u,v)}
return c>=0?c:2}
if(e<31){c=md(t+(side?1:-1)*(e-26),12);return e===27||e===30?(c<3?0:c<6?2:c<9?1:3):c<3?0:c<6?2:c<9?1:3}
if(e===31)return 5;return -1}
var u;
function medal(x,y,r,k){var a=A(x),b=A(y),o=X(a,b,Math.round((a+b)*.71)),c;if(o>r)return -1;
if(o===r)return 5;if(o===r-1)return 2;var z=r-2-o;// from the outside in
if(z<5){var along=a>b?y:x;c=hook(along*(a>b?(x>0?1:-1):(y>0?-1:1))+40,4-z,k[1],k[0]);return c}
if(z===5)return 5;if(z===6)return 3;
var i=r-9;if(i<4)return star(x,y,2)>=0?2:k[2];
if(o>=i-1)return k[2];c=(X(a,b)<=5&&a+b<=7)||(a+b<=9&&M(a,b)<=1)?1:0;if(c){if(a+b<=1)return 0;if(X(a,b)<=2&&a+b<=3)return 3;if(a+b>=7||(X(a,b)===5&&a+b>5))return 5;return k[3]}return k[2]}
var D={
kazak:function(x,y,w,h){var c=border(x,y,w,h);if(c>=0)return c;var j=Math.round(y/41);if(A(j)>1)j=j>0?1:-1;var dy=y-j*41;c=medal(x,dy,20,j?[1,2,4,2]:[4,2,1,2]);if(c>=0)return c;
var gx=A(x),gy=A(A(y)-20.5);if(gx>=19&&gx<=29){c=medal2(gx-24,A(y)-(20));if(c>=0)return c}
if(A(y)>61)return R(x,y)>2?0:0;
if(goat(x>0?26-x+0:26+x+0,(A(y)-34)*1))return 2;if(bird(x>0?25-x:25+x,A(y)-7))return 3;if(bird(x>0?25-x:25+x,A(y)-52))return 2;c=star(x>0?x-25:x+25,A(y)-44,3);if(c>=0)return c;c=star(x>0?x-9:x+9,A(y)-20,3);return c>=0&&gx>5&&gx<14?c:0},
niche:function(x,y,w,h){var e=M(w-A(x),h-A(y));if(e<2)return 5;if(e<8){var t=(w-A(x)<h-A(y))?y:x,q=md(t,8)-4;return e===2||e===7?2:A(q)+A(e-4.5)<3?(A(q)<1?3:0):1}if(e===8)return 5;
var iy=y+h-8,a=A(x),W2=w-9,st=Math.floor((iy-9)/3)*3;var inside=a<=M(W2-3,st*.72)&&iy>9;var edge=a<=M(W2-3,(st+4)*.72)+2&&iy>5;
if(inside){if(iy>2*h-24&&iy<2*h-20)return 3;var s=flower(x,y-2,2,3);if(s>=0)return s;s=star(A(x)-8,y-14,2);if(s>=0)return s;s=star(x,y+13,3);if(s>=0)return s;s=star(A(x)-7,y-26,3);if(s>=0)return s;return 0}
if(edge)return iy%3===0?5:3;var s2=star(A(x)-(W2-6),iy-8,1);if(s2>=0)return s2;return 2},
boteh:function(x,y,w,h){var e=M(w-A(x),h-A(y));if(e<2)return 5;if(e<9){var t=(w-A(x)<h-A(y))?y:x,q=md(t+4,9)-4,f=A(q)+A(e-5);return e===2||e===8?3:f<2?0:f<3?2:md(t,9)===0?4:8}if(e===9)return 2;
var r=Math.floor((y+200)/11),yy=md(y+200,11)-5,xx=md(x+200+(r&1?5:0),10)-5,m=r&1?1:-1;xx*=m;var body=(xx*xx)/7+((yy-1)*(yy-1))/12<1,tip=yy<=-2&&yy>=-4&&xx>=(-yy-3)&&xx<=(-yy-1);if(body||tip){var core=(xx*xx)/2.2+((yy-1)*(yy-1))/4<1;if(core)return(r+Math.floor((x+200+(r&1?5:0))/10))%2?0:3;return 2}
return A(xx)===4&&yy===0?6:1},
zigzag:function(x,y,w,h){var e=M(w-A(x),h-A(y));if(e<1)return 5;if(e<8){var t=(w-A(x)<h-A(y))?y:x,q=md(t,12)-6,f=A(q)+A(e-4);return e===1||e===7?2:f<2?3:f<4?0:1}if(e===8)return 5;
var k=Math.floor((y+A(x)+400)/4);if(md(A(x)+k*2,4)===0)return 5;return[0,2,1,3,0,4,2,8][md(k,8)]}
};
function medal2(x,y){var a=A(x),b=A(y);if(a+b>6)return -1;if(a+b===6)return 5;if(a+b>=4)return 2;return a+b<2?0:3}
function rug(cv,name,o){
var w=o.w,h=o.h,p=o.px,top=o.fringe||0,W=w*2+1,H=h*2+1,cw=W*p,ch=(H+top*2)*p;cv.width=cw;cv.height=ch;var g=cv.getContext('2d'),im=g.createImageData(cw,ch),B=im.data,fn=D[name],n=W*H,col=new Uint8Array(n),hurt=new Uint8Array(n),st=new Float32Array(n),shown=new Int16Array(n).fill(-1),own=new Uint8Array(n);
var tone=new Float32Array(H*9);for(var y=0;y<H;y++)for(var c=0;c<9;c++)tone[y*9+c]=(N1(y*.07+c*31)-.5)*.42+(R(y,c+90)-.5)*.07;
var tex=[];for(var v=0;v<3;v++){var t=new Float32Array(p*p);for(var yy=0;yy<p;yy++)for(var xx=0;xx<p;xx++){var fx=(xx+.5)/p,fy=(yy+.5)/p,sx=A(fx-.5)*2,lobe=Math.sin(Math.min(1,A(fx-.27)<A(fx-.73)?A(fx-.27)/.27:A(fx-.73)/.27)*1.57);t[yy*p+xx]=(1.13-.3*lobe*lobe-.26*Math.pow(fy,3)-(sx>.86?.1:0)+(fy<.2?.07:0))*(1+(R(xx+v*13,yy*7+v)-.5)*.24)}tex.push(t)}
for(y=0;y<H;y++)for(var x=0;x<W;x++){var i=y*W+x;col[i]=fn(x-w,y-h,w,h);if(o.hurt){var q=o.hurt,dx=(x-q[0])/q[2],dy=(y-q[1])/q[3],d=Math.sqrt(dx*dx+dy*dy)+(N2(x*.16,y*.16)-.5)*.62+(N2(x*.5,y*.5)-.5)*.2;hurt[i]=d<.62?2:d<1.06?1:0}}
// where each warp has snapped
var snapT=new Float32Array(W*2),snapB=new Float32Array(W*2);if(o.hurt)for(x=0;x<W*2;x++){snapT[x]=2+R(x,11)*13;snapB[x]=1+R(x,12)*7;if(R(x,13)>.86){snapT[x]=99}}
var a0=new Int16Array(n),b0=new Int16Array(n);if(o.hurt)for(x=0;x<W;x++){var run=0;for(y=0;y<H;y++){i=y*W+x;run=hurt[i]===2?run+1:0;a0[i]=run}run=0;for(y=H-1;y>=0;y--){i=y*W+x;run=hurt[i]===2?run+1:0;b0[i]=run}}
function knot(i,s){// s: 0..100 state. whole knots use dirt = 100-s, holes: <50 gap, <100 warp and weft, 100 knot
var x=i%W,y=(i/W)|0,hr=hurt[i],X0=x*p,Y0=(y+top)*p,dirt=0,mode=0;if(hr===2){mode=s<50?2:s<100?1:0}else if(hr===1){mode=s<100?3:0;dirt=s<100?.5:0}else dirt=1-s/100;
var C=PAL[col[i]],tn=1+tone[y*9+col[i]]+(R(x,y)-.5)*.16,r=C[0]*tn,gg=C[1]*tn,b=C[2]*tn;if(dirt){var l=(r*.3+gg*.59+b*.11);var k=dirt*.42;r=r*(1-k)+(l*.6+34)*k;gg=gg*(1-k)+(l*.58+27)*k;b=b*(1-k)+(l*.5+18)*k;var dk=1-.1*dirt;r*=dk;gg*=dk;b*=dk}
var T=tex[(R(x,y+500)*3)|0];
for(var yy=0;yy<p;yy++)for(var xx=0;xx<p;xx++){var e=((Y0+yy)*cw+X0+xx)*4,m=T[yy*p+xx],q0=r,q1=gg,q2=b,al=255;
if(mode===3){var fx=(xx+.5)/p,fy=(yy+.5)/p,wr=A(A(fx-.5)-.25)<.13,lo=N2((X0+xx)*.09,(Y0+yy)*.09);if(lo>.36&&(fy>.62||wr&&fy>.3)){q0=196;q1=178;q2=142;m=(wr?.92:.68)+(R(X0+xx,Y0+yy)-.5)*.2}else{q0=r*.74+40;q1=gg*.74+32;q2=b*.74+24;m=m*.55+.36}}
else if(mode){var hx=(xx+.5)/p*2,wi=hx|0,ff=hx-wi-.5,on=A(ff)<.27,wx=x*2+wi,sag=mode===2?1:0;if(mode===2){var tt=a0[i]+(yy/p),bb=b0[i]-(yy/p);on=A(ff+Math.sin(tt*.7+wx)*.14)<.25&&(tt<snapT[wx]||bb<snapB[wx])}
var we=(yy+.5)/p,wf=mode===1&&A(we-.5)<.3;if(wf){var over=(x*2+wi+y)&1;if(over||!on){q0=206;q1=188;q2=152;m=1.02-A(we-.5)*1.1}else{q0=226;q1=210;q2=176;m=1-A(ff)*1.2}}else if(on){q0=226;q1=209;q2=174;m=1.04-A(ff)*1.5}else{var sh=a0[i]<3?.42:.6;if(mode===1)sh=.34;q0=o.back[0]*sh;q1=o.back[1]*sh;q2=o.back[2]*sh;m=1}}
B[e]=q0*m;B[e+1]=q1*m;B[e+2]=q2*m;B[e+3]=al}}
function ends(){if(!top)return;for(var s=0;s<2;s++)for(var x=0;x<W*2;x++){var L=(top-1.4)*p*(.62+R(x>>1,s+40)*.38),ph=R(x>>1,s+50)*6;for(var yy=0;yy<top*p;yy++){var d=yy/p;var Y=s?(top+H)*p+yy:top*p-1-yy;if(d<1.6){for(var xx=0;xx<p/2;xx++){var e=(Y*cw+x*p/2+xx)*4,m=.84+.26*Math.sin((xx/(p/2)+((yy/(p*.4))|0)*.5)*6.28);B[e]=214*m;B[e+1]=196*m;B[e+2]=158*m;B[e+3]=255}continue}if(yy>L)break;var cx=x*p/2+p/4+Math.sin(ph+d*.55)*(d-1.6)*.9;for(xx=-1;xx<=1;xx++){var q=Math.round(cx+xx);if(q<0||q>=cw)continue;e=(Y*cw+q)*4;m=xx?.74:.98;B[e]=222*m;B[e+1]=205*m;B[e+2]=168*m;B[e+3]=Math.max(B[e+3],xx?200:255)}}}}
var V=0;
function want(i,s){var x=i%W,y=(i/W)|0;if(own[i])return 100;if(!o.hurt)return 100;var hr=hurt[i];if(!hr)return Math.round(M(1,X(0,(s*4.6-(x/W)*.8+(R(x>>2,y>>2)-.5)*.14)*3))*10)*10;
var f=(o.hurt[1]+o.hurt[3]*1.1-y)/(o.hurt[3]*2.2);if(hr===1)return s>.52+f*.46?100:0;if(s>.52+f*.46)return 100;return s>.27+(1-f)*.22?60:0}
function paint(){var lo=1e9,hi=-1;for(var i=0;i<n;i++){var q=want(i,V);if(q!==shown[i]){shown[i]=q;knot(i,q);var y=(i/W)|0;if(y<lo)lo=y;if(y>hi)hi=y}}if(hi<0)return;g.putImageData(im,0,0,0,X(0,(lo+top)*p),cw,(hi-lo+1)*p)}
ends();paint();if(top)g.putImageData(im,0,0);
function left(){var k=0;for(var i=0;i<n;i++)if(hurt[i]&&shown[i]!==100)k++;return k}
return{set:function(s){V=s;paint()},wipe:function(){own.fill(0)},rub:function(cx,cy,r){var x0=cx/p,y0=cy/p-top;for(var y=X(0,Math.floor(y0-r));y<=M(H-1,y0+r);y++)for(var x=X(0,Math.floor(x0-r));x<=M(W-1,x0+r);x++)if((x-x0)*(x-x0)+(y-y0)*(y-y0)<r*r)own[y*W+x]=1;paint()},left:left}}
return{PAL:PAL,D:D,rug:rug}})();

(function(){var H=document.querySelector('[data-rk]');if(!H)return;var T=JSON.parse(H.dataset.rk),V=H.querySelector('.rk__v'),cv=V.querySelector('canvas'),r=H.querySelector('input'),say=H.querySelector('[data-say]'),ag=H.querySelector('[data-again]'),sp=[].slice.call(H.querySelectorAll('.rk__s span'));
var rug=UDK.rug(cv,'kazak',{w:62,h:95,px:8,fringe:8,hurt:[80,70,25,23],back:[221,164,58]});
function tell(){var v=+r.value,n=rug.left(),k=v<27?0:v<52?1:2,txt;if(n===0){txt=T.done}else if(v<.5&&!rubbed)txt=n.toLocaleString('en-US')+' knots worn or gone.';else txt=T.s[k]+' '+n.toLocaleString('en-US')+' knots to go.';say.textContent=txt;ag.hidden=!(n===0);sp.forEach(function(e,i){e.className=(n===0||(v>=.5&&i<=k))?'on':''})}
var rubbed=false,raf=0;function go(){raf=0;rug.set(r.value/100);tell()}r.addEventListener('input',function(){if(!raf)raf=requestAnimationFrame(go)});
function at(e){var q=cv.getBoundingClientRect();rug.rub((e.clientX-q.left)/q.width*cv.width,(e.clientY-q.top)/q.height*cv.height,7.5);rubbed=true;tell()}
var on=false;V.addEventListener('pointerdown',function(e){on=true;at(e)});V.addEventListener('pointermove',function(e){if(on)at(e)});['pointerup','pointercancel','pointerleave'].forEach(function(k){V.addEventListener(k,function(){on=false})});
ag.addEventListener('click',function(){rug.wipe();rubbed=false;r.value=0;go();r.focus()});go()})();
document.querySelectorAll('[data-kd]').forEach(function(c){UDK.rug(c,c.dataset.kd,c.dataset.kd==='kazak'?{w:62,h:89,px:4,fringe:3}:{w:30,h:42,px:8,fringe:3})});
(function(){var F=document.querySelector('[data-ft]');if(!F)return;var l=F.querySelector('#ftl'),s=F.querySelector('#fts'),li=[].slice.call(F.querySelectorAll('[data-l]')),o=F.querySelectorAll('output');
function ft(v){v=+v;return Math.floor(v)+(v%1?" 1/2":'')+' ft'}
function p(e){if(+s.value>+l.value){if(e&&e.target===s)l.value=s.value;else s.value=l.value}var n=0;li.forEach(function(x){var k=+x.dataset.l<=l.value*12&&+x.dataset.s<=s.value*12;x.className=k?'':'no';if(k)n++});o[0].textContent=ft(l.value);o[1].textContent=ft(s.value);
F.querySelector('.ft__n').textContent=n===0?'None of these '+li.length+' fit. Ask, there are hundreds more.':(n===li.length?'All ':n+' of ')+(n===li.length?'':'these ')+li.length+' fit in '+ft(l.value)+' by '+ft(s.value)+'.';
F.querySelector('[data-send]').href='mailto:'+F.dataset.mail+'?subject='+encodeURIComponent('A rug up to '+ft(l.value)+' by '+ft(s.value))+'&body='+encodeURIComponent('Hello Hagop,\n\nI am looking for an antique rug no bigger than '+ft(l.value)+' by '+ft(s.value)+'.\n\nThe room and the colors: ')}
l.addEventListener('input',p);s.addEventListener('input',p);p()})();
