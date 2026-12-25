window.HOURS = [null,[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],null];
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

var UF={group:function(s,sel,fn){var a=s.querySelectorAll(sel);a.forEach(function(b){b.addEventListener('click',function(){a.forEach(function(x){x.setAttribute('aria-pressed',x===b);});fn(b);});});},
cover:function(root,id){root.querySelectorAll('[data-o]').forEach(function(e){e.setAttribute(e.dataset.s?'stroke':'fill','url(#fab-'+id+'-'+e.dataset.o+')');});},
text:function(s,sel,v){s.querySelectorAll(sel).forEach(function(n){n.textContent=v;});},
say:function(n,v){document.querySelectorAll('form.rq [name="'+n+'"]').forEach(function(i){i.value=v;});}};
(function(){var s=document.querySelector('[data-uf=headboard]');if(!s)return;var st={shape:'',base:'',fab:''};
function lab(sel){var b=s.querySelector(sel+'[aria-pressed=true]');return b?(b.getAttribute('aria-label')||b.textContent):'';}
function say(){UF.say('The bed',lab('[data-shape-set]')+' headboard, '+lab('[data-base-set]').toLowerCase()+', '+lab('[data-fab]').toLowerCase());}
UF.group(s,'[data-fab]',function(b){UF.cover(s.querySelector('.piece'),b.dataset.fab);UF.text(s,'[data-fabric-name]',b.getAttribute('aria-label'));say();});
UF.group(s,'[data-shape-set]',function(b){s.querySelectorAll('[data-shape]').forEach(function(g){g.toggleAttribute('hidden',g.dataset.shape!==b.dataset.shapeSet);});say();});
UF.group(s,'[data-base-set]',function(b){s.querySelectorAll('[data-base]').forEach(function(g){g.toggleAttribute('hidden',g.dataset.base!==b.dataset.baseSet);});say();});})();
(function(){var T=document.querySelector('.hours tbody');if(!T)return;[].forEach.call(T.querySelectorAll('tr'),function(r){if(/closed/i.test(r.cells[1].textContent)&&/satur/i.test(r.cells[0].textContent)){var n=r.cloneNode(true);r.cells[0].textContent='Saturday';r.cells[1].textContent='By appointment';n.cells[0].textContent='Sunday';r.after(n);r.dataset.days='sat';n.dataset.days='sun'}})})();