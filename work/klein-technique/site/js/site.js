window.HOURS = null;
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

(function(){var still=matchMedia('(prefers-reduced-motion:reduce)').matches,A;
window.QE={still:still,run:function(c,draw,o){o=o||{};var x=c.getContext('2d'),w=0,h=0,on=false,last=0,t=0,raf,gap=1000/(o.fps||60)-4;
function size(){var r=c.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);if(!r.width)return;w=r.width;h=r.height;c.width=Math.round(w*d);c.height=Math.round(h*d);x.setTransform(d,0,0,d,0,0);if(o.size)o.size(w,h);once()}
function once(dt){if(w)draw(x,w,h,t,dt||0)}
function loop(n){raf=0;if(!on)return;raf=requestAnimationFrame(loop);if(n-last<gap)return;var dt=Math.min(.05,(n-last)/1000);last=n;t+=dt;once(dt)}
size();if(window.ResizeObserver)new ResizeObserver(function(){var r=c.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>1)size()}).observe(c);else addEventListener('resize',size);
if(!still){var see=function(v){on=v;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};if(window.IntersectionObserver)new IntersectionObserver(function(e){see(e[e.length-1].isIntersecting)}).observe(c);else see(true)}
return{once:once,time:function(){return t}}},
sound:function(){if(!A){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C()}if(A.state==='suspended')A.resume();return A},
hit:function(f,at,len,kind,g){var a=QE.sound();if(!a)return;at=Math.max(at,a.currentTime);var e=a.createGain();e.gain.setValueAtTime(.0001,at);e.gain.exponentialRampToValueAtTime(g||.2,at+.004);e.gain.exponentialRampToValueAtTime(.0001,at+len);e.connect(a.destination);
if(kind==='noise'){var n=Math.ceil(a.sampleRate*len),b=a.createBuffer(1,n,a.sampleRate),q=b.getChannelData(0);for(var i=0;i<n;i++)q[i]=Math.random()*2-1;var s=a.createBufferSource(),l=a.createBiquadFilter();l.type='bandpass';l.frequency.value=f;l.Q.value=.8;s.buffer=b;s.connect(l);l.connect(e);s.start(at);s.stop(at+len)}
else{var s2=a.createOscillator();s2.type=kind==='drum'?'sine':kind||'triangle';s2.frequency.setValueAtTime(f,at);if(kind==='drum')s2.frequency.exponentialRampToValueAtTime(f*.45,at+len);s2.connect(e);s2.start(at);s2.stop(at+len+.02)}}};
var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay();
document.querySelectorAll('[data-wk]').forEach(function(w){var D=w.querySelectorAll('[data-d]'),P=w.querySelectorAll('[data-p]'),F=w.querySelectorAll('[data-k]'),day=null,tag='';
for(var i=0;i<7&&day===null;i++)D.forEach(function(b){if(day===null&&+b.dataset.d===(ny+i)%7)day=+b.dataset.d});
P.forEach(function(p){if(+p.dataset.p===ny){var s=document.createElement('i');s.textContent='today';p.querySelector('h3').append(s)}});
function up(){D.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.d===day)});F.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===tag)});P.forEach(function(p){var n=0;p.querySelectorAll('li').forEach(function(l){var ok=!tag||l.dataset.t.split(' ').indexOf(tag)>-1;l.hidden=!ok;if(ok)n++});p.hidden=tag?!n:+p.dataset.p!==day})}
D.forEach(function(b){b.addEventListener('click',function(){day=+b.dataset.d;tag='';up()})});F.forEach(function(b){b.addEventListener('click',function(){if(tag===b.dataset.k){tag='';if(day===null)day=+D[0].dataset.d}else{tag=b.dataset.k;}up();if(tag)D.forEach(function(z){z.setAttribute('aria-pressed','false')})})});up()});
document.querySelectorAll('[data-sets]').forEach(function(s){var B=s.querySelectorAll('[data-s]');function go(id){B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===id)});s.querySelectorAll('[data-set]').forEach(function(w){w.hidden=w.dataset.set!==id})}B.forEach(function(b){b.addEventListener('click',function(){go(b.dataset.s)})});go(B[0].dataset.s)});
})();
(function(){var H=document.querySelector('.bn__c');if(!H)return;var S=(function (o) {
  var INK = o.ink, PAPER = o.paper, BONE = o.bone, FL = o.flesh, V = [], i, TAU = 6.2832, sd = 5;
  function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
  // 24 bones from the lowest up: [height, body width, disc under it, lean at rest]
  var L = [[27, 47, 9], [27, 47, 9], [27, 46, 8.5], [26, 45, 8], [25, 43, 7.5]], lean = [.36, .2, .05, -.09, -.18];
  for (i = 0; i < 12; i++) { var u = i / 11; L.push([24 - 6 * u, 41 - 12 * u, 6 - 1.6 * u]); lean.push([-.2, -.2, -.17, -.12, -.06, 0, .07, .13, .19, .24, .28, .3][i]); }
  for (i = 0; i < 7; i++) { L.push([14 - i * .15, 27 - i * .5, 5]); lean.push([.27, .19, .1, .01, -.07, -.13, -.16][i]); }
  for (i = 0; i < 24; i++) V.push({ h: L[i][0], w: L[i][1], g: L[i][2], a: lean[i], b: 0, v: 0, r: [rnd(), rnd(), rnd(), rnd()] });
  var B0 = [36, -126];
  function place() { var x = B0[0], y = B0[1], sum = 0; for (var i = 0; i < 24; i++) { var s = V[i]; sum += s.b; var a = s.a + sum, t = s.g + s.h; s.t = a; s.x = x + Math.sin(a) * (s.g + s.h / 2); s.y = y - Math.cos(a) * (s.g + s.h / 2); x += Math.sin(a) * t; y -= Math.cos(a) * t; } }
  place();
  function hatch(c, n, f, w, al) { c.save(); c.strokeStyle = INK; c.lineWidth = w || .7; c.globalAlpha = al == null ? .6 : al; c.beginPath(); for (var i = 0; i < n; i++) { var q = f(i / (n - 1)); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[4] == null ? (q[0] + q[2]) / 2 : q[4], q[5] == null ? (q[1] + q[3]) / 2 : q[5], q[2], q[3]); } c.stroke(); c.restore(); }
  function shape(c, p, lw) { c.fillStyle = BONE; c.fill(p); c.strokeStyle = INK; c.lineWidth = lw || 1.5; c.lineJoin = 'round'; c.stroke(p); }
  function bone(c, s, i) { var w = s.w / 2, h = s.h / 2, p; c.save(); c.translate(s.x, s.y); c.rotate(s.t);
    // spinous process, behind
    p = new Path2D(); var q, len;
    if (i < 5) { len = 47 - i * 1.5; p.moveTo(w - 2, -h * .55); p.bezierCurveTo(w + 12, -h * .8, w + 16, -h * .35, w + 22, -h * .35); p.bezierCurveTo(w + len * .7, -h * .5, w + len, -h * .3, w + len + 2, h * .25); p.bezierCurveTo(w + len + 2, h * 1.05, w + len * .75, h * 1.15, w + 24, h * .75); p.bezierCurveTo(w + 14, h * .7, w + 8, h * .5, w - 2, h * .2); }
    else if (i < 17) { var k = (i - 5) / 11, dp = 34 * Math.sin((k * .8 + .18) * 3.0) + 8; len = 40 - 6 * k; p.moveTo(w - 2, -h * .7); p.bezierCurveTo(w + 9, -h * .9, w + 15, -h * .3, w + 18, 0); p.bezierCurveTo(w + 26, h * .3 + dp * .3, w + len, dp * .7, w + len + 2, dp); p.bezierCurveTo(w + len + 1, dp + 6, w + len - 6, dp + 6, w + len - 8, dp + 3); p.bezierCurveTo(w + 20, dp * .7 + 4, w + 12, h * 1.1, w - 2, h * .4); }
    else { len = i === 17 ? 38 : i === 22 ? 30 : 22 - (i - 18) * 1; p.moveTo(w - 2, -h * .6); p.bezierCurveTo(w + 7, -h * 1.1, w + 13, -h * .3, w + 15, 0); p.lineTo(w + len, h * .5); p.bezierCurveTo(w + len + 4, h * 1, w + len - 1, h * 1.5, w + len - 5, h * 1.3); p.bezierCurveTo(w + 14, h * 1.2, w + 8, h * .9, w - 2, h * .3); }
    p.closePath(); shape(c, p, 1.35);
    c.save(); c.clip(p); hatch(c, i < 5 ? 9 : 7, function (t) { var x = w + 6 + t * 40; return [x, i < 5 ? h * .15 : (i < 17 ? h * .4 + t * 22 : h * .4), x - 5, 60]; }, .65, .55); c.restore();
    // the joint that locks it to the next one up
    p = new Path2D(); p.moveTo(w - 1, -h * .2); p.bezierCurveTo(w + 3, -h * 1.3, w + 8, -h * 1.75, w + 12, -h * 1.6); p.bezierCurveTo(w + 17, -h * 1.3, w + 15, -h * .2, w + 12, h * .5); p.bezierCurveTo(w + 13, h * 1.2, w + 9, h * 1.5, w + 5, h * 1.1); p.bezierCurveTo(w + 3, h * .7, w + 2, h * .5, w - 1, h * .3); p.closePath(); shape(c, p, 1.2);
    // body
    p = new Path2D(); p.moveTo(-w, -h + 1.5); p.bezierCurveTo(-w * .5, -h - 1.4, w * .5, -h - 1.4, w, -h + 1.5); p.bezierCurveTo(w - 3.5, -h * .4, w - 3.5, h * .4, w, h - 1.5); p.bezierCurveTo(w * .5, h + 1.4, -w * .5, h + 1.4, -w, h - 1.5); p.bezierCurveTo(-w + 5, h * .4, -w + 5, -h * .4, -w, -h + 1.5); p.closePath(); shape(c, p, 1.6);
    c.save(); c.clip(p); c.strokeStyle = INK; c.lineWidth = .8; c.globalAlpha = .75; c.beginPath(); c.moveTo(-w, -h + 4.5); c.quadraticCurveTo(0, -h + 1.6, w, -h + 4.5); c.moveTo(-w, h - 4.5); c.quadraticCurveTo(0, h - 1.6, w, h - 4.5); c.stroke(); c.globalAlpha = 1;
    hatch(c, 13, function (t) { var x = w * (.05 + t * .95), z = h * (.62 - .5 * (1 - t)); return [x, -z + s.r[0], x, h * .72, x - 1.6, 0]; }, .7, .62); hatch(c, 5, function (t) { var x = -w + 4 + t * 7; return [x, -h * .5, x, h * (.5 - t * .4), x + 1.6, 0]; }, .6, .4); c.restore(); c.restore(); }
  function disc(c, s) { var w = s.w / 2 - 1.5, y = s.h / 2 + s.g / 2; c.save(); c.translate(s.x, s.y); c.rotate(s.t); c.beginPath(); c.moveTo(-w, y - s.g * .55); c.quadraticCurveTo(-w - 2.5, y, -w, y + s.g * .55); c.lineTo(w, y + s.g * .55); c.quadraticCurveTo(w + 2, y, w, y - s.g * .55); c.closePath(); c.fillStyle = o.disc; c.fill(); c.strokeStyle = INK; c.lineWidth = .9; c.stroke(); c.restore(); }
  var P = function (s) { return new Path2D(s); };
  var sacrum = P('M12 -128C26 -140 52 -131 66 -118C84 -110 100 -86 106 -62C110 -40 108 -20 100 -4C96 2 88 0 86 -6C88 -26 82 -48 68 -66C52 -86 26 -100 12 -128Z');
  var coccyx = P('M100 -4C104 6 101 16 94 24C89 30 82 35 77 34C74 32 78 27 82 21C87 13 88 4 87 -6Z');
  var hip = P('M-96 -96C-100 -110 -92 -124 -82 -136C-62 -168 -22 -190 22 -186C56 -182 84 -164 100 -140C108 -128 108 -116 100 -110C92 -106 92 -100 94 -92C92 -84 82 -82 72 -78C56 -70 46 -56 47 -42C49 -32 56 -26 64 -18C66 -10 58 -4 52 2C50 14 56 24 66 38C76 54 74 74 60 88C46 102 26 100 10 92C-14 82 -40 72 -62 60C-78 54 -92 46 -96 32C-98 20 -90 12 -78 10C-62 4 -48 -8 -44 -24C-42 -36 -52 -44 -62 -52C-68 -58 -66 -66 -72 -74C-80 -82 -92 -86 -96 -96Z');
  var hole = P('M-46 38C-50 26 -38 20 -22 24C-4 30 16 36 26 46C34 56 30 72 16 74C-2 74 -34 58 -46 38Z');
  var socket = P('M-34 -4C-34 -24 -18 -36 2 -35C22 -34 36 -19 35 1C34 20 20 34 6 34C2 28 -6 28 -10 32C-24 28 -34 14 -34 -4Z');
  var femur = P('M-15 -18C-6 -29 12 -28 20 -20C27 -27 40 -26 44 -14C49 0 46 18 42 34C38 60 38 100 40 150C42 230 38 310 36 372C36 392 46 404 50 420C54 440 42 458 24 460C14 462 6 456 0 454C-14 462 -34 456 -38 440C-42 424 -30 408 -24 392C-14 362 -8 300 -8 230C-8 150 -8 90 -14 48C-18 28 -26 -2 -15 -18Z');
  var tibia = P('M-38 474C-20 466 24 466 44 474C48 484 42 496 36 506C28 526 26 600 24 700H-14C-12 610 -18 540 -30 514C-38 500 -42 486 -38 474Z'), fib = P('M40 492C50 488 60 494 58 506C54 520 48 530 48 560C48 610 46 660 46 700H36C36 640 38 580 38 540C36 520 32 500 40 492Z');
  var knee = P('M-52 404C-46 396 -36 402 -36 416C-36 432 -44 444 -52 442C-62 436 -62 414 -52 404Z');
  function back(c) { shape(c, fib, 1.4); shape(c, tibia, 1.6); c.save(); c.clip(tibia); hatch(c, 12, function (t) { var x = 2 + t * 40; return [x, 478 + (1 - t) * 26, x - 14, 700]; }, .7, .5); c.restore(); shape(c, coccyx, 1.4); shape(c, sacrum, 1.7); c.save(); c.clip(sacrum); hatch(c, 26, function (t) { return [30 + t * 74, -130 + t * 118 - 12, 12 + t * 78, -104 + t * 108, 34 + t * 62, -112 + t * 110]; }, .7, .5); c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); [[44, -128, 40, -100], [70, -110, 58, -82], [92, -84, 72, -60], [106, -56, 84, -34]].forEach(function (q) { c.moveTo(q[0], q[1]); c.quadraticCurveTo((q[0] + q[2]) / 2 + 4, (q[1] + q[3]) / 2 + 4, q[2], q[3]); }); c.stroke(); c.restore(); }
  function mid(c) { shape(c, hip, 2); c.save(); c.clip(hip); // fan of the hip bone
    hatch(c, 34, function (t) { var a = -2.55 + t * 1.95; return [Math.cos(a) * 52 + 4, Math.sin(a) * 52 - 4, Math.cos(a) * (92 + 30 * t) + 4, Math.sin(a) * (92 + 34 * t) - 14]; }, .75, .5); hatch(c, 26, function (t) { var x = -92 + t * 190; return [x, -196, x + 3, -160 + Math.abs(t - .5) * 26]; }, .7, .42);
    hatch(c, 20, function (t) { return [66 - t * 6, -14 + t * 96, 44 - t * 4, -4 + t * 92]; }, .75, .6); hatch(c, 24, function (t) { return [62 - t * 130, 98 - t * 40, 50 - t * 124, 78 - t * 32]; }, .75, .6); hatch(c, 10, function (t) { return [-96 + t * 34, 46 + t * 6, -90 + t * 36, 28 - t * 10]; }, .7, .5); hatch(c, 14, function (t) { return [100 - t * 26, -132 + t * 44, 82 - t * 22, -122 + t * 44]; }, .7, .5);
    c.strokeStyle = INK; c.globalAlpha = .7; c.lineWidth = 1; c.beginPath(); c.moveTo(-84, -122); c.bezierCurveTo(-56, -158, -14, -176, 24, -172); c.bezierCurveTo(56, -166, 78, -152, 92, -130); c.moveTo(-52, -132); c.bezierCurveTo(-10, -150, 44, -130, 60, -86); c.stroke(); c.restore();
    c.save(); c.fillStyle = PAPER; c.fill(hole); c.clip(hole); c.fillStyle = INK; c.globalAlpha = .1; c.fill(hole); c.globalAlpha = 1; hatch(c, 16, function (t) { var x = -50 + t * 84; return [x, 16 + t * 18, x + 5, 36 + t * 20]; }, .8, .6); c.restore(); c.strokeStyle = INK; c.lineWidth = 1.6; c.stroke(hole);
    c.fillStyle = BONE; c.fill(socket); c.lineWidth = 1.8; c.stroke(socket); c.save(); c.clip(socket); hatch(c, 22, function (t) { var a = -3.6 + t * 3.9; return [Math.cos(a) * 36, Math.sin(a) * 36, Math.cos(a) * 25, Math.sin(a) * 25]; }, .8, .7); c.restore(); }
  function thigh(c) { shape(c, femur, 2); c.save(); c.clip(femur); hatch(c, 14, function (t) { var x = 14 + t * 32; return [x + 2, 40 + (1 - t) * 60, x - 4, 372, x - 6, 200]; }, .75, .55); hatch(c, 5, function (t) { var x = -12 + t * 9; return [x - 1, 70 + t * 40, x - 3, 350 - t * 60, x + 2, 210]; }, .6, .35); hatch(c, 16, function (t) { return [44 - t * 2, -12 + t * 54, 24 - t * 4, -4 + t * 56]; }, .8, .6); hatch(c, 18, function (t) { var x = -34 + t * 80; return [x, 458, x + 2, 440 - Math.sin(t * 3.1) * 14 + t * -4]; }, .75, .55); c.strokeStyle = INK; c.lineWidth = 1; c.globalAlpha = .7; c.beginPath(); c.moveTo(20, -20); c.bezierCurveTo(16, -8, 20, 8, 30, 22); c.moveTo(-30, 424); c.bezierCurveTo(-10, 412, 20, 414, 44, 428); c.stroke(); c.restore(); shape(c, knee, 1.5); c.save(); c.clip(knee); hatch(c, 7, function (t) { return [-46 + t * 10, 404, -46 + t * 10, 442]; }, .7, .5); c.restore(); }
  // muscles: every fiber runs from a to b, with a belly
  function fibers(c, n, f, al, lw) { c.save(); c.lineCap = 'round'; sd = 77; for (var i = 0; i < n; i++) { var t = n > 1 ? i / (n - 1) : .5, q = f(t, (rnd() - .5)), s = rnd(); c.globalAlpha = al * (.62 + .38 * s); c.strokeStyle = s > .72 ? FL[0] : s > .3 ? FL[1] : FL[2]; c.lineWidth = lw * (.75 + .5 * rnd()); c.beginPath(); c.moveTo(q[0], q[1]); c.bezierCurveTo(q[2], q[3], q[4], q[5], q[6], q[7]); c.stroke(); } c.restore(); }
  var M = {
    psoas: function (c, k) { for (var j = 0; j < 6; j++) { var s = V[5 - j]; fibers(c, 26, function (t, r) { var x0 = s.x - Math.cos(s.t) * s.w * .3 + (t - .5) * 5 + r * 5, y0 = s.y + (t - .5) * s.h * .8, z = (j * .8 + t) / 6 - .4; return [x0, y0, x0 - 44 + z * 26 + r * 5, y0 + 74, -58 + z * 26 + r * 7, -64 + r * 12, 8 + z * 13 + r * 3, 70 + z * 12]; }, k, 1.7); } },
    hamstrings: function (c, k) { fibers(c, 74, function (t, r) { return [54 + t * 13 + r * 5, 74 + t * 6 + r * 5, 66 + t * 40 + r * 9, 190 + r * 30, 62 + t * 34 + r * 9, 350 + r * 30, 50 + t * 5 + r * 3, 500 + r * 6]; }, k, 1.9); fibers(c, 40, function (t, r) { return [54 + t * 8 + r * 5, 76 + r * 5, 56 + t * 26 + r * 8, 200, 52 + t * 26 + r * 8, 360, 26 + t * 8, 508 + r * 8]; }, k * .9, 1.7); },
    rotators: function (c, k) { [[92, -92, 78, -58, 30, -20, 34, -13, 34], [62, -20, 60, -8, 32, -10, 37, -4, 12], [64, 4, 54, 16, 33, -2, 39, 5, 18], [62, 24, 60, 32, 34, 8, 40, 13, 12], [-28, 36, 6, 62, 34, 16, 38, 22, 24], [66, 54, 62, 82, 36, 30, 38, 50, 30]].forEach(function (m, j) { fibers(c, m[8], function (t, r) { var a = m[0] + (m[2] - m[0]) * t, b = m[1] + (m[3] - m[1]) * t, e = m[4] + (m[6] - m[4]) * t, f = m[5] + (m[7] - m[5]) * t, bl = Math.sin(t * 3.14) * 4; return [a + r * 3, b + r * 3, a + (e - a) * .35, b + (f - b) * .3 + (t - .5) * 9 + bl + r * 3, a + (e - a) * .7, b + (f - b) * .7 + (t - .5) * 7 + r * 2, e + r * 2, f + r * 2]; }, k, 1.7); }); },
    floor: function (c, k) { fibers(c, 80, function (t, r) { return [-84 + t * 26 + r * 4, 26 + t * 20, -50 + t * 28 + r * 6, 84 + t * 26 + r * 6, 50 + r * 8 - t * 4, 96 + t * 16 + r * 6, 92 - t * 10 + r * 3, 4 + t * 26]; }, k, 1.8); }
  };
  var CAM = { '': null, psoas: [6, -116, 1.45], hamstrings: [20, 262, .98], rotators: [22, 0, 1.85], floor: [6, 22, 1.8] };
  return { V: V, place: place, CAM: CAM, draw: function (c, id, k) { var i; back(c); if (id === 'rotators' || id === 'floor') 0; for (i = 0; i < 24; i++) disc(c, V[i]); for (i = 0; i < 24; i++) bone(c, V[i], i); mid(c); if (id === 'floor') M.floor(c, k); thigh(c); if (id && id !== 'floor') M[id](c, k); } };
})({ink:'#22304a',paper:'#dfddd0',bone:'#f7f5ea',disc:'#b9c3cc',flesh:["#d9694a","#b5432b","#7e2417"]}),V=S.V,cv=H.querySelector('canvas'),x=cv.getContext('2d'),w=0,h=0,dpr=1,id='',shown='',k=0,cam=null,raf=0,last=0,on=false,grab=0,gx=0,cv0=0,intro=0,want=0;
function home(){var s=w<560?h/520:h/640;return[w<560?14:22,w<560?-196:-186,s]}
function goal(m){if(!m)return home();var c=S.CAM[m],b=Math.min(w/430,h/600);return[c[0],c[1],c[2]*b]}
function draw(){x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,w,h);x.translate(w*.5,h*.5);x.scale(cam[2],cam[2]);x.translate(-cam[0],-cam[1]);S.draw(x,shown,k)}
function size(){var r=H.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);cam=goal(id);draw()}
function go(){if(QE.still){settle();return}if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function settle(){for(var i=0;i<24;i++)if(!on)V[i].b=V[i].v=0;S.place();shown=id;k=id?1:0;cam=goal(id);draw()}
function loop(n){raf=0;var dt=Math.min(.033,(n-last)/1000),i,j,mv=on;last=n;for(j=0;j<2;j++)for(i=0;i<24;i++){var s=V[i],t=0,kk=54,dd=6.2;if(on){if(i<=grab)t=want*(1.15-.5*i/24);kk=150;dd=20}var a=i?V[i-1].b:s.b,b=i<23?V[i+1].b:s.b,f=-kk*(s.b-t)-dd*s.v+(a+b-2*s.b)*70;s.v+=f*dt/2;s.b+=s.v*dt/2;if(Math.abs(s.v)>.0012||Math.abs(s.b-t)>.0006)mv=true}
S.place();if(shown!==id){k-=dt*5;if(k<=0){k=0;shown=id}mv=true}else if(id&&k<1){k=Math.min(1,k+dt*2.4);mv=true}var g=goal(id);for(i=0;i<3;i++){var e=(g[i]-cam[i])*Math.min(1,dt*5);cam[i]+=e;if(Math.abs(g[i]-cam[i])>(i===2?.002:.15))mv=true;else cam[i]=g[i]}draw();if(mv)raf=requestAnimationFrame(loop)}
function pt(e){var r=H.getBoundingClientRect();return[(e.clientX-r.left-w*.5)/cam[2]+cam[0],(e.clientY-r.top-h*.5)/cam[2]+cam[1]]}
H.addEventListener('pointerdown',function(e){var p=pt(e),b=1e9;for(var i=0;i<24;i++){var z=Math.abs(V[i].y-p[1]);if(z<b){b=z;grab=i}}grab=Math.max(5,grab);gx=p[0];want=0;on=true;H.classList.add('on','used');try{H.setPointerCapture(e.pointerId)}catch(z){}});
H.addEventListener('pointermove',function(e){if(!on)return;var p=pt(e),t=0;for(var i=0;i<=grab;i++)t+=(V[i].h+V[i].g);want=Math.max(-.075,Math.min(.075,2*(p[0]-gx)/(t*(grab+1))));if(QE.still){for(i=0;i<24;i++)V[i].b=i<=grab?want*(1.15-.5*i/24):0;S.place();draw()}else go()});
['pointerup','pointercancel','lostpointercapture'].forEach(function(n){H.addEventListener(n,function(){if(!on)return;on=false;want=0;H.classList.remove('on');go()})});
var D=[["psoas","Psoas","From the sides of the lower spine, over the front of the pelvis, to the inside of the thigh bone. It ties your back to your legs."],["hamstrings","Hamstrings","From the sit bones, down the back of the thigh, to just below the knee."],["rotators","Six rotators","Six short muscles deep in the hip. They fan out from the pelvis and meet at the top of the thigh bone."],["floor","Pelvic floor","A sling across the bottom of the pelvis, from the pubic bone in front to the tailbone behind."]],O=document.querySelector('[data-mt]'),first=O.textContent,B=document.querySelectorAll('[data-mk]');B.forEach(function(b){b.addEventListener('click',function(){H.classList.add('used');id=id===b.dataset.mk?'':b.dataset.mk;B.forEach(function(z){z.setAttribute('aria-pressed',z.dataset.mk===id)});O.textContent='';if(id)D.forEach(function(m){if(m[0]===id){var q=document.createElement('b');q.textContent=m[1]+'. ';O.append(q,m[2])}});else O.textContent=first;go()})});
size();if(!QE.still){for(var i=0;i<24;i++)V[i].b=i<5?-.03:i<17?-.052:.03;S.place();draw();setTimeout(go,500)}
if(window.ResizeObserver)new ResizeObserver(function(){var r=H.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>1)size()}).observe(H);else addEventListener('resize',size)})();
document.querySelectorAll('.te').forEach(function(t){var B=t.querySelectorAll('[data-tg]');B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(z){z.setAttribute('aria-pressed',z===b)});t.querySelectorAll('[data-tl]').forEach(function(u){u.hidden=u.dataset.tl!==b.dataset.tg})})})});