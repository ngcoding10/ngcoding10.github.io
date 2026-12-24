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

(function(){var still=matchMedia('(prefers-reduced-motion:reduce)').matches,A;
window.QE={still:still,run:function(c,draw,o){o=o||{};var x=c.getContext('2d'),w=0,h=0,on=false,last=0,t=0,raf,gap=1000/(o.fps||60)-4;
function size(){var r=c.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);if(!r.width)return;w=r.width;h=r.height;c.width=Math.round(w*d);c.height=Math.round(h*d);x.setTransform(d,0,0,d,0,0);if(o.size)o.size(w,h);once()}
function once(dt){if(w)draw(x,w,h,t,dt||0)}
function loop(n){raf=0;if(!on)return;raf=requestAnimationFrame(loop);if(n-last<gap)return;var dt=Math.min(.05,(n-last)/1000);last=n;t+=dt;once(dt)}
size();if(window.ResizeObserver)new ResizeObserver(function(){var r=c.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>1)size()}).observe(c);else addEventListener('resize',size);
if(!still){var see=function(v){on=v;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(loop)}};if(window.IntersectionObserver)new IntersectionObserver(function(e){see(e[e.length-1].isIntersecting)}).observe(c);else see(true)}
return{once:once,time:function(){return t}}},
sound:function(){if(!A){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;A=new C()}if(A.state==='suspended')A.resume();return A},
hit:function(f,at,len,kind,g){var a=QE.sound();if(!a)return;at=Math.max(at,a.currentTime);var e=a.createGain();e.gain.setValueAtTime(.0001,at);e.gain.exponentialRampToValueAtTime(g||.2,at+.004);e.gain.exponentialRampToValueAtTime(.0001,at+len);e.connect(a.destination);
if(kind==='noise'){var n=Math.ceil(a.sampleRate*len),b=a.createBuffer(1,n,a.sampleRate),q=b.getChannelData(0);for(var i=0;i<n;i++)q[i]=Math.random()*2-1;var s=a.createBufferSource(),l=a.createBiquadFilter();l.type='bandpass';l.frequency.value=f;l.Q.value=.8;s.buffer=b;s.connect(l);l.connect(e);s.start(at);s.stop(at+len)}
else{var s2=a.createOscillator();s2.type=kind==='drum'?'sine':kind||'triangle';s2.frequency.setValueAtTime(f,at);if(kind==='drum')s2.frequency.exponentialRampToValueAtTime(f*.45,at+len);s2.connect(e);s2.start(at);s2.stop(at+len+.02)}}};
var ny=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})).getDay();
document.querySelectorAll('[data-wk]').forEach(function(w){var D=w.querySelectorAll('[data-d]'),P=w.querySelectorAll('[data-p]'),F=w.querySelectorAll('[data-k]'),day=null,tag='';
for(var i=0;i<7&&day===null;i++)D.forEach(function(b){if(day===null&&+b.dataset.d===(ny+i)%7)day=+b.dataset.d});
P.forEach(function(p){if(+p.dataset.p===ny){var s=document.createElement('i');s.textContent='today';p.querySelector('h3').append(s)}});
function up(){D.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.d===day)});F.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===tag)});P.forEach(function(p){var n=0;p.querySelectorAll('li').forEach(function(l){var ok=!tag||l.dataset.t.split(' ').indexOf(tag)>-1;l.hidden=!ok;if(ok)n++});p.hidden=tag?!n:+p.dataset.p!==day})}
D.forEach(function(b){b.addEventListener('click',function(){day=+b.dataset.d;tag='';up()})});F.forEach(function(b){b.addEventListener('click',function(){if(tag===b.dataset.k){tag='';if(day===null)day=+D[0].dataset.d}else{tag=b.dataset.k;}up();if(tag)D.forEach(function(z){z.setAttribute('aria-pressed','false')})})});up()});
document.querySelectorAll('[data-sets]').forEach(function(s){var B=s.querySelectorAll('[data-s]');function go(id){B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===id)});s.querySelectorAll('[data-set]').forEach(function(w){w.hidden=w.dataset.set!==id})}B.forEach(function(b){b.addEventListener('click',function(){go(b.dataset.s)})});go(B[0].dataset.s)});
})();
(function(){var H=document.querySelector('.hr');if(!H)return;var knot=function knot(hands, C) {
  var k = { 4: 3, 8: 4, 16: 8 }[hands], R = 196, a = hands > 8 ? 62 : 72, w = { 4: 31, 8: 27, 16: 15 }[hands], N = 4, T = 2 * Math.PI, o = '', i, j, n;
  function pt(s, t) { var r = R + a * Math.sin(k * t + s * T / N); return [r * Math.cos(t - T / 4), r * Math.sin(t - T / 4)]; }
  function run(s, t0, t1, m) { var p = '', q; for (var z = 0; z <= m; z++) { q = pt(s, t0 + (t1 - t0) * z / m); p += (z ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); } return p; }
  function rib(d, s, cap) { var x = ' fill="none" stroke-linejoin="round" stroke-linecap="' + cap + '" d="' + d + '"/>'; return '<path stroke="#12204a" stroke-width="' + (w + 7).toFixed(1) + '"' + x.replace(cap, 'butt') + '<path stroke="' + C[s] + '" stroke-width="' + w.toFixed(1) + '"' + x + '<path stroke="#fff" stroke-opacity=".5" stroke-width="' + (w * .13).toFixed(1) + '"' + x; }
  for (i = 0; i < N; i++) o += rib(run(i, 0, T, 240) + 'Z', i, 'butt');
  var X = [];
  for (i = 0; i < N; i++) for (j = i + 1; j < N; j++) for (n = 0; n < 2 * k; n++) { var u = Math.PI / 2 - (i + j) * T / N / 2 + n * Math.PI, t = u / k, ui = u + i * T / N, z = Math.cos(ui) * Math.cos(Math.PI * Math.sin(ui) / 0.7071); X.push([z > 0 ? i : j, t, z > 0 ? j : i]); }
  function tan(s, t) { var p = pt(s, t - 1e-3), q = pt(s, t + 1e-3), x = (q[0] - p[0]) / 2e-3, y = (q[1] - p[1]) / 2e-3, l = Math.hypot(x, y); return [x / l, y / l, l]; }
  X.forEach(function (c) { var A = tan(c[0], c[1]), B = tan(c[2], c[1]), si = Math.max(.42, Math.abs(A[0] * B[1] - A[1] * B[0])), co = Math.abs(A[0] * B[0] + A[1] * B[1]), px = ((w + 7) / 2 + w / 2 * co) / si, h = Math.min(px / A[2], T / k / 8 * .98), d = run(c[0], c[1] - h - 1.5 / A[2], c[1] + h + 1.5 / A[2], 12); o += '<path fill="none" stroke="#12204a" stroke-width="' + (w + 7).toFixed(1) + '" d="' + run(c[0], c[1] - h, c[1] + h, 10) + '"/><path fill="none" stroke="' + C[c[0]] + '" stroke-width="' + w.toFixed(1) + '" d="' + d + '"/><path fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="' + (w * .13).toFixed(1) + '" d="' + d + '"/>'; });
  return o;
},C=["#1d55c4","#d3258a","#f3b52b","#17936a"],K={4:3,8:4,16:8},AM={4:72,8:72,16:62},h=8,g=H.querySelector('[data-kn]'),dg=H.querySelector('[data-dn]'),num=H.querySelector('[data-num]'),tb=H.querySelector('[data-tune]'),th=0,sp=.09,dots=[],T=Math.PI*2,play=0,tm;
function make(){g.innerHTML=knot(h,C);num.textContent=h;dg.innerHTML='';dots=[];for(var i=0;i<h;i++){var c=document.createElementNS('http://www.w3.org/2000/svg','g'),r=h>8?12:17;c.innerHTML='<circle r="'+r+'" fill="#12204a"/><circle r="'+(r-4)+'" fill="#fff"/><circle r="'+(r-9)+'" fill="'+C[i%4]+'"/>';dg.append(c);dots.push(c)}pos()}
function pos(){var k=K[h];dots.forEach(function(c,i){var s=i%4,dir=s%2?-1:1,t=i/h*T+dir*th,r=196+AM[h]*Math.sin(k*t+s*T/4);c.setAttribute('transform','translate('+(r*Math.cos(t-T/4)).toFixed(1)+' '+(r*Math.sin(t-T/4)).toFixed(1)+')')})}
make();H.querySelectorAll('[data-h]').forEach(function(b){b.addEventListener('click',function(){h=+b.dataset.h;H.querySelectorAll('[data-h]').forEach(function(z){z.setAttribute('aria-pressed',z===b)});make()})});
if(!QE.still){var last=0,on=false,loop=function(n){if(!on)return;requestAnimationFrame(loop);var dt=Math.min(.05,(n-last)/1000);last=n;th+=dt*(play?T/K[h]/2/1.05*.9:sp);pos()};if(window.IntersectionObserver)new IntersectionObserver(function(e){var v=e[e.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false}).observe(H)}
var J=[0,4,7,7,9,7,12,11,12,7,4,7,5,9,5,4,7,4,2,4,5,2,-1,-5,0,4,7,7,9,7,12,14,16,14,12,9,7,9,7,5,4,2,4,0,0,0,null,null],idx=0,at=0;
function pump(){var a=QE.sound();if(!a)return;while(at<a.currentTime+.35){var n=J[idx%J.length],b=idx%6;if(n!==null){var f=293.66*Math.pow(2,n/12);QE.hit(f*2,at,b%3===0?.24:.17,'triangle',b%3===0?.16:.10);QE.hit(f*2.004,at,.13,'sawtooth',.022)}if(b===0||b===3)QE.hit(b?92:78,at,.2,'drum',.42);else QE.hit(900,at,.03,'noise',.05);at+=.175;idx++}if(idx>=J.length*4)stop()}
function stop(){play=0;clearInterval(tm);tb.setAttribute('aria-pressed','false');tb.textContent=tb.dataset.a}
tb.addEventListener('click',function(){if(play){stop();return}var a=QE.sound();if(!a)return;play=1;idx=0;at=a.currentTime+.08;tb.setAttribute('aria-pressed','true');tb.textContent='Stop';pump();tm=setInterval(pump,120)});document.addEventListener('visibilitychange',function(){if(document.hidden&&play)stop()})})();