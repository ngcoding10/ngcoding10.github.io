window.HOURS = [null,[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","18:00"]]];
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

(function(){var B=document.querySelector('[data-bench]');if(!B)return;var J=[].slice.call(B.querySelectorAll('.job')),M=B.querySelector('.bench__m'),tick;
function time(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),h=n.getHours()%12,m=n.getMinutes(),s=n.getSeconds(),W=B.querySelector('.job--watch');[['h',h*30+m/2],['m',m*6+s/10],['s',s*6]].forEach(function(q){W.querySelector('[data-'+q[0]+']').setAttribute('transform','rotate('+q[1]+' 150 150)')})}
J.forEach(function(j){j.addEventListener('click',function(){var ok=j.classList.toggle('ok');j.setAttribute('aria-pressed',ok);j.querySelector('span').textContent=ok?j.dataset.good:j.dataset.bad;if(j.classList.contains('job--watch')){clearInterval(tick);if(ok){time();tick=setInterval(time,1000)}}if(J.every(function(x){return x.classList.contains('ok')}))M.textContent=M.dataset.done})});})();
document.querySelectorAll('.clm__f').forEach(function(f){var W=JSON.parse(f.dataset.wrong),G=f.querySelector('[data-g]');function v(q){var e=f.querySelector(q+' input:checked');return e?e.value:''}
function fill(){G.textContent='';(W[v('[data-w]')]||[]).forEach(function(t,i){var l=document.createElement('label'),n=document.createElement('input'),s=document.createElement('span');n.type='radio';n.name='pjg';n.value=t;n.checked=!i;s.textContent=t;l.appendChild(n);l.appendChild(s);G.appendChild(l)});copy()}
function copy(){f.querySelector('[data-o]').textContent=v('[data-w]');f.querySelector('[data-r]').textContent=v('[data-g]')}
f.querySelector('[data-w]').addEventListener('change',fill);G.addEventListener('change',copy);f.addEventListener('submit',function(e){e.preventDefault();var n=f.querySelector('[data-n]').value,y=f.querySelector('[data-y]').value;location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent('Repair: '+v('[data-w]'))+'&body='+encodeURIComponent('Hello,\n\nI have a repair to ask about.\n\nWhat it is: '+v('[data-w]')+'\nWhat is wrong: '+v('[data-g]')+(n?'\nAlso: '+n:'')+'\n\n'+(y||''))});fill()});