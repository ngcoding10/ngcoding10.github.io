window.HOURS = [[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]],[["11:00","19:00"]]];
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
  var h=document.querySelector('.hung');
  if(h){var b=[].slice.call(h.querySelectorAll('button')),k=[].slice.call(document.querySelectorAll('.shelf__k button')),s=document.querySelector('.shelf'),D=JSON.parse(document.querySelector('.board script').textContent);
    function go(i,quiet){b.forEach(function(x,j){x.setAttribute('aria-pressed',i===j);x.classList.remove('sw')});k.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});void b[i].offsetWidth;if(!quiet)b[i].classList.add('sw');s.innerHTML=D[i];if(h.scrollWidth>h.clientWidth)h.scrollTo({left:b[i].offsetLeft+b[i].offsetWidth/2-h.clientWidth/2,behavior:quiet?'auto':'smooth'})}
    b.forEach(function(x,i){x.addEventListener('click',function(){go(i)})});k.forEach(function(x,i){x.addEventListener('click',function(){go(i)})});window.addEventListener('load',function(){go(+h.dataset.start,true)})}
  document.querySelectorAll('.edge').forEach(function(e){var r=e.querySelector('input');function p(){e.style.setProperty('--x',r.value);e.querySelector('output').textContent=+r.value<34?'Dull':+r.value<72?'Getting there':'Sharp'}r.addEventListener('input',p);p()});
})();