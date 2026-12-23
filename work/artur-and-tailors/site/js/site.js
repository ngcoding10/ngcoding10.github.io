window.HOURS = [null,[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],null];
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

(function(){var q=function(s,r){return (r||document).querySelector(s)},qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))},press=function(l,b){l.forEach(function(x){x.setAttribute('aria-pressed',x===b)})};
var P=q('[data-ptabs]');if(P)qa('[data-pt]',P).forEach(function(b){b.addEventListener('click',function(){press(qa('[data-pt]',P),b);qa('[data-pp]',P).forEach(function(x){x.hidden=x.dataset.pp!==b.dataset.pt})})});
var C=q('[data-credits]');if(C){var g=-1,open=false,more=q('[data-call]',C),lim=+C.dataset.first;if(innerWidth<800)lim=Math.min(lim,10);var draw=function(){var n=0,t=0;qa('li',C).forEach(function(l){var y=g<0||+l.dataset.c===g;if(y){t++;if(open||n<lim)n++;else y=false}l.hidden=!y});more.hidden=n>=t;more.textContent='Show all '+t};qa('[data-cg]',C).forEach(function(b){b.addEventListener('click',function(){press(qa('[data-cg]',C),b);g=+b.dataset.cg;open=false;draw()})});more.addEventListener('click',function(){open=true;draw()});draw()}
var S=q('[data-stages]');if(S)qa('[data-st]',S).forEach(function(b){b.addEventListener('click',function(){press(qa('[data-st]',S),b);S.dataset.stage=b.dataset.st;qa('[data-sd]',S).forEach(function(x){x.hidden=x.dataset.sd!==b.dataset.st})})});})();