window.HOURS = [[["10:00","15:00"]],[["16:00","20:00"]],[["17:00","20:00"]],[["16:00","21:00"]],[["17:00","21:00"]],[["16:00","21:00"]],[["10:00","18:00"]]];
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
(function(){var H=document.querySelector('.rg');if(!H)return;var X=[["Jazz","#ff4d2e","kicks, turns and big shapes, in red."],["Tap","#ffb020","warm and bright, so you can see the feet that make the noise."],["Ballet","#ff5fa8","the technique under everything else, in pink of course."],["Lyrical","#a45bff","ballet and jazz, slowed down to follow the words of a song."],["Contemporary","#3f6bff","off balance, on the floor, and in blue."],["Hip hop","#22d07a","loud, low and green."],["Acro","#1cc8ff","walkovers and handstands. Keep the light on so nobody lands in the dark."]],LT="TKO",V=[85,30,95,20,70,15,60],U=V.map(function(){return 0}),q=function(s){return H.querySelector(s)},cv=q('canvas'),B=q('.rg__b'),O=q('[data-o]'),W=0,HH=0,lay=[],base,front,foc=-1,DP=1;
function rgb(h){return[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})}function ca(c,a){return'rgba('+c.join()+','+a+')'}
function mk(){var c=document.createElement('canvas');c.width=Math.round(W*DP);c.height=Math.round(HH*DP);var x=c.getContext('2d');x.scale(DP,DP);return[c,x]}
function place(w,h){W=w;HH=h;DP=Math.min(1.500,window.devicePixelRatio||1);var a=H.getBoundingClientRect(),b=B.getBoundingClientRect(),bx=b.left-a.left,by=b.top-a.top,wide=a.width>=900,n=X.length,TY=wide?26:by+8,cx=bx+b.width/2,base_=by+b.height*(wide?.80:.76),fl=base_-(wide?26:15),size,i;
var m=document.createElement('canvas').getContext('2d');m.font='700 100px "Big Shoulders Display",Impact,sans-serif';var mw=m.measureText(LT).width;size=Math.min((b.width*(wide?.80:.76))/mw*100,(base_-TY)*(wide?.92:.94)/.74);var tw=mw*size/100,F='700 '+size+'px "Big Shoulders Display",Impact,sans-serif',cap=size*.735;if(!(cap>8))return;
function word(x,dx,dy){x.font=F;x.textAlign='center';x.textBaseline='alphabetic';x.fillText(LT,cx+(dx||0),base_+(dy||0))}
var z=mk();base=z[0];var x=z[1],g=x.createLinearGradient(0,0,0,fl);g.addColorStop(0,'#070a1a');g.addColorStop(1,'#10152f');x.fillStyle=g;x.fillRect(0,0,W,HH);g=x.createLinearGradient(0,fl,0,HH);g.addColorStop(0,'#0c1024');g.addColorStop(1,'#05070f');x.fillStyle=g;x.fillRect(0,fl,W,HH-fl);x.fillStyle='#1d2340';for(var e=6;e>0;e--){x.fillStyle=e>1?'#141a35':'#232a4c';word(x,e*size*.008,-e*size*.004)}
lay=X.map(function(l,k){var z=mk(),x=z[1],c=rgb(l[1]),lx=bx+b.width*((k+.5)/n*(wide?1.0:.94)+(wide?0:.03)),tg=cx+tw*(((n-1-k)+.5)/n-.5)*1.02,pr=tw*.30+20,i,r;x.globalCompositeOperation='lighter';
g=x.createRadialGradient(tg,fl-cap*.45,4,tg,fl-cap*.45,cap*1.02);g.addColorStop(0,ca(c,.62));g.addColorStop(.45,ca(c,.26));g.addColorStop(1,ca(c,0));x.fillStyle=g;x.fillRect(0,0,W,fl);
x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.8)';word(x,(cx-lx)*.05,-size*.012);x.globalCompositeOperation='lighter';
x.save();x.beginPath();x.rect(0,fl,W,HH-fl);x.clip();x.save();x.translate(tg+(tg-lx)*.16,base_+size*.05);x.scale(1,.30);g=x.createRadialGradient(0,0,4,0,0,pr*1.9);g.addColorStop(0,ca(c,.95));g.addColorStop(.5,ca(c,.5));g.addColorStop(1,ca(c,0));x.fillStyle=g;x.fillRect(-pr*2,-pr*2,pr*4,pr*4);x.restore();
x.globalCompositeOperation='destination-out';x.save();var sk=(cx-lx)/(cap*1.9);x.transform(1,0,-sk*-1*-1,-.42,0,base_);x.fillStyle='rgba(0,0,0,.88)';x.font=F;x.textAlign='center';x.fillText(LT,cx,0);x.restore();x.restore();
var t2=mk(),y=t2[1];y.fillStyle='#000';word(y);y.globalCompositeOperation='source-in';g=y.createRadialGradient(tg,base_-cap*.55,4,tg,base_-cap*.5,tw*.42);g.addColorStop(0,ca(c,1));g.addColorStop(.42,ca(c,.68));g.addColorStop(1,ca(c,.05));y.fillStyle=g;y.fillRect(0,0,W,HH);x.globalCompositeOperation='lighter';x.setTransform(1,0,0,1,0,0);x.drawImage(t2[0],0,0);x.setTransform(DP,0,0,DP,0,0);
var a1=Math.atan2(base_-TY,tg-lx),ln=Math.hypot(base_-TY,tg-lx),nx=Math.cos(a1+Math.PI/2),ny=Math.sin(a1+Math.PI/2),s0=7,s1=pr*.82;[1,.62,.3].forEach(function(s,i){g=x.createLinearGradient(lx,TY,tg,base_);g.addColorStop(0,ca(c,[.34,.3,.4][i]));g.addColorStop(.5,ca(c,[.10,.09,.10][i]));g.addColorStop(1,ca(c,0));x.fillStyle=g;x.beginPath();x.moveTo(lx+nx*s0*s,TY+ny*s0*s);x.lineTo(tg+nx*s1*s,base_+ny*s1*s);x.lineTo(tg-nx*s1*s,base_-ny*s1*s);x.lineTo(lx-nx*s0*s,TY-ny*s0*s);x.fill()});
g=x.createRadialGradient(lx,TY,0,lx,TY,34);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.2,ca(c,.9));g.addColorStop(1,ca(c,0));x.fillStyle=g;x.beginPath();x.arc(lx,TY,34,0,7);x.fill();return z[0]});
z=mk();front=z[0];x=z[1];for(i=0;i<W/22;i++){x.fillStyle='rgba(3,5,14,'+(.10+.13*((i*7)%5)/5)+')';if(!wide||i*22>bx-60){x.fillRect(i*22+((i*13)%7),0,9,fl)}}x.globalCompositeOperation='destination-out';x.fillStyle='#000';for(i=6;i>=0;i--)word(x,i*size*.008,-i*size*.004);x.globalCompositeOperation='source-over';x.strokeStyle='#39416b';x.lineWidth=wide?5:4;x.beginPath();x.moveTo(wide?bx-30:0,TY-14);x.lineTo(W,TY-14);x.stroke();for(i=0;i<n;i++){var lx=bx+b.width*((i+.5)/n*(wide?1:.94)+(wide?0:.03)),tg=cx+tw*(((n-1-i)+.5)/n-.5);x.save();x.translate(lx,TY-9);x.rotate(Math.atan2(base_-TY,tg-lx)-Math.PI/2);x.fillStyle='#2b3258';x.fillRect(-9,-13,18,17);x.fillStyle='#454e80';x.fillRect(-9,-13,5,17);x.fillStyle='#1a1f3c';x.fillRect(-11,3,22,4);x.restore()}
if(wide){g=x.createLinearGradient(0,0,bx+90,0);g.addColorStop(0,'rgba(7,10,26,.95)');g.addColorStop(.72,'rgba(7,10,26,.55)');g.addColorStop(1,'rgba(7,10,26,0)');x.fillStyle=g;x.fillRect(0,0,bx+90,HH)}}
var settle=0;function draw(x,w,h,t,dt){if(!base)return;if(dt){var mv=0;V.forEach(function(v,i){var wait=t<i*.16?0:v,df=wait-U[i];if(Math.abs(df)>.3){U[i]+=df*Math.min(1,dt*7);mv=1}else U[i]=wait});if(!mv&&settle&&t>2)return;settle=!mv}else if(QE.still)U=V.slice();
x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(base,0,0,w,h);x.globalCompositeOperation='lighter';var sum=U.reduce(function(a,b){return a+b},0)/100,k=1/Math.max(1,Math.pow(sum/2.3,.62));lay.forEach(function(l,i){if(U[i]>.4){x.globalAlpha=U[i]/100*k;x.drawImage(l,0,0,w,h)}});x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(front,0,0,w,h)}
var run=QE.run(cv,draw,{fps:50,size:place}),TR=H.querySelectorAll('[data-t]'),BT=H.querySelectorAll('[data-b]');
function ui(){settle=0;TR.forEach(function(t,i){t.style.setProperty('--l',V[i]/100);t.style.setProperty('--v',V[i]+'%');t.setAttribute('aria-valuenow',Math.round(V[i]))});BT.forEach(function(b,i){b.setAttribute('aria-pressed',i===foc)});O.textContent=foc<0?"One light for every style. Push a fader, or tap a name to see it alone.":X[foc][0]+': '+X[foc][2];if(QE.still)run.once()}
TR.forEach(function(t,i){var dr=0;function set(e){var r=t.getBoundingClientRect();V[i]=Math.max(0,Math.min(100,(r.bottom-10-e.clientY)/(r.height-20)*100));foc=i;ui()}t.addEventListener('pointerdown',function(e){dr=1;e.preventDefault();t.focus({preventScroll:true});try{t.setPointerCapture(e.pointerId)}catch(z){}set(e)});t.addEventListener('pointermove',function(e){if(dr)set(e)});['pointerup','pointercancel'].forEach(function(n){t.addEventListener(n,function(){dr=0})});t.addEventListener('keydown',function(e){var s={ArrowUp:10,ArrowRight:10,ArrowDown:-10,ArrowLeft:-10}[e.key];if(s){e.preventDefault();V[i]=Math.max(0,Math.min(100,V[i]+s));foc=i;ui()}})});
BT.forEach(function(b,i){b.addEventListener('click',function(){foc=i;V=V.map(function(v,j){return j===i?100:0});ui()})});q('[data-all]').addEventListener('click',function(){foc=-1;V=V.map(function(){return 90});ui()});q('[data-off]').addEventListener('click',function(){foc=-1;V=V.map(function(){return 0});ui();O.textContent="Blackout. Places, please."});ui();
if(document.fonts&&document.fonts.load)document.fonts.load('700 100px "Big Shoulders Display"').then(function(){settle=0;place(W||H.clientWidth,HH||H.clientHeight);run.once()})})();