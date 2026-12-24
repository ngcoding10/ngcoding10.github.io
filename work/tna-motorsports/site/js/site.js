window.HOURS = [null,[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],[["09:00","19:00"]],null];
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

(function(){var S=[["Parked",6,"Let the air out and it sits down over its wheels."],["Street",48,"Ride height. The bags do the work the springs used to."],["Driveway",100,"Fill them up to clear a ramp or a bad block."]],r=document.querySelector('[data-air]'),body=document.querySelector('[data-body]'),up=document.querySelector('[data-up]'),sh=document.querySelector('[data-sh]'),bag=document.querySelector('[data-bag]'),rib=document.querySelector('[data-rib]'),top=document.querySelector('[data-top]'),pc=document.querySelector('[data-pc]'),say=document.querySelector('[data-say]'),B=[].slice.call(document.querySelectorAll('[data-stop]')),cur=+r.value,A;
function draw(v){var t=v/100,y=48-t*70,tilt=Math.sin(t*Math.PI)*-.25;body.setAttribute('transform','translate(0 '+y.toFixed(2)+') rotate('+tilt.toFixed(3)+' 500 340)');up.setAttribute('transform','translate(0 '+y.toFixed(2)+')');sh.setAttribute('ry',(19-t*7).toFixed(1));sh.setAttribute('opacity',(1-t*.35).toFixed(2));
var h=26+t*74,b=152,p='M40 '+b,q='',n=2,i,s=h/n,w=16-t*7;for(i=0;i<n;i++){p+='C'+(40-w-10)+' '+(b-s*i)+' '+(40-w-10)+' '+(b-s*(i+1))+' 40 '+(b-s*(i+1))}p+='H110';for(i=n;i>0;i--){p+='C'+(110+w+10)+' '+(b-s*i)+' '+(110+w+10)+' '+(b-s*(i-1))+' 110 '+(b-s*(i-1))}bag.setAttribute('d',p+'Z');for(i=0;i<=n;i++)q+='M42 '+(b-s*i).toFixed(1)+'H108';rib.setAttribute('d',q);top.setAttribute('transform','translate(0 '+(b-h).toFixed(1)+')');pc.textContent=Math.round(v)+'%'}
function near(v){var k=0;S.forEach(function(s,i){if(Math.abs(s[1]-v)<Math.abs(S[k][1]-v))k=i});B.forEach(function(b,i){b.classList.toggle('on',i===k&&Math.abs(S[k][1]-v)<9)});if(say.textContent!==S[k][2])say.textContent=S[k][2]}
function go(v){cancelAnimationFrame(A);r.value=v;near(v);if(matchMedia('(prefers-reduced-motion:reduce)').matches){cur=v;return draw(v)}var a=cur,t0;(function s(t){t0=t0||t||performance.now();var q=Math.min(1,((t||t0)-t0)/900),e=q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2;cur=a+(v-a)*e;draw(cur);if(q<1)A=requestAnimationFrame(s)})()}
r.addEventListener('input',function(){cancelAnimationFrame(A);cur=+r.value;draw(cur);near(cur)});B.forEach(function(b,i){b.addEventListener('click',function(){go(S[i][1])})});draw(cur)})();