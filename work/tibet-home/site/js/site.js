window.HOURS = [null,[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]],[["10:00","17:00"]]];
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

var SC2K=(function(){
var sc=document.createElement('canvas'),sx=sc.getContext('2d',{willReadFrequently:true});
var TB=new Float32Array(4096),sd=11,i;for(i=0;i<4096;i++){sd=(sd*16807)%2147483647;TB[i]=sd/2147483647}
function R(a,b){return TB[((a*57+b*131)&4095)]}function N(t){var a=Math.floor(t),u=t-a;u=u*u*(3-2*u);return TB[a&4095]*(1-u)+TB[(a+1)&4095]*u}
function hex(h){return[1,3,5].map(function(k){return parseInt(h.substr(k,2),16)})}function mx(a,b,t){return a.map(function(v,k){return v+(b[k]-v)*t})}
function grid(w,h,L){var G=new Uint8Array(w*h);sc.width=w;sc.height=h;L.forEach(function(l){sx.clearRect(0,0,w,h);sx.save();sx.fillStyle=sx.strokeStyle='#000';sx.lineCap='round';sx.lineJoin='round';l[1](sx,w,h);sx.restore();var D=sx.getImageData(0,0,w,h).data;for(var k=0;k<w*h;k++)if(D[k*4+3]>118)G[k]=l[0]});return G}
function paint(w,h,G,p,C,cut){var cv=document.createElement('canvas'),W=w*p,H=h*p;cv.width=W;cv.height=H;var x=cv.getContext('2d'),im=x.createImageData(W,H),D=im.data,X,Y;
 for(Y=0;Y<H;Y++){var ky=Y/p|0,fy=(Y-ky*p+.5)/p,ab=.93+.13*N(ky*.13+3)+.05*N(ky*.9);for(X=0;X<W;X++){var kx=X/p|0,g=G[ky*w+kx],e=(Y*W+X)*4;if(g===255){continue}
  var fx=(X-kx*p+.5)/p,c=C[g]||C[0],s=ab*(.90+.17*R(kx,ky)),d=Math.sin(3.1416*fx);
  s*=.66+.46*d*(1-fy*.42)+.10*(1-fy);s*=.93+.16*R(X*3+1,Y*7);
  if(kx<w-1&&G[ky*w+kx+1]!==g||ky<h-1&&G[(ky+1)*w+kx]!==g)s*=.84;else if(kx>0&&G[ky*w+kx-1]!==g)s*=1.07;
  D[e]=Math.min(255,c[0]*s);D[e+1]=Math.min(255,c[1]*s);D[e+2]=Math.min(255,c[2]*s);D[e+3]=255}}x.putImageData(im,0,0);return cv}
// one cloud, about 44 x 30, drawn round 0,0
function cloud(c,part){c.beginPath();if(part===0){[[-11,3,7.5],[0,-5,9],[11,2,7.5],[0,5,8]].forEach(function(q){c.moveTo(q[0]+q[2],q[1]);c.arc(q[0],q[1],q[2],0,7)});c.fill();c.beginPath();c.moveTo(12,6);c.bezierCurveTo(20,14,25,3,33,7);c.bezierCurveTo(26,8,24,18,10,12);c.fill();c.beginPath();c.moveTo(-10,9);c.bezierCurveTo(-18,17,-24,8,-31,13);c.bezierCurveTo(-24,14,-20,21,-6,13);c.fill()}
 else{c.lineWidth=1.9;[[-11,3,4.3,0],[0,-5,5.4,1],[11,2,4.3,2]].forEach(function(q){c.beginPath();for(var t=0;t<6.6;t+=.25){var r=q[2]*(1-t/8.2),a=t+q[3]*1.3;c[t?'lineTo':'moveTo'](q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r)}c.stroke()})}}
function band(a,b){return function(c,w,h){c.beginPath();c.rect(a,a,w-2*a,h-2*a);c.rect(b,b,w-2*b,h-2*b);c.fill('evenodd')}}
function pearls(at,r,st){return function(c,w,h){function d(x,y){c.beginPath();c.arc(x,y,r,0,7);c.fill()}var nx=Math.max(2,Math.round((w-2*at)/st)),ny=Math.max(2,Math.round((h-2*at)/st)),k;for(k=0;k<=nx;k++){d(at+(w-2*at)*k/nx,at);d(at+(w-2*at)*k/nx,h-at)}for(k=1;k<ny;k++){d(at,at+(h-2*at)*k/ny);d(w-at,at+(h-2*at)*k/ny)}}}
function layers(n,w,h){var u=Math.min(w,h)/127,B=Math.max(4,Math.round(11*u)),L=[];
 if(n==='clouds'){var P=[],step=46*u,rows=Math.max(1,Math.round((h-2*B)/(38*u))),cl=Math.max(1,Math.round((w-2*B)/(62*u)));for(var r=0;r<rows;r++)for(var k=0;k<cl+(r%2);k++){var X=B+(w-2*B)*((k+.5)/cl-(r%2?.5/cl:0)),Y=B+(h-2*B)*(r+.5)/rows;P.push([X,Y,(r+k)%2?-1:1])}
  function ea(c,m){P.forEach(function(q){c.save();c.translate(q[0],q[1]);c.scale(.94*u*q[2],.94*u);cloud(c,m);c.restore()})}
  L.push([1,function(c){ea(c,0)}],[3,function(c){ea(c,1)}],[2,band(0,B)],[3,pearls(B/2,1.9*u,8.4*u)],[1,band(B,B+Math.max(1,2*u))])}
 else if(n==='tiger'){L.push([1,function(c){var gap=13.5*u,m=w/2;for(var y=B-gap,q=0;y<h;y+=gap,q++){for(var s=-1;s<2;s+=2){var a=q*1.7+(s>0?.4:0),e=m-B,amp=4.2*u;
   c.beginPath();c.moveTo(m+s*e,y);c.bezierCurveTo(m+s*e*.76,y-amp*(1+Math.sin(a)*.5),m+s*e*.55,y+amp*2.1,m+s*e*(.24+.08*Math.sin(a*2)),y+amp*.8);c.bezierCurveTo(m+s*e*.54,y+amp*3.1,m+s*e*.76,y+amp*.9,m+s*e,y+5.4*u);c.fill();
   c.beginPath();c.moveTo(m,y+gap*.42);c.bezierCurveTo(m+s*e*.16,y+gap*.30,m+s*e*.28,y+gap*.95,m+s*e*(.50+.07*Math.sin(a*3)),y+gap*.86);c.bezierCurveTo(m+s*e*.28,y+gap*1.32,m+s*e*.14,y+gap*.76,m,y+gap*.80);c.fill()}}}],[2,band(0,B)],[1,band(B,B+Math.max(1,2*u))],[3,band(Math.max(1,2*u),Math.max(2,4*u))])}
 else if(n==='medallion'){var cx=w/2,cy=h/2,q=34*u;L.push([1,function(c){c.beginPath();c.arc(cx,cy,q,0,7);c.fill()}],[0,function(c){c.beginPath();c.arc(cx,cy,q*.86,0,7);c.fill()}],[2,function(c){for(var k=0;k<8;k++){c.save();c.translate(cx,cy);c.rotate(k*Math.PI/4);c.beginPath();c.ellipse(0,-q*.50,q*.185,q*.30,0,0,7);c.fill();c.restore()}}],[3,function(c){for(var k=0;k<8;k++){c.save();c.translate(cx,cy);c.rotate(k*Math.PI/4);c.beginPath();c.ellipse(0,-q*.48,q*.07,q*.16,0,0,7);c.fill();c.restore()}c.beginPath();c.arc(cx,cy,q*.17,0,7);c.fill()}],
   [1,function(c){[[0,0],[1,0],[0,1],[1,1]].forEach(function(s){c.save();c.translate(s[0]?w-B:B,s[1]?h-B:B);c.scale(s[0]?-u:u,s[1]?-u:u);c.lineWidth=2.6;c.lineCap='butt';c.lineJoin='miter';c.beginPath();c.moveTo(4,32);c.lineTo(4,4);c.lineTo(32,4);c.moveTo(9.5,26);c.lineTo(9.5,9.5);c.lineTo(26,9.5);c.lineTo(26,20);c.lineTo(16,20);c.lineTo(16,15);c.moveTo(9.5,26);c.lineTo(20,26);c.stroke();c.restore()})}],
   [1,function(c){var n=Math.floor((h/2-q-B-14*u)/(20*u));for(var k=1;k<=n;k++)[-1,1].forEach(function(s){c.save();c.translate(cx,cy+s*(q+8*u+k*20*u-10*u));c.scale(.62*u,.62*u);cloud(c,0);c.restore()})}],
   [2,band(0,B)],[3,function(c){c.lineWidth=1.7*u;c.lineCap='butt';c.lineJoin='miter';function run(len,m){var st=len/Math.max(2,Math.round(len/(12*u)));for(var x=0;x<len-.1;x+=st){m(x,st)}}var a=2.7*u,b=B-2.7*u;run(w,function(x,s){[0,1].forEach(function(o){c.save();if(o){c.translate(0,h);c.scale(1,-1)}c.beginPath();c.moveTo(x+s*.1,b);c.lineTo(x+s*.1,a);c.lineTo(x+s*.72,a);c.lineTo(x+s*.72,b);c.lineTo(x+s*.40,b);c.stroke();c.restore()})});run(h,function(y,s){[0,1].forEach(function(o){c.save();if(o){c.translate(w,0);c.scale(-1,1)}c.beginPath();c.moveTo(b,y+s*.1);c.lineTo(a,y+s*.1);c.lineTo(a,y+s*.72);c.lineTo(b,y+s*.72);c.lineTo(b,y+s*.40);c.stroke();c.restore()})})}],[1,band(B,B+Math.max(1,2*u))])}
 else if(n==='stripes'){L.push([1,function(c){var y=0,k=0,H=[14,3,3,9,3,20,5,5,3,11];while(y<h){if(k%2===0)c.fillRect(0,Math.round(y),w,Math.round(H[k%10]*u));y+=H[k%10]*u;k++}}],[2,function(c){for(var y=22*u;y<h;y+=76*u){c.fillRect(0,Math.round(y),w,Math.round(9*u));c.fillRect(0,Math.round(y+33*u),w,Math.max(1,Math.round(2*u)))}}],[3,function(c){for(var y=26*u;y<h;y+=76*u)c.fillRect(0,Math.round(y),w,Math.max(1,Math.round(2*u)))}])}
 else{L.push([2,band(0,B*1.2)],[1,band(B*1.2,B*1.2+Math.max(1,2.5*u))],[1,band(B*1.9,B*1.9+Math.max(1,1.5*u))])}
 return L}
function design(n,w,h,sh){var G=grid(w,h,layers(n,w,h));if(sh==='round'){var u=Math.min(w,h)/127,B=11*u;for(var y=0;y<h;y++)for(var x=0;x<w;x++){var a=(x+.5-w/2)/(w/2),b=(y+.5-h/2)/(h/2),r=Math.hypot(a,b),m=(1-r)*Math.min(w,h)/2,k=y*w+x;if(m<0)G[k]=255;else if(n!=='stripes'){if(m<B)G[k]=n==='clouds'||n==='medallion'?(Math.abs(m-B/2)<2.2*u&&Math.sin(Math.atan2(b,a)*48)>0?3:2):2;else if(m<B+2*u)G[k]=1;else if(x<B+2*u||y<B+2*u||x>=w-B-2*u||y>=h-B-2*u)G[k]=0}}}return G}
// little pictures of the work, knotted too
var ink=[34,30,40],S={
pot:{C:['#e8b33c','#8c3a22','#b8552e','#a81f3a','#e8dcc0','#6b4526','#f3dfae','#d64a5a'],L:[[6,function(c){c.lineWidth=1.5;[[14,9],[23,6],[32,9]].forEach(function(q){c.beginPath();c.moveTo(q[0],20);c.bezierCurveTo(q[0]-4,16,q[0]+4,13,q[0],q[1]);c.stroke()})}],[1,function(c){c.beginPath();c.moveTo(6,24);c.lineTo(40,24);c.bezierCurveTo(40,40,33,42,23,42);c.bezierCurveTo(13,42,6,40,6,24);c.fill()}],[2,function(c){c.beginPath();c.moveTo(9,26);c.lineTo(21,26);c.bezierCurveTo(16,30,16,37,19,41);c.bezierCurveTo(12,40,9,36,9,26);c.fill();c.fillRect(4,22,38,3)}],[3,function(c){c.beginPath();c.ellipse(23,22.5,16,2.6,0,0,7);c.fill()}],[5,function(c){c.fillRect(2,13,42,3)}],[7,function(c){c.lineWidth=2;[[17,0],[21,0],[25,0],[29,0]].forEach(function(q){c.beginPath();c.moveTo(q[0],12);c.lineTo(q[0],23);c.stroke()})}],[3,function(c){c.fillRect(15,17,16,2)}]]},
sun:{C:['#2f6f9f','#f2c230','#f3ead2','#c22f3c','#e08a1e','#3b8a78','#6b4526','#24597f'],L:[[1,function(c){c.beginPath();c.arc(33,12,6,0,7);c.fill();c.lineWidth=1.5;for(var k=0;k<12;k++){var a=k*Math.PI/6;c.beginPath();c.moveTo(33+Math.cos(a)*8.5,12+Math.sin(a)*8.5);c.lineTo(33+Math.cos(a)*11.5,12+Math.sin(a)*11.5);c.stroke()}}],[2,function(c){c.lineWidth=1.2;c.beginPath();c.moveTo(0,20);c.quadraticCurveTo(23,25,46,20);c.stroke()}],[3,function(c){skein(c,9,21)}],[4,function(c){skein(c,19.5,22)}],[5,function(c){skein(c,30,22)}],[2,function(c){skein(c,40,21)}],[7,function(c){c.fillRect(0,43,46,3)}]]},
spindle:{C:['#c8452e','#f3e7c8','#6b3f1e','#e7cf9a','#8d2c1c','#fff7df'],L:[[2,function(c){c.fillRect(22,3,2.2,40);c.beginPath();c.ellipse(23,35,10,3,0,0,7);c.fill()}],[1,function(c){c.beginPath();c.moveTo(21,12);c.bezierCurveTo(12,20,12,27,18,32);c.lineTo(28,32);c.bezierCurveTo(34,27,34,20,25,12);c.fill()}],[3,function(c){c.lineWidth=1.2;for(var y=15;y<32;y+=3.3){c.beginPath();c.moveTo(15,y+2);c.lineTo(31,y-1);c.stroke()}}],[1,function(c){c.lineWidth=1.5;c.beginPath();c.moveTo(24,6);c.bezierCurveTo(33,4,36,10,45,3);c.stroke();c.beginPath();c.arc(43,5,5.5,0,7);c.fill()}]]},
loom:{C:['#21406e','#f3e7c8','#7a4a22','#d9542f','#f0b43a','#e9dcc0','#3f8f86'],L:[[1,function(c){for(var x=9;x<38;x+=3)c.fillRect(x,5,1,24)}],[3,function(c){c.fillRect(8,26,30,18)}],[4,function(c){c.fillRect(8,30,30,3);c.fillRect(8,38,30,3)}],[6,function(c){for(var x=10;x<37;x+=6){c.beginPath();c.moveTo(x,37.5);c.lineTo(x+2.5,33);c.lineTo(x+5,37.5);c.fill()}}],[2,function(c){c.fillRect(3,0,5,46);c.fillRect(38,0,5,46);c.fillRect(0,2,46,4)}],[1,function(c){c.fillRect(6,24,34,1.5)}],[4,function(c){c.beginPath();c.arc(16,14,3,0,7);c.fill()}],[3,function(c){c.beginPath();c.arc(25,17,3,0,7);c.fill()}],[6,function(c){c.beginPath();c.arc(32,12,3,0,7);c.fill()}]]},
shears:{C:['#3b8a78','#1d2630','#dfe6e6','#eab33c','#2c6e60','#aab8ba'],L:[[4,function(c){for(var y=30;y<46;y+=3)for(var x=(y%2)*2;x<46;x+=4)c.fillRect(x,y,2,2)}],[3,function(c){c.lineWidth=3;c.beginPath();c.moveTo(6,37);c.bezierCurveTo(14,31,20,42,28,37);c.bezierCurveTo(33,34,38,38,41,36);c.stroke()}],[2,function(c){c.beginPath();c.moveTo(43,26);c.lineTo(21,17);c.lineTo(20,23);c.fill()}],[5,function(c){c.beginPath();c.moveTo(43,29);c.lineTo(20,24);c.lineTo(20,30);c.fill()}],[1,function(c){c.lineWidth=3;c.beginPath();c.moveTo(21,20);c.lineTo(10,16);c.bezierCurveTo(1,13,1,32,10,30);c.lineTo(21,27);c.stroke()}]]}};
function skein(c,x,y){c.beginPath();c.moveTo(x-1.5,y);c.bezierCurveTo(x-6,y+8,x-4.5,y+17,x,y+18);c.bezierCurveTo(x+4.5,y+17,x+6,y+8,x+1.5,y);c.fill()}
function scene(n,p){var q=S[n];return paint(46,46,grid(46,46,q.L),p,q.C.map(hex))}
return{grid:grid,paint:paint,design:design,scene:scene,hex:hex,mx:mx,R:R,N:N}})();

