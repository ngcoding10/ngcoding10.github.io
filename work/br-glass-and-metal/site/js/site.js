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

(function sound() {
  var A, out, rev, noise, ks = {};
  function on() {
    if (!A) {
      A = new (window.AudioContext || window.webkitAudioContext)(); out = A.createGain(); out.gain.value = .85; var c = A.createDynamicsCompressor(); out.connect(c); c.connect(A.destination);
      var n = A.sampleRate, i, k, d; noise = A.createBuffer(1, n * 2, n); d = noise.getChannelData(0); for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      var ir = A.createBuffer(2, n * 1.5, n); for (k = 0; k < 2; k++) { d = ir.getChannelData(k); for (i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2) * .5; }
      rev = A.createConvolver(); rev.buffer = ir; var g = A.createGain(); g.gain.value = .2; rev.connect(g); g.connect(c);
    }
    if (A.state === 'suspended') A.resume(); return A;
  }
  function env(v, t, a, d) { var e = A.createGain(); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(.0004, t + a + d); e.connect(out); e.connect(rev); return e; }
  function tone(w, f, t, v, a, d, cut) { var o = A.createOscillator(), l = A.createBiquadFilter(); o.type = w; o.frequency.value = f; l.type = 'lowpass'; l.frequency.value = cut || 6000; o.connect(l); l.connect(env(v, t, a, d)); o.start(t); o.stop(t + a + d + .05); return o; }
  function nz(t, v, d, fr, ty, q, a) { var s = A.createBufferSource(), l = A.createBiquadFilter(); s.buffer = noise; l.type = ty; l.frequency.value = fr; l.Q.value = q || .7; s.connect(l); l.connect(env(v, t, a || .001, d)); s.start(t, Math.random()); s.stop(t + d + (a || 0) + .06); }
  function pluck(f, t, v, d, soft) {
    var key = f.toFixed(1) + (soft || ''), b = ks[key], r = A.sampleRate; d = d || 2;
    if (!b) { var N = Math.round(r / f), L = Math.round(r * 2.4), i; b = ks[key] = A.createBuffer(1, L, r); var y = b.getChannelData(0), p = 0; for (i = 0; i < N; i++) { p = (soft || .5) * p + (1 - (soft || .5)) * (Math.random() * 2 - 1); y[i] = p * 1.6; } for (i = N; i < L; i++) y[i] = (y[i - N] + (y[i - N - 1] || 0)) * .4982; }
    var s = A.createBufferSource(); s.buffer = b; s.connect(env(v, t, .002, d)); s.start(t); s.stop(t + d + .1);
  }
  function bell(f, t, v) { [[1, 1, 1.6], [2.76, .3, .7], [5.4, .12, .3]].forEach(function (h) { tone('sine', f * h[0], t, v * h[1], .002, h[2], 12000); }); }
  function kick(t, v) { var o = A.createOscillator(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .11); o.connect(env(v, t, .002, .28)); o.start(t); o.stop(t + .4); nz(t, v * .2, .02, 2400, 'bandpass'); }
  function snare(t, v) { nz(t, v * .75, .17, 2600, 'bandpass', .5); tone('triangle', 196, t, v * .6, .001, .11); }
  window.QF = { on: on, now: function () { return A.currentTime; }, ctx: function () { return A; }, out: function () { return out; }, rev: function () { return rev; }, env: env, tone: tone, nz: nz, pluck: pluck, bell: bell, kick: kick, snare: snare, hz: function (m) { return 440 * Math.pow(2, (m - 69) / 12); } };
})(null);
(function client(o) {
  var box = document.querySelector('.hush'); if (!box) return; var cv = box.querySelector('canvas'), c = cv.getContext('2d'), r = document.querySelector('[data-door]'), say = document.querySelector('[data-say]'), snd = document.querySelector('[data-snd]'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var W, H, D, open = r.value / 100, t = 3, glass = 'clear', frame = o.frames[0], back = document.createElement('canvas'), small = document.createElement('canvas'), mid = document.createElement('canvas'), vis = true, S = null, last = 0, seed = [];
  for (var i = 0; i < 64; i++) seed.push([Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12543.123 % 1, Math.sin(i * 39.425) * 9631.77 % 1]);
  function wob(i, x, tm) { var s = seed[i], a = Math.sin(x * .021 * (1.3 + s[0]) + tm * (2.1 + s[1]) + i * 1.7), b = Math.sin(x * .057 * (1.2 + s[2]) - tm * 3.3 + i * 2.9), d = Math.sin(x * .0071 + tm * .9 + i * .6), e = Math.sin(x * .13 + tm * 5 + i); return a * (.55 + .45 * d) + b * .5 + e * .22 * (.5 + .5 * d); }
  function geo() { var ph = W < 700, x0 = ph ? W * .2 : W * .49, top = H * (ph ? .1 : .085), bot = H * (ph ? .9 : .87), pw = ph ? (W - x0) * .52 : Math.min(330, (W - x0) * .4); return { ph: ph, x0: x0, top: top, bot: bot, pw: pw, sx: x0 + pw * .93 * open }; }
  function lines(k, g, x1, x2, amp, w, cols, al) { var N = g.ph ? 19 : 27, step = g.ph ? 4 : 5, i, x; for (i = 0; i < N; i++) { var y = g.top + 26 + (g.bot - g.top - 40) * (i + .5) / N; k.beginPath(); for (x = x1; x <= x2; x += step) { var v = y + wob(i, x, t) * amp(x, i); x === x1 ? k.moveTo(x, v) : k.lineTo(x, v); } k.globalAlpha = al; k.strokeStyle = cols[i % cols.length]; k.lineWidth = w * (i % 5 === 2 ? 1.9 : 1); k.stroke(); } k.globalAlpha = 1; }
  function room(g) {
    var k = back.getContext('2d'), i; k.setTransform(D, 0, 0, D, 0, 0); k.fillStyle = o.loud; k.fillRect(0, 0, W, H);
    // the loud room: lamps, a long bar, stools, all flat color
    k.fillStyle = 'rgba(120,20,0,.2)'; k.fillRect(0, g.bot - (g.bot - g.top) * .3, W, H); k.fillStyle = 'rgba(80,10,0,.3)'; k.fillRect(g.x0 + g.pw * .55, g.bot - (g.bot - g.top) * .33, W, (g.bot - g.top) * .035); k.fillRect(g.x0 + g.pw * .62, g.bot - (g.bot - g.top) * .3, W, (g.bot - g.top) * .3);
    var q = (W - g.x0) / 5; for (i = 0; i < 6; i++) { var x = g.x0 + q * (i + .45), h = (g.bot - g.top) * (.2 + (i % 2) * .06), R = q * .2; k.fillStyle = 'rgba(80,10,0,.55)'; k.fillRect(x - 1, 0, 2, g.top + h); k.beginPath(); k.arc(x, g.top + h + R, R, Math.PI, 0); k.fill(); k.fillStyle = 'rgba(255,226,150,.95)'; k.beginPath(); k.ellipse(x, g.top + h + R, R, R * .26, 0, 0, 7); k.fill(); k.fillStyle = 'rgba(255,220,140,.13)'; k.beginPath(); k.moveTo(x - R, g.top + h + R); k.lineTo(x + R, g.top + h + R); k.lineTo(x + R * 3.4, g.bot); k.lineTo(x - R * 3.4, g.bot); k.fill(); }
    var A = g.ph ? 17 : 27; lines(k, g, Math.max(0, g.x0 - 40), W + 6, function () { return A; }, g.ph ? 1.7 : 2.2, ['#fff6e6', '#2a0a02', '#ffd76a', '#fff6e6', '#7d1500'], .92);
  }
  function through(x, w, y, h) { // the room seen through one pane
    if (w <= 1) return; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    if (glass === 'clear') c.drawImage(back, x * D, y * D, w * D, h * D, x, y, w, h);
    else if (glass === 'frosted') { c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(mid, 0, 0, W, H); c.fillStyle = 'rgba(255,250,244,.36)'; c.fillRect(x, y, w, h); }
    else { var s = W < 700 ? 9 : 14, a; for (a = Math.floor(x / s) * s; a < x + w; a += s) { c.drawImage(back, Math.max(0, (a - s * 1.1)) * D, y * D, s * 3.2 * D, h * D, a, y, s, h); var g = c.createLinearGradient(a, 0, a + s, 0); g.addColorStop(0, 'rgba(40,5,0,.34)'); g.addColorStop(.35, 'rgba(255,255,255,.26)'); g.addColorStop(1, 'rgba(40,5,0,.1)'); c.fillStyle = g; c.fillRect(a, y, s, h); } }
    if (glass !== 'reeded') { c.fillStyle = 'rgba(214,240,240,.13)'; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,.17)'; c.beginPath(); c.moveTo(x + w * .1, y + h); c.lineTo(x + w * .62, y); c.lineTo(x + w * .86, y); c.lineTo(x + w * .34, y + h); c.fill(); c.beginPath(); c.moveTo(x + w * .42, y + h); c.lineTo(x + w * .94, y); c.lineTo(x + w, y); c.lineTo(x + w * .5, y + h); c.fill(); } c.restore();
  }
  function bar(x, y, w, h) { c.fillStyle = frame[1]; c.fillRect(x, y, w, h); c.fillStyle = frame[2]; if (w > h) c.fillRect(x, y, w, Math.max(1, h * .2)); else c.fillRect(x, y, Math.max(1, w * .2), h); c.fillStyle = 'rgba(0,0,0,.28)'; if (w > h) c.fillRect(x, y + h * .82, w, h * .18); else c.fillRect(x + w * .82, y, w * .18, h); }
  function pane(x, w, g, door) {
    var f = g.ph ? 8 : 13, m = g.ph ? 3 : 5, y = g.top + (door ? 5 : 0), h = g.bot - g.top - (door ? 9 : 0), i; through(x + f, w - 2 * f, y + f, h - 2 * f); for (i = 1; i < 4; i++) bar(x + f, y + h * i / 4 - m / 2, w - 2 * f, m); bar(x + w / 2 - m / 2, y + f, m, h - 2 * f);
    bar(x, y, f, h); bar(x + w - f, y, f, h); bar(x, y, w, f); bar(x, y + h - f * 1.5, w, f * 1.5);
    if (door) { var hh = h * .2, hx = x + f * .5 - (g.ph ? 3 : 5); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(hx + 4, y + h * .42 + 5, g.ph ? 6 : 10, hh); c.fillStyle = '#d9b26a'; c.fillRect(hx, y + h * .42, g.ph ? 6 : 10, hh); c.fillStyle = '#fbe6b4'; c.fillRect(hx + 1.5, y + h * .42, 2, hh); }
  }
  function draw() {
    var g = geo(), i; room(g); if (glass === 'frosted') { var sk = small.getContext('2d'), mk = mid.getContext('2d'); [sk, mk].forEach(function (z) { z.imageSmoothingEnabled = true; z.imageSmoothingQuality = 'high'; }); mk.globalAlpha = 1; mk.drawImage(back, 0, 0, mid.width, mid.height); mk.globalAlpha = .5; [[-1, 0], [1, 0], [0, 1], [0, -1]].forEach(function (z) { mk.drawImage(mid, z[0] * 2, z[1] * 2); }); sk.drawImage(mid, 0, 0, small.width, small.height); mk.globalAlpha = 1; mk.drawImage(small, 0, 0, mid.width, mid.height); mk.globalAlpha = .5; [[-2, 0], [2, 0], [0, 2], [0, -2], [1, 1], [-1, -1]].forEach(function (z) { mk.drawImage(mid, z[0], z[1]); }); }
    c.setTransform(D, 0, 0, D, 0, 0); c.fillStyle = o.wall; c.fillRect(0, 0, W, H); var fl = g.bot; c.fillStyle = o.floor; c.fillRect(0, fl, W, H - fl); c.fillStyle = 'rgba(20,24,26,.16)'; c.fillRect(0, fl, W, 2);
    // color of the room falling on our floor through the gap
    var gw = g.sx - g.x0; if (gw > 2) { var lg = c.createLinearGradient(g.x0 + gw, 0, g.x0 - W * .45, 0); lg.addColorStop(0, o.loudA + '.62)'); lg.addColorStop(1, o.loudA + '0)'); c.fillStyle = lg; c.beginPath(); c.moveTo(g.x0, fl); c.lineTo(g.x0 + gw, fl); c.lineTo(g.x0 - gw * .1, H); c.lineTo(g.x0 - gw * 2.2, H); c.fill(); }
    if (gw > 1) c.drawImage(back, g.x0 * D, g.top * D, gw * D, (g.bot - g.top) * D, g.x0, g.top, gw, g.bot - g.top);
    // what gets out: the same lines, dying away with distance, and flat once the door is shut
    var A = (g.ph ? 17 : 27) * Math.pow(open, .75), reach = g.x0 * (.35 + .75 * open); var sg = c.createLinearGradient(0, 0, g.x0, 0); sg.addColorStop(0, o.loudA + '.1)'); sg.addColorStop(g.ph ? .3 : .82, o.loudA + (.12 + .1 * open) + ')'); sg.addColorStop(1, o.loudA + (.3 + .7 * open) + ')'); c.save(); c.beginPath(); c.rect(0, 0, g.x0 + 1, fl); c.clip(); lines(c, g, 0, g.x0 + 5, function (x) { var q = Math.max(0, 1 - (g.x0 - x) / Math.max(40, reach)); return A * (g.ph ? q : Math.pow(q, .8)); }, g.ph ? 1.4 : 1.7, [sg], 1); c.restore();
    var w2 = g.pw, x = g.x0 + g.pw * .93; pane(g.sx, g.pw, g, true); while (x < W + 4) { pane(x, w2, g, false); x += w2 - (g.ph ? 8 : 13); }
    // jamb, head rail and rollers
    bar(g.x0 - (g.ph ? 9 : 15), g.top - 2, g.ph ? 9 : 15, g.bot - g.top + 2); var ry = g.top - (g.ph ? 19 : 30), rh = g.ph ? 9 : 14; bar(g.x0 - (g.ph ? 16 : 40), ry, W, rh); [0.16, 0.84].forEach(function (q) { var x = g.sx + g.pw * q, R = g.ph ? 8 : 14; bar(x - R * .32, ry, R * .64, g.top - ry + 12); c.beginPath(); c.arc(x, ry + 1, R, 0, 7); c.fillStyle = frame[1]; c.fill(); c.lineWidth = 2; c.strokeStyle = frame[2]; c.stroke(); var a = -g.sx / R; c.beginPath(); c.arc(x, ry + 1, R * .28, 0, 7); c.fillStyle = '#d9b26a'; c.fill(); c.beginPath(); c.moveTo(x + Math.cos(a) * R * .4, ry + 1 + Math.sin(a) * R * .4); c.lineTo(x + Math.cos(a) * R * .85, ry + 1 + Math.sin(a) * R * .85); c.strokeStyle = '#d9b26a'; c.stroke(); });
    say.textContent = open > .66 ? o.say[0] : open > .06 ? o.say[1] : o.say[2];
    if (S) { S.lp.frequency.setTargetAtTime(230 + 3600 * Math.pow(open, 1.6), S.A.currentTime, .06); S.g.gain.setTargetAtTime(.07 + .75 * Math.pow(open, .8), S.A.currentTime, .06); }
  }
  function size() { var q = box.getBoundingClientRect(); if (!q.width) return; W = q.width; H = q.height; D = Math.min(W < 700 ? 2 : 1.5, window.devicePixelRatio || 1); cv.width = back.width = W * D; cv.height = back.height = H * D; mid.width = W / 4; mid.height = H / 4; small.width = Math.max(8, W / 12); small.height = Math.max(8, H / 12); draw(); }
  function loop(n) { requestAnimationFrame(loop); if (!vis || document.hidden) return; var dt = Math.min(.05, (n - last) / 1000 || 0); last = n; t += dt * (.55 + .2 * open); draw(); }
  function murmur() { // eight made-up voices, no words, and now and then a glass
    QF.on(); var A = QF.ctx(), g = A.createGain(), lp = A.createBiquadFilter(), b = A.createBuffer(1, A.sampleRate * 2, A.sampleRate), d = b.getChannelData(0), i, v = []; for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; lp.type = 'lowpass'; g.gain.value = 0; lp.connect(g); g.connect(QF.out());
    for (i = 0; i < 8; i++) { var os = A.createOscillator(), n = A.createBufferSource(), f1 = A.createBiquadFilter(), f2 = A.createBiquadFilter(), e = A.createGain(), ng = A.createGain(); os.type = 'sawtooth'; os.frequency.value = [112, 196, 128, 220, 98, 176, 240, 140][i]; n.buffer = b; n.loop = true; ng.gain.value = .12; f1.type = f2.type = 'bandpass'; f1.Q.value = 4; f2.Q.value = 6; f1.frequency.value = 500; f2.frequency.value = 1500; os.connect(f1); os.connect(f2); n.connect(ng); ng.connect(f2); f1.connect(e); f2.connect(e); e.gain.value = 0; e.connect(lp); os.start(); n.start(0, i * .2); v.push([os, f1, f2, e, n]); }
    var tm = setInterval(function () { var T = A.currentTime; v.forEach(function (q) { if (Math.random() < .62) { q[1].frequency.setTargetAtTime(300 + Math.random() * 550, T, .03); q[2].frequency.setTargetAtTime(1000 + Math.random() * 1500, T, .03); q[3].gain.setTargetAtTime(Math.random() < .3 ? 0 : .05 + Math.random() * .16, T, .03); q[0].detune.setTargetAtTime(Math.random() * 300 - 150, T, .05); } }); if (Math.random() < .05) { var os = A.createOscillator(), e = A.createGain(); os.frequency.value = 2100 + Math.random() * 1400; e.gain.setValueAtTime(.09, T); e.gain.exponentialRampToValueAtTime(.0005, T + .5); os.connect(e); e.connect(lp); os.start(T); os.stop(T + .6); } }, 130);
    return { A: A, g: g, lp: lp, stop: function () { clearInterval(tm); g.gain.setTargetAtTime(0, A.currentTime, .08); setTimeout(function () { v.forEach(function (q) { q[0].stop(); q[4].stop(); }); g.disconnect(); }, 500); } };
  }
  function mute() { if (S) { S.stop(); S = null; } snd.setAttribute('aria-pressed', 'false'); snd.textContent = 'Turn the sound on'; }
  snd.addEventListener('click', function () { if (S) return mute(); S = murmur(); snd.setAttribute('aria-pressed', 'true'); snd.textContent = 'Turn the sound off'; draw(); });
  r.addEventListener('input', function () { open = r.value / 100; draw(); });
  box.addEventListener('pointerdown', function (e) { var q = box.getBoundingClientRect(), g = geo(); if (e.clientX - q.left < g.x0) return; var x0 = e.clientX, o0 = open, moved = false; function mv(ev) { if (Math.abs(ev.clientX - x0) > 4) moved = true; open = Math.max(0, Math.min(1, o0 + (ev.clientX - x0) / (g.pw * .93))); r.value = open * 100; draw(); } function up() { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); if (!moved) glide(open > .4 ? 0 : 1); } addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
  function glide(to) { if (still) { open = to; r.value = to * 100; return draw(); } var a = open, s = performance.now(); (function go(n) { var p = Math.min(1, Math.max(0, (n - s) / 900)); p = 1 - Math.pow(1 - p, 3); open = a + (to - a) * p; r.value = open * 100; if (p < 1) requestAnimationFrame(go); else draw(); })(s); }
  function pick(sel, fn) { var B = [].slice.call(document.querySelectorAll(sel)); B.forEach(function (b, i) { b.addEventListener('click', function () { B.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); fn(b, i); draw(); }); }); }
  pick('[data-gl]', function (b) { glass = b.dataset.gl; }); pick('[data-fr]', function (b, i) { frame = o.frames[i]; });
  document.addEventListener('visibilitychange', function () { if (document.hidden && S) mute(); }); if (window.IntersectionObserver) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (!vis && S) mute(); }).observe(box);
  var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(size, 100); }); size(); if (!still) requestAnimationFrame(loop);
})({"loud":"#f0512b","loudA":"rgba(240,81,43,","wall":"#eef1ee","floor":"#d5dbd7","say":["Open. You hear the whole room.","Closing. It gets quieter.","Shut. The noise stays in there."],"frames":[["Black","#171c1e","#4b5558"],["Bronze","#54402e","#a58460"],["Silver","#9aa4a7","#e9eef0"]]});
(function ticks() {
  document.querySelectorAll('[data-front]').forEach(function (r) {
    var P = [].slice.call(r.querySelectorAll('[data-place]')), T = [].slice.call(r.querySelectorAll('[data-part]')), sg = r.querySelector('[data-sign]'), f1 = r.querySelector('[name=Place]'), f2 = r.querySelector('[name=Needs]'), say = r.querySelector('[data-list]');
    function set() { var L = []; T.forEach(function (b) { var on = b.getAttribute('aria-pressed') === 'true'; r.querySelectorAll('.q-' + b.dataset.part).forEach(function (e) { e.classList.toggle('on', on); }); if (on) L.push(b.textContent.trim()); }); f2.value = L.join(', '); say.textContent = L.length ? L.join(', ') : 'Tick what you need. It lights up on the building.'; }
    P.forEach(function (b) { b.addEventListener('click', function () { P.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); f1.value = b.textContent.trim(); sg.textContent = b.dataset.place; }); });
    T.forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); set(); }); }); set();
  });
})(null);