window.HOURS = [[["07:00","17:00"]],[["06:00","21:00"]],[["06:00","21:00"]],[["06:00","21:00"]],[["06:00","21:00"]],[["06:00","21:00"]],[["07:00","17:00"]]];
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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var h=document.querySelector('[data-ref]');if(!h)return;function coil(x1, y1, x2, y2, r, n, w) {
  var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = L / n, b = '', f = '', h = '', i, s, X, Y;
  function at(a, o) { return (x1 + ux * a - uy * o).toFixed(1) + ' ' + (y1 + uy * a + ux * o).toFixed(1); }
  for (i = 0; i < n; i++) { s = i * p; b += 'M' + at(s + p * .5, r) + 'L' + at(s + p, -r); f += 'M' + at(s, -r) + 'Q' + at(s + p * .1, 0) + ' ' + at(s + p * .5, r); h += 'M' + at(s + p * .02, -r * .62) + 'L' + at(s + p * .14, -r * .05); }
  return '<path d="' + b + '" stroke="#4b5257" stroke-width="' + w * .85 + '" stroke-linecap="round"/><path d="' + f + '" stroke="#8b959b" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + h + '" stroke="#fff" stroke-width="' + w * .5 + '" stroke-linecap="round"/>';
}function springs(n, left) {
  var Y = [176, 232, 288, 344], C = ['#b3263c', '#d9a42b', '#2f7f86', '#3d5da8'], o = '', i, y, e;
  for (i = 0; i < 4; i++) { y = Y[i]; e = i < n;
    if (e) o += '<g fill="none"><path d="M158 ' + (y + 13) + 'L' + (left + 10) + ' ' + (y + 13) + '" stroke="#3b2510" stroke-opacity=".3" stroke-width="15"/>' + coil(182, y, left + 14, y, 11, 27, 5) + '<path d="M182 ' + y + 'h-14a10 10 0 1 1 -8 -16" stroke="#aab2b7" stroke-width="6" stroke-linecap="round"/></g><rect x="184" y="' + (y - 12) + '" width="22" height="24" rx="5" fill="' + C[i] + '"/>';
    else o += '<g fill="none"><path d="M' + (left - 158) + ' ' + (y + 24) + 'L' + (left + 8) + ' ' + (y + 11) + '" stroke="#3b2510" stroke-opacity=".28" stroke-width="13"/>' + coil(left - 156, y + 12, left + 14, y, 10.5, 24, 5) + '<path d="M' + (left - 156) + ' ' + (y + 12) + 'h-12a10 10 0 1 1 -7 -16" stroke="#aab2b7" stroke-width="6" stroke-linecap="round"/></g><rect x="' + (left - 152) + '" y="' + y + '" width="20" height="22" rx="5" fill="' + C[i] + '"/>'; }
  return o;
}function ropes(left) {
  var o = '', x = left + 456, k, y, s, e, a;
  for (k = 0; k < 2; k++) { y = k ? 404 : 116; s = k ? -1 : 1; e = k ? 361 : 181; a = 'M1530 ' + y + 'L' + (x + 4) + ' ' + (e - 26 * s) + 'Q' + (x - 22) + ' ' + (e - 24 * s) + ' ' + (x - 30) + ' ' + (e - 4 * s);
    o += '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + a + '" stroke="#2a0a10" stroke-opacity=".3" stroke-width="9" transform="translate(4 9)"/><path d="' + a + '" stroke="#f4ecdd" stroke-width="8"/><path d="' + a + '" stroke="#b3a17d" stroke-width="8" stroke-dasharray="2 7" stroke-linecap="butt"/>'
      + '<path d="M' + (x - 30) + ' ' + (e - 2 * s) + 'l-20 ' + 62 * s + 'h40z" stroke="#2a0a10" stroke-opacity=".3" stroke-width="9" transform="translate(4 8)"/><path d="M' + (x - 30) + ' ' + (e - 2 * s) + 'l-20 ' + 62 * s + 'M' + (x - 30) + ' ' + (e - 2 * s) + 'l20 ' + 62 * s + '" stroke="#5e4126" stroke-width="7"/><path d="M' + (x - 54) + ' ' + (e + 60 * s) + 'h48" stroke="#d9b074" stroke-width="13"/><path d="M' + (x - 52) + ' ' + (e + 57 * s) + 'h42" stroke="#f3d8a8" stroke-width="3"/></g><circle cx="' + (x - 30) + '" cy="' + (e - 2 * s) + '" r="7" fill="#dfe4e6" stroke="#6a7378" stroke-width="2"/>'; }
  return o;
}
var g=h.querySelector('[data-s]'),q=h.querySelector('[data-r]'),c=h.querySelector('[data-c]'),say=h.querySelector('[data-say]'),SAY=["One spring. The carriage flies out, and holding it steady is up to you.","Two springs. A smooth push out, a smooth ride home.","Three springs. Now you have to mean it.","All four. A short trip, and it wants to come back."],n=2,x=0,v=0,raf=0,push=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches,F=[0,540,330,235,180],R=420;
function draw(){c.setAttribute('transform','translate('+(R+x).toFixed(1)+' 0)');g.innerHTML=springs(n,R+x);q.innerHTML=ropes(R+x)}
function run(){cancelAnimationFrame(raf);var last=0;(function f(t){if(!t){raf=requestAnimationFrame(f);return}var dt=Math.min(.032,last?(t-last)/1000:.016);last=t;var to=push>t?F[n]:0;v+=((to-x)*(14+n*4)-v*(6.200+n*.7))*dt;x+=v*dt;if(x<-6){x=-6;v=0}draw();if(push>t||Math.abs(x)>.4||Math.abs(v)>2)raf=requestAnimationFrame(f);else{x=0;v=0;draw()}})()}
function go(){if(still){x=F[n]*.7;draw();return}push=performance.now()+850;run()}
h.querySelectorAll('[data-n]').forEach(function(b){b.addEventListener('click',function(){n=+b.dataset.n;h.querySelectorAll('[data-n]').forEach(function(q){q.setAttribute('aria-pressed',q===b)});say.textContent=SAY[n-1];go()})});
h.querySelector('[data-push]').addEventListener('click',go);
var sv=h.querySelector('.rf svg'),sx=0,x0=0,on=0;c.addEventListener('pointerdown',function(e){on=1;sx=e.clientX;x0=x;cancelAnimationFrame(raf);c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',function(e){if(!on)return;var k=1600/sv.getBoundingClientRect().width,w=(e.clientX-sx)*k*(1.150/Math.pow(n,.62));x=Math.max(0,Math.min(F[n]*1.05,x0+w));draw()});function up(){if(!on)return;on=0;push=0;v=0;if(still){x=0;draw()}else run()}c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
})();