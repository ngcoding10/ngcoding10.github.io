window.HOURS = null;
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
  function group(root,cb){var b=[].slice.call(root.querySelectorAll('button'));b.forEach(function(x,i){x.addEventListener('click',function(){cb(i,b)})})}
  var pk=document.querySelector('.pick');
  if(pk){var P=JSON.parse(pk.querySelector('script').textContent);group(pk.querySelector('.pick__k'),function(i,b){b.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});document.querySelectorAll('.who').forEach(function(g){g.classList.toggle('on',+g.dataset.i===i)});pk.querySelector('.pick__r').innerHTML=P[i].rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join('');pk.querySelector('.pick__like').textContent=P[i].like})}
  var c=document.querySelector('.cmp');if(c){var inp=c.querySelector('input');inp.addEventListener('input',function(){c.style.setProperty('--x',inp.value+'%')})}
  var y=document.querySelector('.yard');
  if(y){var C=JSON.parse(y.querySelector('script').textContent),sg=y.querySelector('.sign'),all=[].slice.call(y.querySelectorAll('.pack button')),ks=[].slice.call(y.querySelectorAll('.pack__k button'));var go=function(i){all.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});ks.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});sg.innerHTML=C[i]};all.forEach(function(x,i){x.addEventListener('click',function(){go(i)})});ks.forEach(function(x,i){x.addEventListener('click',function(){go(i)})})}
  var q=document.querySelector('.cue');
  if(q){group(q.querySelector('.cue__k'),function(i,b){b.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});q.querySelectorAll('.cue__d svg').forEach(function(s,j){s.classList.toggle('on',i===j)});q.querySelector('.cue__p').textContent=b[i].dataset.l})}
  document.querySelectorAll('.pk').forEach(function(k){var X=JSON.parse(k.querySelector('script').textContent),r=k.querySelector('input'),o=k.querySelector('.pk__o');
    function paint(){var n=+r.value,best=[{c:0,u:[]}],i;for(i=1;i<=n;i++){var b={c:best[i-1].c+X.one,u:best[i-1].u.concat(-1)};X.packs.forEach(function(p,j){var q=best[Math.max(0,i-p.n)];if(q.c+p.p<b.c)b={c:q.c+p.p,u:q.u.concat(j)}});best.push(b)}
      var z=best[n],cnt={};z.u.forEach(function(j){cnt[j]=(cnt[j]||0)+1});var names=Object.keys(cnt).sort().reverse().map(function(j){return j==='-1'?cnt[j]+' single '+(cnt[j]===1?X.unit[0]:X.unit[1]):(cnt[j]>1?cnt[j]+' x ':'')+X.packs[j].t});
      k.querySelector('.pk__n').textContent=n+' '+(n===1?X.unit[0]:X.unit[1]);o.querySelector('strong').textContent='$'+z.c.toLocaleString('en-US');var ps=o.querySelectorAll('p');ps[0].textContent=names.join(' and ');var s=n*X.one-z.c;ps[1].textContent=s>0?'$'+s.toLocaleString('en-US')+' less than paying one at a time.':'Paying one at a time is the best price for this many.'}
    r.addEventListener('input',paint);paint()});
})();(function(){var p=document.querySelector('.play__p');var b=[].slice.call(p.querySelectorAll('button'));b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});p.querySelector('strong').textContent=x.dataset.t;p.querySelector('.play__e').textContent=x.dataset.e})})})();