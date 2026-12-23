window.HOURS = [[["10:00","18:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]]];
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

;(function(){document.querySelectorAll('[data-menu]').forEach(function(m){
  var gs=[].slice.call(m.querySelectorAll('details')),wide=matchMedia('(min-width:860px)'),sec=m.closest('section');
  function open(){if(wide.matches)gs.forEach(function(g){g.open=true;});}open();wide.addEventListener('change',open);
  var tabs=sec.querySelectorAll('.mn-tabs button');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});m.classList.toggle('one',!!b.dataset.g);gs.forEach(function(g){var on=!b.dataset.g||g.dataset.k===b.dataset.g;g.hidden=!on;if(on&&b.dataset.g)g.open=true;});});});
  var q=sec.querySelector('.mn-find input'),none=sec.querySelector('.mn-none');if(q)q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),any=false;gs.forEach(function(g,i){var hit=0,t=g.querySelector('h3').textContent.toLowerCase().indexOf(v)>-1;g.querySelectorAll('li').forEach(function(l){var on=!v||t||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!on;if(on)hit++;});g.hidden=!hit;if(hit)any=true;g.open=wide.matches||(v?hit>0:i===0);});none.hidden=any;});
});})();
;(function(){var draw=function draw(o) {
  var s = '', n = o.n, per = o.per || 1, h = 7, f = function (v) { return v.toFixed(1); };
  function rnd() { h = (h * 16807) % 2147483647; return h / 2147483647; }
  for (var i = 0; i < n; i++) {
    var t = n > 1 ? i / (n - 1) : 0.5, u = 1 - t, x = u * u * 50 + 2 * u * t * 400 + t * t * 750, y = u * u * 96 + 2 * u * t * 330 + t * t * 96;
    var pk = o.peak == null ? 0.62 : o.peak, k = t < pk ? t / pk : (1 - t) / (1 - pk), base = 0.44 + 0.56 * Math.sin(k * 1.5708);
    var spike = o.every && i % o.every === Math.floor(o.every / 2), m = Math.min(per, o.per1 && i % 2 ? o.per1 : per);
    for (var j = 0; j < m; j++) {
      var c = m > 1 ? j / (m - 1) - 0.5 : 0, th = (t - 0.5) * 1.72 + c * (o.spread || 0.2) + (rnd() - 0.5) * 0.05;
      var L = o.len * base * (1 - (o.vary || 0.08) * rnd()) * (spike ? 1 : 1 - (o.spike || 0)) * (1 - Math.abs(c) * 0.16);
      var sx = Math.sin(th), cy = Math.cos(th), w = (o.w || 5) * (spike ? 1.25 : 1) / 2, ex = x + sx * L * 1.16, ey = y + cy * L * 0.86, mx = x + sx * L * 0.36, my = y + cy * L * 0.72;
      s += 'M' + f(x - w) + ' ' + f(y) + 'Q' + f(mx - w * 0.7) + ' ' + f(my) + ' ' + f(ex) + ' ' + f(ey) + 'Q' + f(mx + w * 0.7) + ' ' + f(my - w * 0.4) + ' ' + f(x + w) + ' ' + f(y) + 'Z';
    }
  }
  return s;
};var S=[],N=[{"c":100,"p":"$105","k":"natural","o":{"n":50,"len":172,"w":5.4,"vary":0.14,"peak":0.64}},{"c":120,"p":"$120","k":"natural","o":{"n":60,"len":177.6,"w":5.4,"vary":0.14,"peak":0.64}},{"c":140,"p":"$130","k":"basic","o":{"n":70,"len":183.2,"w":5.4,"vary":0.14,"peak":0.64}},{"c":160,"p":"$140","k":"basic","o":{"n":80,"len":188.8,"w":5.4,"vary":0.14,"peak":0.64}},{"c":180,"p":"$150","k":"fuller","o":{"n":90,"len":194.4,"w":5.4,"vary":0.14,"peak":0.64}},{"c":200,"p":"$160","k":"fuller","o":{"n":100,"len":200,"w":5.4,"vary":0.14,"peak":0.64}},{"c":220,"p":"$170","k":"fuller","o":{"n":110,"len":205.6,"w":5.4,"vary":0.14,"peak":0.64}}],q=function(s){return document.querySelector(s);},b=[].slice.call(document.querySelectorAll('[data-set]')),L=document.querySelectorAll('.eye__l');
b.forEach(function(x){x.addEventListener('click',function(){var s=S[x.dataset.set];b.forEach(function(y){y.setAttribute('aria-pressed',y===x);});L.forEach(function(l){l.setAttribute('d',draw(s.o));});q('[data-sn]').textContent=s.n;q('[data-sp]').textContent=s.p;q('[data-sd]').textContent=s.note;q('[data-sl]').textContent=s.line||'';row(+x.dataset.set);});});
function row(i){document.querySelectorAll('.strip').forEach(function(r){r.classList.toggle('on',+r.dataset.row===i%9);});}row(0);
var c=q('[data-count]');if(c)c.addEventListener('input',function(){var s=N[c.value];L.forEach(function(l){l.setAttribute('d',draw(s.o));});q('[data-cc]').textContent=s.c;q('[data-ck]').textContent=s.k;q('[data-cp]').textContent=s.p;c.setAttribute('aria-valuetext',s.c+' lashes, '+s.p);});})();