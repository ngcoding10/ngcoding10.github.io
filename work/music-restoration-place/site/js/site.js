window.HOURS = [[["11:00","17:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["11:00","17:00"]]];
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
  var cv = document.querySelector('.gv__c'); if (!cv) return; var host = cv.parentNode, g = cv.getContext('2d'), dpr, W, H, base, dust, dg, U, bits = [], total = 1, left = 1, wide, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function R(s) { var t = s; return function () { t = (t * 16807) % 2147483647; return t / 2147483647; }; }
  function size() {
    W = host.clientWidth; H = host.clientHeight; wide = W > 900; dpr = Math.min(2, window.devicePixelRatio || 1); [cv].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; }); U = Math.max(W, 900) / 1280; vinyl(); dirt(0); draw();
  }
  // grooves: arcs round a centre far off the page, each one wobbling with the sound cut into it, lit from one side
  function vinyl() {
    base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height; var c = base.getContext('2d'); c.scale(dpr, dpr); c.fillStyle = '#0b0c0f'; c.fillRect(0, 0, W, H); var cx = wide ? W * .3 : W * -.1, cy = H * 2.1, r0 = Math.max(60, cy - H - 40), r1 = Math.hypot(Math.max(cx, W - cx), cy) + 20, sp = wide ? 15 : 12.5, k = 0, r, rnd = R(77);
    for (r = r0; r < r1; r += sp, k++) {
      var a0 = -Math.PI, a1 = 0, loud = .35 + .65 * Math.abs(Math.sin(k * .37) * Math.sin(k * .11 + 1)), f1 = 90 + rnd() * 80, f2 = 210 + rnd() * 190, p1 = rnd() * 7, seg = Math.max(2.4, 3 / 1), da = seg / r, A = [], a; if (k % 23 === 21) loud = 0;
      for (a = a0; a < a1; a += da) { var x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); if (x < -20 || x > W + 20 || y < -20 || y > H + 20) { if (A.length) break; continue; } var w = loud * sp * .21 * (Math.sin(a * f1 + p1) * Math.sin(a * 17 + k) + .55 * Math.sin(a * f2) * Math.sin(a * 31 + k * .7)); A.push([x + Math.cos(a) * w, y + Math.sin(a) * w, a, w]); }
      if (A.length < 3) continue;
      function line(o, lw, st) { c.beginPath(); A.forEach(function (q, i) { c[i ? 'lineTo' : 'moveTo'](q[0] + Math.cos(q[2]) * o, q[1] + Math.sin(q[2]) * o); }); c.lineWidth = lw; c.strokeStyle = st; c.stroke(); }
      // the light falls in a cone, warm in the middle and cool at the sides, the way a record throws it back
      function cone(m, al) { var gr = c.createLinearGradient(wide ? W * .3 : 0, 0, W, H * .4), S = wide ? [[0, '92,104,126', .1], [.22, '110,130,170', .24], [.4, '86,196,206', .5], [.52, '255,214,150', .95], [.6, '255,236,214', 1], [.7, '255,140,92', .8], [.84, '148,104,220', .46], [1, '70,84,120', .18]] : [[0, '92,104,126', .24], [.26, '86,196,206', .52], [.46, '255,214,150', .95], [.56, '255,236,214', 1], [.68, '255,140,92', .8], [.86, '148,104,220', .48], [1, '70,84,120', .22]]; S.forEach(function (s) { gr.addColorStop(s[0], 'rgba(' + s[1] + ',' + Math.min(1, s[2] * 1.25 * al * (m ? .6 : 1)).toFixed(3) + ')'); }); return gr; }
      line(0, sp * .56, '#030304'); line(-sp * .25, sp * .27, cone(0, 1)); line(-sp * .3, sp * .08, cone(0, .9)); line(sp * .28, sp * .13, cone(1, 1)); line(-sp * .46, sp * .07, 'rgba(255,255,255,.05)');
    }
    if (wide) { var v = c.createLinearGradient(0, 0, W * .66, 0); v.addColorStop(0, 'rgba(8,9,12,.97)'); v.addColorStop(.62, 'rgba(8,9,12,.86)'); v.addColorStop(1, 'rgba(8,9,12,0)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
  }
  function dirt(seed) {
    dust = document.createElement('canvas'); dust.width = cv.width; dust.height = cv.height; dg = dust.getContext('2d'); dg.scale(dpr, dpr); bits = []; var r = R(4242 + seed), x0 = wide ? W * .44 : 0, n = Math.round((W - x0) * H / 1150), i, x, y, s;
    dg.fillStyle = 'rgba(112,104,92,.74)'; dg.fillRect(x0, 0, W - x0, H); for (i = 0; i < (W - x0) * H / 26; i++) { dg.fillStyle = r() < .5 ? 'rgba(176,166,148,.2)' : 'rgba(58,52,46,.24)'; dg.fillRect(x0 + r() * (W - x0), r() * H, 1 + r() * 2.4, 1 + r() * 1.6); } if (wide) { var f = dg.createLinearGradient(x0, 0, x0 + 130, 0); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)'); dg.globalCompositeOperation = 'destination-out'; dg.fillStyle = f; dg.fillRect(x0 - 3, 0, 133, H); dg.globalCompositeOperation = 'source-over'; }
    for (i = 0; i < n; i++) { x = x0 + 40 + r() * (W - x0 - 40); y = r() * H; s = .6 + Math.pow(r(), 3) * 4.4; dg.fillStyle = 'rgba(' + (212 + r() * 40 | 0) + ',' + (204 + r() * 40 | 0) + ',' + (186 + r() * 40 | 0) + ',' + (.45 + r() * .5) + ')'; dg.beginPath(); var a = r() * 6; dg.ellipse(x, y, s, s * (.4 + r() * .6), a, 0, 7); dg.fill(); }
    dg.lineCap = 'round'; for (i = 0; i < n / 26; i++) { x = x0 + 40 + r() * (W - x0 - 40); y = r() * H; dg.strokeStyle = 'rgba(' + (r() < .2 ? '214,90,70' : r() < .3 ? '96,140,200' : '226,220,206') + ',.85)'; dg.lineWidth = 1 + r() * 1.3; dg.beginPath(); dg.moveTo(x, y); dg.bezierCurveTo(x + (r() - .5) * 90, y + (r() - .5) * 90, x + (r() - .5) * 120, y + (r() - .5) * 90, x + (r() - .5) * 130, y + (r() - .5) * 110); dg.stroke(); }
    for (var gx = x0 + 20; gx < W; gx += 26) for (var gy = 8; gy < H; gy += 26) bits.push([gx, gy, 1]); total = left = bits.length; say();
  }
  function draw() { g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0); g.drawImage(dust, 0, 0); }
  var q = 0; function paint() { if (!q) q = requestAnimationFrame(function () { q = 0; draw(); }); }
  function wipe(x, y, r) { dg.globalCompositeOperation = 'destination-out'; var f = dg.createRadialGradient(x, y, r * .5, x, y, r); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)'); dg.fillStyle = f; dg.beginPath(); dg.arc(x, y, r, 0, 7); dg.fill(); dg.globalCompositeOperation = 'source-over'; var rr = r * r * .74; bits.forEach(function (b) { if (b[2] && (b[0] - x) * (b[0] - x) + (b[1] - y) * (b[1] - y) < rr) { b[2] = 0; left--; } }); say(); paint(); }
  var bar = document.querySelector('.gv__b i'), ln = document.querySelector('.gv__say'), was = -1; function say() { var c = 1 - left / total, i = c < .25 ? 0 : c < .85 ? 1 : 2; bar.style.transform = 'scaleX(' + Math.max(.02, c).toFixed(3) + ')'; if (i !== was) { was = i; ln.textContent = D[i]; } mix(); }
  var dn = 0, lx, ly; function at(e) { var b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; } function rad() { return wide ? 64 : 46; }
  host.addEventListener('pointerdown', function (e) { if (e.target.closest('a,button')) return; dn = 1; var p = at(e); lx = p[0]; ly = p[1]; wipe(lx, ly, rad()); }); addEventListener('pointermove', function (e) { if (!dn) return; var p = at(e), d = Math.hypot(p[0] - lx, p[1] - ly), n = Math.ceil(d / 18), i; for (i = 1; i <= n; i++) wipe(lx + (p[0] - lx) * i / n, ly + (p[1] - ly) * i / n, rad()); lx = p[0]; ly = p[1]; }); ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function () { dn = 0; }); });
  function clean() { var x = wide ? W * .44 : -30; (function go() { for (var i = 0; i < (calm ? 999 : 3); i++) { if (x > W + 40) return; for (var y = 0; y < H + 40; y += 34) wipe(x, y, 60); x += 30; } requestAnimationFrame(go); })(); }
  document.querySelector('[data-clean]').addEventListener('click', clean); var sd = 1; document.querySelector('[data-dirt]').addEventListener('click', function () { dirt(sd++); draw(); });
  // the sound: one tune, a filter that opens and a crackle that fades as the dust goes
  var A, lp, hp, cr, hs, tu, on = false, B = document.querySelector('[data-play]'), T = 0, nx = 0, st = 0;
  function mix() { if (!A) return; var c = Math.pow(1 - left / total, .8), t = A.currentTime; lp.frequency.setTargetAtTime(1500 + 9500 * c * c, t, .08); hp.frequency.setTargetAtTime(420 - 380 * c, t, .08); cr.gain.setTargetAtTime(.85 * (1 - c) * (1 - c) + (c > .97 ? 0 : .01), t, .06); hs.gain.setTargetAtTime(.06 * (1 - c), t, .06); }
  function boot() {
    A = new (window.AudioContext || window.webkitAudioContext)(); var out = A.createDynamicsCompressor(); tu = A.createGain(); tu.gain.value = .8; lp = A.createBiquadFilter(); lp.type = 'lowpass'; hp = A.createBiquadFilter(); hp.type = 'highpass'; cr = A.createGain(); hs = A.createGain(); tu.connect(hp); hp.connect(lp); lp.connect(out); cr.connect(out); hs.connect(out); out.connect(A.destination); var n = A.sampleRate * 3, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0), h = A.createBuffer(1, n, A.sampleRate), e = h.getChannelData(0), i, j, p = 0; for (i = 0; i < n; i++) { p = .97 * p + .03 * (Math.random() * 2 - 1); e[i] = p * 6 + (Math.random() * 2 - 1) * .25; } for (i = 0; i < 210; i++) { var at0 = Math.random() * (n - 900) | 0, v = Math.pow(Math.random(), 3) * .9 + .04, L = 12 + Math.random() * 90 | 0; for (j = 0; j < L; j++) d[at0 + j] += (Math.random() * 2 - 1) * v * Math.pow(1 - j / L, 2); } [[b, cr], [h, hs]].forEach(function (q) { var s = A.createBufferSource(); s.buffer = q[0]; s.loop = true; s.connect(q[1]); s.start(); });
  }
  var MEL = [[0, 72], [1, 76], [2, 79], [3, 81], [4.5, 79], [5, 76], [6, 77], [7, 74], [8, 71], [9, 74], [10.5, 72], [11, 71], [12, 69], [13, 72], [14, 76], [15, 74], [16.5, 72], [17, 69], [18, 71], [19, 67], [20, 71], [21, 72]], CH = [[48, 64, 67], [45, 64, 69], [50, 65, 69], [43, 65, 71], [45, 60, 64], [41, 60, 65], [43, 59, 65], [48, 64, 67]];
  function nt(w, m, t, v, a, d, c) { var o = A.createOscillator(), l = A.createBiquadFilter(), e = A.createGain(); o.type = w; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12); o.detune.value = Math.sin(t * 3.4) * 6; l.type = 'lowpass'; l.frequency.value = c; e.gain.setValueAtTime(.0001, t); e.gain.linearRampToValueAtTime(v, t + a); e.gain.exponentialRampToValueAtTime(.0004, t + a + d); o.connect(l); l.connect(e); e.connect(tu); o.start(t); o.stop(t + a + d + .05); }
  function sched() { if (!on) return; var b = .44; while (nx < A.currentTime + 2.4) { var L = st, t0 = nx; MEL.forEach(function (q) { if (q[0] >= L * 3 && q[0] < L * 3 + 3) { var t = t0 + (q[0] - L * 3) * b; nt('triangle', q[1], t, .3, .02, .8, 5200); nt('sine', q[1] + 12, t, .07, .01, .5, 8000); } }); CH[L].forEach(function (m, i) { if (!i) { nt('triangle', m, t0, .34, .01, .6, 700); nt('sine', m - 12, t0, .2, .01, .5, 400); } else [1, 2].forEach(function (z) { nt('sawtooth', m, t0 + z * b, .055, .01, .22, 2400); }); }); nx += 3 * b; st = (st + 1) % 8; } T = setTimeout(sched, 400); }
  function stop() { on = false; clearTimeout(T); B.textContent = B.dataset.a; if (A) A.suspend(); } B.addEventListener('click', function () { if (on) return stop(); if (!A) boot(); A.resume(); on = true; B.textContent = 'Stop'; if (!nx || nx < A.currentTime) { nx = A.currentTime + .08; } mix(); sched(); }); document.addEventListener('visibilitychange', function () { if (document.hidden && on) stop(); });
  var lw = 0; function fit() { if (!host.clientWidth || !host.clientHeight) { setTimeout(fit, 60); return; } if (host.clientWidth !== lw) { var f = !lw; lw = host.clientWidth; size(); if (f) first(); } }
  // the first look: one wipe already done, so it's plain what a finger does
  function first() { var y0 = H * (wide ? .3 : .34), k; for (k = 0; k <= 22; k++) wipe((wide ? W * .56 : W * .06) + k / 22 * W * (wide ? .36 : .8), y0 + Math.sin(k / 22 * 3.1) * H * -.1 + k * 3, rad() * .95); draw(); }
  fit(); addEventListener('resize', fit);
})(["Decades of dust.","Getting somewhere.","There it is."]);
(function quote() {
  document.querySelectorAll('[data-quote]').forEach(function (f) {
    var D = JSON.parse(f.dataset.quote), o = f.querySelector('.qt__o'), tot = f.querySelector('[data-tot]'), go = f.querySelector('[data-send]'), w = f.querySelector('[data-w]'), q = f.querySelector('[data-q]'), n = 1, op = 0; function v(k) { return +f.querySelector('[name=' + k + ']:checked').value; }
    function opts() { var F = D.formats[v('fmt')]; op = 0; o.textContent = ''; F.opts.forEach(function (x, i) { var l = document.createElement('label'), r = document.createElement('input'), s = document.createElement('span'); r.type = 'radio'; r.name = 'opt'; r.value = i; r.checked = !i; s.textContent = x[0]; l.append(r, s); o.append(l); }); }
    function sum() { var F = D.formats[v('fmt')], x = F.opts[op = v('opt')], S = D.speeds[v('spd')], t = (x[1] + S[1]) * n; q.textContent = n; tot.textContent = 'From $' + t; w.textContent = n + ' × ' + F.t + ', ' + x[0].toLowerCase() + (S[1] ? '. ' + S[0] + ' adds from $' + S[1] + ' each.' : '.'); go.href = 'mailto:' + D.to + '?subject=' + encodeURIComponent(D.subject) + '&body=' + encodeURIComponent('Hi,\n\nI have ' + n + ' × ' + F.t + ' (' + x[0].toLowerCase() + ') to transfer.\nSpeed: ' + S[0] + '\n\nWhat is on it:\nWhat shape it is in:\n\nCould you tell me the price and when I can bring it in?\n\nThanks,\n'); }
    f.addEventListener('change', function (e) { if (e.target.name === 'fmt') opts(); sum(); }); f.querySelectorAll('[data-n]').forEach(function (b) { b.addEventListener('click', function () { n = Math.max(1, Math.min(40, n + +b.dataset.n)); sum(); }); }); f.addEventListener('submit', function (e) { e.preventDefault(); }); opts(); sum();
  });
})(null);