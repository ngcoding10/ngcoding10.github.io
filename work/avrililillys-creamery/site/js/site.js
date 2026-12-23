window.HOURS = [[["12:00","21:00"]],[["15:00","22:00"]],[["12:00","22:00"]],[["12:00","22:00"]],[["12:00","23:00"]],[["12:00","23:00"]],[["12:00","23:00"]]];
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

(function(){var g=document.querySelector('.gel');if(!g)return;var T=[["#ffe3ec","#f59ab8","#b8486f"],["#fdf6e6","#f1dfb8","#b7965a"],["#dff0d8","#a9cf97","#5d8a51"],["#e6c9b4","#8a5437","#4a2616"],["#fff0b8","#f6cf5a","#b8861a"],["#ecdff7","#b79bdc","#6e4f9e"]],S={"kids":["$4.50","One kids scoop."],"single":["$5.75","One scoop. Tap it to change its color."],"double":["$8","Two scoops. Tap one to change its color."],"triple":["$10.75","Three scoops. Tap one to change its color."],"sandwich":["$12","A giant one, with a fresh baked cookie."],"pint":["$12.75","Packed fresh. Packed yesterday, it's $9.50."]},at=[0,1,2];
function pick(v){g.querySelectorAll('[data-size]').forEach(function(l){if(l.dataset.size===v)l.removeAttribute('hidden');else l.setAttribute('hidden','')});document.querySelector('[data-p]').textContent=S[v][0];document.querySelector('[data-s]').textContent=S[v][1]}
document.querySelectorAll('[name=size]').forEach(function(i){i.addEventListener('change',function(){pick(i.value)})});
g.addEventListener('click',function(e){var s=e.target.closest('[data-scoop]');if(!s)return;var k=+s.dataset.scoop-1;at[k]=(at[k]+1)%T.length;'abc'.split('').forEach(function(l,j){g.parentNode.style.setProperty('--s'+(k+1)+l,T[at[k]][j])})});
var f=document.querySelector('[data-fc]');if(f){f.addEventListener('change',function(e){var v=e.target.value;if(e.target.name==='icing')f.querySelector('.fc__a').style.setProperty('--k',e.target.dataset.c||v.split('|')[1]);else f.querySelectorAll('[data-bunch]').forEach(function(b){if(b.dataset.bunch===v.split('|')[1])b.removeAttribute('hidden');else b.setAttribute('hidden','')})});
f.querySelector('[data-mail]').addEventListener('click',function(){var q=function(n){return f.querySelector('[name='+n+']:checked').value.split('|')[0]};location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent('Hello, I would like to ask about a flower cake.\n\nIcing: '+q('icing')+'\nFlowers: '+q('bunch')+'\nFor how many people:\nPick up on:\n\nName:\nPhone:')})}})();