window.HOURS = [[["10:00","17:00"]],[["10:00","18:30"]],[["10:00","18:30"]],[["10:00","18:30"]],[["10:00","18:30"]],[["10:00","18:30"]],[["10:00","18:30"]]];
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

(function(){var H=document.querySelector('[data-nw]');if(!H)return;var G=H.dataset.nw,W=100,N=82,cv=H.querySelector('canvas'),x=cv.getContext('2d'),R=H.querySelector('input'),F=H.querySelector('.nw__f'),S=F.querySelectorAll('svg'),B=[].slice.call(H.querySelectorAll('[data-f]')),C={"R":"#a8382b","P":"#c8775a","B":"#7a4b31","Y":"#dba23a","G":"#3f7a3c","L":"#8db14d","N":"#24405e","S":"#7db3c8","K":"#3b3330","W":"#fbf6e8","O":"#db6a30"},cs=7,X0=150,Y0=133,still=matchMedia('(prefers-reduced-motion:reduce)').matches,E=8;
function sm(a,b,t){t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)}
function hx(c,t){var o=[1,3,5].map(function(i){var v=parseInt(c.substr(i,2),16);return Math.round(t<0?v*(1+t):v+(255-v)*t)});return 'rgb('+o+')'}
var cells={};for(var i=0;i<G.length;i++)if(G[i]!=='.')(cells[G[i]]=cells[G[i]]||[]).push(i);
var px=new Float32Array((W+1)*(N+1)),py=new Float32Array((W+1)*(N+1));
function D(a,b,k){var u=a/W-.5,v=b/N-.5;return[X0+a*cs+k*(128*v+17*Math.sin(v*6+1)+11*Math.sin(u*7+v*4)-8),Y0+b*cs+k*(-58*u+15*Math.sin(u*6.6+.5)+10*Math.sin(v*8+u*3)+4)]}
function edge(k,e){var p=[],i;for(i=-e;i<=W+e;i+=4)p.push(D(i,-e,k));for(i=-e;i<=N+e;i+=4)p.push(D(W+e,i,k));for(i=W+e;i>=-e;i-=4)p.push(D(i,N+e,k));for(i=N+e;i>=-e;i-=4)p.push(D(-e,i,k));return p}
function trace(p){x.beginPath();p.forEach(function(q,i){i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath()}
function draw(){var t=R.value/100,k=1-sm(0,.74,t),f=sm(.8,1,t),i,a,b,c;x.clearRect(0,0,1000,840);
 // board
 x.fillStyle='rgba(20,40,8,.20)';x.fillRect(74,62,872,762);x.fillStyle='#fdfdf9';x.fillRect(62,46,876,762);x.fillStyle='rgba(0,0,0,.10)';x.fillRect(62,800,876,8);x.fillRect(930,46,8,762);
 x.strokeStyle='rgba(40,60,90,.28)';x.lineWidth=1;x.strokeRect(X0-E*cs+.5,Y0-E*cs+.5,(W+2*E)*cs,(N+2*E)*cs);
 // cloth
 x.save();x.translate(5+5*k,8+7*k);trace(edge(k,E));x.fillStyle='rgba(30,30,10,.22)';x.fill();x.restore();
 trace(edge(k,E));x.fillStyle='#efe6cf';x.fill();x.save();x.clip();
 x.lineWidth=1;x.strokeStyle='rgba(120,98,60,.26)';x.beginPath();for(a=-E;a<=W+E;a++)for(b=-E;b<=N+E;b+=6){c=D(a,b,k);b===-E?x.moveTo(c[0],c[1]):x.lineTo(c[0],c[1])}for(b=-E;b<=N+E;b++)for(a=-E;a<=W+E;a+=6){c=D(a,b,k);a===-E?x.moveTo(c[0],c[1]):x.lineTo(c[0],c[1])}x.stroke();
 for(b=0;b<=N;b++)for(a=0;a<=W;a++){c=D(a,b,k);i=b*(W+1)+a;px[i]=c[0];py[i]=c[1]}
 x.lineCap='round';Object.keys(cells).forEach(function(ch){var L=cells[ch],n,q,p;for(q=0;q<3;q++){x.beginPath();for(n=0;n<L.length;n++){i=L[n];a=i%W;b=(i-a)/W;p=b*(W+1)+a;var x1=px[p],y1=py[p],x2=px[p+1],y2=py[p+1],x3=px[p+W+1],y3=py[p+W+1],x4=px[p+W+2],y4=py[p+W+2],m=.14;
  if(q===0){x.moveTo(x1+(x4-x1)*m,y1+(y4-y1)*m);x.lineTo(x4-(x4-x1)*m,y4-(y4-y1)*m)}else{var o=q===2?-.7:0;x.moveTo(x3+(x2-x3)*m+o,y3+(y2-y3)*m+o);x.lineTo(x2-(x2-x3)*m+o,y2-(y2-y3)*m+o)}}
  x.lineWidth=q===2?.9:3;x.strokeStyle=q===0?hx(C[ch],-.26):q===1?C[ch]:hx(C[ch],.38);x.stroke()}});
 // wrinkles while it is loose
 if(k>.02){for(i=0;i<5;i++){var p0=D(-E,N*(.05+i*.26),k),p1=D(W*.5,N*(-.12+i*.26),k),p2=D(W+E,N*(-.22+i*.24),k);[[34,.030],[22,.04],[10,.045]].forEach(function(w){x.lineWidth=w[0];x.strokeStyle='rgba(60,40,10,'+w[1]*k+')';x.beginPath();x.moveTo(p0[0],p0[1]);x.quadraticCurveTo(p1[0],p1[1],p2[0],p2[1]);x.stroke();x.strokeStyle='rgba(255,255,255,'+w[1]*k*1.300+')';x.beginPath();x.moveTo(p0[0],p0[1]-22);x.quadraticCurveTo(p1[0],p1[1]-22,p2[0],p2[1]-22);x.stroke()})}}
 x.restore();
 // frayed edge, and the pins that hold it
 x.strokeStyle='#d9cba6';x.lineWidth=1.4;x.beginPath();var ed=edge(k,E),cx=500,cy=420;ed.forEach(function(q,i){if(i%1===0){var dx=q[0]-cx,dy=q[1]-cy,l=Math.hypot(dx,dy);x.moveTo(q[0],q[1]);x.lineTo(q[0]+dx/l*(5+4*Math.sin(i*7)),q[1]+dy/l*(5+4*Math.cos(i*5)))}});x.stroke();
 var P=[],j;for(j=0;j<=8;j++){P.push([W*j/8,-5],[W*(1-j/8),N+5])}for(j=1;j<7;j++){P.push([W+5,N*j/7],[-5,N*(1-j/7)])}P.sort(function(a,b){return Math.abs(a[0]-W/2)+Math.abs(a[1]-N/2)*1.2-Math.abs(b[0]-W/2)-Math.abs(b[1]-N/2)*1.2});
 P.forEach(function(q,i){var s=sm(i/P.length*.62,i/P.length*.62+.1,t);if(s<=0)return;c=D(q[0],q[1],k);var hh=(1-s)*46;x.globalAlpha=s;x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(c[0]+5+hh*.4,c[1]+5+hh*.4,8,5.5,.6,0,7);x.fill();var g=x.createRadialGradient(c[0]-3,c[1]-3-hh,1,c[0],c[1]-hh,9);g.addColorStop(0,'#ffb4a6');g.addColorStop(.35,'#d6402f');g.addColorStop(1,'#8c2014');x.fillStyle=g;x.beginPath();x.arc(c[0],c[1]-hh,8,0,7);x.fill();x.globalAlpha=1});
 F.style.opacity=f;F.style.transform='scale('+(1+.24*(1-f)).toFixed(4)+')'}
var rf=0,run=0;function ask(){if(!rf)rf=requestAnimationFrame(function(){rf=0;draw()})}R.addEventListener('input',function(){run=0;ask()});
function play(to,ms){if(still){R.value=to;draw();return}var a=+R.value,t0=null,id=run=Math.random();requestAnimationFrame(function z(n){if(run!==id)return;if(t0==null)t0=n;var u=Math.min(1,(n-t0)/ms);R.value=a+(to-a)*u;draw();if(u<1)requestAnimationFrame(z)})}
B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(q){q.setAttribute('aria-pressed',q===b)});S.forEach(function(s,i){s.classList.toggle('on',i===+b.dataset.f)});if(+R.value<100)play(100,1800*(1-R.value/100)+300)})});draw();if(!still)setTimeout(function(){if(+R.value===0&&scrollY<200)play(100,3200)},1200)})();