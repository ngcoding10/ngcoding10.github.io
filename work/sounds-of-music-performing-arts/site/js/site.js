window.HOURS = [null,[["14:00","21:00"]],[["14:00","21:00"]],[["14:00","21:00"]],[["14:00","21:00"]],[["14:00","21:00"]],null];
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
  var s = document.querySelector('.ob'); if (!s) return; var k = [].slice.call(s.querySelectorAll('.ok')), say = document.querySelector('.ob__s'), go = document.querySelector('[data-scale]'), N = [71, 69, 67, 66, 64, 62], L = ['B', 'A', 'G', 'F sharp', 'E', 'D'], v = null, T = [], wv;
  function start(m) {
    var A = QF.on(), t = A.currentTime, f = QF.hz(m); if (v) { v.o.frequency.setTargetAtTime(f, t, .012); v.vb.frequency.setValueAtTime(5.2, t); return; }
    if (!wv) { var h = [0, .55, .85, 1, .72, .5, .34, .3, .2, .14, .1, .07, .05], re = new Float32Array(h.length); wv = A.createPeriodicWave(re, new Float32Array(h)); }
    var o = A.createOscillator(), p = A.createBiquadFilter(), q = A.createBiquadFilter(), g = A.createGain(), vb = A.createOscillator(), vg = A.createGain(); o.setPeriodicWave(wv); o.frequency.value = f; p.type = 'peaking'; p.frequency.value = 1150; p.gain.value = 9; p.Q.value = 1.4; q.type = 'lowpass'; q.frequency.value = 4200; vb.frequency.value = 5.2; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(5, t + .6); vb.connect(vg); vg.connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.2, t + .045); o.connect(p); p.connect(q); q.connect(g); g.connect(QF.out()); g.connect(QF.rev()); o.start(t); vb.start(t); QF.nz(t, .03, .05, 3000, 'bandpass'); v = { o: o, g: g, vb: vb };
  }
  function stop() { if (!v) return; var t = QF.now(), x = v; v = null; x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0, t, .04); x.o.stop(t + .4); x.vb.stop(t + .4); mark(-1); }
  function mark(i) { k.forEach(function (e, n) { e.classList.toggle('dn', n <= i); }); } function play(i) { start(N[i]); mark(i); say.textContent = L[i] + '. ' + (i ? i + 1 + ' fingers down.' : 'One finger down.'); }
  function clear() { T.forEach(clearTimeout); T = []; } function find(e) { var r = s.getBoundingClientRect(), x = document.elementFromPoint(e.clientX, Math.max(r.top + 4, Math.min(r.bottom - 4, e.clientY))); x = x && x.closest ? x.closest('.ok') : null; return x ? +x.dataset.k : -1; }
  var dn = false, cu = -1; s.addEventListener('pointerdown', function (e) { var i = find(e); if (i < 0) return; clear(); dn = true; cu = i; e.preventDefault(); play(i); }); addEventListener('pointermove', function (e) { if (!dn) return; var i = find(e); if (i > -1 && i !== cu) { cu = i; play(i); } }); ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { addEventListener(n, function () { if (dn) { dn = false; stop(); } }); });
  k.forEach(function (e, i) { e.setAttribute('role', 'button'); e.setAttribute('tabindex', '0'); e.setAttribute('aria-label', 'Play ' + L[i]); e.addEventListener('keydown', function (x) { if ((x.key === 'Enter' || x.key === ' ') && !x.repeat) { x.preventDefault(); clear(); play(i); T.push(setTimeout(stop, 600)); } }); });
  go.addEventListener('click', function () { clear(); QF.on(); [5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5].forEach(function (n, i) { T.push(setTimeout(function () { play(n); }, i * 260)); }); T.push(setTimeout(stop, 11 * 260 + 260)); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { clear(); stop(); } });
})(null);
(function finder() {
  document.querySelectorAll('[data-finder]').forEach(function (r) {
    var B = [].slice.call(r.querySelectorAll('button')), n = r.querySelector('[data-n]'), w = r.querySelector('[data-w]');
    function note(s, m, t) { var f = QF.hz(m); if (s === 'pluck') QF.pluck(f, t, .5, 1.3); else if (s === 'piano') { QF.tone('triangle', f, t, .34, .003, 1.1, Math.max(900, f * 5)); QF.tone('sine', f * 2, t, .1, .002, .5); } else if (s === 'flute') { QF.tone('sine', f, t, .3, .05, .7); QF.tone('sine', f * 2, t, .07, .05, .5); QF.nz(t, .02, .5, f * 2, 'bandpass', 4, .04); } else if (s === 'brass') QF.tone('sawtooth', f, t, .2, .05, .7, Math.min(5000, f * 6)); else if (s === 'string') { QF.tone('sawtooth', f, t, .16, .09, .7, Math.min(5200, f * 7)); QF.tone('sawtooth', f * 1.004, t, .08, .1, .7, 3000); } else if (s === 'voice') { QF.tone('triangle', f, t, .3, .07, .7, 2400); QF.tone('sawtooth', f, t, .04, .07, .7, 1800); } else { QF.tone('square', f, t, .15, .04, .7, Math.min(4200, f * 8)); QF.tone('sawtooth', f, t, .06, .04, .7, 2600); } }
    B.forEach(function (b) { b.addEventListener('click', function () { B.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); n.textContent = b.dataset.t; w.textContent = b.dataset.who; QF.on(); var t = QF.now() + .03; note(b.dataset.s, +b.dataset.lo, t); note(b.dataset.s, +b.dataset.hi, t + .75); }); });
  });
})(null);