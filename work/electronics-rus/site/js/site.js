window.HOURS = [[["10:30","18:00"]],[["10:30","18:45"]],[["10:30","18:45"]],[["10:30","18:45"]],[["10:30","18:45"]],null,null];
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

(function(){var w=document.querySelector('.show'),D=window.GOODS;if(!w||!D)return;var g=w.querySelectorAll('.gd'),t=w.querySelector('.win__t'),cur=+w.dataset.first,fix=false;
function put(){var x=D.g[cur];t.querySelector('b').textContent=x.t;t.querySelector('p').textContent=fix?(x.fix||D.no):x.buy;g.forEach(function(b,i){b.setAttribute('aria-pressed',i===cur);});}
g.forEach(function(b,i){b.addEventListener('click',function(){cur=i;put();});});w.querySelectorAll('.sw2 button').forEach(function(b,i){b.addEventListener('click',function(){fix=i===1;w.classList.toggle('is-fix',fix);w.querySelectorAll('.sw2 button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});if(fix&&!D.g[cur].fix)for(var k=0;k<D.g.length;k++)if(D.g[k].fix){cur=k;break;}put();});});})();
(function(){var s=document.getElementById('er-s');if(!s)return;var r=document.getElementById('er-r'),l=document.getElementById('er-l');function d(){var x=s.value*2.6;r.setAttribute('width',x+14);l.setAttribute('transform','translate('+(x-130)+' 0)');}s.addEventListener('input',d);d();})();
(function(){document.querySelectorAll('.hours tr').forEach(function(r){var t=r.querySelector('th');if(/^Friday/.test(t.textContent)){var n=r.cloneNode(true),d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay(),two=r.dataset.days.length>1;t.textContent='Friday';r.querySelector('td').textContent='Call first';r.dataset.days='5';r.classList.toggle('today',d===5);if(two){n.dataset.days='6';n.querySelector('th').textContent='Saturday';n.classList.toggle('today',d===6);r.after(n)}}})})();