window.HOURS = [[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]],[["08:00","21:00"]]];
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

var Q1SPR={};function Q1SP(px, f, col, tilt, dir, seed) { px = Math.ceil(px / 12) * 12; var sec = Math.round(((dir % 6.2832) + 6.2832) % 6.2832 / 6.2832 * 6) % 6, t = tilt < .2 ? .12 : tilt < .6 ? .42 : .72, k = [px, f, col, t, t < .2 ? 0 : sec, seed].join(); if (!Q1SPR[k]) { var d = sec / 6 * 6.2832; Q1SPR[k] = f === 'rose' ? Q1ROSE(px, col, t, seed, t < .2 ? 0 : d) : Q1FL(px, f, col, { tilt: t, seed: seed, dir: t < .2 ? 0 : d }); } return Q1SPR[k]; }
function Q1LEAF(c, x, y, a, l, w, g) { // one leaf, foot at x,y, pointing along a
  c.save(); c.translate(x, y); c.rotate(a); var A = g === 'silver' ? ['#5f8a78', '#a9c6b6', '#7ea492'] : ['#1f4d24', '#4f8a3e', '#2f6a30'];
  c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .25, -w, l * .7, -w * .9, l, 0); c.lineTo(0, 0); c.fillStyle = A[1]; c.fill(); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * .25, w, l * .7, w * .9, l, 0); c.lineTo(0, 0); c.fillStyle = A[0]; c.fill();
  c.strokeStyle = A[1]; c.lineWidth = Math.max(.5, w * .05); c.beginPath(); for (var i = 1; i < 6; i++) { c.moveTo(l * i * .15, 0); c.quadraticCurveTo(l * (i * .15 + .06), w * .3, l * (i * .15 + .13), w * .56 * Math.sin(i * .5 + .5)); } c.stroke(); c.strokeStyle = g === 'silver' ? '#d5e6dc' : '#8ab56c'; c.lineWidth = Math.max(.6, w * .07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * .96, 0); c.stroke(); c.restore();
}
function Q1BOUGH(c, x, y, a, l, g, k) { // a branch of leaves, eucalyptus when silver
  var n = g === 'silver' ? 8 : 6, i, e = [x + Math.cos(a) * l, y + Math.sin(a) * l]; c.strokeStyle = g === 'silver' ? '#7d8f74' : '#3e6a2c'; c.lineWidth = l * .02; c.beginPath(); c.moveTo(x, y); c.lineTo(e[0], e[1]); c.stroke();
  for (i = 1; i <= n; i++) { var t = i / n, px = x + (e[0] - x) * t, py = y + (e[1] - y) * t, s = l * (g === 'silver' ? .20 : .34) * (1.15 - .55 * t) * (k || 1); Q1LEAF(c, px, py, a - .95 + .35 * t, s, s * (g === 'silver' ? .62 : .36), g); Q1LEAF(c, px, py, a + .95 - .35 * t, s, s * (g === 'silver' ? .62 : .36), g); } Q1LEAF(c, e[0], e[1], a, l * .2 * (k || 1), l * .08, g);
}
function Q1HEAD(c, f, col, x, y, d, tilt, dir, seed) { var im = Q1SP(Math.min(300, d), f, col, tilt, dir, seed); c.save(); c.shadowColor = 'rgba(14,20,8,.5)'; c.shadowBlur = d * .09; c.shadowOffsetY = d * .045; c.drawImage(im, x - d / 2, y - d / 2, d, d); c.restore(); }
function Q1BREATH(c, pts, d, sd) { function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } pts.forEach(function (p) { for (var i = 0; i < 26; i++) { var a = r() * 6.28, q = Math.sqrt(r()) * d, x = p[0] + Math.cos(a) * q, y = p[1] + Math.sin(a) * q, z = d * (.05 + r() * .05); c.strokeStyle = 'rgba(120,150,98,.6)'; c.lineWidth = d * .012; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(x, y); c.stroke(); c.fillStyle = 'rgba(90,104,78,.4)'; c.beginPath(); c.arc(x + z * .3, y + z * .5, z, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, z, 0, 7); c.fill(); } }); }
function Q1VASE(cv, o) {
  var W = cv.width, H = cv.height, c = cv.getContext('2d'), k = W / 332, cx = W / 2, i, sd = 11 + (o.s || 0), base = H - 20 * k, v = o.v, vw = (v === 'tall' ? 74 : v === 'wrap' ? 60 : 108) * k, vh = (v === 'tall' ? 118 : v === 'wrap' ? 130 : 88) * k, top = base - vh, dy = top - (v === 'tall' ? 62 : v === 'wrap' ? 52 : 56) * k, rx = (v === 'tall' ? 106 : v === 'wrap' ? 98 : 114) * k, ry = (v === 'tall' ? 92 : v === 'wrap' ? 84 : 86) * k;
  function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } r();
  c.clearRect(0, 0, W, H); var g = c.createRadialGradient(cx, base, 2, cx, base, vw * 1.3); g.addColorStop(0, 'rgba(30,30,10,.42)'); g.addColorStop(1, 'rgba(30,30,10,0)'); c.save(); c.translate(0, base * .86); c.scale(1, .14); c.fillStyle = g; c.fillRect(0, base * .2, W, base * 2); c.restore();
  if (v === 'wrap') { // paper round the stems, behind the flowers
    var Q = o.p || ['#b79ad2', '#d9c6ec', '#f1e8fa']; [[-1, 0], [1, 1], [-.5, 1], [.5, 2], [0, 2]].forEach(function (q, j) { c.fillStyle = Q[q[1]]; c.beginPath(); c.moveTo(cx - 14 * k, base - 16 * k); c.lineTo(cx + (q[0] * 84 - 64) * k, dy - (20 + 42 * (1 - Math.abs(q[0]))) * k); c.lineTo(cx + q[0] * 100 * k, dy - (62 + 44 * (1 - Math.abs(q[0]))) * k); c.lineTo(cx + (q[0] * 84 + 64) * k, dy - (14 + 42 * (1 - Math.abs(q[0]))) * k); c.lineTo(cx + 14 * k, base - 16 * k); c.closePath(); c.fill(); });
  }
  var bs = v === 'wrap' ? 5 : 11; for (i = 0; i < bs; i++) { var a = -Math.PI / 2 + (i / (bs - 1) - .5) * (v === 'wrap' ? 1.8 : 3.5), gl = (v === 'tall' ? 138 : 128) * k * (.80 + .22 * Math.cos(a + Math.PI / 2) + .14 * Math.sin(i * 4.3 + (o.s || 0))); Q1BOUGH(c, cx, dy + ry * .52, a, gl, o.g || 'leaf', o.g === 'silver' ? 1.15 : 1); }
  if (v === 'tall' || v === 'cube') { // stems in clear glass
    c.save(); c.beginPath(); if (v === 'tall') { c.moveTo(cx - vw * .5, top); c.bezierCurveTo(cx - vw * .30, top + vh * .5, cx - vw * .36, base - vh * .2, cx - vw * .42, base); c.lineTo(cx + vw * .42, base); c.bezierCurveTo(cx + vw * .36, base - vh * .2, cx + vw * .30, top + vh * .5, cx + vw * .5, top); } else c.rect(cx - vw / 2, top, vw, vh); c.closePath(); c.fillStyle = 'rgba(226,240,236,.75)'; c.fill(); c.clip();
    c.fillStyle = 'rgba(120,170,150,.35)'; c.fillRect(0, top + vh * .22, W, vh); for (i = 0; i < 13; i++) { var x0 = cx + (i / 12 - .5) * vw * .8, x1 = cx - (i / 12 - .5) * vw * .7 + (r() - .5) * vw * .2; c.strokeStyle = ['#3f6a30', '#6b9849', '#4f7d38'][i % 3]; c.lineWidth = (3 + r() * 2.4) * k; c.beginPath(); c.moveTo(x0, top - 4 * k); c.quadraticCurveTo(x0 * .4 + x1 * .6, top + vh * .5, x1, base - 5 * k); c.stroke(); }
    g = c.createLinearGradient(cx - vw / 2, 0, cx + vw / 2, 0); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(.12, 'rgba(255,255,255,.10)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(.86, 'rgba(20,50,40,.24)'); g.addColorStop(1, 'rgba(255,255,255,.7)'); c.fillStyle = g; c.fillRect(0, top, W, vh); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(cx - vw * .33, top + vh * .1, vw * .06, vh * .7); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(0, base - 5 * k, W, 5 * k); c.restore();
  } else if (v === 'leaf') { // a square vase lined with a long green leaf
    g = c.createLinearGradient(cx - vw / 2, 0, cx + vw / 2, 0); g.addColorStop(0, '#0f3a22'); g.addColorStop(.2, '#2c7340'); g.addColorStop(.55, '#1f5c33'); g.addColorStop(1, '#0c2f1b'); c.fillStyle = g; c.fillRect(cx - vw / 2, top, vw, vh); c.strokeStyle = 'rgba(160,210,140,.22)'; c.lineWidth = 1.2 * k; for (i = 1; i < 9; i++) { c.beginPath(); c.moveTo(cx - vw / 2, top + vh * i / 9); c.quadraticCurveTo(cx, top + vh * i / 9 - 7 * k, cx + vw / 2, top + vh * i / 9 + 2 * k); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(cx - vw * .43, top + 4 * k, 5 * k, vh - 12 * k); c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(cx - vw / 2, base - 5 * k, vw, 5 * k); c.strokeStyle = 'rgba(255,255,255,.45)'; c.strokeRect(cx - vw / 2, top, vw, vh);
  }
  var seq = []; o.f.forEach(function (f, j) { for (var q = 0; q < f[2]; q++) seq.push([(q + .5) / f[2] + j * .013, f]); }); seq.sort(function (a, b) { return a[0] - b[0]; }); var n = seq.length, P = seq.map(function (s, i) { var q = Math.sqrt((i + .4) / n), a = i * 2.39996 + 1 + (o.s || 0), X = Math.cos(a) * q * rx, Y = Math.sin(a) * q * ry; if (Y > 0) Y *= .72; return { x: cx + X, y: dy + Y, q: q, a: a, f: s[1], i: i }; });
  if (o.b) Q1BREATH(c, P.filter(function (p) { return p.q > .45; }).map(function (p) { return [cx + (p.x - cx) * 1.12 + 8 * k, dy + (p.y - dy) * 1.12]; }), 26 * k, 5);
  P.sort(function (a, b) { return b.q - a.q; }).forEach(function (p) { Q1HEAD(c, p.f[0], p.f[1], p.x, p.y, p.f[3] * 1.18 * k * (1 - .06 * p.q), p.q < .4 ? .1 : p.q < .75 ? .42 : .7, p.a + Math.PI / 2, 1 + p.i % 3); });
  if (v === 'wrap') { g = c.createLinearGradient(cx - 60 * k, 0, cx + 60 * k, 0); g.addColorStop(0, Q[1]); g.addColorStop(.4, Q[2]); g.addColorStop(1, Q[0]); c.fillStyle = g; c.beginPath(); c.moveTo(cx - 86 * k, dy + ry * .34); c.quadraticCurveTo(cx - 20 * k, dy + ry * 1.02, cx + 8 * k, dy + ry * 1.0); c.quadraticCurveTo(cx + 40 * k, dy + ry * .9, cx + 88 * k, dy + ry * .3); c.lineTo(cx + 15 * k, base - 34 * k); c.lineTo(cx + 24 * k, base); c.lineTo(cx - 24 * k, base); c.lineTo(cx - 15 * k, base - 34 * k); c.closePath(); c.fill(); c.fillStyle = 'rgba(0,0,0,.08)'; c.beginPath(); c.moveTo(cx + 8 * k, dy + ry); c.lineTo(cx + 88 * k, dy + ry * .3); c.lineTo(cx + 15 * k, base - 34 * k); c.closePath(); c.fill(); c.fillStyle = o.rb || '#7d4fa8'; c.fillRect(cx - 17 * k, base - 42 * k, 34 * k, 12 * k); [-1, 1].forEach(function (q) { c.beginPath(); c.moveTo(cx, base - 36 * k); c.bezierCurveTo(cx + q * 20 * k, base - 62 * k, cx + q * 46 * k, base - 50 * k, cx + q * 38 * k, base - 34 * k); c.bezierCurveTo(cx + q * 32 * k, base - 24 * k, cx + q * 12 * k, base - 28 * k, cx, base - 36 * k); c.fill(); c.beginPath(); c.moveTo(cx, base - 36 * k); c.lineTo(cx + q * 26 * k, base - 4 * k); c.lineTo(cx + q * 12 * k, base - 8 * k); c.closePath(); c.fill(); }); }
}
function Q1PIECE(cv, kind, C) {
  var W = cv.width, c = cv.getContext('2d'), k = W / 400, i, pts = [], cx = 200, cy = 176, leaf = [];
  c.clearRect(0, 0, W, W); c.save(); c.scale(k, k); function stick(x1, y1, x2, y2, w) { var g = c.createLinearGradient(x1 - w, 0, x1 + w, 0); g.addColorStop(0, '#7a5a38'); g.addColorStop(.5, '#c9a67c'); g.addColorStop(1, '#6d5034'); c.strokeStyle = g; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  function sh(x, y, r) { var g = c.createRadialGradient(0, 0, 1, 0, 0, r); g.addColorStop(0, 'rgba(40,34,20,.34)'); g.addColorStop(1, 'rgba(40,34,20,0)'); c.save(); c.translate(x, y); c.scale(1, .1); c.fillStyle = g; c.fillRect(-r, -r, r * 2, r * 2); c.restore(); }
  if (kind !== 'basket' && kind !== 'casket') { sh(200, 384, 150); stick(204, 120, 224, 372, 6); stick(196, 60, 104, 384, 8); stick(204, 60, 296, 384, 8); }
  function grid(step, inside) { for (var r = 0, y = 10; y < 392; y += step * .82, r++) for (var x = 6 + (r & 1 ? step / 2 : 0); x < 396; x += step) if (inside(x, y)) pts.push([x + Math.sin(r * 7 + x) * 2, y + Math.cos(x * 3 + r) * 2]); }
  var out = function (x, y) { return Math.atan2(y - cy, x - cx); };
  if (kind === 'heart') { grid(33, function (x, y) { var u = (x - 200) / 124, v = -(y - 180) / 124 + .14, t = u * u + v * v - 1; return t * t * t - u * u * v * v * v < 0; }); }
  if (kind === 'cross') { cy = 170; grid(31, function (x, y) { return (Math.abs(x - 200) < 36 && y > 22 && y < 344) || (Math.abs(y - 126) < 36 && Math.abs(x - 200) < 116); }); }
  if (kind === 'crown') for (var R = 0; R < 3; R++) for (i = 0; i < 22 + R * 5; i++) { var a = i / (22 + R * 5) * 6.2832 + R * .1, q = 84 + R * 27; pts.push([200 + Math.cos(a) * q, 178 + Math.sin(a) * q]); }
  if (kind === 'basket') { sh(200, 372, 130); c.strokeStyle = '#8d6238'; c.lineWidth = 9; c.beginPath(); c.moveTo(106, 262); c.bezierCurveTo(110, 40, 290, 40, 294, 262); c.stroke(); c.strokeStyle = '#c9965c'; c.lineWidth = 3; c.stroke(); cy = 190; for (i = 0; i < 38; i++) { var q3 = Math.sqrt((i + .5) / 38), a3 = i * 2.39996; pts.push([200 + Math.cos(a3) * q3 * 118, 186 + Math.sin(a3) * q3 * (Math.sin(a3) < 0 ? 104 : 60)]); } }
  if (kind === 'casket') { sh(200, 330, 190); cy = 236; var g = c.createLinearGradient(0, 250, 0, 326); g.addColorStop(0, '#8a5a34'); g.addColorStop(.16, '#6a4022'); g.addColorStop(1, '#3f2412'); c.fillStyle = g; c.beginPath(); c.moveTo(22, 262); c.quadraticCurveTo(200, 214, 378, 262); c.lineTo(372, 328); c.lineTo(28, 328); c.closePath(); c.fill(); c.strokeStyle = 'rgba(255,220,170,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(26, 276); c.lineTo(374, 276); c.stroke(); c.strokeStyle = '#d8b36a'; c.lineWidth = 5; c.beginPath(); c.moveTo(70, 300); c.lineTo(330, 300); c.stroke(); for (i = 0; i < 44; i++) { var q4 = Math.sqrt((i + .5) / 44), a4 = i * 2.39996; pts.push([200 + Math.cos(a4) * q4 * 150, 196 + Math.sin(a4) * q4 * (Math.sin(a4) < 0 ? 74 : 60)]); } }
  // greens showing round the edge
  var green = function (x, y, a, l) { Q1LEAF(c, x, y, a, l, l * .30, 'leaf'); };
  if (kind === 'casket') for (i = 0; i < 20; i++) { a = i / 20 * 6.2832; Q1BOUGH(c, 200 + Math.cos(a) * 100, 200 + Math.sin(a) * 34, a, 58 + 40 * Math.abs(Math.cos(a)), 'leaf', 1); }
  else if (kind === 'basket') for (i = 0; i < 17; i++) { a = -Math.PI * 1.08 + i / 16 * Math.PI * 1.16; Q1BOUGH(c, 200 + Math.cos(a) * 50, 200, a, 104, 'leaf', 1); }
  else { var edge = pts.filter(function (p) { var n = 0; pts.forEach(function (q) { if (q !== p && Math.hypot(q[0] - p[0], q[1] - p[1]) < 40) n++; }); return n < 6; }); edge.forEach(function (p) { var mx = 0, my = 0; pts.forEach(function (q) { var d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (q !== p && d < 60) { mx += q[0] - p[0]; my += q[1] - p[1]; } }); var a = Math.atan2(-my, -mx); green(p[0], p[1], a - .5, 40); green(p[0], p[1], a + .5, 40); green(p[0], p[1], a, 42); }); }
  if (kind === 'crown') pts.forEach(function (p, i) { if (i % 2) green(p[0], p[1], out(p[0], p[1]) + 3.14, 38); });
  var big = kind === 'heart' ? 60 : kind === 'cross' ? 56 : kind === 'crown' ? 52 : 62; pts.sort(function (a, b) { return Math.hypot(b[0] - cx, b[1] - cy) - Math.hypot(a[0] - cx, a[1] - cy); });
  pts.forEach(function (p, i) { var z = C[i % C.length], far = Math.hypot(p[0] - cx, p[1] - cy) / 140, a = out(p[0], p[1]); c.save(); c.scale(1 / k, 1 / k); Q1HEAD(c, z[0], z[1], p[0] * k, p[1] * k, big * k * (z[2] || 1), kind === 'basket' || kind === 'casket' ? (far < .4 ? .1 : far < .75 ? .42 : .7) : .12, a + Math.PI / 2, 1 + i % 3); c.restore(); });
  if (kind === 'basket') { g = c.createLinearGradient(116, 0, 284, 0); g.addColorStop(0, '#7a4f28'); g.addColorStop(.35, '#d2a066'); g.addColorStop(1, '#6d4522'); c.fillStyle = g; c.beginPath(); c.moveTo(108, 254); c.quadraticCurveTo(200, 276, 292, 254); c.lineTo(266, 366); c.quadraticCurveTo(200, 382, 134, 366); c.closePath(); c.fill(); c.save(); c.clip(); for (var ry = 0; ry < 9; ry++) for (i = 0; i < 13; i++) { c.fillStyle = (i + ry) % 2 ? 'rgba(60,30,8,.34)' : 'rgba(255,226,170,.22)'; c.fillRect(104 + i * 15.4, 256 + ry * 13.6 + 6 * Math.sin(i / 12 * 3.14), 14.4, 12); } c.restore(); c.strokeStyle = '#a87643'; c.lineWidth = 8; c.beginPath(); c.moveTo(106, 256); c.quadraticCurveTo(200, 278, 294, 256); c.stroke(); }
  if (kind === 'heart' || kind === 'crown') { // a satin ribbon
    var by = kind === 'heart' ? 316 : 300; c.fillStyle = '#e9e3da'; [-1, 1].forEach(function (q) { c.beginPath(); c.moveTo(200, by); c.bezierCurveTo(200 + q * 30, by - 38, 200 + q * 72, by - 22, 200 + q * 58, by + 4); c.bezierCurveTo(200 + q * 48, by + 20, 200 + q * 18, by + 12, 200, by); c.fill(); c.beginPath(); c.moveTo(200, by); c.lineTo(200 + q * 34, by + 66); c.lineTo(200 + q * 22, by + 58); c.lineTo(200 + q * 12, by + 68); c.closePath(); c.fill(); }); c.fillStyle = 'rgba(90,76,60,.28)'; [-1, 1].forEach(function (q) { c.beginPath(); c.moveTo(200, by); c.bezierCurveTo(200 + q * 24, by - 14, 200 + q * 50, by - 12, 200 + q * 56, by + 2); c.bezierCurveTo(200 + q * 40, by + 6, 200 + q * 18, by + 8, 200, by); c.fill(); }); c.fillStyle = '#fffdf8'; c.beginPath(); c.ellipse(200, by, 11, 13, 0, 0, 7); c.fill(); }
  c.restore();
}

Q1ROSE.C.lilac=[[112,78,150],[190,156,214],[232,212,244],[48,24,78]];
var R=[{"n":50,"t":"50 red roses with baby’s breath","p":"$160","href":"https://www.guerreroflowers.com/product-page/50-red-long-roses-with-baby-breath","art":{"main":"red","breath":1,"paper":["#7c0f1c","#b51f30","#d8485a","#f7d9dc"]}},{"n":75,"t":"75 white roses with a pink heart","p":"$275","href":"https://www.guerreroflowers.com/product-page/75-white-roses-long-stem-baby-bred-and-pink-heart-91873","art":{"main":"white","heart":["pink",6],"breath":1,"paper":["#d9a48c","#f2c9b6","#ffe6da","#ffffff"]}},{"n":100,"s":"Pink and white","dot":"#f4a3bd","t":"100 pink roses with a white heart","p":"$350","href":"https://www.guerreroflowers.com/product-page/100-pink-roses-long-stem-with-white-heart-51673","art":{"main":"pink","heart":["white",7],"paper":["#d98fa6","#f4bccb","#ffe0e8","#ffffff"]}},{"n":100,"s":"Red","dot":"#c8152b","t":"100 red roses with baby’s breath","p":"$350","href":"https://www.guerreroflowers.com/product-page/100-red-roses-long-stem-and-baby-bred-71903","art":{"main":"red","breath":1,"paper":["#0c0c0e","#1d1c20","#34323a","#f4f0ea"]}},{"n":150,"s":"Pink and red","dot":"#c8152b","t":"150 pink and red roses","p":"$450","href":"https://www.guerreroflowers.com/product-page/150-pink-red-roses-long-stem-15628","art":{"main":"red","mix":"pink","paper":["#cbb9b0","#f1e7e0","#ffffff","#c9a9a0"]}},{"n":150,"s":"White and pink","dot":"#fbeff0","t":"150 white and pink roses with baby’s breath","p":"$500","href":"https://www.guerreroflowers.com/product-page/150-white-and-pink-roses-long-stem-and-baby-bred-01452","art":{"main":"white","mix":"pink","breath":1,"paper":["#d98fa6","#f4bccb","#ffe0e8","#ffffff"]}},{"n":200,"t":"200 red roses with a white heart","p":"$700","href":"https://www.guerreroflowers.com/product-page/200-red-roses-long-stem-with-white-heart-29301","art":{"main":"red","heart":["white",9],"paper":["#0c0c0e","#1d1c20","#34323a","#c9b27a"]}}],ES={"Skip to content":"Ir al contenido","Vases":"Floreros","Funeral flowers":"Flores para funeral","Occasions":"Ocasiones","Visit":"Visítenos","Call":"Llamar","Directions":"Cómo llegar","Hours":"Horario","Roses by the hundred on Broadway":"Rosas por cientos en Broadway","Florist in Washington Heights. Vases from $65, funeral flowers and free delivery.":"Floristería en Washington Heights. Floreros desde $65, flores para funeral y entrega gratis.","See the vases":"Ver los floreros","How many roses?":"¿Cuántas rosas?","See it in our store":"Verlo en nuestra tienda","Pink and white":"Rosa y blanco","Red":"Rojo","Pink and red":"Rosa y rojo","White and pink":"Blanco y rosa","50 red roses with baby’s breath":"50 rosas rojas con nube","75 white roses with a pink heart":"75 rosas blancas con un corazón rosa","100 pink roses with a white heart":"100 rosas rosadas con un corazón blanco","100 red roses with baby’s breath":"100 rosas rojas con nube","150 pink and red roses":"150 rosas rosadas y rojas","150 white and pink roses with baby’s breath":"150 rosas blancas y rosadas con nube","200 red roses with a white heart":"200 rosas rojas con un corazón blanco","See our Valentine’s flowers":"Ver nuestras flores de San Valentín","Pick your colors":"Elija sus colores","Tap an arrangement to see its photo and order it in our store.":"Toque un arreglo para ver su foto y pedirlo en nuestra tienda.","All":"Todos","Pink":"Rosa","White":"Blanco","Purple":"Morado","Orange":"Naranja","Blue":"Azul","Show all 16":"Ver los 16","Colorful arrangement in a vase":"Arreglo de colores en florero","Red and pink roses in a vase":"Rosas rojas y rosadas en florero","All white arrangement":"Arreglo todo blanco","Hot pink roses with eucalyptus":"Rosas fucsia con eucalipto","Blue and white arrangement":"Arreglo azul y blanco","Purple rose bouquet":"Ramo de rosas moradas","Orange and purple arrangement":"Arreglo naranja y morado","Pink table arrangement":"Arreglo de mesa rosado","Red and white roses in a vase":"Rosas rojas y blancas en florero","Purple and white table arrangement":"Arreglo de mesa morado y blanco","Bouquet arrangement":"Arreglo en ramo","Hot pink roses in a vase":"Rosas fucsia en florero","White and pink roses in a vase":"Rosas blancas y rosadas en florero","Red and white arrangement":"Arreglo rojo y blanco","Purple and pink in a vase":"Morado y rosa en florero","Pink flowers in a vase":"Flores rosadas en florero","Funeral arrangements are our specialty. Call us with the name of the funeral home, the day and the colors the family would like.":"Los arreglos para funeral son nuestra especialidad. Llámenos con el nombre de la funeraria, el día y los colores que quiere la familia.","Crowns":"Coronas","Crosses":"Cruces","Hearts":"Corazones","Baskets":"Canastas","Casket flowers":"Flores para el ataúd","Call about funeral flowers":"Llame por flores para funeral","And for the good days":"Y para los días felices","Weddings":"Bodas","Pieces from $20 to $250":"Piezas de $20 a $250","Birthdays":"Cumpleaños","Anniversaries":"Aniversarios","Love":"Amor","A new baby":"Un bebé recién nacido","Plants":"Plantas","Tell us what you need":"Díganos qué necesita","What is it for?":"¿Para qué es?","A bouquet of roses":"Un ramo de rosas","A vase":"Un florero","A funeral":"Un funeral","A wedding":"Una boda","A birthday":"Un cumpleaños","Something else":"Otra cosa","What day?":"¿Qué día?","About how much, in dollars?":"¿Más o menos cuánto, en dólares?","Which colors?":"¿Qué colores?","Your phone":"Su teléfono","Where does it go, and what should the card say?":"¿A dónde va, y qué debe decir la tarjeta?","Write my email":"Escribir mi correo","Opens your email with this filled in. You press send.":"Abre su correo con todo escrito. Usted lo envía.","Step inside our shop":"Entre a nuestra tienda","A short filmed walkthrough goes here, so people can see the place before they come. It gets filmed in person, at a quiet hour.":"Aquí va un video corto de la tienda, para que la gente la vea antes de venir. Se filma en persona, a una hora tranquila.","On Broadway, every day":"En Broadway, todos los días","Monday to Sunday":"De lunes a domingo","8 AM to 9 PM":"8 a. m. a 9 p. m."},es=false,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},DPR=Math.min(2,window.devicePixelRatio||1);
// the round bouquet
var box=$('.q1gua-b'),cur=-1,made={};
function bouquet(i){if(made[i])return made[i];var c=document.createElement('canvas');c.width=c.height=Math.round(Math.min(1000,box.offsetWidth*Math.max(1.4,DPR)));Q1BUNCH(c,Object.assign({n:R[i].n},R[i].art));return made[i]=c}
function T(s){return es&&ES[s]||s}
function show(i,first){var same=R.map(function(r,k){return r.n===R[i].n?k:-1}).filter(function(k){return k>-1}),k=$('.q1gua-k');
 $$('.q1gua-n button').forEach(function(b){b.setAttribute('aria-pressed',+b.textContent===R[i].n)});
 k.textContent='';if(same.length>1)same.forEach(function(j){var b=document.createElement('button'),s=document.createElement('i');b.type='button';s.style.background=R[j].dot;b.appendChild(s);b.appendChild(document.createTextNode(T(R[j].s)));b.setAttribute('aria-pressed',j===i);b.onclick=function(){show(j);$$('button',k)[same.indexOf(j)].focus()};k.appendChild(b)});
 $('.q1gua-o .t').textContent=T(R[i].t);$('.q1gua-o .p').textContent=R[i].p;$('.q1gua-o a').href=R[i].href;
 if(cur===i)return;cur=i;function draw(){if(cur!==i)return;var n=bouquet(i),o=box.firstElementChild;if(n===o)return;n.className=first?'':'off';box.insertBefore(n,o);if(o){o.className='off';setTimeout(function(){if(o.parentNode&&o!==made[cur])o.remove()},420)}if(!first){n.offsetWidth;n.className=''}}
 if(first)draw();else setTimeout(draw,20)}
$$('.q1gua-n button').forEach(function(b){b.addEventListener('click',function(){var n=+b.textContent;show(R.map(function(r){return r.n}).indexOf(n))})});
show(2,true);
// the small drawings, one at a time so the page stays quick
var jobs=$$('canvas[data-q1]');function size(c){var w=Math.max(60,c.offsetWidth||160),q=+c.dataset.r||1;c.width=Math.round(w*Math.max(1.3,DPR));c.height=Math.round(c.width*q)}
function one(c){if(c.dataset.done)return;c.dataset.done=1;var a=JSON.parse(c.dataset.q1);size(c);if(a.v)Q1VASE(c,a);else if(a.k)Q1PIECE(c,a.k,a.c);else{var f=a.f==='rose'?Q1ROSE(c.width,a.c,.1,2,0):Q1FL(c.width,a.f,a.c,{tilt:.1,seed:2});c.getContext('2d').drawImage(f,0,0)}}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);one(x.target)}})},{rootMargin:'300px'});jobs.forEach(function(c){io.observe(c)})}
var q=jobs.slice();(function next(){var c=q.shift();if(!c)return;var go=function(){one(c);setTimeout(next,16)};c.dataset.done?next():window.requestIdleCallback?requestIdleCallback(go,{timeout:400}):setTimeout(go,60)})();
// colors
function more(g){g.classList.add('all');var b=g.nextElementSibling;if(b&&b.className.indexOf('q1gua-m')>-1)b.hidden=true}$$('.q1gua-m').forEach(function(b){b.addEventListener('click',function(){var g=b.previousElementSibling;more(g);g.children[8].firstElementChild.focus()})});
$$('.q1gua-f').forEach(function(f){f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',f).forEach(function(x){x.setAttribute('aria-pressed',x===b)});more(f.nextElementSibling);$$('li',f.nextElementSibling).forEach(function(l){l.hidden=b.dataset.c&&l.dataset.c.split(' ').indexOf(b.dataset.c)<0})})});
// Valentine's Day, only in the weeks before it
var v=$('.q1gua-v');if(v){var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),m=ny.getMonth(),y=ny.getFullYear()+(m===11?1:0),on=m===11||m===0||(m===1&&ny.getDate()<15),day=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(y,1,14).getDay()];v.hidden=!on;$('b',v).textContent='Valentine\u2019s Day is '+day+', February 14'}
// English and Spanish
var DAY={Sunday:'domingo',Monday:'lunes',Tuesday:'martes',Wednesday:'mi\u00e9rcoles',Thursday:'jueves',Friday:'viernes',Saturday:'s\u00e1bado'};
function time(t){return t==='midnight'?'medianoche':t.replace(' AM',' a. m.').replace(' PM',' p. m.')}
function tr(s){var m;if(ES[s])return ES[s];if(m=s.match(/^Open now, until (.+)$/))return 'Abierto ahora, hasta las '+time(m[1]);if(m=s.match(/^Closed now, opens (again|today|tomorrow|\w+day) at (.+)$/))return 'Cerrado ahora, abre '+(m[1]==='tomorrow'?'ma\u00f1ana':DAY[m[1]]?'el '+DAY[m[1]]:'hoy')+' a las '+time(m[2]);if(m=s.match(/^Valentine\u2019s Day is (\w+), February 14$/))return 'San Valent\u00edn es el '+DAY[m[1]]+' 14 de febrero';if(m=s.match(/^from (\$\d+)$/))return 'desde '+m[1];if(m=s.match(/^Call (\(\d+\) [\d-]+)$/))return 'Llame al '+m[1];return null}
var keep=new Map(),btn=document.createElement('button');btn.type='button';btn.className='q1gua-lang';btn.textContent='Espa\u00f1ol';btn.lang='es';$('.top .wrap').insertBefore(btn,$('.top .btn'));
function walk(){var w=document.createTreeWalker(document.body,4,{acceptNode:function(n){return /^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)||n.parentNode===btn||!n.nodeValue.trim()?2:1}}),n,a=[];while(n=w.nextNode())a.push(n);return a}
function lang(){document.documentElement.lang=es?'es':'en';btn.textContent=es?'English':'Espa\u00f1ol';btn.lang=es?'en':'es';walk().forEach(function(n){var t=n.nodeValue.trim(),r;if(es){r=tr(t);if(r&&r!==t){keep.set(n,[n.nodeValue,n.nodeValue.replace(t,r)]);n.nodeValue=keep.get(n)[1]}}else{r=keep.get(n);if(r&&n.nodeValue===r[1])n.nodeValue=r[0]}});$$('[placeholder]').forEach(function(x){x.dataset.en=x.dataset.en||x.placeholder;x.placeholder=es&&ES[x.dataset.en]||x.dataset.en});if(!es)keep.clear();show(cur)}
btn.addEventListener('click',function(){es=!es;lang();try{localStorage.setItem('q1gua',es?'es':'en')}catch(e){}});
$$('[data-open-text]').forEach(function(o){new MutationObserver(function(){if(!es)return;var r=tr(o.textContent.trim());if(r)o.textContent=r}).observe(o,{childList:true,characterData:true,subtree:true})});
try{if(localStorage.getItem('q1gua')==='es'){es=true;lang()}}catch(e){}
})();
