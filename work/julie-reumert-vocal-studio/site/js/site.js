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
  var box = document.querySelector('.house'); if (!box) return; var cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), r = document.querySelector('[data-vol]'), hold = document.querySelector('[data-hold]'), mk = document.querySelector('[data-mark]'), sy = document.querySelector('[data-say]');
  var W, H, D, F, hx, hy, base, lit = [], chand, lvl = r.value / 100, held = false, voice = null, last = 0, raf = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches, N = 7;
  function P(x, y, z) { var s = F / z; return [hx + x * s, hy - (y - 2.3) * s, s]; }
  function ring(a, R) { return [R * Math.sin(a), 17 + R * 1.32 * Math.cos(a)]; }
  function quad(c, a, b, d, e, f) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.closePath(); c.fillStyle = f; c.fill(); }
  function mix(a, b, t) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')'; }
  function tier(c, k, L) {
    var S = 46, M = 2.26, Y = 3.1 + k * 3.55, R = 13 + k * .22, i, s, list = [];
    for (i = 0; i < S; i++) list.push(i); list.sort(function (a, b) { return Math.abs(b - S / 2 + .5) - Math.abs(a - S / 2 + .5); }).reverse();
    list.forEach(function (i) {
      var a0 = -M + 2 * M * i / S, a1 = -M + 2 * M * (i + 1) / S, am = (a0 + a1) / 2, A = ring(a0, R), B = ring(a1, R), A2 = ring(a0, R + 2.6), B2 = ring(a1, R + 2.6); if (A[1] < 4.5 || B[1] < 4.5) return;
      var sh = .72 + .28 * Math.cos(am), q = function (p, y) { return P(p[0], y, p[1]); };
      quad(c, q(A2, Y), q(B2, Y), q(B2, Y + 3.55), q(A2, Y + 3.55), L ? mix([96, 38, 30], [178, 92, 50], sh * .7) : mix([14, 24, 23], [22, 36, 33], sh));
      if (L) { var g = q(ring(am, R + 2.5), Y + 2.5), gr = c.createRadialGradient(g[0], g[1], 0, g[0], g[1], g[2] * 1.5); gr.addColorStop(0, 'rgba(255,214,140,.55)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = gr; c.fillRect(g[0] - g[2] * 1.5, g[1] - g[2] * 1.5, g[2] * 3, g[2] * 3); }
      quad(c, q(A, Y + 3.55), q(B, Y + 3.55), q(B2, Y + 3.55), q(A2, Y + 3.55), L ? mix([92, 60, 38], [168, 118, 70], sh) : mix([12, 22, 21], [18, 30, 28], sh));
      if (i % 4 === 0) { var pa = ring(a0, R + .3), pb = ring(a0 + .012, R + .3); quad(c, q(pa, Y), q(pb, Y), q(pb, Y + 3.55), q(pa, Y + 3.55), L ? '#e2b368' : '#2b3f39'); }
      [0.2, 0.5, 0.8].forEach(function (t) { var a = a0 + (a1 - a0) * t, p = ring(a, R + 1), m = P(p[0], Y + 1.42, p[1]), w = m[2] * .23; c.beginPath(); c.moveTo(m[0] - w, m[1] + w * 1.7); c.lineTo(m[0] - w, m[1] - w * .3); c.quadraticCurveTo(m[0], m[1] - w * 1.5, m[0] + w, m[1] - w * .3); c.lineTo(m[0] + w, m[1] + w * 1.7); c.fillStyle = L ? 'rgba(122,26,34,.95)' : 'rgba(28,30,31,.95)'; c.fill(); });
      quad(c, q(A, Y), q(B, Y), q(B, Y + 1.15), q(A, Y + 1.15), L ? mix([150, 110, 62], [250, 226, 176], sh) : mix([25, 41, 37], [44, 64, 57], sh));
      quad(c, q(A, Y + 1.03), q(B, Y + 1.03), q(B, Y + 1.2), q(A, Y + 1.2), L ? '#fff0c8' : '#4b675c'); quad(c, q(A, Y - .04), q(B, Y - .04), q(B, Y + .13), q(A, Y + .13), L ? '#c99342' : '#33493f');
      var m = q(ring(am, R), Y + .58), z = m[2]; c.lineWidth = Math.max(.6, z * .055); c.strokeStyle = L ? '#a86c26' : '#547265'; c.beginPath(); c.ellipse(m[0], m[1], z * .22, z * .27, 0, 0, 7); c.stroke(); var e0 = q(A, Y + .8), e1 = q(B, Y + .8), em = q(ring(am, R), Y + .2); c.beginPath(); c.moveTo(e0[0], e0[1]); c.quadraticCurveTo(em[0], em[1] + z * .08, e1[0], e1[1]); c.stroke();
    });
    for (i = 0; i <= S; i += 2) { var a = -M + 2 * M * i / S, p = ring(a, R - .16); if (p[1] < 4.8) continue; var m = P(p[0], Y + .98, p[1]), z = m[2]; if (L) { var g = c.createRadialGradient(m[0], m[1], 0, m[0], m[1], z * 1.7); g.addColorStop(0, 'rgba(255,232,170,.85)'); g.addColorStop(.18, 'rgba(255,206,120,.42)'); g.addColorStop(1, 'rgba(255,180,90,0)'); c.fillStyle = g; c.fillRect(m[0] - z * 1.7, m[1] - z * 1.7, z * 3.4, z * 3.4); } [-.17, .17].forEach(function (d) { c.beginPath(); c.arc(m[0] + d * z, m[1], z * .115, 0, 7); c.fillStyle = L ? '#fffdf0' : '#5d7a6d'; c.fill(); }); }
  }
  function stalls(c, from, to, L) {
    for (var j = to; j >= from; j--) {
      var z = 8.6 + j * 1.28, y = -1.25 + j * .085, half = Math.min(9.6, 5.6 + j * .5), n = Math.floor(half / .66), i, s;
      for (s = -1; s <= 1; s += 2) for (i = n; i >= 1; i--) { var x = s * (.35 + i * .66), zz = z - Math.abs(x) * Math.abs(x) * .03, m = P(x, y + 1.02, zz), w = m[2] * .29, h = m[2] * 1.02, t = j / 16; if (m[0] < -w * 2 || m[0] > W + w * 2) continue;
        var f = c.createLinearGradient(0, m[1] - w, 0, m[1] + h * .7); if (L) { f.addColorStop(0, mix(o.velvet[0], o.velvet[1], .25 + t * .3)); f.addColorStop(1, mix(o.velvet[2], o.velvet[1], .25)); } else { f.addColorStop(0, '#2d2b2e'); f.addColorStop(1, '#141c1b'); }
        c.beginPath(); c.moveTo(m[0] - w, m[1] + h); c.lineTo(m[0] - w, m[1]); c.quadraticCurveTo(m[0] - w * .9, m[1] - w * .75, m[0], m[1] - w * .8); c.quadraticCurveTo(m[0] + w * .9, m[1] - w * .75, m[0] + w, m[1]); c.lineTo(m[0] + w, m[1] + h); c.closePath(); c.fillStyle = f; c.fill(); c.lineWidth = Math.max(.7, m[2] * .035); c.strokeStyle = L ? '#dba455' : '#3f4a47'; c.stroke();
        quad(c, [m[0] - w * .92, m[1] + h * .56], [m[0] + w * .92, m[1] + h * .56], [m[0] + w * .92, m[1] + h * .74], [m[0] - w * .92, m[1] + h * .74], L ? mix(o.velvet[1], o.velvet[0], .5) : '#262b2b'); }
    }
  }
  function sky(c) {
    var i, g, top = P(0, 23, 24); c.fillStyle = o.dark; c.fillRect(0, 0, W, H);
    // the floor, the back of the hall, the painted ceiling
    var fl = c.createLinearGradient(0, hy, 0, H); fl.addColorStop(0, '#182522'); fl.addColorStop(1, '#0b1211'); c.fillStyle = fl; c.fillRect(0, hy, W, H - hy);
    for (i = 0; i < 9; i++) { var R = 13.4 - i * 1.42, yy = 21.6 + Math.sqrt(1 - Math.pow(R / 14, 2)) * 5, a, p; c.beginPath(); for (a = 0; a <= 64; a++) { p = ring(a / 64 * Math.PI * 2, R); p = P(p[0], yy, Math.max(4, p[1])); a ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.closePath(); c.fillStyle = ['#1a2e29', '#223a33', '#1a2e29', '#28443b', '#223a33', '#2c4b41', '#28443b', '#33564a', '#3b6355'][i]; c.fill(); c.lineWidth = i % 2 ? 1 : 2; c.strokeStyle = '#4f7566'; c.stroke(); }
    for (i = 0; i < 24; i++) { var t = i / 24 * Math.PI * 2, u = ring(t, 13.2), v = ring(t, 3); u = P(u[0], 23.3, Math.max(4, u[1])); v = P(v[0], 26.4, v[1]); c.beginPath(); c.moveTo(u[0], u[1]); c.lineTo(v[0], v[1]); c.strokeStyle = 'rgba(110,150,132,.4)'; c.lineWidth = 1; c.stroke(); }
  }
  function lamp(c, L) {
    var t = P(0, 26.4, 17), b = P(0, 17.6, 17), z = b[2], i, j, g; c.strokeStyle = L ? '#d9a95c' : '#4f7566'; c.lineWidth = 2; c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(b[0], b[1] - z * 1.6); c.stroke();
    if (L) { g = c.createRadialGradient(b[0], b[1], 0, b[0], b[1], z * 11); g.addColorStop(0, 'rgba(255,226,160,.5)'); g.addColorStop(.3, 'rgba(255,205,120,.16)'); g.addColorStop(1, 'rgba(255,190,100,0)'); c.fillStyle = g; c.fillRect(b[0] - z * 11, b[1] - z * 11, z * 22, z * 22); }
    [[1.0, -1.35, 10], [1.75, -.7, 18], [2.35, 0, 26], [1.5, .75, 14], [.7, 1.3, 7]].forEach(function (q) { c.beginPath(); c.ellipse(b[0], b[1] + q[1] * z, q[0] * z, q[0] * z * .24, 0, 0, 7); c.strokeStyle = L ? '#c98f3c' : '#3d5a4f'; c.lineWidth = Math.max(1, z * .09); c.stroke(); for (j = 0; j < q[2]; j++) { var a = j / q[2] * Math.PI * 2, x = b[0] + Math.cos(a) * q[0] * z, y = b[1] + q[1] * z + Math.sin(a) * q[0] * z * .24; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + z * .42); c.strokeStyle = L ? 'rgba(255,240,205,.7)' : 'rgba(130,165,150,.35)'; c.lineWidth = Math.max(.7, z * .05); c.stroke(); c.beginPath(); c.arc(x, y - z * .06, z * .1, 0, 7); c.fillStyle = L ? '#fffbe8' : '#6c8a7d'; c.fill(); } });
  }
  function lip(c) { var y0 = P(0, 0, 6.9)[1], g = c.createLinearGradient(0, y0, 0, H), i, a, b; c.beginPath(); c.moveTo(0, H); c.lineTo(0, y0 + 26); c.quadraticCurveTo(hx, y0 - 14, W, y0 + 26); c.lineTo(W, H); c.closePath(); g.addColorStop(0, '#a8713f'); g.addColorStop(1, '#5b3519'); c.fillStyle = g; c.fill(); c.save(); c.clip(); for (i = -26; i <= 26; i++) { a = P(i * .42, 0, 7.4); b = P(i * .42, 0, 2.6); c.beginPath(); c.moveTo(a[0], a[1] - 20); c.lineTo(b[0], b[1]); c.strokeStyle = 'rgba(45,22,8,.55)'; c.lineWidth = 1.3; c.stroke(); } g = c.createLinearGradient(0, y0, 0, y0 + 60); g.addColorStop(0, 'rgba(255,214,150,.5)'); g.addColorStop(1, 'rgba(255,214,150,0)'); c.fillStyle = g; c.fillRect(0, y0 - 20, W, 90); c.restore(); }
  function make(fn) { var c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; var x = c.getContext('2d'); x.setTransform(D, 0, 0, D, 0, 0); fn(x); return c; }
  function size() {
    var q = box.getBoundingClientRect(); if (!q.width) return; W = q.width; H = q.height; D = Math.min(1.6, window.devicePixelRatio || 1); cv.width = W * D; cv.height = H * D; hx = W * .5; hy = H * .73; F = Math.min(W * .69, H * .82);
    base = make(function (c) { sky(c); lamp(c, 0); for (var k = 4; k >= 0; k--) tier(c, k, 0); stalls(c, 0, 14, 0); });
    lit = [function (c) { stalls(c, 0, 5, 1); }, function (c) { stalls(c, 6, 14, 1); }].concat([0, 1, 2, 3, 4].map(function (k) { return function (c) { tier(c, k, 1); }; })).map(make);
    chand = make(function (c) { lamp(c, 1); }); var L = make(lip); base.lip = L; paint();
  }
  function lev(i) { var t = lvl * 1.02 * N - i; t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function paint() {
    if (!base) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(base, 0, 0); ctx.globalAlpha = .25 + .75 * lvl; ctx.drawImage(chand, 0, 0);
    [6, 5, 4, 3, 2, 1, 0].forEach(function (i) { var a = lev(i); if (a > .01) { ctx.globalAlpha = a; ctx.drawImage(lit[i], 0, 0); } }); if (lev(0) < 1 || lev(1) < 1) { /* the near rows stay in front of the far ones */ } ctx.globalAlpha = 1; ctx.drawImage(base.lip, 0, 0);
    var k = Math.max(0, Math.min(N - 1, Math.ceil(lvl * 1.02 * N - .5) - 1)); mk.textContent = ['pp', 'p', 'mp', 'mf', 'f', 'ff', 'ff'][k]; sy.textContent = o.reach[k]; r.value = Math.round(lvl * 100); r.setAttribute('aria-valuetext', o.reach[k]);
  }
  function sing() {
    QF.on(); var A = QF.ctx(), t = A.currentTime, os = A.createOscillator(), os2 = A.createOscillator(), vb = A.createOscillator(), vg = A.createGain(), g = A.createGain(), pre = A.createGain(); os.type = 'sawtooth'; os2.type = 'triangle'; os.frequency.value = os2.frequency.value = 523.25; vb.frequency.value = 5.7; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(24, t + 1.1); vb.connect(vg); vg.connect(os.detune); vg.connect(os2.detune); pre.gain.value = .5; os.connect(pre); var og = A.createGain(); og.gain.value = .16; os2.connect(og); og.connect(g);
    [[820, 9, 1], [1300, 9, .55], [2950, 8, .5], [3700, 9, .24]].forEach(function (f) { var b = A.createBiquadFilter(), e = A.createGain(); b.type = 'bandpass'; b.frequency.value = f[0]; b.Q.value = f[1]; e.gain.value = f[2]; pre.connect(b); b.connect(e); e.connect(g); });
    g.gain.setValueAtTime(.0001, t); g.connect(QF.out()); g.connect(QF.rev()); os.start(t); os2.start(t); vb.start(t); voice = { g: g, stop: function () { var n = A.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(.0001, n, .16); [os, os2, vb].forEach(function (x) { x.stop(n + 1); }); } };
  }
  function step(t) { var dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (held) { lvl = Math.min(1, lvl + dt / 4.4); if (voice) voice.g.gain.setTargetAtTime(.03 + .42 * lvl, QF.now(), .05); } else lvl = Math.max(.16, lvl - dt / 9); paint(); if (held || lvl > .16) raf = requestAnimationFrame(step); else raf = 0; }
  function go() { if (held) return; held = true; hold.classList.add('on'); lvl = .04; sing(); last = performance.now(); if (!raf) raf = requestAnimationFrame(step); }
  function off() { if (!held) return; held = false; hold.classList.remove('on'); if (voice) voice.stop(); voice = null; if (still) { cancelAnimationFrame(raf); raf = 0; } }
  hold.addEventListener('pointerdown', function (e) { e.preventDefault(); try { hold.setPointerCapture(e.pointerId); } catch (x) {} go(); }); ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach(function (n) { hold.addEventListener(n, off); }); hold.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  hold.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); go(); } }); hold.addEventListener('keyup', off); document.addEventListener('visibilitychange', off);
  r.addEventListener('input', function () { cancelAnimationFrame(raf); raf = 0; lvl = r.value / 100; paint(); });
  var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(size, 120); }); size();
})({"reach":["The front row can hear you","The back of the seats","The first tier","The second tier","The third tier","The fourth tier","The last row, under the roof"],"dark":"#0c1715","velvet":[[224,82,90],[165,31,51],[75,13,27]]});
(function(){document.querySelectorAll('.visit a[href*="google.com/maps"]').forEach(function(a){a.href='#write';a.removeAttribute('target');a.textContent='Ask for a lesson'})})();