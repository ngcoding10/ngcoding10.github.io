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
function Q1IRIS(size, look, open, turn, seed) {
  var S = Math.round(size * 1.7), M = Q1MESH(S, S), U = S * .272, cx = S * .5, cy = S * .53, L = Q1IRIS.C[look], tilt = .36, ct = Math.cos(tilt), st = Math.sin(tilt); open = open == null ? 1 : open; turn = turn || 0; seed = seed || 0;
  function mix(a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function H(n) { n = Math.sin(n * 127.1 + seed * 3.7) * 43758.5453; return n - Math.floor(n); }
  function N(x) { var i = Math.floor(x), f = x - i; f = f * f * (3 - 2 * f); return H(i) * (1 - f) + H(i + 1) * f; }
  function put(r, y, side, a) { // r out from the middle, y up, side across
    var c = Math.cos(a), s = Math.sin(a), X = r * c - side * s, Zz = r * s + side * c; return [cx + X * U, cy - (y * ct - Zz * st) * U, (Zz * ct + y * st) * U];
  }
  var LG = [-.42, -.72, .56], HL = (function () { var l = Math.hypot(-.42, -.72, 1.56); return [-.42 / l, -.72 / l, 1.56 / l]; })();
  function light(c, n, glow, gloss) {
    var d = n[0] * LG[0] + n[1] * LG[1] + n[2] * LG[2], k = L.lift + .44 * Math.max(0, d) + .10 * Math.max(0, -n[1]), h = Math.pow(Math.max(0, n[0] * HL[0] + n[1] * HL[1] + n[2] * HL[2]), 16) * gloss, b = Math.max(0, -d) * glow;
    return [Math.min(255, c[0] * k + b * L.glow[0] + 255 * h), Math.min(255, c[1] * k + b * L.glow[1] + 250 * h), Math.min(255, c[2] * k + b * L.glow[2] + 255 * h)];
  }
  function petal(o) { // o: a, len, wide(u), line: angles, cup, ruf, paint
    var steps = 60, R = [0], Y = [0], G = [], i; for (i = 0; i < steps; i++) { var g = o.dir(i / steps); G.push(g); R.push(R[i] + Math.cos(g) * o.len / steps); Y.push(Y[i] + Math.sin(g) * o.len / steps); } G.push(o.dir(1));
    M.sheet(56, 34, function (u, v) {
      var q = u * steps, i = Math.min(steps - 1, q | 0), f = q - i, r = R[i] * (1 - f) + R[i + 1] * f, y = Y[i] * (1 - f) + Y[i + 1] * f, g = G[i], t = v * 2 - 1, w = o.wide(u), e = Math.pow(Math.abs(t), 3.2);
      var ph = o.a * 7 + (t > 0 ? 2.1 : 0) + seed, wave = (Math.sin(u * o.fr + ph) + .55 * Math.sin(u * o.fr * 2.3 + ph * 1.7)) * o.ruf * e * ss(.12, .5, u) * (1 - ss(.84, 1, u)), lift = o.cup * t * t * w + wave;
      
      return put(o.r0 + r - Math.sin(g) * lift, o.y0 + y + Math.cos(g) * lift, t * w * (1 + .04 * Math.sin(u * 17 + ph)), o.a);
    }, o.paint);
  }
  var i, a, op = open;
  // standards: up, out a little, then closing over the middle
  for (i = 0; i < 3; i++) { a = turn - Math.PI / 2 + i * 2.0944; (function (a, i) {
    petal({ a: a, r0: .05, y0: .02, len: 1.62, fr: 15, ruf: .085, cup: -.36 - .5 * (1 - op),
      dir: function (u) { return (1.18 + .22 * (1 - op)) + (-.20 + 1.42 * u * u) * (.75 + .25 * op) + (u > .8 ? (u - .8) * 1.6 : 0); },
      wide: function (u) { return (.10 + .60 * Math.pow(Math.sin(Math.PI * Math.min(1, .08 + .80 * Math.pow(u, .85))), .9)) * (u > .82 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - .82) / .18, 2.2))) * .97 + .03 : 1) * (.55 + .45 * op); },
      paint: function (u, v, n) { var t = v * 2 - 1, vein = Math.pow(.5 + .5 * Math.sin((t * (19 - 6 * u) + (N(u * 5 + i * 9) - .5) * 1.1 * (t > 0 ? 1 : -1)) * 3.1), 6) * (.4 + .5 * (1 - u)), c = mix(mix(L.s0, L.s1, ss(0, .75, u)), L.s2, Math.pow(Math.abs(t), 4) * .55 + .35 * ss(.8, 1, u)); c = mix(c, L.sv, vein * .42 * (1 - .5 * Math.abs(t))); c = mix(c, L.mid, Math.exp(-t * t * 160) * .35 * (1 - u)); return light(c, n, .55, .16); } });
  })(a, i); }
  // falls: out, over, and down
  for (i = 0; i < 3; i++) { a = turn + Math.PI / 2 + i * 2.0944; (function (a, i) {
    petal({ a: a, r0: .06, y0: .04, len: 1.86, fr: 13, ruf: .10, cup: -.16,
      dir: function (u) { var o = 1 - op; return .62 + o * .9 - (2.12 - o * 1.9) * ss(.10, .74, u) - .10 * u; },
      wide: function (u) { var w = .15 + .52 * ss(.22, .72, u); return w * (u > .66 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - .66) / .34, 2.3))) * .97 + .03 : 1) * (.5 + .5 * op); },
      paint: function (u, v, n) { var t = v * 2 - 1, w = ss(.10, .30, u) , haft = (1 - ss(.30, .58, u + .16 * Math.abs(t))), c = mix(mix(L.f0, L.f1, ss(.35, .95, u)), L.f2, Math.pow(Math.abs(t), 7) * .75 + .55 * ss(.955, 1, u));
        var fan = t * (17 - 8 * u) + (N(u * 7 + i * 5 + (t > 0 ? 40 : 0)) - .5) * .9, vein = Math.pow(.5 + .5 * Math.sin(fan * 3), 6); c = mix(c, L.fv, vein * .5 * (1 - ss(.6, 1, u) * .5)); c = mix(c, L.haft, haft * (1 - vein * .85) * .92);
        c = mix(c, L.mid, Math.exp(-t * t * 260) * .4 * ss(.4, .5, u)); return light(c, n, .5, .10); } });
    // beard, a soft ridge of short hairs
    petal({ a: a, r0: .06, y0: .085, len: 1.02, fr: 40, ruf: .0, cup: -1.1,
      dir: function (u) { var o = 1 - op; u = u * .55; return .62 + o * .9 - (2.12 - o * 1.9) * ss(.10, .74, u) - .10 * u; },
      wide: function (u) { return .012 + .055 * Math.sin(Math.PI * Math.min(1, .1 + u * .9)) * op; },
      paint: function (u, v, n) { var h = H(Math.floor(u * 90) * 3.1 + Math.floor(v * 9) * 7.7), e = Math.abs(v * 2 - 1); if (e > .55 + h * .5) return null; return light(mix(L.b0, L.b1, ss(.1, 1, u) * .7 + h * .4), n, .2, .22); } });
  })(a, i); }
  // style arms over the hafts
  for (i = 0; i < 3; i++) { a = turn + Math.PI / 2 + i * 2.0944; petal({ a: a, r0: .02, y0: .10, len: .80, fr: 9, ruf: .02, cup: -.6, dir: function (u) { return .95 - 1.0 * u + 1.5 * ss(.7, 1, u); }, wide: function (u) { return (.07 + .10 * u) * (u > .9 ? .7 : 1) * op; }, paint: function (u, v, n) { var t = Math.abs(v * 2 - 1); return light(mix(mix(L.s2, L.s1, .3), L.sv, Math.exp(-t * t * 30) * .5), n, .4, .2); } }); }
  M.shade(S * .030 | 0, .0065 * 900 / S, L.dark); M.shade(S * .10 | 0, .0022 * 900 / S, L.dark);
  var c = document.createElement('canvas'); c.width = c.height = size; var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(M.canvas(), 0, 0, size, size); return c;
}
Q1IRIS.C = {"violet":{"s0":[150,132,226],"s1":[124,104,220],"s2":[186,172,246],"sv":[70,44,168],"mid":[84,60,180],"f0":[72,38,176],"f1":[58,28,158],"f2":[138,112,232],"fv":[32,10,104],"haft":[252,247,232],"b0":[255,238,150],"b1":[246,170,22],"glow":[110,50,170],"dark":[34,8,96],"lift":0.7},"sky":{"s0":[206,216,250],"s1":[178,194,246],"s2":[226,232,254],"sv":[120,138,220],"mid":[140,156,226],"f0":[150,166,240],"f1":[126,142,232],"f2":[204,214,252],"fv":[84,92,198],"haft":[255,252,240],"b0":[255,244,170],"b1":[250,188,48],"glow":[70,74,130],"dark":[70,74,178],"lift":0.74},"cream":{"s0":[255,246,206],"s1":[255,250,228],"s2":[255,254,244],"sv":[246,224,150],"mid":[246,224,150],"f0":[255,252,240],"f1":[255,253,246],"f2":[255,244,190],"fv":[244,222,150],"haft":[255,226,110],"b0":[255,226,110],"b1":[240,150,10],"glow":[80,66,10],"dark":[206,160,70],"lift":0.8}};
Q1IRIS.bed = function (cv, W, H, o, dpr) {
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); var c = cv.getContext('2d'); c.scale(dpr, dpr); c.imageSmoothingQuality = 'high';
  function blade(x, top, lean, w, k) { // a sword leaf
    var g = o.g, h = g - top, n = 30, L = [], R = [], i; for (i = 0; i <= n; i++) { var u = i / n, X = x + lean * u * u * h, Y = g - h * u, q = w * .5 * Math.pow(Math.sin(Math.PI * Math.min(1, .28 + u * .72)), .7); if (u > .98) q = 0; L.push([X - q, Y]); R.push([X + q, Y]); }
    function tr(a, b) { c.beginPath(); a.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); b.slice().reverse().forEach(function (p) { c.lineTo(p[0], p[1]); }); c.closePath(); }
    var G = c.createLinearGradient(0, g, 0, top); G.addColorStop(0, k[0]); G.addColorStop(.6, k[1]); G.addColorStop(1, k[2]); tr(L, R); c.fillStyle = G; c.fill();
    var M = L.map(function (p, i) { return [(p[0] * .42 + R[i][0] * .58), p[1]]; }); tr(M, R); c.fillStyle = 'rgba(10,40,20,.20)'; c.fill();
    c.save(); tr(L, R); c.clip(); for (var j = 1; j < 9; j++) { c.beginPath(); L.forEach(function (p, i) { var X = p[0] + (R[i][0] - p[0]) * j / 9; c[i ? 'lineTo' : 'moveTo'](X, p[1]); }); c.strokeStyle = j % 2 ? 'rgba(255,255,230,.14)' : 'rgba(10,50,20,.16)'; c.lineWidth = .8; c.stroke(); } c.restore();
    c.beginPath(); L.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](p[0] + .7, p[1]); }); c.strokeStyle = 'rgba(255,255,235,.35)'; c.lineWidth = 1.2; c.stroke();
  }
  function stem(x0, y0, x1, y1, w) { var mx = x0 + (x1 - x0) * .2, my = y0 + (y1 - y0) * .55, G = c.createLinearGradient(x0 - w, 0, x0 + w, 0); [['#1f4a25', w + 1.2], ['#4f8a3e', w], ['#86b75e', w * .42]].forEach(function (q, i) { c.beginPath(); c.moveTo(x0 - (i === 2 ? w * .18 : 0), y0); c.quadraticCurveTo(mx - (i === 2 ? w * .18 : 0), my, x1 - (i === 2 ? w * .18 : 0), y1); c.strokeStyle = q[0]; c.lineWidth = q[1]; c.lineCap = 'round'; c.stroke(); }); }
  function sheath(x, y, s, r) { c.save(); c.translate(x, y); c.rotate(r || 0); c.scale(s, s); var g = c.createLinearGradient(-16, 0, 16, 0); g.addColorStop(0, '#9fbf6d'); g.addColorStop(.45, '#6b9a4a'); g.addColorStop(1, '#376b33'); c.fillStyle = g; c.beginPath(); c.moveTo(-7, 40); c.bezierCurveTo(-19, 14, -15, -18, -3, -44); c.bezierCurveTo(4, -20, 17, 8, 7, 40); c.closePath(); c.fill(); c.strokeStyle = 'rgba(20,60,25,.35)'; c.lineWidth = 1; [-6, 0, 6].forEach(function (d) { c.beginPath(); c.moveTo(d * .6, 38); c.quadraticCurveTo(d * 1.5, 0, -2 + d * .2, -40); c.stroke(); }); c.restore(); }
  function bud(b) { var L = Q1IRIS.C[b.k], f = function (a) { return 'rgb(' + a.map(Math.round) + ')'; }; c.save(); c.translate(b.x, b.y); c.rotate(b.r || 0); c.scale(b.s, b.s);
    var P = new Path2D('M-9 24C-24 -6 -20 -52 1 -92C20 -56 25 -8 9 24Z'), g = c.createLinearGradient(-20, 0, 22, 0); g.addColorStop(0, f(L.f2)); g.addColorStop(.4, f(L.s1)); g.addColorStop(1, f(L.f1)); c.fillStyle = g; c.fill(P); c.save(); c.clip(P);
    for (var i = -7; i < 9; i++) { c.beginPath(); c.moveTo(i * 7 - 12, 30); c.bezierCurveTo(i * 7 + 6, -4, i * 5 + 4, -50, i * 2 + 10, -96); c.strokeStyle = i % 3 ? 'rgba(' + L.fv + ',.22)' : 'rgba(' + L.fv + ',.62)'; c.lineWidth = i % 3 ? 1 : 2.4; c.stroke(); } c.restore(); c.restore(); sheath(b.x, b.y + 22 * b.s, b.s * 1.05, b.r); }
  (o.blades || []).filter(function (b) { return !b[5]; }).forEach(function (b) { blade(b[0], b[1], b[2], b[3], b[4]); });
  var made = {};
  o.list.forEach(function (f) { stem(f.x0 == null ? f.x : f.x0, o.g, f.x, f.y + f.s * .06, f.s * .026); });
  (o.buds || []).forEach(function (b) { stem(b.x0, b.y0, b.x, b.y + 40 * b.s, 7 * b.s); bud(b); });
  (o.blades || []).filter(function (b) { return b[5]; }).forEach(function (b) { blade(b[0], b[1], b[2], b[3], b[4]); });
  o.list.forEach(function (f) { sheath(f.x, f.y + f.s * .22, f.s / 420, 0); var key = f.k + f.a + f.n, q = made[key] = made[key] || Q1IRIS(Math.min(620, Math.round(f.s * Math.min(dpr, 2))), f.k, 1, f.a, f.n); c.save(); c.translate(f.x, f.y); c.rotate(f.r || 0); if (f.flip) c.scale(-1, 1); c.shadowColor = 'rgba(30,20,70,.28)'; c.shadowBlur = f.s * .05 * dpr; c.shadowOffsetY = f.s * .02 * dpr; c.drawImage(q, -f.s / 2, -f.s * .53, f.s, f.s); c.restore(); });
};

