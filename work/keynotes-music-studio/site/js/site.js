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
  var s = document.querySelector('.mo'); if (!s) return; var q = function (c) { return s.querySelector(c); }, P = { inn: q('.mo__in'), in2: q('.mo__in2'), lo: q('.mo__lo'), sh: q('.mo__sh'), ls: q('.mo__ls'), lh: q('.mo__lh'), to: q('.mo__to') }, say = document.querySelector('.vo__s'), V = [].slice.call(document.querySelectorAll('.vo button[data-v]')), wu = document.querySelector('[data-warm]');
  var SH = { rest: [158, 1], ah: [252, 1], ay: [168, 1.02], ee: [122, 1.04], oh: [212, .93], oo: [150, .87] }, F = { ah: [760, 1180, 2700], ay: [470, 1900, 2600], ee: [300, 2250, 3000], oh: [470, 860, 2550], oo: [320, 780, 2400] }, W = [60, 62, 64, 65, 67, 69, 71, 72], B = [61, 63, 66, 68, 70], NN = ['C', 'C sharp', 'D', 'E flat', 'E', 'F', 'F sharp', 'G', 'A flat', 'A', 'B flat', 'B'];
  var cur = { h: 158, w: 1 }, tgt = { h: 158, w: 1 }, v = 'ah', raf, voice = null, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, T = [];
  function shape(h, w) {
    var c = 380, x = function (d) { return (c + d * w).toFixed(1); }, y = 236 + h;
    var inn = 'M' + x(-262) + ' 252C' + x(-200) + ' 190 ' + x(-90) + ' 172 ' + c + ' 172C' + x(90) + ' 172 ' + x(200) + ' 190 ' + x(262) + ' 252C' + x(246) + ' ' + (252 + h * .62) + ' ' + x(140) + ' ' + (y + 6) + ' ' + c + ' ' + (y + 6) + 'C' + x(-140) + ' ' + (y + 6) + ' ' + x(-246) + ' ' + (252 + h * .62) + ' ' + x(-262) + ' 252Z';
    var lo = 'M44 262C' + x(-300) + ' ' + (300 + h * .78) + ' ' + x(-170) + ' ' + (y + 104) + ' ' + c + ' ' + (y + 104) + 'C' + x(170) + ' ' + (y + 104) + ' ' + x(300) + ' ' + (300 + h * .78) + ' 716 262C690 230 600 180 380 180C160 180 70 230 44 262Z';
    P.inn.setAttribute('d', inn); P.in2.setAttribute('d', inn); P.lo.setAttribute('d', lo); P.sh.setAttribute('d', lo + 'M44 262C96 214 190 120 292 104C332 98 360 112 380 128C400 112 428 98 468 104C570 120 664 214 716 262Z');
    P.ls.setAttribute('d', 'M44 262C' + x(-300) + ' ' + (300 + h * .78) + ' ' + x(-170) + ' ' + (y + 104) + ' ' + c + ' ' + (y + 104) + 'C' + x(170) + ' ' + (y + 104) + ' ' + x(300) + ' ' + (300 + h * .78) + ' 716 262C' + x(270) + ' ' + (290 + h * .7) + ' ' + x(150) + ' ' + (y + 74) + ' ' + c + ' ' + (y + 74) + 'C' + x(-150) + ' ' + (y + 74) + ' ' + x(-270) + ' ' + (290 + h * .7) + ' 44 262Z');
    P.lh.setAttribute('d', 'M' + x(-150) + ' ' + (y + 12) + 'C' + x(-110) + ' ' + (y + 28) + ' ' + x(-60) + ' ' + (y + 34) + ' ' + x(-20) + ' ' + (y + 35)); P.to.setAttribute('transform', 'translate(0 ' + (h - 282).toFixed(1) + ')');
  }
  function step() { cur.h += (tgt.h - cur.h) * .24; cur.w += (tgt.w - cur.w) * .24; var wob = voice && !calm ? Math.sin(performance.now() / 28) * 2.2 : 0; shape(cur.h + wob, cur.w); if (voice || Math.abs(tgt.h - cur.h) > .4) raf = requestAnimationFrame(step); else raf = 0; }
  function go(k) { tgt.h = SH[k][0]; tgt.w = SH[k][1]; if (calm) { cur.h = tgt.h; cur.w = tgt.w; shape(cur.h, cur.w); } else if (!raf) raf = requestAnimationFrame(step); }
  function start(m) {
    var A = QF.on(), t = A.currentTime, f = QF.hz(m - 5); if (voice) { voice.o.forEach(function (o, i) { o.frequency.setTargetAtTime(f * (i ? 1.004 : 1), t, .035); }); return; }
    var g = A.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(1, t + .07); g.connect(QF.out()); g.connect(QF.rev());
    var mix = A.createGain(), o = [0, 1].map(function (i) { var x = A.createOscillator(); x.type = 'sawtooth'; x.frequency.value = f * (i ? 1.004 : 1); x.connect(mix); x.start(t); return x; }), vb = A.createOscillator(), vg = A.createGain(); vb.frequency.value = 5.4; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .012, t + .5); vb.connect(vg); o.forEach(function (x) { vg.connect(x.frequency); }); vb.start(t);
    var b = F[v].map(function (fr, i) { var l = A.createBiquadFilter(), a = A.createGain(); l.type = 'bandpass'; l.frequency.value = fr; l.Q.value = [7, 11, 12][i]; a.gain.value = [.95, .5, .2][i]; mix.connect(l); l.connect(a); a.connect(g); return l; }), lp = A.createBiquadFilter(), la = A.createGain(); lp.type = 'lowpass'; lp.frequency.value = 420; la.gain.value = .1; mix.connect(lp); lp.connect(la); la.connect(g); voice = { o: o, g: g, vb: vb, b: b };
  }
  function stop() { if (!voice) return; var x = voice, t = QF.now(); voice = null; x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0, t, .06); x.o.concat(x.vb).forEach(function (o) { o.stop(t + .5); }); go('rest'); mark(null); }
  function mark(el) { s.querySelectorAll('.tk.on').forEach(function (e) { e.classList.remove('on'); }); if (el) el.classList.add('on'); }
  function num(el) { var k = el.dataset.k; return k[0] === 'b' ? B[+k[1]] : W[+k]; }
  function sing(el) { var m = num(el); mark(el); start(m); go(v); say.textContent = C.name[v] + ', on ' + NN[m % 12] + '.'; }
  function clear() { T.forEach(clearTimeout); T = []; }
  var down = false; function find(e) { var x = document.elementFromPoint(e.clientX, e.clientY); return x && x.closest ? x.closest('.tk') : null; }
  s.addEventListener('pointerdown', function (e) { var k = find(e); if (!k) return; clear(); down = true; e.preventDefault(); sing(k); });
  addEventListener('pointermove', function (e) { if (!down) return; var k = find(e); if (k && !k.classList.contains('on')) sing(k); }); ['pointerup', 'pointercancel', 'blur'].forEach(function (n) { addEventListener(n, function () { if (down) { down = false; stop(); } }); });
  s.querySelectorAll('.tk').forEach(function (k) { k.setAttribute('role', 'button'); k.setAttribute('tabindex', '0'); k.setAttribute('aria-label', 'Sing ' + NN[num(k) % 12]); k.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); sing(k); T.push(setTimeout(stop, 700)); } }); });
  function seq(list, gap) { clear(); if (voice) stop(); QF.on(); list.forEach(function (n, i) { T.push(setTimeout(function () { sing(s.querySelector('[data-k="' + n + '"]')); }, 30 + i * gap)); }); T.push(setTimeout(stop, list.length * gap + 260)); }
  V.forEach(function (b) { b.addEventListener('click', function () { v = b.dataset.v; V.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); seq([2], 520); }); });
  wu.addEventListener('click', function () { seq([0, 1, 2, 3, 4, 3, 2, 1, 0], 330); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { clear(); stop(); } }); shape(158, 1);
})({"name":{"ah":"Ah","ay":"Ay","ee":"Ee","oh":"Oh","oo":"Oo"}});