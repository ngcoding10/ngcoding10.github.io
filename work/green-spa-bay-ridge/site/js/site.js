window.HOURS = [[["10:00","16:00"]],null,[["10:00","17:00"]],[["12:00","20:00"]],[["10:00","18:00"]],[["10:00","18:00"]],[["9:00","17:00"]]];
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
;(function(){var a=document.querySelector('[data-water]');if(!a)return;var s=a.querySelector('svg'),g=s.querySelector('.basin__r');a.addEventListener('pointerdown',function(e){var p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;p=p.matrixTransform(s.getScreenCTM().inverse());if(Math.hypot(p.x-450,p.y-440)>338)return;[0,300].forEach(function(t){setTimeout(function(){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',6);g.appendChild(c);setTimeout(function(){c.remove();},2400);},t);});});})();
;(function(){var b=[].slice.call(document.querySelectorAll('[data-len]'));b.forEach(function(x){x.addEventListener('click',function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x);});document.querySelectorAll('.mas b,.q2gs__b').forEach(function(p){p.textContent=p.getAttribute('data-'+x.dataset.len);});});});
var q=document.querySelector('.q2gs');q.addEventListener('click',function(e){var k=e.target.closest('button');if(!k)return;q.querySelectorAll('button').forEach(function(y){y.setAttribute('aria-pressed',y===k)});q.querySelector('.q2gs__d').textContent=k.dataset.d+'.'})})();