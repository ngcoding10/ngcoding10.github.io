window.HOURS = [null,[["07:00","15:00"]],[["07:00","15:00"]],[["07:00","15:00"]],[["07:00","15:00"]],[["07:00","15:00"]],null];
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

(function(){var B={"start":"cooling","snap":"What if the belt breaks?","fix":"Put a new one on","snapped":["Everything it drives stops","No charging, no cooling, and a steering wheel that takes both arms. Pull over and call us."],"parts":{"timing":["Timing belt","Timing belt","It keeps the valves and pistons in step. If it goes, it can take the engine with it, so we change it before it breaks."],"fuel":["Injectors","Fuel injection","Dirty injectors make a car run rough and drink more gas. We clean and look after them."],"steering":["Steering","Power steering","If the wheel has got heavy, we find out why and put it right."],"cooling":["Cooling","Cooling system","The water pump keeps coolant moving so the engine stays at the right heat. We check it and fix what leaks or sticks."],"battery":["Battery","Battery and charging","We test the battery first and only replace it if it needs it."]}},R=[[84,1],[70,1],[62,-1],[50,1],[36,-1]],en=document.querySelector('[data-en]'),T=document.querySelector('[data-ct]'),L=document.querySelector('[data-cl]'),bt=document.querySelector('[data-cb]'),S=[].slice.call(en.querySelectorAll('[data-spin]')),C=[].slice.call(en.querySelectorAll('[data-cam]')),da=en.querySelector('[data-dash]'),tt=en.querySelector('[data-tt]'),be=en.querySelector('[data-belt]'),br=en.querySelector('[data-broken]'),v=0,want=120,pos=0,dead=0,see=1,last,run=0;
function pose(){S.forEach(function(g){var r=R[+g.dataset.spin];g.setAttribute('transform','rotate('+(r[1]*pos/r[0]*57.2958%360).toFixed(2)+')')});C.forEach(function(g){g.setAttribute('transform','rotate('+(pos/R[0][0]*57.2958/2%360).toFixed(2)+')')});da.setAttribute('stroke-dashoffset',(-pos).toFixed(1));tt.setAttribute('stroke-dashoffset',(pos*.4).toFixed(1))}
function step(t){if(!run)return;var dt=Math.min(.05,(t-(last||t))/1000);last=t;v+=(want-v)*Math.min(1,dt*(want?2.2:3.2));pos+=v*dt;pose();if(!want&&v<1){run=0;return}requestAnimationFrame(step)}
function go(){if(run||!see||matchMedia('(prefers-reduced-motion:reduce)').matches)return;run=1;last=0;requestAnimationFrame(step)}
function pick(k){en.querySelectorAll('[data-hit]').forEach(function(g){g.classList.toggle('on',g.dataset.hit===k)});en.querySelectorAll('[data-k]').forEach(function(b){b.classList.toggle('on',b.dataset.k===k);b.setAttribute('aria-pressed',b.dataset.k===k)});if(k){T.textContent=B.parts[k][1];L.textContent=B.parts[k][2]}}
function snap(q){dead=q;en.classList.toggle('dead',!!q);be.setAttribute('opacity',q?0:1);br.setAttribute('opacity',q?1:0);bt.textContent=q?B.fix:B.snap;want=q?0:120;if(q){pick('');T.textContent=B.snapped[0];L.textContent=B.snapped[1]}else pick(B.start);go()}
en.addEventListener('click',function(e){var g=e.target.closest('[data-k],[data-hit]');if(g){var k=g.dataset.k||g.dataset.hit;if(dead)snap(0);pick(k)}});bt.addEventListener('click',function(){snap(dead?0:1)});
if('IntersectionObserver' in window)new IntersectionObserver(function(e){see=e[0].isIntersecting;if(see)go();else run=0}).observe(en);pose();pick(B.start);go()})();