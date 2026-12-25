window.HOURS = [null,[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]]];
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

(function(){var H=document.querySelector('[data-face]');if(!H)return;var V=H.querySelector('canvas'),c=V.getContext('2d'),BT=[].slice.call(H.querySelectorAll('.fcs button')),LN=H.querySelector('[data-line]'),TX=JSON.parse(LN.dataset.lines),KEYS=V.dataset.keys.split(','),BOW=V.dataset.bow,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* r: radius of the head every 30 degrees from the top to the chin; ear: x, y, half width, half height, tassel; len, curl of the hair */
var ST={bichon:{r:[118,118,119,119,118,116,114],ear:[88,14,24,44,0],len:15,curl:1,eye:[33,-6,13.5],nose:[24,32],mus:[0,30,40,34],cy:172},
coton:{r:[98,102,108,114,124,132,132],ear:[96,30,31,74,18],len:38,curl:.12,eye:[34,-8,13],nose:[26,31],mus:[0,38,46,46],cy:148},
bedlington:{r:[142,124,84,69,68,82,118],ear:[80,34,22,66,34],len:12,curl:1,eye:[25,-10,9.5],nose:[84,30],mus:[0,66,32,46],cy:182}};
var sd=77;function R(){return (sd=(sd*16807)%2147483647)/2147483647}
var HD=[],ER=[],BD=[],i;for(i=0;i<2600;i++){var t=R()*Math.PI*2;HD.push({t:t,u:Math.sqrt(R()),j:R(),k:R(),q:R()})}HD.sort(function(a,b){return b.u-a.u});for(i=0;i<520;i++)ER.push({t:R()*Math.PI*2,u:Math.sqrt(R()),j:R(),k:R(),s:i%2?1:-1});ER.sort(function(a,b){return b.u-a.u});for(i=0;i<1500;i++)BD.push({t:R()*Math.PI*2,u:Math.sqrt(R()),j:R(),k:R()});BD.sort(function(a,b){return b.u-a.u});
function rad(r,t){var a=t/(Math.PI/6),n=12,g=function(i){i=((i%n)+n)%n;return r[i>6?12-i:i]},i=Math.floor(a),f=a-i,p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);return .5*(2*p1+(p2-p0)*f+(2*p0-5*p1+4*p2-p3)*f*f+(3*p1-p0-3*p2+p3)*f*f*f)}
function mix(a,b,k){if(typeof a==='number')return a+(b-a)*k;if(Array.isArray(a))return a.map(function(v,i){return mix(v,b[i],k)});var o={};for(var q in a)o[q]=mix(a[q],b[q],k);return o}
function hx(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}var CT=V.dataset.coat.split(','),A=hx(CT[0]),Z=hx(CT[1]);var PAL=[];for(i=0;i<16;i++)PAL.push('rgb('+A.map(function(v,j){return Math.round(v+(Z[j]-v)*i/15)}).join(',')+')');
function tint(s){return PAL[Math.max(0,Math.min(15,Math.round(s*15)))]}
function lock(x,y,a,l,k,w,col){c.strokeStyle=col;c.lineWidth=w;var dx=Math.cos(a)*l,dy=Math.sin(a)*l;c.beginPath();c.moveTo(x,y);if(k>.5)c.quadraticCurveTo(x+dx*.9-dy*.75,y+dy*.9+dx*.75,x+dx*.85+dy*.12,y+dy*.85-dx*.12);else c.quadraticCurveTo(x+dx*.55-dy*.18,y+dy*.55+dx*.18,x+dx,y+dy);c.stroke()}
function blob(f){c.beginPath();for(var i=0;i<=72;i++){var p=f(i/72*Math.PI*2);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.closePath();c.fill()}
function draw(S,fall){var W=V.width,k=W/460;c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,460,470);c.lineCap='round';var cx=230,cy=S.cy,curl=S.curl;
/* chest */c.fillStyle=tint(.75);blob(function(t){return [cx+Math.sin(t)*132,430-Math.cos(t)*132]});BD.forEach(function(h){var nx=Math.sin(h.t),ny=-Math.cos(h.t),x=cx+nx*138*h.u,y=430+ny*138*h.u;if(y>474)return;var s=.42+h.u*h.u*.2+nx*.18-(y<330?(330-y)/90*-.5:0)+(h.j-.5)*.3;lock(x,y,Math.atan2(ny+.9,nx*.8)+(h.k-.5)*.7,13+h.j*9,curl,3.6,tint(s))});
/* bow */c.save();c.translate(cx,cy+S.r[6]+ (S.nose[0]>60?22:14)+Math.max(0,S.len-15)*1.1);c.fillStyle='rgba(34,31,71,.18)';c.beginPath();c.ellipse(0,10,66,22,0,0,7);c.fill();c.fillStyle=BOW;[1,-1].forEach(function(q){c.save();c.scale(q,1);c.beginPath();c.moveTo(6,-6);c.bezierCurveTo(24,-30,52,-32,62,-24);c.bezierCurveTo(68,-8,68,10,62,24);c.bezierCurveTo(50,32,24,28,6,7);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=3;c.beginPath();c.moveTo(14,-3);c.quadraticCurveTo(30,-12,44,-12);c.moveTo(14,4);c.quadraticCurveTo(30,10,42,12);c.stroke();c.restore()});c.beginPath();c.roundRect?c.roundRect(-12,-13,24,27,8):c.rect(-12,-13,24,27);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-7,-9,5,18);c.restore();
/* ears, then head */var e=S.ear;c.fillStyle=tint(.8);[1,-1].forEach(function(s){blob(function(t){return [cx+s*(e[0]+Math.sin(t)*e[2]),cy+e[1]-Math.cos(t)*e[3]]})});ER.forEach(function(h){var nx=Math.sin(h.t),ny=-Math.cos(h.t),x=cx+h.s*(e[0]+nx*e[2]*h.u),y=cy+e[1]+ny*e[3]*h.u,low=Math.max(0,ny*h.u);lock(x,y,Math.PI/2-h.s*.12+(h.j-.5)*.7,S.len*.75+low*e[4]+h.k*7,low>.55&&e[4]>20?0:curl,3,tint(.42+h.u*.25+(h.j-.5)*.4+(h.s>0?.1:0)))});
c.fillStyle=tint(.7);blob(function(t){var r=rad(S.r,t)*.97;return [cx+Math.sin(t)*r,cy-Math.cos(t)*r]});
HD.forEach(function(h){var r=rad(S.r,h.t),nx=Math.sin(h.t),ny=-Math.cos(h.t),x=cx+nx*r*h.u,y=cy+ny*r*h.u;var s=.1+Math.pow(h.u,3)*.34+Math.max(0,nx*.8+ny*.75)*h.u*.42+(h.j-.5)*.34;var gx=nx*(.55+curl*.45),gy=ny*(.3+curl*.7)+(1-curl)*.95;lock(x,y,Math.atan2(gy,gx)+(h.k-.5)*(.45+curl*1.1),S.len*(.7+h.q*.6),curl,2.9,tint(s))});
/* muzzle */var m=S.mus;c.save();c.globalAlpha=.9;for(var i=0;i<220;i++){var h=HD[i*7],nx=Math.sin(h.t),ny=-Math.cos(h.t),x=cx+m[0]+nx*m[2]*h.u,y=cy+m[1]+ny*m[3]*h.u;lock(x,y,Math.atan2(ny*.6+.75,nx),S.len*.7+3,curl,2.9,tint(.02+h.u*h.u*.3+Math.max(0,ny)*.16+(h.j-.5)*.16))}c.restore();
/* face */var ex=S.eye[0],ey=cy+S.eye[1],er=S.eye[2],ny=cy+S.nose[0],nw=S.nose[1];[1,-1].forEach(function(s){var g=c.createRadialGradient(cx+s*ex,ey,er*.6,cx+s*ex,ey,er*2.1);g.addColorStop(0,'rgba(120,100,130,.55)');g.addColorStop(1,'rgba(120,100,130,0)');c.fillStyle=g;c.beginPath();c.arc(cx+s*ex,ey,er*2.1,0,7);c.fill();c.fillStyle='#1a100e';c.beginPath();c.arc(cx+s*ex,ey,er,0,7);c.fill();c.fillStyle='#4a2a18';c.beginPath();c.arc(cx+s*ex,ey+er*.25,er*.62,0,7);c.fill();c.fillStyle='#0b0606';c.beginPath();c.arc(cx+s*ex,ey,er*.6,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(cx+s*ex+er*.32,ey-er*.36,er*.31,0,7);c.fill();c.beginPath();c.arc(cx+s*ex-er*.36,ey+er*.36,er*.13,0,7);c.fill()});
c.lineWidth=3.6;c.strokeStyle='#35211d';c.beginPath();c.moveTo(cx,ny+nw*.35);c.lineTo(cx,ny+nw*.8);c.moveTo(cx-nw*.85,ny+nw*.7);c.quadraticCurveTo(cx-nw*.4,ny+nw*1.25,cx,ny+nw*.8);c.quadraticCurveTo(cx+nw*.4,ny+nw*1.25,cx+nw*.85,ny+nw*.7);c.stroke();c.fillStyle='#ec8a93';c.beginPath();c.moveTo(cx-nw*.34,ny+nw*1.02);c.quadraticCurveTo(cx,ny+nw*.84,cx+nw*.34,ny+nw*1.02);c.quadraticCurveTo(cx+nw*.4,ny+nw*1.62,cx,ny+nw*1.62);c.quadraticCurveTo(cx-nw*.4,ny+nw*1.62,cx-nw*.34,ny+nw*1.02);c.fill();c.strokeStyle='#cf6975';c.lineWidth=2.4;c.beginPath();c.moveTo(cx,ny+nw*1.02);c.lineTo(cx,ny+nw*1.32);c.stroke();
c.fillStyle='#1b1213';c.beginPath();c.moveTo(cx,ny-nw*.42);c.bezierCurveTo(cx+nw*.5,ny-nw*.5,cx+nw*.76,ny-nw*.14,cx+nw*.5,ny+nw*.14);c.bezierCurveTo(cx+nw*.3,ny+nw*.38,cx+nw*.14,ny+nw*.42,cx,ny+nw*.42);c.bezierCurveTo(cx-nw*.14,ny+nw*.42,cx-nw*.3,ny+nw*.38,cx-nw*.5,ny+nw*.14);c.bezierCurveTo(cx-nw*.76,ny-nw*.14,cx-nw*.5,ny-nw*.5,cx,ny-nw*.42);c.fill();c.strokeStyle='#75615f';c.lineWidth=3.4;c.beginPath();c.moveTo(cx-nw*.32,ny-nw*.22);c.quadraticCurveTo(cx,ny-nw*.36,cx+nw*.28,ny-nw*.23);c.stroke();
if(fall)fall.forEach(function(p){lock(p.x,p.y,p.a,9,1,3,'#fff')})}
var cur=+V.dataset.start,raf;draw(ST[KEYS[cur]]);
BT.forEach(function(b,n){b.addEventListener('click',function(){if(n===cur)return;var from=ST[KEYS[cur]],to=ST[KEYS[n]];cur=n;BT.forEach(function(x,j){x.setAttribute('aria-pressed',j===n)});LN.textContent=TX[n];cancelAnimationFrame(raf);if(calm)return draw(to);var t0,F=[];for(var i=0;i<34;i++)F.push({x:120+Math.random()*220,y:70+Math.random()*180,a:Math.random()*6,v:1.5+Math.random()*2.5,w:(Math.random()-.5)*.2});raf=requestAnimationFrame(function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);F.forEach(function(p){p.y+=p.v;p.v+=.22;p.a+=p.w});draw(mix(from,to,e),k<1?F:null);if(k<1)raf=requestAnimationFrame(st)})})})})();
(function(){if(new Date()>=new Date(2027,0,11))document.querySelectorAll('#daycare p').forEach(function(p){p.textContent=p.textContent.replace(' Daycare opens on January 11, 2027.','')})})();