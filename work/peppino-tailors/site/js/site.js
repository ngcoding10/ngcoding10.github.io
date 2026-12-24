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
try{var n=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short'}).format(new Date());var k=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(n);document.querySelectorAll('[data-wd="'+k+'"]').forEach(function(l){l.classList.add('now')})}catch(e){}})();(function run(C) {
  var root = document.querySelector('[data-chalk]'); if (!root) return; var cv = root.querySelector('canvas'), g = cv.getContext('2d'), I = [].slice.call(root.querySelectorAll('input')), hero = document.querySelector('.hero');
  var V = {}, O = {}; I.forEach(function (i) { V[i.name] = O[i.name] = +i.value; });
  var NS = 'http://www.w3.org/2000/svg', P = document.createElementNS(NS, 'path'); var seed; function R() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  // everything in inches, then U pixels to the inch
  function pieces(v) {
    var ch = v.chest, wa = v.waist, L = v.length, S = v.sleeve, w = ch / 4 + 2.4, sup = Math.max(-.6, (ch - wa) / 4 * .62), wy = 16.5 + (L - 30) * .3, n = w * .3, sh = w * .3 + 5.9 + (ch - 40) * .09;
    var F = 'M' + n + ' 0L' + sh + ' 1.7C' + (sh - 1.1) + ' 5 ' + (w - 1.4) + ' 9 ' + w + ' 9.6C' + (w - .2) + ' 12 ' + (w - sup) + ' ' + (wy - 2) + ' ' + (w - sup) + ' ' + wy + 'C' + (w - sup + .1) + ' ' + (wy + 3) + ' ' + (w + .5) + ' ' + (wy + 7) + ' ' + (w + .6) + ' ' + L + 'L2.600 ' + (L + .9) + 'C-.4 ' + (L + 1) + ' -1.6 ' + (L - 1.2) + ' -1.7 ' + (L - 4) + 'L-1.7 ' + (wy + 1) + 'C-2 ' + (wy - 4) + ' -2.6 ' + 11 + ' -3.4 7.4L' + -4.8 + ' 6.900L' + (n - 2.6) + ' 2.700L' + n + ' 0';
    var FD = ['M' + n + ' 0L-1.700 ' + (wy + 1), 'M' + (w * .46) + ' ' + (wy - 6.5) + 'L' + (w * .46 - sup * .18) + ' ' + wy + 'L' + (w * .46) + ' ' + (wy + 5.5) + 'L' + (w * .46 + .5 + sup * .16) + ' ' + wy + 'Z', 'M' + (w * .24) + ' 9.200L' + (w * .24 + 4.2) + ' 8.700', 'M' + (w * .3) + ' ' + (wy + 5.6) + 'L' + (w * .3 + 6) + ' ' + (wy + 5.9)];
    var bw = ch / 4 + .4, B = 'M0 .8C1.4 .8 2.4 .4 3 0L' + (bw * .3 + 5.5) + ' 2.200C' + (bw * .3 + 5) + ' 5 ' + (bw - .6) + ' 8 ' + bw + ' 9.600C' + (bw - .2) + ' 12 ' + (bw - sup) + ' ' + (wy - 2) + ' ' + (bw - sup) + ' ' + wy + 'C' + (bw - sup + .1) + ' ' + (wy + 3) + ' ' + (bw + .3) + ' ' + (wy + 7) + ' ' + (bw + .4) + ' ' + L + 'L.500 ' + L + 'C.500 ' + (wy + 5) + ' .900 ' + (wy + 2) + ' .800 ' + wy + 'C.600 11 0 7 0 .800';
    var c = 7.4 + (ch - 40) * .1, SL = 'M0 5.600C.900 1.600 2.700 0 ' + (c * .52) + ' 0C' + (c * .82) + ' 0 ' + (c - .3) + ' 3 ' + c + ' 6.200C' + (c + .2) + ' ' + (S * .45) + ' ' + (c - .5) + ' ' + (S * .7) + ' ' + (c - 1.2) + ' ' + S + 'L' + (c - 6.6) + ' ' + (S + .5) + 'C' + (c - 7.2) + ' ' + (S * .72) + ' -.700 ' + (S * .44) + ' 0 5.600';
    return [{ x: C.pos[0][0], y: C.pos[0][1], r: C.pos[0][2], d: [B], q: ['M0 ' + wy + 'L' + (bw - sup) + ' ' + wy], t: [[bw * .32, 12, 'BACK']] }, { x: C.pos[1][0], y: C.pos[1][1], r: C.pos[1][2], d: [F], q: FD, t: [[w * .5 - 1, 5.2, 'FRONT']] }, { x: C.pos[2][0], y: C.pos[2][1], r: C.pos[2][2], d: [SL], q: ['M' + (c - 1.3) + ' ' + (S - 2.6) + 'L' + (c - 1.9) + ' ' + (S - 2.5)], t: [[c * .16, 9.500, 'SLEEVE']] }];
  }
  var U = 21;
  function grain(d, k, a) { P.setAttribute('d', d); var n = P.getTotalLength(), st = .055; for (var i = 0; i < n; i += st) { var p = P.getPointAtLength(i); if (R() < .1) continue; var press = .55 + .45 * Math.sin(i * 1.7 + n) * Math.sin(i * .6); for (var j = 0; j < 2; j++) { var s = k * (.3 + R() * .8); g.globalAlpha = a * (.25 + R() * .6) * (.6 + press * .5); g.fillRect(p.x * U + (R() - .5) * k * 1.7, p.y * U + (R() - .5) * k * 1.7, s, s); } } }
  function put(pc, main) { g.save(); g.translate(pc.x * U, pc.y * U); g.rotate(pc.r * Math.PI / 180); pc.d.forEach(function (d) { grain(d, main ? 4.6 : 2.6, main ? 1 : .34); }); if (main) { pc.q.forEach(function (d) { grain(d, 2.8, .72); }); pc.t.forEach(function (t) { g.globalAlpha = .86; g.font = '600 ' + U * .95 + 'px "Instrument Sans",sans-serif'; g.fillText(t[2], t[0] * U, t[1] * U); }); } g.restore(); }
  function draw() { seed = 99; var W = cv.width, Hh = cv.height, k = W / C.w; U = k; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, Hh); g.fillStyle = '#fbf7ea'; var moved = I.some(function (i) { return V[i.name] !== O[i.name]; }); if (moved) pieces(O).forEach(function (p) { put(p, false); }); pieces(V).forEach(function (p) { put(p, true); }); g.globalAlpha = 1; for (var i = 0; i < 260; i++) { g.globalAlpha = .1 + R() * .22; g.fillRect(R() * W, R() * Hh, 1 + R() * 2.6, 1 + R() * 2.6); } g.globalAlpha = 1; }
  var raf = 0; I.forEach(function (i) { i.addEventListener('input', function () { V[i.name] = +i.value; i.parentNode.querySelector('output').textContent = i.value; if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); }); }); });
  root.querySelectorAll('[data-cl]').forEach(function (b, k, all) { b.addEventListener('click', function () { all.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); var c = C.cloths[k]; hero.style.setProperty('--cl', c[1]); hero.style.setProperty('--sp', c[2] || c[1]); hero.dataset.weave = c[3]; }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw); draw();
})({"cloths":[["Navy stripe","#232a3d","#98a2ba","stripe"],["Brown check","#4a372b","#c39a6b","check"],["Charcoal","#34363b","","plain"],["Green stripe","#24372f","#8fae9b","stripe"]],"w":41,"pos":[[1.6,3.2,-2],[17.5,2.2,1],[30.6,5.4,-5]]});