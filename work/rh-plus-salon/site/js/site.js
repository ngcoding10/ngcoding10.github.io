window.HOURS = [[["10:00","18:00"]],[["10:00","19:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","19:00"]]];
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
(function(){var D=(function WILLOW(seed, opt) {
  var h = 9; for (var q = 0; q < seed.length; q++) h = (h * 33 + seed.charCodeAt(q)) >>> 0;
  var r = function () { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; };
  // each branch: vase mouth x, y, lean, length, bend, buds
  var S = [[372, 1010, -34, 760, 120], [380, 1010, -15, 940, -70], [388, 1010, -3, 800, 60], [396, 1010, 13, 900, -50], [402, 1010, 27, 620, 90], [650, 1040, -22, 660, -80], [660, 1040, -5, 900, 60], [668, 1040, 9, 760, -60], [676, 1040, 24, 850, 90], [682, 1040, 42, 640, -60]].map(function (a) { return { x: a[0], y: a[1], a: a[2] * Math.PI / 180, l: a[3], b: a[4], ph: r() * 6.28, tw: 1 + r() * 0.5, j: [r(), r(), r(), r()], k: 7 + Math.floor(r() * 3), s: r() > 0.5 ? 1 : -1 }; });
  var f = function (n) { return Math.round(n * 10) / 10; };
  function mix(a, b, t) { var o = '#'; for (var i = 1; i < 7; i += 2) { var x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16); o += ('0' + Math.round(x + (y - x) * t).toString(16)).slice(-2); } return o; }
  function pts(s, m) {
    var L = s.l * (0.42 + 0.58 * m.len), n = 90, P = [], a = s.a * (1 - 0.35 * m.line), ca = Math.cos(a), sa = Math.sin(a);
    for (var i = 0; i <= n; i++) { var t = i / n, g = Math.max(0, (t - 0.16) / 0.84), up = L * t;
      var bend = s.b * (1 - m.line) * (1 - 0.6 * m.loop) * Math.sin(t * 2.3) * (0.5 + 0.5 * m.len);
      var kink = (1 - m.line) * (1 - m.wave) * (1 - m.loop) * 7 * Math.sin(t * 21 * s.tw + s.ph);
      var wv = m.wave * 30 * Math.pow(g, 0.7) * Math.sin(t * L / 30 + s.ph);
      var R = 47 * m.loop * Math.pow(g, 0.75), th = s.s * t * L / 25 + s.ph, lx = R * Math.sin(th), ly = R * 0.9 * (Math.cos(th) - 1);
      var sx = bend + kink + wv + lx, d = up * (1 - 0.18 * m.loop * g) + ly * m.loop;
      P.push([s.x + sa * d + ca * sx, s.y - ca * d + sa * sx]); }
    return P; }
  function path(P, a, b) { var s = 'M' + f(P[a][0]) + ' ' + f(P[a][1]); for (var i = a + 1; i <= b; i++) s += 'L' + f(P[i][0]) + ' ' + f(P[i][1]); return s; }
  function draw(m) {
    var sh = '', st = '', bd = '', bs = '', bark = mix(opt.bark, opt.dyeb, m.tint * 0.55), c1 = mix(opt.b1, opt.d1, m.tint), c2 = mix(opt.b2, opt.d2, m.tint), c0 = mix(opt.b0, opt.d0, m.tint);
    S.forEach(function (s) { var P = pts(s, m), n = P.length - 1; sh += path(P, 0, n);
      st += '<path d="' + path(P, 0, n) + '" stroke-width="5"/><path d="' + path(P, 0, Math.round(n * 0.6)) + '" stroke-width="7.500"/><path d="' + path(P, 0, Math.round(n * 0.3)) + '" stroke-width="10"/>';
      for (var i = 0; i < s.k + 5; i++) { var t = 0.3 + 0.68 * (i + 0.5 * s.j[i % 4]) / (s.k + 5), q = Math.round(t * n), A = P[Math.max(0, q - 1)], B = P[Math.min(n, q + 1)], an = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI, sd = i % 2 ? 1 : -1, z = (1.16 - t * 0.35) * (0.86 + 0.3 * s.j[(i + 1) % 4]);
        bd += '<g transform="translate(' + f(P[q][0]) + ' ' + f(P[q][1]) + ') rotate(' + f(an + sd * 25) + ') scale(' + f(z * 10) / 10 + ')"><path d="M-3 ' + sd * 2 + 'Q4 ' + sd * 15 + ' 17 ' + sd * 8 + 'Q9 ' + sd * -1 + ' -3 ' + sd * 2 + 'Z" fill="' + bark + '"/><path d="M4 ' + sd * 6 + 'C12 ' + sd * -7 + ' 34 ' + sd * -7 + ' 43 ' + sd * 3 + 'C37 ' + sd * 15 + ' 14 ' + sd * 17 + ' 4 ' + sd * 6 + 'Z" fill="' + c1 + '"/><path d="M9 ' + sd * 4 + 'C16 ' + sd * -5 + ' 31 ' + sd * -5 + ' 38 ' + sd * 1 + 'C31 ' + sd * 6 + ' 17 ' + sd * 8 + ' 9 ' + sd * 4 + 'Z" fill="' + c2 + '"/><path d="M12 ' + sd * 11 + 'l3 ' + sd * 5 + 'M20 ' + sd * 12 + 'l3 ' + sd * 5 + 'M28 ' + sd * 11 + 'l4 ' + sd * 4 + 'M36 ' + sd * 7 + 'l5 ' + sd * 3 + 'M14 ' + sd * -3 + 'l1 ' + sd * -5 + 'M23 ' + sd * -5 + 'l2 ' + sd * -5 + 'M32 ' + sd * -4 + 'l3 ' + sd * -4 + 'M40 ' + sd * 0 + 'l6 ' + sd * -2 + '" stroke="' + c0 + '" stroke-width="1.500" stroke-linecap="round"/></g>'; } });
    return '<path d="' + sh + '" transform="translate(74 34)" fill="none" stroke="#5d7a88" stroke-width="13" opacity=".13" stroke-linejoin="round"/><g fill="none" stroke="' + bark + '" stroke-linecap="round" stroke-linejoin="round">' + st + '</g>' + bd; }
  return draw;
})("rh-plus-salon",{"bark":"#2e211c","dyeb":"#6a1f18","b0":"#ffffff","b1":"#a3aaae","b2":"#eef0ee","d0":"#ffd2b4","d1":"#b4342a","d2":"#f08a5a"}),M=[{"len":0.62,"wave":0,"loop":0,"line":0,"tint":0},{"len":1,"wave":0,"loop":1,"line":0,"tint":0},{"len":1,"wave":0,"loop":0,"line":1,"tint":0},{"len":1,"wave":0,"loop":0,"line":0,"tint":1},{"len":0.86,"wave":1,"loop":0,"line":0,"tint":0},{"len":1,"wave":0,"loop":0,"line":0.45,"tint":0}],g=document.querySelector('[data-willow]'),b=document.querySelectorAll('[data-m]'),cur=Object.assign({},M[0]),run=0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function to(m){cancelAnimationFrame(run);var a=Object.assign({},cur),t0=0;if(calm){cur=m;g.innerHTML=D(m);return}function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/850),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;cur={};for(var q in m)cur[q]=a[q]+(m[q]-a[q])*e;g.innerHTML=D(cur);if(k<1)run=requestAnimationFrame(st)}run=requestAnimationFrame(st)}
b.forEach(function(x){x.addEventListener('click',function(){var i=+x.dataset.m;b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});document.querySelectorAll('[data-mc]').forEach(function(c){c.hidden=+c.dataset.mc!==i});to(M[i])})})})();