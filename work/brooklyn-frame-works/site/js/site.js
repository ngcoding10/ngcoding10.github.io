window.HOURS = [[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]]];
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

(function(){var w=document.querySelector('[data-bedw]');if(!w)return;var D={"circle":"M172 240A148 148 0 1 1 468 240A148 148 0 1 1 172 240Z","arch":"M196 392V214A124 124 0 0 1 444 214V392Z","nine":"M166 86h92v92h-92ZM274 86h92v92h-92ZM382 86h92v92h-92ZM166 194h92v92h-92ZM274 194h92v92h-92ZM382 194h92v92h-92ZM166 302h92v92h-92ZM274 302h92v92h-92ZM382 302h92v92h-92Z","bridge":"M52 302H588V328H52ZM172 292V112L192 88L212 112V292ZM172 338H212V412H172ZM428 292V112L448 88L468 112V292ZM428 338H468V412H428ZM222 152.6L244 194.6V292H222ZM251 205.8L273 233.8V292H251ZM280 240.4L302 254.4V292H280ZM309 256.7L331 256.7V292H309ZM338 254.4L360 240.4V292H338ZM367 233.8L389 205.8V292H367ZM396 194.6L418 152.6V292H396ZM140 174.3L162 130V292H140ZM478 130L500 174.3V292H478ZM111 213.1L133 184.4V292H111ZM507 184.4L529 213.1V292H507ZM82 246.5L104 221.6V292H82ZM536 221.6L558 246.5V292H536ZM53 277L75 254.1V292H53ZM565 254.1L587 277V292H565Z","paw":"M320 236C362 236 400 296 412 330C424 366 394 390 362 380C334 372 306 372 278 380C246 390 216 366 228 330C240 296 278 236 320 236ZM236 152A34 48 0 1 1 304 152A34 48 0 1 1 236 152ZM336 152A34 48 0 1 1 404 152A34 48 0 1 1 336 152ZM166 226A30 42 0 1 1 226 226A30 42 0 1 1 166 226ZM414 226A30 42 0 1 1 474 226A30 42 0 1 1 414 226Z","star":"M320 86L364.7 196.5L483.6 204.8L392.3 281.5L421.1 397.2L320 334L218.9 397.2L247.7 281.5L156.4 204.8L275.3 196.5Z"},s=w.querySelector('[data-bed]'),tr=s.querySelector('[data-tr]'),gy=s.querySelector('[data-gy]'),gx=s.querySelector('[data-gx]'),raf,tm,q=matchMedia('(prefers-reduced-motion:reduce)');
function shape(b){s.querySelectorAll('[data-d]').forEach(function(p){p.setAttribute('d',D[b.dataset.cut])});s.querySelector('[data-bv]').setAttribute('stroke-width',b.dataset.cut==='bridge'?5:8);s.querySelectorAll('[data-p]').forEach(function(p){p.style.display=p.dataset.p===b.dataset.pic?'':'none'})}
function st(x){s.setAttribute('data-state',x)}
function cut(b){cancelAnimationFrame(raf);clearTimeout(tm);shape(b);if(q.matches)return st('done');st('cut');var L=tr.getTotalLength(),t0;tr.setAttribute('stroke-dasharray',L+' '+L);tr.setAttribute('stroke-dashoffset',L);
(function f(t){t0=t0||t||performance.now();var k=Math.min(1,((t||t0)-t0)/1700),p=tr.getPointAtLength(L*k);tr.setAttribute('stroke-dashoffset',L*(1-k));gy.setAttribute('transform','translate(0 '+p.y+')');gx.setAttribute('transform','translate('+p.x+' 0)');if(k<1)raf=requestAnimationFrame(f);else{st('drop');tm=setTimeout(function(){st('done')},880)}})()}
w.querySelectorAll('[data-cut]').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('[data-cut]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});cut(b)})});
w.querySelectorAll('[data-mat]').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('[data-mat]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});w.style.setProperty('--mt',b.dataset.mat);w.classList.toggle('is-l',!!b.dataset.l)})})})();
(function(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),a=new Date(2026,11,20),b=new Date(2027,0,2);var f=document.querySelector('.visit__hours .foot');
if(n>=b){if(f)f.remove();return}if(n<a)return;function p(){document.querySelectorAll('[data-open-status]').forEach(function(e){e.setAttribute('data-open-status','closed');e.querySelector('[data-open-text]').textContent='On vacation, back Saturday, January 2'})}p();setInterval(p,1000)})();