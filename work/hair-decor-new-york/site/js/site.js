window.HOURS = [null,null,null,[["10:00","19:00"]],[["10:00","21:00"]],[["10:00","21:00"]],[["9:00","19:00"]]];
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

(function(){
function Q1MESH(W, H) {
  W |= 0; H |= 0; var im = new ImageData(W, H), D = im.data, Z = new Float32Array(W * H).fill(-1e9), M = {};
  M.sheet = function (nu, nv, at, paint) {
    var P = [], N = [], i, j, k, w = nv + 1;
    for (i = 0; i <= nu; i++) for (j = 0; j <= nv; j++) P.push(at(i / nu, j / nv));
    for (i = 0; i <= nu; i++) for (j = 0; j <= nv; j++) {
      var a = P[Math.min(i + 1, nu) * w + j], b = P[Math.max(i - 1, 0) * w + j], c = P[i * w + Math.min(j + 1, nv)], d = P[i * w + Math.max(j - 1, 0)];
      var ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
      var x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1; N.push([x / l, y / l, z / l]);
    }
    function tri(p, q, r, a, b, c) { // a b c: [u, v, n]
      var x0 = Math.max(0, Math.floor(Math.min(p[0], q[0], r[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(p[0], q[0], r[0]))), y0 = Math.max(0, Math.floor(Math.min(p[1], q[1], r[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(p[1], q[1], r[1])));
      var den = (q[1] - r[1]) * (p[0] - r[0]) + (r[0] - q[0]) * (p[1] - r[1]); if (Math.abs(den) < 1e-6) return; den = 1 / den;
      var A = (q[1] - r[1]) * den, B = (r[0] - q[0]) * den, C = (r[1] - p[1]) * den, E = (p[0] - r[0]) * den, e = -1e-4;
      for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
        var l0 = A * (x - r[0]) + B * (y - r[1]), l1 = C * (x - r[0]) + E * (y - r[1]), l2 = 1 - l0 - l1; if (l0 < e || l1 < e || l2 < e) continue;
        var z = l0 * p[2] + l1 * q[2] + l2 * r[2], o = y * W + x; if (z <= Z[o]) continue;
        var n = a[2], m = b[2], t = c[2], nx = l0 * n[0] + l1 * m[0] + l2 * t[0], ny = l0 * n[1] + l1 * m[1] + l2 * t[1], nz = l0 * n[2] + l1 * m[2] + l2 * t[2], f = nz < 0 ? -1 : 1, g = 1 / (Math.hypot(nx, ny, nz) || 1) * f;
        var s = paint(l0 * a[0] + l1 * b[0] + l2 * c[0], l0 * a[1] + l1 * b[1] + l2 * c[1], [nx * g, ny * g, nz * g, f], [x, y, z]); if (!s) continue;
        Z[o] = z; o *= 4; D[o] = s[0]; D[o + 1] = s[1]; D[o + 2] = s[2]; D[o + 3] = s[3] == null ? 255 : s[3];
      }
    }
    for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) {
      k = i * w + j; var a = [i / nu, j / nv, N[k]], b = [(i + 1) / nu, j / nv, N[k + w]], c = [(i + 1) / nu, (j + 1) / nv, N[k + w + 1]], d = [i / nu, (j + 1) / nv, N[k + 1]];
      tri(P[k], P[k + w], P[k + w + 1], a, b, c); tri(P[k], P[k + w + 1], P[k + 1], a, c, d);
    }
  };
  M.shade = function (r, s, tint) { // darker where the surface sits behind its surroundings
    var B = new Float32Array(W * H), T = new Float32Array(W * H), C = new Float32Array(W * H), S = new Float32Array(W * H), x, y, o, t = tint || [0, 0, 0];
    for (y = 0; y < H; y++) { var q = 0, n = 0; for (x = -r; x < W; x++) { var a = x + r, b = x - r - 1; if (a < W && Z[y * W + a] > -1e8) { q += Z[y * W + a]; n++; } if (b >= 0 && Z[y * W + b] > -1e8) { q -= Z[y * W + b]; n--; } if (x >= 0) { T[y * W + x] = q; C[y * W + x] = n; } } }
    for (x = 0; x < W; x++) { var q2 = 0, n2 = 0; for (y = -r; y < H; y++) { var a2 = y + r, b2 = y - r - 1; if (a2 < H) { q2 += T[a2 * W + x]; n2 += C[a2 * W + x]; } if (b2 >= 0) { q2 -= T[b2 * W + x]; n2 -= C[b2 * W + x]; } if (y >= 0) { B[y * W + x] = n2 ? q2 / n2 : 0; } } }
    for (o = 0; o < W * H; o++) if (Z[o] > -1e8) { var k = Math.min(.72, Math.max(0, (B[o] - Z[o]) * s)); if (k > 0) { D[o * 4] = D[o * 4] * (1 - k) + t[0] * k; D[o * 4 + 1] = D[o * 4 + 1] * (1 - k) + t[1] * k; D[o * 4 + 2] = D[o * 4 + 2] * (1 - k) + t[2] * k; } }
  };
  M.z = Z; M.canvas = function () { var c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(im, 0, 0); return c; };
  return M;
}
var Q1RS={};function Q1RSPR(px, look, tilt, seed, dir) { var k = [px, look, tilt, seed, dir].join(); return Q1RS[k] || (Q1RS[k] = Q1ROSE(px, look, tilt, seed, dir)); }
function Q1BUNCH(cv, o) {
  var W = cv.width, c = cv.getContext('2d'), P = Math.PI * 2, C = W / 2, R = W * .5, i, j, k, sd = 7;
  function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
  c.clearRect(0, 0, W, W); c.save(); c.translate(C, C);
  var pr = R * .985, rr = R * (o.breath ? .685 : .76), n = o.n, L = o.paper;
  // sheets of florist paper, folded to a point, laid round in three rings
  function ring(r1, np, off, dim) {
    for (var q = 0; q < np; q++) {
      var a = (q + off + .22 * Math.sin(q * 3.7 + off * 5)) / np * P, w = 1.02 / np * P, tip = r1 * (1 - .07 * Math.abs(Math.sin(q * 2.3 + off * 9))), lean = .22 * w * Math.sin(q * 5.1 + off), sh = r1 * .845;
      var A = [Math.cos(a - w) * sh, Math.sin(a - w) * sh], T = [Math.cos(a + lean) * tip, Math.sin(a + lean) * tip], B = [Math.cos(a + w) * sh, Math.sin(a + w) * sh], I = [Math.cos(a) * r1 * .5, Math.sin(a) * r1 * .5];
      c.save(); c.shadowColor = 'rgba(0,0,0,.42)'; c.shadowBlur = W * .016; c.shadowOffsetY = W * .006; c.beginPath(); c.moveTo(I[0], I[1]); c.lineTo(A[0], A[1]); c.quadraticCurveTo((A[0] + T[0]) * .513, (A[1] + T[1]) * .513, T[0], T[1]); c.quadraticCurveTo((B[0] + T[0]) * .513, (B[1] + T[1]) * .513, B[0], B[1]); c.closePath(); c.fillStyle = L[1]; c.fill(); c.restore();
      for (k = -1; k < 2; k += 2) { var E = k < 0 ? A : B, lit = -Math.sin(a) * k * -.46 + Math.cos(a) * k * -.72, g = c.createLinearGradient(I[0], I[1], T[0], T[1]); g.addColorStop(.2, L[0]); g.addColorStop(.62, lit > 0 ? L[1] : L[0]); g.addColorStop(1, lit > 0 ? L[2] : L[1]);
        c.beginPath(); c.moveTo(I[0], I[1]); c.lineTo(E[0], E[1]); c.quadraticCurveTo((E[0] + T[0]) * .513, (E[1] + T[1]) * .513, T[0], T[1]); c.closePath(); c.fillStyle = g; c.fill(); c.globalAlpha = dim; c.fillStyle = '#000'; c.fill(); c.globalAlpha = 1; }
      c.beginPath(); c.moveTo(A[0], A[1]); c.quadraticCurveTo((A[0] + T[0]) * .513, (A[1] + T[1]) * .513, T[0], T[1]); c.quadraticCurveTo((B[0] + T[0]) * .513, (B[1] + T[1]) * .513, B[0], B[1]); c.lineWidth = W * .0048; c.lineJoin = 'round'; c.strokeStyle = L[3]; c.stroke();
    }
  }
  ring(pr, 19, 0, 0); ring(pr * .94, 17, .5, .05); if (!o.breath) ring(pr * .875, 16, .2, .10);
  // dark leaves under the flowers
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = W * .03; c.fillStyle = '#1c3a1c'; c.beginPath(); c.arc(0, 0, rr * .95, 0, P); c.fill(); c.restore(); for (i = 0; i < 46; i++) { var la = i / 46 * P, lr = rr * (.99 + .03 * Math.sin(i * 7)), lw = rr * .075; c.save(); c.rotate(la); c.translate(lr * .84, 0); c.rotate(.5 * Math.sin(i * 3.1)); c.fillStyle = i % 2 ? '#3d6a34' : '#2c5228'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(rr * .09, -lw, rr * .19, 0); c.quadraticCurveTo(rr * .09, lw, 0, 0); c.fill(); c.restore(); }
  if (o.breath) { // baby's breath all the way round
    c.lineWidth = Math.max(.6, W * .0011); c.strokeStyle = '#86a56c';
    for (i = 0; i < 230; i++) { var a1 = rnd() * P, r2 = rr * (1.0 + rnd() * .20), x = Math.cos(a1) * r2, y = Math.sin(a1) * r2; c.beginPath(); c.moveTo(Math.cos(a1) * rr * .92, Math.sin(a1) * rr * .92); c.lineTo(x, y); c.stroke(); }
    for (i = 0; i < 1500; i++) { a1 = rnd() * P; r2 = rr * (.985 + Math.pow(rnd(), 1.2) * .235); x = Math.cos(a1) * r2; y = Math.sin(a1) * r2; var z = W * (.0030 + rnd() * .0034); c.fillStyle = 'rgba(96,110,84,.38)'; c.beginPath(); c.arc(x + z * .35, y + z * .5, z, 0, P); c.fill(); c.fillStyle = rnd() < .3 ? '#e9ecdf' : '#ffffff'; c.beginPath(); c.arc(x, y, z, 0, P); c.fill(); }
  }
  // the roses, rim first, so the dome rises toward the middle
  var s = rr * 1.0 / Math.sqrt(n) * 1.06, big = 3.55, px = Math.max(60, Math.min(360, Math.ceil(s * big / 10) * 10)), pts = [];
  if (o.heart) { // a honeycomb, so the heart comes out even on both sides; heart[1] is how many roses wide it is
    var hw = o.heart[1], r0 = hw % 2 ? -2 : -1, m0 = Math.ceil(Math.sqrt(n)), all = [], sec = [];
    for (i = -m0; i <= m0; i++) for (j = -m0; j <= m0; j++) { var gx = j + (i & 1 ? .5 : 0), gy = i * .866, ax = Math.abs(gx), rw = i - r0, wd = hw - Math.abs(rw), inn = ax <= (wd - 1) / 2 + .01 && (rw >= 0 || (rw === -1 && (hw > 7 || ax > .1)) || (rw === -2 && ax > (hw > 7 ? .1 : .6)) || (rw === -3 && hw > 6 && ax > .6)); all.push([gx, gy, Math.hypot(gx, gy), (Math.atan2(gy, gx) + P) % P, inn]); }
    all.sort(function (a, b) { return a[2] - b[2] || a[1] - b[1]; }); all = all.slice(0, n);
    all.forEach(function (p) { var far = 0; all.forEach(function (q) { var da = Math.abs(((q[3] - p[3] + 9.4248) % P) - Math.PI); if (da < .20) far = Math.max(far, q[2]); }); sec.push(far); });
    var hm = all[n - 1][2]; all.forEach(function (p, i) { var e = p[2] / sec[i], k = (rr - s * .60) / hm * (1 + (hm / sec[i] - 1) * .55 * Math.pow(e, 3)); pts.push([p[0] * k + Math.sin(i * 9.1) * s * .05, p[1] * k + Math.cos(i * 5.3) * s * .05, p[2] / hm, p[3], i, p[4]]); });
  } else for (i = 0; i < n; i++) { var q2 = Math.sqrt((i + .5) / n), a3 = i * 2.399963, X = Math.cos(a3) * q2 * (rr - s * .66), Y = Math.sin(a3) * q2 * (rr - s * .66); pts.push([X, Y, q2, a3, i]); }
  pts.sort(function (a, b) { return b[2] - a[2]; });
  pts.forEach(function (p) {
    var look = o.heart && p[5] ? o.heart[0] : o.mix && (p[4] * 7 + (p[4] >> 2)) % 5 < 2 ? o.mix : o.main, t = p[2] < .5 ? .10 : p[2] < .84 ? .34 : .62, sect = Math.round(((p[3] % P) / P) * 8) % 8, dir = sect / 8 * P + Math.PI / 2;
    var im = t < .2 ? Q1RSPR(px, look, .12, 2 + p[4] % 4, (p[4] % 5) * 1.3) : Q1RSPR(px, look, t, 3 + sect % 3, dir), d = s * big * (1 + .05 * Math.sin(p[4] * 1.7)); if (o.heart && look === o.heart[0]) d *= 1.05;
    c.save(); c.shadowColor = 'rgba(16,0,6,.55)'; c.shadowBlur = d * .10; c.shadowOffsetY = d * .05; c.drawImage(im, p[0] - d / 2, p[1] - d / 2, d, d); c.restore();
  });
  // one light over the whole dome
  var g2 = c.createRadialGradient(-rr * .34, -rr * .42, rr * .1, 0, 0, rr * 1.06); g2.addColorStop(0, 'rgba(255,240,225,.13)'); g2.addColorStop(.42, 'rgba(255,240,225,0)'); g2.addColorStop(.72, 'rgba(20,0,10,.03)'); g2.addColorStop(1, 'rgba(20,0,10,.20)'); c.globalCompositeOperation = 'source-atop'; c.fillStyle = g2; c.beginPath(); c.arc(0, 0, rr * 1.02, 0, P); c.fill();
  c.restore();
}
function Q1ROSE(size, look, tilt, seed, dir) {
  var S = Math.round(size), M = Q1MESH(S, S), U = S * .40, cx = S / 2, cy = S / 2, L = Q1ROSE.C[look], T = (tilt || 0) * 1.15, ct = Math.cos(T), st = Math.sin(T), s0 = seed || 1, dc = Math.cos(dir || 0), ds = Math.sin(dir || 0);
  function H(n) { n = Math.sin(n * 127.1 + s0 * 31.7) * 43758.5453; return n - Math.floor(n); }
  function mix(a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  var LG = (function () { var a = [-.46, -.62, .74], l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; })();
  var N = 30, i;
  function petal(i) {
    var o = i / (N - 1), a0 = i * 2.39996 + H(1) * 6.28, len = .62 + .52 * Math.pow(o, .9), r0 = .015 + .05 * o, t0 = .03 + .50 * Math.pow(o, .9), t1 = -.10 + 2.75 * Math.pow(o, .95) + (H(i + 9) - .5) * .3, W = .24 + .46 * Math.pow(o, .7), zb = -.36 * o, wob = H(i + 3) * 6.28, pt = .03 + .06 * H(i + 5);
    var K = 16, R = [], Z = [], r = r0, z = zb, k;
    for (k = 0; k <= K; k++) { R.push(r); Z.push(z); var u = (k + .5) / K, th = t0 + (t1 - t0) * Math.pow(u, 3.4); r += Math.sin(th) * len / K; z += Math.cos(th) * len / K; }
    M.sheet(18, 16, function (u, vv) {
      var v = vv * 2 - 1, w = W * Math.pow(Math.sin(Math.PI * (.08 + .72 * u)), .55), uu = u * (1 - .20 * v * v * v * v - .05 * v * v + pt * (1 - Math.abs(v)) - .03), f = Math.max(0, Math.min(K - .001, uu * K)), q = Math.floor(f), g = f - q;
      var rr = R[q] * (1 - g) + R[q + 1] * g, zz = Z[q] * (1 - g) + Z[q + 1] * g, an = v * w / Math.max(.16, rr * .82 + .04), lim = 1.75 - .5 * o; an = an > lim ? lim : an < -lim ? -lim : an;
      rr += .03 * o * Math.sin(v * 5 + wob) * u * u + .025 * v * v * o; zz += .035 * o * Math.cos(v * 4 + wob * 1.7) * u * u;
      var A = a0 + an, X = rr * Math.cos(A), Y = rr * Math.sin(A);
      var y2 = (Y * ct - zz * st + st * .32); return [cx + (X * dc - y2 * ds) * U, cy + (X * ds + y2 * dc) * U, (zz * ct + Y * st) * U];
    }, function (u, v, n) {
      var d = n[0] * LG[0] + n[1] * LG[1] + n[2] * LG[2], e = Math.pow(u, 9), side = Math.abs(v * 2 - 1);
      var c = mix(L[0], L[1], .02 + .95 * Math.pow(u, 1.15) + .06 * o), b = .50 + .58 * Math.max(-.4, d), rim = Math.pow(1 - Math.min(1, Math.abs(n[2])), 2.2);
      c = mix(c, L[2], .62 * e * (1 - .3 * side) + .16 * rim); var vein = Math.sin((v - .5) * 60 + Math.sin(u * 7) * 1.2) * .012 * u; b += vein; if (n[3] < 0) b *= .86;
      var sp = Math.pow(Math.max(0, d), 22) * .10; return [c[0] * b + 255 * sp, c[1] * b + 235 * sp, c[2] * b + 235 * sp];
    });
  }
  for (i = N - 1; i >= 0; i--) petal(i);
  M.shade(Math.round(S * .03), 9 / S, L[3]); M.shade(Math.round(S * .10), 3.2 / S, L[3]);
  return M.canvas();
}
Q1ROSE.C={"red":[[92,4,18],[205,20,40],[238,62,74],[34,0,8]],"pink":[[196,72,106],[246,150,176],[255,206,218],[110,20,52]],"hot":[[150,6,74],[232,34,122],[255,110,170],[66,0,34]],"white":[[214,200,160],[250,244,230],[255,255,250],[122,104,66]],"blue":[[10,22,92],[36,70,198],[96,134,240],[2,6,40]]};
function Q1FL(size, name, look, o) {
  o = o || {}; var S = Math.round(size), M = Q1MESH(S, S), D = Q1FL.D[name], L = Q1FL.C[look] || look, T = (o.tilt == null ? .15 : o.tilt) * 1.45, ct = Math.cos(T), st = Math.sin(T), s0 = o.seed || 1, dir = o.dir || 0, dc = Math.cos(dir), ds = Math.sin(dir), open = o.open == null ? 1 : o.open, U = S * .44, cx = S / 2, cy = S / 2, P = Math.PI * 2;
  function H(n) { n = Math.sin(n * 127.1 + s0 * 31.7) * 43758.5453; return n - Math.floor(n); }
  function mix(a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  var LG = (function () { var a = [-.46, -.62, .74], l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; })(), up = D.up || 0;
  function put(X, Y, Z) { var y = Y * ct - (Z - up) * st, z = (Z - up) * ct + Y * st; return [cx + (X * dc - y * ds) * U, cy + (X * ds + y * dc) * U, z * U]; }
  function row(R, k) { for (var i = 0; i < R.n; i++) petal(R, k, i); }
  function petal(R, k, i) {
    var e = H(k * 31 + i), e2 = H(k * 17 + i + 50), a0 = (i + (R.off || 0)) / R.n * P + (e - .5) * (R.jit == null ? .16 : R.jit) + s0, len = R.len * (1 + (e2 - .5) * .14), t0 = R.t0 * (.35 + .65 * open), t1 = R.t1 * (.12 + .88 * open), K = 14, RR = [], ZZ = [], r = R.r0 || .04, z = R.z || 0, j, wob = e * P;
    for (j = 0; j <= K; j++) { RR.push(r); ZZ.push(z); var u = (j + .5) / K, th = t0 + (t1 - t0) * Math.pow(u, R.bend || 1.6) + (e2 - .5) * .12; r += Math.sin(th) * len / K; z += Math.cos(th) * len / K; }
    M.sheet(R.nu || 14, R.nv || 12, function (u, vv) {
      var v = vv * 2 - 1, w = R.w * Math.pow(Math.sin(Math.PI * Math.min(.999, (R.s0 || .06) + (R.s1 || .9) * u)), R.pw || .7), uu = u * (1 - (R.round || .12) * v * v + (R.pt || 0) * (1 - Math.abs(v)) - (R.pt || 0)) - (R.notch || 0) * u * u * u * Math.exp(-v * v * 14), f = Math.max(0, Math.min(K - .001, uu * K)), q = Math.floor(f), g = f - q, rr = RR[q] * (1 - g) + RR[q + 1] * g, zz = ZZ[q] * (1 - g) + ZZ[q + 1] * g;
      zz += (R.cup || 0) * v * v * w - (R.keel || 0) * (1 - Math.abs(v)) * w + (R.ruf || 0) * u * u * (Math.sin(v * (R.rf || 7) + wob) * (.4 + .6 * Math.abs(v)) + .5 * Math.sin(v * (R.rf || 7) * 2.3 + wob * 2)); rr += (R.ruf || 0) * .5 * u * u * u * Math.cos(v * (R.rf || 7) * 1.4 + wob);
      if (R.wrap) { var an = Math.max(-1.7, Math.min(1.7, v * w / Math.max(.14, rr))); return put(rr * Math.cos(a0 + an), rr * Math.sin(a0 + an), zz); }
      var X = rr, Y = v * w; return put(X * Math.cos(a0) - Y * Math.sin(a0), X * Math.sin(a0) + Y * Math.cos(a0), zz);
    }, function (u, v, n) {
      var d = n[0] * LG[0] + n[1] * LG[1] + n[2] * LG[2], c = mix(L[0], L[1], (R.g0 || .1) + 1.25 * Math.pow(u, R.gp || .8)), b = (D.lit || (L[1][1] > 228 && L[1][2] > 200 ? .74 : .62)) + .48 * Math.max(-.45, d), s = v * 2 - 1;
      if (R.tone) c = mix(c, R.tone, .8); c = mix(c, L[2], .55 * Math.pow(u, 6) + .18 * Math.pow(Math.abs(s), 4)); if (R.stripe) c = mix(c, L[0], R.stripe * Math.exp(-s * s * 40) * (1 - u * .7)); if (R.base) c = mix(R.base, c, Math.min(1, u * (R.bk || 3.4)));
      b *= 1 - (R.vein || .05) * (.5 + .5 * Math.sin(s * (R.vf || 26))) * (1 - .4 * u); if (n[3] < 0) b *= .84;
      if (R.dots && u < .62 && u > .14) { var q = Math.sin(u * 74 + e * 9) * Math.sin(s * 15 + e2 * 7); if (q > .74) c = mix(c, [150, 20, 60], .75); }
      var sp = Math.pow(Math.max(0, d), 26) * .12; return [c[0] * b + 255 * sp, c[1] * b + 245 * sp, c[2] * b + 240 * sp];
    });
  }
  D.rows.forEach(row);
  M.shade(Math.max(1, Math.round(S * .03)), 8 / S, L[3]); M.shade(Math.max(2, Math.round(S * .09)), 2.6 / S, L[3]);
  var cv = M.canvas(), c = cv.getContext('2d'), m = D.mid, i;
  function dot(x, y, r, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, P); c.fill(); }
  if (m && T < 1.3) { // the middle: a small raised button of dots
    var N = m.n || 90, h = m.h || .08; for (i = N - 1; i >= 0; i--) { var q = Math.sqrt((i + .5) / N), a = i * 2.39996, zz = (m.z || .05) + h * (1 - q * q), p = put(Math.cos(a) * q * m.r, Math.sin(a) * q * m.r, zz), lt = (Math.cos(a) * -.6 + Math.sin(a) * -.6) * q; dot(p[0] + S * .003, p[1] + S * .005, S * m.d, 'rgba(0,0,0,.28)'); dot(p[0], p[1], S * m.d * (.8 + .3 * H(i)), lt > .2 ? m.c[2] : lt > -.35 ? m.c[1] : m.c[0]); }
    if (m.st) for (i = 0; i < m.st; i++) { a = i / m.st * P + H(i) * .2; q = m.r * (1.5 + .5 * H(i + 7)); var p0 = put(Math.cos(a) * m.r * .9, Math.sin(a) * m.r * .9, .08), p1 = put(Math.cos(a) * q, Math.sin(a) * q, .13); c.strokeStyle = m.sc; c.lineWidth = Math.max(.6, S * .004); c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke(); dot(p1[0], p1[1], S * .010, m.sd); }
  }
  if (D.stamen && T < 1.35) for (i = 0; i < 6; i++) { a = i / 6 * P + .5 + s0; p0 = put(0, 0, .1); p1 = put(Math.cos(a) * .24, Math.sin(a) * .24, .46); c.strokeStyle = '#d9e6b0'; c.lineWidth = Math.max(.8, S * .008); c.beginPath(); c.moveTo(p0[0], p0[1]); c.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - S * .01, p1[0], p1[1]); c.stroke(); c.save(); c.translate(p1[0], p1[1]); c.rotate(a + dir); c.fillStyle = D.stamen; c.beginPath(); c.ellipse(0, 0, S * .011, S * .034, 0, 0, P); c.fill(); c.restore(); }
  return cv;
}
Q1FL.D={"daisy":{"rows":[{"n":15,"len":0.86,"w":0.115,"t0":1.1,"t1":1.62,"z":-0.03,"pw":0.42,"s1":0.74,"round":0.16,"vein":0.1,"vf":12,"cup":0.15},{"n":13,"len":0.8,"w":0.115,"t0":1,"t1":1.5,"off":0.5,"z":0,"pw":0.42,"s1":0.74,"round":0.16,"vein":0.1,"vf":12,"cup":0.15}],"mid":{"r":0.22,"d":0.013,"n":110,"h":0.1,"z":0.1,"c":["rgb(196,120,10)","rgb(246,190,40)","rgb(255,224,110)"]}},"gerbera":{"rows":[{"n":22,"len":0.9,"w":0.098,"t0":1.2,"t1":1.66,"z":-0.05,"pw":0.42,"s1":0.78,"round":0.14,"vein":0.12,"vf":12,"cup":0.1},{"n":20,"len":0.8,"w":0.095,"t0":1.05,"t1":1.52,"off":0.5,"pw":0.42,"s1":0.78,"round":0.14,"vein":0.12,"vf":12,"cup":0.1},{"n":26,"len":0.42,"w":0.05,"t0":0.85,"t1":1.35,"z":0.03,"pw":0.5}],"mid":{"r":0.17,"d":0.01,"n":120,"h":0.05,"z":0.12,"c":["#2a0d12","#5a2a1c","#c98a3a"]}},"sunflower":{"rows":[{"n":20,"len":0.88,"w":0.14,"t0":1.2,"t1":1.7,"z":-0.05,"pt":0.2,"pw":0.7,"vein":0.14,"vf":14,"base":[196,92,4],"bk":4},{"n":18,"len":0.78,"w":0.14,"t0":1,"t1":1.45,"off":0.5,"pt":0.2,"pw":0.7,"vein":0.14,"vf":14,"base":[196,92,4],"bk":4}],"mid":{"r":0.34,"d":0.015,"n":210,"h":0.08,"z":0.08,"c":["#1d0f08","#3b2010","#7a4a20"]}},"lily":{"rows":[{"n":3,"len":1.08,"w":0.25,"t0":0.55,"t1":1.95,"z":-0.02,"off":0.5,"pt":0.12,"pw":0.8,"keel":0.22,"ruf":0.05,"rf":5,"stripe":0.55,"vein":0.05,"vf":14,"dots":1,"nu":18,"jit":0.06,"r0":0.02},{"n":3,"len":1.06,"w":0.32,"t0":0.5,"t1":1.9,"pt":0.1,"pw":0.8,"keel":0.22,"ruf":0.07,"rf":6,"stripe":0.55,"vein":0.05,"vf":14,"dots":1,"nu":18,"jit":0.06,"r0":0.02}],"stamen":"#8a3312"},"tulip":{"up":0.42,"lit":0.82,"rows":[{"n":3,"len":1.12,"w":0.5,"t0":1.15,"t1":-0.38,"bend":0.62,"wrap":1,"pw":0.75,"s0":0.16,"s1":0.72,"round":0.1,"pt":0.1,"z":-0.05,"r0":0.05,"vein":0.05,"vf":20,"g0":0.3,"nu":20,"nv":18,"jit":0.05},{"n":3,"len":1.1,"w":0.5,"t0":1.25,"t1":-0.3,"off":0.5,"bend":0.62,"wrap":1,"pw":0.75,"s0":0.16,"s1":0.72,"round":0.1,"pt":0.12,"z":-0.08,"r0":0.06,"vein":0.05,"vf":20,"g0":0.3,"nu":20,"nv":18,"jit":0.05}]},"anemone":{"rows":[{"n":6,"len":0.92,"w":0.43,"t0":0.95,"t1":1.6,"z":-0.04,"pw":0.55,"s1":0.76,"round":0.26,"ruf":0.035,"rf":5,"cup":0.1,"vein":0.07,"vf":30,"base":[252,248,255],"bk":3.2},{"n":5,"len":0.82,"w":0.42,"t0":0.75,"t1":1.4,"off":0.5,"pw":0.55,"s1":0.76,"round":0.26,"ruf":0.035,"rf":5,"cup":0.12,"vein":0.07,"vf":30,"base":[252,248,255],"bk":3.4}],"mid":{"r":0.13,"d":0.012,"n":70,"h":0.1,"z":0.1,"c":["#0e0816","#241634","#4c3a66"],"st":34,"sc":"#2a1a3c","sd":"#160d24"}},"cosmos":{"rows":[{"n":8,"len":0.94,"w":0.29,"t0":1,"t1":1.62,"z":-0.02,"pw":0.5,"s1":0.72,"round":0.1,"notch":0.05,"ruf":0.02,"rf":9,"cup":0.12,"vein":0.09,"vf":22}],"mid":{"r":0.13,"d":0.013,"n":70,"h":0.09,"z":0.08,"c":["#b8740a","#f1b92c","#ffe07a"]}},"poppy":{"rows":[{"n":4,"len":0.92,"w":0.62,"t0":0.85,"t1":1.45,"z":-0.03,"wrap":1,"pw":0.5,"s1":0.82,"round":0.1,"ruf":0.055,"rf":9,"vein":0.1,"vf":46,"base":[60,8,24],"bk":6},{"n":4,"len":0.78,"w":0.54,"t0":0.5,"t1":1.1,"off":0.5,"wrap":1,"pw":0.5,"s1":0.82,"round":0.1,"ruf":0.06,"rf":9,"vein":0.1,"vf":46,"base":[60,8,24],"bk":7}],"mid":{"r":0.11,"d":0.012,"n":50,"h":0.12,"z":0.1,"c":["#39431c","#7c8a3c","#bcc46e"],"st":40,"sc":"#3a1c2c","sd":"#2a1230"}},"mum":{"rows":[{"n":7,"len":0.34,"w":0.08,"t0":0.05,"t1":0,"z":0.02,"r0":0.01,"pw":0.5,"s1":0.8},{"n":22,"len":0.86,"w":0.1,"t0":1.2,"t1":1.62,"z":-0.08,"pw":0.5,"cup":0.5},{"n":20,"len":0.78,"w":0.1,"t0":1,"t1":1.35,"off":0.5,"z":-0.04,"pw":0.5,"cup":0.5},{"n":18,"len":0.68,"w":0.1,"t0":0.8,"t1":1.05,"z":0,"pw":0.5,"cup":0.5},{"n":14,"len":0.56,"w":0.1,"t0":0.55,"t1":0.7,"off":0.5,"pw":0.5,"cup":0.5},{"n":10,"len":0.46,"w":0.09,"t0":0.25,"t1":0.3,"pw":0.5,"cup":0.5}]},"carnation":{"rows":[{"n":6,"len":0.56,"w":0.2,"t0":0.04,"t1":0.2,"r0":0.01,"ruf":0.08,"rf":13,"pw":0.5,"s1":0.62},{"n":9,"len":0.8,"w":0.3,"t0":1,"t1":1.6,"ruf":0.1,"rf":13,"pw":0.5,"s1":0.62,"z":-0.05},{"n":9,"len":0.74,"w":0.28,"t0":0.8,"t1":1.25,"off":0.5,"ruf":0.1,"rf":13,"pw":0.5,"s1":0.62},{"n":8,"len":0.68,"w":0.26,"t0":0.5,"t1":0.9,"ruf":0.1,"rf":13,"pw":0.5,"s1":0.62},{"n":7,"len":0.62,"w":0.24,"t0":0.2,"t1":0.5,"off":0.5,"ruf":0.1,"rf":13,"pw":0.5,"s1":0.62}]},"floret":{"rows":[{"n":4,"len":0.8,"w":0.42,"t0":1.1,"t1":1.6,"pw":0.55,"s1":0.74,"round":0.2,"cup":0.1,"nu":7,"nv":6}],"mid":{"r":0.05,"d":0.022,"n":4,"h":0.02,"c":["#e8e2b0","#f4f0cc","#fff"]}}};Q1FL.C={"white":[[206,212,178],[250,248,240],[255,255,255],[96,98,74]],"cream":[[222,196,140],[250,236,206],[255,250,236],[120,92,50]],"yellow":[[222,138,8],[250,204,40],[255,236,130],[112,56,0]],"orange":[[204,74,8],[246,134,36],[255,190,104],[100,26,0]],"coral":[[206,54,44],[246,112,92],[255,176,156],[102,12,18]],"red":[[116,6,20],[208,24,42],[240,84,88],[44,0,10]],"pink":[[206,84,124],[246,160,188],[255,216,228],[112,24,62]],"hot":[[158,10,88],[226,46,134],[252,130,186],[70,0,40]],"lilac":[[142,112,190],[196,172,230],[232,218,250],[66,40,110]],"purple":[[70,30,128],[124,72,190],[178,136,232],[28,6,62]],"blue":[[36,56,156],[84,116,216],[156,182,246],[10,16,74]],"green":[[70,104,40],[150,182,86],[204,222,146],[26,48,12]]};
function Q1FIB(M, k) { // the strand painter: noise, light on hair, locks, ropes, curls, a pearl
  var nz = new Float32Array(4096), i, sd = 11, P = Math.PI; for (i = 0; i < 4096; i++) { sd = (sd * 16807) % 2147483647; nz[i] = sd / 2147483647; }
  function no(a, b) { var p = Math.floor(a), q = Math.floor(b), u = a - p, v = b - q; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); function g(m, n) { return nz[(m & 63) + ((n & 63) << 6)]; } return (g(p, q) * (1 - u) + g(p + 1, q) * u) * (1 - v) + (g(p, q + 1) * (1 - u) + g(p + 1, q + 1) * u) * v; }
  function un(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } function X(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function sm(a, b, t) { t = (t - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  var L = un([-.52, -.62, .62]), HV = un([L[0], L[1], L[2] + 1]), L2 = un([.9, -.1, .35]), H2 = un([L2[0], L2[1], L2[2] + 1]);
  function strand(n, T, s, l, dens, ao) { // s: across the strands, l: along them. returns [light, shine, tint] and the material
    var a = no(s * dens * .10, l * .9 + 3) - .5, b = no(s * dens * .34 + 11, l * 1.6) - .5, c = no(s * dens + 23, l * 2.4) - .5, f = a * .55 + b * .55 + c * .5; T = un(T);
    var sh = .16 * a + .22 * b + .10, t1 = un([T[0] + n[0] * sh, T[1] + n[1] * sh, T[2] + n[2] * sh]), t2 = un([T[0] - n[0] * (.16 - sh), T[1] - n[1] * (.16 - sh), T[2] - n[2] * (.16 - sh)]), h = dot(t1, HV), g = dot(t2, HV), q = dot(t1, H2), nl = Math.max(0, (dot(n, L) + .42) / 1.42), nr = Math.max(0, dot(n, L2)), tl = dot(T, L);
    var df = (.34 + .62 * Math.pow(nl, 1.15) * (.55 + .45 * Math.sqrt(Math.max(0, 1 - tl * tl))) + .14 * nr + .20 * Math.pow(1 - Math.min(1, n[2]), 2)) * (1 + f * .62), s1 = Math.pow(Math.max(0, 1 - h * h), 34) * nl * (.55 + 1.3 * Math.max(0, .5 + b + c * .7)), s2 = Math.pow(Math.max(0, 1 - g * g), 9) * nl * .55, s3 = Math.pow(Math.max(0, 1 - q * q), 20) * nr * .35;
    ao = ao == null ? 1 : ao; return [Math.max(3, Math.min(255, df * ao * 150)), Math.min(255, (s1 * .40 + s2 * .22 + s3 * .8) * ao * 190), 128 + f * 150, 255];
  }
  // a lock of hair along a curve c(t) -> [x, y, z, radius]
  function lock(c, o) {
    var nU = o.n || 90, nV = o.m || 26, tw = o.tw || 0, tab = [], i, seed = o.s || 0; for (i = 0; i <= nU; i++) { var t = i / nU, a = c(Math.max(0, t - .006)), b = c(Math.min(1, t + .006)); tab.push(un([b[0] - a[0], b[1] - a[1], b[2] - a[2]])); }
    var len = 0, pr = c(0); for (i = 1; i <= 40; i++) { var q = c(i / 40); len += Math.hypot(q[0] - pr[0], q[1] - pr[1], q[2] - pr[2]); pr = q; }
    M.sheet(nU, nV, function (u, v) { var p = c(u), t = tab[Math.round(u * nU)], A = un(X(t, [0, 0, 1])), B = X(A, t), a = v * P * 2, r = p[3] * (1 + (o.rib == null ? .05 : o.rib) * Math.sin(a * 4 + tw * u * len / Math.max(8, p[3]) + seed)), x = Math.cos(a) * r, y = Math.sin(a) * r * (o.fl || .8); return [(p[0] + A[0] * x + B[0] * y) * k, (p[1] + A[1] * x + B[1] * y) * k, (p[2] + A[2] * x + B[2] * y) * k]; }, function (u, v, n) {
      var tq = u * nU, ti = Math.min(nU - 1, Math.floor(tq)), tf = tq - ti, ta = tab[ti], tb = tab[ti + 1], t = [ta[0] + (tb[0] - ta[0]) * tf, ta[1] + (tb[1] - ta[1]) * tf, ta[2] + (tb[2] - ta[2]) * tf], g = X(t, n), T = [t[0] + g[0] * tw, t[1] + g[1] * tw, t[2] + g[2] * tw], s = v * (o.d || 90) - tw * u * (o.d || 90) * len / (P * 2 * (o.r || 40)); return strand(n, T, s + seed * 37 + 200, u * len * .012 + seed, .9, o.ao ? o.ao(u, v, n) : 1);
    });
  }
  function bez(p) { return function (t) { var s = 1 - t, a = s * s * s, b = 3 * s * s * t, c = 3 * s * t * t, d = t * t * t, o = []; for (var i = 0; i < 3; i++) o.push(p[0][i] * a + p[1][i] * b + p[2][i] * c + p[3][i] * d); return o; }; }
  function rope(p, r, turns, seed) { var c = bez(p); [0, 1].forEach(function (j) { lock(function (t) { var q = c(t), a = t * turns * P * 2 + j * P + seed, b = c(Math.min(1, t + .01)), e = c(Math.max(0, t - .01)), d = un([b[0] - e[0], b[1] - e[1], 0]), R = r * (.20 + .80 * sm(0, .42, t)) * (1 - .30 * t) * (1 - .92 * sm(.90, 1, t)), w = Math.cos(a) * R * .62; return [q[0] - d[1] * w, q[1] + d[0] * w, q[2] + Math.sin(a) * R * .62 + R * .5, R * .80]; }, { n: 130, m: 20, tw: .35, s: seed + j * 3, d: 60, r: r * .8, rib: .03, fl: .9 }); }); }
  function curl(x, y, z, h, w, r, seed, turns, lean) { lock(function (t) { var a = seed + t * turns * P * 2, e = w * Math.min(1, t * 2.4) * (1 - .35 * t); return [x + lean * t * t + Math.sin(a) * e, y + h * t, z + Math.cos(a) * e, r * (1 - .72 * t) * Math.min(1, .3 + t * 6)]; }, { n: 110, m: 12, tw: .2, s: seed, d: 26, r: r, rib: .02 }); }
  function pearl(c, x, y, r) { c.save(); c.shadowColor = 'rgba(20,8,4,.55)'; c.shadowBlur = r * .7; c.shadowOffsetX = r * .25; c.shadowOffsetY = r * .4; var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .05, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#fbf3ea'); g.addColorStop(.75, '#d9cbc0'); g.addColorStop(.93, '#a8978f'); g.addColorStop(1, '#c9b8ae'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore(); }
  return { no: no, un: un, dot: dot, sm: sm, strand: strand, lock: lock, rope: rope, curl: curl, pearl: pearl, L: L, HV: HV, L2: L2 };
}
function Q1UPDO(W) {
  var H = Math.round(W * 1.12), k = W / 900, M = Q1MESH(W, H), P = Math.PI, BX = 450, BY = 540, F = Q1FIB(M, k), no = F.no, dot = F.dot, sm = F.sm, strand = F.strand, lock = F.lock, rope = F.rope, curl = F.curl, pearl = F.pearl, L = F.L, HV = F.HV, L2 = F.L2;
  // the head
  function fld(x, y) { var dx = BX - x, dy = BY - y, r = Math.hypot(dx, dy); return [Math.atan2(dx, dy) + .10 * Math.sin(r * .011 + 1.2) * (dx > 0 ? 1 : -1) * Math.min(1, Math.abs(dx) / 80), r]; }
  function lobes(x, y) { var f = fld(x, y), a = f[0] * 5.2 + 40; return (no(a, f[1] * .0035 + 5) - .5) * 13 + (no(a * 2.7 + 9, f[1] * .005) - .5) * 5; }
  M.sheet(130, 120, function (u, v) { var th = P * u, ph = P * v, sp = Math.sin(ph), x = 450 - 213 * Math.cos(th) * sp * (1 + .05 * Math.cos(ph)), y = 346 - 240 * Math.cos(ph), z = 226 * Math.sin(th) * sp, e = lobes(x, y) * Math.sin(th) * sp; return [x * k, (y - e * .15) * k, (z + e) * k]; }, function (u, v, n, p) {
    var x = p[0] / k, y = p[1] / k, f = fld(x, y), d = [BX - x + 26 * Math.sin(f[1] * .016 + f[0] * 4), BY - y, 0]; d[2] = -(n[0] * d[0] + n[1] * d[1]) / Math.max(.25, n[2]); var c = strand(n, d, f[0] * 100 + 700, f[1] * .010, 1.35, 1 - .55 * sm(215, 120, f[1])); return c;
  });
  // the knot
  M.sheet(60, 60, function (u, v) { var th = P * u, ph = P * v, sp = Math.sin(ph); return [(BX - 150 * Math.cos(th) * sp) * k, (BY - 118 * Math.cos(ph)) * k, (120 + 92 * Math.sin(th) * sp) * k]; }, function (u, v, n, p) { var x = p[0] / k - BX, y = p[1] / k - BY; return strand(n, [-y, x, 0], Math.hypot(x, y) * .9, Math.atan2(y, x) * 3, .8, .55); });
  lock(function (t) { var a = -2.5 + t * P * 2 * 1.95, R = 112 * Math.pow(1 - t, .86) + 9; return [BX + Math.cos(a) * R * 1.12, BY + Math.sin(a) * R * .86, 176 + 66 * t + 10 * Math.sin(a * 1.5), 52 * (1 - .44 * t) * Math.min(1, .25 + t * 7) * (1 - .5 * sm(.93, 1, t))]; }, { n: 190, m: 34, tw: .22, s: 2, d: 130, r: 46, rib: .05, fl: .86 });
  lock(function (t) { var a = 2.3 - t * 3.3; return [BX + 14 + Math.cos(a) * 128, BY + 16 + Math.sin(a) * 96, 196 + 26 * Math.sin(P * t), 33 * Math.pow(Math.sin(P * (t * .92 + .04)), .5)]; }, { n: 90, m: 26, tw: -.3, s: 5, d: 90, r: 32 });
  rope([[243, 306, 66], [250, 432, 168], [352, 446, 238], [572, 474, 214]], 30, 2.9, .4);
  rope([[657, 312, 66], [654, 430, 160], [612, 462, 222], [566, 566, 206]], 28, 2.3, 2.2);
  // loose curls
  curl(262, 420, 74, 330, 15, 8.5, 1, 2.6, -26); curl(272, 440, 88, 250, 12, 5, 2.4, 2.2, 6); curl(642, 420, 74, 300, 15, 8, 4, 2.4, 26); curl(634, 446, 84, 214, 11, 4.6, 5.2, 1.9, -4); curl(404, 640, 128, 96, 7, 3.2, 3, 1.3, -14); curl(512, 640, 128, 120, 8, 3.4, 1.7, 1.5, 16);
  // neck, shoulders, dress
  var HW = [[470, 104], [560, 98], [620, 92], [660, 98], [700, 116], [735, 146], [765, 190], [790, 238], [815, 286], [842, 322], [875, 344], [930, 358], [1020, 368]]; function hw(y) { var i = 1; while (i < HW.length - 2 && y > HW[i + 1][0]) i++; var a = HW[i - 1], b = HW[i], c = HW[i + 1], d = HW[Math.min(HW.length - 1, i + 2)], h = c[0] - b[0], t = Math.max(0, Math.min(1, (y - b[0]) / h)), m = (c[1] - a[1]) / (c[0] - a[0]) * h, n = (d[1] - b[1]) / (d[0] - b[0]) * h, q = t * t, w = q * t; return y < b[0] ? a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]) : b[1] * (2 * w - 3 * q + 1) + m * (w - 2 * q + t) + c[1] * (3 * q - 2 * w) + n * (w - q); }
  function vee(x) { var a = Math.abs(x - 450) / 270; return 978 - 112 * Math.pow(Math.min(1.25, a), 1.7); }
  M.sheet(120, 110, function (u, v) { var y = 470 + v * 545, w = hw(y), a = P * u, x = -Math.cos(a), d = 78 + 34 * sm(690, 860, y), z = d * Math.pow(Math.sin(a), .85) - 12, X0 = 450 + x * w, q = X0 - 450; z -= 8 * Math.exp(-Math.pow(q / 26, 2)) * sm(700, 850, y) * (1 - .5 * sm(900, 1010, y)); z += 13 * Math.exp(-Math.pow((Math.abs(q) - 142) / 70, 2) - Math.pow((y - 916) / 84, 2)); z -= 4 * Math.exp(-Math.pow(q / 22, 2)) * sm(740, 600, y); z += 7 * Math.exp(-Math.pow((Math.abs(q) - 62) / 34, 2)) * sm(620, 700, y) * sm(860, 760, y); return [X0 * k, y * k, z * k]; }, function (u, v, n, p) {
    var x = p[0] / k, y = p[1] / k, d = Math.max(0, (dot(n, L) + .35) / 1.35), e = Math.max(0, dot(n, L2)), g = no(x * .9, y * .9) - .5, s = Math.pow(Math.max(0, dot(n, HV)), 16), ao = 1 - .50 * sm(150, 10, Math.hypot((x - BX) * .8, y - 640)) - .18 * sm(760, 640, y), c = vee(x) + 5 * Math.abs(Math.sin(x * .11));
    if (y > c) { var fo = no(x * .035, y * .006 + 4) - .5; return [Math.min(255, (.38 + .72 * d + .10 * e + fo * .10) * 158 * (y - c < 14 ? .93 + .10 * Math.sin(x * .62) * Math.sin(y * .7) : 1)), s * 60, 128, 250]; }
    return [Math.min(255, (.34 + .68 * Math.pow(d, 1.1) + .16 * e + g * .03) * ao * 158), s * 46 * ao, 128 + g * 26, 252];
  });
  M.shade(Math.round(9 * k), .022 / k); M.shade(Math.round(30 * k), .0042 / k);
  var src = M.canvas().getContext('2d').getImageData(0, 0, W, H).data;
  function veil(c, back) { var n = 150, i, top = 446, bot = 1010, s = 7; function X0(u, t) { return BX + (u - .5) * (118 + 580 * Math.pow(t, .56)) + 9 * Math.sin(u * 24 + t * 2.4) * t; } function f(u) { return Math.sin(u * 40) * .5 + Math.sin(u * 23 + 1.3) * .35 + Math.sin(u * 71 + .5) * .22; } c.save(); for (i = 0; i < n; i++) { var u = i / n, v = (i + 1) / n, d = f(v) - f(u - .004), a = .10 + .23 * Math.pow(Math.abs(Math.cos(u * 40) * .6 + Math.cos(u * 71) * .4), 2) + .05 * d, g = c.createLinearGradient(0, top * k, 0, bot * k); g.addColorStop(0, 'rgba(255,255,255,' + Math.min(.85, a + .30) + ')'); g.addColorStop(.25, 'rgba(255,255,255,' + (a + .07) + ')'); g.addColorStop(1, 'rgba(255,255,255,' + (a + .02) + ')'); c.fillStyle = g; c.beginPath(); for (s = 0; s <= 14; s++) { var t = s / 14; c.lineTo(X0(u, t) * k, (top + (bot - top) * t + 16 * Math.pow(Math.abs(u - .5) * 2, 2)) * k); } for (s = 14; s >= 0; s--) { t = s / 14; c.lineTo(X0(v, t) * k + .4, (top + (bot - top) * t + 16 * Math.pow(Math.abs(v - .5) * 2, 2)) * k); } c.fill(); } c.restore(); for (i = 0; i < 17; i++) { u = i / 16; pearl(c, X0(u, 0) * k, (top - 2 + 16 * Math.pow(Math.abs(u - .5) * 2, 2)) * k, (i % 2 ? 5.4 : 7.4) * k); } }
  function wisps(c, h, s) { var sd = 77, i; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } r(); c.save(); c.lineCap = 'round'; for (i = 0; i < 90; i++) { var top = i < 62, a = top ? -P * (.04 + .92 * r()) : P * 2 * r(), cx = top ? 450 : BX, cy = top ? 344 : BY, rx = top ? 207 : 158, ry = top ? 233 : 122, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry, d = (Math.cos(a) > 0 ? 1 : -1), l = (top ? 60 : 34) * (.5 + r()), o = (4 + 9 * r()) * (top ? 1 : 1.3), b = a + d * l / rx, m = a + d * l / rx * .5, z = .25 + .35 * r(), q = r(); c.strokeStyle = 'rgba(' + [0, 1, 2].map(function (j) { return Math.min(255, Math.round(h[j] * (.7 + q * .6) + s[j] * q * .18)); }).join() + ',' + z + ')'; c.lineWidth = (.7 + .7 * r()) * k; c.beginPath(); c.moveTo((x - Math.cos(a) * 6) * k, (y - Math.sin(a) * 6) * k); c.quadraticCurveTo((cx + Math.cos(m) * (rx + o)) * k, (cy + Math.sin(m) * (ry + o)) * k, (cx + Math.cos(b) * (rx + o * (r() < .5 ? .2 : 1.5))) * k, (cy + Math.sin(b) * (ry + o * .6)) * k); c.stroke(); } c.restore(); }
  return { w: W, h: H, paint: function (cv, o) {
    cv.width = W; cv.height = H; var c = cv.getContext('2d'), im = c.createImageData(W, H), p = im.data, h = o.hair, s = o.shine, sk = o.skin || [226, 172, 142], i;
    for (i = 0; i < p.length; i += 4) { var m = src[i + 3]; if (!m) continue; var d = src[i] / 150, q = src[i + 1] / 190, t = (src[i + 2] - 128) / 150; if (m > 253) { var w = Math.pow(Math.min(1.5, d), 1.04); p[i] = h[0] * w * (1.02 + t * .2) + s[0] * q; p[i + 1] = h[1] * w + s[1] * q; p[i + 2] = h[2] * w * (.98 - t * .2) + s[2] * q; } else if (m > 251) { var r = (1 - Math.min(1, d)); p[i] = sk[0] * d * 1.0 * (1 + r * .28) + q * 220; p[i + 1] = sk[1] * d * (1 - r * .06) + q * 200; p[i + 2] = sk[2] * d * (1 - r * .14) + q * 180; } else { p[i] = 246 * d + q * 160; p[i + 1] = 240 * d + q * 160; p[i + 2] = 232 * d * 1.01 + q * 160; } p[i + 3] = 255; }
    c.putImageData(im, 0, 0); wisps(c, h, s);
    if (o.wear === 'veil') veil(c);
    if (o.wear === 'pearls') [[352, 478, 9], [396, 462, 7], [440, 470, 10], [486, 474, 7], [530, 482, 9], [574, 512, 7], [330, 520, 7], [338, 566, 9], [372, 606, 7], [416, 628, 9], [466, 636, 7], [516, 626, 9], [560, 598, 7], [584, 556, 9], [402, 520, 7], [452, 508, 8], [500, 530, 7], [490, 578, 8], [436, 586, 7], [398, 560, 8], [452, 548, 10], [296, 446, 6], [618, 450, 6]].forEach(function (a) { pearl(c, a[0] * k, a[1] * k, a[2] * k); });
    if (o.wear === 'flowers' && o.flowers) { var put = function (e, x, y, r) { c.save(); c.shadowColor = 'rgba(24,8,4,.5)'; c.shadowBlur = 12 * k; c.shadowOffsetX = 3 * k; c.shadowOffsetY = 6 * k; c.drawImage(e, (x - r) * k, (y - r) * k, r * 2 * k, r * 2 * k); c.restore(); }; (typeof o.flowers === 'function' ? o.flowers() : o.flowers || []).forEach(function (f) { put(f[0], f[1], f[2], f[3]); }); }
    return cv;
  } };
}
function Q1LOCK(cv, kind, o) {
  var W = cv.width, H = cv.height, k = W / 300, M = Q1MESH(W, H), F = Q1FIB(M, k), i, P = Math.PI, sm = F.sm;
  if (kind === 'cut') M.sheet(120, 90, function (u, v) { var q = u * 2 - 1, e = 326 - 34 * u + 2.5 * F.no(u * 120, 3), y = -12 + (e + 12) * v, w = 80 + 26 * v * v - 22 * Math.pow(v, 7); return [(144 + q * w + 15 * Math.sin(v * 3.4 + .3)) * k, y * k, (30 + 46 * Math.sqrt(Math.max(0, 1 - q * q)) + 5.5 * Math.sin(u * 17 + v * 1.6) + 3.4 * Math.sin(u * 41 + 2 - v * 2.2) - 16 * Math.pow(v, 5)) * k]; }, function (u, v, n) { return F.strand(n, [(u - .5) * .16 * v + .10 * Math.cos(v * 3.4 + .3), 1, -.62 * (v - .30) - .10 * Math.sin(u * 9)], u * 118 + 300, v * 1.3, 2.1, 1 - .22 * sm(.90, 1, v)); });
  if (kind === 'color') for (i = 0; i < 8; i++) (function (i) { F.lock(function (t) { var a = t * 8.6 + i * .16; return [88 + i * 17 + 20 * Math.sin(a) * sm(0, .3, t) - 8 * t, -12 + (338 + 14 * Math.sin(i * 2.3)) * t, 30 + 16 * Math.cos(a) + 12 * Math.sin(i * 1.9), 17 * (1 - .97 * Math.pow(t, 3.6))]; }, { n: 90, m: 20, s: i * 2 + 4, d: 44, r: 15, tw: .08, rib: .04 }); })(i);
  if (kind === 'style') [[92, 0, 330], [154, 1.9, 356], [214, 3.6, 316]].forEach(function (a, j) { F.lock(function (t) { var b = a[1] + t * P * 2 * 3.1, w = 24 * sm(0, .22, t) * (1 - .35 * t); return [a[0] + Math.sin(b) * w, -12 + a[2] * t, 40 + Math.cos(b) * w + j * 4, 25 * (1 - .97 * Math.pow(t, 2.9))]; }, { n: 170, m: 22, s: j * 5 + 2, d: 64, r: 22, tw: .1, rib: .05, fl: .55 }); });
  if (kind === 'wed') [0, 1, 2].forEach(function (j) { F.lock(function (t) { var b = t * P * 2 * 2.35 + j * P * 2 / 3, w = 36 * (1 - .52 * t); return [150 + Math.sin(b) * w, -14 + 346 * t, 40 + Math.sin(b * 2) * 17 * (1 - .4 * t), 28 * (1 - .52 * t) * (1 - .8 * sm(.93, 1, t))]; }, { n: 170, m: 24, s: j * 4 + 3, d: 74, r: 24, tw: .16, rib: .05, fl: .8 }); });
  M.shade(Math.round(7 * k), .035 / k);
  var c = cv.getContext('2d'), im = M.canvas().getContext('2d').getImageData(0, 0, W, H), p = im.data, a = o.hair, b = o.tip || a, s = o.shine; for (i = 0; i < p.length; i += 4) if (p[i + 3]) { var y = (i / 4 / W | 0) / k, x = (i / 4 % W) / k, d = p[i] / 150, q = p[i + 1] / 190, t = (p[i + 2] - 128) / 150, m = o.tip ? sm(70, 250, y + t * 170 + 14 * Math.sin(x * .21)) : 0, w = Math.pow(d, 1.04); p[i] = (a[0] + (b[0] - a[0]) * m) * w + s[0] * q; p[i + 1] = (a[1] + (b[1] - a[1]) * m) * w + s[1] * q; p[i + 2] = (a[2] + (b[2] - a[2]) * m) * w + s[2] * q; } c.putImageData(im, 0, 0);
  if (kind === 'wed') [[150, 60, 7], [128, 112, 6], [170, 118, 5], [150, 168, 7], [133, 222, 5.5], [160, 236, 5], [148, 284, 6]].forEach(function (a) { F.pearl(c, a[0] * k, a[1] * k, a[2] * k); }); return cv;
}

var D={"c":[["Black",[44,30,28],[204,198,210]],["Brown",[108,62,40],[255,206,160]],["Copper",[172,84,42],[255,206,150]],["Blonde",[208,152,94],[255,232,190]],["Silver",[150,150,156],[255,255,255]]],"w":[["pearls","Pearls"],["flowers","Flowers"],["veil","Veil"],["none","Just hair"]],"say":{"pearls":"An updo with pearls. My hair is %.","flowers":"An updo with flowers. My hair is %.","veil":"An updo with a veil. My hair is %.","none":"An updo with nothing in it. My hair is %."}},st={w:1,c:1},$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
Q1ROSE.C.ivory=[[246,228,204],[255,250,240],[255,255,255],[196,168,134]];Q1ROSE.C.blush=[[236,160,146],[255,222,212],[255,246,242],[176,94,84]];
var fl;function flowers(){if(fl)return fl;fl=[];function a(e,x,y,z){fl.push([e,x,y,z])}function r(l,z,i,q){var o=Q1ROSE(z*2.4,l,q||.2,i,i),c=document.createElement('canvas'),g;c.width=o.width;c.height=o.height;g=c.getContext('2d');g.drawImage(o,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=l==='ivory'?'rgba(255,240,214,.40)':'rgba(255,214,200,.26)';g.fillRect(0,0,c.width,c.height);return c}function f(n,c,z,i){return Q1FL(z*2.4,n,c,{seed:i,tilt:.18,dir:i})}
function leaf(z,an){var c=document.createElement('canvas');c.width=c.height=z*2.4;var g=c.getContext('2d'),q=z*1.2;g.translate(q,q);g.rotate(an);var h=g.createLinearGradient(0,-q*.4,0,q*.4);h.addColorStop(0,'#9db68c');h.addColorStop(.5,'#6f8f63');h.addColorStop(1,'#4c6b47');g.fillStyle=h;g.beginPath();g.moveTo(-q*.95,0);g.quadraticCurveTo(-q*.1,-q*.62,q*.95,0);g.quadraticCurveTo(-q*.1,q*.62,-q*.95,0);g.fill();g.strokeStyle='rgba(235,245,220,.55)';g.lineWidth=z*.05;g.beginPath();g.moveTo(-q*.9,0);g.lineTo(q*.85,0);g.stroke();return c}
[[262,548,34,2.0],[284,430,32,3.9],[352,398,32,4.4],[446,384,32,5.0],[536,396,32,5.5],[606,440,32,6.0],[250,486,30,2.9],[628,500,30,.6]].forEach(function(q){a(leaf(q[2],q[3]),q[0],q[1],q[2])});
a(f('floret','white',26,1),256,524,26);a(f('floret','white',26,2),322,414,24);a(f('floret','white',26,3),600,494,26);a(f('floret','white',26,5),398,406,24);a(f('floret','white',26,7),478,400,24);a(f('cosmos','white',36,4),286,476,42);a(f('daisy','white',30,6),572,446,36);a(r('ivory',46,3),354,450,56);a(r('ivory',44,8),506,440,52);a(r('blush',54,5),432,436,66);a(f('floret','white',26,9),470,494,22);a(f('floret','white',26,11),396,498,20);return fl}
var cv=$('.q1hdn-u canvas'),Up=Q1UPDO(1080),jobs=[];function draw(){var c=D.c[st.c];Up.paint(cv,{hair:c[1],shine:c[2],wear:D.w[st.w][0],flowers:flowers})}draw();
function group(q,k){$$(q+' button').forEach(function(e,i,l){e.addEventListener('click',function(){l.forEach(function(o){o.setAttribute('aria-pressed',o===e)});st[k]=i;draw()})})}group('.q1hdn-w','w');group('.q1hdn-k','c');
$('.q1hdn-c .btn').addEventListener('click',function(){var f=$('form.rq'),t=$('textarea',f),s=$$('select',f)[0],v=D.say[D.w[st.w][0]].replace('%',D.c[st.c][0].toLowerCase());if(t&&(!t.value||t.dataset.auto===t.value)){t.value=v;t.dataset.auto=v}if(s)[].forEach.call(s.options,function(o){if(/wedding/i.test(o.text))s.value=o.value||o.text})});
var L={cut:{hair:[104,60,38],shine:[255,206,160]},color:{hair:[84,48,34],tip:[222,150,92],shine:[255,216,172]},style:{hair:[44,28,26],shine:[206,200,212]},wed:{hair:[206,150,92],shine:[255,232,190]}},q=$$('.q1hdn-l canvas');(function n(){var c=q.shift();if(!c)return;setTimeout(function(){c.width=540;c.height=720;Q1LOCK(c,c.dataset.k,L[c.dataset.k]);n()},60)})();
try{var day=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'America/New_York'}).format(new Date()).toLowerCase(),t=$('.q1hdn-n [data-d='+day+']');if(t)t.className='t'}catch(e){}
})();
