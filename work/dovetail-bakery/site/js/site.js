window.HOURS = [[["08:00","16:00"]],[["08:00","16:00"]],[["08:00","16:00"]],[["08:00","16:00"]],[["08:00","16:00"]],[["08:00","21:00"]],[["08:00","21:00"]]];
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

(function(){function bakery() {
  var hs = function (x, y) { var n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  var PM = new Uint8Array(512), GX = [1, -1, 1, -1, 1.41, -1.41, 0, 0], GY = [1, 1, -1, -1, 0, 0, 1.41, -1.41]; (function () { var p = [], i, j, t; for (i = 0; i < 256; i++) p[i] = i; for (i = 255; i > 0; i--) { j = hs(i, 77) * (i + 1) | 0; t = p[i]; p[i] = p[j]; p[j] = t; } for (i = 0; i < 512; i++) PM[i] = p[i & 255]; })();
  function N(x, y) { var i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; i &= 255; j &= 255; var U = u * u * u * (u * (u * 6 - 15) + 10), V = v * v * v * (v * (v * 6 - 15) + 10), q = PM[i] + j, r = PM[i + 1] + j, a = PM[q] & 7, b = PM[r] & 7, c = PM[q + 1] & 7, d = PM[r + 1] & 7, A = GX[a] * u + GY[a] * v, B = GX[b] * (u - 1) + GY[b] * v, C = GX[c] * u + GY[c] * (v - 1), E = GX[d] * (u - 1) + GY[d] * (v - 1), m = A + (B - A) * U, n = C + (E - C) * U; return .5 + (m + (n - m) * V) * .62; }
  function F(x, y, o) { var s = 0, a = .5, t = 0; for (; o--;) { s += a * N(x, y); t += a; a *= .5; x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; } return s / t; }
  var mx = function (a, b, t) { t = t < 0 ? 0 : t > 1 ? 1 : t; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }, sm = function (a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
  function curve(p, n) { var o = [], i, k; for (i = 0; i < p.length - 1; i++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (k = 0; k < n; k++) { var t = k / n, q = function (m) { return .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t); }; o.push([q(0), q(1)]); } } o.push(p[p.length - 1]); return o; }
  function near(c, x, y) { var m = 9, s = 0; for (var i = 1; i < c.length; i++) { var a = c[i - 1], b = c[i], dx = b[0] - a[0], dy = b[1] - a[1], t = ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy); t = t < 0 ? 0 : t > 1 ? 1 : t; var px = x - a[0] - dx * t, py = y - a[1] - dy * t, d = px * px + py * py; if (d < m) { m = d; s = dx * py - dy * px > 0 ? 1 : -1; } } return Math.sqrt(m) * s; }
  function dots(n, seed, r0, r1, f, gap) { var o = [], i = 0, k = 0; while (o.length < n && k++ < n * 30) { var x = hs(k * 7 + 3, seed) * 2 - 1, y = hs(k * 13 + 5, seed + 9) * 2 - 1; if (f(x, y) && (!gap || o.every(function (q) { return Math.pow(q[0] - x, 2) + Math.pow(q[1] - y, 2) > gap * gap; }))) o.push([x, y, r0 + (r1 - r0) * hs(k, seed + 4), hs(k, seed + 6) * 3.14]); } return o; }
  function grid(D, pad) { var g = {}; D.forEach(function (q) { var r = q[2] * (pad || 1), i, j; for (i = Math.floor((q[0] - r) * 8); i <= Math.floor((q[0] + r) * 8); i++) for (j = Math.floor((q[1] - r) * 8); j <= Math.floor((q[1] + r) * 8); j++) (g[i * 64 + j] = g[i * 64 + j] || []).push(q); }); var no = []; return function (x, y) { return g[Math.floor(x * 8) * 64 + Math.floor(y * 8)] || no; }; }
  var drizzle = function (x, y, a, gap, w, seed) { var c = Math.cos(a), s = Math.sin(a), u = x * c + y * s, v = -x * s + y * c, k = Math.round((u + .05 * Math.sin(v * 5 + seed)) / gap), uu = u - k * gap + .05 * Math.sin(v * 5 + seed) + .03 * Math.sin(v * 11 + k * 2.3), ww = w * (.75 + .6 * N(v * 4 + k * 3, seed)); return 1 - sm(ww * .55, ww, Math.abs(uu)); };
  var crust = [156, 84, 30], gold = [214, 144, 66], pale = [240, 202, 140], burnt = [92, 44, 18], ice = [252, 244, 236];
  var K = {
    bun: function () {
      var S = [[[-.92, .02], [-.70, -.52], [-.22, -.96]], [[-.62, -.02], [-.42, -.50], [.06, -.98]], [[-.36, -.02], [-.14, -.48], [.36, -.94]], [[-.10, -.02], [.16, -.42], [.66, -.76]], [[.18, .02], [.48, -.26], [.95, -.42]], [[-.94, .10], [-.62, .56], [-.12, .96]], [[-.60, .14], [-.32, .56], [.20, .96]], [[-.26, .18], [.02, .56], [.60, .82]], [[.94, .06], [.70, .44], [.36, .52], [.14, .36]]].map(function (p, i) { return { c: curve(p, 7), w: [.17, .16, .165, .17, .16, .17, .17, .19, .185][i], z: .02 + i * .006 }; });
      S.push({ c: curve([[-1.0, .20], [-.50, .24], [.06, .08], [.52, -.12], [1.0, -.26]], 6), w: .185, z: .13 }, { c: curve([[-1.0, -.22], [-.50, -.20], [.04, -.03], [.52, .15], [1.0, .16]], 6), w: .20, z: .23 });
      var sp = dots(80, 31, .007, .016, function (x, y) { return x * x + y * y < .60; });
      return function (x, y, o) {
        var th = Math.atan2(y, x), r = Math.sqrt(x * x + y * y) / (.835 + .014 * Math.sin(th * 7 + 1) + .010 * Math.sin(th * 11)); if (r > 1) return;
        var dome = Math.sqrt(1 - r * r) * .72, H = dome - .12, b = -1, bd = 1, i;
        for (i = 0; i < S.length; i++) { var d = near(S[i].c, x, y), q = Math.abs(d) / S[i].w; if (q < 1) { var h = dome + S[i].z + Math.sqrt(1 - q * q) * S[i].w * .62; if (h > H) { H = h; b = i; bd = d / S[i].w; } } }
        var t = b < 0 ? 0 : Math.sqrt(1 - bd * bd), v = F(x * 3 + b * 2.7, y * 3, 2); o.a = 1; o.h = H + (F(x * 12, y * 12, 2) - .5) * .012 + Math.cos(bd * 8 + b) * .006 * t;
        o.c = mx(mx([222, 164, 98], [212, 138, 62], t * 1.3), [142, 68, 22], sm(.40, 1, t) * sm(.24, .66, v) * (b >= 9 ? 1 : .85)); if (b < 0) o.c = [150, 88, 42];
        o.s = .85 * sm(.3, .9, t) * sm(1, .7, r); for (i = 0; i < sp.length; i++) { var dx = x - sp[i][0], dy = y - sp[i][1]; if (dx * dx + dy * dy < sp[i][2] * sp[i][2] && t < .90) { o.c = [66, 42, 26]; o.s = 0; } }
      };
    },
    loaf: function () {
      return function (x, y, o) {
        var c = Math.cos(.32), s = Math.sin(.32), u = x * c + y * s, v = -x * s + y * c, r = Math.pow(Math.pow(Math.abs(u) / .70, 2.2) + Math.pow(Math.abs(v) / .90, 2.2), 1 / 2.2) + (F(x * 3, y * 3, 2) - .5) * .05; if (r > 1) return;
        o.a = 1; var h = Math.sqrt(1 - r * r) * .74, sc = u - .06 - .10 * Math.sin((v + .1) * 1.7), end = sm(.92, .72, Math.abs(v)); // the long score
        var fl = F(u * 5 + 9, v * 5, 3), bl = F(x * 15 + 3, y * 15, 2);
        if (sc < 0) { h += .11 * end * Math.exp(sc * 5.5); o.c = mx(mx([134, 66, 26], [84, 38, 16], fl * 1.1), [176, 98, 46], sm(.50, .80, bl) * .6); h += sm(.50, .80, bl) * .022; o.s = .14; o.c = mx(o.c, [48, 22, 12], end * sm(-.07, -.005, sc) * .8); }
        else { h -= .10 * end * Math.exp(-sc * 6); h += (F(u * 13, v * 4, 3) - .5) * .075; o.c = mx([224, 166, 92], [170, 98, 42], sm(.3, .75, F(u * 9, v * 3 + 4, 3))); o.c = mx(o.c, [120, 62, 26], sm(.22, .62, sc) * .7); o.s = .08; }
        var dust = sm(.50, .72, F(x * 3.4 + 20, y * 3.4, 3)) * sm(1, .7, r) * (.35 + .65 * sm(.4, .6, N(x * 30, y * 30))); o.c = mx(o.c, [236, 216, 188], dust * (sc < 0 ? .42 : .2)); o.h = h;
      };
    },
    cookie: function () {
      var ch = dots(12, 71, .065, .115, function (x, y) { return x * x + y * y < .44; }, .27);
      return function (x, y, o) {
        var th = Math.atan2(y, x), r = Math.sqrt(x * x + y * y) / (.81 + .014 * Math.sin(th * 3 + 1) + .008 * Math.sin(th * 8)); if (r > 1) return;
        o.a = 1; var wx = x + (F(x * 3, y * 3, 2) - .5) * .5, wy = y + (F(x * 3 + 9, y * 3, 2) - .5) * .5, cr = Math.abs(N(wx * 1.7 + 5, wy * 1.7 + 2) - .5) * 2, crack = sm(.12, .0, cr) * sm(1, .8, r) * (.5 + .5 * N(x * 9, y * 9)); o.h = Math.pow(1 - Math.pow(r, 5), .5) * .20 + F(x * 5, y * 5, 3) * .11 - crack * .05;
        o.c = mx(mx([232, 174, 98], [206, 134, 62], F(x * 5, y * 5 + 8, 3) * 1.3), [164, 92, 38], sm(.62, 1, r) * .85); o.c = mx(o.c, [168, 98, 44], crack * .55); o.s = .10;
        for (var i = 0; i < ch.length; i++) { var q = ch[i], dx = x - q[0], dy = y - q[1], c = Math.cos(q[3]), s = Math.sin(q[3]), a = Math.abs(dx * c + dy * s), b = Math.abs(-dx * s + dy * c) * 1.35, m = Math.max(a, b, (a + b) * .74) + (N(x * 20, y * 20) - .5) * .02; if (m < q[2]) { o.h += .035 + sm(q[2], q[2] * .6, m) * .035; o.c = mx([86, 44, 24], [52, 24, 14], N(x * 9, y * 9)); o.s = .55; } }
      };
    },
    scone: function () {
      var P = [[-1.12, .52], [.98, .86], [.42, -1.08]], E = P.map(function (a, i) { var b = P[(i + 1) % 3], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy); return [dy / l, -dx / l, (a[0] * dy - a[1] * dx) / l]; }), sg = E[0][2] > 0 ? 1 : -1;
      return function (x, y, o) {
        var g = 0; E.forEach(function (e) { g += Math.exp(sg * (x * e[0] + y * e[1] - e[2]) * 9); }); var sd = Math.log(g) / 9 + .07 + (F(x * 3, y * 3, 3) - .5) * .10; if (sd > 0) return;
        o.a = 1; var t = Math.min(1, -sd / .22), lump = F(x * 5 + 3, y * 5, 4); o.h = Math.sqrt(1 - (1 - t) * (1 - t)) * .34 + lump * .20 + F(x * 16, y * 16, 2) * .035;
        o.c = mx(mx([232, 180, 108], [204, 134, 62], sm(.3, .7, lump)), [160, 88, 36], sm(.32, 0, t) * .9 + sm(.62, .8, lump) * .35); o.s = .06;
        var d = drizzle(x, y, 1.0, .27, .058, 2) * sm(.02, .13, t); if (d > .02) { o.h += d * .05; o.c = mx(o.c, [250, 228, 216], sm(.1, .5, d) * .97); o.s = .45 * d; }
      };
    },
    muffin: function () {
      var B = dots(14, 17, .05, .105, function (x, y) { return x * x + y * y < .30; }, .17);
      return function (x, y, o) {
        var th = Math.atan2(y, x), r = Math.sqrt(x * x + y * y), pr = .80 + .07 * Math.pow(Math.abs(Math.cos(th * 2 + .5)), 2) + .010 * Math.sin(th * 24), mr = .66 + .012 * Math.sin(th * 5 + 2) + (F(x * 4, y * 4, 2) - .5) * .06;
        if (r < mr) { var q = r / mr, l = F(x * 5 + 40, y * 5, 4); o.a = 1; o.h = .34 + Math.sqrt(1 - q * q) * .36 + l * .20; o.c = mx(mx([236, 188, 112], [206, 136, 62], sm(.3, .66, l)), [146, 80, 34], sm(.6, .82, l) * .75 + sm(.8, 1, q) * .35); o.s = .12;
          for (var i = 0; i < B.length; i++) { var b = B[i], dx = x - b[0], dy = y - b[1], d = Math.sqrt(dx * dx + dy * dy) / b[2] + (N(x * 9, y * 9) - .5) * .35; if (d < 1.35) { var k = sm(1.35, .8, d); o.c = mx(o.c, mx([120, 74, 118], [40, 42, 92], sm(1.05, .75, d)), k * .95); o.h += d < .9 ? .05 * Math.sqrt(1 - d * d / .81) : -.02 * k; o.s = .4 * k; } }
          return; }
        if (r > pr) return; o.a = 1; o.h = .12 + r * .32 + .035 * Math.sin(th * 26) * sm(.6, .9, r) + .02 * Math.sin(th * 9 + r * 6); o.c = mx([214, 184, 138], [240, 220, 184], sm(.62, .9, r)); o.s = .05;
      };
    },
    focaccia: function () {
      var D = dots(19, 23, .10, .16, function (x, y) { return Math.abs(x) < .66 && Math.abs(y) < .62; }), Z = dots(170, 5, .020, .027, function (x, y) { return Math.abs(x) < .78 && Math.abs(y) < .74; }), C = dots(34, 87, .03, .07, function (x, y) { return Math.abs(x) < .74 && Math.abs(y) < .70; }), gD = grid(D, 2), gZ = grid(Z), gC = grid(C);
      return function (x, y, o) {
        var qx = Math.abs(x) - .62, qy = Math.abs(y) - .56, sd = Math.sqrt(Math.pow(Math.max(qx, 0), 2) + Math.pow(Math.max(qy, 0), 2)) + Math.min(Math.max(qx, qy), 0) - .21 + (F(x * 4, y * 4, 2) - .5) * .06; if (sd > 0) return;
        o.a = 1; var t = Math.min(1, -sd / .16), h = Math.sqrt(1 - (1 - t) * (1 - t)) * .26 + F(x * 4 + 1, y * 4, 3) * .16, i, d, dx, dy, U = gD(x, y); for (i = 0; i < U.length; i++) { dx = x - U[i][0]; dy = y - U[i][1]; d = (dx * dx + dy * dy) / (U[i][2] * U[i][2]); if (d < 4) h -= .15 * Math.exp(-d * 1.6); }
        o.c = mx(mx([232, 172, 88], [204, 122, 46], F(x * 5 + 7, y * 5, 3) * 1.2), [138, 66, 24], sm(.42, .72, F(x * 3 + 2, y * 3 + 5, 3)) * .75 + sm(.35, 0, t) * .5); o.s = .42;
        U = gC(x, y); for (i = 0; i < U.length; i++) { var c = Math.cos(U[i][3]), s = Math.sin(U[i][3]); dx = x - U[i][0]; dy = y - U[i][1]; if (Math.pow((dx * c + dy * s) / U[i][2], 2) + Math.pow((-dx * s + dy * c) / .024, 2) < 1) { o.c = mx([92, 96, 40], [58, 34, 18], U[i][3] / 3.14); h += .014; o.s = .1; } }
        U = gZ(x, y); for (i = 0; i < U.length; i++) { c = Math.cos(U[i][3]); s = Math.sin(U[i][3]); dx = x - U[i][0]; dy = y - U[i][1]; var e = Math.pow((dx * c + dy * s) / U[i][2], 2) + Math.pow((-dx * s + dy * c) / (U[i][2] * .56), 2); if (e < 1) { o.c = [250, 232, 190]; h += .028 * Math.sqrt(1 - e); o.s = .2; } }
        o.h = h;
      };
    },
    cake: function () {
      var L = [[-.30, -.20, -.22], [.02, .02, -.10], [.34, .24, .03]];
      return function (x, y, o) {
        for (var i = L.length; i--;) { var c = Math.cos(L[i][2]), s = Math.sin(L[i][2]), dx = x - L[i][0], dy = y - L[i][1], u = dx * c + dy * s, v = -dx * s + dy * c, w = .43 + .03 * v, top = -.44 - .10 * Math.sqrt(Math.max(0, 1 - Math.pow(u / .46, 2))), sd = Math.max(Math.abs(u) - w, v - .42, top - v); var qx = Math.abs(u) - w + .09, qy = v - .33; if (qx > 0 && qy > 0) sd = Math.sqrt(qx * qx + qy * qy) - .09; sd += (F(x * 9 + i * 3, y * 9, 2) - .5) * .03; if (sd > 0) continue;
          o.a = 1; var cr = F(u * 11 + i * 9, v * 11, 3), ho = N(u * 19 + i, v * 19), e = sm(-.075, -.02, sd), tp = sm(.10, 0, v - top); o.h = i * .24 + .30 + cr * .035 - sm(.66, .8, ho) * .03; o.c = mx([232, 160, 74], [206, 124, 46], cr * 1.15); o.c = mx(o.c, [160, 86, 30], sm(.66, .8, ho) * .55); o.c = mx(o.c, [126, 64, 26], e); if (tp > .05) { o.c = mx(o.c, [246, 220, 208], tp * sm(.25, .55, N(u * 30, v * 30) + .2)); o.h += tp * .03; } o.s = .05; return; }
      };
    },
    swirl: function () {
      return function (x, y, o) {
        var th = Math.atan2(y, x), r = Math.sqrt(x * x + y * y) * (1 + .025 * Math.sin(th * 3 + 1) + .012 * Math.sin(th * 7)), pit = .235, z = r / pit - th / 6.2832, f = z - Math.floor(z); var tn = Math.floor(z) + th / 6.2832; if (tn > 3.05 || r > .84) return; if (tn > 2.75) { f = f / (1 - (tn - 2.75) / .30 + .001); if (f > 1) return; }
        o.a = 1; var pr = Math.sqrt(Math.max(0, 1 - Math.pow(f * 2 - 1, 2))); if (r < .1) pr = .8; o.h = Math.sqrt(Math.max(0, 1 - r * r / .78)) * .30 + pr * .17 + F(x * 9, y * 9, 2) * .03; o.c = mx(mx([232, 180, 108], [204, 130, 58], pr), [150, 80, 30], sm(.6, 1, pr) * .55 * F(x * 5, y * 5, 2) * 1.6); o.c = mx([84, 40, 18], o.c, sm(.10, .52, pr)); o.s = .35 * pr;
        var d = drizzle(x, y, .55, .25, .058, 6); if (d > .02) { o.h += d * .06; o.c = mx(o.c, ice, sm(.1, .5, d) * .97); o.s = .55 * d; }
      };
    }
  };
  function bake(cv, kind) {
    var W = cv.width, n = W, f = K[kind](), h = new Float32Array(n * n), c = new Float32Array(n * n * 3), a = new Float32Array(n * n), g = new Float32Array(n * n), x, y, i, o = {};
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) { o.a = 0; o.h = 0; o.s = 0; f((x + .5) / n * 2.06 - 1.03, (y + .5) / n * 2.06 - 1.03, o); i = y * n + x; if (o.a) { a[i] = 1; h[i] = o.h; c[i * 3] = o.c[0]; c[i * 3 + 1] = o.c[1]; c[i * 3 + 2] = o.c[2]; g[i] = o.s; } }
    // hollows are darker: height against its own blur
    var b = h.slice(), t = new Float32Array(n * n), R = Math.max(2, n * .022 | 0), k, pass; for (pass = 0; pass < 2; pass++) { for (y = 0; y < n; y++) { var s = 0; for (x = -R; x < n; x++) { s += b[y * n + Math.min(n - 1, x + R)] - (x - R - 1 >= 0 ? b[y * n + x - R - 1] : 0); if (x >= 0) t[y * n + x] = s / (2 * R + 1); } } for (x = 0; x < n; x++) { s = 0; for (y = -R; y < n; y++) { s += t[Math.min(n - 1, y + R) * n + x] - (y - R - 1 >= 0 ? t[(y - R - 1) * n + x] : 0); if (y >= 0) b[y * n + x] = s / (2 * R + 1); } } }
    var q = document.createElement('canvas'); q.width = q.height = n; var G = q.getContext('2d'), im = G.createImageData(n, n), D = im.data, sc = n / 2.06, lx = -.50, ly = -.62, lz = .605;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) { i = y * n + x; if (!a[i]) continue; var l = x && a[i - 1] ? h[i - 1] : h[i] - .02, r = x < n - 1 && a[i + 1] ? h[i + 1] : h[i] - .02, u = y && a[i - n] ? h[i - n] : h[i] - .02, d = y < n - 1 && a[i + n] ? h[i + n] : h[i] - .02, nx = (l - r) * .5 * sc, ny = (u - d) * .5 * sc, m = 1 / Math.sqrt(nx * nx + ny * ny + 1); nx *= m; ny *= m; var df = Math.max(0, nx * lx + ny * ly + m * lz), cav = Math.max(-.34, Math.min(.16, (h[i] - b[i]) * 3.4)), L = (.44 + .80 * df) * (1 + cav), hx = lx, hy = ly, hz = lz + 1, hl = Math.sqrt(hx * hx + hy * hy + hz * hz), sp = Math.pow(Math.max(0, (nx * hx + ny * hy + m * hz) / hl), 38) * g[i] * 120, w = 1 - L; k = i * 4; D[k] = c[i * 3] * (L + Math.max(0, w) * .10) + sp; D[k + 1] = c[i * 3 + 1] * L + sp * .94; D[k + 2] = c[i * 3 + 2] * (L - Math.max(0, w) * .08) + sp * .82; D[k + 3] = 255 * Math.min(1, ((x ? a[i - 1] : 0) + (x < n - 1 ? a[i + 1] : 0) + (y ? a[i - n] : 0) + (y < n - 1 ? a[i + n] : 0) + a[i]) / 4.4); }
    G.putImageData(im, 0, 0); var z = cv.getContext('2d'); z.clearRect(0, 0, W, W); z.save(); z.shadowColor = 'rgba(58,34,20,.46)'; z.shadowBlur = n * .05; z.shadowOffsetX = n * .022; z.shadowOffsetY = n * .034; var p = n * .045; z.drawImage(q, p, p * .7, W - 2 * p, W - 2 * p); z.restore();
  }
  return bake;
}
(function client() {
  var bake = bakery(), tray = document.querySelector('.q1dt'); if (!tray) return;
  // the frame: two woods, joined at the corners with dovetails
  function wood(g, x, y, w, h, up, a, b, seed) {
    var n = up ? w : h, i, j; for (i = 0; i < n; i++) { var t = .5 + .5 * Math.sin(i * .55 + Math.sin(i * .13 + seed) * 3.1), v = Math.sin(i / n * Math.PI); g.fillStyle = 'rgb(' + a.map(function (q, k) { return Math.round((q + (b[k] - q) * t) * (.80 + .24 * Math.pow(v, .5))); }).join() + ')'; up ? g.fillRect(x + i, y, 1.5, h) : g.fillRect(x, y + i, w, 1.5); }
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.lineWidth = 1; for (j = 0; j < 9; j++) { g.strokeStyle = 'rgba(40,18,6,' + (.10 + .09 * (j % 3)) + ')'; g.beginPath(); var L = up ? h : w, o = (j + .5) / 9 * n; for (i = 0; i <= L; i += 14) { var q = o + Math.sin(i * .011 + seed + j) * n * .05 + Math.sin(i * .031 + j * 2) * n * .02; up ? g.lineTo(x + q, y + i) : g.lineTo(x + i, y + q); } g.stroke(); } g.restore();
  }
  function frame() {
    var cv = tray.querySelector('.q1dt__f'), r = tray.getBoundingClientRect(), s = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width), H = Math.round(r.height), T = parseFloat(getComputedStyle(tray).getPropertyValue('--t')); if (!W || (cv._w === W && cv._h === H)) return; cv._w = W; cv._h = H; cv.width = W * s; cv.height = H * s;
    var g = cv.getContext('2d'); g.scale(s, s); var D = [[112, 62, 32], [142, 84, 46]], M = [[214, 170, 112], [232, 194, 138]];
    wood(g, 0, 0, W, T, 0, D[0], D[1], 1); wood(g, 0, H - T, W, T, 0, D[0], D[1], 4); wood(g, 0, T, T, H - 2 * T, 1, M[0], M[1], 2); wood(g, W - T, T, T, H - 2 * T, 1, M[0], M[1], 5);
    [[0, 0, 1], [W - T, 0, 1], [0, H - T, -1], [W - T, H - T, -1]].forEach(function (c, ci) { // two tails of the light wood run up through the dark
      g.save(); g.beginPath(); [.27, .73].forEach(function (m) { var x = c[0] + T * m, a = T * .125, b = T * .205, y0 = c[2] > 0 ? T : H - T, y1 = c[2] > 0 ? 0 : H; g.moveTo(x - a, y0); g.lineTo(x - b, y1); g.lineTo(x + b, y1); g.lineTo(x + a, y0); g.closePath(); }); g.save(); g.clip(); wood(g, c[0], c[1], T, T, 1, M[0], M[1], ci + 7); g.restore(); g.strokeStyle = 'rgba(44,20,8,.62)'; g.lineWidth = 1.3; g.stroke(); g.restore();
    });
    g.strokeStyle = 'rgba(44,20,8,.55)'; g.lineWidth = 1.2; g.beginPath(); [[0, T, T, T], [W - T, T, W, T], [0, H - T, T, H - T], [W - T, H - T, W, H - T]].forEach(function (l) { g.moveTo(l[0], l[1]); g.lineTo(l[2], l[3]); }); g.stroke();
    g.fillStyle = 'rgba(255,246,226,.30)'; g.fillRect(0, 0, W, 1.6); g.fillRect(0, 0, 1.6, H);
  }
  frame(); if (window.ResizeObserver) new ResizeObserver(frame).observe(tray);
  var q = [].slice.call(tray.querySelectorAll('canvas[data-bake]')); (function next() { var c = q.shift(); if (!c) return; bake(c, c.dataset.bake); c.classList.add('in'); setTimeout(next, 16); })();
  // the list
  var n = {}, slip = document.querySelector('.q1ds'), line = slip.querySelector('[data-line]'), go = slip.querySelector('[data-go]'), clr = slip.querySelector('[data-clear]'), empty = line.textContent;
  function show() {
    var t = [], k; for (k in n) if (n[k]) t.push(n[k] + ' ' + k.toLowerCase()); line.textContent = t.length ? t.join(', ') : empty; slip.classList.toggle('on', !!t.length); clr.hidden = !t.length;
    go.href = 'mailto:' + slip.dataset.mail + '?subject=' + encodeURIComponent(slip.dataset.subject) + '&body=' + encodeURIComponent(t.length ? 'Hello, do you have these today?\n\n' + t.join('\n') + '\n\nThank you' : 'Hello, what is in the case today?');
    tray.querySelectorAll('button').forEach(function (b) { var c = n[b.dataset.t] || 0; b.classList.toggle('on', !!c); b.querySelector('em').textContent = c || ''; b.setAttribute('aria-label', 'Add ' + b.dataset.t + (c ? ', ' + c + ' on the list' : '')); });
  }
  tray.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; n[b.dataset.t] = (n[b.dataset.t] || 0) + 1; show(); });
  clr.addEventListener('click', function () { n = {}; show(); }); show();
  // the mark for now on the week
  var w = document.querySelector('.q1dw'); if (w) (function tick() { var ny = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })), h = ny.getHours() + ny.getMinutes() / 60, a = +w.dataset.a, b = +w.dataset.b; w.querySelectorAll('li').forEach(function (l) { var on = +l.dataset.d === ny.getDay(); l.classList.toggle('now', on); l.querySelector('u').style.left = on && h >= a && h <= b ? (h - a) / (b - a) * 100 + '%' : '-9999px'; }); setTimeout(tick, 60000); })();
})();})();