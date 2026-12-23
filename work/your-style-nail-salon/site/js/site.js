window.HOURS = [[["10:00","18:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["10:00","20:00"]],[["8:00","17:00"]],[["10:00","18:00"]]];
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

;(function(){document.querySelectorAll('[data-menu]').forEach(function(m){
  var gs=[].slice.call(m.querySelectorAll('details')),wide=matchMedia('(min-width:860px)'),sec=m.closest('section');
  function open(){if(wide.matches)gs.forEach(function(g){g.open=true;});}open();wide.addEventListener('change',open);
  var tabs=sec.querySelectorAll('.mn-tabs button');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-pressed',x===b);});m.classList.toggle('one',!!b.dataset.g);gs.forEach(function(g){var on=!b.dataset.g||g.dataset.k===b.dataset.g;g.hidden=!on;if(on&&b.dataset.g)g.open=true;});});});
  var q=sec.querySelector('.mn-find input'),none=sec.querySelector('.mn-none');if(q)q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),any=false;gs.forEach(function(g,i){var hit=0,t=g.querySelector('h3').textContent.toLowerCase().indexOf(v)>-1;g.querySelectorAll('li').forEach(function(l){var on=!v||t||l.textContent.toLowerCase().indexOf(v)>-1;l.hidden=!on;if(on)hit++;});g.hidden=!hit;if(hit)any=true;g.open=wide.matches||(v?hit>0:i===0);});none.hidden=any;});
});})();
;(function(){var r=document.documentElement,b=[].slice.call(document.querySelectorAll('[data-shade]'));b.forEach(function(x){x.addEventListener('click',function(){r.style.setProperty('--pol',x.dataset.shade);r.style.setProperty('--polink',x.dataset.on);b.forEach(function(y){y.setAttribute('aria-pressed',y===x);});document.querySelectorAll('[data-shade-name]').forEach(function(n){n.textContent=x.dataset.name;});});});
var k=[].slice.call(document.querySelectorAll('[data-look]'));k.forEach(function(x){x.addEventListener('click',function(){k.forEach(function(y){y.setAttribute('aria-pressed',y===x);});x.closest('.hero').classList.toggle('french',x.dataset.look==='french');});});})();
;(function(){var A=[["Manicure",18,"30 min","Manicures"],["French or buff manicure",20,"30 min","Manicures"],["Russian manicure",25,"40 min","Manicures"],["Paraffin manicure",25,"35 min","Manicures"],["Gel manicure",35,"35 min","Manicures"],["SNS powder manicure",48,"40 min","Manicures"],["Dip powder French manicure",55,"45 min","Manicures"],["Gel polish change",20,"20 min","Manicures"],["Gel X nails",65,"50 min","Artificial nails"],["Gel X filling",30,"40 min","Artificial nails"],["UV gel",60,"50 min","Artificial nails"],["UV gel filling",65,"40 min","Artificial nails"],["Dip extension",60,"45 min","Artificial nails"],["Acrylic full set",60,"50 min","Artificial nails"],["Acrylic fills",30,"40 min","Artificial nails"],["Regular pedicure",30,"35 min","Pedicures"],["Men’s regular pedicure",40,"40 min","Pedicures"],["Paraffin pedicure",40,"40 min","Pedicures"],["Gel pedicure",42,"50 min","Pedicures"],["Clean up pedicure",45,"45 min","Pedicures"],["Aroma spa pedicure",50,"50 min","Pedicures"],["Gel French pedicure",55,"50 min","Pedicures"],["Milk and honey spa pedicure",60,"50 min","Pedicures"],["Purissima spa pedicure",65,"1 hr","Pedicures"],["Add gel to any lounge service",20,"20 min","Pedicures"],["Regular manicure + pedicure",45,"59 min","Hands and feet"],["Clean up pedicure + manicure",50,"1 hr 20","Hands and feet"],["Aroma spa pedicure + manicure",50,"1 hr 30","Hands and feet"],["Gel manicure + gel pedicure",60,"59 min","Hands and feet"],["Aroma spa + callus removal",60,"45 min","Hands and feet"],["Eyebrow lamination",30,"30 min","Lashes and brows"],["Henna tint and eyebrow wax",30,"40 min","Lashes and brows"],["Lash lift",35,"30 min","Lashes and brows"],["Hybrid lashes",30,"40 min","Lashes and brows"],["Volume lashes",30,"45 min","Lashes and brows"],["Strip lashes",15,"30 min","Lashes and brows"],["Band tabs",15,"35 min","Lashes and brows"]],s=document.getElementById('bud'),u=document.querySelector('.bud__l');if(!s)return;function go(){var v=+s.value;document.querySelector('[data-bud]').textContent='$'+v;var r=A.filter(function(x){return x[1]<=v;}).sort(function(a,b){return b[1]-a[1];}).slice(0,7);u.innerHTML='';r.forEach(function(x){var l=document.createElement('li');if(x[1]===v)l.className='top';var n=document.createElement('strong');n.style.fontWeight='inherit';n.textContent=x[0];var t=document.createElement('span');t.textContent=x[2]||'';var b=document.createElement('b');b.textContent='$'+x[1];l.append(n,t,b);u.append(l);});}s.addEventListener('input',go);go();})();