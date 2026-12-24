window.HOURS = [[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]]];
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

(function(){var H=document.querySelector('[data-scope]');if(!H)return;var T=JSON.parse(H.dataset.scope),cv=H.querySelector('canvas'),x=cv.getContext('2d'),box=H.querySelector('.sc'),kn=H.querySelector('[data-knurl]'),R=H.querySelector('input'),say=H.querySelector('[data-say]'),B=[].slice.call(H.querySelectorAll('.tb__b button'));
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,ang=.62,vel=0,cur=0,S,ch=document.createElement('canvas'),c=ch.getContext('2d'),N=6,W=Math.PI/N,seen=true,drag=null,PI=Math.PI;
var SET={
gems:{base:'#fff1cf',glass:['#e23b32','#f08a1d','#7a2fb0','#1f6fd0','#0f9a72','#d81f6c','#f6c433','#2b2f9e'],obj:['brill:#e9f4ff:#9cc2e8','pearl','emer:#1fae76:#075a3b','brill:#ff5a6e:#a30f2c','amber','gold','opal','brill:#8a6bff:#3b1f9e','pearl','gold','emer:#ff9ab8:#b8326a','brill:#ffd45e:#b9750d']},
water:{base:'#eefaf4',glass:['#7cc9c0','#2f8fa8','#bfe3d0','#1b5d86','#e9f4ea','#4fb3c8','#f2d9a4','#123f66'],obj:['star','shard:#8fd6c4','ringb','shell','pearl','shard:#dff3ee','shard:#3a9db0','shell','star','pearl','shard:#a7c86a','ringb']},
toys:{base:'#fffbe8',glass:['#ffd02e','#ff5a36','#28a4dd','#36b35c','#ff86b3','#ffffff','#8a53c9','#ff9d1f'],obj:['block:#e8402a','marble:#1f7fd0:#ffe15a','btn:#2aa85a','stars','block:#2a7fd0','marble:#d8325a:#ffffff','btn:#f07a1c','cup','block:#f2b01e','stars','marble:#2f9a5a:#ffd23e','cup']}};
function mul(a,t){var n=parseInt(a.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=t<0?0:255,k=Math.abs(t);return 'rgb('+[r,g,b].map(function(v){return Math.round(v+(m-v)*k)}).join(',')+')'}
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function poly(n,r,o){c.beginPath();for(var i=0;i<n;i++){var a=i/n*2*PI+(o||0);c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath()}
var D={
brill:function(r,p){var n=8,i,a,b,m;for(i=0;i<n*2;i++){a=i/(n*2)*2*PI;b=(i+1)/(n*2)*2*PI;c.fillStyle=mul(p[1],[.55,-.1,.2,-.35,.4,-.2,.1,-.45][i%8]*.9);c.beginPath();c.moveTo(Math.cos(a)*r,Math.sin(a)*r);c.lineTo(Math.cos(b)*r,Math.sin(b)*r);m=(i%2?a:b);c.lineTo(Math.cos(m)*r*.56,Math.sin(m)*r*.56);c.closePath();c.fill()}
for(i=0;i<n;i++){a=(i)/n*2*PI;b=(i+1)/n*2*PI;c.fillStyle=mul(p[1],[.7,.1,.45,-.15,.6,0,.3,-.25][i]);c.beginPath();c.moveTo(Math.cos(a)*r*.72,Math.sin(a)*r*.72);c.lineTo(Math.cos(b)*r*.72,Math.sin(b)*r*.72);c.lineTo(0,0);c.closePath();c.fill()}poly(8,r*.46,PI/8);c.fillStyle=mul(p[1],.62);c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(-r*.3,-r*.26);c.lineTo(r*.06,-r*.38);c.lineTo(-r*.12,-r*.05);c.fill();poly(16,r);c.strokeStyle=p[2];c.lineWidth=r*.05;c.stroke()},
emer:function(r,p){var w=r*.8,h=r*1.15,k,i;for(i=0;i<4;i++){k=1-i*.21;var q=w*k,z=h*k,e=q*.38;c.beginPath();c.moveTo(-q+e,-z);c.lineTo(q-e,-z);c.lineTo(q,-z+e);c.lineTo(q,z-e);c.lineTo(q-e,z);c.lineTo(-q+e,z);c.lineTo(-q,z-e);c.lineTo(-q,-z+e);c.closePath();var g=c.createLinearGradient(-q,-z,q,z);g.addColorStop(0,mul(p[1],.6-i*.12));g.addColorStop(.5,mul(p[1],-.1+i*.1));g.addColorStop(1,p[2]);c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=r*.03;c.stroke()}},
pearl:function(r){var g=c.createRadialGradient(-r*.3,-r*.35,r*.05,0,0,r);g.addColorStop(0,'#fff');g.addColorStop(.35,'#fbf1ea');g.addColorStop(.7,'#d9c6d6');g.addColorStop(.92,'#9d8cab');g.addColorStop(1,'#cdbfd4');c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill()},
amber:function(r){var g=c.createRadialGradient(-r*.2,-r*.3,r*.1,0,0,r*1.2);g.addColorStop(0,'#ffe28a');g.addColorStop(.5,'#ee941c');g.addColorStop(1,'#8c3a06');c.fillStyle=g;c.beginPath();c.ellipse(0,0,r*1.2,r*.86,0,0,7);c.fill();c.strokeStyle='#f3d78a';c.lineWidth=r*.12;c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(-r*.4,-r*.36,r*.34,r*.12,-.4,0,7);c.fill()},
opal:function(r){var g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'#fdfbff');g.addColorStop(1,'#bcd3e6');c.save();c.beginPath();c.ellipse(0,0,r*.8,r*1.1,0,0,7);c.fillStyle=g;c.fill();c.clip();['#7fe0c4','#ff9db4','#ffd36e','#86b4ff','#c79bff'].forEach(function(k,i){c.fillStyle=k;c.globalAlpha=.55;c.beginPath();c.ellipse(Math.cos(i*2.1)*r*.4,Math.sin(i*1.7)*r*.6,r*.34,r*.18,i,0,7);c.fill()});c.restore();c.strokeStyle='#e6b651';c.lineWidth=r*.1;c.beginPath();c.ellipse(0,0,r*.8,r*1.1,0,0,7);c.stroke()},
gold:function(r){var a,g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#fff0b0');g.addColorStop(.4,'#d89b2b');g.addColorStop(.6,'#8f5a12');g.addColorStop(1,'#f6d67e');c.strokeStyle=g;c.lineCap='round';c.lineWidth=r*.2;c.beginPath();for(a=0;a<11;a+=.3)c.lineTo(Math.cos(a)*a/11*r*1.3,Math.sin(a)*a/11*r*1.3);c.stroke()},
star:function(r){var i,a;c.beginPath();for(i=0;i<10;i++){a=i/10*2*PI;var q=i%2?r*.45:r*1.25;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.lineJoin='round';c.lineWidth=r*.36;c.strokeStyle=c.fillStyle='#f0894a';c.stroke();c.fill();c.fillStyle='#ffd3a6';for(i=0;i<5;i++)for(a=1;a<6;a++){c.beginPath();c.arc(Math.cos(i/5*2*PI)*r*a*.2,Math.sin(i/5*2*PI)*r*a*.2,r*.055,0,7);c.fill()}},
shell:function(r){var i;c.beginPath();c.moveTo(0,r*.9);for(i=0;i<=8;i++){var a=PI+(i/8)*PI;c.lineTo(Math.cos(a)*r*1.1*(i%2?1.02:.96),Math.sin(a)*r*1.05+r*.05)}c.closePath();var g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#ffe9dc');g.addColorStop(.6,'#f3a892');g.addColorStop(1,'#c96a5b');c.fillStyle=g;c.fill();c.strokeStyle='rgba(140,60,50,.5)';c.lineWidth=r*.06;for(i=1;i<8;i++){a=PI+(i/8)*PI;c.beginPath();c.moveTo(0,r*.9);c.lineTo(Math.cos(a)*r*1.02,Math.sin(a)*r)
;c.stroke()}},
ringb:function(r){c.lineWidth=r*.46;c.strokeStyle='#fff';c.beginPath();c.arc(0,0,r*.86,0,7);c.stroke();c.strokeStyle='#d8362a';for(var i=0;i<4;i++){c.beginPath();c.arc(0,0,r*.86,i*PI/2-.3,i*PI/2+.3);c.stroke()}c.lineWidth=r*.05;c.strokeStyle='rgba(20,50,80,.35)';c.beginPath();c.arc(0,0,r*1.09,0,7);c.stroke();c.beginPath();c.arc(0,0,r*.63,0,7);c.stroke()},
shard:function(r,p){c.beginPath();c.moveTo(-r*1.1,-r*.3);c.quadraticCurveTo(-r*.2,-r*1.1,r*.8,-r*.6);c.quadraticCurveTo(r*1.3,r*.2,r*.4,r*.8);c.quadraticCurveTo(-r*.8,r*.9,-r*1.1,-r*.3);var g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,mul(p[1],.6));g.addColorStop(1,mul(p[1],-.25));c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=r*.07;c.stroke()},
block:function(r,p){c.fillStyle=mul(p[1],-.3);c.fillRect(-r*.8,-r*.7,r*1.8,r*1.8);c.fillStyle=p[1];c.fillRect(-r,-r,r*1.8,r*1.8);c.strokeStyle='#fff';c.lineWidth=r*.12;c.strokeRect(-r*.82,-r*.82,r*1.44,r*1.44);c.fillStyle='#fff';c.beginPath();c.arc(-r*.1,-r*.1,r*.4,0,7);c.fill()},
marble:function(r,p){var g=c.createRadialGradient(-r*.3,-r*.35,r*.05,0,0,r);g.addColorStop(0,'#fff');g.addColorStop(.3,mul(p[1],.45));g.addColorStop(1,mul(p[1],-.35));c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle=p[2];c.lineWidth=r*.26;c.beginPath();c.moveTo(-r*.6,r*.4);c.bezierCurveTo(-r*.2,-r*.6,r*.2,r*.7,r*.62,-r*.3);c.stroke();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(-r*.36,-r*.4,r*.16,0,7);c.fill()},
btn:function(r,p){c.fillStyle=mul(p[1],-.3);c.beginPath();c.arc(r*.06,r*.08,r,0,7);c.fill();c.fillStyle=p[1];c.beginPath();c.arc(0,0,r,0,7);c.fill();c.strokeStyle=mul(p[1],.4);c.lineWidth=r*.1;c.beginPath();c.arc(0,0,r*.72,0,7);c.stroke();c.fillStyle=mul(p[1],-.6);[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(function(q){c.beginPath();c.arc(q[0]*r*.24,q[1]*r*.24,r*.13,0,7);c.fill()})},
stars:function(r){c.beginPath();for(var i=0;i<10;i++){var a=i/10*2*PI,q=i%2?r*.52:r*1.2;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fillStyle='#ffd83a';c.fill();c.strokeStyle='#e08a10';c.lineWidth=r*.1;c.stroke()},
cup:function(r){c.fillStyle='#c98a4a';c.beginPath();c.moveTo(-r*.7,0);c.lineTo(r*.7,0);c.lineTo(r*.48,r);c.lineTo(-r*.48,r);c.fill();c.fillStyle='#ff8fbc';c.beginPath();c.arc(-r*.4,-r*.1,r*.45,0,7);c.arc(r*.4,-r*.1,r*.45,0,7);c.arc(0,-r*.45,r*.5,0,7);c.fill();c.fillStyle='#e2263a';c.beginPath();c.arc(0,-r*.95,r*.2,0,7);c.fill()}};
var P={};function make(k){seed={gems:91,water:137,toys:53}[k];var s=SET[k],a={g:[],o:[]},i;for(i=0;i<29;i++)a.g.push({a:rnd()*2*PI,d:Math.sqrt(rnd())*1.02,r:.16+rnd()*.2,s:rnd()*2*PI,w:.6+rnd()*1.6,c:s.glass[i%s.glass.length],n:3+Math.floor(rnd()*3)});for(i=0;i<54;i++)a.o.push({a:i*2.39996+rnd()*.3,d:Math.sqrt((i+.6)/54),r:(.045+rnd()*.045)*(i%5===0?1.45:1),s:rnd()*2*PI,w:(rnd()-.5)*3,k:s.obj[i%s.obj.length].split(':'),p:rnd()*7});return a}
function size(){var d=Math.min(devicePixelRatio||1,2),w=Math.min(1300,Math.round(cv.clientWidth*d));if(w<10)return;cv.width=cv.height=w;S=w/2;ch.width=Math.ceil(S);ch.height=Math.ceil(S*Math.sin(W)+8)}
function draw(){if(!S)return;var k=T[cur].k,s=SET[k],a=P[k]||(P[k]=make(k)),i;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle=s.base;c.fillRect(0,0,ch.width,ch.height);c.globalCompositeOperation='multiply';
function near(t,r){var q=((t+PI)%(2*PI)+2*PI)%(2*PI)-PI;return q}
a.g.forEach(function(g){var t=near(g.a+ang),d=g.d*(1+.1*Math.sin(ang*1.7+g.s));if(t<-1||t>W+1)return;var X=Math.cos(t)*d*S,Y=Math.sin(t)*d*S,r=g.r*S;if(Y<-r*1.3||Y>ch.height+r*1.3)return;c.save();c.translate(X,Y);c.rotate(g.s+ang*g.w);poly(g.n,r*1.25);var q=c.createLinearGradient(-r,-r,r,r);q.addColorStop(0,mul(g.c,.6));q.addColorStop(1,mul(g.c,.14));c.fillStyle=q;c.fill();c.restore()});
c.globalCompositeOperation='source-over';a.o.forEach(function(o){var d=o.d*(1+.09*Math.sin(ang*2.3+o.p)),t=near(o.a+ang+.12*Math.sin(ang*1.3+o.p*2)),r=o.r*S,X=Math.cos(t)*d*S,Y=Math.sin(t)*d*S;if(Math.abs(t)>1.9||Y<-r*1.6||Y>ch.height+r*1.6)return;c.save();c.translate(X,Y);c.save();c.translate(r*.14,r*.2);c.fillStyle='rgba(20,8,40,.17)';c.beginPath();c.arc(0,0,r*1.02,0,7);c.fill();c.restore();c.rotate(o.s+ang*o.w);D[o.k[0]](r,o.k);c.restore()});
x.setTransform(1,0,0,1,S,S);x.clearRect(-S,-S,2*S,2*S);for(i=0;i<N*2;i++){x.save();x.rotate(Math.floor((i+1)/2)*2*W);if(i%2)x.scale(1,-1);x.beginPath();x.moveTo(-2,-1);x.lineTo(S*1.1,-3);x.lineTo(S*1.1*Math.cos(W),S*1.1*Math.sin(W)+3);x.closePath();x.clip();x.drawImage(ch,0,0);x.restore()}
x.setTransform(1,0,0,1,0,0);var v=x.createRadialGradient(S,S,S*.2,S,S,S);v.addColorStop(0,'rgba(255,246,214,.22)');v.addColorStop(.55,'rgba(255,255,255,0)');v.addColorStop(1,'rgba(18,10,48,.5)');x.fillStyle=v;x.fillRect(0,0,2*S,2*S);kn.setAttribute('transform','rotate('+(ang*57.3).toFixed(2)+')')}
var raf=0;function loop(){raf=0;if(drag==null){vel*=.95;ang+=vel+(calm?0:.0011)}draw();if(seen&&(!calm||Math.abs(vel)>.0004))raf=requestAnimationFrame(loop)}function go(){if(!raf)raf=requestAnimationFrame(loop)}
function at(e){var b=box.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)}
box.addEventListener('pointerdown',function(e){drag=at(e);vel=0;try{box.setPointerCapture(e.pointerId)}catch(z){}});box.addEventListener('pointermove',function(e){if(drag==null)return;var n=at(e),d=n-drag;if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;drag=n;ang+=d*.6;vel=d*.35;go();if(calm)draw()});['pointerup','pointercancel'].forEach(function(k){box.addEventListener(k,function(){drag=null;go()})});
var last=0;R.addEventListener('input',function(){ang+=(R.value-last)/57.3*.7;last=+R.value;vel=0;draw()});
B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;B.forEach(function(z,j){z.setAttribute('aria-pressed',i===j)});say.textContent=T[i].d;cv.setAttribute('aria-label','A kaleidoscope pattern made of '+T[i].n.toLowerCase());vel=calm?0:.05;draw();go()})});
new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen)go()}).observe(box);addEventListener('resize',function(){size();draw()});size();draw();go()})();