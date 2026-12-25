window.HOURS = [[["10:00","22:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]],[["08:00","24:00"]]];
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

(function client() {
  var P = {
    bdx: [[0, 3.9], [1.2, 4.4], [3.2, 4.4], [3.9, 3.8], [22, 4.1], [27, 5.4], [31, 9], [34.5, 11.8], [38.5, 12.7], [97, 12.7], [99.2, 12.1], [100, 10.6]],
    bgy: [[0, 3.9], [1.2, 4.4], [3.2, 4.4], [3.9, 3.8], [19, 4.2], [30, 6.8], [42, 11.4], [51, 13.9], [58, 14.5], [97, 14.5], [99.2, 13.8], [100, 12.2]],
    spk: [[0, 3], [1.2, 4.7], [4, 5], [6.4, 4.3], [7.6, 4.8], [9, 5.1], [11, 4.6], [24, 5.1], [36, 8.8], [47, 13], [56, 15], [97, 15.1], [99.2, 14.4], [100, 12.8]],
    vod: [[0, 4.3], [6, 4.4], [6.6, 4], [16, 4.2], [19.5, 5.2], [22.6, 10], [25.4, 13.3], [29.5, 14], [97.5, 14], [99.4, 13.3], [100, 12]],
    teq: [[0, 6.2], [1, 6.8], [9, 6.6], [9.6, 5.1], [21, 5.5], [25, 7.8], [30, 14.5], [35, 18.8], [41, 20], [92, 19.2], [98, 17.8], [100, 15.4]],
    squ: [[0, 4.8], [1, 5.3], [8.6, 5.3], [9.2, 4.3], [21, 4.6], [24.6, 6.6], [28.4, 13], [32, 15.4], [36, 15.9], [97, 15.9], [99.3, 15.2], [100, 14]],
    tal: [[0, 5], [1.4, 5.8], [9, 5.4], [9.8, 4.2], [21, 4.5], [28, 6.4], [33, 9.8], [39, 11.4], [97, 13.4], [99.3, 12.8], [100, 11.4]]
  };
  var LB = { bdx: [48, 87], bgy: [60, 91], spk: [61, 90], vod: [39, 88], teq: [47, 87], squ: [44, 88], tal: [46, 86] };
  function hex(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function rad(p, y) { // smooth between the points, no overshoot
    var i = 1; while (i < p.length - 1 && p[i][0] < y) i++; var a = p[i - 1], b = p[i], t = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
    var m = function (q) { if (q <= 0 || q >= p.length - 1) return 0; var l = (p[q][1] - p[q - 1][1]) / (p[q][0] - p[q - 1][0]), r = (p[q + 1][1] - p[q][1]) / (p[q + 1][0] - p[q][0]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); }, d = b[0] - a[0], t2 = t * t, t3 = t2 * t;
    return a[1] * (2 * t3 - 3 * t2 + 1) + m(i - 1) * d * (t3 - 2 * t2 + t) + b[1] * (3 * t2 - 2 * t3) + m(i) * d * (t3 - t2);
  }
  function label(o, w, h) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'), ink = o.ink || '#24301f', i;
    g.fillStyle = o.label || '#f6efdc'; g.fillRect(0, 0, w, h);
    for (i = 0; i < w * h / 160; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.10)' : 'rgba(60,40,10,.045)'; g.fillRect(Math.random() * w, Math.random() * h, 2, 1); }
    var m = w * .5, vis = w * .60; g.textAlign = 'center'; g.strokeStyle = o.band || ink; g.fillStyle = ink;
    if (o.band) { g.fillStyle = o.band; g.fillRect(0, 0, w, h * .10); g.fillRect(0, h * .93, w, h * .07); } else { g.lineWidth = Math.max(1, h * .008); g.beginPath(); g.moveTo(0, h * .055); g.lineTo(w, h * .055); g.moveTo(0, h * .945); g.lineTo(w, h * .945); g.stroke(); }
    var y = h * (o.band ? .25 : .205), small = Math.min(h * .078, vis * .125); g.fillStyle = o.band || ink; g.font = '600 ' + small + 'px "Hanken Grotesk",sans-serif';
    if (o.k) { while (g.measureText(o.k).width > vis * .94) { small *= .94; g.font = '600 ' + small + 'px "Hanken Grotesk",sans-serif'; } g.fillText(o.k, m, y); }
    g.fillStyle = ink; var big = h * .30; o.l.forEach(function (t) { g.font = '400 ' + big + 'px Gloock,serif'; var q = g.measureText(t).width; if (q > vis) big *= vis / q; }); big = Math.min(big, h * .52 / o.l.length); g.font = '400 ' + big + 'px Gloock,serif';
    var top = h * .54 - (o.l.length - 1) * big * .5 + big * .26; o.l.forEach(function (t, i) { g.fillText(t, m, top + i * big * 1.0); });
    g.globalAlpha = .8; g.font = '500 ' + small * .96 + 'px "Hanken Grotesk",sans-serif'; g.fillText(o.s, m, h * .865); g.globalAlpha = 1;
    return c;
  }
  function paint(cv) {
    var o = JSON.parse(cv.dataset.q1wb), W = cv.width, H = cv.height, p = P[o.shape], k = (o.k2 || 1), bh = H * .965 * k, U = bh / 100, X = W / 2, Y0 = H * .975 - bh, x, y, i;
    var maxR = Math.max.apply(null, p.map(function (q) { return q[1]; })); if (maxR * U > W * .49) { U = W * .49 / maxR; bh = U * 100; Y0 = H * .975 - bh; }
    var g = cv.getContext('2d'), im = g.createImageData(W, H), D = im.data, G = hex(o.glass), L = o.liquid && hex(o.liquid), C = hex(o.cap), ST = o.stop && hex(o.stop), capTo = o.capTo || 0, stopTo = o.stop ? 9.4 : 0, fill = o.fill || 27, lb = LB[o.shape];
    for (y = 0; y < H; y++) {
      var v = (y + .5 - Y0) / U; if (v < 0 || v > 100) continue; var r = rad(p, v) * U, sh = rad(p, Math.min(100, v + 1.4)) - rad(p, Math.max(0, v - 1.4));
      for (x = Math.max(0, Math.floor(X - r - 1)); x < Math.min(W, X + r + 1); x++) {
        var u = (x + .5 - X) / r, au = Math.abs(u), cov = Math.max(0, Math.min(1, r - Math.abs(x + .5 - X) + .5)); if (!cov) continue; if (au > 1) { u = u > 0 ? 1 : -1; au = 1; }
        var nz = Math.sqrt(1 - u * u), e = au * au * au, c, a = 1, spec;
        var hl = Math.exp(-Math.pow((u + .60) / .085, 4)), hr = Math.exp(-Math.pow((u - .80) / .05, 2));
        if (v < stopTo) { var gr = .86 + .14 * Math.sin(u * 9 + Math.sin(v * 1.3) * 1.4); c = ST.map(function (q) { return q * gr * (.42 + .72 * Math.max(0, nz * .8 - u * .5)); }); spec = hl * 40; }
        else if (v < capTo) { var lit = .34 + .8 * Math.max(0, nz * .78 - u * .55), rg = v > capTo - 1 ? .72 : 1; c = C.map(function (q) { return q * lit * rg; }); spec = hl * 110 + hr * 34; }
        else if (L) {
          if (v > fill) { var t = .97 - .5 * e + .10 * Math.exp(-Math.pow((u - .3) / .34, 2)), deep = v > 97 ? .72 : 1; c = L.map(function (q) { return q * t * deep; }); a = o.pale ? .62 + .36 * e : .93; if (v < fill + .5) { c = c.map(function (q) { return q * .8; }); } }
          else { c = G.map(function (q) { return q * (1 - .55 * e); }); a = .26 + .62 * e; }
          if (v > 97.2) { c = c.map(function (q, i) { return q * .8 + G[i] * .15; }); a = Math.max(a, .85); } spec = hl * 175 + hr * 95;
        } else { var glow = Math.exp(-Math.pow((u - .34) / .30, 2)) * (.5 + .5 * Math.max(0, Math.min(1, (v - 27) / 16))); c = G.map(function (q, i) { return q * (.40 + .52 * (1 - e)) + q * glow * .85; }); spec = hl * 150 + hr * 62; }
        if (au > .955) spec += 26;
        spec *= 1 - Math.min(.75, Math.abs(sh) * .09); if (v > 92) spec *= Math.max(.2, 1 - (v - 92) * .11);
        i = (y * W + x) * 4; if (spec && a < 1) a = Math.min(1, a + spec / 300);
        D[i] = c[0] + spec; D[i + 1] = c[1] + spec; D[i + 2] = c[2] + spec; D[i + 3] = 255 * a * cov;
      }
    }
    g.putImageData(im, 0, 0);
    // the label, wrapped round the glass
    var lt = Y0 + lb[0] * U, lh = (lb[1] - lb[0]) * U, R = rad(p, (lb[0] + lb[1]) / 2) * U, TH = 1.30, lw = Math.round(2 * TH * R), lc = label(o, lw, Math.round(lh));
    for (x = Math.ceil(-R * Math.sin(TH)); x < R * Math.sin(TH); x++) { var th = Math.asin(x / R), s = (th / TH + 1) / 2 * lw, dw = 1 / Math.cos(th) * 1; g.drawImage(lc, Math.max(0, Math.min(lw - 1, s)), 0, Math.min(dw, 4), lc.height, X + x, lt + Math.cos(th) * R * .035, 1.02, lh); var li = .50 + .56 * Math.max(0, Math.cos(th) * .84 - Math.sin(th) * .48); if (li < 1) { g.fillStyle = 'rgba(30,24,8,' + (1 - li) * .85 + ')'; g.fillRect(X + x, lt + Math.cos(th) * R * .035, 1.02, lh); } }
    if (!o.flat) { g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(X - R * .70, lt + R * .03, R * .16, lh); }
  }
  function small(cv) { paint(cv); }
  var hero = document.querySelector('.q1wh');
  function go() {
    var all = [].slice.call(document.querySelectorAll('canvas[data-q1wb]')), now = all.filter(function (c) { return c.closest('.q1ws__set.on'); }), later = all.filter(function (c) { return now.indexOf(c) < 0; });
    now.forEach(paint); (function next() { var c = later.shift(); if (!c) return; paint(c); setTimeout(next, 0); })();
  }
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('400 40px Gloock'), document.fonts.load('600 20px "Hanken Grotesk"')]).then(go, go); else go();
  if (hero) hero.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pick]'); if (!b) return; var i = +b.dataset.pick;
    hero.querySelectorAll('[data-pick]').forEach(function (q) { q.setAttribute('aria-pressed', q === b); });
    hero.querySelectorAll('.q1ws__set').forEach(function (q, n) { q.classList.toggle('on', n === i); q.toggleAttribute('inert', n !== i); });
    hero.querySelector('[data-say]').textContent = b.dataset.say;
  });
  document.querySelectorAll('.q1wg').forEach(function (w) {
    var out = w.querySelector('[data-cnt]');
    w.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-max]'); if (!b) return; var lo = +b.dataset.min, hi = +b.dataset.max, n = 0;
      w.querySelectorAll('[data-max]').forEach(function (q) { q.setAttribute('aria-pressed', q === b); });
      w.querySelectorAll('li[data-p]').forEach(function (l) { var ok = +l.dataset.p >= lo && +l.dataset.p < hi; l.hidden = !ok; if (ok) n++; });
      out.textContent = n === w.querySelectorAll('li[data-p]').length ? 'All ' + n : n + ' bottles';
    });
  });
})();