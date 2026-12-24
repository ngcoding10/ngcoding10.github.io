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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var h=document.querySelector('[data-shield]');if(h)(function shield(root, col, classes) {
  var cv = root.querySelector('canvas'), zone = root.querySelector('[data-zone]'), cx = cv.getContext('2d'), W, H, S, base, tone, print, img, dents = [], raf = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches, ac = null;
  function rnd(i) { var x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); }
  function size() {
    var b = root.getBoundingClientRect(); S = b.width < 700 ? .85 : .62; var w = Math.round(b.width * S), h = Math.round(b.height * S); if (w === W && h === H) return false; W = w; H = h; cv.width = W; cv.height = H; img = cx.createImageData(W, H); base = new Float32Array(W * H); tone = new Float32Array(W * H);
    var n = new Float32Array(W * H), i, x, y; for (i = 0; i < W * H; i++) n[i] = rnd(i + 1);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { i = y * W + x; var ex = Math.min(x, W - 1 - x) / (90 * S), ey = Math.min(y, H - 1 - y) / (90 * S), e = Math.min(1, ex), f = Math.min(1, ey); base[i] = (Math.sin(e * 1.571) + Math.sin(f * 1.571)) * 17 * S + (n[i] + n[(i + 1) % (W * H)] + n[(i + W) % (W * H)]) * .2 * S; tone[i] = 1 - .2 * (y / H) - .1 * Math.abs(x / W - .4); }
    var p = document.createElement('canvas'); p.width = W; p.height = H; var c = p.getContext('2d'), z = zone.getBoundingClientRect(), zx = (z.left - b.left + z.width / 2) * S, zy = (z.top - b.top + z.height / 2) * S, R = Math.min(z.width, z.height) * .405 * S; root._z = [zx, zy, R];
    c.strokeStyle = '#fff'; c.lineWidth = R * .105; c.beginPath(); c.arc(zx, zy, R * .93, 0, 7); c.stroke(); c.beginPath(); c.arc(zx, zy, R * .54, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(zx, zy, R * .2, 0, 7); c.fill();
    print = c.getImageData(0, 0, W, H).data; return true;
  }
  function ss(a) { return a <= 0 ? 0 : a >= 1 ? 1 : a * a * (3 - 2 * a); }
  /* distance from the middle of a mark, 1 at its edge */
  var T = { f: [56, 23, 0], m: [44, 18, 0], e: [27, 25, 0], k: [48, 24, 0], n: [40, 19, 0], s: [24, 20, 84], r: [10, 16, 150] };
  function press(D, d, out) {
    var t = T[d.t], q = t[0] * d.z * S, ln = t[2] * d.z * S, dp = t[1] * d.z * S * d.d, ca = Math.cos(d.a), sa = Math.sin(d.a), ext = q * 1.9 + ln, x0 = Math.max(0, Math.floor(d.x - ext)), x1 = Math.min(W - 1, Math.ceil(d.x + ext)), y0 = Math.max(0, Math.floor(d.y - ext)), y1 = Math.min(H - 1, Math.ceil(d.y + ext)), x, y;
    for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) {
      var u = (x - d.x) * ca + (y - d.y) * sa, v = -(x - d.x) * sa + (y - d.y) * ca, r, h = 0;
      if (ln) { var uu = Math.max(0, Math.abs(u) - ln); r = Math.sqrt(uu * uu + v * v) / q; }
      else if (d.t === 'f' || d.t === 'm') { var X = Math.abs(u) / (q * .98), Y = Math.abs(v + q * .1) / (q * .82), g = Math.pow(Math.pow(X, 2.7) + Math.pow(Y, 2.7), 1 / 2.7), tx = (u + q * .78 * d.s) / (q * .4), ty = (v - q * .3) / (q * .56), th = Math.sqrt(tx * tx + ty * ty) * .96; r = Math.min(g, th); if (r < .9) { h += dp * .2 * Math.exp(-Math.pow((g - th) * 7, 2)); h += dp * .1 * Math.cos(u / q * 9.4) * ss(1 - Math.abs(v + q * .36) / (q * .34)); } }
      else r = Math.sqrt(u * u + v * v) / q;
      if (r > 1.9) continue; h -= dp * ss((1.12 - r) / .62); h += dp * .26 * Math.exp(-Math.pow((r - 1.22) / .2, 2));
      if (!ln && r > .9) h += dp * .05 * Math.sin(Math.atan2(v, u) * 11 + d.x) * Math.exp(-Math.pow((r - 1.25) / .24, 2));
      out[y * W + x] += h;
    }
  }
  var buf;
  function draw() {
    if (!buf || buf.length !== W * H) buf = new Float32Array(W * H); buf.set(base); dents.forEach(function (d) { if (d.d > .01) press(0, d, buf); });
    var p = img.data, x, y, i, j, k = 1 / S;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      i = y * W + x; var a = buf[x ? i - 1 : i], b = buf[x < W - 1 ? i + 1 : i], c = buf[y ? i - W : i], e = buf[y < H - 1 ? i + W : i], nx = (a - b) * .5 * k * S, ny = (c - e) * .5 * k * S, l = 1 / Math.sqrt(nx * nx + ny * ny + 1), df = (-nx * .46 - ny * .62 + .64) * l; if (df < 0) df = 0;
      var hz = (-nx * .25 - ny * .36 + .9) * l, sp = hz > 0 ? Math.pow(hz, 26) * .2 : 0, s2 = (-nx * .55 - ny * .7 + .46) * l; s2 = s2 > .8 ? (s2 - .8) * 2.1 : 0; var L = (.2 + df * 1.24) * tone[i], w = print[i * 4 + 3] / 255 * .93, m = 1 - w; j = i * 4; var G = (sp * .5 + s2) * 255;
      p[j] = (col[0] * m + 246 * w) * L + G; p[j + 1] = (col[1] * m + 240 * w) * L + G; p[j + 2] = (col[2] * m + 232 * w) * L + G; p[j + 3] = 255;
    }
    cx.putImageData(img, 0, 0);
  }
  function run() { if (raf) return; raf = requestAnimationFrame(function f(t) { var go = false; dents.forEach(function (d) { if (t < d.t0) { go = true; return; } var q = (t - d.t0) / 1000, v = q < .07 ? q / .07 : d.gone ? Math.max(0, d.d - .07) : .5 + .5 * Math.exp(-(q - .07) * 2.6); if (!d.gone && q > 1.7) v = .5; if (Math.abs(v - d.d) > .002) { d.d = v; go = true; } else if (q < 1.7) go = true; }); dents = dents.filter(function (d) { return !(d.gone && d.d <= 0); }); draw(); raf = go ? requestAnimationFrame(f) : 0; }); }
  function add(t, x, y, a, z, s, wait) { dents.push({ t: t, x: x, y: y, a: a, z: z, s: s, d: still ? .55 : 0, t0: performance.now() + wait }); }
  var AT = { f: [[-.5, -.46, -.34, 1], [.3, -.2, .24, -1]], m: [[-.4, -.36, -.3, 1], [.36, -.1, .24, -1]], e: [[.7, -.86, 0, 1], [-1.04, .02, 0, 1]], k: [[-.5, .4, 0, 1], [.24, .56, 0, 1]], n: [[-.38, .4, 0, 1], [.2, .62, 0, 1]], s: [[-.3, 1.08, .2, 1], [1.02, .34, 1.2, 1]], r: [[0, 0, .72, 1], [.06, 0, -.62, 1]] };
  function set(i, quick) { var now = performance.now(); dents.forEach(function (d) { d.gone = 1; d.t0 = 0; }); if (still) dents = []; var z = root._z, n = {}, k = 0, u = z[2] / (150 * S); classes[i].hits.split('').forEach(function (t) { var q = n[t] = (n[t] || 0) + 1, p = AT[t][(q - 1) % 2]; add(t, z[0] + p[0] * z[2], z[1] + p[1] * z[2], p[2], u * .8, p[3], quick ? 0 : 180 + 170 * k++); }); if (quick) { dents.forEach(function (d) { d.d = .5; d.t0 = -1e4; }); draw(); } else if (still) draw(); else run(); }
  function thud() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .13); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(g).connect(ac.destination); o.start(); o.stop(t + .26); } catch (e) {} }
  zone.addEventListener('click', function (e) { var b = root.getBoundingClientRect(), z = root._z; if (dents.length > 11) dents.shift(); var x = (e.clientX - b.left) * S, y = (e.clientY - b.top) * S; add('f', x, y, (x < z[0] ? -.2 : .2), z[2] / (150 * S) * .85, x < z[0] ? 1 : -1, 0); thud(); if (still) draw(); else run(); });
  var cur = 0; size(); set(0, true); root.querySelectorAll('[data-k]').forEach(function (b) { b.addEventListener('click', function () { cur = +b.dataset.k; root.querySelectorAll('[data-k]').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); root.querySelector('[data-t]').textContent = classes[cur].t; set(cur); }); });
  var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (size()) set(cur, true); }, 120); }); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); set(cur, true); });
})(h,[196,24,30],[{"l":"Muay Thai","hits":"ffeekkss","t":"The art of eight limbs: two fists, two elbows, two knees, two shins."},{"l":"Boxing","hits":"ff","t":"Just the two fists. It’s all in how fast and how straight they land."},{"l":"Eskrima","hits":"rr","t":"Sticks, and the empty hand when the stick is gone."},{"l":"Kids MMA","hits":"mmnn","t":"Ages 6 to 17. Smaller gloves, same target."},{"l":"Jiu-jitsu","hits":"","t":"Not a mark on it. This one happens on the floor."}])})();