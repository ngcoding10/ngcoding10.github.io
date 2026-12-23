window.HOURS = [null,null,[["12:00","17:00"]],[["12:00","17:00"]],[["12:00","17:00"]],null,[["11:00","16:00"]]];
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

(function(){var s=document.querySelector('[data-spines]');if(!s)return;var l=s.querySelectorAll('[data-b]'),D={"0.3":["<b>Tuesday, 12 to 5</b> <span>The shop opens at noon and closes at 5.</span>","#a02c22"],"0.4":["<b>Wednesday, 12 to 5</b> <span>Midweek browsing, from noon to 5.</span>","#1f4a3d"],"0.5":["<b>Thursday, 12 to 5</b> <span>Noon to 5, then closed until Saturday at 11.</span>","#d9a336"],"0.6":["<b>Saturday, 11 to 4</b> <span>An earlier start. Doors open at 11, and it closes at 4.</span>","#24405e"],"0.7":["<b>Closed, Fri, Sun, Mon</b> <span>Everyone here is a volunteer, so the shop keeps short days. The library upstairs has hours of its own.</span>","#e9dcc0"],"1.3":["<b>Down the stairs</b> <span>The front door is Webster Library’s. Go in from York Avenue and head for the basement.</span>","#4d6f7c"],"1.4":["<b>General interest</b> <span>A bit of everything, all of it donated, and sold at low prices.</span>","#8c3f24"],"1.5":["<b>For children</b> <span>Books for kids are a big part of the shop.</span>","#e2b23e"],"1.6":["<b>DVDs &amp; CDs</b> <span>Films and music too, for people who still have something to play them on.</span>","#2a1712"],"1.7":["<b>Bring yours</b> <span>Gently used books, DVDs and CDs are welcome. Call first to ask when to bring them.</span>","#1f4a3d"],"1.8":["<b>Where it goes</b> <span>Profits go to the branch libraries of the New York Public Library.</span>","#a9483a"]};var c=s.querySelector('[data-say]');
l.forEach(function(b){b.addEventListener('click',function(){l.forEach(function(x){x.setAttribute('aria-pressed',x===b);});var q=D[b.dataset.b];c.innerHTML=q[0];c.style.setProperty('--now',q[1]);if(c.getBoundingClientRect().bottom<70)c.scrollIntoView({block:'center'});});});var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay(),t=null;l.forEach(function(b){if(b.dataset.day&&b.dataset.day.indexOf(ny)>-1)t=b;});if(t){l.forEach(function(x){x.setAttribute('aria-pressed',x===t);});var z=D[t.dataset.b];c.innerHTML=z[0];c.style.setProperty('--now',z[1]);}})();