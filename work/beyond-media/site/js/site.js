window.HOURS = [null,[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],null];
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

(function(){var P=document.querySelector('[data-print]'),fld=function(n){return document.querySelector('form.rq [name="'+n+'"]')};
if(P){var nm=P.querySelector('[data-nm]'),T=[].slice.call(P.querySelectorAll('[data-t]')),k=0,set=function(){var v=nm.value.trim()||nm.placeholder,i=(v.match(/[A-Za-z0-9\u00C0-\u024F]/)||[v.charAt(0)])[0].toUpperCase();T.forEach(function(t){var s=+t.dataset.s;t.textContent=t.dataset.t==='init'?i:v;t.setAttribute('font-size',s);var w=t.getComputedTextLength();if(w>+t.dataset.w)t.setAttribute('font-size',(s*t.dataset.w/w).toFixed(1))});var q=fld('Name to print');if(q&&nm.value.trim())q.value=nm.value.trim()};
nm.addEventListener('input',set);P.querySelectorAll('[name=ink]').forEach(function(r){r.addEventListener('change',function(){P.style.setProperty('--ink',r.value)})});set();if(document.fonts)document.fonts.ready.then(set)}
var J=document.querySelector('[data-jb]');if(J){var g=document.querySelector('[data-jg]'),b=g.textContent,X=J.querySelectorAll('input'),u=function(){var l=[].filter.call(X,function(x){return x.checked}).map(function(x){return x.value});g.textContent=l.length?'Get a quote for '+(l.length===1?'this':'these '+l.length):b;var q=fld('What do you need?');if(q)q.value=l.join(', ')};X.forEach(function(x){x.addEventListener('change',u)});u()}
var M=document.querySelector('[data-ml]');if(M){var L=M.querySelector('[data-lt]'),R=M.querySelectorAll('[data-r]'),o=M.querySelector('[data-own]'),w=function(r,a){M.querySelector('[data-a]').textContent=r[0];M.querySelector('[data-b]').textContent=r[1];M.querySelector('[data-c]').textContent=r[2];if(a){L.classList.remove('f');L.getBoundingClientRect();L.classList.add('f')}},on=function(q){R.forEach(function(z){z.setAttribute('aria-pressed',z===q)})};
R.forEach(function(q){q.addEventListener('click',function(){on(q);w(JSON.parse(q.dataset.r),1)})});o.addEventListener('input',function(){var v=o.value.trim();if(!v){on(R[0]);w(JSON.parse(R[0].dataset.r));return}on(null);w([v].concat(JSON.parse(R[0].dataset.r).slice(1)))})}
})();