window.HOURS = [null,null,[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]]];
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

var Q1TEML={"0":[[1.1,7,0,6,0,1.2,0.9,0.3],[1.1,7,2.2,6,2.2,1.2,0.9,0.3]],"1":[[-0.4,5.9,0.8,7,0.8,0.3]],"2":[[0,5.9,1,7,2.2,6,2.1,4.4,0,0.6,2.4,0.6]],"3":[[0,6.3,1,7,2,6,2,4.6,0.8,3.9],[0.8,3.9,2.2,3.1,2.2,1.2,1,0.3,-0.1,1]],"4":[[1.4,7,-0.2,2.4,2.8,2.4],[1.7,4.4,1.7,0.2]],"5":[[2.1,6.8,0.2,6.8,0.1,4.2,1.2,4.6,2.2,3.8,2.2,1.2,1,0.3,-0.1,1]],"6":[[2,6.6,1,7,0,5.6,0,1.1,0.9,0.3,2.2,1.1,2.2,3.2,1.2,4,0.1,3.2]],"7":[[0,6.7,2.3,6.7,0.8,0.3]],"8":[[1.1,7,0,6,0,4.7,2.2,2.8,2.2,1.2,1.1,0.3,0,1.2,0,2.6,2.2,4.6,2.2,6,1.1,7]],"9":[[2.1,4,1,3.3,0,4.2,0,6,1.1,7,2.2,6,2.2,1.4,1,0.3,0,0.9]],"a":[[0,4.3,1,4.8,2.2,4.2,2.2,0.8,2.7,0.3],[2.2,2.9,0,2.1,0,1,0.7,0.3,2.1,1.1]],"b":[[-0.5,8,0,7.4,0,1,0.9,0.3,2.2,1,2.2,4,1.2,4.8,0.1,4.1]],"c":[[2.1,4.2,1.1,4.8,0,4.1,0,1,0.9,0.3,2.2,0.9]],"d":[[1.1,4.8,0,4.1,0,1,0.9,0.3,2.2,1,2.2,4.2,0.3,7.4]],"e":[[0,2.3,2.1,3.2,2.1,4.1,1.1,4.8,0,4.1,0,1,0.9,0.3,2.2,0.9]],"f":[[1.9,7.2,1,7.8,0,7,0,0.2],[-0.9,4.6,1.6,4.6]],"g":[[1.1,4.8,0,4.1,0,1.4,0.9,0.7,2.2,1.3],[1.1,4.8,2.2,4.2,2.2,-1.6,1.1,-2.4,-0.2,-1.7]],"h":[[-0.5,8,0,7.4,0,0.8,0.5,0.3],[0.3,4.1,1.5,4.8,2.2,4.2,2.2,0.4,1.6,-0.9]],"i":[[-0.5,4.7,0,4.2,0,0.8,0.5,0.3],[-0.1,6.7,0.3,6.4]],"j":[[-0.5,4.7,0,4.2,0,-1.6,-1,-2.3],[-0.1,6.7,0.3,6.4]],"k":[[-0.5,8,0,7.4,0,0.8,0.5,0.3],[0.2,3.9,1.4,4.8,2,4.1,0.3,2.7],[0.9,2.9,2.2,1.2,2.2,0.8,2.7,0.3]],"l":[[-0.5,8,0,7.4,0,0.9,0.6,0.3]],"m":[[-0.5,4.7,0,4.2,0,0.8,0.5,0.3],[0.3,4.1,1.5,4.8,2.2,4.2,2.2,0.8,2.7,0.3],[2.5,4.1,3.7,4.8,4.4,4.2,4.4,0.8,4.9,0.3]],"n":[[-0.5,4.7,0,4.2,0,0.8,0.5,0.3],[0.3,4.1,1.5,4.8,2.2,4.2,2.2,0.8,2.7,0.3]],"o":[[1.1,4.8,0,4.1,0,1,0.9,0.3],[1.1,4.8,2.2,4,2.2,1,0.9,0.3]],"p":[[-0.5,4.7,0,4.2,0,-2.6],[0.1,4.1,1.2,4.8,2.2,4.1,2.2,1,0.9,0.3,0.1,0.8]],"q":[[1.1,4.8,0,4.1,0,1,0.9,0.3,2.1,1],[1.1,4.8,2.2,4.2,2.2,-2.6]],"r":[[-0.5,4.7,0,4.2,0,0.8,0.5,0.3],[0.3,4.1,1.2,4.8,1.9,4.2]],"s":[[2,4.3,1,4.8,0,4.2,0,3.2,2.1,1.9,2.1,0.9,1.1,0.3,-0.1,0.9]],"t":[[0,6.2,0,1,0.8,0.3,1.7,0.8],[-0.8,4.6,1.5,4.6]],"u":[[-0.5,4.7,0,4.2,0,0.9,0.7,0.3,2,1],[1.7,4.7,2.2,4.2,2.2,0.8,2.7,0.3]],"v":[[-0.5,4.7,0,4.2,0,1.4,1.1,0.3,2.2,1.3,2.2,4,1.6,4.8]],"w":[[-0.5,4.7,0,4.2,0,1.2,0.9,0.3,2.2,1.2],[1.7,4.7,2.2,4.2,2.2,1.2,3.1,0.3,4.4,1.3,4.4,4,3.8,4.8]],"x":[[-0.2,4.6,0.4,4.4,1.8,0.6,2.5,0.4],[2.1,4.6,0.1,0.4],[0.2,2.5,2,2.5]],"y":[[-0.5,4.7,0,4.2,0,1.2,0.9,0.3,2.1,1],[1.7,4.7,2.2,4.2,2.2,0.2,0.6,-2.3]],"z":[[0,4.5,2.1,4.5,0.1,0.5,2.3,0.5],[0.4,2.5,1.9,2.5]],"&":[[2.4,3,1,0.3,0,1.3,1.9,5.6,1,7,0.2,5.8,2.6,0.4]],"'":[[0,7.8,0.3,6.6]],".":[[-0.1,0.7,0.3,0.4]],"-":[[0,2.6,1.6,2.6]]},Q1SKIN=[[[243,206,180],[222,146,118]],[[222,174,138],[186,104,72]],[[174,120,84],[126,66,42]],[[112,72,52],[66,34,24]]];
function Q1TEMD() {
  var W = 1400, H = 620, M = Q1MESH(W, H), cv = document.createElement('canvas'), i; cv.width = W; cv.height = H; var c = cv.getContext('2d');
  function mix(a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function sm(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  var LX = -.42, LY = -.58, LZ = .70; function lit(n) { return n[0] * LX + n[1] * LY + n[2] * LZ; }
  // the snake: a smooth line through these points
  var P = [[1372, 96], [1290, 120], [1190, 196], [1090, 214], [980, 150], [860, 104], [742, 120], [640, 330], [560, 480], [440, 545], [300, 520], [196, 420], [174, 296], [226, 190], [320, 142], [418, 150]];
  function at(t) { var n = P.length - 1, x = Math.max(0, Math.min(n - .0001, t * n)), k = Math.floor(x), f = x - k, a = P[Math.max(0, k - 1)], b = P[k], d = P[k + 1], e = P[Math.min(n, k + 2)]; return [0, 1].map(function (j) { return .5 * (2 * b[j] + (d[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * f * f + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * f * f * f); }); }
  var C = [], len = [0], N = 420; for (i = 0; i <= N; i++) { C.push(at(i / N)); if (i) len.push(len[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1])); }
  function on(u) { var x = Math.max(0, Math.min(N - 1.001, u * (N - 1))), k = Math.floor(x), f = x - k, a = C[k], b = C[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [a[0] + dx * f, a[1] + dy * f, -dy / l, dx / l, len[k] + (len[k + 1] - len[k]) * f]; }
  function rad(u) { return 5 + 41 * sm(0, .34, u) - 13 * sm(.84, 1, u); }
  M.sheet(420, 30, function (u, v) { var p = on(u), a = (v - .5) * Math.PI, r = rad(u); return [p[0] + p[2] * Math.sin(a) * r, p[1] + p[3] * Math.sin(a) * r, Math.cos(a) * r + 20 + 40 * sm(.5, .62, u)]; }, function (u, v, n) {
    var p = on(u), r = rad(u), s = p[4] / 17, q = (v - .5) * Math.PI * r / 10.5, a = s + q, b = s - q, fa = Math.abs(a - Math.round(a)), fb = Math.abs(b - Math.round(b)), e = Math.min(fa, fb) * 2, band = Math.abs(((p[4] / 118) % 1) - .5) * 2, back = Math.abs(v - .52) * 2, dia = sm(.46, .30, back - .42 * band + .22), belly = sm(.66, .84, v) * 0 + sm(.80, .93, 1 - v);
    var col = mix([116, 146, 62], [30, 58, 30], dia); col = mix(col, [226, 200, 120], belly * .9); col = mix(col, [8, 14, 8], sm(.24, .04, e) * (belly > .4 ? .4 : .9)); col = mix(col, [236, 240, 190], sm(.62, .98, e) * .42 * (1 - dia * .6)); if (belly > .4) col = mix(col, [60, 40, 16], sm(.16, .02, Math.abs((p[4] / 15) % 1 - .5)) * .8);
    var d = lit(n), k = .42 + .72 * Math.max(-.2, d), sp = Math.pow(Math.max(0, d), 18) * 60; return [col[0] * k + sp, col[1] * k + sp, col[2] * k + sp];
  });
  // its head, seen from above and a little to the side
  var h0 = on(1), hx = Math.cos(.14), hy = Math.sin(.14); function hw(u) { return u < .12 ? 32 + 42 * u : 37 + 21 * Math.sin(Math.min(1, (u - .12) / .52) * Math.PI) * (1 - .35 * u) - 17 * sm(.52, 1, u); }
  M.sheet(60, 40, function (u, v) { var a = (v - .5) * Math.PI, w = hw(u) * Math.sqrt(1 - Math.pow(sm(.80, 1.005, u), 2) * .92), x = u * 142 - 12, y = Math.sin(a) * w; return [h0[0] + x * hx - y * hy, h0[1] + x * hy + y * hx, Math.cos(a) * w * .8 + 60 + 16 * sm(0, .3, u) + 10 * Math.exp(-Math.pow((Math.abs(v - .5) - .27) / .07, 2)) * Math.exp(-Math.pow((u - .60) / .12, 2))]; }, function (u, v, n) {
    var y = (v - .5) * 2, s = u * 10.5 * (1 - .22 * u), q = y * 4.6 * (1.1 - .3 * u), a = s + q, b = s - q, e = Math.min(Math.abs(a - Math.round(a)), Math.abs(b - Math.round(b))) * 2, mid = Math.exp(-Math.pow(y / .10, 2)) * sm(.95, .3, u), eyeL = Math.exp(-Math.pow((Math.abs(y) - .28 - .34 * (1 - u)) / .10, 2)) * sm(.30, .6, u);
    var col = mix([122, 152, 66], [34, 60, 30], Math.max(eyeL, mid * .9, .8 * sm(.30, .04, u))); col = mix(col, [8, 14, 8], sm(.22, .03, e) * .8 * (1 - .5 * sm(.6, 1, u))); col = mix(col, [236, 226, 160], sm(.80, .95, Math.abs(y)) * .7); var d = lit(n), k = .44 + .72 * Math.max(-.2, d), sp = Math.pow(Math.max(0, d), 16) * 70; return [col[0] * k + sp, col[1] * k + sp, col[2] * k + sp];
  });
  // the apple
  var ax = 350, ay = 368, AR = 114, tl = .52; M.sheet(70, 90, function (u, v) { var f = u * Math.PI, a = v * Math.PI * 2, r = Math.sin(f) * (1 + .16 * Math.cos(f)) * (1 + .018 * Math.cos(a * 5)), y = Math.cos(f) * .92 - .46 * Math.exp(-Math.pow(f / .40, 2)) + .16 * Math.exp(-Math.pow((Math.PI - f) / .3, 2)), x = r * Math.cos(a), z = r * Math.sin(a), Y = y * Math.cos(tl) - z * Math.sin(tl), Z = y * Math.sin(tl) + z * Math.cos(tl); return [ax + x * AR, ay - Y * AR, Z * AR * .5 + 30]; }, function (u, v, n) {
    var a = v * Math.PI * 2, st = .5 + .5 * Math.sin(a * 23 + 3 * Math.sin(a * 5)), g = sm(.34, .02, u) * .85 + .10 * st, col = mix([206, 22, 34], [240, 196, 92], g * (.55 + .45 * st)); col = mix(col, [110, 4, 20], sm(.55, 1, u) * .6); var d = lit(n), k = .30 + .86 * Math.max(-.12, d), sp = Math.pow(Math.max(0, d), 26) * 190; return [col[0] * k + sp, col[1] * k + sp, col[2] * k + sp];
  });
  // rose leaves
  function leaf(x, y, a, l, w, z) { M.sheet(44, 26, function (u, v) { var q = v * 2 - 1, ww = w * Math.pow(Math.sin(Math.PI * Math.min(.998, .04 + .95 * Math.pow(u, .82))), .8) * (1 + .055 * Math.abs(Math.sin(u * 26)) * Math.abs(q)), X = u * l, Y = q * ww + Math.sin(u * 2.4) * l * .07; return [x + X * Math.cos(a) - Y * Math.sin(a), y + X * Math.sin(a) + Y * Math.cos(a), z + Math.abs(q) * w * .30 - u * u * l * .12 + 2.4 * Math.sin((u * 7 - Math.abs(q) * 1.8) * 6.28)]; }, function (u, v, n) { var q = Math.abs(v * 2 - 1), ve = Math.abs(((u * 7 - q * 1.8) % 1 + 1) % 1 - .5) * 2, col = mix([44, 96, 44], [120, 164, 76], sm(.2, 1, ve) * .7 + .2 * q); col = mix(col, [14, 40, 18], sm(.16, .02, ve) * .6); col = mix(col, [190, 214, 140], sm(.07, .01, q)); var k = .46 + .70 * Math.max(-.2, lit(n)); return [col[0] * k, col[1] * k, col[2] * k]; }); }
  function round(x, y, r0, l, w, as) { as.forEach(function (a, i) { leaf(x + Math.cos(a) * r0, y + Math.sin(a) * r0, a + .18 * Math.sin(i * 5), l * (1 + .1 * Math.sin(i * 3 + x)), w, 0); }); }
  round(716, 318, 118, 176, 54, [1.02, 1.62, 2.24, -.62]); round(1046, 352, 74, 156, 48, [-.02, .82, 1.6, 2.25]); leaf(372, 262, -.30, 92, 27, 60);
  M.shade(5, 1 / 9, [6, 8, 6]); M.shade(16, 1 / 46, [6, 8, 6]); c.drawImage(M.canvas(), 0, 0);
  // stem of the apple, eyes, tongue
  c.lineCap = 'round'; c.strokeStyle = '#2c1c10'; c.lineWidth = 11; c.beginPath(); c.moveTo(350, 312); c.quadraticCurveTo(352, 280, 372, 256); c.stroke(); c.strokeStyle = '#8a6440'; c.lineWidth = 4; c.stroke();
  function HP(u, y) { var x = u * 142 - 12; return [h0[0] + x * hx - y * hy, h0[1] + x * hy + y * hx]; }
  [-1, 1].forEach(function (s) { var e = HP(.60, s * 33); c.save(); c.translate(e[0], e[1]); c.rotate(.2 + s * .16); c.fillStyle = '#060806'; c.beginPath(); c.ellipse(0, 0, 14, 9, 0, 0, 7); c.fill(); c.fillStyle = '#e8b83a'; c.beginPath(); c.ellipse(0, 0, 11, 7, 0, 0, 7); c.fill(); c.fillStyle = '#050505'; c.beginPath(); c.ellipse(0, 0, 2.6, 6.6, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(-4, -3, 2, 0, 7); c.fill(); c.restore(); e = HP(.93, s * 9); c.fillStyle = '#060806'; c.beginPath(); c.ellipse(e[0], e[1], 3.6, 2.2, .3, 0, 7); c.fill(); });
  var t0 = HP(1.0, 0), t1 = HP(1.26, 4), ta = HP(1.44, -14), tb = HP(1.42, 22); c.strokeStyle = '#8c0f1c'; c.lineWidth = 5; c.beginPath(); c.moveTo(t0[0], t0[1]); c.quadraticCurveTo(t1[0] - 14, t1[1] - 8, t1[0], t1[1]); c.lineTo(ta[0], ta[1]); c.moveTo(t1[0], t1[1]); c.lineTo(tb[0], tb[1]); c.stroke();
  // roses on top
  Q1ROSE.C.ink = [[46, 0, 10], [186, 14, 32], [240, 82, 88], [10, 0, 3]];
  function rose(x, y, d, seed, tilt, dir) { var im = Q1ROSE(d, 'ink', tilt, seed, dir); c.save(); c.shadowColor = 'rgba(4,6,4,.85)'; c.shadowBlur = 22; c.shadowOffsetY = 6; c.drawImage(im, x - d / 2, y - d / 2); c.restore(); }
  rose(1046, 352, 400, 3, .26, 1.1); rose(716, 318, 520, 2, .14, .4);
  var px = c.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), A = new Float32Array(W * H), Rr = new Float32Array(W * H);
  for (i = 0; i < W * H; i++) { A[i] = px[i * 4 + 3] / 255; L[i] = (px[i * 4] * .46 + px[i * 4 + 1] * .42 + px[i * 4 + 2] * .12) / 255; Rr[i] = px[i * 4] > px[i * 4 + 1] * 1.5 ? 1 : 0; }
  function blur(a, r) { var o = new Float32Array(a.length), t = new Float32Array(a.length), x, y, s; for (y = 0; y < H; y++) { s = 0; for (x = -r; x < W; x++) { if (x + r < W) s += a[y * W + x + r]; if (x - r - 1 >= 0) s -= a[y * W + x - r - 1]; if (x >= 0) t[y * W + x] = s / (2 * r + 1); } } for (x = 0; x < W; x++) { s = 0; for (y = -r; y < H; y++) { if (y + r < H) s += t[(y + r) * W + x]; if (y - r - 1 >= 0) s -= t[(y - r - 1) * W + x]; if (y >= 0) o[y * W + x] = s / (2 * r + 1); } } return o; }
  // three kinds of ink
  var g = new Float32Array(W * H), f = new Float32Array(W * H), sL = blur(L, 1), sA = blur(A, 1), wide = blur(L, 17), smoke = blur(blur(A, 34), 26), x, y, k; function q(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) { k = y * W + x; var gx = L[k + 1] - L[k - 1], gy = L[k + W] - L[k - W], bx = sA[k + 1] - sA[k - 1], by = sA[k + W] - sA[k - W], e = Math.sqrt(gx * gx + gy * gy) * 4.2 + Math.sqrt(bx * bx + by * by) * 1.7, l = L[k] * (Rr[k] ? 2.0 : 1.7), loc = (sL[k] - wide[k]) * (Rr[k] ? 3.2 : 1.8), tone = q(1.10 - l - loc);
    var dots = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; dots -= Math.floor(dots); var sk = smoke[k] * (1 - A[k]) * 1.05; g[k] = A[k] * q(Math.pow(tone, 1.25) * 1.12 + q(e - .5) * .45) + q(sk * .85 + (dots - .5) * .5 * sk) * (1 - A[k]); f[k] = q((e - .36) * 1.7) * .9; }
  return { w: W, h: H, px: px, grey: g, fine: blur(f, 0), a: A };
}
function Q1TEMW(word, s) {
  var L = Q1TEML, x = 0, S = [], c, cv = document.createElement('canvas'); word.toLowerCase().split('').forEach(function (ch) { var g = L[ch]; if (!g) { x += 2; return; } var mx = 0; g.forEach(function (p) { for (var i = 0; i < p.length; i += 2) mx = Math.max(mx, p[i]); S.push(p.map(function (v, i) { return i % 2 ? v : v + x; })); }); x += (mx > 2.4 ? mx - .5 : mx) + 1.75; });
  cv.width = Math.ceil((x + 1.6) * s); cv.height = Math.ceil(13 * s); c = cv.getContext('2d'); c.fillStyle = '#000'; var nx = .5 * Math.cos(.70), ny = .5 * Math.sin(.70);
  S.forEach(function (p) { for (var i = 0; i + 3 < p.length; i += 2) { var a = [(p[i] + 1.2) * s, (9.2 - p[i + 1]) * s], b = [(p[i + 2] + 1.2) * s, (9.2 - p[i + 3]) * s], X = nx * s, Y = ny * s, t = .05 * s; c.beginPath(); c.moveTo(a[0] - X, a[1] + Y); c.lineTo(a[0] + X, a[1] - Y); c.lineTo(b[0] + X, b[1] - Y); c.lineTo(b[0] - X, b[1] + Y); c.closePath(); c.fill(); c.lineWidth = t * 2; c.lineJoin = 'miter'; c.stroke(); } });
  return cv;
}
function Q1TEMA(cv, D, o) {
  var W = cv.width, H = cv.height, c = cv.getContext('2d'), im = c.createImageData(W, H), p = im.data, k = H / 600, off = (W / k - D.w) * (o.at == null ? .62 : o.at), sk = Q1SKIN[o.skin || 0], x, y, ink, col = null, w2, wd;
  function sm(a, b, t) { t = (t - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  if (o.style === 'word') { var size = o.ws || 30, t = Q1TEMW(o.word || '', size); if (t.width > 760) t = Q1TEMW(o.word, size * 760 / t.width); w2 = document.createElement('canvas'); w2.width = D.w; w2.height = D.h; var q = w2.getContext('2d'); q.drawImage(t, (o.wx || D.w / 2) - t.width / 2, D.h * .5 - t.height * .53); wd = q.getImageData(0, 0, D.w, D.h).data; ink = new Float32Array(D.w * D.h); for (x = 0; x < ink.length; x++) ink[x] = wd[x * 4 + 3] / 255 * .96; }
  else ink = o.style === 'fine' ? D.fine : D.grey; var cl = o.style === 'color';
  var nz = new Float32Array(4096); for (x = 0; x < 4096; x++) nz[x] = Math.random(); function noise(a, b) { var i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); function g(m, n) { return nz[((m & 63) + ((n & 63) << 6))]; } return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; }
  var x0 = o.box ? Math.max(0, Math.floor((o.box[0] + off) * k)) : 0, x1 = o.box ? Math.min(W, Math.ceil((o.box[1] + off) * k)) : W;
  if (o.old) { var bl = document.createElement('canvas'), bq; bl.width = D.w; bl.height = D.h; bq = bl.getContext('2d'); bq.filter = 'blur(3.5px)'; bq.drawImage(w2, 0, 0); bq = bq.getImageData(0, 0, D.w, D.h).data; for (x = 0; x < ink.length; x++) ink[x] = bq[x * 4 + 3] / 255 * .62; }
  for (x = x0; x < x1; x++) {
    var X = x / k, u = X / (W / k), R = 262 - 26 * u - 58 * sm(.5, .96, u) + 14 * Math.sin(u * 3.1) - 8 * sm(.96, 1.1, u), yc = 292 + 10 * Math.sin(u * 2.6 + .3) + 8 * sm(.4, 1, u), top = R * (1 - .02 * Math.sin(u * 9)), bot = R * (1 + .05 * Math.sin(u * 3.4));
    for (y = 0; y < H; y++) {
      var Y = y / k, dy = Y - yc, r = dy < 0 ? top : bot, s = dy / r; if (s < -1.004 || s > 1.004) continue; var ss = s < -1 ? -1 : s > 1 ? 1 : s, nzv = Math.sqrt(1 - ss * ss), th = Math.asin(ss * .985), i = (y * W + x) * 4;
      // shape of the arm: long muscles, two tendons near the wrist
      var bump = .11 * Math.sin(u * 5.2 + s * 1.7) + .10 * sm(.62, .95, u) * (Math.sin((s + .06) * 11) * Math.exp(-s * s * 5)), f1 = noise(X * .32, Y * .32) - .5, f2 = noise(X * .021, Y * .021) - .5, f3 = noise(X * .9 + 7, Y * .22) - .5, ln = .30 * -.12 + (ss + bump) * -.60 + nzv * .74, dif = Math.max(0, ln), wrap = Math.max(0, (ln + .45) / 1.45);
      var b = .34 + .78 * wrap, red = Math.max(0, .5 - dif) * .9 + f2 * .13, cR = sk[0][0] + (sk[1][0] - sk[0][0]) * red, cG = sk[0][1] + (sk[1][1] - sk[0][1]) * red, cB = sk[0][2] + (sk[1][2] - sk[0][2]) * red; b *= 1 + f1 * .055 + f3 * .035; var rim = sm(.86, 1, Math.abs(ss)); b *= 1 - .22 * rim * (s > 0 ? 1 : .5);
      var vein = Math.exp(-Math.pow((s - .30 - .09 * Math.sin(u * 8)) * 20, 2)) * .07 * sm(.55, .9, u); cR -= 60 * vein; cB += 10 * vein;
      // ink, wrapped round
      var dx = X - off, dyy = D.h * .5 + th / 1.5708 * D.h * .56, a = 0, C0 = 0, C1 = 0, C2 = 0, A = 0; if (dyy > 1 && dyy < D.h - 2 && dx > 0 && dx < D.w - 2) { var ix = Math.floor(dx), iy = Math.floor(dyy), fx = dx - ix, fy = dyy - iy, j = iy * D.w + ix, w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy; a = ink[j] * w00 + ink[j + 1] * w10 + ink[j + D.w] * w01 + ink[j + D.w + 1] * w11;
        if (cl) { A = D.a[j]; C0 = D.px[j * 4]; C1 = D.px[j * 4 + 1]; C2 = D.px[j * 4 + 2]; } }
      var RR = cR * b, GG = cG * b, BB = cB * b;
      if (cl && A > .02) { var sh = b * 1.12, m = A * .93; RR = RR * (1 - m) + Math.min(255, C0 * 1.20 + 12) * sh * m * (.80 + .20 * sk[0][0] / 246); GG = GG * (1 - m) + Math.min(255, C1 * 1.14 + 6) * sh * m * (.62 + .38 * sk[0][1] / 214); BB = BB * (1 - m) + Math.min(255, C2 * 1.14 + 6) * sh * m * (.60 + .40 * sk[0][2] / 190); a = a * (A > .5 ? .18 : .9); }
      a = a * .95; RR = RR * (1 - a) + (o.old ? 40 : 24) * b * a; GG = GG * (1 - a) + (o.old ? 62 : 25) * b * a; BB = BB * (1 - a) + (o.old ? 70 : 31) * b * a;
      var hl = Math.pow(Math.max(0, -.15 + (ss + bump * .6) * -.52 + nzv * .86), 15), sp = hl * (26 + 26 * noise(X * .55, Y * .55)) * (.75 + .5 * f2); RR += sp; GG += sp; BB += sp * 1.05;
      p[i] = RR; p[i + 1] = GG; p[i + 2] = BB; p[i + 3] = 255 * sm(1.004, .994, Math.abs(s));
    }
  }
  var t2 = document.createElement('canvas'); t2.width = W; t2.height = H; t2.getContext('2d').putImageData(im, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.shadowColor = 'rgba(50,46,60,.55)'; c.shadowBlur = 34 * k; c.shadowOffsetY = 26 * k; c.drawImage(t2, 0, 0); c.restore();
}

var A={"alt":"Drawing of a forearm on a paper towel with a snake, an apple and two roses tattooed on it","ask":"One design, your way","styles":[["grey","Black and grey","A black and grey tattoo"],["fine","Fine line","A fine line tattoo"],["color","Color","A color tattoo"],["word","Lettering","Lettering"]],"word":"brooklyn","wordAsk":"Type your word","skinAsk":"See it on your skin","skins":["Light skin","Medium skin","Brown skin","Dark skin"],"go":"Text us this idea"},$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var box=$('.q1tem-a'),D=Q1TEMD(),st={style:A.styles[0][0],skin:0,word:A.word},made={},now=null,wIn=$('.q1tem-w input');
function draw(first){var k=[st.style,st.skin,st.style==='word'?st.word:''].join('|'),c=made[k];if(c&&c===now)return;if(!c){c=document.createElement('canvas');c.width=1900;c.height=600;Q1TEMA(c,D,st);made[k]=c}
 var o=now;now=c;c.className=first?'':'off';box.appendChild(c);if(!first){c.offsetWidth;c.className=''}if(o)setTimeout(function(){if(o!==now)o.remove()},320)}
function sync(){$$('.q1tem-s button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===st.style)});$$('.q1tem-k button').forEach(function(b,i){b.setAttribute('aria-pressed',i===st.skin)});$('.q1tem-w').hidden=st.style!=='word'}
sync();draw(true);
$$('.q1tem-s button').forEach(function(b){b.addEventListener('click',function(){st.style=b.dataset.k;sync();draw()})});
$$('.q1tem-k button').forEach(function(b,i){b.addEventListener('click',function(){st.skin=i;sync();draw()})});
var tm;wIn.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){st.word=wIn.value.trim();draw()},180)});
$('.q1tem-g').addEventListener('click',function(){var f=$('form.rq'),t=$('textarea',f),s=A.styles.filter(function(x){return x[0]===st.style})[0][2];if(t&&(!t.value||t.dataset.auto===t.value)){t.value=st.style==='word'&&st.word?s+': '+st.word:s;t.dataset.auto=t.value}});
// the close-ups, one at a time
var jobs=$$('canvas[data-q1]');function crop(c,a){var w=a.box[1]-a.box[0],h=w*.75,o=document.createElement('canvas');o.width=1400;o.height=600;Q1TEMA(o,D,Object.assign({at:0},a));c.getContext('2d').drawImage(o,a.box[0],a.y||300-h/2,w,h,0,0,c.width,c.height)}
function one(c){if(c.dataset.done)return;c.dataset.done=1;var a=JSON.parse(c.dataset.q1);c.width=720;c.height=540;if(!a.cover)return crop(c,a);var b=document.createElement('canvas'),x=c.getContext('2d');b.width=720;b.height=540;crop(b,a);crop(c,Object.assign({},a,{style:'word',old:1}));x.save();x.beginPath();x.moveTo(400,0);x.lineTo(720,0);x.lineTo(720,540);x.lineTo(320,540);x.closePath();x.clip();x.drawImage(b,0,0);x.restore();x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.moveTo(400,0);x.lineTo(320,540);x.stroke()}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);one(x.target)}})},{rootMargin:'300px'});jobs.forEach(function(c){io.observe(c)})}
var q=jobs.slice();(function next(){var c=q.shift();if(!c)return;var go=function(){one(c);setTimeout(next,30)};c.dataset.done?next():window.requestIdleCallback?requestIdleCallback(go,{timeout:500}):setTimeout(go,60)})();
})();
