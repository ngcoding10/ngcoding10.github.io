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

(function(){var g=document.querySelector('[data-awn]');if(!g)return;var DRAW=function DRAW(o) {
  var X0 = 70, X1 = 930, KX = -0.4, KY = 0.34, B = 300; // the wall line under the awning is at y = B
  function P(x, z, y) { return [x + z * KX, B - y + z * KY]; }
  function pt(a) { return a[0].toFixed(1) + ' ' + a[1].toFixed(1); }
  function sh(hex, t) { var n = [1, 3, 5].map(function (i) { return parseInt(hex.slice(i, i + 2), 16); }); return '#' + n.map(function (v) { v = t < 0 ? v * (1 + t) : v + (255 - v) * t; return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0'); }).join(''); }
  var S = { commercial: [[0, 168], [150, 44], [150, 4]], box: [[0, 150], [118, 150], [118, 14]], retractable: [[0, 96], [230, 20], [230, -12]], triangle: [[0, 176], [140, 6]], waterfall: [] }[o.shape];
  var i, k; if (o.shape === 'waterfall') { S = []; for (i = 0; i <= 10; i++) { var a = i / 10 * Math.PI / 2; S.push([140 * Math.sin(a), 6 + 164 * Math.cos(a)]); } }
  var n = 16, w = (X1 - X0) / n, h = '', L = S.length - 1, last = S[L], pale = '#f7f1e3';
  // shadow on the wall and the glass
  h += '<path d="M' + pt([X0 - 26, B - S[0][1] * 0.4]) + 'L' + pt([X1 + 6, B - S[0][1] * 0.4]) + 'L' + pt([X1 + 6, B + 74]) + 'L' + pt([X0 - 26, B + 74]) + 'Z" fill="#0a1512" opacity=".3"/>';
  // underside and far frame
  h += '<path d="M' + pt(P(X0, 0, last[1])) + 'L' + pt(P(X1, 0, last[1])) + 'L' + pt(P(X1, last[0], last[1])) + 'L' + pt(P(X0, last[0], last[1])) + 'Z" fill="' + sh(o.c, -0.62) + '"/>';
  if (o.shape === 'retractable') { [X0 + 70, X1 - 90].forEach(function (x) { h += '<path d="M' + pt(P(x, 0, 40)) + 'L' + pt(P(x + 80, 110, 20)) + 'L' + pt(P(x + 4, 224, 0)) + '" fill="none" stroke="#dfe3e4" stroke-width="9" stroke-linejoin="round"/>'; }); }
  // cloth, one strip at a time from the wall out
  for (k = 0; k < L; k++) { var A = S[k], C = S[k + 1], steep = Math.atan2(A[1] - C[1], C[0] - A[0]) / 1.5708, val = o.shape !== 'box' && o.shape !== 'waterfall' && o.shape !== 'triangle' && k === L - 1, t = o.shape === 'box' ? (k ? -0.05 : 0.24) : val ? -0.16 : 0.12 - steep * 0.22;
    for (i = 0; i < n; i++) { var col = sh(o.stripe && i % 2 ? pale : o.c, t), xa = X0 + i * w, xb = xa + w + 0.6, d = 'M' + pt(P(xa, A[0], A[1])) + 'L' + pt(P(xb, A[0], A[1])) + 'L' + pt(P(xb, C[0], C[1]));
      if (val && o.shape === 'retractable') { var m = P(xa + w / 2, C[0], C[1] - 24), e = P(xa, C[0], C[1]); d += 'Q' + pt([m[0] + w * 0.36, m[1]]) + ' ' + pt(m) + 'Q' + pt([m[0] - w * 0.36, m[1]]) + ' ' + pt(e) + 'Z'; } else d += 'L' + pt(P(xa, C[0], C[1])) + 'Z';
      h += '<path d="' + d + '" fill="' + col + '"/>'; if (!val && o.shape !== 'waterfall' && i) h += '<path d="M' + pt(P(xa, A[0], A[1])) + 'L' + pt(P(xa, C[0], C[1])) + '" stroke="#000" stroke-width="1.4" opacity=".13"/>'; } }
  if (o.shape === 'waterfall') for (i = 1; i < n; i++) { var q = ''; S.forEach(function (s, j) { q += (j ? 'L' : 'M') + pt(P(X0 + i * w, s[0], s[1])); }); h += '<path d="' + q + '" fill="none" stroke="#000" stroke-width="1.4" opacity=".13"/>'; }
  // the end you can see
  if (o.shape !== 'retractable') { var c = 'M' + pt(P(X1, 0, last[1])); S.forEach(function (s) { c += 'L' + pt(P(X1, s[0], s[1])); }); h += '<path d="' + c + 'Z" fill="' + sh(o.c, -0.4) + '"/>'; }
  // edges
  h += '<path d="M' + pt(P(X0, S[0][0], S[0][1])) + 'L' + pt(P(X1, S[0][0], S[0][1])) + '" stroke="' + sh(o.c, 0.4) + '" stroke-width="4"/>'; if (o.shape === 'commercial' || o.shape === 'retractable') h += '<path d="M' + pt(P(X0, S[1][0], S[1][1])) + 'L' + pt(P(X1, S[1][0], S[1][1])) + '" stroke="' + sh(o.c, 0.34) + '" stroke-width="3" opacity=".8"/>'; if (o.shape === 'box') h += '<path d="M' + pt(P(X0, 118, 150)) + 'L' + pt(P(X1, 118, 150)) + '" stroke="' + sh(o.c, 0.4) + '" stroke-width="3" opacity=".8"/>';
  // the lettering lies on the biggest face
  var F = { commercial: [S[0], S[1], 0.56], box: [S[1], S[2], 0.5], retractable: [S[0], S[1], 0.55], triangle: [S[0], S[1], 0.52], waterfall: [S[3], S[9], 0.5] }[o.shape], u = P(0, F[0][0], F[0][1]), v = P(0, F[1][0], F[1][1]), vx = v[0] - u[0], vy = v[1] - u[1], T = o.text || ' ', fs = Math.min(o.shape === 'retractable' ? 118 : 112, 1180 / Math.max(6, T.length)), cy = F[2], len = o.shape === 'box' ? 136 : 190;
  var ox = (X0 + X1) / 2 + u[0] + vx * cy, oy = u[1] + vy * cy, mm = 'matrix(1 0 ' + (vx / len).toFixed(3) + ' ' + (vy / len).toFixed(3) + ' ' + ox.toFixed(1) + ' ' + oy.toFixed(1) + ')';
  var esc = T.replace(/&/g, '&amp;').replace(/</g, '&lt;'); var tx = function (s) { return '<text transform="' + mm + '" text-anchor="middle" y="' + (fs * 0.35).toFixed(1) + '" font-family="League Spartan,sans-serif" font-weight="700" font-size="' + fs.toFixed(1) + '" letter-spacing="1" ' + s + '>' + esc + '</text>'; };
  if (o.stripe) h += tx('fill="none" stroke="' + sh(o.c, -0.3) + '" stroke-width="17" stroke-linejoin="round"'); h += tx('fill="' + o.i + '"');
  return h;
};var o={"shape":"commercial","c":"#1f6b4a","i":"#fff6e0","stripe":false,"text":"YOUR SHOP"},C=[["Forest green","#1f6b4a","#fff6e0"],["Burgundy","#8c1f32","#ffe9c9"],["Navy","#1f3563","#ffffff"],["Black","#26282b","#ffd98a"],["Red","#d23a2a","#ffffff"],["Mustard","#e0a526","#2a1c08"]],S=[["commercial","Commercial","Slopes out over the sidewalk, with a flat strip along the front edge."],["box","Box","A square front, so the letters face the street straight on."],["retractable","Retractable","Rolls out for shade and back in when the wind picks up."],["triangle","Triangle","One clean slope down to a sharp edge."],["waterfall","Waterfall","The front curves down in a quarter circle."]],t=document.querySelector('[data-at]'),cn=C[0][0];
function up(){g.innerHTML=DRAW(o);var s=S.filter(function(x){return x[0]===o.shape})[0];document.querySelector('[data-al]').textContent=s[2];document.querySelector('[data-send]').href='mailto:sales@mastersignsny.com?subject='+encodeURIComponent("Awning quote")+'&body='+encodeURIComponent('Hello,\n\nI would like a quote for an awning.\nIt should say: '+o.text+'\nShape: '+s[1]+'\nCloth: '+cn+(o.stripe?', striped':'')+'\nWidth of the storefront: \nAddress: \nPhone: ')}
t.addEventListener('input',function(){o.text=t.value;up()});document.querySelectorAll('[data-as]').forEach(function(b){b.addEventListener('click',function(){o.shape=b.dataset.as;document.querySelectorAll('[data-as]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});up()})});document.querySelectorAll('[data-ac]').forEach(function(b){b.addEventListener('click',function(){var c=C[+b.dataset.ac];o.c=c[1];o.i=c[2];cn=c[0];document.querySelectorAll('[data-ac]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});up()})});var x=document.querySelector('[data-ax]');x.addEventListener('click',function(){o.stripe=!o.stripe;x.setAttribute('aria-pressed',o.stripe);up()});up();})();