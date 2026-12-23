window.HOURS = null;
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

(function(){var h=document.querySelector('.hero--es');if(!h)return;var T=["--t0a:#fbf7ee;--t0b:#ffffff;--t0d:#b9b48e;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#f8ebcd;--t2b:#fff9ea;--t2d:#c39a55","--t0a:#b79bd8;--t0b:#e5d8f6;--t0d:#664399;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#6f35a5;--t2b:#ab7fd6;--t2d:#31104f","--t0a:#ee8fb0;--t0b:#ffc9dc;--t0d:#b02d68;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#f6cfc9;--t2b:#ffeceb;--t2d:#c4707a","--t0a:#c51a2b;--t0b:#f0626a;--t0d:#5f0614;--t1a:#fbf7ee;--t1b:#ffffff;--t1d:#b9b48e;--t2a:#c51a2b;--t2b:#f0626a;--t2d:#5f0614","--t0a:#f2745c;--t0b:#ffb7a0;--t0d:#a62b26;--t1a:#f7cb35;--t1b:#fff0a1;--t1d:#bd7c0c;--t2a:#f08a24;--t2b:#ffc377;--t2d:#a8420b"],K=["Wreath","Heart","Cross","Easel spray","Basket"],N=["White","Purple","Pink","Red","Warm"],k=0,t=0,w=h.querySelector('[data-es-say]'),m=h.querySelector('[data-es-mail]');
function on(a,i){h.querySelectorAll('['+a+']').forEach(function(b){b.setAttribute('aria-pressed',+b.getAttribute(a)===i)})}
function go(){h.querySelectorAll('[data-say]').forEach(function(x){x.textContent=w.value||' '});m.href='mailto:monika_malinowska@yahoo.com?subject='+encodeURIComponent('Flowers: '+K[k])+'&body='+encodeURIComponent('Shape: '+K[k]+'\nColors: '+N[t]+'\nWords: '+w.value+'\nDay and time needed: \nWhere it should go: \nMy name and phone: ')}
h.querySelectorAll('[data-es-k]').forEach(function(b){b.addEventListener('click',function(){k=+b.getAttribute('data-es-k');on('data-es-k',k);h.querySelectorAll('[data-es]').forEach(function(g,i){g.toggleAttribute('hidden',i!==k)});go()})});
h.querySelectorAll('[data-es-t]').forEach(function(b){b.addEventListener('click',function(){t=+b.getAttribute('data-es-t');on('data-es-t',t);h.setAttribute('style',T[t]);go()})});w.addEventListener('input',go);go()})();