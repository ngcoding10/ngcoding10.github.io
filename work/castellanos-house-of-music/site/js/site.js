window.HOURS = [[["11:00","16:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["12:00","19:00"]],[["11:00","18:00"]]];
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

(function client(D) {
  var s = document.querySelector('.cb'); if (!s) return; var J = [].slice.call(s.querySelectorAll('.jk')), P = s.querySelector('.cb__pl'), W = [].slice.call(s.querySelectorAll('.w')), ND = s.querySelector('.cb__n'), say = [].slice.call(document.querySelectorAll('.js li')), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var on = D.start, pos = D.p[on].slice(), drag = false, rot = 0, pts = [], i, n = 31, raf = 0, idle = 0, end = [716, 610], AN, buf, lv = 0;
  for (i = 0; i < n; i++) { var u = i / (n - 1), X = pos[0] + (end[0] - pos[0]) * u + Math.sin(u * Math.PI) * -40, Y = pos[1] + 80 + (end[1] - pos[1] - 80) * u; pts.push([X, Y, X, Y]); }
  function step() {
    var L = 23, i, q, k, a, b, dx, dy, m, r;
    for (i = 1; i < n - 1; i++) { q = pts[i]; var vx = (q[0] - q[2]) * .93, vy = (q[1] - q[3]) * .93; q[2] = q[0]; q[3] = q[1]; q[0] += vx; q[1] += vy + .55; }
    var c = Math.cos(rot), t = Math.sin(rot);
    for (k = 0; k < 26; k++) { pts[0][0] = pos[0] - t * 74; pts[0][1] = pos[1] + c * 74; pts[1][0] = pos[0] - t * 96; pts[1][1] = pos[1] + c * 96; pts[n - 1][0] = end[0]; pts[n - 1][1] = end[1]; for (i = 1; i < n - 1; i++) { a = pts[i]; b = pts[i + 1]; dx = b[0] - a[0]; dy = b[1] - a[1]; m = Math.sqrt(dx * dx + dy * dy) || 1; if (m < L && m > L * .55) continue; r = (m - (m > L ? L : L * .55)) / m / 2; if (i > 1) { a[0] += dx * r; a[1] += dy * r; } if (i + 1 < n - 1) { b[0] -= dx * r; b[1] -= dy * r; } } }
  }
  function draw() {
    var i, p = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1); for (i = 1; i < n - 1; i++) p += 'Q' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1) + ' ' + ((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1) + ' ' + ((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1); W.forEach(function (w) { w.setAttribute('d', p); });
    P.setAttribute('transform', 'translate(' + pos[0].toFixed(1) + ' ' + pos[1].toFixed(1) + ') rotate(' + (rot * 57.3).toFixed(1) + ') scale(' + (drag ? 1.1 : 1) + ')');
  }
  function meter() { if (AN) { AN.getByteTimeDomainData(buf); var m = 0; for (var z = 0; z < buf.length; z += 2) m = Math.max(m, Math.abs(buf[z] - 128)); m = Math.min(1, m / 74); lv += (m - lv) * (m > lv ? .4 : .09); } ND.setAttribute('transform', 'rotate(' + (-48 + lv * 92).toFixed(1) + ' 320 212)'); }
  function frame() { var i; step(); draw(); meter(); var mv = 0; for (i = 1; i < n - 1; i++) mv = Math.max(mv, Math.abs(pts[i][0] - pts[i][2]) + Math.abs(pts[i][1] - pts[i][3])); idle = drag || mv > .25 || lv > .01 || fly ? 0 : idle + 1; raf = idle < 40 ? requestAnimationFrame(frame) : 0; }
  function wake() { idle = 0; if (!raf) raf = requestAnimationFrame(frame); }
  var fly = 0;
  function go(k, quiet) {
    var a = pos.slice(), b = D.p[k], t0 = performance.now(), T = calm ? 1 : 260; on = k; J.forEach(function (j) { j.classList.remove('on'); }); fly = 1; wake();
    (function mv(t) { var u = Math.min(1, (performance.now() - t0) / T), e = 1 - Math.pow(1 - u, 3); pos = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e - Math.sin(u * Math.PI) * 30]; if (u < 1) requestAnimationFrame(mv); else { fly = 0; if (on !== k) return; J.forEach(function (j, q) { j.classList.toggle('on', q === k); j.setAttribute('aria-pressed', q === k); }); say.forEach(function (l, q) { l.hidden = q !== k; }); if (!quiet) play(D.k[k]); } })();
  }
  // sound: one bus for each riff, so pulling the plug stops it
  var A, bus, nb, ks = {}, vw;
  function wk() { if (!A) { A = new (window.AudioContext || window.webkitAudioContext)(); AN = A.createAnalyser(); AN.fftSize = 512; buf = new Uint8Array(512); var c = A.createDynamicsCompressor(); AN.connect(c); c.connect(A.destination); nb = A.createBuffer(1, A.sampleRate, A.sampleRate); var d = nb.getChannelData(0); for (var z = 0; z < d.length; z++) d[z] = Math.random() * 2 - 1; } if (A.state === 'suspended') A.resume(); }
  function cut() { if (bus) { var b = bus, t = A.currentTime; b.gain.setTargetAtTime(0, t, .02); setTimeout(function () { b.disconnect(); }, 200); bus = null; } }
  function ev(v, t, a, d, h) { var g = A.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); if (h) g.gain.setValueAtTime(v, t + a + h); g.gain.exponentialRampToValueAtTime(.0004, t + a + (h || 0) + d); g.connect(bus); return g; }
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function tn(w, m, t, v, a, h, d, c, q) { var o = A.createOscillator(), l = A.createBiquadFilter(); if (w === 'v') o.setPeriodicWave(vw); else o.type = w; o.frequency.value = hz(m); l.type = 'lowpass'; l.frequency.value = c; l.Q.value = q || .6; o.connect(l); l.connect(ev(v, t, a, d, h)); o.start(t); o.stop(t + a + h + d + .05); return o; }
  function nz(t, v, d, fr, ty) { var o = A.createBufferSource(), l = A.createBiquadFilter(); o.buffer = nb; l.type = ty; l.frequency.value = fr; o.connect(l); l.connect(ev(v, t, .001, d)); o.start(t, Math.random() * .5); o.stop(t + d + .05); }
  function pl(m, t, v, d, br) { var fq = hz(m), r = A.sampleRate, key = m + '-' + br, b = ks[key]; if (!b) { var N = Math.round(r / fq), L = Math.round(r * 2), y, p = 0, z; b = ks[key] = A.createBuffer(1, L, r); y = b.getChannelData(0); for (z = 0; z < N; z++) { p = (1 - br) * p + br * (Math.random() * 2 - 1); y[z] = p * 1.5; } for (z = N; z < L; z++) y[z] = (y[z - N] + (y[z - N - 1] || 0)) * .4975; } var o = A.createBufferSource(); o.buffer = b; o.connect(ev(v, t, .002, d)); o.start(t); o.stop(t + d + .05); }
  function play(k) {
    wk(); cut(); bus = A.createGain(); bus.gain.value = .9; bus.connect(AN); var t = A.currentTime + .05, B = 60 / 104, z; nz(t - .04, .5, .02, 900, 'lowpass');
    function each(a, fn) { a.forEach(function (q) { fn(q, t + q[0] * B); }); }
    if (k === 'guitar') each([[0, 43, 50, 55, 59, 62, 67], [1.5, 43, 50, 55, 59, 62, 67], [2, 48, 52, 55, 60, 64], [3.5, 50, 57, 62, 66], [4, 43, 50, 55, 59, 62, 67], [5.5, 43, 50, 55, 59, 65, 67], [6, 48, 52, 55, 60, 64], [7, 43, 50, 55, 59, 62, 67]], function (q, T) { q.slice(1).forEach(function (m, x) { pl(m, T + x * .013, .3, 1.5, .62); }); });
    if (k === 'bass') each([[0, 31], [.75, 31], [1.5, 34], [2, 36], [2.75, 36], [3.5, 38], [4, 31], [4.75, 43], [5.5, 41], [6, 36], [6.5, 38], [7, 31]], function (q, T) { pl(q[1], T, .95, .55, .25); tn('sine', q[1], T, .3, .004, .12, .25, 400); });
    if (k === 'drums') { for (z = 0; z < 16; z++) nz(t + z * B / 2, z % 2 ? .1 : .17, .04, 8000, 'highpass'); [0, 1.5, 2.5, 4, 5.5, 6.5].forEach(function (q) { var o = A.createOscillator(), T = t + q * B; o.frequency.setValueAtTime(150, T); o.frequency.exponentialRampToValueAtTime(46, T + .12); o.connect(ev(.9, T, .002, .26)); o.start(T); o.stop(T + .4); }); [1, 3, 5, 7, 7.5, 7.75].forEach(function (q) { nz(t + q * B, .5, .16, 2400, 'bandpass'); tn('triangle', 55, t + q * B, .3, .001, .02, .1, 3000); }); }
    if (k === 'piano') each([[0, 43, 59, 62, 67], [1, 62], [1.5, 67], [2, 48, 60, 64, 67], [3, 71], [3.5, 69], [4, 50, 62, 66, 69], [5, 66], [5.5, 74], [6, 43, 59, 62, 71], [7, 67]], function (q, T) { q.slice(1).forEach(function (m) { tn('triangle', m, T, .24, .003, .02, 1.2, 900 + hz(m) * 4); tn('sine', m + 12, T, .06, .002, .01, .5, 6000); }); });
    if (k === 'voice') { if (!vw) { var a = [0, 1, .7, .5, .55, .35, .16, .1, .12, .06, .03]; vw = A.createPeriodicWave(new Float32Array(a.length), new Float32Array(a)); } each([[0, 67, .9], [1, 71, .9], [2, 74, 1.8], [4, 72, .9], [5, 71, .9], [6, 67, 1.7]], function (q, T) { [0, -12].forEach(function (x) { var o = tn('v', q[1] + x, T, x ? .07 : .2, .07, q[2] * B - .1, .16, 1500, 2.2), l = A.createOscillator(), g = A.createGain(); l.frequency.value = 5.4; g.gain.value = 5; l.connect(g); g.connect(o.frequency); l.start(T + .2); l.stop(T + 2.4); }); }); }
    if (k === 'strings') each([[0, 43, 55, 62, 71, 2], [2, 48, 55, 64, 72, 2], [4, 50, 57, 66, 74, 2], [6, 43, 59, 67, 79, 2]], function (q, T) { q.slice(1, 5).forEach(function (m) { tn('sawtooth', m, T, .055, .16, q[5] * B - .22, .3, 2600); tn('sawtooth', m + .06, T, .045, .2, q[5] * B - .22, .3, 2200); }); });
    if (k === 'brass') each([[0, .3], [.75, .3], [1.5, .9], [4, .3], [4.75, .3], [5.5, 1.5]], function (q, T) { (q[0] < 4 ? [55, 62, 65, 71] : [57, 62, 66, 72]).forEach(function (m) { tn('sawtooth', m, T, .085, .03, q[1] * B, .1, 3200); }); });
    if (k === 'winds') each([[0, 67], [.5, 69], [1, 71], [1.5, 74], [2, 76, 1], [3, 74], [3.5, 71], [4, 72], [4.5, 71], [5, 69], [5.5, 66], [6, 67, 1.6]], function (q, T) { tn('square', q[1], T, .13, .03, (q[2] || .5) * B - .08, .07, 1500); nz(T, .02, .05, 3000, 'bandpass'); });
    wake();
  }
  function pt(e) { var r = s.getBoundingClientRect(), k = 640 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }
  var off, moved;
  P.addEventListener('pointerdown', function (e) { e.preventDefault(); var p = pt(e); off = [pos[0] - p[0], pos[1] - p[1]]; drag = true; moved = 0; try { P.setPointerCapture(e.pointerId); } catch (x) { } J.forEach(function (j) { j.classList.remove('on'); }); if (A) cut(); wake(); });
  P.addEventListener('pointermove', function (e) { if (!drag) return; var p = pt(e), x = p[0] + off[0], y = p[1] + off[1]; moved += Math.abs(x - pos[0]) + Math.abs(y - pos[1]); pos = [Math.max(20, Math.min(620, x)), Math.max(60, Math.min(620, y))]; });
  function drop() { if (!drag) return; drag = false; var b = on, m = 1e9; if (moved > 6) D.p.forEach(function (q, i) { var d = Math.hypot(q[0] - pos[0], q[1] - pos[1]); if (d < m) { m = d; b = i; } }); go(b); }
  P.addEventListener('pointerup', drop); P.addEventListener('pointercancel', drop);
  J.forEach(function (j, i) { j.setAttribute('role', 'button'); j.setAttribute('tabindex', '0'); j.setAttribute('aria-label', 'Plug into ' + D.t[i]); j.addEventListener('click', function () { go(i); }); j.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && A) cut(); });
  for (i = 0; i < 160; i++) step(); draw(); meter(); J[on].classList.add('on');
})({"p":[[104,342],[248,342],[392,342],[536,342],[104,512],[248,512],[392,512],[536,512]],"k":["guitar","bass","drums","piano","voice","strings","brass","winds"],"t":["Guitar","Bass","Drums","Piano","Voice","Strings","Brass","Woodwinds"],"start":4});