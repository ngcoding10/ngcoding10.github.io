window.HOURS = [null,null,[["9:00","15:00"]],[["9:00","15:00"]],[["9:00","15:00"]],[["9:00","15:00"]],[["9:00","16:00"]]];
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

(function(){var W=document.querySelector('[data-wear]'),R=document.documentElement;if(W)W.addEventListener('click',function(e){var b=e.target.closest('.pk button');if(!b)return;b.parentNode.querySelectorAll('button').forEach(function(q){q.setAttribute('aria-pressed',q===b)});if(b.dataset.wearing)W.classList.toggle('is-bow',b.dataset.wearing==='bow');if(b.dataset.cloth){R.style.setProperty('--w',b.dataset.cloth);R.style.setProperty('--wd',b.dataset.dark)}if(b.dataset.hair)R.style.setProperty('--hair',b.dataset.hair)});
document.querySelectorAll('.add').forEach(function(f){var P=[].slice.call(f.querySelectorAll('.add__p')),B=[].slice.call(f.querySelectorAll('.add__t button')),cur=0;function sum(){var p=P[cur],t=0;p.querySelectorAll('input:checked').forEach(function(i){t+=+i.value});f.querySelector('[data-sum]').textContent='$'+t;f.querySelector('.add__d').textContent='A $'+p.dataset.dep+' deposit holds the appointment and comes off that.'}
B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;B.forEach(function(q){q.setAttribute('aria-pressed',q===b)});P.forEach(function(p,n){p.hidden=n!==i});sum()})});f.addEventListener('change',sum);sum();var bx=f.querySelector('.add__s');function pk(){bx.style.setProperty('--peek',((innerWidth<760?56:0)+84-bx.offsetHeight)+'px')}pk();addEventListener('resize',pk)});})();