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
  var w = document.querySelector('.vl'); if (!w) return; var B = [].slice.call(w.querySelectorAll('.vn')), bow = w.querySelector('.bow'), say = document.querySelector('.vl__s'), G = [].slice.call(document.querySelectorAll('[data-str]')), F = [196, 293.66, 440, 659.25], st = 2, v = null, px = 0, pt = 0, T, auto, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function open(i) {
    var A = QF.on(), t = A.currentTime; if (v) return; var o = A.createOscillator(), o2 = A.createOscillator(), mx = A.createGain(), g = A.createGain(), vb = A.createOscillator(), vg = A.createGain(), out = A.createBiquadFilter(); o.type = o2.type = 'sawtooth'; o.frequency.value = F[st]; o2.frequency.value = F[st] * 1.003; o2.connect(mx); o.connect(mx); mx.gain.value = .5;
    var sz = i / 4; [[280 + 220 * (1 - sz), 5, 1.2], [460 + 260 * (1 - sz), 5, 1], [1100, 2, .5], [2600, 1.6, .55]].forEach(function (b) { var l = A.createBiquadFilter(), k = A.createGain(); l.type = 'bandpass'; l.frequency.value = b[0]; l.Q.value = b[1]; k.gain.value = b[2] * (b[0] < 900 ? .45 + .55 * sz : 1); mx.connect(l); l.connect(k); k.connect(out); }); out.type = 'lowpass'; out.frequency.value = 5200; out.connect(g); g.gain.value = 0; g.connect(QF.out()); g.connect(QF.rev());
    vb.frequency.value = 5.6; vg.gain.value = 3; vb.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency); o.start(t); o2.start(t); vb.start(t); v = { o: o, o2: o2, vb: vb, g: g };
  }
  function vol(x) { if (v) v.g.gain.setTargetAtTime(Math.min(.62, x), QF.now(), .045); } function close() { if (!v) return; var x = v, t = QF.now(); v = null; x.g.gain.cancelScheduledValues(t); x.g.gain.setTargetAtTime(0, t, .06); [x.o, x.o2, x.vb].forEach(function (o) { o.stop(t + .6); }); }
  function put(i, x) { var b = B[i], r = w.getBoundingClientRect(), k = b.getBoundingClientRect(), h = k.height; w.style.setProperty('--by', (k.top - r.top + h * .665) + 'px'); w.style.setProperty('--bx', x + 'px'); bow.classList.add('on'); B.forEach(function (e, n) { e.classList.toggle('on', n === i); }); }
  function name(i) { say.textContent = B[i].dataset.say; }
  function stroke(i) { clearInterval(auto); var r = w.getBoundingClientRect(), k = B[i].getBoundingClientRect(), c = k.left - r.left + k.width / 2, n = 0, N = 46, D = Math.min(150, r.width * .3); open(i); name(i); auto = setInterval(function () { n++; var p = n / N; put(i, calm ? c : c + D * Math.cos(p * Math.PI)); vol(.5 * Math.sin(Math.min(1, p) * Math.PI)); if (n >= N) { clearInterval(auto); close(); } }, 26); }
  var dn = -1, mv = 0; B.forEach(function (b, i) {
    b.addEventListener('pointerdown', function (e) { clearInterval(auto); dn = i; mv = 0; px = e.clientX; pt = performance.now(); if (b.setPointerCapture) b.setPointerCapture(e.pointerId); open(i); name(i); put(i, e.clientX - w.getBoundingClientRect().left); });
    b.addEventListener('pointermove', function (e) { if (dn !== i) return; var t = performance.now(), d = Math.abs(e.clientX - px); mv += d; vol(d / Math.max(8, t - pt) * .75); px = e.clientX; pt = t; clearTimeout(T); T = setTimeout(function () { vol(0); }, 90); put(i, e.clientX - w.getBoundingClientRect().left); });
    b.addEventListener('pointerup', function () { if (dn !== i) return; dn = -1; clearTimeout(T); close(); if (mv < 12) stroke(i); }); b.addEventListener('pointercancel', function () { dn = -1; close(); }); b.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); stroke(i); } });
  });
  G.forEach(function (b, i) { b.addEventListener('click', function () { st = i; G.forEach(function (x, n) { x.setAttribute('aria-pressed', n === i); }); var k = B.findIndex(function (e) { return e.classList.contains('on') && e.offsetWidth; }); stroke(k < 0 ? 4 : k); }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { clearInterval(auto); close(); } });
})(null);
(function year() {
  document.querySelectorAll('[data-year]').forEach(function (r) {
    var D = JSON.parse(r.dataset.year), o = r.querySelector('[data-now]'), n = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })), p = function (x) { return ('0' + x).slice(-2); }, k = n.getFullYear() + '-' + p(n.getMonth() + 1) + '-' + p(n.getDate());
    function dt(s) { var a = s.split('-'); return new Date(+a[0], a[1] - 1, +a[2]); } function say(d) { return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }); } function next(s) { var d = dt(s); d.setDate(d.getDate() + 1); return d; }
    var c = r.querySelector('[data-d="' + k + '"]'); if (c) c.classList.add('now'); var b = D.breaks.filter(function (x) { return k >= x[0] && k <= x[1]; })[0], f = D.breaks.filter(function (x) { return x[0] > k; })[0];
    if (k < D.first) o.textContent = 'Classes start on ' + say(dt(D.first)) + '.'; else if (k > D.last) o.textContent = 'This school year is over. Ask about the next one.'; else if (b) o.textContent = b[2] + ' today. Classes start again on ' + say(next(b[1])) + '.'; else o.textContent = 'Classes are on this week.' + (f ? ' Next days off: ' + f[2] + ', from ' + say(dt(f[0])) + '.' : '');
  });
})(null);
(function tuition() {
  document.querySelectorAll('[data-tu]').forEach(function (r) {
    var D = JSON.parse(r.dataset.tu), w = 0, l = 0, W = [].slice.call(r.querySelectorAll('[data-w]')), L = [].slice.call(r.querySelectorAll('[data-l]')), sb = r.querySelector('input'), q = function (s) { return r.querySelector(s); };
    function m(v) { return '$' + (Math.round(v * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
    function set() { var g = w ? D.b : D.a, p = g.p[l], fee = D.reg + (w ? 0 : D.recital); if (!w && sb.checked) p *= 1 - D.sib / 100; q('[data-p]').textContent = m(p); q('[data-fee]').textContent = m(fee); q('[data-sum]').textContent = m(p + fee); q('[data-mo]').textContent = m((p + fee - D.deposit) / D.months); q('[data-moline]').hidden = !!w; q('[data-sib]').hidden = !!w; q('[data-gn]').textContent = g.note; W.forEach(function (x, i) { x.setAttribute('aria-pressed', i === w); }); L.forEach(function (x, i) { x.setAttribute('aria-pressed', i === l); }); }
    W.forEach(function (x, i) { x.addEventListener('click', function () { w = i; set(); }); }); L.forEach(function (x, i) { x.addEventListener('click', function () { l = i; set(); }); }); sb.addEventListener('change', set); set();
  });
})(null);
(function(){if(!matchMedia('(max-width:759px)').matches)return;var M=[].slice.call(document.querySelectorAll('.yr__m'));if(M.length<4)return;var n=new Date(),k=(n.getFullYear()-2026)*12+n.getMonth()-8;k=Math.max(0,Math.min(M.length-2,k));M.forEach(function(m,i){if(i!==k&&i!==k+1)m.hidden=true});var b=document.createElement('button');b.type='button';b.className='btn btn--line';b.textContent='Show the whole year';b.style.marginTop='18px';b.onclick=function(){M.forEach(function(m){m.hidden=false});b.remove()};document.querySelector('.yr__w').after(b)})();