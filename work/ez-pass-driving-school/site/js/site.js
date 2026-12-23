window.HOURS = [null,[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","19:00"]],[["9:00","17:00"]]];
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

(function(){var c=document.querySelector('[data-car]');if(c){var S=[[0,"Pull up beside the front car","Signal, and stop next to it with about two feet between you."],[22,"Look back, wheel to the right","Back up slowly. The rear of the car swings toward the curb."],[54,"Now wheel to the left","When your front clears the other car, turn the other way."],[86,"Straighten and stop","You want the wheels within 12 inches of the curb."],[98,"Parked","That is parallel parking, and it gets easier every time."]],R=165,TH=0.8080505397796846,SX=878.5707442248525,SY=112,X1=640,Y1=214,r=document.querySelector('[data-pr]'),A;
function pose(t){var a,q;if(t<.24){q=t/.24;q=1-(1-q)*(1-q);return[SX-330+330*q,SY,0,0]}if(t<.56){a=(t-.24)/.32*TH;return[SX-R*Math.sin(a),SY+R*(1-Math.cos(a)),-a*57.2958,34]}if(t<.88){a=(1-(t-.56)/.32)*TH;return[X1+R*Math.sin(a),Y1-R*(1-Math.cos(a)),-a*57.2958,-34]}return[X1+22*(t-.88)/.12,Y1,0,0]}
function draw(){var v=+r.value,p=pose(v/100),s=S[0],i;c.setAttribute('transform','translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+') rotate('+p[2].toFixed(2)+')');c.querySelectorAll('.rt__st rect').forEach(function(w){w.setAttribute('transform','rotate('+p[3]+')')});for(i=0;i<S.length;i++)if(v>=S[i][0])s=S[i];document.querySelector('[data-pt]').textContent=s[1];document.querySelector('[data-pl]').textContent=s[2];}
r.step='any';r.addEventListener('input',function(){cancelAnimationFrame(A);draw()});document.querySelector('[data-pg]').addEventListener('click',function(){cancelAnimationFrame(A);if(matchMedia('(prefers-reduced-motion:reduce)').matches){r.value=100;return draw()}var t0;(function f(t){t0=t0||t||performance.now();var q=Math.min(1,((t||t0)-t0)/7000);r.value=q*100;draw();if(q<1)A=requestAnimationFrame(f)})()});draw();}
var l=document.querySelector('[data-ls]');if(l){var D=JSON.parse(l.dataset.ls),E=D.each,q=function(s){return l.querySelector(s)},g=q('[data-lr]');function up(){var i=+g.value,p=D.packs[i],sep=p.l*E.lesson+E['class']+E.test;q('[data-ln]').textContent=p.l;q('[data-lw]').textContent=(p.l===1?'lesson':'lessons')+', 45 minutes each';q('[data-lt]').textContent='Package '+(i+1);q('[data-lp]').textContent='$'+p.p;q('[data-ld]').textContent='Bought one by one, the same lessons, class and road test come to $'+sep.toLocaleString('en-US')+'.';l.querySelectorAll('[data-lb]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.lb===i)});}g.addEventListener('input',up);l.querySelectorAll('[data-lb]').forEach(function(b){b.addEventListener('click',function(){g.value=b.dataset.lb;up()})});up();}})();