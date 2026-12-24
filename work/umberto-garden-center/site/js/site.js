window.HOURS = [[["8:00","15:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]],[["8:00","18:00"]]];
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

(function(){document.querySelectorAll('.gn').forEach(function(G){var B=[].slice.call(G.querySelectorAll('[data-g]'));B.forEach(function(b){b.addEventListener('click',function(){G.dataset.green=b.dataset.g;B.forEach(function(x){x.setAttribute('aria-pressed',x===b)})})})});
var H=document.querySelector('[data-cascade]');if(!H)return;var S=[].slice.call(H.querySelectorAll('[data-s]')),W=[].slice.call(H.querySelectorAll('[data-w]')),F=H.querySelector('#fl'),line=H.querySelector('[data-line]'),ear=H.querySelector('[data-hear]'),AC,g,lp,on=false;
function season(k){document.body.dataset.season=k;S.forEach(function(b){var y=b.dataset.s===k;b.setAttribute('aria-pressed',y);if(y)line.textContent=b.dataset.l})}S.forEach(function(b){b.addEventListener('click',function(){season(b.dataset.s)})});
function flow(){var v=F.value/100;W.forEach(function(w){w.style.transform='scaleX('+(.3+v*1.0).toFixed(3)+')';w.style.opacity=(.72+v*.28).toFixed(2)});if(g){g.gain.setTargetAtTime(on?.05+v*.3:0,AC.currentTime,.12);lp.frequency.setTargetAtTime(900+v*2600,AC.currentTime,.12)}}F.addEventListener('input',flow);
ear.addEventListener('click',function(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();var n=AC.sampleRate*4,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0),l=0,i;for(i=0;i<n;i++){l=l*.86+(Math.random()*2-1)*.14;d[i]=l*2.6*(.8+.2*Math.sin(i/n*6.2832*7)*Math.sin(i/n*6.2832*3))}for(i=0;i<2000;i++){var t=i/2000;d[i]=d[i]*t+d[n-2000+i]*(1-t)}var s=AC.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=(n-2000)/AC.sampleRate;lp=AC.createBiquadFilter();lp.type='lowpass';g=AC.createGain();g.gain.value=0;s.connect(lp);lp.connect(g);g.connect(AC.destination);s.start()}AC.resume();on=!on;ear.textContent=on?'Quiet':'Listen';ear.setAttribute('aria-pressed',on);flow()});
new IntersectionObserver(function(e){H.classList.toggle('on',e[0].isIntersecting);if(!e[0].isIntersecting&&on)ear.click()}).observe(H.querySelector('.gd'));
var m=new Date().getMonth();season(H.dataset.cascade||(m<2||m>10?'winter':m<5?'spring':m<8?'summer':'fall'));flow()})();