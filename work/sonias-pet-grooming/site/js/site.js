window.HOURS = [[["09:00","19:00"]],[["09:00","19:00"]],null,[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]]];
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

(function(){var B=document.querySelector('[data-brush]');if(!B)return;var cv=B.querySelector('canvas'),g=cv.getContext('2d'),tool=B.querySelector('.br__b'),say=document.querySelector('[data-say]'),all=document.querySelector('[data-all]');
var C={"back":"#7a4122","dark":"#4e2712","light":"#b26a3a","chest":"#fbf1de","chestdark":"#d9c19a"},COL="#c9271b",DONE="Good dog. Next one, please.",ASK=say.textContent,BT=all.textContent;
var h=11;function R(){h=(h*1664525+1013904223)>>>0;return h/4294967296}
function mix(a,b,t){function p(c){return[1,3,5].map(function(i){return parseInt(c.slice(i,i+2),16)})}a=p(a);b=p(b);return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'}
var K=Math.PI/180;
// back to front. d: which way the hair lies, in degrees (90 is down, 180 is towards the tail)
var P=[
 {k:'tail',p:[[238,212],[190,176],[128,168],[72,196],[42,256],[50,322],[84,330],[104,286],[142,254],[196,250],[240,262]],d:function(x,y){return x>150?170:x>80?140:100},l:52,n:620,c:'back'},
 {k:'fh',p:[[262,330],[334,320],[340,392],[312,446],[304,500],[316,548],[326,564],[268,566],[262,510],[246,440],[240,384]],d:function(){return 94},l:26,n:330,c:'far'},
 {k:'ff',p:[[462,350],[532,350],[528,440],[522,540],[538,564],[474,566],[470,460]],d:function(){return 92},l:26,n:300,c:'farc'},
 {k:'body',p:[[214,226],[290,196],[400,192],[500,182],[580,214],[612,296],[588,376],[500,414],[392,404],[290,392],[216,356],[190,290]],d:function(x,y){return 112-(y-190)*.07},l:50,n:2300,c:'back'},
 {k:'belly',p:[[300,372],[400,392],[500,398],[584,366],[580,410],[500,440],[400,430],[310,410]],d:function(){return 96},l:44,n:420,c:'chest'},
 {k:'thigh',p:[[204,250],[288,262],[322,330],[306,404],[270,438],[214,430],[180,372],[178,300]],d:function(){return 104},l:44,n:760,c:'back'},
 {k:'hl',p:[[204,404],[284,410],[274,462],[262,502],[276,548],[288,566],[222,568],[216,512],[198,456]],d:function(){return 94},l:28,n:430,c:'chest'},
 {k:'fl',p:[[524,344],[600,336],[602,430],[590,540],[608,566],[540,568],[536,470]],d:function(){return 92},l:30,n:480,c:'chest'},
 {k:'neck',p:[[492,196],[548,128],[620,110],[664,160],[660,240],[630,330],[570,372],[520,330],[492,262]],d:function(x,y){return 108},l:52,n:900,c:'back'},
 {k:'bib',p:[[604,190],[658,176],[668,240],[640,330],[590,384],[560,352],[584,270]],d:function(){return 98},l:50,n:520,c:'chest'},
 {k:'skull',p:[[556,92],[596,48],[656,34],[708,56],[728,98],[716,146],[660,176],[592,168],[556,130]],d:function(x,y){return x>676?150:x>620?165:140},l:26,n:560,c:'back'},
 {k:'muz',p:[[694,86],[744,98],[790,116],[800,142],[780,172],[732,196],[688,196],[668,160],[676,114]],d:function(x,y){return y<128?172:112},l:26,n:420,c:'chest'},
 {k:'blaze',p:[[664,34],[700,52],[722,88],[704,96],[676,70]],d:function(){return 150},l:20,n:90,c:'chest'},
 {k:'beard',p:[[696,176],[782,168],[770,204],[738,232],[700,226]],d:function(){return 98},l:36,n:200,c:'chest'},
 {k:'ear',p:[[566,70],[614,62],[640,100],[640,168],[616,222],[584,226],[556,182],[548,116]],d:function(){return 94},l:46,n:520,c:'ear'}
];
var TON={back:[mix(C.back,C.dark,.55),C.back,mix(C.back,C.light,.5),C.light],far:[mix(C.dark,'#000000',.25),C.dark,mix(C.dark,C.back,.5),C.back],farc:[mix(C.chestdark,'#5b4a35',.45),mix(C.chestdark,'#5b4a35',.2),C.chestdark,mix(C.chestdark,C.chest,.4)],chest:[C.chestdark,mix(C.chestdark,C.chest,.55),C.chest,'#ffffff'],ear:[mix(C.dark,'#000000',.3),C.dark,mix(C.dark,C.back,.6),C.back]};
function sm(p,ctx){var n=p.length,i;ctx.beginPath();ctx.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);for(i=0;i<n;i++){var q=p[(i+1)%n];ctx.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+q[0])/2,(p[i][1]+q[1])/2)}ctx.closePath()}
function ins(p,x,y){var c=false;for(var i=0,j=p.length-1;i<p.length;j=i++){var a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
var S=[],tot=0;P.forEach(function(o,pi){var xs=o.p.map(function(q){return q[0]}),ys=o.p.map(function(q){return q[1]}),x0=Math.min.apply(0,xs),x1=Math.max.apply(0,xs),y0=Math.min.apply(0,ys),y1=Math.max.apply(0,ys),a=[],t=0;
 while(a.length<o.n&&t++<o.n*6){var x=x0+R()*(x1-x0),y=y0+R()*(y1-y0);if(!ins(o.p,x,y))continue;var z=(R()+R()+R()-1.5)*1.5;a.push({x:x,y:y,a:(o.d(x,y)+(R()-.5)*14)*K,z:z*1.7,b:(R()-.5)*2.4,l:o.l*(.65+R()*.6),m:1,t:Math.min(3,Math.floor(R()*4))})}
 a.sort(function(p,q){return p.y-q.y});S.push(a);tot+=a.length});
function draw(){g.setTransform(cv.width/860,0,0,cv.width/860,0,0);g.clearRect(0,0,860,600);g.lineCap='round';
 g.fillStyle='rgba(19,38,58,.2)';g.beginPath();g.ellipse(410,566,310,17,0,0,7);g.fill();
 P.forEach(function(o,pi){var T=TON[o.c];sm(o.p,g);g.fillStyle=T[1];g.fill();
  // four bands from top to bottom so lower hair lies over upper hair
  var a=S[pi],bands=5,sz=Math.ceil(a.length/bands);for(var b=bands-1;b>=0;b--){for(var t=0;t<4;t++){g.beginPath();for(var i=b*sz;i<Math.min(a.length,(b+1)*sz);i++){var s=a[i];if(s.t!==t)continue;var an=s.a+s.z*s.m,l=s.l*(1-.32*s.m),bx=s.b*s.m*l*.34,ex=s.x+Math.cos(an)*l,ey=s.y+Math.sin(an)*l;g.moveTo(s.x,s.y);g.quadraticCurveTo(s.x+Math.cos(an)*l*.5-Math.sin(an)*bx,s.y+Math.sin(an)*l*.5+Math.cos(an)*bx,ex,ey)}g.strokeStyle=T[t];g.lineWidth=2.5;g.stroke()}}
  if(o.k==='bib'){g.strokeStyle=COL;g.lineWidth=15;g.beginPath();g.moveTo(540,176);g.quadraticCurveTo(590,246,672,224);g.stroke();g.fillStyle='#f4c948';g.beginPath();g.arc(640,250,15,0,7);g.fill();g.strokeStyle='#b58a22';g.lineWidth=3;g.stroke()}
  if(o.k==='blaze'){eye()}
  if(o.k==='beard'){nose()}
 });}
function eye(){g.fillStyle='#160e0a';g.beginPath();g.ellipse(692,102,14,13,0,0,7);g.fill();g.fillStyle='#6b3d16';g.beginPath();g.arc(693,102,9,0,7);g.fill();g.fillStyle='#090505';g.beginPath();g.arc(694,102,6,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(697,97,3.6,0,7);g.fill()}
function nose(){g.fillStyle='#15100f';g.beginPath();g.moveTo(774,112);g.bezierCurveTo(796,102,814,112,812,128);g.bezierCurveTo(810,142,792,148,782,138);g.bezierCurveTo(772,132,768,118,774,112);g.fill();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=4;g.beginPath();g.moveTo(786,113);g.quadraticCurveTo(796,109,804,115);g.stroke();
 g.strokeStyle='#5b3320';g.lineWidth=5;g.beginPath();g.moveTo(790,144);g.quadraticCurveTo(782,172,734,168);g.stroke();
 g.fillStyle='#ef8a94';g.beginPath();g.moveTo(744,166);g.quadraticCurveTo(772,170,776,164);g.quadraticCurveTo(786,196,764,206);g.quadraticCurveTo(744,204,744,166);g.fill();g.strokeStyle='#cf5e6d';g.lineWidth=3;g.beginPath();g.moveTo(762,172);g.lineTo(764,196);g.stroke()}
var due=0;function redraw(){if(!due){due=1;requestAnimationFrame(function(){due=0;draw()})}}
function comb(x,y,r,q){var hit=0;S.forEach(function(a){a.forEach(function(s){var dx=s.x-x,dy=s.y+s.l*.3-y;if(s.m>0&&dx*dx+dy*dy<r*r){s.m=Math.max(0,s.m-q);hit=1}})});return hit}
function left(){var n=0;S.forEach(function(a){a.forEach(function(s){n+=s.m})});return n/tot}
function tell(){var l=left();if(l<.07){S.forEach(function(a){a.forEach(function(s){s.m=0})});say.textContent=DONE;all.textContent='Start again';return 1}say.textContent=l>.72?ASK:Math.round((1-l)*100)+'% brushed';all.textContent=BT;return 0}
function put(x,y){tool.style.left=x/8.6+'%';tool.style.top=y/6+'%'}
var last=null,busy=0;function go(e){var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*860,y=(e.clientY-b.top)/b.height*600;put(x,y);if(busy)return;if(last){var n=Math.max(1,Math.ceil(Math.hypot(x-last[0],y-last[1])/18));for(var i=1;i<=n;i++)comb(last[0]+(x-last[0])*i/n,last[1]+(y-last[1])*i/n,44,.4)}else comb(x,y,44,.4);last=[x,y];tell();redraw()}
cv.addEventListener('pointerdown',function(e){last=null;go(e)});cv.addEventListener('pointermove',go);cv.addEventListener('pointerleave',function(){last=null});
function reset(){S.forEach(function(a){a.forEach(function(s){s.m=1})});for(var x=236;x<470;x+=16)comb(x,238+Math.sin(x/40)*10,66,.55);put(478,250);tell();redraw()}
all.addEventListener('click',function(){if(busy)return;if(left()<.07){reset();return}busy=1;var N=9*36,at=0,t0=0,q=matchMedia('(prefers-reduced-motion:reduce)').matches;function step(t){t0=t0||t;var to=q?N:Math.min(N,Math.ceil((t-t0)/2300*N)+1);for(;at<to;at++){var row=Math.floor(at/36),x=60+(at%36)*22;if(row%2)x=860-x;comb(x,70+row*62,64,1);if(!q)put(x,70+row*62)}if(at>=N){busy=0;S.forEach(function(a){a.forEach(function(s){s.m=0})});put(478,250)}tell();redraw();if(busy)requestAnimationFrame(step)}requestAnimationFrame(step)});
function fit(){var w=Math.round(Math.min(1720,Math.max(700,cv.clientWidth*Math.min(2,window.devicePixelRatio||1))));if(Math.abs(w-cv.width)>8){cv.width=w;cv.height=Math.round(w*600/860);redraw()}}
fit();window.addEventListener('resize',fit);
reset();draw();})();