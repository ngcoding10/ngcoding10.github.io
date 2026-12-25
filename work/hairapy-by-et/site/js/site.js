window.HOURS = [null,[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]],[["09:00","18:00"]]];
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
var R=document.querySelector('[data-q1he]'),O=JSON.parse(R.dataset.q1he),r=R.querySelector('input[type=range]'),k=R.querySelector('input[type=checkbox]'),P=R.querySelector('[data-price]');
function go(){var i=+r.value,p=O.p[i],n=parseInt(p.slice(1),10)+(k.checked?O.a:0);P.textContent='$'+n+(/\+$/.test(p)?'+':'');R.querySelectorAll('[data-h],[data-m]').forEach(function(g){g.classList.toggle('on',+(g.dataset.h||g.dataset.m)===i)});R.querySelectorAll('[data-k]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.k===i)});r.setAttribute('aria-valuetext','Length '+'abcde'[i]+', '+P.textContent)}
r.addEventListener('input',go);k.addEventListener('change',go);R.querySelectorAll('[data-k]').forEach(function(b){b.addEventListener('click',function(){r.value=b.dataset.k;go()})});go();
var D=document.querySelector('[data-dict]');if(D){var li=D.querySelectorAll('li'),as=D.querySelectorAll('.q1he-d__a a');D.querySelectorAll('[data-g].x,.q1he-d__t button').forEach(function(b){b.addEventListener('click',function(){var g=b.dataset.g,last='';D.querySelectorAll('.q1he-d__t button').forEach(function(o){o.setAttribute('aria-pressed',o===b)});var has={};li.forEach(function(l){var show=!g||l.dataset.g===g,L=l.dataset.letter;l.hidden=!show;l.classList.remove('new');l.removeAttribute('id');if(show){if(L!==last){l.classList.add('new');l.id='w-'+L}last=L;has[L]=1}});as.forEach(function(a){a.classList.toggle('off',!has[a.textContent])})})})}
})();