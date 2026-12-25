window.HOURS = [[["11:30","19:00"]],[["11:30","20:00"]],[["11:30","20:00"]],[["11:30","20:00"]],[["11:30","20:00"]],[["11:30","20:00"]],[["11:30","20:00"]]];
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

(function(){var s=document.querySelector('.q1h__s');if(!s)return;var w=s.parentNode,b=[].slice.call(document.querySelectorAll('.q1h__l button')),f=[].slice.call(s.querySelectorAll('.fi')),n=document.querySelector('.q1h__n b'),p=document.querySelector('.q1h__n p'),dr=[].slice.call(s.querySelectorAll('.dr'));
function pick(i){b.forEach(function(x,j){x.setAttribute('aria-pressed',i===j)});f.forEach(function(x){x.classList.toggle('is-on',+x.dataset.i===i)});dr.forEach(function(g){[].forEach.call(g.children,function(x,j){x.classList.toggle('is-on',i===j)})});n.textContent=b[i].textContent;p.textContent=b[i].dataset.d}
b.forEach(function(x,i){x.addEventListener('click',function(){pick(i)})});
// a tap anywhere near a finger counts for that finger
s.addEventListener('click',function(e){var best=-1,m=1e9;f.forEach(function(g){var r=g.getBoundingClientRect(),dx=Math.max(r.left-e.clientX,e.clientX-r.right,0),dy=Math.max(r.top-e.clientY,e.clientY-r.bottom,0),c=Math.abs(e.clientX-(r.left+r.right)/2)*.2+Math.hypot(dx,dy);if(c<m){m=c;best=+g.dataset.i}});if(m<40)pick(best)});
function size(){var W=w.clientWidth,h=w.clientHeight,big=innerWidth>=900;if(!big){var k=W/1230;s.style.width=1330*k+'px';s.style.height=1480*k+'px';s.style.left='50%';return}
var L=(W-Math.min(1180,W-40))/2,x0=L+492,rw=W-x0-Math.max(4,L*.4),q=Math.min(rw/1240,h/1408);s.style.width=1330*q+'px';s.style.height=1480*q+'px';s.style.top=Math.max(0,h-1410*q)+'px';s.style.left=x0+(rw-1330*q)/2+'px'}
size();addEventListener('resize',size)})();