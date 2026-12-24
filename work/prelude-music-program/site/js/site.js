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
  var c = document.querySelector('.court'); if (!c) return; var B = [].slice.call(c.querySelectorAll('.sq')), ft = c.querySelector('.feet'), say = document.querySelector('.cg__s'), all = document.querySelector('[data-hop]'), cp = document.querySelector('[data-copy]'), N = [60, 62, 64, 65, 67, 69, 71, 72], seq = null, at = 0, busy = false, T = [], at0 = 0;
  function sound(i, t) { var f = QF.hz(N[i]); QF.tone('triangle', f, t, .34, .004, 1.1, 2600); QF.tone('sine', f * 2, t, .1, .003, .6); QF.tone('sine', f * 3, t, .04, .002, .25); QF.nz(t, .05, .02, 1800, 'bandpass'); }
  function hop(i, m) { at0 = i; var b = B[i]; ft.style.transform = 'translate(' + (b.offsetLeft + b.offsetWidth / 2) + 'px,' + (b.offsetTop + b.offsetHeight / 2) + 'px) translate(-50%,-50%)'; B.forEach(function (x, k) { x.classList.toggle('lit', k === i); }); clearTimeout(hop.t); hop.t = setTimeout(function () { b.classList.remove('lit'); }, m || 340); sound(i, QF.now() + .01); }
  function clear() { T.forEach(clearTimeout); T = []; busy = false; }
  function run(list, gap, done) { busy = true; list.forEach(function (n, i) { T.push(setTimeout(function () { hop(n, gap * .8); }, 260 + i * gap)); }); T.push(setTimeout(function () { busy = false; done && done(); }, 300 + list.length * gap)); }
  function more() { seq.push(Math.floor(Math.random() * 8)); at = 0; say.textContent = 'Listen. ' + seq.length + (seq.length === 1 ? ' hop.' : ' hops.'); run(seq, 560, function () { say.textContent = 'Your turn. Hop it back.'; }); }
  B.forEach(function (b, i) { b.addEventListener('click', function () { QF.on(); if (busy) { if (seq) return; clear(); } hop(i); if (!seq) { say.textContent = b.dataset.l + '. ' + (i < 7 ? 'Next stop, ' + B[i + 1].dataset.l + '.' : 'Home!'); return; } if (seq[at] === i) { at++; if (at === seq.length) { say.textContent = seq.length > 5 ? seq.length + ' in a row. That is a good ear.' : 'Yes! One more hop.'; busy = true; T.push(setTimeout(more, 900)); } } else { var w = seq[at]; say.textContent = 'Nearly. That one was ' + B[w].dataset.l + '. Press Copy me to go again.'; seq = null; cp.textContent = 'Copy me'; } }); });
  all.addEventListener('click', function () { QF.on(); clear(); seq = null; cp.textContent = 'Copy me'; say.textContent = 'Up the scale, one hop at a time.'; run([0, 1, 2, 3, 4, 5, 6, 7], 330, function () { say.textContent = 'Eight hops. That is a whole octave.'; }); });
  cp.addEventListener('click', function () { QF.on(); clear(); seq = [Math.floor(Math.random() * 8)]; cp.textContent = 'Start over'; more(); });
  function place() { var b = B[at0]; ft.style.transition = 'none'; ft.style.transform = 'translate(' + (b.offsetLeft + b.offsetWidth / 2) + 'px,' + (b.offsetTop + b.offsetHeight / 2) + 'px) translate(-50%,-50%)'; void ft.offsetWidth; ft.style.transition = ''; } place(); addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
})(null);
(function fit() {
  document.querySelectorAll('[data-fit]').forEach(function (r) {
    var a = r.querySelector('input'), o = r.querySelector('output'), I = [].slice.call(r.querySelectorAll('[data-in]')), g = r.querySelector('.ft__g'), s = r.querySelector('.ft__p'), m = r.querySelector('.ft__m'), inst = 'Piano';
    function set() { var v = +a.value, y = v >= 18; o.textContent = y ? 'grown-up' : v; var grp = inst === 'Piano' && v < 7; g.classList.toggle('best', grp); s.classList.toggle('best', !grp); m.textContent = grp ? 'At ' + v + ', the group class is the place to begin.' : inst === 'Violin' ? 'Violin is taught one on one.' : y ? 'Grown-ups learn one on one. All levels welcome.' : 'At ' + v + ', one-on-one lessons fit best.'; I.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.in === inst); }); }
    a.addEventListener('input', set); I.forEach(function (b) { b.addEventListener('click', function () { inst = b.dataset.in; set(); }); }); set();
  });
})(null);