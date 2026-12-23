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

(function(){var a=document.querySelector('.amp');if(!a)return;var V={vol:6,drv:3,bas:5,trb:6},K=[].slice.call(a.querySelectorAll('.kn__k'));K.forEach(function(k){V[k.dataset.k]=+k.getAttribute('aria-valuenow');function set(v){v=Math.max(0,Math.min(10,v));V[k.dataset.k]=v;k.style.setProperty('--v',v);k.setAttribute('aria-valuenow',Math.round(v*10)/10);tune();}var y0,x0,v0,on=false;k.addEventListener('pointerdown',function(e){on=true;x0=e.clientX;y0=e.clientY;v0=V[k.dataset.k];k.setPointerCapture(e.pointerId);});k.addEventListener('pointermove',function(e){if(on)set(v0+((y0-e.clientY)+(e.clientX-x0))/14);});function up(){on=false;}k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);k.addEventListener('keydown',function(e){var d={ArrowUp:.5,ArrowRight:.5,ArrowDown:-.5,ArrowLeft:-.5}[e.key];if(d){e.preventDefault();set(V[k.dataset.k]+d);}});});
var A,inp,sh,lo,hi,out,F=[82.41,123.47,164.81,207.65,246.94,329.63],buf={},tm;
function curve(d){var n=1024,c=new Float32Array(n),k=1+d*d*1.4;for(var i=0;i<n;i++){var x=i/(n-1)*2-1;c[i]=Math.tanh(x*k)/Math.tanh(k);}return c;}
function tune(){if(!A)return;sh.curve=curve(V.drv);inp.gain.value=.55+V.drv*.12;lo.gain.value=(V.bas-5)*3.2;hi.gain.value=(V.trb-5)*3.6;out.gain.setTargetAtTime(Math.pow(V.vol/10,1.6)*.85/(1+V.drv*.1),A.currentTime,.02);}
function init(){A=new (window.AudioContext||window.webkitAudioContext)();inp=A.createGain();sh=A.createWaveShaper();sh.oversample='2x';lo=A.createBiquadFilter();lo.type='lowshelf';lo.frequency.value=240;hi=A.createBiquadFilter();hi.type='highshelf';hi.frequency.value=1900;var cab=A.createBiquadFilter();cab.type='lowpass';cab.frequency.value=4600;out=A.createGain();var cp=A.createDynamicsCompressor();inp.connect(sh);sh.connect(lo);lo.connect(hi);hi.connect(cab);cab.connect(out);out.connect(cp);cp.connect(A.destination);tune();}
function note(i,w){if(!A)init();if(A.state==='suspended')A.resume();if(!buf[i]){var sr=A.sampleRate,n=Math.floor(sr*3),b=A.createBuffer(1,n,sr),d=b.getChannelData(0),p=sr/F[i],N=Math.floor(p),fr=p-N,q=[],k,s=0;for(k=0;k<=N+1;k++){s=.35*s+.65*(Math.random()*2-1);q[k]=s;}for(k=0;k<n;k++){d[k]=k<=N+1?q[k]:.4988*((d[k-N]*(1-fr)+d[k-N-1]*fr)+(d[k-N-1]*(1-fr)+(k-N-2>=0?d[k-N-2]:0)*fr));}for(k=0;k<n;k++)d[k]*=.5*Math.min(1,(n-k)/(sr*.5));buf[i]=b;}var o=A.createBufferSource();o.buffer=buf[i];o.connect(inp);o.start(A.currentTime+(w||0));}
function hit(i,w){try{note(i,w);}catch(x){}setTimeout(function(){var g=a.querySelector('.st[data-s="'+i+'"]');g.classList.remove('ring');void g.getBoundingClientRect();g.classList.add('ring');a.style.setProperty('--g',Math.min(1,.45+V.vol*.055));clearTimeout(tm);tm=setTimeout(function(){a.style.setProperty('--g',.35);},620);},(w||0)*1000);}
var nk=a.querySelector('.neck'),last=-1;function at(e){var r=nk.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*600;return Math.max(0,Math.min(5,Math.round((x-60)/96)));}
nk.addEventListener('pointerdown',function(e){last=at(e);hit(last);});nk.addEventListener('pointermove',function(e){if(!e.buttons&&e.pointerType!=='touch')return;if(last<0)return;var i=at(e);while(last!==i){last+=i>last?1:-1;hit(last);}});['pointerup','pointercancel','pointerleave'].forEach(function(t){nk.addEventListener(t,function(){last=-1;});});
document.querySelector('.ply button').addEventListener('click',function(){for(var i=0;i<6;i++)hit(i,i*.055);});})();
(function(){var t=document.querySelector('.tk');if(!t)return;var n=t.querySelector('.tk__n'),L=[].slice.call(t.querySelectorAll('input')),h=n.innerHTML;function go(){var c=L.filter(function(x){return x.checked;}).length;if(!c){n.innerHTML=h;return;}n.innerHTML='<b>'+(c===1?'That one thing':'Those '+c+' things')+'</b> can all be part of the same $'+t.dataset.p+' setup, depending on the guitar.';}L.forEach(function(x){x.addEventListener('change',go);});})();