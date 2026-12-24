window.HOURS = [null,[["07:30","19:30"]],[["07:30","19:30"]],[["07:30","19:30"]],[["07:30","19:30"]],[["07:30","19:30"]],[["09:30","18:00"]]];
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

(function(){var H=document.querySelector('[data-way]');if(H){var L=JSON.parse(H.dataset.lines),B=H.querySelectorAll('[data-w]');function on(k){H.dataset.way=k;H.querySelector('.way__s').textContent=L[k];B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.w===k)})}B.forEach(function(b){b.addEventListener('click',function(){on(b.dataset.w)})});H.querySelector('.dg').addEventListener('click',function(){on(H.dataset.way==='lick'?'sniff':'lick')})}
var Y=document.querySelector('[data-days]');if(Y){var P=JSON.parse(Y.dataset.days),k=0,T=Y.querySelectorAll('.dy__t button'),R=Y.querySelector('input'),m=function(n){return '$'+n.toLocaleString('en-US')};
function calc(){var n=+R.value,p=P[k],best={c:n*p.one,w:n+(n>1?' single days':' single day')+' at '+m(p.one)};p.packs.forEach(function(q){var e=Math.max(0,n-q[0]),c=q[1]+e*p.one;if(c<=best.c)best={c:c,w:'The '+q[0]+'-day package'+(e?' plus '+e+' single day'+(e>1?'s':''):''),x:q[0]>n?q[0]-n:0}});Y.querySelector('output').textContent=n;Y.querySelector('.dy__p').textContent=m(best.c);Y.querySelector('.dy__h').textContent=best.w;var sv=n*p.one-best.c;Y.querySelector('.dy__s').textContent=best.x?'With '+best.x+' day'+(best.x>1?'s':'')+' left over.':sv>0?m(sv)+' less than paying by the day.':''}
T.forEach(function(b,i){b.addEventListener('click',function(){k=i;T.forEach(function(x){x.setAttribute('aria-pressed',x===b)});calc()})});R.addEventListener('input',calc);calc()}})();