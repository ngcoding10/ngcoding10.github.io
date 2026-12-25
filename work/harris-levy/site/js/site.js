window.HOURS = [null,[["09:00","16:00"]],[["09:00","16:00"]],[["09:00","16:00"]],[["09:00","16:00"]],null,null];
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
function Q1LINEN(w, h, k, o) {
  var M = Q1MESH(w * k, h * k), hw = w * .455, R = 13, top = 16, L = h - top - R - 26, cx = w / 2, q = o.cloth === 'quilt', T = o.thread, S = 2;
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function rnd(a, b) { var n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); }
  // the letters: a mask, softened, so every stitch column has a lit and a shaded side
  var c = document.createElement('canvas'), cw = c.width = Math.round(hw * 2 * S), ch = c.height = Math.round(L * S), x = c.getContext('2d', { willReadFrequently: true }), s = (o.letters || ' ').slice(0, 3), mid = ch * (o.cloth === 'table' ? .43 : .40), sz = ch * .56;
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = x.strokeStyle = '#000'; x.lineJoin = 'round';
  function font(z) { return (o.look === 'script' ? 'italic 500 ' : '600 ') + z + 'px "EB Garamond"'; }
  function put(t, X, z, dy) { x.font = font(z); var m = x.measureText(t), a = m.actualBoundingBoxAscent, d = m.actualBoundingBoxDescent; x.lineWidth = z * .018; x.fillText(t, X, mid + (a - d) / 2 + (dy || 0)); x.strokeText(t, X, mid + (a - d) / 2 + (dy || 0)); return m.width; }
  if (o.look === 'round') sz *= .5;
  if (s.length === 3) { x.font = font(sz * 1.2); var A = x.measureText(s[1]).width; x.font = font(sz * .74); var B = x.measureText(s[0]).width, C = x.measureText(s[2]).width, g = sz * .07; put(s[0], cw / 2 - A / 2 - g - B / 2, sz * .74); put(s[1], cw / 2, sz * 1.2); put(s[2], cw / 2 + A / 2 + g + C / 2, sz * .74); }
  else if (s.length === 2) { x.font = font(sz); var a1 = x.measureText(s[0]).width, a2 = x.measureText(s[1]).width, g2 = sz * .05; put(s[0], cw / 2 - a2 / 2 - g2, sz); put(s[1], cw / 2 + a1 / 2 + g2, sz); } else put(s, cw / 2, sz * 1.1);
  if (o.look === 'round') { var rr = ch * .335; x.lineWidth = 5; x.beginPath(); x.arc(cw / 2, mid, rr, 0, 7); x.stroke(); for (var i = 0; i < 28; i++) { var an = i / 28 * Math.PI * 2; x.save(); x.translate(cw / 2 + Math.cos(an) * rr * 1.09, mid + Math.sin(an) * rr * 1.09); x.rotate(an + (i % 2 ? .75 : -.75)); x.beginPath(); x.ellipse(0, 0, rr * .105, rr * .038, 0, 0, 7); x.fill(); x.restore(); } }
  var im = x.getImageData(0, 0, cw, ch).data, m = new Float32Array(cw * ch), b = new Float32Array(cw * ch); for (var i2 = 0; i2 < m.length; i2++) m[i2] = im[i2 * 4 + 3] / 255; b.set(m);
  for (var pass = 0; pass < 3; pass++) { var n = new Float32Array(b.length), r = 3; for (var y = 0; y < ch; y++) for (var e = 0, X = -r; X < cw; X++) { if (X + r < cw) e += b[y * cw + X + r]; if (X - r - 1 >= 0) e -= b[y * cw + X - r - 1]; if (X >= 0) n[y * cw + X] = e / 7; } for (X = 0; X < cw; X++) for (e = 0, y = -r; y < ch; y++) { if (y + r < ch) e += n[(y + r) * cw + X]; if (y - r - 1 >= 0) e -= n[(y - r - 1) * cw + X]; if (y >= 0) b[y * cw + X] = e / 7; } }
  function at(A, X, Y) { X |= 0; Y |= 0; return X < 0 || Y < 0 || X >= cw || Y >= ch ? 0 : A[Y * cw + X]; }
  // damask figure
  function dam(X, Y) { var W = 74, H = 96, r = Math.floor(Y / (H / 2)), u = ((X + (r & 1 ? W / 2 : 0)) % W + W) % W / W - .5, v = ((Y % (H / 2)) + H / 2) % (H / 2) / H * 2 - .5; var d = Math.hypot(u * 1.25, v * .62), a = Math.atan2(v * .62, u * 1.25), p = .20 + .085 * Math.cos(a * 6) + .03 * Math.cos(a * 12); if (d < .06) return 0; if (d < p) return 1; var e = Math.abs(Math.abs(u) - (.33 + .08 * Math.cos(v * 6.28))); return e < .028 ? 1 : 0; }
  var base = { sheet: [252, 248, 239], towel: [191, 214, 205], table: [236, 220, 186], kitchen: [252, 250, 243], quilt: [170, 194, 214] }[o.cloth];
  M.sheet(120, 90, function (u, v) {
    var t = v * 2 - 1, d = Math.max(0, (u - .14) / .86), A = (q ? 2.4 : .8) + (q ? 9 : 13) * Math.pow(d, 1.25) * (.30 + .70 * Math.pow(Math.abs(t), 1.4)), f = Math.sin(t * (q ? 6.4 : 9.2) + .7) * A + Math.sin(t * (q ? 11 : 17.5) + 2.2) * A * .34;
    if (q) { var a = (t * hw + d * L) / 46, b2 = (t * hw - d * L) / 46; f += 5.5 * Math.pow(Math.abs(Math.sin(a * Math.PI) * Math.sin(b2 * Math.PI)), .6); }
    var X = cx + t * hw * (1 + .035 * d) + Math.sin(t * 7 + 1) * 3 * d; if (u < .14) { var g = u / .14 * Math.PI; return [X * k, (top + R - R * Math.sin(g)) * k, (-R * Math.cos(g) + f * .2) * k]; } return [X * k, (top + R + d * L + f * .42 * d + Math.sin(t * 2.6 + .5) * 5 * d) * k, (R + f) * k];
  }, function (u, v, n) {
    var t = v * 2 - 1, d = Math.max(0, (u - .14) / .86), X = t * hw, Y = d * L, c = base, l = .60 + .40 * n[2] - .30 * n[0] - .16 * n[1], g = 1, up = L - Y;
    if (u < .14) l *= .72 + .28 * ss(0, .075, u);
    if (o.cloth === 'sheet') { g = 1 + (rnd(X * 2 | 0, Y * 2 | 0) - .5) * .022; if (up > 25 && up < 31) { var z = ((X % 5) + 5) % 5; g = z < 2.3 ? .80 : 1.02; } if ((up > 33 && up < 35.5) || (up > 20.5 && up < 23) || (up > 38 && up < 39.4)) c = T; }
    if (o.cloth === 'towel') { var band = up > 26 && up < 52; g = band ? ((up % 5) < 1.1 ? .9 : 1.03) : up < 6 ? .97 : .90 + .20 * rnd(Math.floor(X / 1.7), Math.floor((Y + (Math.floor(X / 1.7) & 1)) / 2.1)); if (band && (up > 36 && up < 42)) c = T; }
    if (o.cloth === 'table') { g = dam(X, Y) ? 1.045 + n[0] * .22 : .955 - n[0] * .16; if (up < 13) g = 1; if (up > 12 && up < 13.4) g = .82; }
    if (o.cloth === 'kitchen') { var a = ((X + 7) % 40 + 40) % 40 < 14, b1 = ((Y + 14) % 40 + 40) % 40 < 14, bl = [44, 78, 146]; if (a || b1) { var p = a && b1 ? .84 : .42; c = [c[0] + (bl[0] - c[0]) * p, c[1] + (bl[1] - c[1]) * p, c[2] + (bl[2] - c[2]) * p]; } g = 1 + ((((X + Y) % 2.4) + 2.4) % 2.4 < 1 ? -.035 : .02); }
    if (q) { var s1 = Math.abs(((X + Y) / 46 % 1 + 1) % 1 - .5), s2 = Math.abs(((X - Y) / 46 % 1 + 1) % 1 - .5), e = Math.max(s1, s2); if (e > .478) g = .80; }
    if (Math.abs(t) > .985 || up < 1.2) g *= .93;
    var px = (X + hw) * S, py = Y * S, m0 = d > 0 ? at(m, px, py) : 0, sd = d > 0 ? at(b, px - 4, py - 6) * (1 - m0) * .30 : 0; g *= 1 - sd;
    var r = [c[0] * l * g, c[1] * l * g, c[2] * l * g];
    if (m0 > .02) { var gx = at(b, px + 2, py) - at(b, px - 2, py), gy = at(b, px, py + 2) - at(b, px, py - 2), li = .86 + gx * 1.5 + gy * 1.7, st = Math.sin((px * .34 + py * .94) * 1.55 + rnd(Math.floor(px / 9), 3) * .8), w = li * l + st * .085, q2 = Math.max(0, li - 1.02) * .7; r = [0, 1, 2].map(function (i) { var z = T[i] * w + (255 - T[i]) * (q2 + Math.max(0, st) * .10); return r[i] + (z - r[i]) * m0; }); }
    return r;
  });
  return M.canvas();
}

