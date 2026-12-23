window.HOURS = [[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]]];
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

document.querySelectorAll('[data-pick]').forEach(function(k){var q={},ul=k.querySelector('.pk__paper ul');
function draw(){var ks=Object.keys(q).filter(function(x){return q[x]});ul.innerHTML='';if(!ks.length){var n=document.createElement('li');n.className='none';n.textContent=k.dataset.empty;ul.appendChild(n)}ks.forEach(function(x){var li=document.createElement('li');li.innerHTML='<b></b><span></span><button type="button" aria-label="Take one off">\u2212</button>';li.querySelector('b').textContent=q[x]+' \u00d7';li.querySelector('span').textContent=x;li.querySelector('button').onclick=function(){q[x]--;draw()};ul.appendChild(li)});k.querySelectorAll('.pk__items button').forEach(function(b){var v=q[b.dataset.n]||0,i=b.querySelector('i');b.classList.toggle('on',!!v);i.hidden=!v;i.textContent=v})}
document.addEventListener('click',function(e){var b=e.target.closest('.pk__items button,[data-add]');if(!b)return;var n=b.dataset.n||b.dataset.add;q[n]=(q[n]||0)+1;draw()});
k.querySelector('[data-send]').addEventListener('click',function(){var t=Object.keys(q).filter(function(x){return q[x]}).map(function(x){return q[x]+' x '+x});var a=[].map.call(k.querySelectorAll('input'),function(i){return i.value?i.dataset.l+': '+i.value:''}).filter(Boolean);location.href='mailto:'+k.dataset.to+'?subject='+encodeURIComponent(k.dataset.subject)+'&body='+encodeURIComponent([k.dataset.hello,'',t.join('\n')||'(your list)','',a.join('\n')].join('\n'))})});
document.querySelectorAll('.pct__b button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.pct__b button').forEach(function(x){x.setAttribute('aria-checked',x===b)});document.body.setAttribute('style',b.dataset.v+';--c-ink:'+b.dataset.ink);document.querySelector('.cb-n').textContent=b.dataset.pct+'%';document.querySelector('.cb-s').textContent=b.dataset.n;document.querySelector('[data-pn]').textContent=b.dataset.n})});