window.HOURS = [[["11:00","19:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["12:00","20:00"]],[["11:00","19:00"]]];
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
(function(){var b=document.querySelector('[data-bl]'),i=document.getElementById('say');if(!b||!i)return;var T=[].slice.call(document.querySelectorAll('.say__b button')),f=b.textContent;function put(t){b.textContent=t||'...';b.classList.toggle('s',t.length>34);T.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l===t)})}put(f);i.addEventListener('input',function(){put(i.value.trim()?i.value:f)});T.forEach(function(x){x.addEventListener('click',function(){i.value='';put(x.dataset.l)})})})();
(function(){var r=document.querySelector('[data-rk]');if(!r)return;var B=[].slice.call(r.querySelectorAll('.rk__s button')),p=r.querySelector('.rk__o p'),a=r.querySelector('[data-rm]');function go(x){B.forEach(function(y){y.setAttribute('aria-pressed',y===x)});p.textContent=x.dataset.a;a.href='mailto:'+r.dataset.to+'?subject='+encodeURIComponent('What should I read?')+'&body='+encodeURIComponent(x.dataset.a.replace(/[\u201c\u201d]/g,''))}B.forEach(function(x){x.addEventListener('click',function(){go(x)})});go(B[0])})();