(function(){var H=document.querySelector('[data-knot]');if(!H)return;var K=SC2K,O=JSON.parse(H.dataset.knot),Y=O.y.map(function(q){return K.hex(q[1])}),cv=H.querySelector('.kn__l canvas'),x=cv.getContext('2d'),W=820,N=1080,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var st={d:0,c:O.d[0][2].slice(),p:0,w:9,h:12,sh:'rect'},DONE=.76,P=5,C=127,RW=196,X0=(W-C*P)/2|0,Y0=N-RW*P+26,TOP=62;
function cols(c){var a=Y[c[0]],b=Y[c[1]],e=Y[c[2]],l=function(q){return q[0]*.3+q[1]*.59+q[2]*.11},f=Math.abs(l(e)-l(b))>46?e:K.mx(e,l(b)>120?[30,20,20]:[255,244,220],.45);return[a,b,e,f]}
// wood, drawn once
function wood(w,h,a,b,up){var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d'),im=g.createImageData(w,h),D=im.data,A=K.hex(a),B=K.hex(b);for(var y=0;y<h;y++)for(var X=0;X<w;X++){var u=up?X:y,v=up?y:X,L=up?w:h,t=.5+.5*Math.sin(u*.42+K.N(v*.011+u*.09)*7+K.N(v*.05)*1.2),q=K.R(u*3,v>>3)*.18,sh=Math.pow(Math.sin(Math.PI*(u+.6)/L),.55),o=K.mx(A,B,Math.min(1,t*.7+q)),e=(y*w+X)*4,s=.34+.78*sh*(u<L*.42?1.05:.93);D[e]=o[0]*s;D[e+1]=o[1]*s;D[e+2]=o[2]*s;D[e+3]=255}g.putImageData(im,0,0);return c}
var post=wood(76,N,'#4c2a14','#a8703a',1),beam=wood(W,66,'#4a2812','#a56b35',0),stick=wood(C*P+60,13,'#7a4d25','#d9a866',0),rug;
function make(){rug=K.paint(C,RW,K.design(O.d[st.d][0],C,RW),P,cols(st.c))}
function draw(f){var top=Y0+Math.round((1-f)*RW)*P,i,c=cols(st.c),g;x.clearRect(0,0,W,N);
 g=x.createLinearGradient(0,0,0,N);g.addColorStop(0,'rgba(0,0,0,.30)');g.addColorStop(.5,'rgba(0,0,0,.16)');x.fillStyle=g;x.fillRect(40,0,W-80,N);
 for(i=0;i<=C;i++){var X=X0+i*P,j=K.R(i,3);x.fillStyle='rgba(6,10,22,.5)';x.fillRect(X+1.6,TOP,1.6,top-TOP);x.fillStyle=j>.5?'#e9dcc0':'#d6c6a4';x.fillRect(X,TOP,1.9,top-TOP)}
 // heddle stick and its loops
 var hy=TOP+(top-TOP)*.36;if(top-TOP>150){for(i=0;i<=C;i+=2){x.strokeStyle='rgba(250,240,214,.85)';x.lineWidth=1.3;x.beginPath();x.moveTo(X0+i*P+1,hy+9);x.quadraticCurveTo(X0+i*P+4,hy+25,X0+i*P+1,hy+34);x.stroke()}x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X0-30,hy+9,C*P+60,6);x.drawImage(stick,X0-30,hy-4)}
 x.drawImage(rug,0,top-Y0,C*P,N-top,X0,top,C*P,N-top);
 // selvedge
 [X0-7,X0+C*P-1].forEach(function(s){for(var y=top;y<N;y+=5){x.fillStyle=y/5%2>1?'rgb('+c[2].map(function(v){return v*.8|0})+')':'rgb('+c[2].map(function(v){return Math.min(255,v*1.04)|0})+')';x.beginPath();x.ellipse(s+4,y+2.5,4.6,3.2,-.35,0,7);x.fill()}});
 g=x.createLinearGradient(X0,0,X0+C*P,0);g.addColorStop(0,'rgba(8,6,20,.42)');g.addColorStop(.09,'rgba(8,6,20,.06)');g.addColorStop(.3,'rgba(255,236,200,.10)');g.addColorStop(.72,'rgba(8,6,20,.02)');g.addColorStop(1,'rgba(8,6,20,.40)');x.fillStyle=g;x.fillRect(X0-7,top,C*P+14,N-top);
 // the row being worked: yarn looped over an iron rod
 if(f<1){x.fillStyle='rgba(0,0,0,.42)';x.fillRect(X0-6,top-1,C*P+12,8);x.fillStyle='#5d6470';x.fillRect(X0-46,top-9,C*P+92,6.5);x.fillStyle='#c4cbd6';x.fillRect(X0-46,top-8.3,C*P+92,1.7);var row=Math.round((1-f)*RW),src=x.getImageData(X0,Math.min(N-1,top+12),C*P,1).data;for(i=0;i<C;i++){var e=(i*P+2)*4;x.fillStyle='rgb('+src[e]+','+src[e+1]+','+src[e+2]+')';x.beginPath();x.ellipse(X0+i*P+2.6,top-5,2.7,8.4,.12,0,7);x.fill();x.fillStyle='rgba(255,255,255,.26)';x.fillRect(X0+i*P+1.6,top-11,1.1,6)}}
 // yarn balls
 if(top-TOP>170)[[.24,1,.60],[.50,0,.72],[.77,2,.56]].forEach(function(q){var bx=X0+C*P*q[0],by=Math.min(TOP+(top-TOP)*q[2]+30,top-62),r=33,o=c[q[1]];x.strokeStyle='rgb('+o.map(function(v){return v*.92|0})+')';x.lineWidth=3;x.beginPath();x.moveTo(bx,TOP-6);x.lineTo(bx,by-r+3);x.stroke();x.beginPath();x.moveTo(bx+10,by+r-7);x.quadraticCurveTo(bx+22,by+r+20,bx+15,top-6);x.stroke();x.fillStyle='rgba(4,6,16,.42)';x.beginPath();x.ellipse(bx+8,by+9,r,r,0,0,7);x.fill();
  g=x.createRadialGradient(bx-11,by-13,4,bx,by,r);g.addColorStop(0,'rgb('+K.mx(o,[255,255,255],.30).map(Math.round)+')');g.addColorStop(.55,'rgb('+o.map(Math.round)+')');g.addColorStop(1,'rgb('+K.mx(o,[10,6,20],.52).map(Math.round)+')');x.fillStyle=g;x.beginPath();x.arc(bx,by,r,0,7);x.fill();x.save();x.beginPath();x.arc(bx,by,r,0,7);x.clip();x.lineWidth=1.3;for(var k=-6;k<7;k++){x.strokeStyle='rgba(10,6,20,.26)';x.beginPath();x.ellipse(bx+k*3,by-k*5,r*1.15,r*.5,.5,0,7);x.stroke();if(k%2){x.strokeStyle='rgba(255,255,255,.20)';x.beginPath();x.ellipse(bx-k*4,by+k*4,r*.45,r*1.2,.35,0,7);x.stroke()}}x.restore()});
 // frame
 x.fillStyle='rgba(0,0,0,.45)';x.fillRect(76,0,9,N);x.drawImage(post,0,0);x.drawImage(post,W-76,0);x.fillStyle='rgba(0,0,0,.42)';x.fillRect(0,62,W,12);x.drawImage(beam,0,0);
 for(i=0;i<=C;i+=1){x.fillStyle=i%2?'#e9dcc0':'#cdbb95';x.fillRect(X0+i*P-.6,6,3.2,58)}g=x.createLinearGradient(0,4,0,66);g.addColorStop(0,'rgba(20,10,4,.65)');g.addColorStop(.35,'rgba(255,240,205,.12)');g.addColorStop(1,'rgba(20,10,4,.62)');x.fillStyle=g;x.fillRect(X0-2,4,C*P+6,62);
 [[38,33],[W-38,33]].forEach(function(q){x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.arc(q[0]+2,q[1]+3,13,0,7);x.fill();g=x.createRadialGradient(q[0]-4,q[1]-5,1,q[0],q[1],13);g.addColorStop(0,'#c98f52');g.addColorStop(1,'#4a2812');x.fillStyle=g;x.beginPath();x.arc(q[0],q[1],12,0,7);x.fill()})}
var raf;function weave(){make();cancelAnimationFrame(raf);if(still){draw(DONE);return}var t0=0;raf=requestAnimationFrame(function go(t){t0=t0||t;var u=Math.min(1,(t-t0)/1500);draw(DONE*(.10+.90*(1-Math.pow(1-u,1.7))));if(u<1)raf=requestAnimationFrame(go)})}
var DB=[].slice.call(H.querySelectorAll('[data-d]')),PB=[].slice.call(H.querySelectorAll('[data-p]')),YB=[].slice.call(H.querySelectorAll('[data-y]')),say=H.querySelector('[data-say]');
function thumbs(){DB.forEach(function(b,i){var c=b.querySelector('canvas'),m=K.paint(52,68,K.design(O.d[i][0],52,68),3,cols(i===st.d?st.c:O.d[i][2]));c.getContext('2d').drawImage(m,0,0)})}
function words(){return O.y[st.c[0]][0]+' ground, '+O.y[st.c[1]][0].toLowerCase()+' pattern, '+O.y[st.c[2]][0].toLowerCase()+' border'}
function ui(){DB.forEach(function(b,i){b.setAttribute('aria-pressed',i===st.d)});PB.forEach(function(b,i){b.setAttribute('aria-pressed',i===st.p);b.querySelector('i').style.background=O.y[st.c[i]][1]});YB.forEach(function(b,i){b.setAttribute('aria-pressed',i===st.c[st.p])});say.textContent=words()+'.';if(floor)floor()}
DB.forEach(function(b,i){b.addEventListener('click',function(){st.d=i;st.c=O.d[i][2].slice();weave();thumbs();ui()})});PB.forEach(function(b,i){b.addEventListener('click',function(){st.p=i;ui()})});YB.forEach(function(b,i){b.addEventListener('click',function(){st.c[st.p]=i;make();draw(DONE);thumbs();ui()})});
// the room, drawn upright in feet and turned on wide screens
var F=document.querySelector('[data-floor]'),floor=null;if(F){var fc=F.querySelector('canvas'),fx=fc.getContext('2d'),iw=F.querySelector('#fw'),ih=F.querySelector('#fh'),wide=matchMedia('(min-width:700px)'),RWf=26,RHf=36,S=26,queued=0;st.w=+iw.value;st.h=+ih.value;
 var plank;function planks(){plank=document.createElement('canvas');plank.width=RWf*S;plank.height=RHf*S;var g=plank.getContext('2d'),bw=S*.42;for(var i=0;i*bw<RWf*S;i++){var y=-K.R(i,9)*6*S,k=0;while(y<RHf*S){var l=(4+K.R(i,k+20)*4)*S,v=K.R(i*3,k*7);g.fillStyle='rgb('+K.mx([196,158,112],[222,190,146],v).map(Math.round)+')';g.fillRect(i*bw,y,bw+1,l);g.fillStyle='rgba(90,56,24,.10)';for(var q=0;q<4;q++)g.fillRect(i*bw+K.R(i+q,k)*bw,y,1,l);g.fillStyle='rgba(80,48,20,.42)';g.fillRect(i*bw,y,.8,l);g.fillRect(i*bw,y,bw,1);y+=l;k++}}}
 function rr(X,Y,w,h,r,c){fx.beginPath();r=Math.min(r,w/2,h/2);fx.moveTo(X+r,Y);fx.arcTo(X+w,Y,X+w,Y+h,r);fx.arcTo(X+w,Y+h,X,Y+h,r);fx.arcTo(X,Y+h,X,Y,r);fx.arcTo(X,Y,X+w,Y,r);fx.fillStyle=c;fx.fill()}
 function sh(b,o){fx.shadowColor='rgba(20,14,10,.42)';fx.shadowBlur=b;fx.shadowOffsetX=o;fx.shadowOffsetY=o}function no(){fx.shadowColor='transparent'}
 function sofa(cx,cy,w,a){fx.save();fx.translate(cx*S,cy*S);fx.rotate(a);w*=S;var h=3*S;sh(16,6);rr(-w/2,-h/2,w,h,9,'#5f7480');no();rr(-w/2,-h/2,w,h*.27,8,'#7d929d');rr(-w/2,-h/2,h*.23,h,8,'#748a96');rr(w/2-h*.23,-h/2,h*.23,h,8,'#748a96');var n=Math.max(1,Math.round(w/S/2.6)),s=(w-h*.5)/n;for(var i=0;i<n;i++){rr(-w/2+h*.25+i*s+1,-h*.21,s-2,h*.66,6,'#8ca0aa');rr(-w/2+h*.25+i*s+4,-h*.19,s-10,h*.5,6,'rgba(255,255,255,.12)')}if(n>1){rr(-w/2+h*.3,-h*.26,h*.4,h*.3,7,'#d9a441');rr(w/2-h*.72,-h*.26,h*.4,h*.3,7,'#b8472f')}fx.restore()}
 function room(){queued=0;var L=wide.matches,a=RWf*S,b=RHf*S;if(!plank)planks();fc.width=L?b:a;fc.height=L?a:b;fx.save();if(L){fx.translate(b,0);fx.rotate(Math.PI/2)}fx.drawImage(plank,0,0);
  var g=fx.createLinearGradient(0,0,a,b*.6);g.addColorStop(0,'rgba(255,248,226,.34)');g.addColorStop(1,'rgba(40,24,10,.16)');fx.fillStyle=g;fx.fillRect(0,0,a,b);
  var w=st.w,h=st.h,q=2,m=K.paint(Math.round(w*S/q),Math.round(h*S/q),K.design(O.d[st.d][0],Math.round(w*S/q),Math.round(h*S/q),st.sh),q,cols(st.c));fx.save();sh(9,3);fx.drawImage(m,Math.round((RWf-w)/2*S),Math.round((RHf-h)/2*S));no();fx.restore();
  sofa(13,12.2,7.5,0);sofa(9.4,21.4,3.1,Math.PI*.94);sofa(16.6,21.4,3.1,Math.PI*1.06);
  sh(14,5);rr(10.8*S,15.8*S,4.4*S,2.4*S,8,'#6b4122');no();rr(10.9*S,15.9*S,4.2*S,2.2*S,7,'#8a5a32');rr(11.4*S,16.3*S,1.2*S,.9*S,2,'#e8e0cc');rr(11.5*S,16.4*S,1.2*S,.9*S,2,'#c2513a');fx.fillStyle='#dfe7e4';fx.beginPath();fx.arc(14.2*S,17*S,.42*S,0,7);fx.fill();
  // table for four
  [[0,-2.6],[2.6,0],[0,2.6],[-2.6,0]].forEach(function(p){sh(8,3);rr((13+p[0]-.75)*S,(29+p[1]-.75)*S,1.5*S,1.5*S,7,'#a67a4a');no();rr((13+p[0]-.6)*S,(29+p[1]-.6)*S,1.2*S,1.2*S,6,'#c49a68')});sh(16,6);fx.fillStyle='#7c4f2b';fx.beginPath();fx.arc(13*S,29*S,2.2*S,0,7);fx.fill();no();fx.fillStyle='#97663c';fx.beginPath();fx.arc(13*S,29*S,2.08*S,0,7);fx.fill();fx.fillStyle='#f0ead8';fx.beginPath();fx.arc(13*S,29*S,.5*S,0,7);fx.fill();fx.fillStyle='#4f7d4e';[[0,0],[.35,.1],[-.2,.32],[-.1,-.36]].forEach(function(p){fx.beginPath();fx.arc((13+p[0])*S,(29+p[1])*S,.27*S,0,7);fx.fill()});
  // plant, sideboard, walls
  sh(10,4);rr(8*S,.9*S,10*S,1.6*S,4,'#8a5a32');no();rr(8.1*S,1*S,9.8*S,1.35*S,3,'#a8743f');fx.fillStyle='#39694a';for(var k=0;k<9;k++){fx.save();fx.translate(2.6*S,3*S);fx.rotate(k*.7);fx.beginPath();fx.ellipse(.75*S,0,.85*S,.27*S,0,0,7);fx.fillStyle=k%2?'#39694a':'#4d8560';fx.fill();fx.restore()}
  fx.strokeStyle='#2a2f3c';fx.lineWidth=.6*S;fx.strokeRect(.2*S,.2*S,a-.4*S,b-.4*S);fx.fillStyle='#cfe3ee';[[7],[19.5]].forEach(function(p){fx.fillRect(a-.42*S,p[0]*S,.34*S,8*S)});fx.restore();
  F.querySelector('[data-sz]').textContent=w+' by '+h+' ft';var ar=st.sh==='round'?Math.round(Math.PI*w*h/4):w*h;F.querySelector('[data-sq]').textContent=(st.sh==='round'?(w===h?'Round, ':'Oval, '):'')+ar+' square feet. '+O.d[st.d][1]+' in '+O.y[st.c[0]][0].toLowerCase()+', '+O.y[st.c[1]][0].toLowerCase()+' and '+O.y[st.c[2]][0].toLowerCase()+'.';
  F.querySelectorAll('[data-sh]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.sh===st.sh)});
  F.querySelector('[data-send]').href='mailto:'+F.dataset.mail+'?subject='+encodeURIComponent('A custom rug, '+w+' by '+h+' feet')+'&body='+encodeURIComponent('Hello,\n\nI would like to ask about a custom rug.\n\nDesign idea: '+O.d[st.d][1]+'\nYarn: '+words()+'\nSize: '+w+' by '+h+' feet'+(st.sh==='round'?', round or oval':'')+'\n\nCould I come by and see yarn samples?\n')}
 floor=function(){if(!queued)queued=requestAnimationFrame(room)};
 function pull(){st.w=+iw.value;st.h=+ih.value;floor()}iw.addEventListener('input',pull);ih.addEventListener('input',pull);F.querySelectorAll('[data-sh]').forEach(function(b){b.addEventListener('click',function(){st.sh=b.dataset.sh;floor()})});F.querySelectorAll('[data-try]').forEach(function(b){b.addEventListener('click',function(){var q=b.dataset.try.split(',');iw.value=q[0];ih.value=q[1];st.sh=q[2];pull()})});if(wide.addEventListener)wide.addEventListener('change',floor)}
document.querySelectorAll('[data-scene]').forEach(function(c){c.getContext('2d').drawImage(K.scene(c.dataset.scene,5),0,0)});
document.querySelectorAll('[data-pil]').forEach(function(c){var h=K.hex(c.dataset.pil),w=c.width/4|0,n=c.height/4|0;c.getContext('2d').drawImage(K.paint(w,n,K.design('plain',w,n),4,[h,K.mx(h,[20,14,24],.55),K.mx(h,[255,246,225],.30),h]),0,0)});
thumbs();ui();if(still||!('IntersectionObserver' in window)){make();draw(DONE)}else{make();draw(DONE*.1);weave()}
})();