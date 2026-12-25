window.HOURS = [null,[["9:00","17:00"]],[["9:00","17:00"]],[["10:00","19:30"]],[["9:00","17:00"]],[["9:00","17:30"]],null];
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
var R=document.querySelector('[data-q1lb]'),a=R.querySelector('[data-opts]'),O=JSON.parse(a.dataset.opts),G=R.querySelectorAll('[data-l]'),B=R.querySelectorAll('[data-o]'),sv=R.querySelector('.q1lb-f svg'),cur=0,id=0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function rect(i){return document.getElementById('q1lb'+i).firstElementChild}function clip(i,x,w){var r=rect(i);r.setAttribute('x',x);r.setAttribute('width',Math.max(0,w))}
function rest(i){G.forEach(function(g,k){g.classList.toggle('show',k===i)});clip(i,i?-60:300,i?720:360)}
function go(i){if(i===cur)return;var old=cur;cur=i;id++;var me=id,o=O[i];B.forEach(function(b,k){b.setAttribute('aria-pressed',k===i)});
 a.querySelector('h3').textContent=o.t;a.querySelector('b').textContent=[o.p,o.m].filter(Boolean).join(', ');a.querySelector('p').textContent=o.d;var l=a.querySelector('a');l.href=o.href;l.textContent=o.label;
 sv.setAttribute('aria-label',o.t);if(still){rest(i);return}
 rest(old);G[i].classList.add('show');var t0=performance.now();
 if(i>old||!i){}sv.appendChild(i?G[i]:G[old]);
 (function f(t){if(me!==id)return;var k=Math.min(1,Math.max(0,(t-t0)/620));k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;var x=-60+720*k;if(i)clip(i,-60,x+60);else clip(old,x,660-x);if(k<1)requestAnimationFrame(f);else rest(i)})(t0)}
B.forEach(function(b){b.addEventListener('click',function(){go(+b.dataset.o)})});
})();