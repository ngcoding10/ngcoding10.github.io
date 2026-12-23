window.HOURS = [null,[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]],[["09:00","17:00"]]];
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
(function(){var s=document.querySelector('[data-uf=caning]');if(!s)return;var T=[["Front to back","The first strands go from the front rail to the back, one through each pair of holes."],["Side to side","The second layer lies across the first."],["Front to back again","A twin runs beside each of the first strands."],["Woven across","The fourth layer is woven over and under, so the square mesh locks."],["First diagonal","Cane runs corner to corner, over one pair and under the next."],["Second diagonal","The other diagonal goes in and the eight-sided holes appear."],["Binder","A wider strip covers the ring of holes and is tied down all round."]],r=s.querySelector('[data-weave]'),sv=s.querySelector('.piece--seat');
function draw(){var v=+r.value,i,k;for(i=1;i<=6;i++){k=Math.max(0,Math.min(1,v-i+1));var q=sv.querySelector('clipPath[id$="c'+i+'"] rect'),dir=q.dataset.dir;if(dir==='x')q.setAttribute('width',1000*k);else if(dir==='y')q.setAttribute('height',1000*k);else{q.setAttribute('width',1000*k);q.setAttribute('x',1000-1000*k);}}
sv.querySelector('[data-step="7"]').style.opacity=v>6.35?1:0;sv.querySelector('[data-loose]').style.opacity=v>6.35?0:1;
var n=Math.max(1,Math.min(7,Math.ceil(v)||1));UF.text(s,'[data-n]',n+' of 7: '+T[n-1][0]);UF.text(s,'[data-d]',T[n-1][1]);s.querySelectorAll('[data-go]').forEach(function(b){b.classList.toggle('on',+b.dataset.go<=n);});}
r.addEventListener('input',draw);s.querySelectorAll('[data-go]').forEach(function(b){b.addEventListener('click',function(){r.value=b.dataset.go;draw();});});draw();})();