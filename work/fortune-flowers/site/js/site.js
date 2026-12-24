window.HOURS = [[["10:00","17:00"]],[["10:00","17:30"]],[["10:00","17:30"]],[["10:00","17:30"]],[["10:00","17:30"]],[["9:00","18:00"]],[["11:00","17:00"]]];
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

(function(){var h=document.querySelector('.hero--qz');if(!h)return;var Z=["Red roses","White roses","Gold sequins"],L=[["Pink","#ff4fa0"],["Warm white","#ffbe5c"],["Blue","#46b4ff"]],P=[["Pink, blush and gold",["#f48fb8","#fbd3dc","#d9ad52","#e2487f"]],["Black, gold and white",["#26242b","#d3a548","#f1ece2","#4a4652"]],["Blue and silver",["#6fa3e6","#cfd8e4","#355fb4","#a9cdf5"]]],E="mailto:Fortune706@yahoo.com",s=h.querySelector('.qz__s'),n=h.querySelector('[data-qz-n]'),i=h.querySelector('[data-qz-i]');
function val(k){return +h.querySelector('[name=qz-'+k+']:checked').value}
function go(){var t=i.value.replace(/\s+/g,' ').trim()||'Your name',w=t.split(' '),a=[t];if(w.length>1&&t.length>8){var best=99,at=1;for(var k=1;k<w.length;k++){var x=Math.max(w.slice(0,k).join(' ').length,w.slice(k).join(' ').length);if(x<best){best=x;at=k}}a=[w.slice(0,at).join(' '),w.slice(at).join(' ')]}
n.innerHTML='';a.forEach(function(q){var e=document.createElement('span');e.textContent=q;n.appendChild(e)});n.style.setProperty('--c',Math.max(5,a[0].length,(a[1]||'').length));n.style.setProperty('--l',a.length);
var z=val('z'),l=val('n'),p=val('p');s.setAttribute('data-z',z);s.style.setProperty('--n',L[l][1]);P[p][1].forEach(function(c,k){s.style.setProperty('--p'+k,c)});
if(E)h.querySelector('[data-qz-go]').href=E+'?subject='+encodeURIComponent('Photo zone: '+t)+'&body='+encodeURIComponent('Hello, I would like a price for a photo zone.\n\nWords on the wall: '+t+'\nWall: '+Z[z]+'\nLight: '+L[l][0]+'\nBalloons: '+P[p][0]+'\nDate: \nWhere: \nMy name and phone: ')}
function blink(){n.classList.remove('on');void n.offsetWidth;n.classList.add('on')}
i.addEventListener('input',go);i.addEventListener('change',blink);i.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();i.blur()}});h.addEventListener('change',function(e){if(e.target!==i){go();blink()}});go()})();
document.querySelectorAll('[data-qk]').forEach(function(b){var p=+b.getAttribute('data-qk'),i=b.querySelector('[data-qk-i]');i.addEventListener('input',function(){var v=+i.value;b.querySelector('[data-qk-l]').textContent=v+(v===1?' rose':' roses');b.querySelector('[data-qk-s]').textContent='$'+v*p;b.querySelectorAll('[data-qk-r]').forEach(function(g,k){g.toggleAttribute('hidden',k>=v)})})});