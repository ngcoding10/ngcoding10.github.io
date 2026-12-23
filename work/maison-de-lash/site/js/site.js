window.HOURS = [[["10:30","18:00"]],null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:30","18:00"]]];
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
};var S=[{"n":"120 lashes","p":"$120","note":"Up to 60 on each eye, as many as your own lashes can hold.","line":"Touch-up within two weeks, $60","o":{"n":60,"len":150,"w":5,"vary":0.13,"peak":0.66}},{"n":"160 lashes","p":"$140","note":"Up to 80 on each eye, as many as your own lashes can hold.","line":"Touch-up within two weeks, $70","o":{"n":80,"len":172,"w":5,"vary":0.13,"peak":0.66}},{"n":"200 lashes","p":"$180","note":"Up to 100 on each eye, as many as your own lashes can hold.","line":"Touch-up within two weeks, $90","o":{"n":100,"len":190,"w":5,"vary":0.13,"peak":0.66}},{"n":"240 lashes","p":"$220","note":"Up to 120 on each eye, as many as your own lashes can hold.","line":"Touch-up within two weeks, $110","o":{"n":120,"len":204,"w":5,"vary":0.13,"peak":0.66}},{"n":"280 lashes","p":"$260","note":"Up to 140 on each eye, as many as your own lashes can hold.","line":"Touch-up within two weeks, $130","o":{"n":140,"len":216,"w":5,"vary":0.13,"peak":0.66}}],N=[],q=function(s){return document.querySelector(s);},b=[].slice.call(document.querySelectorAll('[data-set]')),L=document.querySelectorAll('.eye__l');
b.forEach(function(x){x.addEventListener('click',function(){var s=S[x.dataset.set];b.forEach(function(y){y.setAttribute('aria-pressed',y===x);});L.forEach(function(l){l.setAttribute('d',draw(s.o));});q('[data-sn]').textContent=s.n;q('[data-sp]').textContent=s.p;q('[data-sd]').textContent=s.note;q('[data-sl]').textContent=s.line||'';row(+x.dataset.set);});});
function row(i){document.querySelectorAll('.strip').forEach(function(r){r.classList.toggle('on',+r.dataset.row===i%9);});}row(0);
var c=q('[data-count]');if(c)c.addEventListener('input',function(){var s=N[c.value];L.forEach(function(l){l.setAttribute('d',draw(s.o));});q('[data-cc]').textContent=s.c;q('[data-ck]').textContent=s.k;q('[data-cp]').textContent=s.p;c.setAttribute('aria-valuetext',s.c+' lashes, '+s.p);});})();
;(function(){var D={"c":{"t":"Classic","n":[120,160,200,240,280],"p":[120,140,180,220,260],"a":[60,70,90,110,130],"b":[80,90,120,145,175]},"v":{"t":"Volume","n":[240,420,600],"p":[180,240,300],"a":[110,140,170],"b":[150,180,210]}},s={visit:'p',style:'c',thick:'0',i:0},R=document.querySelector('.mp');if(!R)return;var N=R.querySelector('[data-ns]'),V={p:'new set',a:'touch-up within 14 days',b:'touch-up within 15 to 21 days'};
function counts(){N.textContent='';D[s.style].n.forEach(function(n,i){var b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===s.i);b.addEventListener('click',function(){s.i=i;draw()});N.appendChild(b)})}
function draw(){[].forEach.call(N.children,function(b,i){b.setAttribute('aria-pressed',i===s.i)});R.querySelector('[data-th]').hidden=s.style==='v';var d=D[s.style],p=d[s.visit][s.i]+(s.style==='c'?+s.thick:0),t=d.t+' '+V[s.visit]+', '+d.n[s.i]+' lashes'+(s.style==='c'?', '+(s.thick==='0'?'0.15 mm':'0.20 mm or premium'):'');R.querySelector('[data-mp]').textContent='$'+p;R.querySelector('[data-mt]').textContent=t;R.querySelector('[data-ms]').href='sms:+19172793304?&body='+encodeURIComponent('Hi, I would like to book: '+t+' ($'+p+')')}
R.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){s[b.dataset.k]=b.dataset.v;R.querySelectorAll('[data-k="'+b.dataset.k+'"]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(b.dataset.k==='style'){s.i=0;counts()}draw()})});counts();draw()})();