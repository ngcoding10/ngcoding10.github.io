window.HOURS = [[["10:00","20:30"]],[["10:00","20:30"]],[["10:00","20:30"]],[["10:00","20:30"]],[["10:00","20:30"]],[["10:00","20:30"]],[["10:00","20:30"]]];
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
;(function(){var g=function(i){return document.getElementById('pl-'+i);},h=g('h'),f=g('f'),m=g('m');if(!h)return;
var packs={'20|21,30|38,10|15':[60,68],'20|21,30|38,20|30':[70,85],'40|47,50|65,0|0':[85,108]};
function say(n){var a=Math.floor(n/60),b=n%60;return (a?a+(a>1?' hours':' hour'):'')+(a&&b?' ':'')+(b?b+' minutes':'')||'Nothing picked yet';}
function go(){var t=0,p=0,k=[h,f,m].map(function(x){var v=x.value.split('|');t+=+v[0];p+=+v[1];return x.value;}).join(','),q=packs[k],n=document.querySelector('[data-pack]');
if(q){n.textContent='This one is a package. Booked separately it would be $'+p+'.';t=q[0];p=q[1];}else n.textContent=p?'Added up from the menu prices. The salon confirms the time when you book.':'';
document.querySelector('[data-min]').textContent=say(t);document.querySelector('[data-sum]').textContent='$'+p;}
[h,f,m].forEach(function(x){x.addEventListener('change',go);});go();})();