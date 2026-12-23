window.HOURS = null;
(function () {
  // Open now, in New York time
  var H = window.HOURS, D = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function clock(t) { var p = t.split(':'), h = +p[0], m = p[1]; return ((h + 11) % 12 + 1) + (m === '00' ? '' : ':' + m) + (h % 24 >= 12 ? ' PM' : ' AM'); }
  function mins(t) { var p = t.split(':'); return p[0] * 60 + +p[1]; }
  function paint() {
    var ny = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }));
    var d = ny.getDay(), now = ny.getHours() * 60 + ny.getMinutes();
    document.querySelectorAll('.hours tr[data-days]').forEach(function (r) { r.classList.toggle('today', r.dataset.days.indexOf(d) > -1); });
    if (!H) return;
    var t = H[d], y = H[(d + 6) % 7], state = 'closed', text = '';
    if (y && mins(y[1]) > 1440 && now < mins(y[1]) - 1440) { state = 'open'; text = 'Open now, until ' + clock(y[1]); }
    else if (t && now >= mins(t[0]) && now < mins(t[1])) { state = 'open'; text = 'Open now, until ' + clock(t[1]); }
    else if (t && now < mins(t[0])) text = 'Closed now, opens today at ' + clock(t[0]);
    else for (var i = 1; i < 8; i++) { var n = H[(d + i) % 7]; if (n) { text = 'Closed now, opens ' + (i === 1 ? 'tomorrow' : D[(d + i) % 7]) + ' at ' + clock(n[0]); break; } }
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

(function(){var f=document.querySelector('.pick');if(!f)return;var t=document.querySelector('.box__tray');f.addEventListener('change',function(e){var i=e.target,n=+i.value,c=+i.dataset.cols,s=t.querySelector('svg'),k=s.querySelectorAll('.cup'),r=Math.ceil(n/c);for(var q=0;q<k.length;q++){k[q].style.display=q<n?'':'none';if(q<n)k[q].setAttribute('transform','translate('+(14+(q%c)*64)+' '+(14+Math.floor(q/c)*64)+')');}s.setAttribute('viewBox','0 0 '+(c*64+28)+' '+(r*64+28));f.querySelector('output').textContent=i.dataset.name;});})();