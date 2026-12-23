window.HOURS = [null,[["6:00","16:00"]],[["6:00","16:00"]],[["6:00","16:00"]],[["6:00","16:00"]],[["6:00","16:00"]],[["7:30","12:15"]]];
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

(function(){var b=document.querySelector('.bay');if(!b)return;var k=b.querySelector('.bay__b');function set(u){b.classList.toggle('is-up',u);k.textContent=u?'Roll the gate down':'Roll the gate up';k.setAttribute('aria-expanded',u);}
k.addEventListener('click',function(){set(!b.classList.contains('is-up'));});if(!matchMedia('(prefers-reduced-motion:reduce)').matches){b.querySelector('.gate').style.transition='none';set(false);requestAnimationFrame(function(){requestAnimationFrame(function(){b.querySelector('.gate').style.transition='';setTimeout(function(){set(true);},550);});});}})();
(function(){var q=document.getElementById('aq'),r=document.getElementById('ar'),L=[].slice.call(document.querySelectorAll('#al li'));if(!q)return;q.addEventListener('input',function(){var v=q.value.trim().toLowerCase().replace(/(es|s)$/,''),n=[];L.forEach(function(l){var ok=v.length>1&&l.dataset.w.indexOf(v)>-1;l.classList.toggle('yes',ok);l.classList.toggle('no',v.length>1&&!ok);if(ok)n.push(l.textContent);});if(v.length<2)r.textContent='Tap a department to open it in our online store.';else if(n.length)r.textContent='Look in '+n.join(', ')+'.';else{L.forEach(function(l){l.classList.remove('no');});r.textContent='Not sure where that lives. Call (718) 499-3100 and ask.';}});})();