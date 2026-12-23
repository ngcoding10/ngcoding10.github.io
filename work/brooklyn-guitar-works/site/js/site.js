window.HOURS = null;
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

(function(){var b=document.querySelector('.bench'),f=document.querySelector('.jobs');if(!b||!f)return;f.addEventListener('change',function(e){b.dataset.j=e.target.value;b.dataset.on=e.target.dataset.on;});
var AC,F=[329.63,246.94,196,146.83,110,82.41],buf={},last=-1,t0=0;function note(i){AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(!buf[i]){var sr=AC.sampleRate,n=Math.floor(sr*2.6),a=AC.createBuffer(1,n,sr),d=a.getChannelData(0),p=sr/F[i],N=Math.floor(p),fr=p-N,q=[],k,s=0;for(k=0;k<=N+1;k++){s=.55*s+.45*(Math.random()*2-1);q[k]=s;}for(k=0;k<n;k++){var v=k<=N+1?q[k]:.4985*((d[k-N]*(1-fr)+d[k-N-1]*fr)+(d[k-N-1]*(1-fr)+d[k-N-2>0?k-N-2:0]*fr));d[k]=v;}for(k=0;k<n;k++)d[k]*=Math.min(1,(n-k)/(sr*.4));buf[i]=a;}var o=AC.createBufferSource(),g=AC.createGain();g.gain.value=.5;o.buffer=buf[i];o.connect(g);g.connect(AC.destination);o.start();}
function hit(e){var s=e.target.closest&&e.target.closest('.gs');if(!s)s=(document.elementFromPoint(e.clientX,e.clientY)||b).closest('.gs');if(!s){last=-1;return;}var i=+s.dataset.s;if(i===last&&e.type!=='pointerdown')return;last=i;try{note(i);}catch(x){}b.querySelectorAll('.gs[data-s="'+i+'"]').forEach(function(q){q.classList.remove('ring');void q.getBoundingClientRect();q.classList.add('ring');});}
b.addEventListener('pointerdown',function(e){last=-1;hit(e);});b.addEventListener('pointermove',function(e){if(e.buttons)hit(e);});})();