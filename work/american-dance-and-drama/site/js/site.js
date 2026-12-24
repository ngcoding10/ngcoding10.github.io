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
(function(){var H=document.querySelector('.sq__c');if(!H)return;var cv=H.querySelector('canvas'),x=cv.getContext('2d'),ST={"ballet":["BALLET"],"tap":["TAP"],"jazz":["JAZZ"],"hiphop":["HIP","HOP"],"modern":["MODERN"],"kpop":["K-POP"],"drama":["DRAMA"],"gym":["GYM"],"ballroom":["BALL","ROOM"]},CA='#6a1fd0',CB='#eef0ff',STAR="53",still=QE.still,w=0,h=0,P=11,R=7,dpr=1,N=0,X,Y,A,T,D,Z,G,sp=[],raf=0,last=0,cur='',seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}function hx(c){return[1,3,5].map(function(i){return parseInt(c.slice(i,i+2),16)})}function mix(a,b,t){return'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join()+')'}
var LV=18;function sprites(){sp=[];[CA,CB].forEach(function(c,side){var b=hx(c),row=[];for(var l=0;l<LV;l++){var t=l/(LV-1),s=Math.ceil(R*2*dpr)+2,k=document.createElement('canvas');k.width=k.height=s;var q=k.getContext('2d');q.scale(dpr,dpr);var c0=s/dpr/2;var base=side?(t<.5?mix([104,96,150],b,t*2):mix(b,[255,255,255],(t-.5)*2)):(t<.55?mix([26,4,74],b,t/.55):mix(b,[240,190,255],(t-.55)/.45));
q.fillStyle='rgba(16,3,46,'+(side?.5:.62)+')';q.beginPath();q.arc(c0,c0+R*.1,R*.98,0,7);q.fill();q.fillStyle=base;q.beginPath();q.arc(c0,c0-R*.03,R*.9,0,7);q.fill();var g=q.createLinearGradient(c0-R*.6,c0-R,c0+R*.5,c0+R);g.addColorStop(0,'rgba(255,255,255,'+(.12+.5*t).toFixed(2)+')');g.addColorStop(.45,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(20,0,60,'+(side?.2:.34)+')');q.fillStyle=g;q.beginPath();q.arc(c0,c0-R*.03,R*.9,0,7);q.fill();
q.fillStyle='rgba(20,4,50,.55)';q.beginPath();q.arc(c0,c0-R*.5,R*.11,0,7);q.fill();row.push(k)}sp.push(row)})}
function size(){var r=H.getBoundingClientRect();if(!r.width)return;w=r.width;h=r.height;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);P=w<560?Math.max(5.4,w/60):Math.min(Math.max(10.5,w/58),h/36);R=P*.64;var ry=P*.82,cols=Math.ceil(w/P)+2,rows=Math.ceil(h/ry)+2;N=cols*rows;X=new Float32Array(N);Y=new Float32Array(N);A=new Float32Array(N);T=new Uint8Array(N);D=new Float32Array(N);Z=new Float32Array(N);seed=7;
for(var j=0,i=0;j<rows;j++)for(var k=0;k<cols;k++,i++){X[i]=(k+(j%2?.5:0))*P-P*.25+(rnd()-.5)*.8;Y[i]=j*ry-ry*.2;var u=X[i],v=Y[i],f=Math.sin(u*.0125+v*.0045+.6)*.3+Math.sin(u*.026-v*.007+2)*.13+Math.sin(v*.012+u*.004)*.12;Z[i]=f+(rnd()-.5)*.62+(rnd()>.955?.6:0)}
sprites();G={cols:cols,ry:ry};aim(cur,true)}
function mask(id){var k=document.createElement('canvas'),q=k.getContext('2d',{willReadFrequently:true});k.width=Math.ceil(w/2);k.height=Math.ceil(h/2);q.scale(.5,.5);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='alphabetic';var ff='"Passion One",Impact,sans-serif';
if(!id){var r=Math.min(w*.53,h*.5),cx=w/2,cy=h*.525,i;q.beginPath();for(i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,z=i%2?r*.47:r;q[i?'lineTo':'moveTo'](cx+z*Math.cos(a),cy+z*Math.sin(a))}q.fill();if(STAR){q.globalCompositeOperation='destination-out';q.font='700 '+r*.8+'px '+ff;q.fillText(STAR,cx,cy+r*.3)}}
else{var L=ST[id],fs=400;q.font='700 100px '+ff;L.forEach(function(t){fs=Math.min(fs,w*.9/q.measureText(t).width*100)});fs=Math.min(fs,h*.88/(L.length*.72));q.font='700 '+fs+'px '+ff;var lh=fs*.74,y0=h/2-lh*L.length/2+lh*.93;L.forEach(function(t,i){q.fillText(t,w/2,y0+i*lh)})}
return{d:q.getImageData(0,0,k.width,k.height).data,w:k.width,h:k.height}}
function aim(id,now){cur=id;if(!N)return;var m=mask(id),i;for(i=0;i<N;i++){var a=Math.round(X[i]/2),b=Math.round(Y[i]/2),v=a>=0&&b>=0&&a<m.w&&b<m.h&&m.d[(b*m.w+a)*4+3]>120?1:0;T[i]=v;D[i]=now||still?0:(X[i]*.6+Y[i]*.5)/900+rnd()*.12;if(now||still)A[i]=v}if(now||still)draw();else go()}
function draw(){x.setTransform(1,0,0,1,0,0);x.fillStyle='#2b0a66';x.fillRect(0,0,cv.width,cv.height);var i,s=sp[0][0].width;for(i=0;i<N;i++){var a=A[i],e=a<.5?0:1,c=Math.abs(Math.cos(a*Math.PI)),l=.42+Z[i]*.72+(e?.16:0)+(a>0&&a<1?(1-c)*.5:0),n=Math.max(0,Math.min(LV-1,Math.round(l*(LV-1)))),px=X[i]*dpr-s/2,py=Y[i]*dpr;if(c>.995)x.drawImage(sp[e][n],px,py-s/2);else{var hh=Math.max(1.5,s*c);x.drawImage(sp[e][n],0,0,s,s,px,py-hh/2,s,hh)}}
x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle='#fff';for(i=0;i<N;i+=1)if(Z[i]>.93){var q=R*.95,gx=X[i]-R*.2,gy=Y[i]-R*.3;x.globalAlpha=.9;x.beginPath();x.moveTo(gx-q,gy);x.quadraticCurveTo(gx,gy,gx,gy-q);x.quadraticCurveTo(gx,gy,gx+q,gy);x.quadraticCurveTo(gx,gy,gx,gy+q);x.quadraticCurveTo(gx,gy,gx-q,gy);x.fill();x.globalAlpha=1}}
function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function loop(n){raf=0;var dt=Math.min(.05,(n-last)/1000),mv=false,i;last=n;for(i=0;i<N;i++){if(A[i]===T[i])continue;mv=true;if(D[i]>0){D[i]-=dt;continue}var s=dt*4.2;A[i]=T[i]?Math.min(1,A[i]+s):Math.max(0,A[i]-s)}draw();if(mv)raf=requestAnimationFrame(loop)}
var on=false,px,py,to=1;function hit(ax,ay,bx,by){var rr=Math.max(17,P*1.7),d=Math.hypot(bx-ax,by-ay),n=Math.max(1,Math.ceil(d/(rr*.5))),i,j;for(i=0;i<N;i++){for(j=0;j<=n;j++){var ux=ax+(bx-ax)*j/n-X[i],uy=ay+(by-ay)*j/n-Y[i];if(ux*ux+uy*uy<rr*rr){T[i]=to;D[i]=0;if(still)A[i]=to;break}}}if(still)draw();else go()}
function at(e){var r=H.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
H.addEventListener('pointerdown',function(e){var q=at(e),b=1e9,k=0,i;for(i=0;i<N;i++){var z=(X[i]-q[0])*(X[i]-q[0])+(Y[i]-q[1])*(Y[i]-q[1]);if(z<b){b=z;k=i}}to=T[k]?0:1;on=true;px=q[0];py=q[1];H.classList.add('on');try{H.setPointerCapture(e.pointerId)}catch(z){}hit(px,py,px,py)});
H.addEventListener('pointermove',function(e){if(!on)return;var q=at(e);hit(px,py,q[0],q[1]);px=q[0];py=q[1]});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){H.addEventListener(n,function(){on=false})});
var B=document.querySelectorAll('[data-s2]'),K=document.querySelectorAll('[data-l]'),I=document.querySelector('[data-i]');B.forEach(function(b){b.addEventListener('click',function(){var id=cur===b.dataset.s2?'':b.dataset.s2;B.forEach(function(z){z.setAttribute('aria-pressed',z.dataset.s2===id)});K.forEach(function(z){z.hidden=z.dataset.l!==id});I.hidden=!!id;H.classList.add('on');aim(id)})});
size();if(window.ResizeObserver)new ResizeObserver(function(){var r=H.getBoundingClientRect();if(Math.abs(r.width-w)>1||Math.abs(r.height-h)>1)size()}).observe(H);else addEventListener('resize',size);if(document.fonts&&document.fonts.load)document.fonts.load('700 40px "Passion One"','AB53').then(function(){aim(cur,true)})})();
document.querySelectorAll('[data-hr]').forEach(function(r){var s=[["1 hour a week",84],["1½ hours a week",135],["2 hours a week",156],["2½ hours a week",188],["3 hours a week",222],["3½ hours a week",266],["4 hours a week",304],["4½ hours a week",342],["5 hours a week",375],["6 hours a week",410]],b=r.closest('.hr');function up(){var v=s[+r.value];b.querySelector('[data-hp] b').textContent='$'+v[1];b.querySelector('[data-hl]').textContent=v[0];r.setAttribute('aria-valuetext',v[0]+', $'+v[1])}r.addEventListener('input',up);up()});