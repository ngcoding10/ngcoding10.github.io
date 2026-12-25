window.HOURS = [[["10:00","17:00"]],null,[["10:00","18:00"]],[["10:00","18:00"]],[["10:00","19:30"]],[["10:00","19:30"]],[["9:00","18:00"]]];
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

(function(){var D=[].slice.call(document.querySelectorAll('.q1u__d'));D.forEach(function(x){x.querySelector('button').addEventListener('click',function(){var on=!x.classList.contains('on');D.forEach(function(z){var k=z===x&&on;z.classList.toggle('on',k);z.querySelector('button').setAttribute('aria-expanded',k)})})});
var P=document.querySelector('[data-pl]');if(!P)return;var T=[].slice.call(P.querySelectorAll('[role=tab]')),B=[].slice.call(P.querySelectorAll('[role=tabpanel]')),E=P.querySelector('[data-pt]'),Z=P.querySelector('[data-pz]'),e0=E.textContent,say='',opt='';
function tab(i,f){T.forEach(function(t,j){t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;B[j].hidden=i!==j});if(f)T[i].focus()}
T.forEach(function(t,i){t.addEventListener('click',function(){tab(i)});t.addEventListener('keydown',function(e){var k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();tab((i+k+T.length)%T.length,1)}})});
document.querySelectorAll('[data-tab]').forEach(function(a){a.addEventListener('click',function(){tab(+a.dataset.tab)})});
P.addEventListener('change',function(){var lo=0,hi=0,n=[],w=[];opt='';P.querySelectorAll('input:checked').forEach(function(i){n.push(i.dataset.n);opt=opt||i.dataset.o;if(i.dataset.lo){lo+=+i.dataset.lo;hi+=+i.dataset.hi}else w.push(i.dataset.n)});var s=lo?(lo===hi?'$'+lo:'$'+lo+' to $'+hi):'';E.textContent=n.length?n.join(', ')+(w.length?'. '+w.join(', ')+' is priced at a consultation.':''):e0;Z.textContent=s;Z.hidden=!s;say=n.length?n.join(', ')+(s?' ('+s+' on the price list)':''):''});
P.querySelector('[data-pg]').addEventListener('click',function(){var t=document.querySelector('#request textarea'),q=document.querySelector('#request select');if(say&&t)t.value=say;if(opt&&q)[].slice.call(q.options).forEach(function(o){if(o.textContent===opt)q.value=o.value})});
})();