(function(){var cv=document.querySelector('.q1ir__c canvas');if(!cv)return;var G1=['#2d6a34','#5d9a4c','#a7c873'],G2=['#1f5230','#3f7f45','#7fae5f'],mode;
function wide(){return{w:760,h:760,g:790,blades:[[70,170,-.05,36,G2],[168,70,.05,42,G1],[330,250,-.12,36,G2],[470,60,.05,44,G2],[640,70,-.04,42,G1],[730,190,.1,40,G2],[130,420,-.2,40,G1,1],[420,430,.16,42,G1,1],[690,400,.16,46,G1,1],[560,500,-.18,38,G2,1]],buds:[{x:356,y:128,s:.95,k:'violet',x0:372,y0:790,r:-.07},{x:700,y:96,s:.7,k:'sky',x0:676,y0:790,r:.1}],list:[{x:590,y:196,s:430,k:'sky',a:.35,n:2,x0:560},{x:170,y:290,s:420,k:'cream',a:-.3,n:5,x0:226},{x:410,y:416,s:560,k:'violet',a:0,n:0,x0:430}]}}
function slim(){return{w:390,h:372,g:392,blades:[[26,70,-.05,24,G2],[88,30,.04,26,G1],[232,30,.05,26,G2],[330,20,-.05,26,G1],[374,90,.1,24,G2],[60,220,-.2,26,G1,1],[352,230,.2,28,G1,1]],buds:[{x:176,y:66,s:.5,k:'violet',x0:186,y0:392,r:-.08}],list:[{x:310,y:112,s:216,k:'sky',a:.35,n:2,x0:300},{x:76,y:142,s:212,k:'cream',a:-.3,n:5,x0:104},{x:196,y:186,s:282,k:'violet',a:0,n:0,x0:200}]}}
function go(){var r=cv.getBoundingClientRect(),m=innerWidth>=900?1:0;if(!r.width||(mode===m+'x'+Math.round(r.width)))return;mode=m+'x'+Math.round(r.width);var o=m?wide():slim(),k=m?Math.min(r.height/o.h,Math.max(r.width/o.w,.8)):Math.max(r.width/o.w,r.height/o.h),W=r.width/k,H=r.height/k,dx=(W-o.w)/2+(m?-10:0),dy=H-o.h;
 o.list.concat(o.buds).forEach(function(f){f.x+=dx;f.x0+=dx;f.y+=dy;if(f.y0)f.y0+=dy});o.blades.forEach(function(b){b[0]+=dx;b[1]+=dy});o.g+=dy;Q1IRIS.bed(cv,W,H,o,k*Math.min(devicePixelRatio||1,2))}
requestAnimationFrame(go);var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(go,200)})})();
(function(){var h=document.querySelector('[data-qb]');if(!h)return;var T=["--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#f8ebcd;--t2b:#fff9ea;--t2d:#c39a55","--t0a:#b79bd8;--t0b:#e5d8f6;--t0d:#664399;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#6f35a5;--t2b:#ab7fd6;--t2d:#31104f","--t0a:#ee8fb0;--t0b:#ffc9dc;--t0d:#b02d68;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#f6cfc9;--t2b:#ffeceb;--t2d:#c4707a","--t0a:#c51a2b;--t0b:#f0626a;--t0d:#5f0614;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#c51a2b;--t2b:#f0626a;--t2d:#5f0614","--t0a:#f2745c;--t0b:#ffb7a0;--t0d:#a62b26;--t1a:#f7cb35;--t1b:#fff0a1;--t1d:#bd7c0c;--t2a:#f08a24;--t2b:#ffc377;--t2d:#a8420b"],N=["White","Purple","Pink","Red","Warm"],S=[["wreath","Wreath","https://www.irysflorist180.com/wreaths","Photos of our wreaths"],["heart","Heart","https://www.irysflorist180.com/hearts","Photos of our hearts"],["cross","Cross","https://www.irysflorist180.com/crosses","Photos of our crosses"],["spray","Easel spray","https://www.irysflorist180.com/easels","Photos of our easels"],["basket","Basket","https://www.irysflorist180.com/baskets","Photos of our baskets"],["casket","Casket flowers","https://www.irysflorist180.com/caskets","Photos of our casket flowers"]],k=0,t=0,w=h.querySelector('[data-w]'),m=h.querySelector('[data-m]'),g=h.querySelector('[data-g]');
function on(a,i){h.querySelectorAll('['+a+']').forEach(function(b){b.setAttribute('aria-pressed',+b.getAttribute(a)===i)})}
function go(){h.querySelector('[data-say]').textContent=w.value||' ';g.href=S[k][2];g.textContent=S[k][3];m.href='mailto:monika_malinowska@yahoo.com?subject='+encodeURIComponent('Funeral flowers: '+S[k][1])+'&body='+encodeURIComponent('Piece: '+S[k][1]+'\nColors: '+N[t]+'\nCard: '+w.value+'\nDay and time needed: \nWhere it should go: \nMy name and phone: ')}
h.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){k=+b.dataset.k;on('data-k',k);h.querySelectorAll('[data-qi]').forEach(function(x,i){x.toggleAttribute('hidden',i!==k)});go()})});
h.querySelectorAll('[data-t]').forEach(function(b){b.addEventListener('click',function(){t=+b.dataset.t;on('data-t',t);h.setAttribute('style',T[t]);go()})});w.addEventListener('input',go);go()})();