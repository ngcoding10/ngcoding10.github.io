window.HOURS = [null,[["16:00","22:00"]],[["16:00","22:00"]],[["16:00","22:00"]],[["16:00","22:00"]],[["16:00","22:00"]],null];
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
(function(){var H=document.querySelector('.sk');if(!H)return;var X=[{"g":1,"n":"Cha cha","s":"4/4","b":120,"c":[["2",1,0.12],["3",1,-0.12],["4",0.5,0.1],["and",0.5,-0.08],["1",1,0.12]],"d":"Two, three, four and one. The hips do the counting."},{"g":1,"n":"Samba","s":"2/4","b":100,"c":[["1",0.75,0.16],["a",0.25,-0.06],["2",1,-0.15]],"d":"One, a, two. A small bounce that never leaves."},{"g":1,"n":"Rumba","s":"4/4","b":100,"c":[["2",1,0.1],["3",1,-0.1],["4",1,0.22],["1",1,0.02]],"d":"Two, three, four, and wait. The slowest of the five."},{"g":0,"n":"Paso","s":"2/4","b":120,"c":[["1",1,0.08],["2",1,0.08],["1",1,0.08],["2",1,0.26]],"d":"Paso doble is a march, and the skirt stands in for the cape."},{"g":1,"n":"Jive","s":"4/4","b":172,"c":[["1",1,0.12],["2",1,-0.12],["3",0.75,0.14],["a",0.25,0.05],["4",1,-0.16]],"d":"Rock step and two quick chassés. The last dance, when everyone is tired."},{"g":0,"n":"Waltz","s":"3/4","b":88,"c":[["1",1,0.19],["2",1,0.1],["3",1,0.07]],"d":"One, two, three, and the hem is still turning when you close your feet."},{"g":0,"n":"Tango","s":"2/4","b":128,"c":[["slow",2,0.02],["slow",2,0.02],["quick",1,0.16],["quick",1,0.16],["slow",2,0.02]],"d":"Slow, slow, quick, quick, slow. Sharp stops, so the skirt swings past you."},{"g":0,"n":"Viennese","s":"3/4","b":176,"c":[["1",1,0.18],["2",1,0.16],["3",1,0.16]],"d":"The waltz at double speed, turning the whole way around the room."},{"g":0,"n":"Foxtrot","s":"4/4","b":116,"c":[["slow",2,0.07],["quick",1,0.08],["quick",1,0.06]],"d":"Slow, quick, quick. Long steps that never quite stop."},{"g":0,"n":"Quickstep","s":"4/4","b":200,"c":[["slow",2,0.12],["quick",1,0.12],["quick",1,0.12],["slow",2,0.1]],"d":"Slow, quick, quick, slow, with hops and runs in between."}],G=["#ff5a55","#d3121f","#5c0410"],F=["#e01b24","#ff7a3d","#8f0a18"],q=function(s){return H.querySelector(s)},cv=q('canvas'),B=q('.sk__b'),k=3,cx=0,cy=0,R=200,rot=.3,goal=.3,vel=0,lag=.5,open=.35,beat=0,left=0,lab='',S=[],V=[],sd=11;
function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}for(var i=0;i<290;i++)S.push([i/290*6.2832+rnd()*.03,.72+rnd()*.28,rnd(),rnd()*.5+.5,rnd()]);for(i=0;i<150;i++)V.push([rnd()*6.2832,Math.sqrt(rnd())*.72+.24,rnd()*6.28]);
function hx(h){return[1,3,5].map(function(i){return parseInt(h.slice(i,i+2),16)})}var g0=hx(G[0]),g1=hx(G[1]),g2=hx(G[2]);function mix(a,b,t){return[0,1,2].map(function(i){return a[i]+(b[i]-a[i])*t})}function css(c,a){return a==null?'rgb('+c.map(Math.round).join()+')':'rgba('+c.map(Math.round).join()+','+a+')'}
function place(){var a=H.getBoundingClientRect(),b=B.getBoundingClientRect(),wide=a.width>=900;cx=b.left-a.left+b.width*(wide&&"floor"==='floor'?.56:.5);cy=b.top-a.top+b.height/2;R=wide?Math.min(b.width*.56,b.height*.5,390):Math.min(b.width*.47,b.height*.485)}
var M=12;
function hem(a){return 1+.078*Math.sin(a*M+.6)*(1.25-open)+.02*Math.sin(a*M*2+1.900)+.016*Math.sin(a*3+2)}
function gown(x){var n=312,bd=7,rr=R*(.80+.2*open),i,j,W0=.155;
x.save();x.fillStyle='rgba(60,30,20,.2)';x.beginPath();for(i=0;i<=n;i++){var a=i/n*6.2832,r=rr*hem(a-rot)*1.015;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*r+R*.045,cy+Math.sin(a)*r+R*.075)}x.fill();x.restore();
x.fillStyle=css(mix(g0,[255,235,225],.55));x.beginPath();for(i=0;i<=n;i++){a=i/n*6.2832;r=rr*(hem(a-rot+.12)*.5+.5)*1.012;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*r,cy+Math.sin(a)*r)}x.fill();
x.fillStyle=css(g1);x.beginPath();x.arc(cx,cy,rr*.9,0,7);x.fill();
for(i=0;i<n;i++){var th=i/n*6.2832,t2=(i+1.25)/n*6.2832,h1=hem(th),h2=hem(t2);for(j=0;j<bd;j++){var u=W0+(1-W0)*j/bd,v=W0+(1-W0)*(j+1.06)/bd;if(v>1)v=1;var q1=Math.pow(u,1.6)*lag,q2=Math.pow(v,1.6)*lag,mu=(u+v)/2,amp=(1.15-open*.75)*(.42+mu*.58),sl=Math.cos(th*M+.6)*amp+.42*Math.cos(th*M*2+1.900)*amp*mu,an=th+rot-(q1+q2)/2,li=Math.sin(an+2.300)*.5,s=.5+sl*.44*(.55+li*.9)+.1*li+.12*Math.pow(mu,2)-.16*(1-mu);
var c=s>.5?mix(g1,g0,Math.min(1,(s-.5)*1.900)):mix(g1,g2,Math.min(1,(.5-s)*1.900));x.fillStyle=css(c);var e1=j===bd-1?h1:1,e2=j===bd-1?h2:1,R1=rr*u*(1),R2=rr*v;x.beginPath();x.moveTo(cx+Math.cos(th+rot-q1)*R1,cy+Math.sin(th+rot-q1)*R1);x.lineTo(cx+Math.cos(t2+rot-q1)*R1,cy+Math.sin(t2+rot-q1)*R1);x.lineTo(cx+Math.cos(t2+rot-q2)*R2*e2,cy+Math.sin(t2+rot-q2)*R2*e2);x.lineTo(cx+Math.cos(th+rot-q2)*R2*e1,cy+Math.sin(th+rot-q2)*R2*e1);x.fill()}}
[[.5,.05],[.76,.062]].forEach(function(z){var e=function(o){x.beginPath();for(var i=0;i<=n;i++){var a=i/n*6.2832,r=rr*z[0]*(1+z[1]*(1.3-open)*Math.sin(a*M+.6+z[0]*9)+.012*Math.sin(a*M*3))+o,b=a+rot-Math.pow(z[0],1.6)*lag;x[i?'lineTo':'moveTo'](cx+Math.cos(b)*r+(o?R*.012:0),cy+Math.sin(b)*r+(o?R*.02:0))}};x.strokeStyle=css(g2,.13);for(var q=1;q<4;q++){e(R*.016*q);x.lineWidth=R*.034;x.stroke()}e(0);x.strokeStyle=css(mix(g0,[255,235,225],.5));x.lineWidth=Math.max(1.2,R*.0075);x.stroke()});
x.strokeStyle=css(mix(g0,[255,240,230],.65));x.lineWidth=Math.max(1.5,R*.0095);x.beginPath();for(i=0;i<=n;i++){a=i/n*6.2832;r=rr*hem(a)*.988;x[i?'lineTo':'moveTo'](cx+Math.cos(a+rot-lag)*r,cy+Math.sin(a+rot-lag)*r)}x.stroke();
V.forEach(function(s){var a=s[0]+rot-Math.pow(s[1],1.6)*lag,f=Math.pow(Math.max(0,Math.cos(a*3+s[2]+rot*2)),10),z=R*.012*(.6+f);x.fillStyle='rgba(255,244,236,'+(.18+.82*f).toFixed(2)+')';x.beginPath();x.arc(cx+Math.cos(a)*rr*s[1],cy+Math.sin(a)*rr*s[1],z*.55,0,7);x.fill()})}
function fringe(x){var rr=R*(.7+.32*open),rows=[[.44,1,F[2]],[.3,.84,F[0]],[.17,.62,F[1]]];x.lineCap='round';x.fillStyle='rgba(60,30,20,.16)';x.beginPath();x.arc(cx+R*.04,cy+R*.07,rr*.86,0,7);x.fill();
rows.forEach(function(w,z){var c=hx(w[2]);x.fillStyle=css(mix(c,[30,0,6],.55));x.beginPath();x.arc(cx,cy,rr*(w[0]+.05),0,7);x.fill();S.forEach(function(s,i){var a=s[0]+z*.013,l=lag*(1.3+s[2]*.5)*(z===0?1:.86),r0=rr*w[0],r2=rr*w[1]*s[1]+rr*(1-open)*.02*Math.sin(i),a0=a+rot,a1=a0-l*.35,a2=a0-l*(.9+.2*s[4]),rm=(r0+r2)*.56,sh=.5+.5*Math.sin(a0*1+2.3)*.55+(s[4]-.5)*.7;x.strokeStyle=css(sh>.5?mix(c,[255,225,205],(sh-.5)*1.05):mix(c,[25,0,5],(.5-sh)*1.25));x.lineWidth=R*.0125*s[3]+.6;x.beginPath();x.moveTo(cx+Math.cos(a0)*r0,cy+Math.sin(a0)*r0);x.quadraticCurveTo(cx+Math.cos(a1)*rm,cy+Math.sin(a1)*rm,cx+Math.cos(a2)*r2,cy+Math.sin(a2)*r2);x.stroke();if(i%2===0){var f=Math.pow(Math.max(0,Math.sin(a2*2+s[2]*6+rot)),6);x.fillStyle=css(mix(c,[255,244,236],.35+.65*f));x.beginPath();x.arc(cx+Math.cos(a2)*r2,cy+Math.sin(a2)*r2,R*(.0085+.006*f),0,7);x.fill()}})})}
function waist(x,g){var r=R*.158;x.fillStyle='rgba(30,0,6,.4)';x.beginPath();x.arc(cx+R*.008,cy+R*.014,r*1.1,0,7);x.fill();x.fillStyle='#141113';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();var n=30;for(var i=0;i<n;i++){var a=i/n*6.2832+rot,f=.5+.5*Math.sin(a*3+rot*4);x.fillStyle='rgb('+(188+f*67|0)+','+(170+f*80|0)+','+(158+f*85|0)+')';x.beginPath();x.arc(cx+Math.cos(a)*r*.99,cy+Math.sin(a)*r*.99,r*.085,0,7);x.fill()}
x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';var s=lab.length>4?r*.40:lab.length>2?r*.52:r*.92;x.font='600 '+s+'px Unbounded,sans-serif';x.fillText(lab,cx,cy+s*.05)}
function draw(x,w,h,t,dt){var g=x.createRadialGradient(cx,cy,R*.3,cx,cy,Math.max(w,h)*.75);g.addColorStop(0,'#efe5db');g.addColorStop(1,'#cdbbad');x.fillStyle=g;x.fillRect(0,0,w,h);
var pw=w<900?34:52,i,j,z=5;for(i=0;i*pw<h+pw;i++){var X1=-((i*397)%311);while(X1<w){z=(z*16807)%2147483647;var l=pw*(4.5+(z%1000)/1000*5),tn=(z>>4)%100/100;x.fillStyle=tn>.5?'rgba(255,250,244,'+((tn-.5)*.36).toFixed(3)+')':'rgba(122,92,72,'+((.5-tn)*.2).toFixed(3)+')';x.fillRect(X1,i*pw,l-1.2,pw-1.2);x.strokeStyle='rgba(110,82,64,.07)';x.lineWidth=1;for(j=1;j<4;j++){x.beginPath();x.moveTo(X1+4,i*pw+pw*j/4+(z>>j)%5);x.quadraticCurveTo(X1+l*.5,i*pw+pw*j/4-4+(z>>(j+3))%9,X1+l-6,i*pw+pw*j/4);x.stroke()}X1+=l}}
var v=X[k];if(dt){left-=dt;if(left<=0){beat=(beat+1)%v.c.length;var c=v.c[beat];left+=c[1]*60/v.b;if(left<0)left=0;goal+=c[2]*6.2832;lab=c[0]}var p=rot;rot+=(goal-rot)*Math.min(1,dt*(v.g?9:4.200));var nv=(rot-p)/dt;vel+=(nv-vel)*Math.min(1,dt*(v.g?7:3));lag+=((v.g?.12:.3)*vel*(v.g?1:.62)-lag)*Math.min(1,dt*(v.g?9:4));lag=Math.max(-1.5,Math.min(1.5,lag));open+=(Math.min(1,Math.abs(vel)/(v.g?5:4.2)+.12)-open)*Math.min(1,dt*(v.g?6:2.6))}
if(v.g)fringe(x);else gown(x);waist(x)}
var O=q('[data-o]');function up(){H.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.m===k)});var v=X[k];O.textContent='';var b=document.createElement('b');b.textContent=v.n+', '+v.s+'. ';O.append(b,v.d);beat=v.c.length-1;left=.15;lab=v.c[0][0];if(QE.still){open=v.g?.86:.72;lag=v.g?.55:.62}else if(open<.5)open=.6}
open=.72;lag=.62;up();var run=QE.run(cv,draw,{fps:45,size:place});if(document.fonts&&document.fonts.load)document.fonts.load('600 20px Unbounded').then(function(){place();run.once()});
H.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){k=+b.dataset.m;goal+=X[k].g?.6:.9;up();run.once()})})})();