(function(){var h=document.querySelector('[data-q1hl]');if(!h)return;var cv=h.querySelector('canvas'),w=h.querySelector('[data-w]'),m=h.querySelector('[data-m]'),N={"sheet":"Sheets","towel":"Towels","table":"Tablecloths","kitchen":"Kitchen towels","quilt":"Comforters"},LN={"straight":"Straight","script":"Slanted","round":"Ring"},TH=[["Navy",[31,53,102]],["Red",[176,37,31]],["Gold",[185,138,47]],["Forest",[44,90,67]],["Silver",[141,148,155]],["Rose",[207,111,119]]],s={c:"sheet",l:"straight",t:1},q;
function draw(){q=0;var r=cv.getBoundingClientRect();if(!r.width)return;var k=Math.min(2,r.width/480*Math.min(devicePixelRatio||1,2)),v=w.value.toUpperCase().replace(/[^\p{L}]/gu,''),n=Q1LINEN(480,320,k,{cloth:s.c,letters:v||' ',look:s.l,thread:TH[s.t][1]});cv.width=n.width;cv.height=n.height;cv.getContext('2d').drawImage(n,0,0);m.href='mailto:info@harrislevy.com?subject='+encodeURIComponent('A monogram')+'&body='+encodeURIComponent('On: '+N[s.c]+'\nInitials: '+v+'\nStyle: '+LN[s.l]+'\nThread: '+TH[s.t][0]+'\nHow many pieces: \nMy name and phone: ')}
function go(){if(!q)q=requestAnimationFrame(draw)}
h.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;['c','l','t'].forEach(function(a){if(b.dataset[a]!=null){s[a]=a==='t'?+b.dataset[a]:b.dataset[a];h.querySelectorAll('.q1hl__p [data-'+a+']').forEach(function(x){x.setAttribute('aria-pressed',x.dataset[a]===b.dataset[a])})}});go()});w.addEventListener('input',go);w.addEventListener('focus',function(){w.select()});
draw();if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('600 40px "EB Garamond"','A'),document.fonts.load('italic 500 40px "EB Garamond"','A')]).then(go,go);var W=innerWidth,t;addEventListener('resize',function(){if(innerWidth===W)return;W=innerWidth;clearTimeout(t);t=setTimeout(draw,200)})})();
(function(){var h=document.querySelector('[data-sew]');if(!h)return;var D=JSON.parse(h.dataset.sew),i=0,I=[].slice.call(h.querySelectorAll('[data-v]')),q=function(a){return h.querySelector('['+a+']')};
function esc(t){return String(t).replace(/[<>&]/g,'')}
function go(){var s=D.s[i],k=s[0],p=D.p[k],dp=k!=='quilt'&&k!=='table',v=I.map(function(x){return esc(x.value)});q('data-o').setAttribute('d',p);q('data-i').setAttribute('d',p);q('data-i').setAttribute('transform','translate(150 124) scale(.88 .87) translate(-150 -124)');q('data-side').innerHTML=dp?'<path d="'+p+'" transform="translate(9 11)" fill="#c9b27e" stroke="#17243f" stroke-width="2"/>':'';
var t='<text x="150" y="20" data-w>'+(v[0]?v[0]+' in':'')+'</text>'+(k==='round'?'':'<text x="28" y="130">'+(v[1]?v[1]+' in':'')+'</text>')+(dp?'<text x="150" y="256">'+(v[2]?v[2]+' in deep':'')+'</text>':'');q('data-tx').innerHTML=t;q('data-d').textContent=s[2];h.querySelector('[data-n="0"]').textContent=k==='round'?'Across':'Width';I[1].parentNode.hidden=k==='round';I[2].parentNode.hidden=!dp;
q('data-sm').href='mailto:info@harrislevy.com?subject='+encodeURIComponent('Made to size: '+s[1])+'&body='+encodeURIComponent(s[1]+'\n'+(k==='round'?'Across: ':'Width: ')+I[0].value+' in'+(k==='round'?'':'\nLength: '+I[1].value+' in')+(dp?'\nDepth: '+I[2].value+' in':'')+'\nFabric or color I like: \nMy name and phone: ')}
h.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){i=+b.dataset.k;h.querySelectorAll('[data-k]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});D.s[i][3].forEach(function(v,j){I[j].value=v});go()})});I.forEach(function(x){x.addEventListener('input',go)});go()})();