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
function Q1CAR(W) {
  var k = W / 1060, H = Math.round(350 * k), N = W * H, OX = 78, Y0 = 0; // car drawn on a 1000 grid, moved right by OX
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function G(x, s) { return Math.exp(-x * x / (2 * s * s)); }
  function cv() { var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d', { willReadFrequently: true }); x.setTransform(k, 0, 0, k, OX * k, Y0); x.lineCap = x.lineJoin = 'round'; return x; }
  var BODY = 'M62 262C52 256 47 240 46 220C45 200 47 184 58 173C68 164 84 158 104 153C176 137 270 122 350 111C404 78 470 44 556 38C640 33 716 52 792 88C846 97 898 101 940 105C950 112 953 130 950 152C957 178 957 214 947 244C941 262 922 268 900 269L66 268Z';
  var GLASS = 'M390 119C438 84 490 57 558 52C628 48 694 64 744 95C748 99 746 103 740 104C640 113 510 121 398 123C390 123 387 121 390 119Z';
  var F = [218, 232], B = [748, 232], AR = 81;
  var m = cv(); m.fill(new Path2D(BODY)); m.globalCompositeOperation = 'destination-out'; [F, B].forEach(function (c) { m.beginPath(); m.arc(c[0], c[1], AR, 0, 7); m.fill(); }); m.fillRect(c0(F), 268, 1, 1);
  function c0(c) { return c[0]; }
  var mask = m.getImageData(0, 0, W, H).data;
  // shoulder line and top line, by x
  function curve(P) { return function (x) { if (x <= P[0][0]) return P[0][1]; for (var i = 1; i < P.length; i++) if (x <= P[i][0]) { var t = ss(P[i - 1][0], P[i][0], x) * .5 + (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]) * .5; return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t; } return P[P.length - 1][1]; }; }
  var sh = curve([[44, 196], [70, 180], [110, 168], [220, 146], [350, 131], [480, 131], [620, 127], [750, 113], [860, 114], [955, 130]]), top = new Float32Array(1000);
  for (var X = 0; X < 1000; X++) { var px = Math.min(W - 1, Math.round((X + OX) * k)); top[X] = 300; for (var y = 0; y < H; y++) if (mask[(y * W + px) * 4 + 3] > 120) { top[X] = y / k; break; } }
  for (var pass = 0; pass < 6; pass++) { var tt = top.slice(); for (X = 3; X < 997; X++) if (top[X] < 299) { var sm = 0, cn = 0; for (y = -3; y < 4; y++) if (tt[X + y] < 299) { sm += tt[X + y]; cn++; } top[X] = sm / cn; } }
  // which way every point of the skin faces, and how the hit bent it
  var nx = new Float32Array(N), ny = new Float32Array(N), gx = new Float32Array(N), gy = new Float32Array(N), sc = new Float32Array(N), al = new Uint8Array(N), ux = new Float32Array(N), uy = new Float32Array(N);
  function rnd(a, b) { var n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }
  function noise(a, b) { var i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (rnd(i, j) * (1 - u) + rnd(i + 1, j) * u) * (1 - v) + (rnd(i, j + 1) * (1 - u) + rnd(i + 1, j + 1) * u) * v; }
  for (y = 0; y < H; y++) for (var q = 0; q < W; q++) {
    var o = y * W + q, x = q / k - OX, Y = y / k; al[o] = mask[o * 4 + 3];
    var S = sh(x), s = (Y - S) / (270 - S), a, b = 0;
    if (s >= 0) { a = .62 * Math.exp(-s / .055) + .36 * Math.pow(Math.max(0, 1 - s), 1.15) - .02 - .42 * ss(.56, .98, s); var e = s - (.34 + (x - 500) * .00008); a += e > 0 ? .17 * Math.exp(-e / .06) : -.11 * Math.exp(e / .05); if (s > .88) a += .5 * G(s - .93, .022); }
    else { var d = Y - top[Math.max(0, Math.min(999, Math.round(x)))]; var rf = ss(345, 372, x) * (1 - ss(740, 830, x)); a = (.46 + .5 * Math.exp(-d / 5)) * rf + (.64 + .30 * Math.exp(-d / 7)) * (1 - rf); }
    if (x < 150) b -= .85 * Math.pow(1 - (x - 44) / 106, 1.8); if (x > 850) b += .8 * Math.pow((x - 850) / 104, 2); b += (x - 480) * .00030;
    [F, B].forEach(function (c, i) { var dx = x - c[0], dy = Y - c[1], r = Math.hypot(dx, dy); if (r < 170 && s > -.1) { var lip = 1 - ss(AR, AR + 13, r), h = G(r - 122, 26) * (i ? .22 : .17); b += dx / r * (lip * .34 + h); a += -dy / r * (lip * .38 + h * .8); } });
    nx[o] = b; ny[o] = a;
    // dents: door, front fender, creases running back from the corner
    function dent(cx, cy, w, h2, f) { var dx = (x - cx) / w, dy = (Y - cy) / h2, g = Math.exp(-(dx * dx + dy * dy) / 2) * f; gx[o] -= dx * g; gy[o] += dy * g; }
    dent(452, 190, 36, 27, .85); dent(528, 206, 20, 14, .45); dent(306, 172, 30, 21, .8); dent(152, 176, 26, 14, .75);
    var w = G(x - 330, 88) * G(Y - (178 + (x - 330) * .10), 25), r1 = Math.sin((Y - x * .16) * .30 + Math.sin(x * .035) * 1.6); gy[o] += r1 * w * .42; gx[o] += Math.cos(x * .10 + Y * .05) * w * .26;
    w = G(x - 250, 60) * G(Y - 138, 17); gy[o] += Math.sin((x - 250) * .085) * w * .75; gx[o] += Math.cos((x - 250) * .085) * w * .6;
    // scraped paint
    var z = noise(x * .035, Y * .55 + x * .02) * .75 + noise(x * .16, Y * 1.1) * .35, band = Math.max(G(x - 440, 92) * G(Y - (197 + (x - 440) * .05), 13), G(x - 118, 40) * G(Y - 214, 19) * 1.1, G(x - 300, 34) * G(Y - 180, 9)); sc[o] = ss(.0, .16, band * 1.15 - z * .72 - .06);
    // how far the hit pushed this point: src = here - push
    var f = Math.max(0, Math.min(1, 1 - (x - 40) / 300)), f2 = f * f; ux[o] = 40 * f2 + 8 * Math.sin(Y * .085 + 1) * f2 * f; uy[o] = 13 * f2 * ss(120, 200, Y) - 21 * G(x - 262, 40) * ss(188, 120, Y) - 7 * Math.sin((x - 60) * .11) * f2 * ss(210, 150, Y);
  }
  // everything that is not painted metal
  var t = cv(), g; t.strokeStyle = 'rgba(12,6,8,.82)'; t.lineWidth = 2; ['M374 129C366 158 366 206 378 236Q382 252 392 262', 'M606 127C618 152 620 186 612 212Q604 240 590 262', 'M392 262H590', 'M350 112L372 128', 'M96 160Q220 134 350 122', 'M158 167Q152 178 150 188', 'M826 206L946 198', 'M836 116Q842 128 838 150Q833 178 829 200'].forEach(function (d) { t.stroke(new Path2D(d)); });
  t.strokeStyle = 'rgba(255,255,255,.22)'; t.lineWidth = 1; t.save(); t.translate(1.8, .6); ['M374 129C366 158 366 206 378 236Q382 252 392 262', 'M606 127C618 152 620 186 612 212Q604 240 590 262'].forEach(function (d) { t.stroke(new Path2D(d)); }); t.restore();
  g = t.createLinearGradient(0, 50, 0, 124); g.addColorStop(0, '#3d4a55'); g.addColorStop(.35, '#1a2229'); g.addColorStop(1, '#0a0e12'); t.fillStyle = g; t.fill(new Path2D(GLASS)); t.save(); t.clip(new Path2D(GLASS)); t.fillStyle = 'rgba(0,0,0,.5)'; t.fill(new Path2D('M500 130V96Q500 76 518 76Q540 76 542 98L548 130ZM640 130L644 100Q648 86 664 88Q680 90 682 106L684 130ZM424 124Q420 104 438 100L444 126Z')); t.fillStyle = 'rgba(255,255,255,.20)'; t.fill(new Path2D('M470 40L520 40L432 130H384ZM536 40L550 40L466 130H452Z')); t.fillStyle = 'rgba(255,255,255,.10)'; t.fill(new Path2D('M640 40L730 40L690 130H600Z')); t.fillStyle = '#07090b'; t.fillRect(600, 40, 12, 90); t.restore();
  t.strokeStyle = '#0b0c0e'; t.lineWidth = 3; t.stroke(new Path2D(GLASS)); t.strokeStyle = 'rgba(255,255,255,.55)'; t.lineWidth = 1.2; t.stroke(new Path2D('M400 124.500C510 122.500 640 114.500 740 105.500'));
  // windshield edge, mirror, handle
  t.fillStyle = '#12171b'; t.fill(new Path2D('M356 109C408 77 470 46 540 40L536 44C480 52 430 80 384 113Z')); t.fillStyle = 'rgba(0,0,0,.45)'; t.fill(new Path2D('M556 156Q580 150 602 155Q600 163 580 163Q560 163 556 156Z')); t.strokeStyle = '#f4f6f8'; t.lineWidth = 3.6; t.stroke(new Path2D('M556 154Q580 149 603 153')); t.strokeStyle = 'rgba(0,0,0,.45)'; t.lineWidth = 1.2; t.stroke(new Path2D('M556 156.500Q580 151.500 603 155.500')); g = t.createLinearGradient(0, 96, 0, 122); g.addColorStop(0, '#6f7a83'); g.addColorStop(.35, '#22292e'); g.addColorStop(1, '#07090a'); t.fillStyle = g; t.fill(new Path2D('M402 124L410 116C396 116 392 110 396 103C402 97 424 96 434 100C438 108 436 115 426 117L418 124Z'));
  t.fillStyle = '#0c0d10'; t.fill(new Path2D('M60 252Q98 257 146 251L141 270H72Q60 266 60 252ZM46.500 208L92 212Q98 213 96 219L90 238Q88 243 80 243L52 241Q46 226 46.500 208ZM113 206L124 204Q128 204 127 209L121 240Q120 244 115 244L110 244Z')); t.fill(new Path2D('M292 259H674L668 270H298ZM824 262H920L900 270H820Z')); t.fillStyle = 'rgba(255,255,255,.16)'; t.fillRect(300, 259.500, 368, 1.4); t.strokeStyle = 'rgba(255,255,255,.12)'; t.lineWidth = 1; t.stroke(new Path2D('M50 219L90 222M51 230L87 233M70 256Q104 261 140 255'));
  // tail lamp
  g = t.createLinearGradient(880, 0, 952, 0); g.addColorStop(0, '#6d0712'); g.addColorStop(.7, '#e01427'); g.addColorStop(1, '#ff5a5f'); t.fillStyle = g; t.fill(new Path2D('M874 128C900 122 930 121 951 124L951 141C926 142 900 142 882 140Q872 136 874 128Z')); t.strokeStyle = 'rgba(255,220,220,.85)'; t.lineWidth = 2; t.stroke(new Path2D('M884 131.500Q914 127 946 128.500')); t.fillStyle = '#2a2d31'; t.fill(new Path2D('M880 262H914V268H880Z'));
  // head lamp, whole and broken
  var L = 'M55 180C62 173 92 166 158 160Q154 171 138 174C110 178 84 183 60 190Q52 188 55 180Z'; function lamp(c) { g = c.createLinearGradient(0, 160, 0, 190); g.addColorStop(0, '#4a545c'); g.addColorStop(1, '#0d1114'); c.fillStyle = g; c.fill(new Path2D(L)); c.save(); c.clip(new Path2D(L)); [[74, 178], [92, 174], [110, 171]].forEach(function (p) { c.fillStyle = '#87949d'; c.fillRect(p[0], p[1], 13, 7); c.fillStyle = '#e9f3fa'; c.fillRect(p[0] + 1.5, p[1] + 1.5, 10, 2.5); }); c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.stroke(new Path2D('M58 187.500C84 180.500 112 175.500 140 171.500L154 162')); c.restore(); c.strokeStyle = '#0c0f12'; c.lineWidth = 1.5; c.stroke(new Path2D(L)); }
  var good = cv(); lamp(good); var bad = cv(); lamp(bad); bad.fillStyle = '#0a0c0e'; bad.fill(new Path2D('M56 184L68 176L78 180L90 170L104 176L116 167L128 173L110 178L84 183L62 189Z')); bad.strokeStyle = 'rgba(255,255,255,.9)'; bad.lineWidth = 1; bad.stroke(new Path2D('M68 176L64 181M90 170L96 178M116 167L112 174M128 173L142 165M104 176L100 180'));
  var trim = t.getImageData(0, 0, W, H).data, lg = good.getImageData(0, 0, W, H).data, lb = bad.getImageData(0, 0, W, H).data;
  // a wheel, once
  var R = Math.round(140 * k), wh = document.createElement('canvas'); wh.width = wh.height = R; (function () { var c = wh.getContext('2d'), i; c.scale(R / 140, R / 140); c.translate(70, 70); g = c.createRadialGradient(-10, -16, 40, 0, 0, 70); g.addColorStop(0, '#33363a'); g.addColorStop(.86, '#17181a'); g.addColorStop(1, '#08090a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.09)'; c.lineWidth = 1; [66, 62, 57].forEach(function (r) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); }); c.fillStyle = '#0c0d0f'; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill(); g = c.createRadialGradient(-8, -8, 4, 0, 0, 40); g.addColorStop(0, '#9aa1a7'); g.addColorStop(1, '#4c5358'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 37, 0, 7); c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; [33, 27, 21].forEach(function (r) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); }); c.fillStyle = '#c11321'; c.beginPath(); c.arc(0, 0, 40, -.5, .75); c.arc(0, 0, 25, .75, -.5, true); c.fill();
    for (i = 0; i < 10; i++) { c.save(); c.rotate(i * Math.PI / 5); g = c.createLinearGradient(-6, 0, 6, 0); g.addColorStop(0, '#6c757c'); g.addColorStop(.42, '#f3f6f8'); g.addColorStop(1, '#7d868d'); c.fillStyle = g; c.beginPath(); c.moveTo(-6, -7); c.lineTo(-3.200, -51); c.lineTo(3.200, -51); c.lineTo(6, -7); c.fill(); c.restore(); } g = c.createLinearGradient(0, -54, 0, 54); g.addColorStop(0, '#fbfdfe'); g.addColorStop(.5, '#828b92'); g.addColorStop(1, '#d4dadf'); c.strokeStyle = g; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 51.500, 0, 7); c.stroke(); g = c.createRadialGradient(-3, -4, 1, 0, 0, 13); g.addColorStop(0, '#fff'); g.addColorStop(1, '#7a838a'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 12.500, 0, 7); c.fill(); c.fillStyle = '#2a2e32'; for (i = 0; i < 5; i++) { c.beginPath(); c.arc(Math.cos(i * 1.257) * 8.500, Math.sin(i * 1.257) * 8.500, 1.7, 0, 7); c.fill(); } })();
  var E = new Float32Array(2048); for (var i = 0; i < 2048; i++) { a = i / 1024 - 1; E[i] = .11 * ss(-.7, -.06, a) * (1 - ss(-.05, .0, a)) + .015 + .05 * ss(.05, .9, a) + .26 * G(a - .115, .022) + .70 * G(a - .30, .024) + 1.0 * G(a - .56, .030) + .40 * ss(.86, 1.0, a); }
  var img = new ImageData(W, H), D = img.data, buf = document.createElement('canvas'); buf.width = W; buf.height = H; var bx = buf.getContext('2d');
  function draw(ctx, T, col) {
    var af = 1 - ss(0, .33, T), ad = 1 - ss(.33, .55, T), as = 1 - ss(.36, .5, T), pr = (T - .5) / .16, pa = (T - .70) / .29, P = 1000 * pr - 20, Q = 1000 * pa - 20, primed = T > .5, bl = T < .62, x, y, o, wq = [0, 0, 0, 0];
    if (T >= .995) Q = 2000; D.fill(0);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      o = y * W + x; var s = o, warp = false; if (af > .002 && x < 420 * k) { var fx1 = x - ux[o] * af * k, fy1 = y - uy[o] * af * k, sx = Math.floor(fx1), sy = Math.floor(fy1); if (sx < 0 || sy < 0 || sy >= H - 1) continue; s = sy * W + sx; var u1 = fx1 - sx, v1 = fy1 - sy; wq[0] = (1 - u1) * (1 - v1); wq[1] = u1 * (1 - v1); wq[2] = (1 - u1) * v1; wq[3] = u1 * v1; warp = true; }
      var A = al[s], t4 = s * 4, ta = trim[t4 + 3], tr = trim[t4], tg = trim[t4 + 1], tb = trim[t4 + 2]; if (warp) { A = ta = tr = tg = tb = 0; for (var c4 = 0; c4 < 4; c4++) { var i4 = s + (c4 & 1) + (c4 > 1 ? W : 0), w4 = wq[c4], a4 = trim[i4 * 4 + 3] * w4; A += al[i4] * w4; ta += a4; tr += trim[i4 * 4] * a4; tg += trim[i4 * 4 + 1] * a4; tb += trim[i4 * 4 + 2] * a4; } if (ta > .01) { tr /= ta; tg /= ta; tb /= ta; } } if (A < 1 && ta < 1) continue;
      var X = x / k - OX, bend = af * .55 + ad * .75; bend = bend > 1 ? 1 : bend; var a = ny[s] + gy[s] * bend, b = nx[s] + gx[s] * bend, r, gg, bb, dif = .30 + .46 * (a > 0 ? a : a * .35) + .13 * (1 - Math.abs(b)), wv = Math.sin(X * .021 + y / k * .05) * 9, metal = false;
      if (primed && X < P + wv && X >= Q + wv) { var gr = 118 + 118 * dif + (((x * 7 + y * 13) % 5) - 2) * 1.2; r = gr * .985; gg = gr; bb = gr * 1.015; }
      else { var e = E[Math.max(0, Math.min(2047, ((a + 1) * 1024) | 0))], seg = ((X + b * 240 + 2000) / 196) % 1; if (a > .03 && a < .72) { var gp = seg < .5 ? seg : 1 - seg; if (gp < .035) e = e * (.35 + gp / .035 * .65); } var ed = b < 0 ? -b : b; if (ed > .5) e *= 1 - (ed - .5) * .9; var fr = .80 + .2 * ed; var hi = e * e * fr * 255 * .92, md = 1 + e * .9; r = col[0] * dif * 1.42 * md + hi; gg = col[1] * dif * 1.42 * md + hi; bb = col[2] * dif * 1.42 * md + hi;
        var sp = sc[s] * as; if (sp > .01) { var mt = 150 + 80 * a + rnd(x >> 1, y) * 34; r += (mt - r) * sp; gg += (mt - gg) * sp; bb += (mt * 1.02 - bb) * sp; } }
      var ex = ta / 255; if (ex > 0) { r += (tr - r) * ex; gg += (tg - gg) * ex; bb += (tb - bb) * ex; }
      var l = bl ? lb : lg, la = l[t4 + 3] / 255; if (la > 0) { r += (l[t4] - r) * la; gg += (l[t4 + 1] - gg) * la; bb += (l[t4 + 2] - bb) * la; }
      o *= 4; D[o] = r; D[o + 1] = gg; D[o + 2] = bb; D[o + 3] = Math.max(A, ta);
    }
    bx.putImageData(img, 0, 0); ctx.clearRect(0, 0, W, H); ctx.save(); ctx.setTransform(k, 0, 0, k, OX * k, 0);
    var sg = ctx.createRadialGradient(500, 0, 60, 500, 0, 500); sg.addColorStop(0, 'rgba(10,14,18,.62)'); sg.addColorStop(.82, 'rgba(10,14,18,.5)'); sg.addColorStop(1, 'rgba(10,14,18,0)'); ctx.save(); ctx.translate(0, 300); ctx.scale(1, .034); ctx.fillStyle = sg; ctx.fillRect(-60, -500, 1100, 1000); ctx.restore();
    ctx.fillStyle = '#08090b'; ctx.save(); ctx.beginPath(); ctx.rect(0, 100, 1000, 169); ctx.clip(); [F, B].forEach(function (c, i) { ctx.beginPath(); ctx.arc(c[0] + (i ? 0 : af * 9), c[1], AR + 2 + (i ? 0 : af * 15), 0, 7); ctx.fill(); }); ctx.restore(); var fx = af * 17; ctx.drawImage(wh, F[0] - 70 + fx + af * 6, F[1] - 70, 140 - af * 12, 140); ctx.drawImage(wh, B[0] - 70, B[1] - 70, 140, 140); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(buf, 0, 0);
    ctx.setTransform(k, 0, 0, k, OX * k, 0); if (primed && ((P > 0 && P < 980) || (Q > 0 && Q < 980))) { var c = Q > 0 ? col : [190, 194, 196], c2 = Q > 0 ? Q : P, mg = ctx.createRadialGradient(c2, 150, 4, c2, 150, 96); mg.addColorStop(0, 'rgba(' + c.map(function (v) { return Math.round(v + (255 - v) * .25); }).join() + ',.6)'); mg.addColorStop(1, 'rgba(' + c.join() + ',0)'); ctx.fillStyle = mg; ctx.fillRect(c2 - 100, 40, 200, 240); }
    ctx.restore();
  }
  return { w: W, h: H, draw: draw, front: function (T) { return 48 + 40 * (1 - ss(0, .33, T)) + OX; } };
}

