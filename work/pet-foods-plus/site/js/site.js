window.HOURS = [[["11:00","17:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","19:00"]],[["10:00","18:00"]]];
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

(function(){document.querySelectorAll('[data-shelf]').forEach(function(S){var B=[].slice.call(S.querySelectorAll('.sf__t button')),U=[].slice.call(S.querySelectorAll('ul')),q=S.querySelector('input'),n=S.querySelector('.sf__n'),cur=0;function cl(s){return s.toLowerCase().replace(/[^a-z0-9]/g,'')}function go(){var v=cl(q.value),c=0;[].forEach.call(U[cur].children,function(l){var h=!v||cl(l.textContent).indexOf(v)>-1;l.classList.toggle('out',!h);l.classList.toggle('hit',!!v&&h);if(h)c++});n.textContent=v&&!c?S.dataset.none:''}B.forEach(function(b,i){b.addEventListener('click',function(){cur=i;B.forEach(function(x,j){x.setAttribute('aria-pressed',i===j);U[j].hidden=i!==j});go()})});q.addEventListener('input',go)});
var H=document.querySelector('[data-peek]');if(!H)return;var P=JSON.parse(H.dataset.peek),B=[].slice.call(H.querySelectorAll('[data-k]')),say=H.querySelector('[data-say]');
function go(){var w=[];P.forEach(function(p,i){var on=B[i].getAttribute('aria-pressed')==='true';if(on)w.push(p[1]);H.querySelectorAll('[data-pet="'+p[0]+'"],[data-food="'+p[0]+'"]').forEach(function(e){e.classList.toggle('off',!on)})});say.textContent=w.length?(w.length>1?w.slice(0,-1).join(', ')+' and '+w[w.length-1]:w[0])+'.':'Nobody yet. Tap who you have.'}
B.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');go()})});go();
var look=H.querySelectorAll('[data-look]');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)H.addEventListener('pointermove',function(e){look.forEach(function(l){var r=l.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,m=Math.hypot(x,y)||1,k=Math.min(6,m/20);l.style.transform='translate('+(x/m*k-2).toFixed(1)+'px,'+(y/m*k*.7).toFixed(1)+'px)'})})})();