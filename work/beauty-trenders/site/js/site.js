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

(function(){
function Q1LIP(W, H, o0) {
  o0 = o0 || {}; var N = W * H, S = o0.s || W * .335, cx = o0.x || W * .5, cy = o0.y || H * .5, Zz = new Float32Array(N), T = new Float32Array(N), K = new Uint8Array(N), Df = new Float32Array(N), Sp = new Float32Array(N), Fd = new Float32Array(N), Tx = new Float32Array(N), Cr = new Float32Array(N), nz = new Float32Array(4096), i, x, y;
  var sd = 5; for (i = 0; i < 4096; i++) { sd = (sd * 16807) % 2147483647; nz[i] = sd / 2147483647; }
  function no(a, b) { var p = Math.floor(a), q = Math.floor(b), u = a - p, v = b - q; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); function g(m, n) { return nz[(m & 63) + ((n & 63) << 6)]; } return (g(p, q) * (1 - u) + g(p + 1, q) * u) * (1 - v) + (g(p, q + 1) * (1 - u) + g(p + 1, q + 1) * u) * v; }
  function sm(a, b, t) { t = (t - a) / (b - a); t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
  function ex(v) { return Math.exp(-v * v); }
  function up(x) { var a = Math.abs(x); return a >= 1 ? mid(x) : mid(x) + (.312 * Math.pow(1 - Math.pow(a, 2.05), 1.06) + .052 * ex((a - .215) / .15) - .040 * ex(x / .10)) * (1 - Math.pow(a, 9)); }
  function mid(x) { var a = Math.abs(x); return .052 * a * a - .034 * ex(x / .19) + .018 * ex((a - .36) / .18); }
  function lo(x) { var a = Math.abs(x); return a >= 1 ? mid(x) : mid(x) - .465 * Math.pow(1 - Math.pow(a, 2.42), 1.04) * (1 - .02 * ex(x / .2)); }
  function hgt(x, y) { // height above the face, and how far across the lip we are
    var a = Math.abs(x), m = mid(x), z = -.20 * x * x - .07 * y * y, k = 0, t = 9, u = up(x), l = lo(x), f = Math.pow(Math.max(0, 1 - Math.pow(a, 2.3)), .62);
    if (a < 1 && y >= m && y <= u + .0001) { k = 1; t = (y - m) / Math.max(.004, u - m); z += .175 * f * (1 - Math.pow(t, 2.1)) * (1 + .12 * ex(x / .13)) + .010 * f * ex((t - 1) / .16) + (.015 * ex((a - .13) / .085) - .013 * ex(x / .085)) * t * t * t; }
    else if (a < 1 && y < m && y >= l) { k = 2; t = (m - y) / Math.max(.004, m - l); z += .250 * f * (1 - Math.pow(t, 2.5)) * (.60 + .40 * Math.sin(Math.PI * Math.min(1, .16 + t * .92))) * (1 - .055 * ex(x / .11)) + .008 * f * ex((t - 1) / .16); }
    else if (y > u) { var d = y - u; z += .015 * ex((a - .13 - .03 * d) / .085) * sm(.62, .02, d) - .013 * ex(x / .085) * sm(.62, .02, d) + .010 * ex(d / .05) * f; }
    else { d = l - y; z += -.080 * ex((d - .15) / .13) * sm(0, .14, d) * ex(x / .62) + .055 * sm(.12, .70, d) * ex(x / .9) + .008 * ex(d / .05) * f; }
    if (a < 1.08) z -= .062 * ex((y - m) / (k === 2 ? .034 : .026)) * sm(1.07, .80, a);
    if (k) { var q = k === 1 ? x / (1 + .16 * t) : x / (1 + .30 * t), c = no(q * 21 + 7, t * .8 + k * 9), c2 = no(q * 44 + 31, t * 1.1 + k * 5), w = Math.pow(1 - Math.abs(2 * c - 1), 3) * .62 + Math.pow(1 - Math.abs(2 * c2 - 1), 2.4) * .40; w *= Math.sin(Math.PI * Math.min(1, .12 + t * .84)); z -= .0046 * w; hgt.w = w; } else hgt.w = 0;
    hgt.k = k; hgt.t = t; return z;
  }
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) { i = y * W + x; var X = (x - cx) / S, Y = (cy - y) / S; Zz[i] = hgt(X, Y); K[i] = hgt.k; T[i] = hgt.t; Cr[i] = hgt.w; }
  (function (a) { var o = new Float32Array(N), n; for (n = 0; n < 2; n++) { for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) { i = y * W + x; o[i] = (a[i] * 4 + (a[i - 1] + a[i + 1] + a[i - W] + a[i + W]) * 2 + a[i - W - 1] + a[i - W + 1] + a[i + W - 1] + a[i + W + 1]) / 16; } for (i = 0; i < N; i++) if (o[i]) a[i] = o[i]; } })(Zz);
  function un(v) { var l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; }
  var A = un([-.40, .50, .80]), B = un([.86, .10, .42]), HA = un([A[0], A[1], A[2] + 1]), HB = un([B[0], B[1], B[2] + 1]), HC = un([-.12, .16, 1.5]);
  for (y = 1; y < H - 1; y++) for (x = 1; x < W - 1; x++) {
    i = y * W + x; X = (x - cx) / S; Y = (cy - y) / S; var gx = (Zz[i + 1] - Zz[i - 1]) * S * .5, gy = (Zz[i - W] - Zz[i + W]) * S * .5, k = K[i], g1 = no(x * .55, y * .55) - .5, g2 = no(x * .19, y * .19) - .5; if (!k) { gx += g1 * .10 + g2 * .05; gy += g2 * .10; } else { gx += g1 * .05; gy += g2 * .05; }
    var l = 1 / Math.sqrt(gx * gx + gy * gy + 1), n0 = -gx * l, n1 = -gy * l, d = n0 * A[0] + n1 * A[1] + l * A[2], e = n0 * B[0] + n1 * B[1] + l * B[2], df = .24 + .80 * Math.pow(Math.max(0, (d + .30) / 1.30), 1.35) + .12 * Math.max(0, e), t = T[i], m = mid(X), a = Math.abs(X);
    var ao = 1 - .80 * ex((Y - m) / .016) * sm(1.05, .84, a) - (Y < m ? .30 * ex((m - Y) / .065) * sm(1.02, .7, a) : .10 * ex((Y - m) / .06) * sm(1, .8, a)); if (!k && Y < m && a < 1.05) { var dd = lo(X) - Y; ao *= 1 - .30 * ex((dd - .05) / .11) * ex(X / .66); } ao *= 1 - .06 * Cr[i];
    var s = 0, h = n0 * HA[0] + n1 * HA[1] + l * HA[2], h2 = n0 * HB[0] + n1 * HB[1] + l * HB[2], h3 = n0 * HC[0] + n1 * HC[1] + l * HC[2]; if (k) s = Math.pow(Math.max(0, h), 60) * .42 + Math.pow(Math.max(0, h3), 90) * .34 + Math.pow(Math.max(0, h2), 34) * .10; else s = Math.pow(Math.max(0, h), 20) * .15 + Math.pow(Math.max(0, h2), 16) * .045; Sp[i] = s * (1 - .55 * Cr[i]) * Math.min(1, ao * 1.1);
    Df[i] = Math.max(.02, df * Math.max(.04, ao)); Tx[i] = 1 + g1 * (k ? .04 : .050) + g2 * .05; Fd[i] = o0.full ? sm(-1.72, -.92, X + .18 * Y) * (1 - .34 * sm(.7, 1.9, Math.hypot(X * .8, Y * 1.5))) : sm(1.0, .34, Math.hypot(X / 1.5, Y / 1.1));
  }
  return { w: W, h: H, paint: function (cv, o) {
    cv.width = W; cv.height = H; var c = cv.getContext('2d'), im = c.createImageData(W, H), p = im.data, deep = o.skin === 'deep', sk = deep ? [156, 100, 72] : [240, 194, 168], own = o.lip === 'dark' || deep ? [118, 70, 66] : [206, 140, 130], edge = deep ? [84, 48, 46] : [196, 128, 114], ink = Array.isArray(o.lip) ? o.lip : null, am = o.amount == null ? .84 : o.amount, i;
    for (i = 0; i < N; i++) { var f = Fd[i]; if (f <= .002) continue; var k = K[i], t = T[i], r, g, b, d = Df[i] * Tx[i], X = (i % W - cx) / S, Y = (cy - (i / W | 0)) / S, bl = no(X * 5 + 3, Y * 5 + 8) - .5;
      if (k) { var q = sm(.55, 1, t), e = sm(1.0, .90, t); r = own[0] * (1 - q * .5) + edge[0] * q * .5 + bl * 26; g = own[1] * (1 - q * .5) + edge[1] * q * .5 + bl * 20; b = own[2] * (1 - q * .5) + edge[2] * q * .5 + bl * 18; if (!ink) { var fade = sm(1.0, deep ? .80 : .66, t); r = sk[0] * (1 - fade) + r * fade; g = sk[1] * (1 - fade) + g * fade; b = sk[2] * (1 - fade) + b * fade; } else { var a = am * (.72 + .28 * sm(1.0, .3, t)) * e; r = sk[0] * (1 - e) + r * e; g = sk[1] * (1 - e) + g * e; b = sk[2] * (1 - e) + b * e; r = r * (1 - a) + ink[0] * a; g = g * (1 - a) + ink[1] * a; b = b * (1 - a) + ink[2] * a; } }
      else { r = sk[0] + bl * 10; g = sk[1] + bl * 10; b = sk[2] + bl * 8; var rd = ex((Math.abs(X) - 1.04) / .16) * ex((Y - .02) / .12); r -= 6 * rd; g -= 12 * rd; b -= 11 * rd; }
      var red = (1 - Math.min(1, d)) * .22, s = Sp[i] * (ink ? 1.15 : .8) * (deep ? .8 : 1), j = i * 4; p[j] = r * d * (1 + red * .5) + 255 * s; p[j + 1] = g * d * (1 - red) + 240 * s; p[j + 2] = b * d * (1 - red * .9) + 232 * s; p[j + 3] = 255 * f; }
    c.putImageData(im, 0, 0); return cv;
  } };
}
function Q1BROW(cv, kind, o) {
  var W = cv.width, H = cv.height, c = cv.getContext('2d'), k = W / 900, deep = o && o.skin === 'deep', sd = 41, i, P = Math.PI; function r() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; } r(); r();
  var sk = deep ? ['#8a5a40', '#a9724f', '#6b412c'] : ['#e3b092', '#f3cbb0', '#c98f70'], ink = deep ? '30,16,12' : '58,34,24', g = c.createLinearGradient(0, 0, W * .25, H); g.addColorStop(0, sk[1]); g.addColorStop(.5, sk[0]); g.addColorStop(1, sk[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(W * .56, H * .78, 10, W * .56, H * .78, W * .42); g.addColorStop(0, deep ? 'rgba(226,164,120,.42)' : 'rgba(255,234,212,.55)'); g.addColorStop(1, deep ? 'rgba(226,164,120,0)' : 'rgba(255,234,212,0)'); c.save(); c.translate(0, H * .46); c.scale(1, .42); c.fillStyle = g; c.fillRect(0, 0, W, H * 1.6); c.restore();
  for (i = 0; i < 5200; i++) { c.fillStyle = r() < .5 ? 'rgba(120,60,36,.055)' : 'rgba(255,244,230,.09)'; var z = (1 + r() * 2) * k; c.fillRect(r() * W, r() * H, z, z); }
  function spine(t) { return [W * (.12 + .77 * t), H * (.60 - .27 * Math.sin(Math.pow(t, 1.16) * P * .80) + .015 * t)]; }
  function wide(t) { return H * (t < .1 ? .118 + .17 * t : .135 * Math.pow(1 - Math.pow((t - .1) / .9, 2.1), .78) + .004); }
  function at(t, v) { var a = spine(t), b = spine(Math.min(1, t + .01)), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; if (t >= .99) { a = spine(t); b = spine(t - .01); dx = a[0] - b[0]; dy = a[1] - b[1]; l = Math.hypot(dx, dy); } var w = wide(t); return [a[0] + dy / l * w * v, a[1] - dx / l * w * v]; }
  function hair(t, v, t2, v2, w, al) { var a = at(t, v), b = at(Math.min(1, t2), v2), m = at((t + t2) / 2 - .008, v * .35 + v2 * .65), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l * w, ny = dx / l * w; c.fillStyle = 'rgba(' + ink + ',' + al + ')'; c.beginPath(); c.moveTo(a[0] - nx * .55, a[1] - ny * .55); c.quadraticCurveTo(m[0] - nx, m[1] - ny, b[0], b[1]); c.quadraticCurveTo(m[0] + nx, m[1] + ny, a[0] + nx * .55, a[1] + ny * .55); c.fill(); }
  function strokes(n, w, al, from, to, len) { for (var i = 0; i < n; i++) { var t = from + (to - from) * (i + r() * .8) / n, f = Math.max(0, 1 - t / .23), L = (len || .10) * (.8 + .45 * r()); if (f > 0) { hair(t, -.96 + .26 * r(), t + L * (.12 + .62 * (1 - f)), .30 + .5 * r() * f, w, al); if (r() < .8) hair(t + .004, -.25 + .4 * r(), t + L * (.16 + .60 * (1 - f)), .62 + .34 * f, w * .9, al); if (f < .55) hair(t + .01, .92, t + L * .84, .16 + .4 * f, w * .9, al); } else { hair(t, -.96, t + L * .80, .10 + .34 * r(), w, al); hair(t + .012, .96, t + L * .88, .02 - .26 * r(), w, al); if (r() < .55) hair(t, -.35 + .5 * r(), t + L * .8, .25 - .3 * r(), w * .85, al * .9); } } }
  function powder(from, n, al) { for (var i = 0; i < n; i++) { var t = r(), v = (r() + r() + r()) / 1.5 - 1, d = Math.min(1, Math.max(0, (t - from) / .42)); d = .10 + .90 * d; if (r() > d * (1 - .25 * Math.pow(Math.abs(v), 4))) continue; var p = at(t, v * .99); c.fillStyle = 'rgba(' + ink + ',' + (al * (.5 + .5 * r())) + ')'; c.beginPath(); c.arc(p[0], p[1], (.6 + r() * .75) * k, 0, 7); c.fill(); } }
  c.save(); c.filter = 'blur(' + 9 * k + 'px)'; c.fillStyle = 'rgba(90,44,26,.12)'; c.beginPath(); for (i = 0; i <= 40; i++) { var q = at(i / 40, 1); c.lineTo(q[0], q[1]); } for (i = 40; i >= 0; i--) { q = at(i / 40, -1); c.lineTo(q[0], q[1]); } c.fill(); c.restore();
  strokes(26, 1.25 * k, .34, .02, .90, .085);
  if (kind === 'micro') strokes(72, 2.5 * k, .86, 0, .95, .125); if (kind === 'nano') strokes(128, 1.45 * k, .88, 0, .96, .115); if (kind === 'ombre') powder(-.04, 30000, .52); if (kind === 'combo') { powder(.16, 24000, .46); strokes(62, 2.1 * k, .84, 0, .80, .12); }
  g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(40,14,6,.16)'); g.addColorStop(.2, 'rgba(40,14,6,0)'); g.addColorStop(.8, 'rgba(40,14,6,0)'); g.addColorStop(1, 'rgba(40,14,6,.24)'); c.fillStyle = g; c.fillRect(0, 0, W, H); return cv;
}

var C={"shades":[["Nude",[196,112,98]],["Rose",[198,66,90]],["Coral",[222,84,72]],["Berry",[142,34,68]],["Red",[184,24,40]]],"on":1,"brows":[{"id":"micro","n":"Microblading","l":"Fine strokes, drawn to look like hairs.","p":["$450","$270","$310","$450"]},{"id":"ombre","n":"Ombré powder","l":"A soft powder look, lighter at the front and fuller at the tail.","p":["$450","$270","$310","$450"]},{"id":"combo","n":"Combo","l":"Hair strokes at the front, powder through the rest.","p":["$450","$270","$310","$450"]},{"id":"nano","n":"Nano strokes","l":"Hair strokes again, much finer.","p":["$460","$270","Ask","$460"]}],"what":["First session. Plan on about 3 hours.","A touch-up, for people who had their first session with us.","The later touch-up, up to a year and a half.","After 18 months it is a first session again."]},$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var box=$('.q1bet-p'),cv=$$('canvas',box),L=Q1LIP(1040,800,{s:345,x:575,y:352,full:1}),start=0,shade=C.on;
function a(){L.paint(cv[0],{skin:start?'deep':'light',lip:start?'dark':'pale'})}function b(){L.paint(cv[1],{skin:start?'deep':'light',lip:C.shades[shade][1],amount:start?.80:.84})}a();b();
var r=$('input',box);function x(){box.style.setProperty('--x',r.value+'%');r.setAttribute('aria-valuetext',r.value+' percent before')}r.addEventListener('input',x);x();
function group(q,f){$$(q+' button').forEach(function(e,i,l){e.addEventListener('click',function(){l.forEach(function(o){o.setAttribute('aria-pressed',o===e)});f(i)})})}
group('.q1bet-s',function(i){start=i;a();b()});group('.q1bet-k',function(i){shade=i;b()});
group('.q1bet-w',function(i){$$('.q1bet-b b').forEach(function(e,k){e.textContent=C.brows[k].p[i]});$('.q1bet-n').textContent=C.what[i]});
var q=$$('.q1bet-b canvas');(function n(){var c=q.shift();if(!c)return;setTimeout(function(){c.width=1000;c.height=456;Q1BROW(c,c.dataset.k,{skin:c.dataset.s});n()},50)})();
})();
