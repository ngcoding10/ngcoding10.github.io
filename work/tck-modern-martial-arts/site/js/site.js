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

(function(){function pick(root,sel,panes){var B=root.querySelectorAll(sel);B.forEach(function(b,i){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});root.querySelectorAll(panes).forEach(function(p,k){p.hidden=k!==i})})})}
document.querySelectorAll('[data-menu]').forEach(function(r){pick(r,'[data-tab]','.mn__p')});document.querySelectorAll('[data-chooser]').forEach(function(r){pick(r,'[data-c]','.ch__c')});
document.querySelectorAll('[data-adder]').forEach(function(f){var I=f.querySelectorAll('input'),o=f.querySelector('[data-sum]');function up(){var a=0,b=0,p=false;I.forEach(function(x){if(x.checked){a+=+x.dataset.lo;b+=+x.dataset.hi;if('plus' in x.dataset)p=true}});var m=function(v){return '$'+v.toLocaleString('en-US')};o.textContent=!a?'Tick a service':a===b?m(a)+(p?' and up':''):m(a)+' to '+m(b)+(p?' and up':'')}I.forEach(function(x){x.addEventListener('change',function(){if(x.checked&&x.dataset.g)I.forEach(function(y){if(y!==x&&y.dataset.g===x.dataset.g)y.checked=false});up()})});up()});
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();
(function(){var h=document.querySelector('[data-sea]');if(h)(function sea(root, P, MAX, C) {
  var cv = root.querySelector('canvas'), cx = cv.getContext('2d'), rg = root.querySelector('input'), W, H, Y0, cw, ch, cur = 0, pos = 0, spd = 0, raf = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches, T = 0;
  function sq(v) { v = Math.sin(v * 6.283) * 5; return v > 1 ? 1 : v < -1 ? -1 : v; }
  function dim(S) { cw = cv.clientWidth; ch = cv.clientHeight; W = Math.round(cw * S); H = Math.round(ch * S); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } Y0 = Math.round(H * .4); }
  function draw(S) {
    dim(S); var F = H * 1.05, HC = 1.36, fz = 2.72, px = W * (.13 + .69 * pos), fx = (px - W / 2) * fz / F, img = cx.createImageData(W, H - Y0), p = img.data, x, y, j = 0, k = pos, amp = .075 + .125 * k, run = Math.min(1, .7 + Math.abs(spd) * 9);
    function hgt(X, Z) {
      var s = fx - X, t = Z - fz, a = Math.abs(t), h = .014 * Math.sin(X * 2.1 + Z * 1.3 + T) + .012 * Math.sin(X * -1.2 + Z * 2.6 + T * 1.3), d2 = s * s + t * t * 1.6; h += amp * .8 * Math.exp(-d2 / (.05 + .1 * k));
      if (s > -.2) { var e = a - (s + .2) * .34, m = Math.exp(-s * .3) * run, w = .1 + .05 * s; h += amp * 1.25 * m * Math.exp(-e * e / (1.500 * w * w)) * Math.min(1, (s + .2) * 4); if (a < (s + .2) * .34) h += amp * .42 * m * Math.cos(s * 9 - T * 2) * (1 - a / ((s + .2) * .34)); } return h; }
    for (y = Y0; y < H; y++) { var z0 = HC * F / (y - Y0 + 1.5); for (x = 0; x < W; x++, j += 4) {
      var Z = z0, X = (x - W / 2) * Z / F, r, g, b;
      if (Z < 9.500) { var h = hgt(X, Z); Z = (HC - h) * F / (y - Y0 + 1.5); X = (x - W / 2) * Z / F; h = hgt(X, Z); var nx = (hgt(X + .02, Z) - h) / .02, nz = (hgt(X, Z + .02) - h) / .02; } else { nx = nz = h = 0; }
      var u = X * .74 + .5 + .042 * sq(Z * 2.22), v = Z * .74 + .02 + .042 * sq(X * 2.22 + .25), iu = Math.floor(u), iv = Math.floor(v), fu = u - iu, fv = v - iv, red = iv < 2 || iv === 5, c = red ? C[2] : (iu + iv) & 1 ? C[0] : C[1];
      var wd = .005 + Z * .0018, ed = Math.min(fu, 1 - fu, fv, 1 - fv), li = ed < wd ? .55 : ed < wd * 2.4 ? 1.12 : 1, q = 1 / Math.sqrt(nx * nx + nz * nz + 1), df = (.8 - nx * 1.05 + nz * .8) * q, hv = Math.max(0, (-nx * .42 + nz * .5 + .8) * q), sp = Math.pow(hv, 22) * .5, tx = ((Math.sin(X * 143) * Math.sin(Z * 137)) > .3 ? 1.035 : 1), fg = Math.min(1, Math.max(0, (Z - 3.500) / 16)); if (Z > 6) tx = 1;
      var L = Math.max(.12, df) * 1.12 * li * tx, G = sp * 120 + fg * 34; p[j] = c[0] * L + G; p[j + 1] = c[1] * L + G; p[j + 2] = c[2] * L + G; p[j + 3] = 255; } }
    cx.clearRect(0, 0, W, H); cx.putImageData(img, 0, Y0); cx.fillStyle = '#c9ccd1'; cx.fillRect(0, Y0 - 9 * S, W, 9 * S); cx.fillStyle = '#8f949c'; cx.fillRect(0, Y0 - 1.500 * S, W, 1.500 * S);
    fin(px, Y0 + HC * F / fz - F * amp * .5 / fz, H * (.17 + .47 * Math.pow(pos, .85)), S);
  }
  function fin(x, y, h, S) {
    cx.save(); cx.translate(x, y); cx.rotate(-.03 - spd * 1.2); cx.scale(h, -h);
    function shape(o) { cx.beginPath(); cx.moveTo(.56 + o, -.04); cx.bezierCurveTo(.4 + o, .4, .1 + o, .86, -.34 + o, 1); cx.bezierCurveTo(-.2 + o, .72, -.2 + o, .3, -.36 + o, -.04); cx.closePath(); }
    cx.save(); cx.globalAlpha = .3; cx.transform(1, 0, -.9, -.34, 0, -.02); shape(0); cx.fillStyle = '#05060a'; cx.fill(); cx.restore();
    var g = cx.createLinearGradient(-.4, .2, .5, .55); g.addColorStop(0, '#565c67'); g.addColorStop(.45, '#8d949f'); g.addColorStop(.8, '#dfe3e8'); g.addColorStop(1, '#ffffff'); shape(0); cx.fillStyle = g; cx.fill(); cx.save(); shape(0); cx.clip();
    var v = cx.createLinearGradient(0, 0, 0, .5); v.addColorStop(0, 'rgba(20,22,28,.6)'); v.addColorStop(1, 'rgba(20,22,28,0)'); cx.fillStyle = v; cx.fillRect(-1, -.1, 2, .7); cx.lineWidth = .012; cx.strokeStyle = 'rgba(40,44,52,.35)'; for (var i = 0; i < 5; i++) { cx.beginPath(); cx.moveTo(.32 - i * .13, 0); cx.quadraticCurveTo(.2 - i * .11, .5, -.18 - i * .03, .9 - i * .07); cx.stroke(); }
    /* the belt */
    cx.beginPath(); cx.moveTo(-.5, .27); cx.quadraticCurveTo(.05, .17, .6, .29); cx.lineTo(.6, .41); cx.quadraticCurveTo(.05, .29, -.5, .39); cx.closePath(); cx.fillStyle = '#fbfaf6'; cx.fill(); cx.lineWidth = .008; cx.strokeStyle = '#b9b5aa'; for (i = 1; i < 4; i++) { cx.beginPath(); cx.moveTo(-.5, .27 + i * .03); cx.quadraticCurveTo(.05, .17 + i * .03, .6, .29 + i * .03); cx.stroke(); } cx.restore();
    function tail(a, l) { cx.save(); cx.translate(.07, .27); cx.rotate(a); cx.beginPath(); cx.moveTo(-.05, 0); cx.quadraticCurveTo(-.09, -l * .5, -.05, -l); cx.lineTo(.06, -l + .02); cx.quadraticCurveTo(.02, -l * .5, .05, 0); cx.closePath(); cx.fillStyle = '#fbfaf6'; cx.fill(); cx.lineWidth = .01; cx.strokeStyle = '#a7a398'; cx.stroke(); cx.restore(); }
    tail(-.62 - spd * 3, .27); tail(.5 - spd * 3, .25); cx.save(); cx.translate(.07, .275); cx.rotate(.2); cx.beginPath(); cx.moveTo(-.09, -.06); cx.quadraticCurveTo(0, -.1, .09, -.05); cx.quadraticCurveTo(.12, .02, .08, .08); cx.quadraticCurveTo(0, .1, -.08, .07); cx.quadraticCurveTo(-.12, 0, -.09, -.06); cx.fillStyle = '#fff'; cx.fill(); cx.lineWidth = .012; cx.strokeStyle = '#a7a398'; cx.stroke(); cx.beginPath(); cx.moveTo(-.06, -.05); cx.quadraticCurveTo(.02, 0, .06, .07); cx.stroke(); cx.restore();
    shape(0); cx.lineWidth = 1.500 * S / h; cx.strokeStyle = 'rgba(16,18,24,.55)'; cx.stroke();
    /* where the mat closes round it */
    cx.beginPath(); cx.ellipse(.09, -.045, .56, .06, 0, 0, 6.3); cx.fillStyle = 'rgba(8,9,13,.5)'; cx.fill(); cx.beginPath(); cx.ellipse(.09, -.085, .6, .07, 0, 0, 3.15); cx.restore();
  }
  function prog(a) { for (var i = 0; i < P.length; i++) if (a <= P[i].to) return P[i]; return P[P.length - 1]; }
  var last = null; function words() { var a = +rg.value, q = prog(a); root.querySelector('[data-age]').textContent = a >= MAX ? MAX + '+' : a; rg.setAttribute('aria-valuetext', (a >= MAX ? MAX + ' or older' : a + ' years old') + ', ' + q.n); if (q === last) return; last = q; root.querySelector('[data-n]').textContent = q.n; root.querySelector('[data-a]').textContent = q.a; root.querySelector('[data-d]').textContent = q.d; }
  function goal() { return (+rg.value - +rg.min) / (+rg.max - +rg.min); }
  function lo() { return cv.clientWidth < 700 ? 1 : .55; } function hi() { return cv.clientWidth < 700 ? Math.min(2, window.devicePixelRatio || 1) : 1; }
  function run() { if (still) { pos = goal(); draw(hi()); return; } if (raf) return; raf = requestAnimationFrame(function f() { var g = goal(), n = pos + (g - pos) * .1; spd = spd * .7 + (n - pos) * .3; pos = n; T += .09; if (Math.abs(g - pos) < .002 && Math.abs(spd) < .0007) { pos = g; spd = 0; raf = 0; draw(hi()); return; } draw(lo()); raf = requestAnimationFrame(f); }); }
  rg.addEventListener('input', function () { words(); run(); }); words(); pos = goal(); draw(hi());
  cv.addEventListener('click', function (e) { var b = cv.getBoundingClientRect(), v = ((e.clientX - b.left) / b.width - .13) / .69; rg.value = Math.round(+rg.min + Math.max(0, Math.min(1, v)) * (rg.max - rg.min)); words(); run(); });
  var rt = 0, ow = cv.clientWidth; window.addEventListener('resize', function () { if (cv.clientWidth === ow) return; ow = cv.clientWidth; clearTimeout(rt); rt = setTimeout(function () { draw(hi()); }, 120); });
})(h,[{"from":5,"to":6,"n":"Mako Sharks","a":"Ages 5 and 6","d":"First moves, and the focus and self-confidence that come with learning them."},{"from":7,"to":12,"n":"Novice Program","a":"Ages 7 to 12","d":"Real technique, built step by step, for kids who are ready to stick with something."},{"from":13,"to":17,"n":"Teen University","a":"Ages 13 to 17","d":"A class of their own, with people their own age."},{"from":18,"to":99,"n":"Adult Martial Arts","a":"Grown-ups","d":"Self-defense and striking for regular people. You don’t need to be an athlete to begin."}],18,[[62,66,76],[104,110,122],[204,24,38]])})();