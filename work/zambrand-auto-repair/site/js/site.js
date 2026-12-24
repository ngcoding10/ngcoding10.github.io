window.HOURS = [null,[["07:00","18:00"]],[["07:00","18:00"]],[["07:00","18:00"]],[["07:00","18:00"]],[["07:00","18:00"]],[["08:00","13:00"]]];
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

(function(){var s=document.querySelector('.pc');if(!s)return;var P={"bumper":["Collision damage","Bumpers and front ends, repaired or replaced after a crash."],"hood":["Painting","New color or old one, matched to the rest of the car."],"fender":["Panel replacement","When a fender is past saving, we fit another one."],"door":["Dents","Door dings and parking lot dents, taken out."],"quarter":["Wear and tear","Rubs, scuffs and the marks of a few Brooklyn winters."],"roof":["Hail damage","All those little dents on the flat panels."],"trunk":["Body work","Bent metal brought back to the shape it had."],"glass":["NYS inspection","A state-authorized inspection station, so the new sticker goes on here."],"rail":["Frame straightening","The part nobody sees and everything else is bolted to."],"engine":["Engine","Diagnostics, repairs, belts, hoses, and oil changes with a new filter."],"battery":["Battery","Replaced when it is done."],"radiator":["Cooling and A/C","Cooling system service, and air conditioning that is cold again."],"brake":["Brakes","Checked, adjusted, or replaced."],"align":["Wheel alignment","So it runs straight, and steering and suspension while we are there."],"tire":["Tires","Rotate them about every 5,000 miles, and check the pressure once a month."],"muffler":["Something loud?","Bring it by. We'll tell you what it needs now and what can wait."]},r=document.querySelector('[data-ks]'),A;
function e(v){s.style.setProperty('--e',v);s.querySelector('[data-in]').style.setProperty('--d',Math.max(0,(v-.45)/.55));s.querySelector('[data-in]').style.pointerEvents=v<.6?'none':''}
r.addEventListener('input',function(){cancelAnimationFrame(A);e(r.value/100);tip()});
var cur,tg=s.querySelector('[data-tip]');function tip(){if(!cur)return;var t=tg.querySelector('text'),b=tg.querySelector('rect'),d=s.querySelector('.pt[data-p='+cur+'] .pt__r').getBoundingClientRect(),v=s.getBoundingClientRect(),k=640/v.width,x=(d.left+d.width/2-v.left)*k,y=(d.top+d.height/2-v.top)*k-44,w;t.textContent=P[cur][0];w=t.getBBox().width+30;var h=Math.max(w/2+8-x,Math.min(0,632-w/2-x));tg.setAttribute('transform','translate('+x+' '+y+')');b.setAttribute('x',h-w/2);b.setAttribute('width',w);t.setAttribute('x',h)}addEventListener('resize',tip);if(document.fonts)document.fonts.ready.then(tip);
function pick(k){s.querySelectorAll('.pt').forEach(function(x){x.classList.toggle('on',x.dataset.p===k)});cur=k;tip();document.querySelector('[data-kt]').textContent=P[k][0];document.querySelector('[data-kl]').textContent=P[k][1]}
s.querySelectorAll('.pt').forEach(function(x){x.addEventListener('click',function(){pick(x.dataset.p)});x.addEventListener('keydown',function(v){if(v.key==='Enter'||v.key===' '){v.preventDefault();pick(x.dataset.p)}})});pick("engine");
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){var t0;e(0);A=requestAnimationFrame(function f(t){t0=t0||t;var u=Math.max(0,Math.min(1,(t-t0-500)/1300)),v=1-Math.pow(1-u,3);e(v);r.value=v*100;tip();if(u<1)A=requestAnimationFrame(f)})}else{e(1);tip()}})();