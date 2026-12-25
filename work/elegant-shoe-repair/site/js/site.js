window.HOURS = [[["08:00","15:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]],[["08:00","17:00"]]];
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

(function(){var qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
qa('[data-apart]').forEach(function(A){qa('[data-ap]',A).forEach(function(b){b.addEventListener('click',function(){qa('[data-ap]',A).forEach(function(x){x.setAttribute('aria-pressed',x===b)});qa('[data-ply]',A).forEach(function(p){p.hidden=p.dataset.ply!==b.dataset.ap})})})});
qa('[data-szr]').forEach(function(Z){var R=Z.querySelector('[data-sr]'),B=qa('[data-sg]',Z),cur=B[0],F=['','1/8','1/4','3/8','1/2','5/8','3/4','7/8'];
function half(n){return Math.round(n*2)/2}function size(id,v){if(id==='men')return half(3*v-22);if(id==='women')return half(3*v-21);var k=half(3*v-9.5);return k>13.5?(k-13)+' youth':k<1?'0 to 1 baby':k}
function say(){var v=+R.value,w=Math.floor(v),f=F[Math.round((v-w)*8)];Z.querySelector('.szr__b').style.setProperty('--in',v);Z.querySelector('[data-sin]').textContent=w+(f?' '+f:'')+' inches';Z.querySelector('[data-sz]').textContent=size(cur.dataset.id,v)}
function pick(b){cur=b;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)});qa('[data-sv]',Z).forEach(function(s){s.hidden=s.dataset.sv!==b.dataset.sg});R.min=b.dataset.min;R.max=b.dataset.max;R.value=b.dataset.start;say()}
B.forEach(function(b){b.addEventListener('click',function(){pick(b)})});R.addEventListener('input',say);pick(cur)})})();
(function(){if(!matchMedia('(max-width:759px)').matches)return;var N=0,P={},G=[].slice.call(document.querySelectorAll('#prices .plist')),I=document.querySelector('.mn__find input');G.forEach(function(g){var h=g.querySelector('h3');if(!h)return;var pt=g.closest('.mn__part'),k=pt?pt.id:'a';P[k]=(P[k]||0)+1;var first=P[k]<=N,b=document.createElement('button');b.type='button';b.className='q2f';b.textContent=h.textContent;h.textContent='';h.appendChild(b);function set(o){b.setAttribute('aria-expanded',o);g.classList.toggle('q2-shut',!o)}set(first);b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});g.q2=set;g.q1=first});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href').length<2)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t&&t.q2)t.q2(true)},true);if(I)I.addEventListener('input',function(){var q=I.value.trim();G.forEach(function(g){if(g.q2)g.q2(q?true:g.q1)})})})();