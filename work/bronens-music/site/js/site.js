window.HOURS = [null,[["9:30","18:00"]],[["9:30","18:00"]],[["9:30","18:00"]],[["9:30","18:00"]],[["10:00","18:30"]],[["10:00","18:00"]]];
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
(function client(D) {
  var s = document.querySelector('.tr'); if (!s) return; var V = [].slice.call(s.querySelectorAll('.tv')), B = [].slice.call(document.querySelectorAll('.nt8 button')), say = document.querySelector('.tr__say'), v = null, T = [], held = {}, wv;
  // valves held by hand, from the open G down
  var C = { '': 65, '1': 64, '0': 63, '01': 62, '12': 61, '02': 60, '012': 59, '2': 62 }, W = { '': 'G', '1': 'F sharp', '0': 'F', '01': 'E', '12': 'E flat', '02': 'D', '012': 'C sharp', '2': 'E' };
  function start(m) {
    var A = QF.on(), t = A.currentTime, h = QF.hz(m); if (v) { v.o.frequency.setTargetAtTime(h, t, .01); v.l.frequency.cancelScheduledValues(t); v.l.frequency.setValueAtTime(900, t); v.l.frequency.linearRampToValueAtTime(Math.min(5200, h * 9), t + .09); return; }
    if (!wv) { var a = [0, .7, 1, .95, .82, .7, .56, .42, .3, .2, .14, .09, .06, .04]; wv = A.createPeriodicWave(new Float32Array(a.length), new Float32Array(a)); }
    var o = A.createOscillator(), l = A.createBiquadFilter(), g = A.createGain(), vb = A.createOscillator(), vg = A.createGain(); o.setPeriodicWave(wv); o.frequency.setValueAtTime(h * .985, t); o.frequency.setTargetAtTime(h, t, .025); l.type = 'lowpass'; l.Q.value = .8; l.frequency.setValueAtTime(500, t); l.frequency.linearRampToValueAtTime(Math.min(5200, h * 9), t + .1); vb.frequency.value = 5; vg.gain.setValueAtTime(0, t + .25); vg.gain.linearRampToValueAtTime(h * .006, t + .7); vb.connect(vg); vg.connect(o.frequency); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.24, t + .05); g.gain.linearRampToValueAtTime(.18, t + .2); o.connect(l); l.connect(g); g.connect(QF.out()); g.connect(QF.rev()); o.start(t); vb.start(t); v = { o: o, l: l, g: g, vb: vb };
  }
  function stop() { if (!v) return; var t = QF.now(), x = v; v = null; x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0, t, .045); x.o.stop(t + .5); x.vb.stop(t + .5); s.classList.remove('on'); }
  function press(a) { V.forEach(function (e, i) { e.classList.toggle('dn', a.indexOf(i) > -1); }); } function mark(i) { B.forEach(function (b, n) { b.classList.toggle('on', n === i); }); }
  function note(i) { press(D.v[i]); mark(i); say.textContent = D.w[i]; s.classList.add('on'); start(D.m[i]); }
  function clear() { T.forEach(clearTimeout); T = []; }
  function end() { stop(); press([]); mark(-1); }
  var cur = -1;
  B.forEach(function (b, i) { b.addEventListener('pointerdown', function (e) { clear(); cur = i; try { b.releasePointerCapture(e.pointerId); } catch (x) { } note(i); }); b.addEventListener('click', function (e) { if (e.detail === 0) { clear(); note(i); T.push(setTimeout(end, 550)); } }); });
  addEventListener('pointermove', function (e) { if (cur < 0) return; var x = document.elementFromPoint(e.clientX, e.clientY), b = x && x.closest && x.closest('.nt8 button'); if (b && +b.dataset.n !== cur) { cur = +b.dataset.n; note(cur); } });
  function hand() { var k = Object.keys(held).sort().join(''), a = k.split('').filter(Boolean).map(Number); press(a); mark(-1); if (!a.length) { stop(); return; } s.classList.add('on'); start(C[k]); say.textContent = W[k] + '. ' + (a.length > 1 ? 'Valves ' : 'Valve ') + a.map(function (q) { return q + 1; }).join(' and ') + '.'; }
  var P = {}; V.forEach(function (e, i) { e.addEventListener('pointerdown', function (x) { x.preventDefault(); clear(); P[x.pointerId] = i; held[i] = 1; hand(); }); });
  ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function (e) { if (cur > -1) { cur = -1; clear(); T.push(setTimeout(end, 90)); } if (e.pointerId in P) { delete held[P[e.pointerId]]; delete P[e.pointerId]; hand(); } }); });
  addEventListener('blur', function () { cur = -1; held = {}; P = {}; clear(); end(); });
  document.querySelector('[data-scale]').addEventListener('click', function () { clear(); held = {}; QF.on(); for (var i = 0; i < 8; i++) (function (i) { T.push(setTimeout(function () { note(i); }, i * 330)); })(i); T.push(setTimeout(end, 8 * 330 + 420)); });
})({"m":[58,60,62,63,65,67,69,70],"v":[[],[0,2],[0,1],[0],[],[0,1],[1],[]],"w":["C. No valves down.","D. Valves 1 and 3.","E. Valves 1 and 2.","F. Valve 1.","G. No valves down.","A. Valves 1 and 2.","B. Valve 2.","High C. No valves down."]});
(function lay() {
  document.querySelectorAll('[data-lay]').forEach(function (r) {
    var i = r.querySelector('input'), D = +r.dataset.down, N = +r.dataset.days, $ = function (q) { return r.querySelector(q); }, m = function (n) { return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
    function go() { var p = +i.value, a = Math.round(p * D) / 100, e = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })); e.setDate(e.getDate() + N); $('[data-p]').textContent = m(p); $('[data-a]').textContent = m(a); $('[data-b]').textContent = m(p - a); $('[data-e]').textContent = e.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }); $('.ly__f').style.width = D + '%'; }
    i.addEventListener('input', go); go();
  });
})(null);