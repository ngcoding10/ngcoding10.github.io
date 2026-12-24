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
(function(){var H=document.querySelector('.mb');if(!H)return;var X=[{"n":"Salsa","b":176,"c":[["1",1,1],["2",1,1],["3",1,1],["",1,0],["5",1,1],["6",1,1],["7",1,1],["",1,0]],"d":"Step on 1, 2, 3, rest on 4, step on 5, 6, 7, rest on 8.","a":[["Wed 7 PM, Sun 5 PM","20th Street"],["Sun noon, Tue 8 PM","Avenue J"]]},{"n":"Bachata","b":124,"c":[["1",1,1],["2",1,1],["3",1,1],["tap",1,1],["5",1,1],["6",1,1],["7",1,1],["tap",1,1]],"d":"Three steps to one side and a tap, then three steps back.","a":[["Wed 8 PM, Thu 7 PM","20th Street"],["Sun 1 PM, Tue 7 PM","Avenue J"]]},{"n":"Hustle","b":108,"c":[["and",0.5,1],["1",0.5,1],["2",1,1],["3",1,1]],"d":"Quick on “and one”, then two walks.","a":[["Wed 8 PM","20th Street"]]},{"n":"Tango","b":118,"c":[["slow",2,1],["slow",2,1],["quick",1,1],["quick",1,1],["slow",2,1]],"d":"Slow, slow, quick, quick, slow. Argentine tango starts with walking together.","a":[["Mon 8 PM","20th Street"],["Sun 1 PM","Avenue J"]]},{"n":"Waltz","b":88,"c":[["1",1,1],["2",1,1],["3",1,1]],"d":"One long step and two short ones. It turns up in the Latin and ballroom mix.","a":[["Mon 7 PM","20th Street"]]}],L=[[255,63,164],[255,181,46],[56,214,255]],W=["#5c1250","#1c0719"],q=function(s){return H.querySelector(s)},cv=q('canvas'),B=q('.mb__b'),k=0,rot=.6,goal=.6,beat=0,left=0,cells=[],bx=0,by=0,R=100,play=0,U=document.querySelector('[data-until]');
if(U&&U.dataset.until&&Date.now()>new Date(U.dataset.until+'T05:00:00Z')){U.querySelector('[data-pt]').textContent="Saturday socials on 20th Street";U.querySelector('[data-pd]').textContent=U.querySelector('[data-pd]').dataset.after}
var T=[],N=15,st=Math.PI/2/N*1.0,sd=7;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647}
for(var i=-N;i<N;i++){var a0=i*st,a1=a0+st,m=(a0+a1)/2,c=Math.max(4,Math.round(2*Math.PI*Math.cos(m)/st));for(var j=0;j<c;j++)T.push([a0+st*.045,a1-st*.045,j/c*2*Math.PI,(j+1)/c*2*Math.PI-st*.09/Math.max(.2,Math.cos(m)),(rnd()-.5)*.13,(rnd()-.5)*.13,rnd()])}
var tl=.26,ct=Math.cos(tl),sn=Math.sin(tl);function P(la,lo){var x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo);return[x,y*ct+z*sn,z*ct-y*sn]}
function U3(a){var l=Math.hypot(a[0],a[1],a[2]);return[a[0]/l,a[1]/l,a[2]/l]}
var LD=[U3([-.86,.34,.5]),U3([.55,.75,.42]),U3([.9,-.12,.46])],SP=[U3([-.95,.25,-.1]),U3([.5,.8,.05]),U3([.95,.05,-.1])];
function env(x,y,z){var r=52,g=28,b=62,f=Math.max(0,-y);r+=f*128;g+=f*70;b+=f*74;var h=Math.exp(-Math.pow((y-.06)*5,2));r+=h*104;g+=h*62;b+=h*104;var u=Math.max(0,y);r+=u*20;g+=u*12;b+=u*64;
for(var i=0;i<3;i++){var v=x*LD[i][0]+y*LD[i][1]+z*LD[i][2];if(v>.2){var s=Math.pow(v,26)*1.500+Math.pow(v,5)*.42;r+=L[i][0]*s;g+=L[i][1]*s;b+=L[i][2]*s}}
var w=x*.2+y*.5+z*.84;if(w>.9){var e=Math.pow(w,60)*230;r+=e;g+=e;b+=e}return[r,g,b]}
function place(){var a=H.getBoundingClientRect(),b=B.getBoundingClientRect();bx=b.left-a.left+b.width/2;by=b.top-a.top+b.height/2;R=Math.min(b.height*.46,b.width*.44,215)}
function draw(x,w,h,t,dt){var i,g=x.createRadialGradient(bx,by,R*.4,bx,by,Math.max(w,h)*.82);g.addColorStop(0,W[0]);g.addColorStop(1,W[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
if(dt){var bt=60/X[k].b;left-=dt;if(left<=0){var c=X[k].c;beat=(beat+1)%c.length;left+=c[beat][1]*bt;if(left<0)left=0;if(c[beat][2])goal+=.15;cells.forEach(function(e,i){e.classList.toggle('now',i===beat&&!!X[k].c[i][2])})}goal+=dt*.05;rot+=(goal-rot)*Math.min(1,dt*11)}
x.globalCompositeOperation='lighter';
for(i=0;i<T.length;i+=2){var q0=T[i],n=P((q0[0]+q0[1])/2,(q0[2]+q0[3])/2+rot),s=(i>>1)%3,l=SP[s],nd=n[0]*l[0]+n[1]*l[1]+n[2]*l[2];if(nd<.12)continue;var rx=2*nd*n[0]-l[0],ry=2*nd*n[1]-l[1],rz=2*nd*n[2]-l[2],z=Math.abs(rz)+.16,X1=bx+rx/z*R*2.1,Y1=by-ry/z*R*2.1,ds=Math.hypot(X1-bx,Y1-by);if(ds<R*.9||X1<-40||Y1<-40||X1>w+40||Y1>h+40)continue;
var sz=5.500+3.200*ds/R*.62;x.save();x.translate(X1,Y1);x.rotate(Math.atan2(Y1-by,X1-bx));x.fillStyle='rgba('+L[s].join()+','+(.40/(1+ds/R*.2)).toFixed(3)+')';x.beginPath();x.ellipse(0,0,Math.min(26,sz*(1+ds/R*.13)),Math.min(17,sz*.8),0,0,7);x.fill();x.restore()}
var hg=x.createRadialGradient(bx,by,R*.9,bx,by,R*2);hg.addColorStop(0,'rgba(255,120,190,.34)');hg.addColorStop(1,'rgba(255,120,190,0)');x.fillStyle=hg;x.beginPath();x.arc(bx,by,R*2,0,7);x.fill();x.globalCompositeOperation='source-over';
x.strokeStyle='#cdb6c6';x.lineWidth=3;x.beginPath();x.moveTo(bx,w<900||false?by-R*1.32:0);x.lineTo(bx,by-R*.98);x.stroke();x.fillStyle='#8d7387';x.fillRect(bx-R*.13,by-R*1.085,R*.26,R*.11);x.fillStyle='#e9d8e4';x.fillRect(bx-R*.13,by-R*1.085,R*.07,R*.11);
x.fillStyle='#120410';x.beginPath();x.arc(bx,by,R*.997,0,7);x.fill();var star=[];
for(i=0;i<T.length;i++){var o=T[i],lo=(o[2]+o[3])/2+rot,nn=P((o[0]+o[1])/2,lo);if(nn[2]<.03)continue;var nx=nn[0]+o[4],ny=nn[1]+o[5],nz=nn[2],e=1/Math.hypot(nx,ny,nz);nx*=e;ny*=e;nz*=e;var cl=env(2*nz*nx,2*nz*ny,2*nz*nz-1),dk=(.4+.6*Math.pow(nn[2],.42))*(.72+o[6]*.62),m=(cl[0]+cl[1]+cl[2])*dk;
x.fillStyle='rgb('+Math.min(255,cl[0]*dk|0)+','+Math.min(255,cl[1]*dk|0)+','+Math.min(255,cl[2]*dk|0)+')';var a=P(o[0],o[2]+rot),b=P(o[0],o[3]+rot),c2=P(o[1],o[3]+rot),d2=P(o[1],o[2]+rot);x.beginPath();x.moveTo(bx+a[0]*R,by-a[1]*R);x.lineTo(bx+b[0]*R,by-b[1]*R);x.lineTo(bx+c2[0]*R,by-c2[1]*R);x.lineTo(bx+d2[0]*R,by-d2[1]*R);x.fill();
if(m>700&&star.length<8&&o[6]>.62)star.push([bx+nn[0]*R,by-nn[1]*R,Math.min(1,(m-720)/500)])}
x.globalCompositeOperation='lighter';star.forEach(function(s){var z=R*(.1+.16*s[2]);x.fillStyle='rgba(255,245,250,.85)';x.beginPath();x.moveTo(s[0]-z,s[1]);x.quadraticCurveTo(s[0],s[1],s[0],s[1]-z);x.quadraticCurveTo(s[0],s[1],s[0]+z,s[1]);x.quadraticCurveTo(s[0],s[1],s[0],s[1]+z);x.quadraticCurveTo(s[0],s[1],s[0]-z,s[1]);x.fill()});x.globalCompositeOperation='source-over'}
var K=q('[data-c]'),O=q('[data-l]'),D=q('[data-dl]');function up(){var v=X[k];H.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.m===k)});K.textContent='';cells=v.c.map(function(c){var i=document.createElement('i');i.textContent=c[0];i.style.flexGrow=c[1];if(!c[2])i.className='off';K.append(i);return i});beat=v.c.length-1;left=.2;D.textContent=v.d;O.textContent='';v.a.forEach(function(r){var li=document.createElement('li');r.forEach(function(t){var s=document.createElement('span');s.textContent=t;li.append(s)});O.append(li)})}
up();var run=QE.run(cv,draw,{fps:40,size:place});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){place();run.once()});
H.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){k=+b.dataset.m;goal+=.5;up();place();if(QE.still){rot=goal}run.once()})});
q('[data-snd]').addEventListener('click',function(){var a=QE.sound();if(!a||a.currentTime<play)return;var v=X[k],bt=60/v.b,at=a.currentTime+.08;beat=v.c.length-1;left=.08;for(var r=0;r<4;r++)v.c.forEach(function(c,i){if(c[2])QE.hit(i%4===0?820:640,at,.09,'square',.05);if(i===0||c[1]>=1&&i%2===0)QE.hit(96,at,.2,'drum',.4);QE.hit(6800,at,.05,'noise',.05);at+=c[1]*bt});play=at})})();