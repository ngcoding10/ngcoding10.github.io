window.HOURS = [null,[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],[["08:00","18:00"]],null];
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

(function(){var H=document.querySelector('[data-club]');if(H){var PL=JSON.parse(H.dataset.plans),DR=+H.dataset.day,WK=+H.dataset.wk,R=H.querySelector('#dy'),F=[].slice.call(H.querySelectorAll('.fr')),B=H.querySelector('[data-frs]'),$=function(q){return H.querySelector(q)},m=function(n){return '$'+n.toLocaleString('en-US')},last=-2;
function set(n,pick,quiet){var best={i:-1,c:n>WK?1e9:n*DR,x:0};PL.forEach(function(p,i){var c,x=0;if(p.all)c=p.p;else if(n>WK)return;else{x=Math.max(0,n-p.days);c=p.p+x*DR}if(c<best.c)best={i:i,c:c,x:x}});if(pick!=null){var q=PL[pick];best={i:pick,c:q.p,x:0}}
$('[data-n]').textContent=n+(n===1?' day':' days');var p=PL[best.i];F.forEach(function(f,i){f.setAttribute('aria-pressed',i===best.i)});
if(!p){$('[data-t]').textContent=m(best.c)+' by the day';$('[data-w]').textContent=n+(n===1?' day':' days')+' at '+m(DR)+'. No membership needed.';$('[data-has]').innerHTML=''}else{$('[data-t]').textContent=p.t+(best.x?', '+m(p.p)+' + '+best.x+(best.x>1?' days':' day'):', '+m(p.p)+' a month');$('[data-w]').textContent=p.all?'Weekdays and weekends, as often as you like.':best.x?m(best.c)+' in all. '+n+' single days would be '+m(n*DR)+'.':n>=p.days?m(Math.round(p.p/p.days))+' a day instead of '+m(DR)+'.':m(best.c)+' in all. '+n+' single days would be '+m(n*DR)+'.';var u=$('[data-has]');u.innerHTML='';p.has.forEach(function(t){var l=document.createElement('li');l.textContent=t;u.appendChild(l)})}
if(best.i>-1&&best.i!==last&&B.scrollWidth>B.clientWidth+4){var f=F[best.i];B.scrollTo({left:f.offsetLeft-(B.clientWidth-f.offsetWidth)/2,behavior:quiet?'auto':'smooth'})}last=best.i}
R.addEventListener('input',function(){set(+R.value)});F.forEach(function(f,i){f.addEventListener('click',function(){R.value=PL[i].all?26:PL[i].days;set(+R.value,i)})});set(+R.value,null,true)}
document.querySelectorAll('[data-stay]').forEach(function(S){var T=JSON.parse(S.dataset.tiers),a=S.querySelector('#slb'),b=S.querySelector('#sn');function go(){var w=+a.value,n=+b.value,r=T.filter(function(t){return w<=t[0]})[0]||T[T.length-1];S.querySelector('[data-lb]').textContent=w+' lb';S.querySelector('[data-nn]').textContent=n;S.querySelector('[data-tot]').textContent='$'+(r[1]*n).toLocaleString('en-US');S.querySelector('[data-per]').textContent='$'+r[1]+' a night, up to '+r[0]+' lb'}a.addEventListener('input',go);b.addEventListener('input',go);go()})})();