window.HOURS = [[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]],[["10:30","21:00"]]];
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

var F=[{"m":15,"f":"daisy","c":"white","s":124,"h":0.21,"x":7.5},{"m":20,"f":"cosmos","c":"pink","s":140,"h":0.27,"x":19},{"m":30,"f":"tulip","c":"coral","s":180,"h":0.345,"x":31,"t":0.85},{"m":45,"f":"cosmos","c":"white","s":186,"h":0.52,"x":45.5},{"m":60,"f":"anemone","c":"purple","s":232,"h":0.72,"x":60},{"m":80,"f":"poppy","c":"coral","s":232,"h":0.86,"x":75.5},{"m":90,"f":"gerbera","c":"hot","s":244,"h":0.98,"x":91}],ALL=[[{"n":"Bio-lifting eye treatment","m":15,"p":"$50"}],[{"n":"GM Collin eye treatment","m":20,"p":"$60"}],[{"n":"Anti-stress massage","m":30,"p":"$49"},{"n":"Swedish massage","m":30,"p":"$49"},{"n":"Deep tissue massage","m":30,"p":"$49"},{"n":"Reflexology massage","m":30,"p":"$49"},{"n":"Mini facial","m":30,"p":"$49"},{"n":"Hot stone massage","m":30,"p":"$59"},{"n":"Aromatherapy massage","m":30,"p":"$59"},{"n":"Prenatal massage","m":30,"p":"$65"},{"n":"Meridian massage","m":30,"p":"$65"},{"n":"Head and scalp massage","m":30,"p":"$65"},{"n":"Abdominal massage","m":30,"p":"$65"}],[{"n":"Mini facial","m":45,"p":"$75"},{"n":"Body scrub","m":45,"p":"$99"}],[{"n":"Anti-stress massage","m":60,"p":"$85"},{"n":"Swedish massage","m":60,"p":"$85"},{"n":"Deep tissue massage","m":60,"p":"$85"},{"n":"Reflexology massage","m":60,"p":"$85"},{"n":"Signature facial","m":60,"p":"$85"},{"n":"Hot stone massage","m":60,"p":"$99"},{"n":"Aromatherapy massage","m":60,"p":"$99"},{"n":"Sensitive skin facial","m":60,"p":"$99"},{"n":"Prenatal massage","m":60,"p":"$105"},{"n":"Meridian massage","m":60,"p":"$105"}],[{"n":"Oxygen facial","m":80,"p":"$149"},{"n":"Hydra facial","m":80,"p":"$149"},{"n":"Bio-lift facial","m":80,"p":"$149"},{"n":"Collagen facial","m":80,"p":"$149"},{"n":"Microdermabrasion","m":80,"p":"$149"},{"n":"Photo rejuvenation","m":80,"p":"$149"},{"n":"Goji facial","m":80,"p":"$169"},{"n":"Algomask facial","m":80,"p":"$169"},{"n":"Nacar facial","m":80,"p":"$179"},{"n":"Sea C facial","m":80,"p":"$179"}],[{"n":"Anti-stress massage","m":90,"p":"$120"},{"n":"Swedish massage","m":90,"p":"$120"},{"n":"Deep tissue massage","m":90,"p":"$120"},{"n":"Hot stone massage","m":90,"p":"$139"},{"n":"Aromatherapy massage","m":90,"p":"$139"},{"n":"GM Collin collagen","m":90,"p":"$189"},{"n":"Body remodeling","m":90,"p":"$199"},{"n":"GM Collin Botinol","m":90,"p":"$199"}]],$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))},DPR=Math.min(2,window.devicePixelRatio||1);
var M=$('.q1spb-m'),B=$$('button',M),fly=$('.q1spb-y'),cur=4,tips=[],lastW=0;
function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
function blade(c,x,y,h,w,lean,col){c.fillStyle=col;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x-w*.6+lean*.25,y-h*.55,x+lean,y-h);c.quadraticCurveTo(x+w*.9+lean*.3,y-h*.5,x+w,y);c.fill()}
function grass(cv,W,H,n,hi,cols,seed){cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';var c=cv.getContext('2d'),r=rng(seed),i;c.scale(DPR,DPR);for(i=0;i<n;i++){var h=hi*(.35+.65*r());blade(c,r()*W,H+3,h,1.6+r()*2.6,(r()-.42)*h*.55,cols[Math.floor(r()*cols.length)])}}
function build(){var W=M.clientWidth,H=M.clientHeight,k=W<760?.52:Math.min(1.15,W/1280);if(W===lastW)return;lastW=W;
 var far=$('.q1spb-far'),c,r=rng(77),i;far.width=W;far.height=H;far.style.width=W+'px';c=far.getContext('2d');c.filter='blur('+(5*k+1)+'px)';for(i=0;i<W/4;i++){blade(c,r()*W,H+6,H*(.16+.26*r()),2.4,(r()-.4)*50,['#a9c877','#93b963','#bcd68c'][i%3])}
 var S=[['anemone','lilac'],['daisy','white'],['cosmos','pink'],['poppy','coral'],['anemone','purple']].map(function(s){return Q1FL(90,s[0],s[1],{tilt:.45,seed:3})});for(i=0;i<Math.round(W/42);i++){var x=r()*W,z=(44+40*r())*Math.max(.7,k),y=H-H*(x<W*.44&&W>899?.16+.10*r():.24+(.10+.38*x/W)*r());c.strokeStyle='#8fb45f';c.lineWidth=3;c.beginPath();c.moveTo(x+6,H);c.quadraticCurveTo(x-8,(y+H)/2,x,y);c.stroke();c.globalAlpha=.88;c.drawImage(S[i%5],x-z/2,y-z/2,z,z);c.globalAlpha=1}
 F.forEach(function(f,i){var b=B[i],h=Math.round(H*f.h),z=Math.round(f.s*k),w=z+40,cv=$('canvas',b)||b.insertBefore(document.createElement('canvas'),b.firstChild);cv.width=w*DPR;cv.height=h*DPR;cv.style.width=w+'px';cv.style.height=h+'px';b.style.left=(W<760?7+i*14.4:f.x)+'%';b.style.height=h+'px';
  var c=cv.getContext('2d'),X=w/2,top=z*.5,t=4.2*k+1.4,g;c.scale(DPR,DPR);g=c.createLinearGradient(X-t,0,X+t,0);g.addColorStop(0,'#7fae4c');g.addColorStop(.45,'#5b8d36');g.addColorStop(1,'#2f5c22');c.strokeStyle=g;c.lineWidth=t*1.7;c.lineCap='round';c.beginPath();c.moveTo(X+4,h);c.bezierCurveTo(X-10*k,h*.72,X+12*k,h*.45,X,top);c.stroke();
  function leaf(y,s,l,wd){var a=s*.62;c.save();c.translate(X,y);c.rotate(a);var q=c.createLinearGradient(0,0,s*wd,-l);q.addColorStop(0,'#3f742a');q.addColorStop(1,'#8bba58');c.fillStyle=q;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-wd,-l*.35,-wd*.7,-l*.8,0,-l);c.bezierCurveTo(wd*.7,-l*.7,wd*.8,-l*.3,0,0);c.fill();c.strokeStyle='rgba(30,70,20,.45)';c.lineWidth=1.2;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-wd*.1,-l*.5,0,-l*.94);c.stroke();c.restore()}
  if(h>z*1.35){leaf(h*.86,1,Math.min(h*.34,120*k),13*k);leaf(h*.78,-1,Math.min(h*.36,130*k),13*k)}if(h>z*2.1){leaf(h*.60,1,90*k,11*k)}if(h>z*2.7){leaf(h*.47,-1,78*k,10*k)}
  c.save();c.shadowColor='rgba(50,20,40,.28)';c.shadowBlur=12*k;c.shadowOffsetY=7*k;c.drawImage(Q1FL(z*DPR,f.f,f.c,{tilt:f.t==null?.30:f.t,seed:i+2,dir:f.d||0}),X-z/2,0,z,z);c.restore();for(var j=0;j<13;j++){var gr=rng(i*31+j*7+5);gr();blade(c,X+(j-6)*6*k+gr()*5,h+3,(26+34*gr())*k+6,2.6,(j-6)*2.6*k,['#3f742a','#5b8d36','#75a846','#2f5c22'][j%4])}tips[i]=[b.offsetLeft,H-h+z*.36]});
 grass($('.q1spb-g'),W,Math.round(92*k+24),Math.round(W/3.4),86*k+20,['#3f742a','#5b8d36','#75a846','#2f5c22','#8bba58'],9);fly.style.transition='none';land();fly.offsetWidth;fly.style.transition=''}
