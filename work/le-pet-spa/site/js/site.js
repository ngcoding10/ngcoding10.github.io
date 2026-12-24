window.HOURS = [[["10:30","18:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["10:30","19:00"]],[["11:00","19:00"]],[["10:30","18:00"]]];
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

(function(){var H=document.querySelector('[data-ck]');if(!H)return;var LN=JSON.parse(H.dataset.lines),S=H.querySelector('[data-sc]'),F=H.querySelector('[data-fly]'),B=H.querySelector('[data-give]'),T=H.querySelector('[data-say]'),n=0,busy=false,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function put(x,y,a,o){F.setAttribute('transform','translate('+x+' '+y+') rotate('+a+')');F.style.opacity=o}
function give(){if(busy)return;busy=true;var cat=n%3===2,line=LN[n%LN.length];n++;var x0=258,y0=-170,x1=cat?424:0,y1=cat?-6:-2,t0;if(calm){T.textContent=line;busy=false;return}
S.classList.add('open','look');setTimeout(function(){requestAnimationFrame(function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/620);put(x0+(x1-x0)*k,y0+(y1-y0)*k-Math.sin(k*3.1416)*90,k*380,1);if(k<1)return requestAnimationFrame(st);S.classList.remove('open','look');T.textContent=line;if(cat){S.classList.add('blink');setTimeout(function(){F.style.opacity=0},900);setTimeout(function(){S.classList.remove('blink');busy=false},1500)}else{S.classList.add('down');setTimeout(function(){S.classList.add('lick')},260);setTimeout(function(){F.style.opacity=0},900);setTimeout(function(){S.classList.remove('lick','down');busy=false},1500)}})},260)}
B.addEventListener('click',give);H.querySelector('[data-jar]').addEventListener('click',give)})();