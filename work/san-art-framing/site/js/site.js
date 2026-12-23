window.HOURS = [null,null,[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["10:00","18:00"]]];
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

var UF={group:function(s,sel,fn){var a=s.querySelectorAll(sel);a.forEach(function(b){b.addEventListener('click',function(){a.forEach(function(x){x.setAttribute('aria-pressed',x===b);});fn(b);});});},
cover:function(root,id){root.querySelectorAll('[data-o]').forEach(function(e){e.setAttribute(e.dataset.s?'stroke':'fill','url(#fab-'+id+'-'+e.dataset.o+')');});},
text:function(s,sel,v){s.querySelectorAll(sel).forEach(function(n){n.textContent=v;});},
say:function(n,v){document.querySelectorAll('form.rq [name="'+n+'"]').forEach(function(i){i.value=v;});}};
window.MOULD=(function MOULD_CODE() {
  var P = {
    flat: { n: 'Flat', d: 0.5, pts: [[0, 0.7], [0.03, 1], [0.95, 1], [1, 0.8]] },
    bevel: { n: 'Bevel', d: 0.75, pts: [[0, 0.4], [0.03, 0.55], [0.8, 1], [0.86, 0.98], [1, 0.62]] },
    scoop: { n: 'Scoop', d: 0.95, pts: [[0, 0.8], [0.05, 1], [0.14, 1], [0.2, 0.86], [0.34, 0.5], [0.5, 0.26], [0.66, 0.16], [0.8, 0.16], [0.83, 0.32], [0.9, 0.36], [0.96, 0.3], [1, 0.12]] },
    bull: { n: 'Bullnose', d: 0.95, pts: [[0, 0.1], [0.05, 0.4], [0.14, 0.66], [0.3, 0.9], [0.5, 1], [0.7, 0.9], [0.86, 0.66], [0.95, 0.4], [1, 0.1]] },
    step: { n: 'Stepped', d: 0.8, pts: [[0, 0.8], [0.02, 1], [0.32, 1], [0.35, 0.72], [0.64, 0.72], [0.67, 0.42], [0.95, 0.42], [1, 0.2]] },
    ogee: { n: 'Ogee', d: 1, pts: [[0, 0.3], [0.04, 0.5], [0.12, 0.52], [0.2, 0.62], [0.32, 0.9], [0.44, 1], [0.56, 0.9], [0.68, 0.58], [0.8, 0.36], [0.88, 0.34], [0.9, 0.46], [0.97, 0.46], [1, 0.2]] },
    reverse: { n: 'Reverse', d: 0.95, pts: [[0, 0.05], [0.06, 0.18], [0.14, 0.2], [0.2, 0.26], [0.4, 0.5], [0.58, 0.86], [0.7, 1], [0.8, 0.98], [0.88, 0.8], [0.93, 0.5], [0.97, 0.46], [1, 0.3]] },
    box: { n: 'Shadow box', d: 1.2, pts: [[0, 0.9], [0.05, 1], [0.6, 1], [0.68, 0.94], [0.72, 0.3], [1, 0.05]] },
    cap: { n: 'Cap', d: 0.7, pts: [[0, 0.8], [0.06, 1], [0.62, 0.92], [0.7, 0.6], [0.9, 0.56], [1, 0.4]] },
    float: { n: 'Floater', d: 1, pts: [[0, 0.9], [0.05, 1], [0.34, 1], [0.38, 0.05], [1, 0.03]] },
    cassetta: { n: 'Cassetta', d: 0.8, orn: 'sgraffito', pts: [[0, 0.5], [0.03, 0.84], [0.08, 1], [0.13, 0.96], [0.17, 0.72], [0.21, 0.7], [0.23, 0.5], [0.72, 0.5], [0.74, 0.66], [0.79, 0.76], [0.84, 0.72], [0.88, 0.5], [0.94, 0.44], [1, 0.2]] },
    spanish: { n: 'Spanish', d: 1.05, orn: 'bigleaf', pts: [[0, 0.1], [0.05, 0.28], [0.12, 0.3], [0.16, 0.42], [0.3, 0.8], [0.44, 1], [0.58, 0.96], [0.68, 0.66], [0.72, 0.5], [0.84, 0.46], [0.88, 0.56], [0.94, 0.54], [1, 0.2]] },
    louis: { n: 'Louis', d: 1.05, orn: 'scroll', pts: [[0, 0.16], [0.05, 0.34], [0.1, 0.36], [0.16, 0.6], [0.26, 0.92], [0.38, 1], [0.5, 0.86], [0.6, 0.54], [0.72, 0.36], [0.8, 0.34], [0.82, 0.46], [0.9, 0.5], [0.95, 0.42], [1, 0.15]] },
    louis16: { n: 'Louis XVI', d: 0.95, orn: 'beads', pts: [[0, 0.6], [0.03, 0.96], [0.13, 1], [0.16, 0.82], [0.26, 0.6], [0.42, 0.42], [0.55, 0.36], [0.58, 0.44], [0.7, 0.44], [0.72, 0.3], [0.84, 0.28], [0.87, 0.36], [0.95, 0.34], [1, 0.14]] },
    dutch: { n: 'Dutch', d: 0.75, orn: 'ripple', pts: [[0, 0.3], [0.04, 0.5], [0.15, 0.54], [0.18, 0.4], [0.24, 0.42], [0.58, 0.88], [0.63, 0.98], [0.73, 1], [0.77, 0.8], [0.8, 0.62], [0.92, 0.56], [1, 0.3]] },
    american: { n: 'American cove', d: 1.05, pts: [[0, 0.55], [0.04, 0.9], [0.1, 1], [0.17, 0.98], [0.2, 0.84], [0.32, 0.52], [0.48, 0.3], [0.64, 0.2], [0.72, 0.2], [0.74, 0.34], [0.8, 0.4], [0.86, 0.34], [0.88, 0.2], [0.95, 0.18], [1, 0.06]] },
    drawing: { n: 'Drawing', d: 0.9, pts: [[0, 0.2], [0.06, 0.6], [0.2, 0.9], [0.36, 1], [0.5, 0.88], [0.58, 0.6], [0.64, 0.52], [0.86, 0.5], [0.9, 0.62], [0.96, 0.58], [1, 0.2]] },
    modern: { n: 'Hand carved', d: 0.7, orn: 'gouge', pts: [[0, 0.5], [0.04, 0.8], [0.12, 0.86], [0.15, 0.7], [0.2, 0.7], [0.5, 0.94], [0.78, 1], [0.81, 0.84], [0.9, 0.8], [1, 0.5]] }
  };
  var F = {
    gilt: { n: 'Gold leaf', b: '#c8932f', s: '#4b2508', l: '#fff0b8', sp: 0.62, k: 14, leaf: 1, dot: '#d9a441' },
    whitegold: { n: 'White gold', b: '#b9b6a8', s: '#2b2925', l: '#ffffff', sp: 0.62, k: 14, leaf: 1, dot: '#c9c7bb' },
    blackgilt: { n: 'Black, gold lip', b: '#23201d', s: '#050404', l: '#a99f8f', sp: 0.3, k: 10, lip: 'gilt', dot: '#23201d' },
    clay: { n: 'Red clay', b: '#9c3a20', s: '#3a0f05', l: '#e9a083', sp: 0.08, k: 5, dot: '#9c3a20' },
    bright: { n: 'Fresh leaf', b: '#e3ac38', s: '#7a4a0c', l: '#fffbe0', sp: 0.85, k: 16, leaf: 1, dot: '#e3ac38' },
    black: { n: 'Black', b: '#262524', s: '#050505', l: '#b9b6b0', sp: 0.32, k: 9, dot: '#1d1c1b' },
    white: { n: 'White', b: '#efece4', s: '#8f897c', l: '#ffffff', sp: 0.2, k: 6, dot: '#f3f0e9' },
    gesso: { n: 'Gesso', b: '#e4dccb', s: '#857a66', l: '#ffffff', sp: 0.1, k: 5, dot: '#e4dccb' },
    oak: { n: 'Oak', b: '#c08f57', s: '#4d2f14', l: '#ffe9c4', sp: 0.14, k: 7, g: '#7d5128', dot: '#c08f57' },
    maple: { n: 'Maple', b: '#dfbf90', s: '#7c5a30', l: '#fff6e2', sp: 0.16, k: 7, g: '#b58c55', dot: '#dfbf90' },
    ash: { n: 'Ash', b: '#cdb89a', s: '#665138', l: '#fff8ea', sp: 0.12, k: 7, g: '#93795a', dot: '#cdb89a' },
    walnut: { n: 'Walnut', b: '#6e472b', s: '#1f0f06', l: '#e7bd93', sp: 0.2, k: 8, g: '#36200f', dot: '#6e472b' },
    mahogany: { n: 'Mahogany', b: '#833a22', s: '#270a04', l: '#f5b18e', sp: 0.26, k: 9, g: '#4a1a0c', dot: '#833a22' },
    steel: { n: 'Welded steel', b: '#6f777c', s: '#16191b', l: '#f2f8fb', sp: 0.5, k: 12, dot: '#7f878c' },
    bronze: { n: 'Bronze', b: '#7a5a36', s: '#1d1108', l: '#ffd9a0', sp: 0.42, k: 12, dot: '#7a5a36' },
    red: { n: 'Red', b: '#b3261e', s: '#3d0806', l: '#ffc0b0', sp: 0.3, k: 10, dot: '#b3261e' },
    blue: { n: 'Blue', b: '#1f4f8c', s: '#071a33', l: '#bcd9ff', sp: 0.3, k: 10, dot: '#1f4f8c' },
    green: { n: 'Green', b: '#2c5a45', s: '#0a1f16', l: '#c3ebd6', sp: 0.28, k: 10, dot: '#2c5a45' }
  };
  function rgb(c) { return [1, 3, 5].map(function (i) { return parseInt(c.slice(i, i + 2), 16); }); }
  function mix(a, b, t) { a = rgb(a); b = rgb(b); t = Math.max(0, Math.min(1, t)); return '#' + a.map(function (v, i) { return ('0' + Math.round(v + (b[i] - v) * t).toString(16)).slice(-2); }).join(''); }
  function at(pts, x) { for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) { var a = pts[i - 1], b = pts[i]; return a[1] + (b[1] - a[1]) * ((x - a[0]) / ((b[0] - a[0]) || 1)); } return pts[pts.length - 1][1]; }
  var LA = Math.atan2(-0.62, -0.5); // lamp: up and to the left
  /** colour stops across one rail. dir: the way from outer edge to sight edge, as an angle on the page */
  function stops(p, m, dir, N) {
    var pr = P[p] || P.flat, f = F[m] || F.oak, out = [], hs = [], i, x; N = N || 34;
    for (i = 0; i <= N; i++) { x = i / N; hs.push((at(pr.pts, Math.max(0, x - 0.012)) + at(pr.pts, x) * 2 + at(pr.pts, Math.min(1, x + 0.012))) / 4); }
    var lx = Math.cos(LA - dir) * 0.8, lz = 0.6;
    for (i = 0; i <= N; i++) {
      x = i / N; var a = hs[Math.max(0, i - 1)], b = hs[Math.min(N, i + 1)], s = (b - a) / ((Math.min(N, i + 1) - Math.max(0, i - 1)) / N) * pr.d;
      var ff = f.lip && x > 0.8 ? F[f.lip] : f, q = Math.sqrt(1 + s * s), nx = -s / q, nz = 1 / q, df = Math.max(0, nx * lx + nz * lz);
      var hx = lx * 0.62, hz = (lz + 1) * 0.62, hq = Math.sqrt(hx * hx + hz * hz), sp = Math.pow(Math.max(0, (nx * hx + nz * hz) / hq), ff.k * 1.6) * ff.sp;
      var up = 0, j; for (j = Math.max(0, i - 7); j <= Math.min(N, i + 7); j++) up = Math.max(up, hs[j] - hs[i]);
      var lum = (0.3 + df * 1.08) * (1 - Math.min(0.42, up * 0.62)), c = lum < 0.95 ? mix(ff.s, ff.b, 0.08 + lum * 0.97) : mix(ff.b, ff.l, (lum - 0.95) * 0.9);
      out.push([x, mix(c, ff.l, sp * 0.72)]);
    }
    return out;
  }
  function rnd(seed) { var h = 7; for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0; return function () { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; }; }
  var f1 = function (n) { return Math.round(n * 10) / 10; };
  var LEAF = 'M0 0C7 -15 25 -17 37 -5C28 -8 21 -5 18 1C27 -1 34 4 34 11C27 6 19 6 14 11C9 9 3 6 0 0Z';
  var BIG = 'M0 0C10 -28 44 -34 70 -12C55 -17 42 -13 36 -3C52 -8 70 0 72 16C58 6 42 8 32 18C22 26 8 16 0 0Z', VEIN = 'M4 0C14 -12 32 -20 56 -16M14 -7C18 -14 24 -20 32 -23M22 -2C28 -10 38 -14 50 -14M10 4C18 0 28 -1 36 -3M16 11C26 4 40 2 58 8M12 9C16 14 22 17 28 16';
  var SCR = 'M0 9C12 -14 40 -16 46 1C50 14 32 20 27 10C24 3 33 0 36 5M46 2C54 -14 72 -14 80 -4M8 4C6 12 14 18 22 15';
  /** raised ornament along a rail. Local space: x runs along the rail, y from the outer edge to the sight edge. a: lamp angle in that space */
  function orn(kind, len, rw, m, a, id, r) {
    var f = F[m] || F.oak, o = '', ox = Math.cos(a), oy = Math.sin(a), hi = mix(f.b, f.l, 0.62), lo = f.s, x, u = rw / 100;
    if (f.lip) hi = mix(F.gilt.b, F.gilt.l, 0.35);
    var row = function (y, rad, gap, c) { return '<path d="M' + f1(gap / 2) + ' ' + f1(y) + 'H' + f1(len) + '" stroke="' + c + '" stroke-width="' + f1(rad * 2) + '" stroke-linecap="round" stroke-dasharray="0 ' + f1(gap) + '" fill="none"/>'; };
    var beads = function (at2, rad) { var y = rw * at2, R = rad * u, g = R * 2.15; return row(y - oy * R * 0.35, R * 1.08, g, lo).replace('<path', '<path transform="translate(' + f1(-ox * R * 0.35) + ' 0)" opacity=".75"') + row(y, R * 0.94, g, f.b) + '<g transform="translate(' + f1(ox * R * 0.3) + ' ' + f1(oy * R * 0.3) + ')">' + row(y, R * 0.5, g, hi) + '</g>'; };
    var emb = function (d, step, y, sc, sw, flip, vein) { // a carved shape: dark side, body, lit side
      var n = Math.ceil(len / step), s = '', t = 1.7 / sc * u; for (var q = 0; q < n; q++) { var tr = 'translate(' + f1(q * step) + ' ' + f1(y) + ') scale(' + f1(sc * 10) / 10 + ' ' + (flip && q % 2 ? -1 : 1) * f1(sc * 10) / 10 + ')';
        var fy = flip && q % 2 ? -1 : 1; s += '<g transform="' + tr + '"><path d="' + d + '" transform="translate(' + f1(-ox * t) + ' ' + f1(-oy * t * fy) + ')" fill="' + (sw ? 'none' : lo) + '" stroke="' + lo + '" stroke-width="' + (sw || 1.4) + '" opacity=".72"/><path d="' + d + '" transform="translate(' + f1(ox * t * 0.8) + ' ' + f1(oy * t * 0.8 * fy) + ')" fill="' + (sw ? 'none' : hi) + '" stroke="' + hi + '" stroke-width="' + (sw || 1) + '"/><path d="' + d + '" fill="' + (sw ? 'none' : f.b) + '" stroke="' + f.b + '" stroke-width="' + (sw ? sw * 0.7 : 0.5) + '"/>' + (vein ? '<path d="' + vein + '" fill="none" stroke="' + lo + '" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="' + vein + '" transform="translate(' + f1(-ox * 1.5) + ' ' + f1(-oy * 1.5 * fy) + ')" fill="none" stroke="' + hi + '" stroke-width="1.3" stroke-linecap="round" opacity=".9"/>' : '') + '</g>'; } return s; };
    if (kind === 'beads') o += beads(0.64, 5.4) + beads(0.91, 2.6);
    if (kind === 'ripple') { var rp = function (y, w, c, g, dx) { return '<path d="M' + dx + ' ' + f1(rw * y) + 'H' + f1(len) + '" stroke="' + c + '" stroke-width="' + f1(rw * w) + '" stroke-dasharray="' + f1(g * 0.45) + ' ' + f1(g * 0.55) + '" fill="none"/>'; }; var G = 4.4 * u; [[0.095, 0.1], [0.41, 0.3], [0.86, 0.1]].forEach(function (b) { o += '<g opacity=".55">' + rp(b[0], b[1], lo, G, 0) + '</g><g opacity=".5">' + rp(b[0], b[1], hi, G, f1(G * 0.45 * (ox > 0 ? 1 : -1) + G)) + '</g>'; }); }
    if (kind === 'sgraffito') { var pn = f.leaf ? '#20304a' : mix(f.b, '#000000', 0.35), ln = f.lip ? F.gilt.b : f.b; o += '<path d="M0 ' + f1(rw * 0.475) + 'H' + f1(len) + '" stroke="' + pn + '" stroke-width="' + f1(rw * 0.46) + '"/><path d="M0 ' + f1(rw * 0.255) + 'H' + f1(len) + '" stroke="#000" stroke-opacity=".35" stroke-width="' + f1(rw * 0.03) + '"/>'; var st = 82 * u, k; for (k = 0; k * st < len; k++) o += '<g transform="translate(' + f1(k * st) + ' ' + f1(rw * 0.475) + ') scale(' + f1(u * 100) / 100 + (k % 2 ? ' -' : ' ') + f1(u * 100) / 100 + ')"><path d="M0 0C14 -19 38 -17 41 -2C43 9 30 12 27 5C25 0 31 -3 34 0M41 0C48 17 68 17 82 0M10 -9C6 -14 8 -18 13 -18M58 12C56 17 61 19 65 17M22 -14C24 -20 30 -20 31 -16" fill="none" stroke="' + ln + '" stroke-width="2.3" stroke-linecap="round"/><circle cx="34" cy="0" r="2.6" fill="' + ln + '"/></g>'; o += beads(0.79, 2.4); }
    if (kind === 'bigleaf') o += emb(BIG, 74 * u, rw * 0.42, u, 0, 1, VEIN) + beads(0.78, 2.9);
    if (kind === 'scroll') o += emb(SCR, 80 * u, rw * 0.33, u, 4.2, 1) + emb(LEAF, 34 * u, rw * 0.87, 0.5 * u, 0);
    if (kind === 'gouge') o += emb('M0 0C5 -12 5 -22 1 -32', 9 * u, rw * 0.7, u, 2.4) + emb('M0 0h7', 14 * u, rw * 0.08, u, 3.4);
    return o;
  }
  /** one rail in its own space, then turned into place */
  function rail(o, side, len, key) {
    var dir = [Math.PI / 2, Math.PI, -Math.PI / 2, 0][side], id = o.id + key, rw = o.rail, f = F[o.m] || F.oak, pr = P[o.p] || P.flat, r = rnd(o.id + key), light = o.rot ? dir + o.rot * Math.PI / 180 : dir;
    var g = '<linearGradient id="' + id + 'g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="' + f1(rw) + '">' + stops(o.p, o.m, light, o.N).map(function (s) { return '<stop offset="' + Math.round(s[0] * 1000) / 1000 + '" stop-color="' + s[1] + '"/>'; }).join('') + '</linearGradient>';
    var poly = o.open ? (side === 0 ? '0 0,' + f1(len) + ' 0,' + f1(len) + ' ' + f1(rw) + ',' + f1(rw) + ' ' + f1(rw) : '0 0,' + f1(len) + ' 0,' + f1(len - rw) + ' ' + f1(rw) + ',0 ' + f1(rw)) : '0 0,' + f1(len) + ' 0,' + f1(len - rw) + ' ' + f1(rw) + ',' + f1(rw) + ' ' + f1(rw);
    var s = '<defs>' + g + '<clipPath id="' + id + 'c"><polygon points="' + poly + '"/></clipPath></defs><g clip-path="url(#' + id + 'c)"><rect width="' + f1(len) + '" height="' + f1(rw) + '" fill="url(#' + id + 'g)"/>', i, y, d, x;
    if (f.g) { // wood grain runs with the length
      var n = o.lite ? 5 : 13; for (i = 0; i < n; i++) { y = rw * (0.04 + 0.92 * (i + r() * 0.8) / n); d = 'M-4 ' + f1(y); for (x = 0; x < len; x += len / 4) d += 'q' + f1(len / 8) + ' ' + f1((r() - 0.5) * rw * 0.13) + ' ' + f1(len / 4) + ' ' + f1((r() - 0.5) * rw * 0.05); s += '<path d="' + d + '" fill="none" stroke="' + f.g + '" stroke-opacity="' + f1(1.5 + r() * 3) / 10 + '" stroke-width="' + f1(rw * (0.006 + r() * 0.017) + 0.25) + '"/>'; } }
    if (f.leaf && !o.lite) { // laps between the squares of leaf, and red clay showing where the top edges have rubbed
      for (x = rw * 0.55 * r(); x < len; x += rw * (0.62 + r() * 0.12)) s += '<path d="M' + f1(x) + ' 0q' + f1((r() - 0.5) * rw * 0.06) + ' ' + f1(rw / 2) + ' 0 ' + f1(rw) + '" fill="none" stroke="' + (r() > 0.5 ? f.l : f.s) + '" stroke-opacity=".17" stroke-width="' + f1(rw * 0.012 + 0.3) + '"/>';
      var top = 0, tx = 0; pr.pts.forEach(function (q) { if (q[1] > top) { top = q[1]; tx = q[0]; } }); var cl = o.m === 'gilt' ? '#8f2f17' : '#35312c';
      for (i = 0, x = 0; x < len && !pr.orn; i++) { var l = rw * (0.04 + r() * 0.3); if (r() > 0.4) s += '<path d="M' + f1(x) + ' ' + f1(rw * (tx + (r() - 0.5) * 0.05)) + 'h' + f1(l) + '" stroke="' + cl + '" stroke-opacity="' + f1(2 + r() * 4) / 10 + '" stroke-width="' + f1(rw * (0.006 + r() * 0.014)) + '" stroke-linecap="round"/>'; x += l * 1.5; } }
    if (o.m === 'steel' && !o.lite) for (i = 0; i < 26; i++) { x = r() * len; s += '<path d="M' + f1(x) + ' ' + f1(r() * rw) + 'h' + f1(20 + r() * 90) + '" stroke="' + (r() > 0.5 ? '#fff' : '#000') + '" stroke-opacity=".1" stroke-width=".8"/>'; }
    if (pr.orn && !o.plain) s += orn(pr.orn, len, rw, o.m, LA - light + Math.PI / 2, id, r);
    s += '</g>';
    var mit = '<path d="M0 0L' + f1(rw) + ' ' + f1(rw) + '" stroke="' + f.s + '" stroke-opacity=".62" stroke-width="' + f1(Math.max(0.7, rw * 0.008)) + '"/>'; if (!o.open || side === 0) s += mit;
    return s;
  }
  function frame(o) { var w = o.w, h = o.h; return '<g>' + rail(o, 0, w, 'a') + '</g><g transform="translate(' + f1(w) + ' 0) rotate(90)">' + rail(o, 1, h, 'b') + '</g><g transform="translate(' + f1(w) + ' ' + f1(h) + ') rotate(180)">' + rail(o, 2, w, 'c') + '</g><g transform="translate(0 ' + f1(h) + ') rotate(-90)">' + rail(o, 3, h, 'd') + '</g>'; }
  /** frame, mat with a cut bevel, art, and the shade the frame throws on it */
  function framed(o) {
    var r = o.rail, w = o.w, h = o.h, id = o.id, mt = o.mat && o.mat.w ? o.mat : null, x = r, y = r, iw = w - 2 * r, ih = h - 2 * r, s = '';
    var ax = x, ay = y, aw = iw, ah = ih, b = Math.max(2, w * 0.007), dp = o.deep ? 3 : 1;
    if (mt) {
      s += '<rect x="' + f1(x - 1) + '" y="' + f1(y - 1) + '" width="' + f1(iw + 2) + '" height="' + f1(ih + 2) + '" fill="' + mt.c + '"/>';
      ax += mt.w; ay += mt.w; aw -= 2 * mt.w; ah -= 2 * mt.w * (mt.foot || 1);
      if (mt.c2) { var e = mt.reveal || b * 2.4; s += '<rect x="' + f1(ax - e) + '" y="' + f1(ay - e) + '" width="' + f1(aw + 2 * e) + '" height="' + f1(ah + 2 * e) + '" fill="' + mt.c2 + '"/><path d="M' + f1(ax - e) + ' ' + f1(ay + ah + e) + 'V' + f1(ay - e) + 'H' + f1(ax + aw + e) + '" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="' + f1(b * 0.6) + '"/><path d="M' + f1(ax + aw + e) + ' ' + f1(ay - e) + 'V' + f1(ay + ah + e) + 'H' + f1(ax - e) + '" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="' + f1(b * 0.6) + '"/>'; }
    }
    s += '<svg x="' + f1(ax) + '" y="' + f1(ay) + '" width="' + f1(aw) + '" height="' + f1(ah) + '" viewBox="' + (o.vb || '0 0 400 300') + '" preserveAspectRatio="' + (o.par || 'xMidYMid slice') + '">' + o.art + '</svg>';
    if (mt) { var X = ax + aw, Y = ay + ah; s += '<path d="M' + f1(ax - b) + ' ' + f1(ay - b) + 'H' + f1(X + b) + 'L' + f1(X) + ' ' + f1(ay) + 'H' + f1(ax) + 'Z" fill="#cfcabd"/><path d="M' + f1(ax - b) + ' ' + f1(ay - b) + 'V' + f1(Y + b) + 'L' + f1(ax) + ' ' + f1(Y) + 'V' + f1(ay) + 'Z" fill="#bdb7a8"/><path d="M' + f1(X + b) + ' ' + f1(ay - b) + 'V' + f1(Y + b) + 'L' + f1(X) + ' ' + f1(Y) + 'V' + f1(ay) + 'Z" fill="#fffdf6"/><path d="M' + f1(ax - b) + ' ' + f1(Y + b) + 'H' + f1(X + b) + 'L' + f1(X) + ' ' + f1(Y) + 'H' + f1(ax) + 'Z" fill="#fffefa"/>'; }
    var sh = Math.min(r * 0.62, w * 0.05) * dp;
    s += '<defs><linearGradient id="' + id + 'u" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".35" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="' + id + 'v" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".35" stop-color="#000" stop-opacity=".15"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(iw) + '" height="' + f1(sh) + '" fill="url(#' + id + 'u)"/><rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(sh * 0.8) + '" height="' + f1(ih) + '" fill="url(#' + id + 'v)"/>';
    if (o.glass) s += '<path d="M' + f1(x + iw * 0.52) + ' ' + f1(y) + 'H' + f1(x + iw * 0.8) + 'L' + f1(x + iw * 0.36) + ' ' + f1(y + ih) + 'H' + f1(x + iw * 0.08) + 'Z" fill="#fff" opacity=".07"/><path d="M' + f1(x + iw * 0.85) + ' ' + f1(y) + 'h' + f1(iw * 0.05) + 'L' + f1(x + iw * 0.46) + ' ' + f1(y + ih) + 'h' + f1(-iw * 0.05) + 'Z" fill="#fff" opacity=".07"/>';
    s += frame(o);
    return '<svg viewBox="0 0 ' + f1(w) + ' ' + f1(h) + '" class="framed ' + (o.cls || '') + '" aria-hidden="true">' + s + '</svg>';
  }
  function corner(o) { o.open = 1; var L = o.len, rw = o.rail, f = F[o.m] || F.oak, pad = o.pad == null ? 3 : o.pad;
    var body = '<g>' + rail(o, 0, L, 'a') + '</g><g transform="translate(0 ' + f1(L) + ') rotate(-90)">' + rail(o, 3, L, 'd') + '</g><path d="M' + f1(L) + ' 0v' + f1(rw) + 'M0 ' + f1(L) + 'h' + f1(rw) + '" stroke="' + f.s + '" stroke-width="2"/>';
    if (o.bare) return body; var D = L * 1.4142, k = rw * 1.4142;
    if (o.rot) return '<svg viewBox="' + f1(-D / 2 - pad) + ' ' + -pad + ' ' + f1(D + 2 * pad) + ' ' + f1(D / 2 + k / 2 + 2 * pad) + '" class="corner" aria-hidden="true"><g transform="rotate(45)">' + body + '</g></svg>';
    return '<svg viewBox="' + -pad + ' ' + -pad + ' ' + f1(L + 2 * pad) + ' ' + f1(L + 2 * pad) + '" class="corner" aria-hidden="true">' + body + '</svg>'; }
  /** end view of a length. s: width in units. Fills with end grain, finish on the top line */
  function section(o) { var pr = P[o.p] || P.flat, f = F[o.m] || F.oak, S = o.s || 100, H = S * pr.d * 0.62, base = S * (o.base || 0.3), d = '', T = base + H, i, x, W = f.g || f.leaf || o.m === 'gesso' || o.m === 'white' || o.m === 'black' || f.lip;
    for (i = 0; i <= 60; i++) { x = i / 60; d += (i ? 'L' : 'M') + f1(x * S) + ' ' + f1(T - base - at(pr.pts, x) * H); }
    var rb = Math.min(base * 0.62, S * 0.16), line = d; d += 'L' + f1(S) + ' ' + f1(T - rb) + 'H' + f1(S * 0.87) + 'V' + f1(T) + 'H0Z';
    var end = o.m === 'steel' ? '#3b4043' : f.g ? mix(f.b, f.l, 0.25) : '#dcbf92', ring = o.m === 'steel' ? '#565d61' : f.g ? f.g : '#a98453', id = o.id, r = rnd(id + o.p), g = '';
    if (o.line) return '<svg viewBox="-3 -3 ' + f1(S + 6) + ' ' + f1(T + 6) + '" class="sect" aria-hidden="true"><path d="' + d + '" fill="' + (o.fill || 'none') + '" stroke="currentColor" stroke-width="' + (o.sw || 1.6) + '" stroke-linejoin="round"/></svg>';
    for (i = 1; i < 16; i++) g += '<circle cx="' + f1(S * (0.2 + r() * 0.02)) + '" cy="' + f1(T * 1.7) + '" r="' + f1(i * S * 0.082 + r() * 2) + '" fill="none" stroke="' + ring + '" stroke-opacity=".5" stroke-width="' + f1(0.6 + r() * 1.4) + '"/>';
    return '<svg viewBox="-3 -3 ' + f1(S + 6) + ' ' + f1(T + 6) + '" class="sect" aria-hidden="true"><defs><clipPath id="' + id + 'k"><path d="' + d + '"/></clipPath></defs><path d="' + d + '" fill="' + end + '"/><g clip-path="url(#' + id + 'k)">' + g + '</g><path d="' + line + '" fill="none" stroke="' + mix(f.b, f.l, 0.2) + '" stroke-width="' + f1(S * (o.cap || 0.034)) + '" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + f.s + '" stroke-opacity=".55" stroke-width="1"/></svg>'; }
  return { P: P, F: F, framed: framed, frame: frame, corner: corner, section: section, stops: stops, mix: mix };
})();
var MEASURE=(function MEASURE_CODE() {
  return function (o, U) { // o: {w,h,mat,m:{p,m,r},vb,art,c}; r is the moulding's width in inches
    var f1 = function (n) { return Math.round(n * 10) / 10; }, fr = function (n) { var a = Math.floor(n), q = Math.round((n - a) * 4); if (q === 4) { a++; q = 0; } return a + (q ? ' ' + ['', '1/4', '1/2', '3/4'][q] : ''); };
    var r = o.m.r, OW = o.w + 2 * o.mat + 2 * r, OH = o.h + 2 * o.mat + 2 * r, X0 = 104, Y0 = 96, AW = 760, AH = 700, s = Math.min(AW / OW, AH / OH, 40), W = OW * s, H = OH * s, i, g = '', t = '', step = s < 11 ? 6 : s < 19 ? 4 : 2;
    var x = X0 + (AW - W) / 2, y = Y0 + (AH - H) / 2, gx = x % s, n; x = X0 + Math.round((x - X0) / s) * s; if (x + W > X0 + AW + 4) x = X0; y = Y0 + Math.floor((y - Y0) / s) * s; if (y < Y0) y = Y0;
    var thin = '', bold = ''; for (i = 0; X0 + i * s <= 972; i++) { (i % step ? (thin += 'M' + f1(X0 + i * s) + ' 40V930') : (bold += 'M' + f1(X0 + i * s) + ' 40V930')); if (i % step === 0 && i) t += '<text x="' + f1(X0 + i * s) + '" y="962" text-anchor="middle">' + i + '</text>'; }
    for (i = 0; 930 - i * s >= 40; i++) { (i % step ? (thin += 'M' + X0 + ' ' + f1(930 - i * s) + 'H972') : (bold += 'M' + X0 + ' ' + f1(930 - i * s) + 'H972')); if (i % step === 0 && i) t += '<text x="86" y="' + f1(930 - i * s + 8) + '" text-anchor="end">' + i + '</text>'; }
    var pic = U.framed({ id: 'ms', w: W, h: H, rail: r * s, p: o.m.p, m: o.m.m, vb: o.vb, art: o.art, mat: o.mat ? { c: o.c || '#fbf8f0', w: o.mat * s } : null, glass: 1 }).replace('<svg ', '<svg x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(W) + '" height="' + f1(H) + '" ');
    var ay = y + (r + o.mat) * s, ax = x + (r + o.mat) * s, dm = function (d, q) { return '<path d="' + d + '"/>' + q; }, tw = function (a, b, c, z) { var w = c.length * 15 + 20; return '<g transform="translate(' + f1(a) + ' ' + f1(b) + ')' + (z ? ' rotate(-90)' : '') + '"><rect x="' + -w / 2 + '" y="-19" width="' + w + '" height="38" rx="3"/><text y="9.6" text-anchor="middle">' + c + '</text></g>'; };
    var yb = y + H + 34, xr = x + W + 34; if (yb > 905) yb = 905;
    var pl = 7.5 * s, px = 900 - 0, pencil = '';
    return { svg: '<g class="ms__thin"><path d="' + thin + '"/></g><g class="ms__bold"><path d="' + bold + '"/></g><g class="ms__n">' + t + '</g><rect x="' + f1(x + 10) + '" y="' + f1(y + 14) + '" width="' + f1(W) + '" height="' + f1(H) + '" fill="#000" opacity=".42" filter="url(#msb)"/>' + pic + '<g class="ms__d">' + dm('M' + f1(x) + ' ' + f1(yb) + 'h' + f1(W) + 'M' + f1(x) + ' ' + f1(yb - 12) + 'v24M' + f1(x + W) + ' ' + f1(yb - 12) + 'v24', tw(x + W / 2, yb, fr(OW) + ' in')) + dm('M' + f1(xr) + ' ' + f1(y) + 'v' + f1(H) + 'M' + f1(xr - 12) + ' ' + f1(y) + 'h24M' + f1(xr - 12) + ' ' + f1(y + H) + 'h24', tw(xr, y + H / 2, fr(OH) + ' in', 1)) + '</g>', out: fr(OW) + ' x ' + fr(OH) + ' inches' };
  };
})();
(function(){var s=document.querySelector('[data-uf=measure]');if(!s)return;var ms=[{"p":"flat","m":"oak","n":"Flat oak","r":1.25},{"p":"cap","m":"black","n":"Black cap","r":1},{"p":"scoop","m":"gilt","n":"Gold scoop","r":2.25},{"p":"bull","m":"red","n":"Red bullnose","r":1.25},{"p":"step","m":"white","n":"White steps","r":1.5}],pics=[["0 0 300 400","<use href=\"#pic-tulip\" width=\"300\" height=\"400\"/>",0],["0 0 400 300","<use href=\"#pic-blocks\" width=\"400\" height=\"300\"/>",1]],k=0,I={};s.querySelectorAll('[data-in]').forEach(function(i){I[i.dataset.in]=i;});
function num(i){var v=parseFloat(i.value);if(isNaN(v))v=+i.min;return Math.max(+i.min,Math.min(+i.max,v));}
function draw(){var w=num(I.w),h=num(I.h),mt=num(I.mat),want=w>h?1:0,p=pics.filter(function(q){return q[2]===want;})[0]||pics[0],r=MEASURE({w:w,h:h,mat:mt,m:ms[k],vb:p[0],art:p[1]},MOULD);s.querySelector('[data-draw]').innerHTML=r.svg;UF.text(s,'[data-out]',r.out);UF.say('Size of the art',w+' x '+h+' inches');UF.say('Frame idea',ms[k].n+(mt?', '+mt+' inch mat':', no mat'));}
Object.keys(I).forEach(function(q){I[q].addEventListener('input',draw);I[q].addEventListener('change',function(){I[q].value=num(I[q]);draw();});});
s.querySelectorAll('[data-up],[data-dn]').forEach(function(b){b.addEventListener('click',function(){var i=I[b.dataset.up||b.dataset.dn],t=+i.step;i.value=Math.max(+i.min,Math.min(+i.max,num(i)+(b.dataset.up?t:-t)));draw();});});
UF.group(s,'[data-k]',function(b){k=+b.dataset.k;UF.text(s,'[data-n]',ms[k].n);draw();});})();