function land(){var s=fly.offsetWidth;fly.style.transform='translate('+(tips[cur][0]-s*.1)+'px,'+(tips[cur][1]-s*.62)+'px)'}
function show(i){cur=i;B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});$('.q1spb-b h2').textContent='In '+F[i].m+' minutes';var u=$('.q1spb-b ul');u.className=ALL[i].length<5?'few':'';u.textContent='';ALL[i].forEach(function(x){var l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('b');s.textContent=x.n;b.textContent=x.p;l.appendChild(s);l.appendChild(b);u.appendChild(l)})}
B.forEach(function(b,i){b.addEventListener('click',function(){show(i);land();fly.classList.add('go');setTimeout(function(){fly.classList.remove('go')},1150)})});
build();var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(build,200)});
$$('.q1spb-c canvas').forEach(function(c){var a=JSON.parse(c.dataset.q1),z=Math.round(170*DPR);c.width=c.height=z;setTimeout(function(){c.getContext('2d').drawImage(Q1FL(z,a[0],a[1],{tilt:.25,seed:4}),0,0)},60)});
var q=$('.q1spb-f input');q&&q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),n=0;$$('[data-n]').forEach(function(r){var on=r.dataset.n.indexOf(v)>-1;r.hidden=!on;n+=on});$$('.q1spb-l .g,.q1spb-l table,.q1spb-l ul,.q1spb-x').forEach(function(g){g.hidden=!g.querySelector('[data-n]:not([hidden])')});$('.q1spb-0').hidden=!!n});
})();
(function(){var r=document.querySelector('[data-lw]'),B=r.querySelectorAll('[data-lwi]');B.forEach(function(x,i){x.addEventListener('click',function(){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});r.querySelectorAll('[data-p]').forEach(function(p){p.textContent=p.dataset.p.split('|')[i]})})})})();