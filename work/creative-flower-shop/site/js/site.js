window.HOURS = [[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]],[["09:00","20:00"]]];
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

(function(){var n=document.querySelector('[data-bk-n]'),t=document.querySelector('[data-bk-t]'),b=[].slice.call(document.querySelectorAll('[data-bk]'));function hit(x){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});n.textContent=x.dataset.name;t.textContent=x.dataset.bk}b.forEach(function(x){x.addEventListener('click',function(){hit(x)})});
var s=document.querySelectorAll('[data-season]');function sea(k){s.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.season===k)});document.querySelectorAll('[data-set]').forEach(function(x){x.hidden=x.dataset.set!==k});hit(document.querySelector('[data-set="'+k+'"] [data-bk]'))}s.forEach(function(x){x.addEventListener('click',function(){sea(x.dataset.season)})});if(s.length){var m=new Date().getMonth();sea(['winter','winter','spring','spring','spring','summer','summer','summer','fall','fall','fall','winter'][m])}else if(b[0])hit(b[0]);
document.querySelectorAll('[data-pu]').forEach(function(x){x.addEventListener('click',function(){var k=x.dataset.pu,i=x.dataset.i;document.querySelectorAll('[data-pu="'+k+'"]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});(k==='p'?['p']:['f','b']).forEach(function(q){document.querySelectorAll('[data-pu-'+q+']').forEach(function(y){y.toggleAttribute('hidden',y.getAttribute('data-pu-'+q)!==i)})})})})})();
(function(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),d=n.getDay(),t=n.getHours()+n.getMinutes()/60,m=n.getMonth(),D=n.getDate(),off=(m===0&&D===1)||(m===6&&D===4)||(m===11&&D===25)||(m===4&&d===1&&D>24)||(m===8&&d===1&&D<8),c=function(h){return(h>12?h-12:h)+(h>=12?' PM':' AM')};document.querySelectorAll('[data-sh]').forEach(function(e){var H=JSON.parse(e.dataset.sh),o=t>=H[d][0]&&t<H[d][1];if(off){e.setAttribute('data-open-status','closed');e.firstElementChild.textContent='Closed today for the holiday';return}e.setAttribute('data-open-status',o?'open':'closed');e.firstElementChild.textContent=o?'Open now, until '+c(H[d][1]):t<H[d][0]?'Opens today at '+c(H[d][0]):'Closed now, opens tomorrow at '+c(H[(d+1)%7][0])});if(off){var s=document.querySelector('.hero [data-open-status]'),x=document.querySelector('.hero [data-open-text]');if(s)s.setAttribute('data-open-status','closed');if(x)setTimeout(function(){s.setAttribute('data-open-status','closed');x.textContent='Closed today for the holiday'},60)}})();