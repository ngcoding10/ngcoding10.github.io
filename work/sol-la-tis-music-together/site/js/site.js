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
(function client(C) {
  var root = document.querySelector('.rug'); if (!root) return; var S = [].slice.call(root.querySelectorAll('.seat')), K = Object.keys(C.name), go = root.querySelector('.rug__go'), say = document.querySelector('.rug__say'), st = C.seats.slice(), step = 0, next = 0, tm, on = false, nb = [392, 440, 493.88];
  function play(i, t) {
    var k = st[i], q = QF;
    if (k === 'drum') { q.tone('sine', i % 4 ? 128 : 98, t, .7, .002, .34); q.nz(t, .12, .03, 900, 'bandpass'); } else if (k === 'eggs') { q.nz(t, .2, .05, 6500, 'highpass', .7, .012); q.nz(t + .075, .1, .04, 7000, 'highpass', .7, .008); } else if (k === 'bells') q.bell(nb[bellNo(i)], t, .26); else if (k === 'sticks') { q.tone('triangle', 1650, t, .3, .001, .05); q.nz(t, .16, .025, 2600, 'bandpass', 3); } else if (k === 'jingle') { q.nz(t, .15, .2, 8200, 'bandpass', 2); [5200, 6900, 8300].forEach(function (f) { q.tone('square', f, t, .012, .001, .16, 14000); }); } else q.nz(t, .06, .16, 900, 'bandpass', .8, .08);
  }
  function bellNo(i) { var n = 0; for (var k = 0; k < i; k++) if (st[k] === 'bells') n++; return n % 3; }
  function hit(i) { S.forEach(function (s, k) { s.classList.toggle('hit', k === i); }); }
  function draw(i) { var b = S[i]; b.querySelector('g').innerHTML = C.art[st[i]]; b.setAttribute('aria-label', 'Cushion ' + (i + 1) + ': ' + C.name[st[i]] + '. Tap to change'); }
  S.forEach(function (b, i) { b.addEventListener('click', function () { QF.on(); st[i] = K[(K.indexOf(st[i]) + 1) % K.length]; draw(i); say.textContent = st[i] === 'bells' ? C.name.bells + ' on this one. It sings ' + C.sol[bellNo(i)] + '.' : C.name[st[i]] + ' on this one.'; if (!on) { play(i, QF.now() + .01); hit(i); setTimeout(function () { b.classList.remove('hit'); }, 240); } }); });
  function tick() { while (next < QF.now() + .12) { (function (i, t) { play(i, t); setTimeout(function () { if (on) hit(i); }, Math.max(0, (t - QF.now()) * 1000)); })(step % 8, next); next += .29; step++; } }
  function stop() { on = false; clearInterval(tm); hit(-1); go.classList.remove('is-on'); go.querySelector('b').textContent = 'Play'; go.setAttribute('aria-pressed', 'false'); }
  go.addEventListener('click', function () { if (on) return stop(); QF.on(); on = true; step = 0; next = QF.now() + .06; tm = setInterval(tick, 40); go.classList.add('is-on'); go.querySelector('b').textContent = 'Stop'; go.setAttribute('aria-pressed', 'true'); say.textContent = 'Round and round. Tap any cushion to change what it plays.'; });
  document.addEventListener('visibilitychange', function () { if (document.hidden && on) stop(); });
})({"seats":["drum","eggs","bells","eggs","sticks","scarf","bells","jingle"],"art":{"drum":"<circle r=\"46\" fill=\"#8e3f1c\"/><g stroke=\"#ffe3b0\" stroke-width=\"3\"><path d=\"M45 0L36.3 7.2\"/><path d=\"M41.6 17.2L30.8 20.6\"/><path d=\"M31.8 31.8L20.6 30.8\"/><path d=\"M17.2 41.6L7.2 36.3\"/><path d=\"M0 45L-7.2 36.3\"/><path d=\"M-17.2 41.6L-20.6 30.8\"/><path d=\"M-31.8 31.8L-30.8 20.6\"/><path d=\"M-41.6 17.2L-36.3 7.2\"/><path d=\"M-45 0L-36.3 -7.2\"/><path d=\"M-41.6 -17.2L-30.8 -20.6\"/><path d=\"M-31.8 -31.8L-20.6 -30.8\"/><path d=\"M-17.2 -41.6L-7.2 -36.3\"/><path d=\"M0 -45L7.2 -36.3\"/><path d=\"M17.2 -41.6L20.6 -30.8\"/><path d=\"M31.8 -31.8L30.8 -20.6\"/><path d=\"M41.6 -17.2L36.3 -7.2\"/></g><circle r=\"36\" fill=\"#fdeccb\"/><circle r=\"36\" fill=\"none\" stroke=\"#c98d55\" stroke-width=\"3\"/><ellipse cx=\"-6\" cy=\"-5\" rx=\"19\" ry=\"16\" fill=\"#f3d6a4\" opacity=\".8\"/>","eggs":"<g transform=\"translate(-17 3) rotate(-24)\"><path d=\"M0 -27C13 -27 20 -8 20 5C20 18 11 26 0 26C-11 26 -20 18 -20 5C-20 -8 -13 -27 0 -27Z\" fill=\"#ff6b57\"/><path d=\"M-19 9C-8 16 8 16 19 9C17 20 9 26 0 26C-9 26 -17 20 -19 9Z\" fill=\"#d8412f\"/><path d=\"M-10 -10C-8 -17 -5 -20 -2 -21\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" opacity=\".8\"/></g><g transform=\"translate(19 -2) rotate(22)\"><path d=\"M0 -27C13 -27 20 -8 20 5C20 18 11 26 0 26C-11 26 -20 18 -20 5C-20 -8 -13 -27 0 -27Z\" fill=\"#39b6a4\"/><path d=\"M-19 9C-8 16 8 16 19 9C17 20 9 26 0 26C-9 26 -17 20 -19 9Z\" fill=\"#1f8c7d\"/><path d=\"M-10 -10C-8 -17 -5 -20 -2 -21\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" opacity=\".8\"/></g>","bells":"<rect x=\"-41\" y=\"-40\" width=\"24\" height=\"80\" rx=\"5\" fill=\"#3f7ff0\"/><rect x=\"-41\" y=\"-40\" width=\"7\" height=\"80\" rx=\"3.5\" fill=\"#fff\" opacity=\".35\"/><circle cx=\"-29\" cy=\"-31\" r=\"3.6\" fill=\"#fff\"/><circle cx=\"-29\" cy=\"31\" r=\"3.6\" fill=\"#fff\"/><rect x=\"-12\" y=\"-34\" width=\"24\" height=\"68\" rx=\"5\" fill=\"#ff9d2e\"/><rect x=\"-12\" y=\"-34\" width=\"7\" height=\"68\" rx=\"3.5\" fill=\"#fff\" opacity=\".35\"/><circle cx=\"0\" cy=\"-25\" r=\"3.6\" fill=\"#fff\"/><circle cx=\"0\" cy=\"25\" r=\"3.6\" fill=\"#fff\"/><rect x=\"17\" y=\"-28\" width=\"24\" height=\"56\" rx=\"5\" fill=\"#2fae63\"/><rect x=\"17\" y=\"-28\" width=\"7\" height=\"56\" rx=\"3.5\" fill=\"#fff\" opacity=\".35\"/><circle cx=\"29\" cy=\"-19\" r=\"3.6\" fill=\"#fff\"/><circle cx=\"29\" cy=\"19\" r=\"3.6\" fill=\"#fff\"/>","sticks":"<g transform=\"rotate(40)\"><rect x=\"-6.5\" y=\"-46\" width=\"13\" height=\"92\" rx=\"6.5\" fill=\"#e84a5f\"/><g stroke=\"#b52b41\" stroke-width=\"2.6\"><path d=\"M-5.5 -34H5.5\"/><path d=\"M-5.5 -28H5.5\"/><path d=\"M-5.5 -22H5.5\"/><path d=\"M-5.5 -16H5.5\"/><path d=\"M-5.5 -10H5.5\"/><path d=\"M-5.5 -4H5.5\"/><path d=\"M-5.5 2H5.5\"/><path d=\"M-5.5 8H5.5\"/><path d=\"M-5.5 14H5.5\"/><path d=\"M-5.5 20H5.5\"/><path d=\"M-5.5 26H5.5\"/><path d=\"M-5.5 32H5.5\"/></g></g><g transform=\"rotate(-38)\"><rect x=\"-6.5\" y=\"-46\" width=\"13\" height=\"92\" rx=\"6.5\" fill=\"#3f7ff0\"/><g stroke=\"#2455b8\" stroke-width=\"2.6\"><path d=\"M-5.5 -34H5.5\"/><path d=\"M-5.5 -28H5.5\"/><path d=\"M-5.5 -22H5.5\"/><path d=\"M-5.5 -16H5.5\"/><path d=\"M-5.5 -10H5.5\"/><path d=\"M-5.5 -4H5.5\"/><path d=\"M-5.5 2H5.5\"/><path d=\"M-5.5 8H5.5\"/><path d=\"M-5.5 14H5.5\"/><path d=\"M-5.5 20H5.5\"/><path d=\"M-5.5 26H5.5\"/><path d=\"M-5.5 32H5.5\"/></g></g>","jingle":"<circle r=\"38\" fill=\"none\" stroke=\"#f0a63a\" stroke-width=\"13\"/><circle r=\"38\" fill=\"none\" stroke=\"#c67a17\" stroke-width=\"2\"/><circle r=\"31\" fill=\"none\" stroke=\"#c67a17\" stroke-width=\"2\"/><g transform=\"rotate(0) translate(0 -38)\"><ellipse rx=\"12\" ry=\"6.5\" fill=\"#eef2f4\"/><ellipse rx=\"12\" ry=\"6.5\" fill=\"none\" stroke=\"#8c979e\" stroke-width=\"1.8\"/><circle r=\"2\" fill=\"#6b757b\"/></g><g transform=\"rotate(72) translate(0 -38)\"><ellipse rx=\"12\" ry=\"6.5\" fill=\"#eef2f4\"/><ellipse rx=\"12\" ry=\"6.5\" fill=\"none\" stroke=\"#8c979e\" stroke-width=\"1.8\"/><circle r=\"2\" fill=\"#6b757b\"/></g><g transform=\"rotate(144) translate(0 -38)\"><ellipse rx=\"12\" ry=\"6.5\" fill=\"#eef2f4\"/><ellipse rx=\"12\" ry=\"6.5\" fill=\"none\" stroke=\"#8c979e\" stroke-width=\"1.8\"/><circle r=\"2\" fill=\"#6b757b\"/></g><g transform=\"rotate(216) translate(0 -38)\"><ellipse rx=\"12\" ry=\"6.5\" fill=\"#eef2f4\"/><ellipse rx=\"12\" ry=\"6.5\" fill=\"none\" stroke=\"#8c979e\" stroke-width=\"1.8\"/><circle r=\"2\" fill=\"#6b757b\"/></g><g transform=\"rotate(288) translate(0 -38)\"><ellipse rx=\"12\" ry=\"6.5\" fill=\"#eef2f4\"/><ellipse rx=\"12\" ry=\"6.5\" fill=\"none\" stroke=\"#8c979e\" stroke-width=\"1.8\"/><circle r=\"2\" fill=\"#6b757b\"/></g>","scarf":"<path d=\"M-38 -14C-30 -40 -8 -34 4 -40C24 -48 44 -26 36 -8C46 4 36 26 20 26C8 44 -14 40 -20 28C-42 32 -48 8 -38 -14Z\" fill=\"#7fe3ea\"/><path d=\"M-30 -12C-14 -22 4 -10 14 -24M-26 14C-8 2 8 18 28 2M-8 32C-2 18 14 22 18 12\" stroke=\"#34a9b8\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M-20 -26C-8 -18 2 -28 10 -32\" stroke=\"#d8fbff\" stroke-width=\"4\" fill=\"none\" stroke-linecap=\"round\"/>"},"name":{"drum":"Drum","eggs":"Egg shakers","bells":"Bells","sticks":"Rhythm sticks","jingle":"Tambourine","scarf":"Scarf, very quiet"},"sol":["sol","la","ti"]});
(function ages() {
  document.querySelectorAll('[data-ages]').forEach(function (r) {
    var s = r.querySelector('input'), o = r.querySelector('output'), L = [].slice.call(r.querySelectorAll('[data-lo]')), m = r.querySelector('[data-say]');
    function name(v) { if (v < 1) return 'newborn'; if (v < 24) return v + (v === 1 ? ' month' : ' months'); var y = Math.floor(v / 12), k = v % 12; return y + (k >= 6 ? ' and a half' : ''); }
    function set() { var v = +s.value, n = 0; o.textContent = name(v); L.forEach(function (li) { var ok = v >= +li.dataset.lo && v <= +li.dataset.hi; li.classList.toggle('no', !ok); if (ok) n++; }); m.textContent = n ? n + (n === 1 ? ' class fits' : ' classes fit') + ' that age this winter.' : r.dataset.none; }
    s.addEventListener('input', set); set();
  });
})(null);