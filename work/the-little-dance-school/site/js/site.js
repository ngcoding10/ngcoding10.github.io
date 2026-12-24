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
(function(){var H=document.querySelector('.pp');if(!H)return;var still=QE.still,sc=[].slice.call(H.querySelectorAll('[data-sc]')),leaf=H.querySelector('[data-leaf]'),cur=0,busy=0,raf=0,age=-1;
function K(i){return[].slice.call(sc[i].querySelectorAll('[data-k]'))}function back(t){var c=1.9;t-=1;return 1+(c+1)*t*t*t+c*t*t}function cl(t){return t<0?0:t>1?1:t}
function set(i,j,k){var e=K(i)[j];e.setAttribute('transform','scale(1 '+Math.max(.001,k).toFixed(4)+')');e.setAttribute('visibility',k<.02?'hidden':'visible');e.previousElementSibling.setAttribute('opacity',(.22*Math.min(1,k)).toFixed(3))}
function up(i,t){for(var j=0;j<3;j++)set(i,j,back(cl((t-j*.17)/.66)))}function down(i,t){for(var j=0;j<3;j++){var u=cl((t-(2-j)*.12)/.76);set(i,j,1-u*u)}}
function turn(f,dir){if(f<=0||f>=1){leaf.setAttribute('d','');return}var a=(dir>0?f:1-f)*Math.PI,c=Math.cos(a),s=Math.sin(a),b=Math.sin(a)*26,nx=500+470*c,ny=676-8*Math.abs(c)-300*s,fx=500+372*c,fy=426-4*Math.abs(c)-235*s;leaf.setAttribute('d','M500 684Q'+(500+240*c-b*c).toFixed(1)+' '+(668-170*s-b).toFixed(1)+' '+nx.toFixed(1)+' '+ny.toFixed(1)+'L'+fx.toFixed(1)+' '+fy.toFixed(1)+'Q'+(500+186*c-b*c).toFixed(1)+' '+(414-134*s-b).toFixed(1)+' 500 428Z');var l=Math.round(255-34*s-(c<0?8:0));leaf.setAttribute('fill','rgb('+l+','+(l-8)+','+(l-30)+')')}
function show(i){sc.forEach(function(g,j){g.setAttribute('display',i===j?'inline':'none')})}
function open(i){if(still){show(i);cur=i;return}var from=cur,dir=i>from?1:-1,t0=performance.now(),D=1500,sw=false;cur=i;cancelAnimationFrame(raf);sc.forEach(function(g,j){if(j!==from)for(var q=0;q<3;q++)set(j,q,0)});show(from);(function f(n){var t=(n-t0)/D;if(t<.3)down(from,t/.3);turn((t-.26)/.34,dir);if(t>=.43&&!sw){sw=true;for(var q=0;q<3;q++)set(i,q,0);show(i)}if(t>.52)up(i,(t-.52)/.48);if(t<1)raf=requestAnimationFrame(f);else{turn(1);up(i,1)}})(t0)}
var S=document.querySelectorAll('[data-sp]'),C=document.querySelectorAll('[data-cl]'),G=document.querySelectorAll('[data-a]'),T=document.querySelector('[data-pt]');
function pick(){C.forEach(function(c){c.hidden=+c.dataset.cl!==cur;c.querySelectorAll('section').forEach(function(s){var n=0;s.querySelectorAll('li').forEach(function(l){var ok=age<0||+l.dataset.ag===age;l.hidden=!ok;if(ok)n++});if(n)s.removeAttribute('data-none');else s.setAttribute('data-none','')})});S.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.sp===cur)});G.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.a===age)});T.textContent='Classes in '+S[cur].textContent}
S.forEach(function(b){b.addEventListener('click',function(){var i=+b.dataset.sp;if(i===cur)return;open(i);pick()})});G.forEach(function(b){b.addEventListener('click',function(){var a=+b.dataset.a;age=age===a?-1:a;pick()})});pick();
if(!still){up(0,0);var t1=performance.now()+350;(function f(n){var t=(n-t1)/900;if(cur!==0)return;up(0,cl(t));if(t<1)raf=requestAnimationFrame(f)})(t1)}})();
(function(){var n=new Date(new Date().toLocaleString('en-US',{timeZone:'America/New_York'})),z=function(v){return(v<10?'0':'')+v},t=n.getFullYear()+'-'+z(n.getMonth()+1)+'-'+z(n.getDate());document.querySelectorAll('.dt').forEach(function(u){var done=false;u.querySelectorAll('li').forEach(function(l){if(l.dataset.till<t){l.classList.add('past');return}if(done)return;done=true;var e=document.createElement('em');e.textContent=l.dataset.from<=t?'Now':'Next';l.append(e)})})})();