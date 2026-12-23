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

(function(){var w=document.querySelector('.wd');if(!w)return;var r=document.querySelector('.ctl input'),o=document.querySelector('.ctl output'),p=document.querySelector('.ctl p'),C=w.querySelectorAll('.coil__r'),fd=w.querySelector('.feed'),T=7000,tm;
function draw(){T=+r.value;var g=T/10000,first=Math.min(1,T/700),h=272*first,x=18+54*Math.pow(g,.8);C.forEach(function(c){c.setAttribute('x',240-x);c.setAttribute('width',420+2*x);c.setAttribute('y',458-h);c.setAttribute('height',h);c.setAttribute('rx',4+20*g);});var y=322+128*Math.sin(T/260);if(first<1)y=458-h;fd.setAttribute('d','M'+(660+x-2)+' '+y+'Q'+(760+10*Math.sin(T/90))+' '+(y*.6+60)+' 795 96');fd.style.opacity=T?1:0;o.textContent=T.toLocaleString('en-US');p.textContent=T<50?'No coil yet, so the string makes no sound.':T<3500?'A thin coil. Quiet and bright.':T<7600?'Filling out. Louder, still clear.':'A fat coil. Loudest, and darker on top.';}
r.addEventListener('input',draw);draw();
var A,F=[82.41,110,146.83,196,246.94,329.63],buf={};function note(i,wt){if(T<50)return;if(!A)A=new (window.AudioContext||window.webkitAudioContext)();if(A.state==='suspended')A.resume();if(!buf[i]){var sr=A.sampleRate,n=Math.floor(sr*2.8),b=A.createBuffer(1,n,sr),d=b.getChannelData(0),q=sr/F[i],N=Math.floor(q),fr=q-N,e=[],k,s=0;for(k=0;k<=N+1;k++){s=.12*s+.88*(Math.random()*2-1);e[k]=s;}for(k=0;k<n;k++)d[k]=k<=N+1?e[k]:.4987*((d[k-N]*(1-fr)+d[k-N-1]*fr)+(d[k-N-1]*(1-fr)+(k-N-2>=0?d[k-N-2]:0)*fr));for(k=0;k<n;k++)d[k]*=.6*Math.min(1,(n-k)/(sr*.4));buf[i]=b;}var t=A.currentTime+(wt||0),o=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();f.type='lowpass';f.frequency.value=6800*Math.pow(.22,T/10000);f.Q.value=5;g.gain.value=.3+1.1*T/10000;o.buffer=buf[i];o.connect(f);f.connect(g);g.connect(A.destination);o.start(t);}
function hit(i,wt){try{note(i,wt);}catch(x){}setTimeout(function(){var g=w.querySelector('.str[data-s="'+i+'"]');g.classList.remove('ring');void g.getBoundingClientRect();g.classList.add('ring');},(wt||0)*1000);}
w.querySelectorAll('.str').forEach(function(g){g.addEventListener('click',function(){hit(+g.dataset.s);});});document.querySelector('.ctl button').addEventListener('click',function(){for(var i=0;i<6;i++)hit(i,i*.09);});})();
(function(){var t=document.querySelector('.tal');if(!t)return;var J=window.JOBS,n=J.map(function(j){return j.n||0;}),L=[].slice.call(t.querySelectorAll('li')),s=t.querySelector('.sum'),b=s.querySelector('b'),h=s.querySelector('[data-hint]'),a=s.querySelector('a');function go(){var lo=0,hi=0,plus=false,list=[],inc=false,set=false;J.forEach(function(j,i){L[i].querySelector('.stp span').textContent=n[i];if(!n[i])return;if(j.has==='inc')inc=true;if(j.has==='setup')set=i+1;lo+=j.lo*n[i];hi+=(j.hi||j.lo)*n[i];if(j.plus)plus=true;list.push(n[i]+' x '+j.t);});if(inc&&set){var q=J[set-1];lo-=q.lo*n[set-1];hi-=q.lo*n[set-1];}b.textContent=lo?('$'+lo+(hi>lo?' to $'+hi:'')+(plus?' and up':'')):'$0';h.textContent=!list.length?'Add a job to see the total.':inc&&set?'Fret leveling already comes with the setup, so it is counted once.':'Parts are extra. Bring your own strings.';a.href='mailto:'+s.dataset.mail+'?subject='+encodeURIComponent('Guitar work')+'&body='+encodeURIComponent('Hi, I would like:\n'+list.join('\n')+'\n\nList price before parts: '+b.textContent+'\n\nMy guitar: \nDays that suit me: ');}
L.forEach(function(l,i){var B=l.querySelectorAll('button');B[0].addEventListener('click',function(){n[i]=Math.max(0,n[i]-1);go();});B[1].addEventListener('click',function(){n[i]=Math.min(J[i].max||1,n[i]+1);go();});});go();})();