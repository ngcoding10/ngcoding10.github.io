window.HOURS = [null,[["18:00","20:00"]],[["15:30","20:00"]],[["15:00","20:00"]],[["15:00","20:00"]],[["15:00","20:00"]],[["10:00","15:00"]]];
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
(function(){var X=[[1,"5:30","Ballet","",8,12,1],[1,"6:30","Musical theatre","",9,17,0],[2,"3:30","Tap and ballet","",6,7,0],[2,"3:30","Tap and hip hop","",8,12,1],[2,"4:30","Modern","",8,12,1],[2,"4:30","Tap and jazz","",12,17,0],[2,"5:30","Hip hop","",10,17,0],[2,"5:30","Irish step","",6,9,1],[2,"6:30","Modern","",11,17,0],[2,"6:30","Tap and jazz","",9,12,0],[2,"7:30","Tap and jazz","",18,18,1],[2,"7:30","Hip hop","",13,17,0],[3,"3:30","Tap and ballet","",3,5,1],[3,"3:30","Tap and ballet","",4,6,0],[3,"4:30","Tap and jazz","",6,8,0],[3,"4:30","Hip hop","",8,10,0],[3,"5:30","Ballet","",13,17,0],[3,"5:30","Tap and jazz","",8,11,0],[3,"6:30","Hip hop","",11,15,0],[3,"6:30","Ballet","",9,13,0],[3,"7:30","Ballet and pointe","",15,17,0],[3,"7:30","Tap and jazz","",11,17,0],[4,"3:30","Tap and ballet","",4,5,1],[4,"3:30","Tap and ballet","",4,6,0],[4,"4:30","Tap and ballet","",5,7,0],[4,"4:30","Hip hop","",5,9,0],[4,"5:30","Irish step","",7,10,0],[4,"5:30","Modern","",9,13,0],[4,"6:30","Irish step","",13,17,0],[4,"6:30","Hip hop","",13,14,0],[4,"7:30","Tap and jazz","",13,17,0],[4,"7:30","Tap and jazz","",11,17,0],[5,"3:30","Tap and ballet","",5,7,0],[5,"4:30","Irish step","",8,11,0],[5,"4:30","Hip hop","",8,10,0],[5,"5:30","Ballet","",10,14,0],[5,"5:30","Irish step","",11,17,0],[5,"6:30","Hip hop","",14,17,0],[5,"6:30","Tap and jazz","",10,17,0],[5,"7:30","Tap and jazz","",13,17,0],[5,"7:30","Tap and jazz","",13,17,0],[6,"10:30","Tap and ballet","",3,5,1],[6,"10:30","Tap and ballet","",6,9,1],[6,"11:30","Tap and ballet","",4,6,0],[6,"11:30","Hip hop","",6,9,1],[6,"12:30","Tap and jazz","",8,11,0],[6,"12:30","Tap and jazz","",9,11,0],[6,"1:30","Hip hop","",8,11,0],[6,"1:30","Tap and ballet","",5,7,0],[6,"2:30","Tap and jazz","",6,8,0],[6,"3:30","Tap and ballet","",3,5,1]],N=["Tap and ballet","Tap and jazz","Tap and hip hop","Hip hop","Irish step","Ballet","Ballet and pointe","Modern","Musical theatre"],SH={"ballet":3,"tap":3,"sneaker":5,"jazz":6,"irish":6,"pointe":11},Y=[742,742,742,394,366,338,314,291,267,249,230,211,187,164,150,139,129,122,108],DN=['','Mon','Tue','Wed','Thu','Fri','Sat','Sun'],A=6,q=function(s){return document.querySelector(s)},L=q('[data-al]'),T=q('[data-at]'),B=q('[data-block]'),svg=q('.df__a svg');if(!L)return;
var AG=[3,4,5,6,7,8,9,10,11,12,13,14,15,18];
function J(a){var o=[],m={};a.forEach(function(x){if(m[x[0]])m[x[0]].push(x[1]);else o.push([x[0],m[x[0]]=[x[1]]])});return o.map(function(x){return x[0]+' '+x[1].join(' and ')}).join(', ')}
function up(){T.textContent=A===18?'Grown-ups':A===15?'Age 15 to 17':'Age '+A;B.style.transform='translateY('+Y[A]+'px)';L.textContent='';var any=0;N.forEach(function(n){var a=[],b=[];X.forEach(function(c){if(c[2]===n&&c[4]<=A&&c[5]>=A)(c[6]?a:b).push([DN[c[0]],c[1]])});if(!a.length&&!b.length)return;any++;var li=document.createElement('li'),h=document.createElement('b'),s=document.createElement('span');h.textContent=n;if(a.length){var i=document.createElement('i');i.textContent=(A===18?'Class: ':'Beginner: ')+J(a);s.append(i)}if(b.length){if(a.length)s.append(document.createElement('br'));s.append('Returning: '+J(b))}li.append(h,s);L.append(li)});
Object.keys(SH).forEach(function(k){var no=A<SH[k];document.querySelectorAll('[data-shoe="'+k+'"],[data-nm="'+k+'"]').forEach(function(e){e.classList.toggle('no',no)})})}
function step(v){var i=AG.indexOf(A)+v;if(i>=0&&i<AG.length){A=AG[i];up()}}
q('[data-dn]').addEventListener('click',function(){step(-1)});q('[data-up]').addEventListener('click',function(){step(1)});
var dr=0;function mv(e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var s=p.matrixTransform(svg.getScreenCTM().inverse()),b=1e9,g=A;AG.forEach(function(a){var z=Math.abs(Y[a]-s.y);if(z<b){b=z;g=a}});if(g!==A){A=g;up()}return s}
svg.addEventListener('pointerdown',function(e){var p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;var s=p.matrixTransform(svg.getScreenCTM().inverse());if(s.x<385||s.x>665)return;dr=1;e.preventDefault();try{svg.setPointerCapture(e.pointerId)}catch(x){}mv(e)});svg.addEventListener('pointermove',function(e){if(dr)mv(e)});['pointerup','pointercancel'].forEach(function(n){svg.addEventListener(n,function(){dr=0})});up()})();
(function(){var e=document.querySelector('[data-open-status]');if(!e)return;var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),m=n.getMonth(),t='';
if(n>=new Date(2026,11,21)&&n<new Date(2027,0,4))t='Holiday recess, back Monday, January 4';else if(m===6||m===7)t='Closed for the summer, back in September';
if(t){e.setAttribute('data-open-status','closed');e.querySelector('[data-open-text]').textContent=t;e.removeAttribute('data-open-status')}})();