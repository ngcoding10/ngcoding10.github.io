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
(function(){var H=document.querySelector('.bh');if(!H)return;var q=function(s){return H.querySelector(s)},cv=q('canvas'),B=q('.hb'),I=q('input'),P=q('[data-say]'),SAY=["Formal is the training: placement, discipline, the same plié done properly every time.","In between is class. The studio’s whole idea is to keep both.","Wild is what you already had when you came up the stairs."],x,W=0,HH=0,cx,cy,U,pr=1,seed;
function R(){seed=(seed*16807)%2147483647;return seed/2147483647}function hash(a,b){var s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)}function noise(t,i){var a=Math.floor(t),f=t-a;f=f*f*(3-2*f);return hash(a,i)*(1-f)+hash(a+1,i)*f}
function heart(t){var s=Math.sin(t);return[16*s*s*s,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]}
// the line: starts above the dip, runs down the right side, round the point, up the left side and out over the top
function pts(w){var n=420,a=[],e=w*.30,i;for(i=0;i<=n;i++){var u=i/n,t=-.34*w+u*(6.2832+.92*w),p=heart(t),j=w*w*1.500;if(t<0){p=[p[0]-(-t)*9*1.2,p[1]-(-t)*17]}if(t>6.2832){var o=t-6.2832;var q0=heart(6.2832),Z=40,lx=0,ly=0;for(var m=0;m<Z;m++){var s1=o*(m+.5)/Z,hd=-.12-s1*2.75;lx+=Math.cos(hd)*o/Z*44;ly+=Math.sin(hd)*o/Z*44}p=[q0[0]+lx,q0[1]+ly]}
var wob=[Math.sin(t*2.1+1)*j*.72+Math.sin(t*5.3)*j*.22,Math.cos(t*1.7+.4)*j*.7+Math.sin(t*4.1+2)*j*.24];var sk=w*.10;a.push([p[0]+wob[0]+p[1]*-sk,p[1]*(1-.035*w)+wob[1],u,t])}
return a.map(function(p){return[cx+p[0]*U,cy+(p[1]+1.2)*U,p[2],p[3]]})}
function draw(c,ww,hh,t,dt){W=ww;HH=hh;var w=+I.value/100,k=Math.pow(w,1.25);if(dt&&pr<1){pr=Math.min(1,pr+dt/1.15)}c.clearRect(0,0,W,HH);seed=77;var a=pts(k),n=a.length,end=Math.max(2,Math.floor(n*pr)),i,b;
if(k>.02){c.save();c.globalAlpha=Math.min(1,k*1.1)*.9;var g=c.createRadialGradient(cx-U*3,cy-U*2,U*2,cx,cy,U*20);g.addColorStop(0,'#c98a7870');g.addColorStop(.75,'#c98a7838');g.addColorStop(1,'#c98a7812');c.fillStyle=g;for(var z=0;z<3;z++){c.beginPath();for(i=0;i<=90;i++){var t2=i/90*6.2832,p=heart(t2),q2=1.0+.05*z+.07*noise(t2*2.2+z*9,z)*2-.06;var X=cx+(p[0]*q2+1.300-z*.5)*U,Y=cy+(p[1]*q2+1.9)*U;c[i?'lineTo':'moveTo'](X,Y)}c.closePath();c.fill()}c.restore()}
var nx=[],ny=[],wd=[];for(i=0;i<n;i++){var p0=a[Math.max(0,i-2)],p1=a[Math.min(n-1,i+2)],dx=p1[0]-p0[0],dy=p1[1]-p0[1],l=Math.hypot(dx,dy)||1;nx.push(-dy/l);ny.push(dx/l);var u=a[i][2],an=Math.atan2(dy,dx),pen=.62+.38*Math.abs(Math.sin(an-.75)),ta=Math.min(1,u*16+.25)*Math.min(1,(1-u)*4.2+.24);wd.push(1.500+k*U*2.9*pen*ta*(1+.24*Math.sin(u*17+1)))}
c.lineCap='round';c.lineJoin='round';
if(k<.98){c.globalAlpha=1-Math.pow(k,3)*.95;c.strokeStyle='#171213';c.lineWidth=Math.max(2.2,U*.17)*(1+k);c.beginPath();for(i=0;i<end;i++)c[i?'lineTo':'moveTo'](a[i][0],a[i][1]);c.stroke();c.globalAlpha=1}
if(k>.01){var m=Math.round(26+k*62);for(b=0;b<m;b++){var o=(b+.5)/m*2-1,ed=Math.abs(o),load=.28+hash(b,3)*.75,on=false;c.strokeStyle='#171213';c.globalAlpha=.80+.2*hash(b,8);c.lineWidth=Math.max(1,U*k*2.9*2/m*(1.05+hash(b,5)*.95));c.beginPath();for(i=0;i<end;i++){var uu=a[i][2],dry=Math.max(0,uu*1.250-load)*1.15*k+ed*ed*ed*.34*k-(uu<.05?.4:0),v=noise(uu*34+b*7.3,b)*.55+noise(uu*150,b+90)*.45;if(v>dry*.92){var jx=(noise(uu*11,b)-.5)*U*.34*k,X2=a[i][0]+nx[i]*(o*wd[i]*.5+jx),Y2=a[i][1]+ny[i]*(o*wd[i]*.5+jx);c[on?'lineTo':'moveTo'](X2,Y2);on=true}else on=false}c.stroke()}c.globalAlpha=1}
if(k>.25&&pr>.55){c.fillStyle='#171213';var dn=Math.floor((k-.25)*74);for(i=0;i<dn;i++){var at=a[Math.floor(R()*(end-1))],ds=(R()*R())*U*9+U*1.200,sg=R()>.35?1:-1,ag=R()*.9-.45,id=Math.floor(R()*(end-1)),ox=nx[id],oy=ny[id],r=Math.pow(R(),3)*U*.62+U*.05;var X3=a[id][0]+(ox*Math.cos(ag)-oy*Math.sin(ag))*ds*sg,Y3=a[id][1]+(oy*Math.cos(ag)+ox*Math.sin(ag))*ds*sg;if(W<900&&(Y3<cy-U*17||X3>W-8||X3<8))continue;c.save();c.translate(X3,Y3);c.rotate(Math.atan2(oy,ox)+ag);c.beginPath();c.ellipse(0,0,r*(1+R()*.9),r,0,0,7);c.fill();c.restore()}}}
function place(){var a=H.getBoundingClientRect(),b=B.getBoundingClientRect();cx=b.left-a.left+b.width*(a.width>=900?.53:.5);cy=b.top-a.top+b.height/2;U=Math.min(b.width/41,b.height/35)}
if(!QE.still)pr=.02;function say(){var v=+I.value;P.textContent=SAY[v<30?0:v<74?1:2]}say();var run=QE.run(cv,function(c,w,h,t,dt){if(dt&&pr>=1)return;draw(c,w,h,t,dt)},{size:place});I.addEventListener('input',function(){pr=1;say();draw(cv.getContext('2d'),W||H.clientWidth,HH||H.clientHeight,0,0)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place();run.once(0)})})();