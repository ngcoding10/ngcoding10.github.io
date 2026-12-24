window.HOURS = [[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]]];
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

(function(){var B=[{"t":"Garden","d":"Flats, pots and what you need for the yard or the window box.","p":"","h":"#visit","a":"Come and look, 8 to 5 every day"},{"t":"Everyday","d":"From a big party to a just because. Call and say what it’s for and what you’d like to spend.","p":"","h":"tel:+17183269146","a":"Call (718) 326-9146"},{"t":"Funeral","d":"Baskets, sprays, wreaths, crosses and hearts, made for the service and delivered.","p":"From $100","h":"#funeral","a":"See the prices"},{"t":"Cemetery","d":"Blankets, wreaths and crosses for every faith. St. John’s is right across the street.","p":"","h":"#cemetery","a":"See the pieces"}],b=document.querySelectorAll('[data-gh]'),q=function(s){return document.querySelector(s)};b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y,k){y.setAttribute('aria-pressed',k===i)});q('[data-gh-t]').textContent=B[i].t;q('[data-gh-d]').textContent=B[i].d;q('[data-gh-p]').textContent=B[i].p;var a=q('[data-gh-a]');a.textContent=B[i].a;a.href=B[i].h})});
var e=document.querySelectorAll('[data-ev]'),p=document.querySelectorAll('[data-ev-p]');e.forEach(function(x,i){x.addEventListener('click',function(){e.forEach(function(y,k){y.setAttribute('aria-pressed',k===i);p[k].toggleAttribute('hidden',k!==i)});if(innerWidth<900){var r=p[i].getBoundingClientRect();if(r.bottom<200)p[i].scrollIntoView({block:'start',behavior:'smooth'})}})})})();