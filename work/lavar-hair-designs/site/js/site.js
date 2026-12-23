window.HOURS = [null,null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["9:00","15:00"]]];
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

(function(){var h=document.querySelector('[data-hair]');if(!h)return;
h.querySelectorAll('.look,.pin').forEach(function(b){b.addEventListener('click',function(){h.querySelectorAll('.look,.pin').forEach(function(x){x.setAttribute('aria-pressed',x===b)});b.dataset.v.split(';').forEach(function(p){var k=p.split(':');h.style.setProperty(k[0],k[1])});h.querySelectorAll('[data-say]').forEach(function(s){s.textContent=b.dataset[s.dataset.say]||''})})});
var L=h.querySelector('[data-len]');if(!L)return;var Z=JSON.parse(L.dataset.len),g=0,r=L.querySelector('input'),o=L.querySelector('[data-len-in]'),p=L.querySelector('[data-len-p]');
function up(){L.style.setProperty('--in',r.value/Z.to);o.textContent=r.value;p.textContent=Z.grades[g].p[r.value]}
r.addEventListener('input',up);L.querySelectorAll('[data-g]').forEach(function(b){b.addEventListener('click',function(){g=+b.dataset.g;L.querySelectorAll('[data-g]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});up()})});
})();(function(){var w=document.querySelector('[data-wv]');if(!w)return;var B=w.querySelectorAll('[data-w]');B.forEach(function(b){b.addEventListener('click',function(){B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});w.querySelectorAll('[data-v]').forEach(function(t){t.textContent=t.dataset.v.split('|')[+b.dataset.w]})})})})();