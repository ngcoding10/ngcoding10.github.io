window.HOURS = [[["11:00","15:00"]],null,[["10:00","17:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["9:00","17:00"]]];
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
  var h = document.querySelector('.q1hn'); if (!h) return; var A = (function painter() {
  var seed = 1; var R = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  var X = 150;
  var grad = function (g, y0, y1, st) { var q = g.createLinearGradient(0, y0, 0, y1); st.forEach(function (s) { q.addColorStop(s[0], s[1]); }); return q; };
  var side = function (g, x0, x1, st) { var q = g.createLinearGradient(x0, 0, x1, 0); st.forEach(function (s) { q.addColorStop(s[0], s[1]); }); return q; };
  var cape = function (g, c, sk, w, drop) {
    var y = 206 + (drop || 0);
    g.fillStyle = side(g, X - 26, X + 26, [[0, sk[2]], [0.35, sk[1]], [0.65, sk[1]], [1, sk[2]]]); g.beginPath(); g.moveTo(X - 24, 160); g.quadraticCurveTo(X - 23, y - 6, X - 36, y + 20); g.lineTo(X + 36, y + 20); g.quadraticCurveTo(X + 23, y - 6, X + 24, 160); g.fill();
    g.fillStyle = 'rgba(40,10,0,.28)'; g.beginPath(); g.ellipse(X, 178, 26, 14, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(X - 33, y); g.quadraticCurveTo(X, y + 14, X + 33, y); g.bezierCurveTo(X + 48, y + 16, X + w - 22, y + 20, X + w, y + 74); g.quadraticCurveTo(X + w + 12, y + 130, X + w + 16, 600); g.lineTo(X - w - 16, 600); g.quadraticCurveTo(X - w - 12, y + 130, X - w, y + 74); g.bezierCurveTo(X - w + 22, y + 20, X - 48, y + 16, X - 33, y); g.closePath();
    g.save(); g.shadowColor = 'rgba(0,40,40,.5)'; g.shadowBlur = 16; g.shadowOffsetY = 3; g.fillStyle = c[1]; g.fill(); g.restore(); g.save(); g.clip(); g.fillStyle = side(g, X - w, X + w, [[0, c[2]], [0.28, c[0]], [0.55, c[1]], [1, c[2]]]); g.fillRect(0, 0, 300, 600);
    g.lineCap = 'round'; for (var i = 0; i < 9; i++) { var t = (i - 4) / 4; g.strokeStyle = i % 2 ? c[3] : c[2]; g.globalAlpha = i % 2 ? 0.55 : 0.8; g.lineWidth = i % 2 ? 3 : 9; g.beginPath(); g.moveTo(X + t * 30, y + 18); g.quadraticCurveTo(X + t * w * 0.72, y + 70, X + t * (w + 8), 600); g.stroke(); }
    g.restore(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.beginPath(); g.moveTo(X - 33, y - 1); g.quadraticCurveTo(X, y + 13, X + 33, y - 1); g.stroke(); g.strokeStyle = c[2]; g.lineWidth = 7; g.beginPath(); g.moveTo(X - 35, y + 5); g.quadraticCurveTo(X, y + 20, X + 35, y + 5); g.stroke();
  };
  var skull = function (g, sk) { [-1, 1].forEach(function (s) { g.fillStyle = sk[1]; g.beginPath(); g.ellipse(X + s * 49, 140, 8, 15, s * 0.18, 0, 7); g.fill(); g.strokeStyle = sk[2]; g.lineWidth = 2; g.beginPath(); g.ellipse(X + s * 50, 140, 4.5, 10, s * 0.18, 0, 7); g.stroke(); }); g.fillStyle = side(g, X - 48, X + 48, [[0, sk[2]], [0.3, sk[1]], [0.55, sk[0]], [0.8, sk[1]], [1, sk[2]]]); g.beginPath(); g.moveTo(X - 47, 122); g.bezierCurveTo(X - 50, 48, X + 50, 48, X + 47, 122); g.bezierCurveTo(X + 47, 158, X + 34, 178, X + 24, 190); g.lineTo(X - 24, 190); g.bezierCurveTo(X - 34, 178, X - 47, 158, X - 47, 122); g.fill(); };
  // long hair falling from the crown. o: top, end, w0 (at the ears), w1 (at the hem), amp, freq, n, tones [[stops],[stops],[stops]], sheen, hem, pick(t) -> stops or null
  var fall = function (g, o) {
    var W = function (y) { var u = (y - o.top) / 66, d = u < 1 ? Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u))) : 1, v = Math.max(0, Math.min(1, (y - o.top - 50) / (o.end - o.top - 50))); return d * (o.w0 + (o.w1 - o.w0) * v * (o.curve ? Math.sin(v * o.curve) : 1)); };
    var E = function (t) { return o.end - (o.hem || 0) * t * t; }; var G = o.tones.map(function (s) { return grad(g, o.top, o.end, s); });
    var xy = function (t, y, ph) { return X + t * W(y) + Math.sin(y * o.freq + ph) * o.amp * Math.min(1, Math.max(0, (y - o.top - 30) / 70)); };
    var edge = function () { g.beginPath(); var y; for (y = o.top; y <= E(1); y += 6) g.lineTo(xy(-1, y, -2), y); for (var t = -1; t <= 1; t += 0.1) g.lineTo(X + t * W(E(t)), E(t)); for (y = E(1); y >= o.top; y -= 6) g.lineTo(xy(1, y, 2), y); g.closePath(); };
    g.save(); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 12; g.shadowOffsetY = 4; edge(); g.fillStyle = G[0]; g.fill(); g.restore(); g.lineCap = 'round';
    var line = function (t, a, b, ph) { g.beginPath(); for (var y = a; y < b; y += 8) g.lineTo(xy(t, y, ph), y); g.lineTo(xy(t, b, ph), b); g.stroke(); };
    for (var i = 0; i < o.n; i++) { var t = R() * 2 - 1, k = R(), c = o.pick && o.pick(t, R()); t *= 1.02; g.globalAlpha = 0.45 + R() * 0.5; g.strokeStyle = c ? grad(g, o.top, o.end, c) : G[k < 0.36 ? 0 : k < 0.76 ? 1 : 2]; g.lineWidth = c ? 1.6 + R() * 1.6 : 0.8 + R() * 1.5; line(t, o.top + R() * 3, E(t) - 8 + R() * 16, t * 2.4 + R() * 0.7); }
    (o.sheen || []).forEach(function (s) { for (var i = 0; i < s[2]; i++) { var t = (R() * 2 - 1) * 0.9, y = s[0] - t * t * 20, h = s[1] * (0.4 + R() * 0.8); g.globalAlpha = 0.2 + R() * 0.4; g.strokeStyle = grad(g, y - h, y + h, [[0, s[3] + '00'], [0.5, s[3]], [1, s[3] + '00']]); g.lineWidth = 0.9 + R() * 1.3; line(t, Math.max(o.top + 6, y - h), Math.min(E(t), y + h), t * 2.4 + 0.35); } });
    g.globalAlpha = 1; g.save(); edge(); g.clip(); g.fillStyle = side(g, X - o.w0 - 8, X + o.w0 + 8, [[0, 'rgba(0,0,0,.5)'], [0.25, 'rgba(0,0,0,0)'], [0.7, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.5)']]); g.fillRect(0, 0, 300, 590); g.restore();
  };
  var SK = { a: ['#f3cba8', '#e3ad84', '#b87a52'], b: ['#8a5a3c', '#6e432a', '#472817'], c: ['#6b4129', '#54301d', '#331b0f'], d: ['#d9a077', '#c4865b', '#8f5a38'], e: ['#f7d7bf', '#e9b99a', '#c08765'] };
  var K = ['#3a3d42', '#1f2125', '#0e0f11', '#5c6168'], D = ['#f0444d', '#cf1f2a', '#8b0f18', '#ff8f92'];
  var P = {
    balayage: function (g) { cape(g, K, SK.d, 92); fall(g, { top: 64, end: 372, w0: 62, w1: 74, amp: 9, freq: 0.05, n: 620, hem: 34, tones: [[[0, '#1d100b'], [0.35, '#3a2013'], [0.62, '#8a5326'], [1, '#bd8443']], [[0, '#2c1a11'], [0.34, '#5a3319'], [0.6, '#bb7d3a'], [1, '#e6ba74']], [[0, '#4a2d1c'], [0.32, '#8a5529'], [0.58, '#e0aa5c'], [1, '#fbe1a8']]], sheen: [[118, 20, 70, '#c8996c'], [250, 26, 60, '#fff0c8']] }); },
    sleek: function (g) { cape(g, K, SK.a, 90); fall(g, { top: 66, end: 392, w0: 57, w1: 62, amp: 0.8, freq: 0.03, n: 560, hem: 4, tones: [[[0, '#07080b'], [1, '#0b0c10']], [[0, '#14161c'], [1, '#1b1e27']], [[0, '#2c303c'], [1, '#353b4a']]], sheen: [[122, 24, 190, '#c4d3ec'], [262, 34, 60, '#8fa1c2']] }); },
    copper: function (g) { cape(g, K, SK.e, 88); fall(g, { top: 64, end: 262, w0: 64, w1: 78, amp: 7, freq: 0.062, n: 560, hem: 18, tones: [[[0, '#6b1d08'], [1, '#8c2a0c']], [[0, '#a83a10'], [1, '#c9521a']], [[0, '#d9682a'], [1, '#f39a4c']]], sheen: [[116, 20, 100, '#ffcf9a'], [206, 18, 60, '#ffc27d']] }); },
    silver: function (g) { cape(g, D, SK.e, 86); fall(g, { top: 62, end: 196, w0: 66, w1: 80, curve: 2.4, amp: 1.5, freq: 0.04, n: 520, hem: 10, tones: [[[0, '#7e858d'], [1, '#6d747c']], [[0, '#b4bbc2'], [1, '#a4acb4']], [[0, '#eef1f4'], [1, '#dce1e6']]], sheen: [[108, 18, 130, '#ffffff']] }); },
    foils: function (g) {
      cape(g, K, SK.a, 88); fall(g, { top: 64, end: 268, w0: 62, w1: 70, amp: 2, freq: 0.04, n: 480, hem: 12, tones: [[[0, '#2b1910'], [1, '#3a2315']], [[0, '#4f3220'], [1, '#64412a']], [[0, '#7c5538'], [1, '#93683f']]], sheen: [[100, 16, 60, '#d8b48c']] });
      [[-40, 118, -9], [0, 112, 1], [40, 118, 9], [-46, 170, -7], [-1, 166, -1], [45, 170, 7], [-46, 222, -5], [2, 220, 2], [47, 222, 5]].forEach(function (f) { g.save(); g.translate(X + f[0], f[1]); g.rotate(f[2] * Math.PI / 180); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 7; g.shadowOffsetY = 3; g.fillStyle = side(g, -18, 18, [[0, '#9aa3aa'], [0.22, '#f7fafb'], [0.45, '#bcc5cb'], [0.62, '#ffffff'], [0.82, '#a7b0b7'], [1, '#dfe5e8']]); g.fillRect(-18, -21, 36, 45); g.shadowColor = 'transparent'; g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-18, 12, 36, 12); g.strokeStyle = 'rgba(70,82,90,.6)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-18, 12); g.lineTo(18, 12); g.moveTo(-9, -21); g.lineTo(-6, 10); g.moveTo(5, -21); g.lineTo(9, 11); g.moveTo(-17, -4); g.lineTo(-4, -9); g.stroke(); g.restore(); });
    },
    fade: function (g) {
      cape(g, K, SK.b, 98); skull(g, SK.b); g.save(); g.beginPath(); g.moveTo(X - 50, 126); g.bezierCurveTo(X - 56, 40, X + 56, 40, X + 50, 126); g.bezierCurveTo(X + 46, 160, X + 34, 178, X + 24, 184); g.lineTo(X - 24, 184); g.bezierCurveTo(X - 34, 178, X - 46, 160, X - 50, 126); g.clip();
      g.fillStyle = grad(g, 60, 186, [[0, '#0b0908'], [0.42, '#0b0908'], [0.62, 'rgba(14,10,8,.8)'], [0.82, 'rgba(18,12,9,.32)'], [1, 'rgba(18,12,9,.05)']]); g.fillRect(90, 50, 120, 140); g.lineCap = 'round';
      for (var i = 0; i < 2600; i++) { var x = X + (R() * 2 - 1) * 52, y = 60 + R() * 124, u = Math.max(0, Math.min(1, (178 - y) / 62)), a = Math.atan2(y - 88, x - X) + 0.5, l = 2 + u * 4; g.globalAlpha = (0.12 + 0.6 * u) * (0.4 + R() * 0.6); g.strokeStyle = R() < 0.24 ? '#6b564a' : '#080605'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
      g.globalAlpha = 1; g.fillStyle = side(g, X - 50, X + 50, [[0, 'rgba(0,0,0,.4)'], [0.3, 'rgba(0,0,0,0)'], [0.75, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.4)']]); g.fillRect(90, 50, 120, 140); g.restore();
    },
    curls: function (g) {
      cape(g, K, SK.c, 92); var pts = []; for (var i = 0; i < 520; i++) { var a = R() * 6.283, q = Math.sqrt(R()), b = 1 + 0.05 * Math.sin(a * 9); pts.push([X + Math.cos(a) * q * 86 * b, 122 + Math.sin(a) * q * 78 * b, q]); } g.fillStyle = '#120a07'; g.beginPath(); g.ellipse(X, 122, 84, 76, 0, 0, 7); g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14; g.shadowOffsetY = 5; g.fill(); g.restore(); pts.sort(function (m, n) { return n[2] - m[2]; }); g.lineCap = 'round';
      pts.forEach(function (p) { var r = 6 + R() * 6, s = R() * 6.283, l = 1 - Math.max(0, Math.min(1, ((p[1] - 60) / 130) * 0.6 + ((p[0] - 90) / 130) * 0.35)); g.globalAlpha = 0.95; g.fillStyle = '#160c08'; g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fill(); [[1, '#2c1810', 3.4], [0.74, l > 0.5 ? '#6e4024' : '#432414', 2.4], [0.45, l > 0.62 ? '#b87a46' : l > 0.4 ? '#7d4a2a' : '#4f2c19', 1.7]].forEach(function (k, j) { g.strokeStyle = k[1]; g.lineWidth = k[2]; g.beginPath(); g.arc(p[0], p[1], r * k[0], s + j * 0.5, s + j * 0.5 + 4.2); g.stroke(); }); }); g.globalAlpha = 1;
    },
    updo: function (g) {
      cape(g, D, SK.d, 86, 4); skull(g, SK.d); [-1, 1].forEach(function (s) { g.fillStyle = '#ffd76a'; g.beginPath(); g.arc(X + s * 52, 157, 3, 0, 7); g.arc(X + s * 52, 166, 4.5, 0, 7); g.fill(); });
      var nape = function (t) { return 180 - Math.pow(Math.abs(t), 1.7) * 52; }; g.save(); g.beginPath(); g.moveTo(X - 51, 128); g.bezierCurveTo(X - 56, 44, X + 56, 44, X + 51, 128); for (var t = 1; t >= -1; t -= 0.1) g.lineTo(X + t * 50, nape(t)); g.closePath(); g.fillStyle = '#3a1a10'; g.fill(); g.clip(); g.lineCap = 'round';
      for (var i = 0; i < 520; i++) { t = (R() * 2 - 1) * 1.05; var k = R(), hi = R() < 0.5; g.globalAlpha = 0.5 + R() * 0.45; g.strokeStyle = k < 0.34 ? '#2a110a' : k < 0.74 ? '#6d3420' : '#b0643a'; g.lineWidth = 0.9 + R() * 1.3; g.beginPath(); g.moveTo(X + t * 51, hi ? nape(t) + 2 : 128 - (1 - Math.abs(t)) * 10); g.quadraticCurveTo(X + t * 50, 104, X + t * 12, 78); g.stroke(); } g.restore();
      g.save(); g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 10; g.shadowOffsetY = 5; g.fillStyle = '#3a1a10'; g.beginPath(); g.ellipse(X, 62, 41, 36, 0, 0, 7); g.fill(); g.restore();
      for (i = 0; i < 330; i++) { var r = Math.sqrt(R()) * 0.97, s = R() * 6.283; k = R(); var up = Math.sin(s + 0.8) < -0.2; g.globalAlpha = 0.5 + R() * 0.5; g.strokeStyle = k < 0.36 ? '#2a110a' : k < 0.72 ? '#74381f' : up ? '#dc945a' : '#9a5230'; g.lineWidth = 1 + R() * 1.4; g.beginPath(); g.ellipse(X + 4 * (1 - r), 62 + 3 * (1 - r), 41 * r, 36 * r, 0.3, s, s + 0.7 + R() * 1.1); g.stroke(); } g.globalAlpha = 1;
      [[-31, 90, 8], [-15, 98, 9], [3, 100, 10], [20, 97, 9], [34, 88, 7.5]].forEach(function (f) { g.save(); g.translate(X + f[0], f[1]); g.shadowColor = 'rgba(0,0,0,.4)'; g.shadowBlur = 4; g.fillStyle = '#fffaf2'; for (var j = 0; j < 5; j++) { g.rotate(1.2566); g.beginPath(); g.ellipse(0, -f[2] * 0.62, f[2] * 0.44, f[2] * 0.6, 0, 0, 7); g.fill(); } g.fillStyle = '#ffc94d'; g.beginPath(); g.arc(0, 0, f[2] * 0.28, 0, 7); g.fill(); g.restore(); });
    },
    boy: function (g) {
      cape(g, D, SK.a, 84); skull(g, SK.a); var B = function (a) { var s = Math.sin(a), c = Math.cos(a); return s < 0 ? 1 / Math.sqrt((c * c) / 3136 + (s * s) / 2300) : 1 / Math.sqrt((c * c) / 3136 + (s * s) / 5900); }; g.fillStyle = '#5a3a1c'; g.beginPath(); for (var a = 0; a < 6.3; a += 0.1) g.lineTo(X + Math.cos(a) * B(a) * 0.95, 98 + Math.sin(a) * B(a) * 0.95); g.fill(); g.lineCap = 'round';
      for (var i = 0; i < 760; i++) { a = R() * 6.283; var L = B(a) * (0.84 + R() * 0.2), r0 = 0.05 + R() * 0.6, k = R(), tw = 0.34 + R() * 0.16; g.globalAlpha = 0.55 + R() * 0.45; g.strokeStyle = k < 0.33 ? '#4a2d14' : k < 0.72 ? '#9a6a36' : '#e0b36c'; g.lineWidth = 1.3 + R() * 1.6; g.beginPath(); g.moveTo(X - 4 + Math.cos(a - tw) * L * r0, 98 + Math.sin(a - tw) * L * r0); g.quadraticCurveTo(X + Math.cos(a - tw * 0.4) * L * 0.7, 98 + Math.sin(a - tw * 0.4) * L * 0.7, X + Math.cos(a) * L, 98 + Math.sin(a) * L); g.stroke(); } g.globalAlpha = 1;
    }
  };
  // one head for the color section: which strands take the color
  var dark = [[[0, '#1c0f0a'], [1, '#2a170e']], [[0, '#36200f'], [1, '#472a16']], [[0, '#5b3a20'], [1, '#6f4828']]], gold = [[0, '#c98f45'], [0.5, '#eac07a'], [1, '#fbe3b0']];
  var C = {
    roots: { tones: [[[0, '#b81a1a'], [0.17, '#b81a1a'], [0.23, '#5f3015'], [1, '#74431f']], [[0, '#e0302c'], [0.18, '#d42a28'], [0.24, '#8f5426'], [1, '#a86c34']], [[0, '#ff7a63'], [0.17, '#f0544a'], [0.24, '#c08646'], [1, '#d8a45f']]] },
    partial: { tones: dark, pick: function (t, r) { return Math.abs(t) < 0.42 && r < 0.42 ? gold : null; } }, half: { tones: dark, pick: function (t, r) { return Math.abs(t) < 0.78 && r < 0.46 ? gold : null; } }, full: { tones: dark, pick: function (t, r) { return r < 0.5 ? gold : null; } },
    balayage: { tones: [[[0, '#1d100b'], [0.35, '#3a2013'], [0.62, '#8a5326'], [1, '#bd8443']], [[0, '#2c1a11'], [0.34, '#5a3319'], [0.6, '#bb7d3a'], [1, '#e6ba74']], [[0, '#4a2d1c'], [0.32, '#8a5529'], [0.58, '#e0aa5c'], [1, '#fbe1a8']]] },
    all: { tones: [[[0, '#7c0d1d'], [1, '#8d1022']], [[0, '#b81a30'], [1, '#c92238']], [[0, '#ea5a63'], [1, '#f47a7c']]] }
  };
  var put = function (cv, f, sd) { var w = cv.clientWidth, d = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = Math.round(w * d); cv.height = Math.round(w * d * 590 / 300); var g = cv.getContext('2d'); g.scale(cv.width / 300, cv.width / 300); seed = sd; f(g); };
  return { person: function (cv, k, i) { put(cv, P[k], 97 + i * 31); }, color: function (cv, k) { put(cv, function (g) { cape(g, K, SK.d, 92); var c = C[k]; fall(g, { top: 58, end: 388, w0: 66, w1: 80, amp: 5, freq: 0.045, n: 760, hem: 26, tones: c.tones, pick: c.pick, sheen: [[116, 22, 80, '#ffffff'], [262, 26, 40, '#ffe9c4']] }); }, 411); } };
})(), b = h.querySelector('.q1hn-b'), T = JSON.parse(b.dataset.people), H = [].slice.call(h.querySelectorAll('.q1hn-p')), cur = 4, q = function (s) { return b.querySelector(s); };
  var F = h.querySelector('[data-flag]'), fg = F.getContext('2d'), S = ["#a63c1c","#1b1412","#d9973f","#6a2f1d","#efd79f","#8c1f35","#3a231a"], vis = true, last = 0;
  var hexs = S.map(function (c) { var n = parseInt(c.slice(1), 16), a = [n >> 16, n >> 8 & 255, n & 255]; return [0.62, 0.85, 1.05, 1.32].map(function (m) { return 'rgb(' + a.map(function (v) { return Math.min(255, Math.round(v * m + (m > 1 ? 10 : 0))); }).join() + ')'; }); });
  var size = function () { var d = Math.min(2, window.devicePixelRatio || 1), w = F.clientWidth; F.width = Math.round(w * d); F.height = Math.round(w * d * 0.6); };
  var flag = function (t) { var k = F.width / 400, L = 372; fg.setTransform(k, 0, 0, k, 0, 0); fg.clearRect(0, 0, 400, 240); var wv = function (x) { return Math.sin(x * 0.021 - t * 1.7 + 0.6) * 13 * Math.pow(x / L, 0.7) + x * 0.02; }; fg.lineCap = 'round'; var n = 13; for (var s = 0; s < 7; s++) for (var j = 0; j < n; j++) { var y0 = 20 + (s + (j + 0.5) / n) * 26, e = L - 16 + ((s * 37 + j * 53) % 34); fg.strokeStyle = hexs[s][(j * 7 + s) % 4]; fg.lineWidth = 2.7; fg.beginPath(); for (var x = 0; x < e; x += 14) fg.lineTo(x, y0 + wv(x) + Math.sin(x * 0.07 + j * 2 + s) * 0.8); fg.lineTo(e, y0 + wv(e) + ((j * 5) % 7) - 3); fg.stroke(); }
    fg.fillStyle = '#d3202b'; fg.beginPath(); for (x = 0; x <= 132; x += 12) fg.lineTo(x, 19 + wv(x)); for (x = 132; x >= 0; x -= 12) fg.lineTo(x, 124 + wv(x)); fg.fill(); fg.fillStyle = '#fff'; fg.save(); fg.translate(66, 72 + wv(66)); fg.rotate(-0.5); fg.fillRect(-44, -17, 88, 13); for (x = 0; x < 15; x++) fg.fillRect(-44 + x * 6.05, -5, 3.4, x === 0 || x === 14 ? 25 : 21); fg.restore();
    fg.globalCompositeOperation = 'source-atop'; for (x = 0; x < 400; x += 6) { var q = Math.cos(x * 0.021 - t * 1.7 + 0.6) * Math.min(1, x / 90); fg.fillStyle = q > 0 ? 'rgba(0,0,0,' + (q * 0.3).toFixed(3) + ')' : 'rgba(255,255,255,' + (-q * 0.2).toFixed(3) + ')'; fg.fillRect(x, 0, 6, 240); } fg.globalCompositeOperation = 'source-over'; };
  var pick = function (i) { cur = (i + T.length) % T.length; H.forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.i === cur); }); q('[data-t]').textContent = T[cur].t; q('[data-d]').textContent = T[cur].d; q('[data-p]').textContent = T[cur].p; };
  H.forEach(function (x) { x.addEventListener('click', function () { pick(+x.dataset.i); }); }); b.querySelectorAll('[data-g]').forEach(function (x) { x.addEventListener('click', function () { pick(cur + +x.dataset.g); }); });
  var col = document.querySelector('[data-color]'), B = col ? col.closest('section').querySelectorAll('[data-k]') : []; var colour = function () { if (col) A.color(col, col.dataset.color); };
  B.forEach(function (x) { x.addEventListener('click', function () { col.dataset.color = x.dataset.k; B.forEach(function (y) { y.setAttribute('aria-pressed', y === x); }); col.closest('section').querySelector('[data-cd]').textContent = x.dataset.d; colour(); }); });
  var W = 0, draw = function () { if (innerWidth === W) return; W = innerWidth; size(); flag(0); var i = 0; (function next() { if (i < H.length) { A.person(H[i].querySelector('canvas'), H[i].dataset.k, i); i++; requestAnimationFrame(next); } else colour(); })(); }; draw(); var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(draw, 200); });
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches && 'IntersectionObserver' in window) { vis = false; var run = function (t) { if (!vis) return; requestAnimationFrame(run); if (t - last < 40) return; last = t; flag(t / 1000); }; new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !vis) { vis = true; requestAnimationFrame(run); } else vis = v; }).observe(F); }
  var M = document.querySelector('[data-menu]'); if (M) { var mb = M.querySelectorAll('button'), mp = M.querySelectorAll('.q1hn-g'); var show = function (i) { mp.forEach(function (x, k) { x.hidden = k !== i; }); mb.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); }); }; mb.forEach(function (x, i) { x.addEventListener('click', function () { show(i); }); }); show(0); }
})();
