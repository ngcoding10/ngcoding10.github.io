window.HOURS = [[["11:00","20:00"]],null,null,null,[["16:00","20:00"]],[["16:00","20:00"]],[["11:00","19:00"]]];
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

(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2;
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function tint(h, k, a) { var c = rgb(h).map(function (v) { return Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)); }); return 'rgba(' + c.join(',') + ',' + (a == null ? 1 : a) + ')'; }
  function lum(h) { var c = rgb(h); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; }
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; }
  // one crown cap from above: crimped skirt, painted disc, a printed ring or star, a bright edge, now and then a dent or some rust
  var sprites = {};
  function cap(col, r, v) {
    var key = col + r + v; if (sprites[key]) return sprites[key];
    var S = r * 2.7, c = mk(S, S), g = c.getContext('2d'), R = rng(v * 977 + 13), m = S / 2, i, a, gr, lt = lum(col) > .62; for (i = 0; i < 4; i++) R();
    g.translate(m, m);
    g.save(); g.shadowColor = 'rgba(20,12,4,.55)'; g.shadowBlur = r * .28; g.shadowOffsetX = r * .13; g.shadowOffsetY = r * .24;
    g.beginPath(); for (i = 0; i <= 84; i++) { a = i / 84 * TAU + v; var q = r * (.955 + .055 * Math.cos(a * 21)); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } g.closePath();
    gr = g.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, tint(col, .42)); gr.addColorStop(.45, tint(col, -.18)); gr.addColorStop(1, tint(col, -.62)); g.fillStyle = gr; g.fill(); g.restore();
    g.lineWidth = Math.max(.6, r * .045); for (i = 0; i < 21; i++) { a = (i + .5) / 21 * TAU + v; g.strokeStyle = Math.sin(a) + Math.cos(a) < 0 ? 'rgba(255,255,255,.3)' : 'rgba(0,0,0,.36)'; g.beginPath(); g.moveTo(Math.cos(a) * r * .8, Math.sin(a) * r * .8); g.lineTo(Math.cos(a) * r * .97, Math.sin(a) * r * .97); g.stroke(); }
    gr = g.createRadialGradient(-r * .3, -r * .36, r * .05, 0, 0, r * .86); gr.addColorStop(0, tint(col, lt ? .75 : .3)); gr.addColorStop(.5, col); gr.addColorStop(1, tint(col, -.24)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * .82, 0, TAU); g.fill();
    var ink = lt ? 'rgba(30,20,12,.6)' : 'rgba(255,246,226,.78)', k = v % 7;
    g.strokeStyle = g.fillStyle = ink; g.lineWidth = r * .075;
    if (k === 1) { g.beginPath(); g.arc(0, 0, r * .56, 0, TAU); g.stroke(); }
    if (k === 3) { g.save(); g.rotate(v); g.beginPath(); for (i = 0; i < 10; i++) { a = i / 10 * TAU; q = r * (i % 2 ? .2 : .48); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.fill(); g.restore(); }
    if (k === 5) { g.save(); g.rotate(v * 2); g.fillRect(-r * .6, -r * .12, r * 1.2, r * .24); g.restore(); }
    if (k === 6) { g.save(); g.rotate(v); g.fillStyle = 'rgba(110,52,14,.4)'; for (i = 0; i < 9; i++) { g.beginPath(); g.arc((R() - .5) * r * 1.3, (R() - .5) * r * 1.3, r * (.05 + R() * .13), 0, TAU); g.fill(); } g.restore(); }
    if (k === 2) { gr = g.createLinearGradient(-r * .3, 0, r * .4, r * .3); gr.addColorStop(0, 'rgba(0,0,0,.34)'); gr.addColorStop(.5, 'rgba(0,0,0,0)'); gr.addColorStop(.55, 'rgba(255,255,255,.4)'); gr.addColorStop(.8, 'rgba(255,255,255,0)'); g.save(); g.rotate(v); g.fillStyle = gr; g.beginPath(); g.ellipse(0, r * .1, r * .6, r * .42, 0, 0, TAU); g.fill(); g.restore(); }
    g.strokeStyle = 'rgba(255,255,255,' + (lt ? .8 : .5) + ')'; g.lineWidth = r * .085; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, r * .74, Math.PI * 1.02, Math.PI * 1.52); g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.26)'; g.lineWidth = r * .06; g.beginPath(); g.arc(0, 0, r * .81, .1, 1.7); g.stroke();
    return (sprites[key] = c);
  }
  // a spent brass shell, lying along the line
  function shell(g, x, y, a, L, w) {
    g.save(); g.translate(x, y); g.rotate(a); var gr = g.createLinearGradient(0, -w / 2, 0, w / 2);
    [[0, '#6b430d'], [.2, '#d99f36'], [.38, '#fff2b8'], [.55, '#e0a53a'], [.85, '#8f5a14'], [1, '#3f2607']].forEach(function (s) { gr.addColorStop(s[0], s[1]); });
    g.shadowColor = 'rgba(15,8,2,.6)'; g.shadowBlur = w * .5; g.shadowOffsetY = w * .4; g.fillStyle = gr; g.fillRect(-L / 2, -w / 2, L * .94, w); g.shadowColor = 'transparent';
    g.fillRect(-L / 2, -w * .58, L * .08, w * 1.16); g.fillStyle = 'rgba(50,28,4,.75)'; g.fillRect(-L / 2 + L * .09, -w / 2, L * .045, w); g.fillStyle = '#2a1804'; g.beginPath(); g.ellipse(L / 2 - L * .06, 0, w * .16, w * .5, 0, 0, TAU); g.fill(); g.restore();
  }
  // reclaimed planks, painted, with the paint worn through in places
  function planks(g, x, y, w, h, n, col, seed) {
    var R = rng(seed), ph = h / n, i, j, k;
    var ends = []; for (i = 0; i < n; i++) ends.push([x + (R() - .5) * w * .022, x + w + (R() - .5) * w * .022]);
    g.save(); g.shadowColor = 'rgba(48,38,26,.55)'; g.shadowBlur = h * .035; g.shadowOffsetX = h * .008; g.shadowOffsetY = h * .03; g.fillStyle = '#2b1a0d'; g.beginPath(); for (i = 0; i < n; i++) g.rect(ends[i][0], y + i * ph + 1, ends[i][1] - ends[i][0], ph - 2); g.fill(); g.restore();
    for (i = 0; i < n; i++) {
      var a = ends[i][0], b = ends[i][1], t = y + i * ph + 1.5, hh = ph - 3, base = R();
      g.save(); g.beginPath(); g.rect(a, t, b - a, hh); g.clip();
      g.fillStyle = tint('#a87a4c', (base - .5) * .3); g.fillRect(a, t, b - a, hh);
      g.fillStyle = tint(col, (base - .5) * .22, .86); g.fillRect(a, t, b - a, hh);
      var kx = a + (b - a) * (.15 + R() * .7), ky = t + hh * (.3 + R() * .4);
      for (j = 0; j < 26; j++) { var yy = t + hh * (j + R()) / 26, up = R() < .5; g.strokeStyle = up ? 'rgba(255,240,214,' + (.05 + R() * .12) + ')' : 'rgba(28,14,4,' + (.06 + R() * .2) + ')'; g.lineWidth = .8 + R() * 1.8; g.beginPath(); g.moveTo(a, yy); for (k = 1; k <= 22; k++) { var xx = a + (b - a) * k / 22, dx = (xx - kx) / 46, push = Math.exp(-dx * dx) * 13 * (yy > ky ? 1 : -1); g.lineTo(xx, yy + push + Math.sin(k * .7 + j) * 1.6); } g.stroke(); }
      g.fillStyle = 'rgba(40,20,6,.55)'; g.beginPath(); g.ellipse(kx, ky, 13, 8, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(40,20,6,.4)'; g.lineWidth = 2; g.beginPath(); g.ellipse(kx, ky, 19, 12, 0, 0, TAU); g.stroke();
      for (j = 0; j < 34; j++) { g.fillStyle = tint('#c79a68', (R() - .5) * .5, .5 + R() * .4); var sx = a + R() * (b - a), sw = 12 + R() * R() * 120; g.beginPath(); g.ellipse(sx, t + R() * hh, sw * .5, 1 + R() * 2.4, 0, 0, TAU); g.fill(); }
      var gr = g.createLinearGradient(0, t, 0, t + hh); gr.addColorStop(0, 'rgba(255,244,220,.3)'); gr.addColorStop(.08, 'rgba(255,255,255,0)'); gr.addColorStop(.84, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(18,8,0,.5)'); g.fillStyle = gr; g.fillRect(a, t, b - a, hh);
      [a, b].forEach(function (e, z) { gr = g.createLinearGradient(e, 0, e + (z ? -1 : 1) * w * .05, 0); gr.addColorStop(0, 'rgba(18,8,2,.82)'); gr.addColorStop(.35, 'rgba(40,20,6,.4)'); gr.addColorStop(1, 'rgba(40,20,6,0)'); g.fillStyle = gr; g.fillRect(a, t, b - a, hh); var nx = e + (z ? -1 : 1) * w * .022; [.27, .73].forEach(function (f) { g.fillStyle = 'rgba(0,0,0,.6)'; g.beginPath(); g.arc(nx + 1.5, t + hh * f + 2, w * .0046, 0, TAU); g.fill(); g.fillStyle = '#8f8a83'; g.beginPath(); g.arc(nx, t + hh * f, w * .0043, 0, TAU); g.fill(); g.fillStyle = '#e5e1da'; g.beginPath(); g.arc(nx - 1.4, t + hh * f - 1.6, w * .0016, 0, TAU); g.fill(); }); });
      g.restore();
    }
  }
  function grid(x0, y0, x1, y1, r) { var out = [], dy = r * 1.75, row = 0; for (var y = y0 + r; y < y1; y += dy, row++) for (var x = x0 + r + (row % 2 ? r * 1.015 : 0); x < x1; x += r * 2.03) out.push([x, y]); return out; }
  function put(g, col, r, x, y, v, sx) { var s = cap(col, r, v), w = s.width; if (sx == null) g.drawImage(s, x - w / 2, y - w / 2); else g.drawImage(s, x - w / 2 * sx, y - w / 2, w * sx, w); }

  /* the bridge */
  var cv = document.querySelector('[data-bridge]');
  if (cv) {
    var W = 1400, H = 880, g = cv.getContext('2d'), X0 = 40, Y0 = 26, PW = W - 80, PH = H - 92, r = 12.6, T = 700;
    var arch = function (cx) { return function (x, y) { var hw = 58, sp = 366; if (x < cx - hw || x > cx + hw || y > 566) return false; if (y >= sp) return true; var R2 = hw * 1.62, a = cx + hw - R2, b = cx - hw + R2; return Math.hypot(x - a, y - sp) < R2 && Math.hypot(x - b, y - sp) < R2; }; };
    var A1 = arch(T - 91), A2 = arch(T + 91), items = [];
    var tower = function (x, y) { var dx = Math.abs(x - T); if (y < 138) return false; if (y < 196) return dx < 230; if (y < 640) return dx < 206 && !A1(x, y) && !A2(x, y); return dx < 222; };
    var cable = function (x) { var u = Math.max(0, Math.min(1, (Math.abs(x - T) - 196) / 470)); return 172 + 404 * (1 - Math.pow(1 - u, 1.9)); };
    var i = 0, R = rng(41);
    grid(X0 + 14, Y0 + 14, W - X0 - 14, Y0 + PH - 12, r).forEach(function (p) {
      var x = p[0], y = p[1], part = -1; if (Math.hypot(x - 1128, y - 214) < 112) part = 2; if (tower(x, y)) part = 1; else if (y > 706) part = 3; else if (y > 590 && y < 640) part = 1;
      if (part > -1) items.push([x + (R() - .5) * 1.4, y + (R() - .5) * 1.4, part, Math.floor(R() * 21), R()]);
    });
    var paint = function (cols) {
      var c = mk(W, H), q = c.getContext('2d'); planks(q, X0, Y0, PW, PH, 7, cols[0], 77);
      var wire = lum(cols[0]) > .5 ? 'rgba(24,18,12,' : 'rgba(250,240,218,', k, s, x;
      q.lineWidth = 2.6; for (s = -1; s < 2; s += 2) for (k = 1; k < 13; k++) { x = T + s * (204 + k * 36); if (x < X0 + 24 || x > W - X0 - 24) continue; q.strokeStyle = 'rgba(0,0,0,.3)'; q.beginPath(); q.moveTo(x + 3, cable(x) + 4); q.lineTo(x + 3, 600); q.stroke(); q.strokeStyle = wire + '.9)'; q.beginPath(); q.moveTo(x, cable(x)); q.lineTo(x, 600); q.stroke(); if (k < 12) { x = T + s * (204 + k * 40); q.strokeStyle = wire + '.62)'; q.beginPath(); q.moveTo(T + s * 190, 186); q.lineTo(x, 600); q.stroke(); } }
      items.forEach(function (m) { put(q, mix(cols[m[2]], m[4]), r, m[0], m[1], m[3]); });
      for (s = -1; s < 2; s += 2) { x = 214; while (x < 640) { var a = T + s * x, b = T + s * (x + 9), dy = cable(b) - cable(a), an = Math.atan2(dy, b - a), st = 33 * Math.cos(Math.atan2(Math.abs(dy), 9)); var cx = T + s * (x + st / 2); shell(q, cx, cable(cx), an, 32, 11); x += st; } }
      for (x = X0 + 30; x < W - X0 - 20; x += 33) if (Math.abs(x - T) > 226) shell(q, x, 652, 0, 32, 10);
      for (x = T - 206; x < T + 215; x += 33) shell(q, x + 1, 206, 0, 32, 10);
      return c;
    };
    var memo = {}; function mix(c, k) { var key = c + (k * 5 | 0); if (memo[key]) return memo[key]; var f = ((k * 5 | 0) - 2) * .055, v = rgb(c).map(function (z) { z = f > 0 ? z + (255 - z) * f : z * (1 + f); return Math.max(0, Math.min(255, Math.round(z))).toString(16).padStart(2, '0'); }); return (memo[key] = '#' + v.join('')); }
    var now, cols, run = 0;
    var show = function (n, quick) {
      var from = now, old = cols, next = paint(n); cols = n.slice(); now = next; var id = ++run;
      if (quick || calm || !from) { g.clearRect(0, 0, W, H); g.drawImage(next, 0, 0); return; }
      var t0 = 0, band = 230; (function f(t) { if (id !== run) return; t0 = t0 || t || 0; var u = Math.min(1, ((t || 0) - t0) / 950), x = u * (W + band) - 0; g.clearRect(0, 0, W, H); g.drawImage(from, 0, 0);
        var cut = Math.max(0, Math.min(W, x - band / 2)); if (cut) { g.save(); g.beginPath(); g.rect(0, 0, cut, H); g.clip(); g.clearRect(0, 0, cut, H); g.drawImage(next, 0, 0); g.restore(); }
        items.forEach(function (m) { var k = (x - m[0]) / band; if (k <= 0 || k >= 1) return; put(g, mix((k < .5 ? old : cols)[m[2]], m[4]), r, m[0], m[1] - Math.sin(k * Math.PI) * 9, m[3], Math.max(.06, Math.abs(Math.cos(k * Math.PI)))); });
        if (u < 1) requestAnimationFrame(f); else { g.clearRect(0, 0, W, H); g.drawImage(next, 0, 0); } })();
    };
    var card = document.querySelector('.q1vd-c'), sets = card.querySelectorAll('[data-set]'), own = card.querySelector('[data-own]'), box = card.querySelector('.q1vd-o'), go = card.querySelector('[data-go]'), pr = card.querySelector('[data-price]');
    show(JSON.parse(sets[0].dataset.set), true);
    var press = function (b, mine) { card.querySelectorAll('.q1vd-s button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); box.hidden = !mine; go.href = b.dataset.href; go.textContent = mine ? go.dataset.b : go.dataset.a; pr.textContent = mine ? pr.dataset.b : pr.dataset.a; };
    var marks = function () { box.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', cols[o.dataset.p] === o.dataset.c); }); };
    sets.forEach(function (b) { b.addEventListener('click', function () { press(b); show(JSON.parse(b.dataset.set)); }); });
    own.addEventListener('click', function () { press(own, true); var c = [].map.call(box.querySelectorAll('fieldset'), function (f, k) { return f.querySelectorAll('button')[[1, 5, 3, 0][k]].dataset.c; }); show(c); marks(); });
    box.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var c = cols.slice(); c[b.dataset.p] = b.dataset.c; show(c); marks(); });
  }

  /* the collections, made the same way. Shapes are drawn on a 400 x 400 sheet */
  var P2 = function (s) { return new Path2D(s); };
  var turn = function (x, y, a) { x -= 200; y -= 200; return [x * Math.cos(a) - y * Math.sin(a) + 200, x * Math.sin(a) + y * Math.cos(a) + 200]; };
  var ART = {
    mic: { wood: '#c9a6d6', turn: .62, parts: [[P2('M146 176h108l-22 222q-32 14-64 0z'), '#1a1714'], [P2('M140 160h120v26H140z'), '#e8b23a'], [P2('M200 8a78 78 0 0 1 78 78v66q-78 20-156 0V86a78 78 0 0 1 78-78z'), '#d9d6cf']] },
    trumpet: { wood: '#1d4f9c', turn: -.3, parts: [[P2('M-50 128h26v64h-26zM-30 144h300q66-4 120-88l26 6v196l-26 6q-54-84-120-88H-30z'), '#e8aa2c'], [P2('M40 172h30v46q0 32 30 32h178q30 0 30-32v-46h30v54q0 54-54 54H94q-54 0-54-54z'), '#e8aa2c'], [P2('M108 110h34v150h-34zM158 110h34v150h-34zM208 110h34v150h-34z'), '#fbf0d6'], [P2('M106 78h38v24h-38zM156 78h38v24h-38zM206 78h38v24h-38z'), '#d3202f']] },
    crown: { wood: '#6b1d2a', parts: [[P2('M58 306 34 126l84 78 82-132 82 132 84-78-24 180z'), '#e9b233'], [P2('M58 300h284v44H58z'), '#141210'], [P2('M200 222l34 38-34 38-34-38z'), '#2b6bd0'], [P2('M108 240l20 24-20 24-20-24zM292 240l20 24-20 24-20-24z'), '#d2202e']] },
    heart: { wood: '#e6dfd0', parts: [[P2('M200 362C66 268 26 196 44 126 62 62 150 44 200 118 250 44 338 62 356 126 374 196 334 268 200 362z'), '#c8182a'], [P2('M196 118l-24 58 44 36-40 50 28 100h22l-22-92 42-54-44-38 20-52z'), '#1a1412']] },
    glove: { wood: '#2f7f74', parts: [[P2('M112 288h156v90H112z'), '#f3eee2'], [P2('M112 316h156v20H112z'), '#141210'], [P2('M106 282q-34-62-34-132C76 62 138 24 206 26q92 6 100 100 4 86-38 156z'), '#cf2230'], [P2('M250 158q24-56 72-46 42 14 32 66-14 54-84 76-30-40-20-96z'), '#8d101b']] },
    face: { wood: '#e0a92f', parts: [[P2('M196 28a150 150 0 1 1-1 0zM196 56a122 122 0 1 0 1 0z'), '#f6efdf'], [P2('M112 392q6-58 38-78-52-46-46-130Q112 84 208 86q84 4 90 78l26 52q4 10-12 14 2 22-4 34 8 34-22 40l-40 2q-8 40 34 86z'), '#17120f'], [P2('M104 184Q112 84 208 86q60 3 82 44-46-8-70 12-26 24-20 74-34 6-52 60-46-32-44-92z'), '#7a2fa8']] }
  };
  var draw = function (c) {
    var A = ART[c.dataset.tile], w = c.width, h = c.height, q = c.getContext('2d'), m = w * .03, R = rng(c.dataset.tile.length * 91 + 7), k = Math.min(w, h) / 440, ox = w / 2 - 200 * k, oy = (h - m * .9) / 2 - 200 * k, rr = (c.dataset.tile === 'trumpet' ? 6.3 : w > 500 ? 7.2 : 8.2) * k;
    planks(q, m, m * .7, w - m * 2, h - m * 2.6, 5, A.wood, 17 + c.dataset.tile.length * 5);
    grid(m * 2, m * 1.6, w - m * 2, h - m * 2.8, rr).forEach(function (p) { var u = turn((p[0] - ox) / k, (p[1] - oy) / k, -(A.turn || 0)), hit = null; A.parts.forEach(function (s) { if (q.isPointInPath(s[0], u[0], u[1])) hit = s[1]; }); if (hit) put(q, tw(hit, R()), rr, p[0], p[1], Math.floor(R() * 21)); else R(); });
    if (c.dataset.tile === 'mic') for (var i = 0; i < 11; i++) { var z = turn(200, 216 + i * 16, .62); shell(q, ox + z[0] * k, oy + z[1] * k, .62, 34 * k, 10 * k); }
  };
  function tw(c, k) { var f = ((k * 5 | 0) - 2) * .06; return '#' + rgb(c).map(function (z) { z = f > 0 ? z + (255 - z) * f : z * (1 + f); return Math.max(0, Math.min(255, Math.round(z))).toString(16).padStart(2, '0'); }).join(''); }
  var tiles = document.querySelectorAll('[data-tile]');
  (function next(i) { if (i < tiles.length) { draw(tiles[i]); setTimeout(function () { next(i + 1); }, 16); } })(0);
})();
