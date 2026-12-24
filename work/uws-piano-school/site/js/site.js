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
  var s = document.querySelector('.mt'); if (!s) return; var rod = s.querySelector('.mt__rod'), wt = s.querySelector('.mt__wt'), nb = document.querySelector('[data-bpm]'), tm = document.querySelector('[data-term]'), go = document.querySelector('[data-go]'), left = document.querySelector('[data-left]'), M = [].slice.call(document.querySelectorAll('[data-min]')), bpm = C.bpm, on = false, t0 = 0, n = 0, iv, raf, mins = 0, end = 0, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function Y(b) { return 172 + Math.log(b / 40) / Math.log(5.2) * 250; } function B(y) { return Math.max(40, Math.min(208, Math.round(40 * Math.pow(5.2, (y - 172) / 250)))); }
  function term() { var x = C.terms[0][1]; C.terms.forEach(function (t) { if (bpm >= t[0]) x = t[1]; }); return x; }
  function show() { wt.setAttribute('transform', 'translate(0 ' + Y(bpm).toFixed(1) + ')'); nb.textContent = bpm; tm.textContent = term(); wt.setAttribute('aria-valuenow', bpm); wt.setAttribute('aria-valuetext', bpm + ' beats a minute, ' + term()); }
  function tick(t) { QF.tone('triangle', 1180, t, .34, .001, .05); QF.nz(t, .2, .024, 2300, 'bandpass', 4); QF.tone('sine', 330, t, .2, .001, .07); }
  // beat number n falls at t0 + n * 60 / bpm; the rod is upright on every beat
  function loop() { while (t0 + n * 60 / bpm < QF.now() + .13) { var t = t0 + n * 60 / bpm; if (t > QF.now() - .02) tick(t); n++; } if (mins) { var r = Math.max(0, Math.ceil((end - Date.now()) / 1000)); left.textContent = Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2) + ' to go'; if (!r) { stop(); left.textContent = 'Done. Same time tomorrow?'; [659.25, 783.99, 1046.5].forEach(function (f, i) { QF.bell(f, QF.now() + .1 + i * .22, .24); }); } } }
  function swing() { if (!on) return; var p = (QF.now() - t0) * bpm / 60; rod.setAttribute('transform', 'rotate(' + (Math.sin(p * Math.PI) * 17).toFixed(2) + ' 210 560)'); raf = requestAnimationFrame(swing); }
  function start() { QF.on(); on = true; t0 = QF.now() + .15; n = 0; if (mins) end = Date.now() + mins * 60000; iv = setInterval(loop, 40); if (!calm) swing(); lab(); } function stop() { on = false; clearInterval(iv); cancelAnimationFrame(raf); rod.setAttribute('transform', 'rotate(0 210 560)'); lab(); }
  function lab() { go.querySelector('b').textContent = on ? 'Stop' : 'Start'; go.setAttribute('aria-pressed', on); }
  function set(b) { if (b === bpm) return; if (on) { var p = (QF.now() - t0) * bpm / 60; bpm = b; t0 = QF.now() - p * 60 / b; n = Math.ceil(p); } bpm = b; show(); }
  go.addEventListener('click', function () { on ? stop() : start(); });
  M.forEach(function (b) { b.addEventListener('click', function () { mins = +b.dataset.min; M.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); left.textContent = mins ? mins + ' minutes on the clock.' : 'No timer, just the beat.'; if (on && mins) end = Date.now() + mins * 60000; }); });
  var dr = false, mv = 0; function pt(e) { var m = s.getScreenCTM().inverse(), p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(m).y; }
  wt.addEventListener('pointerdown', function (e) { dr = true; mv = pt(e) - Y(bpm); wt.setPointerCapture(e.pointerId); wt.classList.add('dr'); e.preventDefault(); }); wt.addEventListener('pointermove', function (e) { if (dr) set(B(pt(e) - mv)); }); ['pointerup', 'pointercancel'].forEach(function (k) { wt.addEventListener(k, function () { dr = false; wt.classList.remove('dr'); }); });
  wt.addEventListener('keydown', function (e) { var d = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1, PageUp: -10, PageDown: 10 }[e.key]; if (d) { e.preventDefault(); set(Math.max(40, Math.min(208, bpm + d))); } });
  document.querySelectorAll('[data-step]').forEach(function (b) { b.addEventListener('click', function () { set(Math.max(40, Math.min(208, bpm + +b.dataset.step))); }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && on && !mins) stop(); }); show();
})({"bpm":76,"terms":[[40,"Largo"],[60,"Larghetto"],[66,"Adagio"],[76,"Andante"],[108,"Moderato"],[120,"Allegro"],[168,"Presto"],[200,"Prestissimo"]]});
(function rates() {
  document.querySelectorAll('[data-rates]').forEach(function (r) {
    var P = JSON.parse(r.dataset.rates), w = 0, l = 1, W = [].slice.call(r.querySelectorAll('[data-w]')), L = [].slice.call(r.querySelectorAll('[data-l]')), a = r.querySelector('[data-one]'), b = r.querySelector('[data-first]'), n = r.querySelector('[data-note]');
    function m(v) { return '$' + (v % 1 ? v.toFixed(2) : v); } function set() { var p = P[w].p[l]; a.textContent = m(p); b.textContent = m(p / 2); n.textContent = P[w].note; W.forEach(function (x, i) { x.setAttribute('aria-pressed', i === w); }); L.forEach(function (x, i) { x.setAttribute('aria-pressed', i === l); }); }
    W.forEach(function (x, i) { x.addEventListener('click', function () { w = i; set(); }); }); L.forEach(function (x, i) { x.addEventListener('click', function () { l = i; set(); }); }); set();
  });
})(null);