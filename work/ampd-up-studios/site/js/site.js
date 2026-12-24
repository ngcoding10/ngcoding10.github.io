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
(function client() {
  var s = document.querySelector('.kit'); if (!s) return; var D = {}, go = document.querySelector('[data-band]'), say = document.querySelector('.bd__s'), P = [].slice.call(document.querySelectorAll('[data-part]')), on = {}, playing = false, tm, step = 0, next = 0, cnt = 0, dist;
  var NM = { kick: 'Bass drum', snare: 'Snare', tom1: 'High tom', tom2: 'Mid tom', floor: 'Floor tom', hat: 'Hi-hat', crash: 'Crash cymbal', ride: 'Ride cymbal' };
  function hit(k, t, v) { var q = QF; v = v || 1; if (k === 'kick') q.kick(t, .95 * v); else if (k === 'snare') q.snare(t, .62 * v); else if (k === 'hat') { q.nz(t, .17 * v, .045, 8600, 'highpass'); } else if (k === 'crash') { q.nz(t, .26 * v, 1.5, 5200, 'highpass'); q.nz(t, .12 * v, .7, 3300, 'bandpass', 1.2); } else if (k === 'ride') { q.nz(t, .08 * v, .7, 7400, 'highpass'); [3420, 4710, 5930].forEach(function (f) { q.tone('square', f, t, .014 * v, .001, .5, 16000); }); } else { var f = { tom1: 178, tom2: 138, floor: 92 }[k], A = q.ctx(), o = A.createOscillator(); o.frequency.setValueAtTime(f * 1.5, t); o.frequency.exponentialRampToValueAtTime(f, t + .07); o.connect(q.env(.72 * v, t, .002, .36)); o.start(t); o.stop(t + .5); q.nz(t, .1 * v, .03, 1500, 'bandpass'); } }
  function flash(k) { var e = D[k]; e.classList.remove('hit'); void e.getBoundingClientRect(); e.classList.add('hit'); }
  s.querySelectorAll('.dr').forEach(function (e) { var k = e.dataset.k; D[k] = e; e.setAttribute('role', 'button'); e.setAttribute('tabindex', '0'); e.setAttribute('aria-label', NM[k]); function f() { QF.on(); hit(k, QF.now() + .003); flash(k); if (!playing) say.textContent = NM[k] + '.'; } e.addEventListener('pointerdown', f); e.addEventListener('keydown', function (x) { if (x.key === 'Enter' || x.key === ' ') { x.preventDefault(); f(); } }); });
  // sixteen steps a bar, four bars, a made-up progression
  var R = [40, 43, 45, 38], DR = { kick: 'x.....x.x.x.....', snare: '....x.......x..x', hat: 'x.x.x.x.x.x.x.x.' }, BS = [0, null, null, 0, null, null, 12, null, 0, null, 7, null, 10, null, 12, null];
  function gtr(n, t, d) { var A = QF.ctx(); if (!dist) { dist = A.createWaveShaper(); var c = new Float32Array(512), i; for (i = 0; i < 512; i++) { var x = i / 256 - 1; c[i] = Math.tanh(x * 5) * .8; } dist.curve = c; var l = A.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = 3000; var g = A.createGain(); g.gain.value = .13; dist.connect(l); l.connect(g); g.connect(QF.out()); g.connect(QF.rev()); } var e = A.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(.32, t + .005); e.gain.exponentialRampToValueAtTime(.001, t + d); e.connect(dist); [n, n + 7, n + 12].forEach(function (m) { var o = A.createOscillator(); o.type = 'sawtooth'; o.frequency.value = QF.hz(m); o.connect(e); o.start(t); o.stop(t + d + .02); }); }
  function tick() {
    var st = 60 / 116 / 4; while (next < QF.now() + .14) {
      var t = next, i = step % 16, bar = Math.floor(step / 16) % 4, r = R[bar];
      if (cnt < 16) { if (cnt % 4 === 0) { QF.tone('triangle', 1500, t, .3, .001, .05); QF.nz(t, .12, .02, 2600, 'bandpass', 3); } cnt++; next += st; continue; }
      if (on.drums) { ['kick', 'snare', 'hat'].forEach(function (k) { if (DR[k][i] === 'x') { hit(k, t, k === 'snare' && i === 15 ? .4 : .85); setTimeout(flash.bind(null, k), Math.max(0, (t - QF.now()) * 1000)); } }); if (step % 64 === 0) { hit('crash', t, .7); setTimeout(flash.bind(null, 'crash'), Math.max(0, (t - QF.now()) * 1000)); } if (step % 64 === 60 || step % 64 === 61) { hit('tom1', t); setTimeout(flash.bind(null, 'tom1'), Math.max(0, (t - QF.now()) * 1000)); } if (step % 64 >= 62) { hit('floor', t); setTimeout(flash.bind(null, 'floor'), Math.max(0, (t - QF.now()) * 1000)); } }
      if (on.bass && BS[i] !== null) { QF.tone('sawtooth', QF.hz(r - 12 + BS[i]), t, .26, .005, st * 2.2, 620); QF.tone('sine', QF.hz(r - 12 + BS[i]), t, .3, .005, st * 2); }
      if (on.guitar) { if (i === 0) gtr(r, t, st * 5.4); if (i === 6 || i === 8 || i === 11) gtr(r, t, st * 1.7); }
      if (on.piano) { var ch = bar === 1 ? [62, 67, 71] : bar === 2 ? [64, 69, 72] : bar === 3 ? [62, 66, 69] : [64, 67, 71]; if (i === 0 || i === 6 || i === 12) ch.forEach(function (m) { QF.tone('triangle', QF.hz(m), t, .11, .003, .5, 3600); QF.tone('sine', QF.hz(m + 12), t, .05, .002, .3); }); if (i === 14) QF.tone('triangle', QF.hz(ch[2] + 12), t, .13, .003, .4, 3600); }
      next += st; step++;
    }
  }
  function names() { var n = P.filter(function (b) { return on[b.dataset.part]; }).length; go.querySelector('b').textContent = playing ? 'Stop the band' : 'Count us in'; go.setAttribute('aria-pressed', playing); if (playing) say.textContent = n < 4 ? 'Bring in the next player, or hit a drum and play along.' : 'Full band. Play along on the kit.'; P.forEach(function (b) { b.setAttribute('aria-pressed', !!on[b.dataset.part]); }); }
  function start() { QF.on(); playing = true; step = 0; cnt = 0; next = QF.now() + .08; tm = setInterval(tick, 40); names(); } function stop() { playing = false; clearInterval(tm); names(); say.textContent = 'Thank you, Staten Island.'; }
  go.addEventListener('click', function () { if (playing) stop(); else { if (!P.some(function (b) { return on[b.dataset.part]; })) on.drums = true; start(); } });
  P.forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.part; on[k] = !on[k]; if (!playing && on[k]) start(); else names(); }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) stop(); });
})(null);