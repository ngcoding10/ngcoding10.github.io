window.HOURS = [null,[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","15:00"]]];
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

(function(){var O={"s":[["Oil, lube and filter",3000,0],["Alignment check",6000,0],["60,000 mile service",30000,true]]},r=document.querySelector('[data-or]'),box=document.querySelector('[data-odo]'),D=[].slice.call(document.querySelectorAll('[data-drum]')),cur=+r.value,A;
function f(n){return Math.round(n).toLocaleString('en-US')}
function paint(v){var t=v*10,k,i,p,c=0;for(i=6;i>=0;i--){k=Math.pow(10,6-i);var w=Math.floor(t/k)%10;if(i===6){p=t%10;c=p>9?p-9:0;p=Math.floor(p)+(p%1)}else{p=w+c;c=w===9?c:0}D[i].style.transform='translateY('+(-(p+1)*100/12)+'%) translateY('+off+'px)'}}
var off=0;function size(){var d=D[0].parentNode.clientHeight,b=D[0].firstChild.offsetHeight;off=(d-b)/2}
function words(v){box.setAttribute('aria-label','Odometer at '+f(v)+' miles');O.s.forEach(function(s,i){var n=(Math.floor(v/s[1])+1)*s[1];document.querySelectorAll('[data-sm="'+i+'"]').forEach(function(e){e.textContent=f(n-v)});if(s[2])document.querySelectorAll('[data-sn="'+i+'"]').forEach(function(e){e.textContent=f(n)+' mile service'})});document.querySelectorAll('[data-om]').forEach(function(b){b.classList.toggle('on',+b.dataset.om===Math.round(v))})}
function go(v){cancelAnimationFrame(A);r.value=v;words(v);if(matchMedia('(prefers-reduced-motion:reduce)').matches){cur=v;return paint(v)}var a=cur,t0;(function s(t){t0=t0||t||performance.now();var q=Math.min(1,((t||t0)-t0)/1100),e=1-Math.pow(1-q,3);cur=a+(v-a)*e;paint(cur);if(q<1)A=requestAnimationFrame(s)})()}
r.addEventListener('input',function(){cancelAnimationFrame(A);cur=+r.value;paint(cur);words(cur)});document.querySelectorAll('[data-om]').forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.om)})});
function re(){size();paint(cur)}addEventListener('resize',re);if(document.fonts)document.fonts.ready.then(re);re();words(cur)})();