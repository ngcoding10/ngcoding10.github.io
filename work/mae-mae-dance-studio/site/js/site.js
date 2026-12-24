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
(function(){var H=document.querySelector('.si');if(!H)return;var PR=[["ribbon","Long silk, after the flying figures painted in the Dunhuang caves. The arm draws and the ribbon follows."],["fan","Open, shut, flutter. A dance fan has a skirt of silk past the ribs, so the edge keeps moving after your hand stops."],["hanky","An eight-sided handkerchief with a little weight at the rim, so it can spin flat on one finger."]],S=["#e8402a","#f6b53c"],A=["#14665c","#07302d"],q=function(s){return H.querySelector(s)},cv=q('canvas'),B=q('.si__b'),O=q('[data-o]'),m=0,W=0,HH=0,cx=0,cy=0,R=100,wide=false,ph=0,tr=[],px=null,py=0,seen=-9,now=0,hx=0,hy=0,spin=0,sv=1.5;
function rgb(h){return[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})}function mx(a,b,t){t=t<0?0:t>1?1:t;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}function cs(c,a){return'rgba('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+','+(a==null?1:a)+')'}
var F=rgb(S[0]),K=rgb(S[1]),WH=[255,246,224],DK=[58,6,16],DG=[110,58,4],N=250;
function place(w,h){W=w;HH=h;var a=H.getBoundingClientRect(),b=B.getBoundingClientRect();wide=a.width>=900;cx=b.left-a.left+b.width*.5;cy=b.top-a.top+b.height*(wide?.56:.5);R=wide?Math.min(b.width*.52,b.height*.56,300):Math.min(b.width*.5,b.height*.52);tr=[];ph=3.1;for(var i=0;i<N;i++)push(1/60)}
function idle(t){return[cx+R*(wide?.12:.1)+R*(.72*Math.sin(t*1.45)+.36*Math.sin(t*.58+1)),cy+R*(-.18+.58*Math.sin(t*2.9+.5)+.22*Math.cos(t*.8))]}
function push(dt){ph+=dt;var p=idle(ph),u=now-seen<1.6&&px!==null;if(u)p=[px,py];if(!tr.length||!isFinite(hx)){hx=p[0];hy=p[1]}var k=Math.min(1,dt*(u?14:30));hx+=(p[0]-hx)*k;hy+=(p[1]-hy)*k;var dr=dt*60;tr.forEach(function(o,i){var g=(tr.length-i)/N;o[0]+=dr*(-(wide?.78:.42)*R/300-.25*Math.sin(o[2]*3+ph*1.3)*R/300);o[1]+=dr*(.42*g+.18*Math.sin(o[2]*2.2-ph*1.7))*R/300*1.300});tr.push([hx,hy,ph]);while(tr.length>N)tr.shift()}
function ribbon(x){var n=tr.length,i,j,L=6,w0=R*.43,pts=[],E=[];if(n<8)return;
for(i=0;i<n;i++){var s=[0,0],c=0;for(j=-3;j<=3;j++){var o=tr[i+j];if(o){s[0]+=o[0];s[1]+=o[1];c++}}pts.push([s[0]/c,s[1]/c,tr[i][2]])}
for(i=0;i<n;i++){var a=pts[Math.max(0,i-2)],b=pts[Math.min(n-1,i+2)],tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1,u=i/(n-1),th=1.05+.75*Math.sin(pts[i][2]*1.05)+u*.5,dx=Math.cos(th),dy=Math.sin(th),f=(tx*dy-ty*dx)/l,w=w0*(.30+.70*Math.min(1,u*2.8))*(u>.94?1-(u-.94)*12:1);E.push([pts[i][0],pts[i][1],dx*w,dy*w,f,u])}
for(i=0;i<n-1;i++){var e=E[i],g=E[i+1],f2=(e[4]+g[4])/2,fr=f2>0,ab=Math.abs(f2);for(j=0;j<L;j++){var v0=j/L-.5,v1=(j+1.12)/L-.5,vm=(v0+v1)/2,bend=ab*1.05+vm*.55+.16*Math.sin(vm*11+e[5]*16),lit=.5+.5*Math.sin(bend*3.9-1.05),c2=fr?F:K,col=lit>.55?mx(c2,WH,(lit-.55)*1.25):mx(c2,fr?DK:DG,(.55-lit)*1.15);x.fillStyle=cs(col,.97);x.beginPath();x.moveTo(e[0]+e[2]*v0,e[1]+e[3]*v0);x.lineTo(g[0]+g[2]*v0,g[1]+g[3]*v0);x.lineTo(g[0]+g[2]*v1,g[1]+g[3]*v1);x.lineTo(e[0]+e[2]*v1,e[1]+e[3]*v1);x.fill()}
x.lineWidth=1.200;x.strokeStyle=cs(fr?mx(F,WH,.55):mx(K,WH,.6),.9);[-.5,.5].forEach(function(v){x.beginPath();x.moveTo(e[0]+e[2]*v,e[1]+e[3]*v);x.lineTo(g[0]+g[2]*v,g[1]+g[3]*v);x.stroke()})}
var z=E[n-1],an=Math.atan2(HH*1.1-z[1],R*.25);x.strokeStyle='#e9d3a1';x.lineWidth=Math.max(4,R*.022);x.lineCap='round';x.beginPath();x.moveTo(z[0],z[1]);x.lineTo(z[0]+Math.cos(an)*R*.42,z[1]+Math.sin(an)*R*.42);x.stroke();x.lineCap='butt'}
function fan(x){var op=QE.still?1:.62+.38*Math.sin(ph*.9),n=20,i;if(now-seen<1.6&&px!==null)op=Math.max(.12,Math.min(1,.5+(px-cx)/R*.55));var sp=2.62*op,r0=R*.36,r1=R*1.02,r2=R*1.34,ox=cx,oy=cy+R*.66,ti=(QE.still?-.08:.13*Math.sin(ph*.7)),a0=-Math.PI/2-sp/2+ti;function P(r,a){return[ox+Math.cos(a)*r,oy+Math.sin(a)*r]}
var M=88;for(i=0;i<M;i++){var u=i/M,a=a0+sp*u,b=a0+sp*(u+1.15/M),wv=function(z){return r2+R*.05*Math.sin(z*26+ph*2.1)+R*.035*Math.sin(z*11-ph*1.4)},l=.5+.5*Math.sin(u*26+ph*2.1+.8),p=P(r1*.97,a),p2=P(r1*.97,b),p3=P(wv(u+1.15/M),b),p4=P(wv(u),a),g=x.createLinearGradient(p[0],p[1],p4[0],p4[1]);g.addColorStop(0,cs(mx(F,l>.5?WH:DK,Math.abs(l-.5)*.5),1));g.addColorStop(.35,cs(mx(F,K,.55),.96));g.addColorStop(1,cs(mx(K,WH,.3+l*.4),.86));x.fillStyle=g;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(p2[0],p2[1]);x.lineTo(p3[0],p3[1]);x.lineTo(p4[0],p4[1]);x.fill()}
for(i=0;i<n*2;i++){var c=a0+sp*i/(n*2),e=a0+sp*(i+1.03)/(n*2),up=i%2;[[r0,r0*1.06,K],[r0*1.06,r1*.95,F],[r1*.95,r1,K]].forEach(function(z){var A1=P(z[0],c),A2=P(z[0],e),A3=P(z[1],e),A4=P(z[1],c);x.fillStyle=cs(up?mx(z[2],WH,.16):mx(z[2],DK,.24));x.beginPath();x.moveTo(A1[0],A1[1]);x.lineTo(A2[0],A2[1]);x.lineTo(A3[0],A3[1]);x.lineTo(A4[0],A4[1]);x.fill()})}
[[.2,.70,.17],[.5,.72,.21],[.8,.68,.15]].forEach(function(z){var q0=P(R*z[1],a0+sp*z[0]),s=R*z[2]*Math.min(1,.3+op*.8);for(var k=0;k<5;k++){var t=k/5*6.283+z[0]*4;x.fillStyle=cs(mx(K,WH,.55),.96);x.beginPath();x.ellipse(q0[0]+Math.cos(t)*s*.52,q0[1]+Math.sin(t)*s*.52,s*.5,s*.37,t,0,7);x.fill()}x.fillStyle=cs(mx(K,DG,.2));x.beginPath();x.arc(q0[0],q0[1],s*.24,0,7);x.fill();for(k=0;k<10;k++){t=k/10*6.283;x.strokeStyle='#b2401d';x.lineWidth=1.200;x.beginPath();x.moveTo(q0[0]+Math.cos(t)*s*.2,q0[1]+Math.sin(t)*s*.2);x.lineTo(q0[0]+Math.cos(t)*s*.5,q0[1]+Math.sin(t)*s*.5);x.stroke()}});
for(i=0;i<=n;i++){a=a0+sp*i/n;var e1=P(-R*.05,a),e2=P(r0*1.04,a);x.strokeStyle=i===0||i===n?'#4a1d10':'#e9d3a1';x.lineWidth=R*(i===0||i===n?.036:.02);x.beginPath();x.moveTo(e1[0],e1[1]);x.lineTo(e2[0],e2[1]);x.stroke()}x.fillStyle='#fff3cf';x.beginPath();x.arc(ox,oy,R*.028,0,7);x.fill()}
function hanky(x){var ti=.62+(QE.still?0:.10*Math.sin(ph*1.1)),lean=QE.still?-.25:-.25+.2*Math.sin(ph*.8),n=160,i,k,r=R*.98,ox=cx,oy=cy-R*.08;if(now-seen<1.6&&px!==null){lean=(px-cx)/R*.5;ti=Math.max(.3,Math.min(1,.65+(py-cy)/R*.4))}
function P(rr,a){var X=Math.cos(a)*rr,Y=Math.sin(a)*rr*ti;var dz=(rr/r)*(rr/r)*R*.16*(1+.5*Math.sin(a*8-spin*8))*1;return[ox+X*Math.cos(lean)-(Y+dz)*Math.sin(lean),oy+X*Math.sin(lean)+(Y+dz)*Math.cos(lean)]}
function oct(a){var s=Math.PI/4,b=((a%s)+s)%s-s/2;return Math.cos(s/2)/Math.cos(b)}
function ring(u,c,al){x.fillStyle=cs(c,al);x.beginPath();for(i=0;i<=n;i++){var a=i/n*6.2832,p=P(r*u*oct(a),a+spin);x[i?'lineTo':'moveTo'](p[0],p[1])}x.fill()}
ring(1,mx(K,WH,.1));ring(.95,mx(F,DK,.18));for(k=0;k<96;k++){var a=k/96*6.2832,b=(k+1.04)/96*6.2832,l=.5+.5*Math.sin(a*8+spin*.0+1)*.7+.3*Math.sin(a+spin+2.2),p=P(r*.94*oct(a),a+spin),p2=P(r*.94*oct(b),b+spin),o=P(0,0);var g=x.createLinearGradient(o[0],o[1],p[0],p[1]);g.addColorStop(0,cs(mx(F,WH,.05)));g.addColorStop(1,cs(l>.5?mx(F,WH,(l-.5)*.8):mx(F,DK,(.5-l)*.9)));x.fillStyle=g;x.beginPath();x.moveTo(o[0],o[1]);x.lineTo(p[0],p[1]);x.lineTo(p2[0],p2[1]);x.fill()}
function petal(r1,r2,w,c,al,off){for(var k=0;k<8;k++){var a=k/8*6.2832+off;x.fillStyle=cs(c,al);x.beginPath();for(var s=0;s<=20;s++){var t=s/20,rr=r1+(r2-r1)*(t<.5?t*2:2-t*2),sd=(t<.5?1:-1)*w*Math.sin((t<.5?t*2:2-t*2)*Math.PI),p=P(r*rr,a+spin+sd/Math.max(.12,rr));x[s?'lineTo':'moveTo'](p[0],p[1])}x.fill()}}
petal(.50,.86,.105,K,.95,0);petal(.54,.79,.06,F,1,0);petal(.10,.56,.12,mx(K,WH,.72),.97,Math.PI/8);petal(.14,.44,.06,mx(F,WH,.25),.9,Math.PI/8);ring(.13,mx(K,WH,.1));
for(k=0;k<64;k++){a=k/64*6.2832;p=P(r*.905*oct(a),a+spin);var tw=Math.pow(Math.max(0,Math.sin(a*5+spin*3)),4);x.fillStyle=cs(WH,.45+.55*tw);x.beginPath();x.arc(p[0],p[1],R*(.009+.011*tw),0,7);x.fill()}}
function draw(x,w,h,t,dt){now=performance.now()/1000;if(dt){if(PR[m][0]==='ribbon'){push(dt*.95)}else ph+=dt;spin+=dt*sv;sv+=(1.5-sv)*dt*.7}var g=x.createRadialGradient(cx,cy-R*.3,R*.1,cx,cy,Math.max(w,h)*.8);g.addColorStop(0,A[0]);g.addColorStop(1,A[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
({ribbon:ribbon,fan:fan,hanky:hanky})[PR[m][0]](x)}
var run=QE.run(cv,draw,{fps:60,size:place});function mv(e){var r=H.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;seen=performance.now()/1000}
H.addEventListener('pointermove',function(e){if(e.pointerType==='mouse'&&wide&&e.clientX-H.getBoundingClientRect().left<W*.42)return;if(e.pointerType!=='mouse'&&e.target!==cv)return;mv(e);if(QE.still)run.once()});cv.addEventListener('pointerdown',function(e){mv(e);sv=9});
function up(){H.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.m===m)});O.textContent=PR[m][1]}H.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){m=+b.dataset.m;sv=8;seen=-9;if(PR[m][0]==='ribbon'){tr=[];for(var i=0;i<N;i++)push(1/60)}up();run.once()})});up();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place(W,HH);run.once()})})();