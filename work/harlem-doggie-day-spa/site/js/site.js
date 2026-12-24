window.HOURS = [[["10:00","15:00"]],[["08:30","18:00"]],[["08:30","18:00"]],[["08:30","18:00"]],[["08:30","18:00"]],[["08:30","18:00"]],[["09:00","17:00"]]];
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

(function(){var M=document.querySelector('[data-spa]');if(M){var B=[].slice.call(M.querySelectorAll('[data-k]')),C=M.querySelectorAll('[data-c]'),S=M.querySelector('.mn__s'),svg=document.querySelector('.sd');
function say(){var n=B.filter(function(b){return b.getAttribute('aria-pressed')==='true'}).map(function(b){return b.textContent.toLowerCase()});S.textContent=n.length?M.dataset.pre+' '+(n.length>1?n.slice(0,-1).join(', ')+' and '+n[n.length-1]:n[0])+'.':M.dataset.none}
function set(b,v){b.setAttribute('aria-pressed',v);svg.querySelectorAll('.k-'+b.dataset.k).forEach(function(g){g.classList.toggle('on',v)})}
B.forEach(function(b){b.addEventListener('click',function(){var v=b.getAttribute('aria-pressed')!=='true';set(b,v);if(v){var c={mohawk:'dye',dye:'mohawk',berry:'teeth',teeth:'berry'}[b.dataset.k];B.forEach(function(x){if(x.dataset.k===c)set(x,false)})}say()})});
C.forEach(function(c){c.addEventListener('click',function(){document.documentElement.style.setProperty('--dye',c.dataset.c);document.documentElement.style.setProperty('--dyed',c.dataset.e);C.forEach(function(x){x.setAttribute('aria-pressed',x===c)});if(!B.some(function(b){return /mohawk|dye/.test(b.dataset.k)&&b.getAttribute('aria-pressed')==='true'}))B.forEach(function(b){if(b.dataset.k==='dye')set(b,true)});say()})});say()}
var Q=document.querySelector('[data-board]');if(Q){var T=JSON.parse(Q.dataset.board),w=Q.querySelector('#bdw'),n=Q.querySelector('#bdn'),o=Q.querySelectorAll('output');function go(){var p=T[T.length-1][1];for(var i=0;i<T.length;i++)if(+w.value<=T[i][0]){p=T[i][1];break}o[0].textContent=w.value+(+w.value>=130?'+':'')+' lb';o[1].textContent=n.value+(+n.value>1?' nights':' night');Q.querySelector('.bd__t').textContent='$'+(p*n.value).toLocaleString('en-US');Q.querySelector('.bd__e').textContent='$'+p+' a night, before sales tax'}w.addEventListener('input',go);n.addEventListener('input',go);go()}})();