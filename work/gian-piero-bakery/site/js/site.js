window.HOURS = [[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]],[["06:00","22:00"]]];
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

(function(){var h=document.querySelector('.v-pan .hero');if(h&&h.querySelector('[data-pan]'))h.addEventListener('click',function(e){var t=e.target.closest('[data-i]');if(!t)return;var i=t.dataset.i;h.querySelectorAll('.pc').forEach(function(p){p.classList.toggle('is-on',p.dataset.i===i)});h.querySelectorAll('.panbar__pick button').forEach(function(p){p.setAttribute('aria-checked',p.dataset.i===i)});h.querySelectorAll('.panbar__p').forEach(function(p){p.hidden=p.dataset.i!==i})});
document.querySelectorAll('[data-pay]').forEach(function(s){s.querySelectorAll('[data-pay-to]').forEach(function(b){b.addEventListener('click',function(){s.dataset.pay=b.dataset.payTo;s.querySelectorAll('[data-pay-to]').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})})});
document.querySelectorAll('[data-call]').forEach(function(c){var say=c.querySelector('.cl__say');function go(){var o=[];c.querySelectorAll('fieldset').forEach(function(f){var v=[].map.call(f.querySelectorAll('[aria-pressed=true]'),function(b){return b.dataset.v.toLowerCase()});if(v.length)v.length>1&&f.dataset.say==='%'?o.push.apply(o,v):o.push(f.dataset.say.replace('%',v.join(', ')))});say.textContent=o.length?'Hi, I would like to order '+(o.length>1?o.slice(0,-1).join(', ')+' and '+o[o.length-1]:o[0])+'.':say.dataset.empty}c.addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(!b)return;var f=b.closest('fieldset'),was=b.getAttribute('aria-pressed')==='true';if(f.dataset.one)f.querySelectorAll('[data-v]').forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed',!was);go()})})})();