(function(){var h=document.querySelector('[data-q1ea]');if(!h)return;var cv=h.querySelector('canvas'),x=cv.getContext('2d'),R=h.querySelector('input[type=range]'),S=[[0,"Bent","Look at the light","Where a panel is bent, the reflections bend too. Slide to repair it."],[0.33,"Frame","Frame pulled straight","Our frame machine is here in the shop, with experienced technicians."],[0.665,"Primer","Dents out, primer on","We repair aluminum on site too."],[1,"Paint","Painted in our own booth","PPG water-based paint. Now the light runs straight again."]],C=[[200,16,31],[21,80,168],[21,23,26],[164,173,180],[223,227,230],[15,90,65]],T=h.querySelector('.q1ea__t'),ch=T.querySelector('[data-ch]'),hook=T.querySelector('[data-hook]'),K,L,col=0,at=0,q=0,an=0,size=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function make(){var w=cv.getBoundingClientRect().width;if(!w)return;var W=Math.round(Math.min(1500,w*Math.min(devicePixelRatio||1,2)));if(W===size)return;size=W;K=Q1CAR(W);L=W>760?Q1CAR(Math.round(W/2)):K;show(true)}
function show(fine){q=0;if(!K)return;var c=fine?K:L;if(cv.width!==c.w){cv.width=c.w;cv.height=c.h}c.draw(x,at,C[col]);var f=K.front(at);T.style.opacity=at<.35?1:Math.max(0,1-(at-.35)/.07);ch.setAttribute('transform','translate(46 0) scale('+((f-46-8)/84).toFixed(3)+' 1) translate(-46 0)');hook.setAttribute('transform','translate('+(f-130).toFixed(1)+' 0)')}
var tm;function put(v,quick){at=Math.max(0,Math.min(1,v));R.value=Math.round(at*1000);R.style.setProperty('--v',(at*100).toFixed(1)+'%');var i=0;S.forEach(function(s,j){if(at>=s[0]-.02)i=j});if(h.dataset.i!==String(i)){h.dataset.i=i;h.querySelector('[data-t]').textContent=S[i][2];h.querySelector('[data-d]').textContent=S[i][3];h.querySelectorAll('[data-s]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.s===i)})}if(!q)q=requestAnimationFrame(function(){show(!quick)});if(quick){clearTimeout(tm);tm=setTimeout(function(){show(true)},140)}}
function to(v){cancelAnimationFrame(an);if(still)return put(v);var a=at,t0=0,D=500+1500*Math.abs(v-a);an=requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/D);put(a+(v-a)*(p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2),p<1);if(p<1)an=requestAnimationFrame(f)})}
R.addEventListener('input',function(){cancelAnimationFrame(an);put(R.value/1000,true)});h.querySelectorAll('[data-s]').forEach(function(b){b.addEventListener('click',function(){to(S[+b.dataset.s][0])})});h.querySelectorAll('[data-c]').forEach(function(b){b.addEventListener('click',function(){col=+b.dataset.c;h.querySelectorAll('[data-c]').forEach(function(o){o.setAttribute('aria-pressed',o===b)});if(at<.72)to(1);else show(true)})});
make();var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(make,200)})})();
(function(){var h=document.querySelector('[data-map]');if(!h)return;var F=[].slice.call(document.querySelectorAll('.rq .fld')).filter(function(l){return l.textContent.trim().indexOf(h.dataset.map)===0})[0],i=F&&F.querySelector('input'),G=[].slice.call(h.querySelectorAll('[data-p]'));function flip(g){g.setAttribute('aria-pressed',g.getAttribute('aria-pressed')!=='true');if(i)i.value=G.filter(function(x){return x.getAttribute('aria-pressed')==='true'}).map(function(x,j){var n=x.dataset.p;return j?n.charAt(0).toLowerCase()+n.slice(1):n}).join(', ')}
G.forEach(function(g){g.addEventListener('click',function(){flip(g)});g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip(g)}})})})();