window.HOURS = [null,null,[["9:30","19:30"]],[["9:30","19:30"]],[["9:30","19:30"]],[["9:30","19:30"]],[["9:30","19:30"]]];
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

(function(){function Q1Eye(cv, o) {
  var c = cv.getContext('2d'), W = 0, H = 0, S = 1, open = 1, lash = {}, brow = {}, T = Math.PI * 2;
  function rnd(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function bz(p, t) { var u = 1 - t, a = u * u * u, b = 3 * u * u * t, d = 3 * u * t * t, e = t * t * t; return [a * p[0] + b * p[2] + d * p[4] + e * p[6], a * p[1] + b * p[3] + d * p[5] + e * p[7]]; }
  var UP = [-1, 0.13, -0.6, -0.56, 0.32, -0.74, 1.02, -0.13], LOW = [-1, 0.13, -0.5, 0.36, 0.52, 0.47, 1.02, -0.13], SH = [-1, 0.13, -0.52, 0.31, 0.5, 0.42, 1.02, -0.13], CR = [-1.05, -0.02, -0.66, -0.92, 0.42, -1.16, 1.27, -0.36];
  function lid() { return UP.map(function (v, i) { return mix(SH[i], v, open); }); }
  function curve(p, first) { if (first) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); }
  function back(p) { c.lineTo(p[6], p[7]); c.bezierCurveTo(p[4], p[5], p[2], p[3], p[0], p[1]); }
  function soft(p, col, w, a) { c.lineCap = 'round'; for (var i = 7; i > 0; i--) { c.beginPath(); curve(p, 1); c.strokeStyle = 'rgba(' + col + ',' + a / 7 + ')'; c.lineWidth = w * i / 7; c.stroke(); } }
  function glow(x, y, rx, ry, col, a, r) { c.save(); c.translate(x, y); c.rotate(r || 0); c.scale(rx, ry); var g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(0.5, 'rgba(' + col + ',' + a * 0.45 + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  /** one hair: thick at the root, nothing at the tip */
  function hair(x, y, cx, cy, tx, ty, w) { var dx = cx - x, dy = cy - y, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2; c.moveTo(x - nx, y - ny); c.quadraticCurveTo(cx - nx * 0.8, cy - ny * 0.8, tx, ty); c.quadraticCurveTo(cx + nx * 0.8, cy + ny * 0.8, x + nx, y + ny); }
  function browHairs(r) {
    var b = brow, A = [-1.12, -1.42, -0.5, -1.86, 0.5, -2.0, 1.52, -1.3];
    if (b.fill) { for (var q = 0; q < 26; q++) { var u = q / 25, m = bz(A, u), th = 0.25 * (1 - Math.pow(u, 2.2) * 0.86) * (0.55 + 0.45 * Math.min(1, u * 5)); glow(m[0], m[1] + 0.03, 0.17, th, b.c || '46,24,16', b.fill * (0.35 + 0.65 * Math.min(1, u * 3)), 0); } }
    for (var pass = 0; pass < 3; pass++) { c.beginPath();
      for (var i = pass; i < b.n; i += 3) { var t = Math.pow(r(), 0.86), p = bz(A, t), h = 0.27 * (1 - Math.pow(t, 2.1) * 0.84), v = (r() - 0.5), x = p[0] + (r() - 0.5) * 0.05, y = p[1] + v * h * 1.5;
        var up = mix(1.36, 0.05, Math.min(1, t * 1.25)); up = mix(up, 1.25 - t * 0.55, b.up || 0); if (v < 0 && !(b.up > 0.5)) up = mix(up, -0.35, Math.min(1, t * 1.1) * 0.75);
        var L = (b.long || 0.25) * (0.75 + r() * 0.5) * (1 - t * 0.3), a = up + (r() - 0.5) * (b.messy == null ? 0.22 : b.messy); hair(x, y, x + Math.cos(a) * L * 0.55 + 0.01, y - Math.sin(a) * L * 0.6, x + Math.cos(a - 0.22) * L, y - Math.sin(a - 0.22) * L, b.w * (0.8 + r() * 0.5)); }
      c.fillStyle = 'rgba(' + (b.c || '38,20,14') + ',' + b.a * (0.72 + pass * 0.14) + ')'; c.fill(); }
  }
  function lashes(r, shadow) {
    var l = lash, P = lid(), k = Math.max(1, l.k || 1), n = l.n; c.beginPath();
    for (var i = 0; i < n; i++) { var t = (i + 0.5) / n, p = bz(P, 0.035 + t * 0.955), jit = (r() - 0.5);
      var prof = 0.5 + 0.5 * Math.sin(Math.PI * Math.min(1, 0.14 + t * 0.62)); prof *= t < 0.12 ? 0.55 + t * 3.7 : 1; var len = l.len * prof * (1 + (r() - 0.5) * 2 * (l.vary || 0.08));
      var sp = l.spike && i % l.spike === 2; if (sp) len *= 1.48; else if (l.spike) len *= 0.92 - 0.28 * Math.abs(((i + l.spike - 2) % l.spike) / l.spike - 0.5);
      var ang = mix(-0.62, 1.02, Math.pow(t, 1.06)) + jit * 0.1, m = l.mix ? (i % 3 === 1 ? 4 : 1) : k;
      for (var j = 0; j < m; j++) { var f = m > 1 ? (j / (m - 1) - 0.5) * (l.fan || 0.34) : 0, a = ang + f, q = len * (1 - Math.abs(f) * 0.35), up = mix(-0.96, 1, open), sx = Math.sin(a), cy = Math.cos(a);
        var tx = p[0] + sx * q * (0.92 + (1 - open) * 0.05), ty = p[1] - cy * q * up * (open > 0.5 ? 1 : 0.82), bow = (l.curl || 0.3) * q; var cx = p[0] + sx * q * 0.72 + (sx > 0 ? 0.04 : -0.04) * q, cyy = p[1] - cy * q * up * 0.34 + bow * 0.42 * (open * 2 - 1);
        if (shadow) { cx += 0.03; tx += 0.05; cyy -= 0.04; ty -= 0.02; } hair(p[0], p[1], cx, cyy, tx, ty, l.w * (sp ? 1.35 : 1)); } }
    c.fillStyle = shadow ? 'rgba(70,18,24,.20)' : 'rgba(' + (l.tint || '14,9,10') + ',' + (l.a || 0.96) + ')'; c.fill();
  }
  function eye(seed) {
    var P = lid(), r = rnd(seed), i;
    glow(-1.25, -0.25, 0.85, 1.05, '98,42,28', 0.42, 0.2); glow(0.1, -1.18, 1.7, 0.42, '104,48,32', 0.38, -0.1); glow(0.5, -1.5, 1.2, 0.34, '255,221,190', 0.34, -0.06); glow(0.35, 0.78, 1.5, 0.42, '255,214,186', 0.36, 0.06); glow(0, 0.5, 1.25, 0.3, '120,52,38', 0.3, 0);
    // the lid, with a pink shimmer
    c.save(); c.beginPath(); curve(CR, 1); back(P); c.closePath(); c.clip(); var g = c.createLinearGradient(0, -1, 0, open > 0.5 ? -0.3 : 0.3); g.addColorStop(0, '#a9704a'); g.addColorStop(0.45, '#d39a70'); g.addColorStop(1, '#eec09a'); c.fillStyle = g; c.fillRect(-1.6, -1.5, 3.2, 2.2);
    glow(0.05, mix(0.0, -0.66, open), 0.62, 0.3, '255,240,236', 0.75, 0); glow(-1, -0.05, 0.5, 0.5, '255,226,214', 0.6, 0); glow(1.05, -0.3, 0.6, 0.5, '104,54,34', 0.4, -0.4);
    for (i = 0; i < 620; i++) { var gx = -1.1 + r() * 2.3, gy = -1.15 + r() * 1.5, gs = r(); c.fillStyle = gs > 0.6 ? 'rgba(255,236,214,.16)' : 'rgba(110,56,34,.12)'; c.beginPath(); c.arc(gx, gy, gs > 0.94 ? 0.009 : 0.0065, 0, T); c.fill(); }
    c.restore(); soft(CR, '78,24,24', 0.13, 0.62); soft(CR.map(function (v, q) { return q % 2 ? v - 0.055 : v; }), '255,206,176', 0.05, 0.3);
    // the eye itself
    if (open > 0.04) { c.save(); c.beginPath(); curve(P, 1); back(LOW); c.closePath(); c.clip(); g = c.createRadialGradient(0, 0, 0.1, 0, 0, 1.1); g.addColorStop(0, '#fffaf6'); g.addColorStop(0.55, '#f3e6e0'); g.addColorStop(1, '#c79c90'); c.fillStyle = g; c.fillRect(-1.2, -1, 2.4, 2); glow(-0.98, 0.12, 0.26, 0.2, '214,108,104', 0.95, 0); glow(-0.93, 0.1, 0.06, 0.04, '255,240,236', 0.9, 0);
      var X = 0.03, Y = -0.15, Q = 0.45; c.save(); c.translate(X, Y); g = c.createRadialGradient(0, 0.1, 0.06, 0, 0, Q); g.addColorStop(0, '#a9b07a'); g.addColorStop(0.45, '#6f7f58'); g.addColorStop(0.8, '#39482f'); g.addColorStop(0.95, '#2a120a'); g.addColorStop(1, 'rgba(42,18,10,.55)'); c.beginPath(); c.arc(0, 0, Q, 0, T); c.fillStyle = g; c.fill();
      for (i = 0; i < 190; i++) { var a = i / 190 * T + r() * 0.03, r0 = 0.19 + r() * 0.05, r1 = 0.3 + r() * 0.13; c.beginPath(); c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); c.quadraticCurveTo(Math.cos(a + 0.03) * (r0 + r1) / 2, Math.sin(a + 0.03) * (r0 + r1) / 2, Math.cos(a) * r1, Math.sin(a) * r1); c.strokeStyle = i % 3 ? 'rgba(226,230,180,' + (0.12 + r() * 0.24) + ')' : 'rgba(36,14,6,.34)'; c.lineWidth = 0.006 + r() * 0.005; c.stroke(); }
      glow(0.05, 0.24, 0.3, 0.17, '214,214,150', 0.5, 0); c.beginPath(); c.arc(0, 0, 0.185, 0, T); c.fillStyle = '#0b0504'; c.fill(); c.beginPath(); c.arc(0, 0, 0.2, 0, T); c.strokeStyle = 'rgba(20,8,4,.5)'; c.lineWidth = 0.04; c.stroke();
      glow(0.2, 0.22, 0.13, 0.08, '255,255,255', 0.5, -0.6); c.restore();
      g = c.createLinearGradient(0, -0.62, 0, 0.0); g.addColorStop(0, 'rgba(40,12,10,.72)'); g.addColorStop(0.45, 'rgba(60,20,16,.26)'); g.addColorStop(1, 'rgba(60,20,16,0)'); c.fillStyle = g; c.fillRect(-1.2, -1, 2.4, 1.4); soft(P, '30,8,8', 0.2, 0.55); c.beginPath(); c.arc(X - 0.12, Y - 0.12, 0.09, 0, T); c.strokeStyle = '#fff'; c.lineWidth = 0.04; c.stroke(); c.restore();
      soft(LOW, '236,164,150', 0.055, 1); soft(LOW.map(function (v, q) { return q % 2 ? v - 0.012 : v; }), '255,240,234', 0.016, 0.75); }
    // lower lashes
    var lo = lash.low || 0.17; c.beginPath(); for (i = 0; i < 44; i++) { var t = 0.2 + i / 44 * 0.77, p = bz(LOW, t), an = mix(-0.35, 0.95, t) + (r() - 0.5) * 0.24, L = lo * (0.65 + r() * 0.6); hair(p[0], p[1] + 0.022, p[0] + Math.sin(an) * L * 0.45, p[1] + 0.03 + Math.cos(an) * L * 0.7, p[0] + Math.sin(an) * L * 1.1, p[1] + 0.02 + Math.cos(an) * L * 0.92, 0.011); } c.fillStyle = 'rgba(24,12,12,.8)'; c.fill();
    lashes(rnd(seed + 5), 1); soft(P, '18,8,10', 0.05, 1.1); lashes(rnd(seed + 5), 0); browHairs(rnd(seed + 9));
  }
  function draw() {
    var d = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } W = w; H = h;
    var two = o.eyes === 2 && w / h > 2.1, wide = two ? 7.3 : o.wide || 2.9; S = w / wide; if (H / S < (o.min || 0)) S = H / o.min; c.setTransform(d, 0, 0, d, 0, 0); var g = c.createLinearGradient(0, 0, w * 0.4, h); g.addColorStop(0, '#dba47e'); g.addColorStop(0.55, '#cf9169'); g.addColorStop(1, '#c08058'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    var r = rnd(3); for (var i = 0; i < w * h / 190; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,232,212,.10)' : 'rgba(90,36,22,.10)'; c.fillRect(r() * w, r() * h, 1.2, 1.2); }
    var y = H * (o.at || 0.66); function put(x, f, seed) { c.save(); c.translate(x, y); c.scale(S * f, S); eye(seed); c.restore(); }
    if (two) { c.save(); c.translate(w / 2, y); c.scale(S, S); glow(0, 0.1, 0.5, 2.2, '255,226,200', 0.62, 0); glow(-0.62, 0, 0.42, 1.7, '122,58,40', 0.36, 0.1); glow(0.62, 0, 0.42, 1.7, '122,58,40', 0.36, -0.1); c.restore(); put(w / 2 + 2.02 * S, 1, 7); put(w / 2 - 2.02 * S, -1, 21); } else put(w * (o.x || 0.5), 1, 7);
  }
  var raf = 0;
  function blink(fn) { cancelAnimationFrame(raf); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { fn && fn(); open = 1; draw(); return; } var t0 = 0, done = 0; raf = requestAnimationFrame(function f(t) { t0 = t0 || t; var u = t - t0; if (u < 130) open = 1 - Math.pow(u / 130, 2); else { if (!done) { done = 1; fn && fn(); } var v = Math.min(1, Math.max(0, (u - 210) / 300)); open = 1 - Math.pow(1 - v, 3); } draw(); if (u < 520) raf = requestAnimationFrame(f); else { open = 1; draw(); } }); }
  var api = { set: function (p) { if (p.lash) lash = p.lash; if (p.brow) brow = p.brow; }, blink: blink, draw: draw, shut: function (v) { open = v; draw(); } };
   return api;
};function Q1LN(cv, looks) {
  var o = { eyes: 1, wide: 2.6, at: 0.6, x: 0.46 }, eye = Q1Eye(cv, o), name = '', T = Math.PI * 2, L = looks.lash, B = looks.brow;
  function rnd(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function base(fn) { var d = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight; if (!w) return; cv.width = Math.round(w * d); cv.height = Math.round(h * d); var c = cv.getContext('2d'); c.setTransform(d * w / 400, 0, 0, d * w / 400, 0, 0); var g = c.createLinearGradient(0, 0, 160, 400); g.addColorStop(0, '#e6b58f'); g.addColorStop(0.55, '#d79c74'); g.addColorStop(1, '#bf7f58'); c.fillStyle = g; c.fillRect(0, 0, 400, 400 * h / w + 1);
    var r = rnd(9), i; for (i = 0; i < 3200; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,236,216,.16)' : 'rgba(110,48,28,.10)'; c.beginPath(); c.arc(r() * 400, r() * 400, 0.5 + r() * 0.8, 0, T); c.fill(); } fn(c, r); }
  function glow(c, x, y, rx, ry, col, a, t) { c.save(); c.translate(x, y); c.rotate(t || 0); c.scale(rx, ry); var g = c.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(' + col + ',' + a + ')'); g.addColorStop(0.5, 'rgba(' + col + ',' + a * 0.45 + ')'); g.addColorStop(1, 'rgba(' + col + ',0)'); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore(); }
  /** cream laid on with a flat brush, ridge by ridge, and the brush still on it */
  function skin() { base(function (c, r) {
    glow(c, 150, 110, 230, 150, '255,232,206', 0.6, -0.3); glow(c, 330, 330, 190, 150, '140,66,44', 0.35, -0.4);
    function P(t) { var u = 1 - t; return [u * u * u * 40 + 3 * u * u * t * 90 + 3 * u * t * t * 250 + t * t * t * 262, u * u * u * 252 + 3 * u * u * t * 118 + 3 * u * t * t * 330 + t * t * t * 178]; }
    function N(t) { var a = P(Math.max(0, t - 0.01)), b = P(Math.min(1, t + 0.01)), x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [-y / l, x / l]; }
    function line(off, w, col, a, dx, dy, j) { c.beginPath(); for (var i = 0; i <= 60; i++) { var t = i / 60, p = P(t), n = N(t), q = off * (0.9 + 0.1 * Math.sin(t * 7 + j)) * (t < 0.1 ? 0.72 + t * 2.8 : 1); var x = p[0] + n[0] * q + (dx || 0), y = p[1] + n[1] * q + (dy || 0); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = 'rgba(' + col + ',' + a + ')'; c.stroke(); }
    line(0, 92, '110,50,30', 0.16, 7, 12, 0); line(0, 88, '110,50,30', 0.16, 4, 8, 0); line(0, 84, '232,214,190', 1, 0, 3, 0); line(0, 80, '252,244,230', 1, 0, 0, 0);
    for (var k = 0; k < 15; k++) { var q = -37 + k * 5.3; line(q, 2.6, '205,180,150', 0.30 + r() * 0.26, 0, 0, k); line(q + 2.2, 1.8, '255,255,255', 0.85, 0, 0, k); }
    line(-36, 5, '255,255,255', 0.9, 0, 0, 3); line(38, 4, '196,166,134', 0.5, 0, 0, 5);
    // the brush: bristles, metal, wooden handle
    c.save(); c.translate(262, 184); c.rotate(0.62); c.fillStyle = 'rgba(80,34,20,.22)'; c.beginPath(); c.ellipse(26, -70, 40, 110, 0, 0, T); c.fill();
    var g = c.createLinearGradient(-44, 0, 44, 0); g.addColorStop(0, '#4a2c18'); g.addColorStop(0.3, '#a8713f'); g.addColorStop(0.55, '#7a4c27'); g.addColorStop(1, '#3a2010'); c.fillStyle = g; c.beginPath(); c.moveTo(-46, 6); c.quadraticCurveTo(0, 22, 46, 6); c.lineTo(30, -84); c.lineTo(-30, -84); c.closePath(); c.fill();
    for (k = 0; k < 74; k++) { var a = -45 + r() * 90; c.beginPath(); c.moveTo(a, 4 + 12 * (1 - Math.abs(a) / 46) * r()); c.lineTo(a * 0.66, -84); c.lineWidth = 0.9; c.strokeStyle = r() > 0.5 ? 'rgba(236,190,132,.42)' : 'rgba(40,20,8,.4)'; c.stroke(); }
    c.fillStyle = 'rgba(253,246,234,.94)'; c.beginPath(); c.moveTo(-47, 8); c.quadraticCurveTo(0, 26, 47, 8); c.lineTo(42, -14); for (k = 0; k < 9; k++) c.lineTo(36 - k * 9, -14 - r() * 17); c.closePath(); c.fill();
    g = c.createLinearGradient(-31, 0, 31, 0); g.addColorStop(0, '#8d9094'); g.addColorStop(0.25, '#f6f7f8'); g.addColorStop(0.5, '#b4b8bc'); g.addColorStop(0.8, '#e9ebed'); g.addColorStop(1, '#75787c'); c.fillStyle = g; c.fillRect(-31, -136, 62, 54); c.fillStyle = 'rgba(40,44,48,.3)'; c.fillRect(-31, -100, 62, 2.5); c.fillRect(-31, -120, 62, 2.5);
    g = c.createLinearGradient(-26, 0, 26, 0); g.addColorStop(0, '#5e2413'); g.addColorStop(0.3, '#c05f36'); g.addColorStop(0.6, '#93401f'); g.addColorStop(1, '#4f1d0e'); c.fillStyle = g; c.beginPath(); c.moveTo(-28, -135); c.quadraticCurveTo(-18, -190, -15, -420); c.lineTo(15, -420); c.quadraticCurveTo(18, -190, 28, -135); c.closePath(); c.fill(); c.restore();
  }); }
  function lips() { base(function (c, r) {
    glow(c, 200, 82, 130, 90, '255,230,206', 0.5); glow(c, 200, 120, 22, 60, '150,74,50', 0.35); glow(c, 200, 322, 130, 44, '120,52,34', 0.5); glow(c, 200, 372, 120, 50, '255,226,200', 0.42);
    var i, up = function () { c.beginPath(); c.moveTo(48, 206); c.bezierCurveTo(96, 178, 140, 138, 172, 138); c.bezierCurveTo(186, 138, 192, 150, 200, 150); c.bezierCurveTo(208, 150, 214, 138, 228, 138); c.bezierCurveTo(260, 138, 304, 178, 352, 206); c.bezierCurveTo(300, 204, 250, 214, 200, 214); c.bezierCurveTo(150, 214, 100, 204, 48, 206); c.closePath(); };
    var lo = function () { c.beginPath(); c.moveTo(48, 206); c.bezierCurveTo(100, 206, 150, 218, 200, 218); c.bezierCurveTo(250, 218, 300, 206, 352, 206); c.bezierCurveTo(318, 262, 262, 300, 200, 300); c.bezierCurveTo(138, 300, 82, 262, 48, 206); c.closePath(); };
    [[lo, 214, 300, '#a5383f', '#d8656a', '#bf4a52'], [up, 138, 214, '#c4525a', '#b8444c', '#8d2a33']].forEach(function (s) { var g = c.createLinearGradient(0, s[1], 0, s[2]); g.addColorStop(0, s[3]); g.addColorStop(0.5, s[4]); g.addColorStop(1, s[5]); s[0](); c.save(); c.shadowColor = 'rgba(150,50,46,.6)'; c.shadowBlur = 9; c.fillStyle = g; c.fill(); c.restore(); c.save(); s[0](); c.clip();
      for (i = 0; i < 150; i++) { var x = 40 + r() * 320, k = (x - 200) / 160, y0 = s[0] === lo ? 212 : 214, y1 = s[0] === lo ? 300 : 132; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo(x + k * 6, (y0 + y1) / 2, x + k * 20, y1); c.lineWidth = 0.7 + r() * 1.1; c.strokeStyle = r() > 0.5 ? 'rgba(255,200,196,.16)' : 'rgba(92,14,24,.24)'; c.stroke(); }
      if (s[0] === lo) { glow(c, 200, 250, 92, 18, '255,232,226', 0.72); glow(c, 160, 246, 30, 9, '255,255,255', 0.6, -0.1); glow(c, 232, 248, 22, 7, '255,255,255', 0.5, 0.1); } else { glow(c, 150, 166, 46, 9, '255,222,214', 0.42, -0.5); glow(c, 250, 166, 46, 9, '255,222,214', 0.42, 0.5); } c.restore(); });
    c.beginPath(); c.moveTo(44, 205); c.bezierCurveTo(100, 206, 150, 217, 200, 216); c.bezierCurveTo(250, 217, 300, 206, 356, 205); c.lineWidth = 4; c.strokeStyle = 'rgba(70,10,18,.82)'; c.lineCap = 'round'; c.stroke(); glow(c, 44, 206, 20, 14, '110,44,30', 0.6); glow(c, 356, 206, 20, 14, '110,44,30', 0.6);
  }); }
  function eyes(l, b, wide, at, x, open) { o.wide = wide; o.at = at; o.x = x; eye.set({ lash: L[l], brow: B[b] }); eye.shut(open); }
  var draw = { skin: skin, lips: lips, lashes: function () { eyes('volume', 'tint', 2.75, 0.62, 0.45, 1); }, lift: function () { eyes('lift', 'tint', 2.75, 0.62, 0.45, 1); }, own: function () { eyes('own', 'tint', 2.75, 0.62, 0.45, 1); }, brows: function () { eyes('tint', 'realistic', 3.1, 0.92, 0.46, 1); } };
  return { show: function (n) { name = n; draw[n](); }, again: function () { draw[name](); } };
}
var K={lash:{"own":{"n":52,"len":0.31,"w":0.0105,"curl":0.04,"vary":0.24,"tint":"92,56,38","a":0.8,"low":0.12},"tint":{"n":62,"len":0.37,"w":0.014,"curl":0.12,"vary":0.2,"tint":"8,5,6","low":0.15},"lift":{"n":70,"len":0.5,"w":0.0145,"curl":0.66,"vary":0.1,"tint":"12,7,7","low":0.14},"try":{"n":60,"len":0.52,"w":0.015,"curl":0.3,"vary":0.1},"classic":{"n":82,"len":0.6,"w":0.016,"curl":0.34,"vary":0.08},"hawaiian":{"n":50,"len":0.66,"k":2,"fan":0.16,"w":0.0145,"curl":0.52,"vary":0.14},"mink":{"n":104,"len":0.74,"w":0.0165,"curl":0.42,"vary":0.1},"hybrid":{"n":66,"len":0.72,"mix":1,"fan":0.36,"w":0.0145,"curl":0.4,"vary":0.24},"wispy":{"n":74,"len":0.56,"k":2,"fan":0.2,"w":0.0135,"curl":0.4,"vary":0.08,"spike":7},"volume":{"n":54,"len":0.76,"k":4,"fan":0.4,"w":0.0125,"curl":0.42,"vary":0.08},"mega":{"n":66,"len":0.88,"k":7,"fan":0.46,"w":0.012,"curl":0.46,"vary":0.06,"low":0.2}},brow:{"own":{"n":210,"w":0.013,"a":0.5,"long":0.25,"c":"74,42,28","messy":0.42},"tint":{"n":230,"w":0.015,"a":0.86,"long":0.25,"fill":0.1,"messy":0.36},"lamination":{"n":270,"w":0.013,"a":0.86,"long":0.36,"up":0.95,"fill":0.05,"messy":0.12},"microblading":{"n":400,"w":0.0115,"a":0.9,"long":0.26,"fill":0.04,"messy":0.1},"realistic":{"n":620,"w":0.0095,"a":0.86,"long":0.28,"fill":0.09,"messy":0.2},"shading":{"n":170,"w":0.012,"a":0.5,"long":0.24,"fill":0.5,"messy":0.2}}},D=[{"look":"skin","t":"Facials","n":"Facials","p":"from $68","d":"Signature, acne, hydro lifting, collagen and microdermabrasion.","a":"Choose your facial","href":"#facials"},{"look":"lashes","t":"Lashes","n":"Lash extensions","p":"$59 for new customers","d":"120 cashmere lashes, set on your own.","a":"See them on an eye","href":"#lashes"},{"look":"lift","t":"Lash lift","n":"Lash lift and tint","p":"Ask for the price","d":"Your own lashes, curled up and colored.","a":"See it on an eye","href":"#lashes"},{"look":"brows","t":"Brows","n":"Eyebrow wax","p":"$10","d":"Semi-permanent brows are priced over the phone.","a":"All waxing prices","href":"#menu"},{"look":"lips","t":"Lips","n":"Lip blush","p":"Priced by phone","d":"Semi-permanent color for the lips. Eyeliner too.","a":"Call (718) 696-8199","href":"tel:+17186968199"}],g=document.querySelector('[data-g]'),all=[];
if(g){var e=Q1LN(g.querySelector('canvas'),K),b=[].slice.call(document.querySelectorAll('[data-l]')),q=function(s){return document.querySelector('[data-l'+s+']')};e.show(D[0].look);all.push(e);
b.forEach(function(x){x.addEventListener('click',function(){var o=D[x.dataset.l];b.forEach(function(z){z.setAttribute('aria-pressed',z===x)});e.show(o.look);g.classList.remove('go');void g.offsetWidth;g.classList.add('go');q('n').textContent=o.n;q('p').textContent=o.p;q('d').textContent=o.d;q('a').textContent=o.a;q('a').href=o.href})})}
[].slice.call(document.querySelectorAll('[data-bs]')).forEach(function(w,i){setTimeout(function(){var c=w.querySelectorAll('canvas'),a=Q1LN(c[0],K),z=Q1LN(c[1],K);a.show('own');z.show(w.dataset.bs);all.push(a,z)},120+i*120);w.querySelector('input').addEventListener('input',function(){w.style.setProperty('--x',this.value+'%')})});
var t=0,wd=innerWidth;addEventListener('resize',function(){if(innerWidth===wd)return;wd=innerWidth;clearTimeout(t);t=setTimeout(function(){all.forEach(function(x){x.again()})},150)});
})();
;(function(){var r=document.querySelector('.fac');if(!r)return;r.addEventListener('change',function(){var t=0,n=[];r.querySelectorAll('input:checked').forEach(function(i){t+=+i.value;n.push(i.dataset.n);});var s=n.join(' + ');document.querySelector('[data-ft]').textContent=s;document.querySelector('[data-fs]').textContent='$'+t;document.querySelector('[data-fx]').href='sms:+17186968199?&body='+encodeURIComponent('Hi, I would like to book: '+s+' ($'+t+')');});})();